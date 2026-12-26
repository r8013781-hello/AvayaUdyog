const express = require("express");
const Joi = require("joi");
const { query } = require("../lib/db");
const { requireAuth, requirePermission } = require("../middleware/auth");
const { sendEnquiryEmail } = require("../lib/enquiryEmail");

const router = express.Router();

const STAGES = ["New", "Qualified", "Consultation", "Proposal", "Execution", "Won", "Lost"];

// The one optional qualification field on the public enquiry form. A closed
// list, not free text.
//
// This is deliberately its OWN column (leads.project_type — see migration
// 013) rather than a reuse of leads.project. Tracing every use of
// leads.project (leadSchema below, LeadDetailsCard.jsx, and the "No project
// description provided." fallback in EmployeeLogin.jsx's website-leads view)
// shows it is a free-text project name/description an employee types in, not
// a category. Writing a visitor's closed-list selection into that same
// column would mix two incompatible kinds of data with no way to tell them
// apart once stored.
const PROJECT_TYPES = ["Residential", "Renovation", "Modular Kitchen", "Commercial / Office", "Not sure yet"];

const enquirySchema = Joi.object({
  name: Joi.string().trim().max(100).required(),
  phone: Joi.string().trim().max(30).required(),
  email: Joi.string().trim().email().allow("").max(255),
  city: Joi.string().trim().allow("").max(100),
  address: Joi.string().trim().allow("").max(255),
  message: Joi.string().trim().allow("").max(4000),
  project_type: Joi.string().trim().valid(...PROJECT_TYPES).allow(""),
  utm_source: Joi.string().trim().allow("", null).max(100),
  utm_medium: Joi.string().trim().allow("", null).max(100),
  utm_campaign: Joi.string().trim().allow("", null).max(200),
  utm_content: Joi.string().trim().allow("", null).max(200),
  utm_term: Joi.string().trim().allow("", null).max(200),
  gclid: Joi.string().trim().allow("", null).max(255),
  landing_page: Joi.string().trim().allow("", null).max(500),
  referrer: Joi.string().trim().allow("", null).max(500),
});

const leadSchema = Joi.object({
  name: Joi.string().trim().max(100).required(),
  phone: Joi.string().trim().max(30).required(),
  project: Joi.string().trim().allow("").max(150),
  source: Joi.string().trim().max(50).required(),
  value: Joi.number().min(0).allow(null),
  nextActionDate: Joi.date().iso().allow(null),
});

const leadUpdateSchema = Joi.object({
  stage: Joi.string().valid(...STAGES),
  project: Joi.string().trim().allow("").max(150),
  value: Joi.number().min(0),
  nextActionDate: Joi.date().iso(),
  ownerId: Joi.number().integer(),
}).min(1);

const LEAD_COLUMNS = `l.id, l.name, l.phone, l.email, l.city, l.address, l.project, l.project_type AS "projectType", l.message, l.source,
  l.value, l.stage, l.owner_id AS "ownerId", e.name AS owner, l.next_action_date AS "nextActionDate",
  l.created_at AS "createdAt", l.utm_source AS "utmSource", l.utm_medium AS "utmMedium",
  l.utm_campaign AS "utmCampaign", l.utm_content AS "utmContent", l.utm_term AS "utmTerm",
  l.gclid, l.landing_page AS "landingPage", l.referrer`;

router.post("/enquiries", async (req, res, next) => {
  try {
    // stripUnknown, deliberately. The website spreads its whole tracking blob
    // (lib/trackingParams.js, read from sessionStorage) into this body. Joi
    // rejects unknown keys by default, so a single unrecognised marketing
    // parameter would 400 — and a real person who filled in the form would be
    // told their enquiry failed.
    //
    // That is not hypothetical: it happens to a returning visitor holding
    // stale sessionStorage from an older build, and it would happen the moment
    // anyone adds a param to TRACKED_PARAMS (Google's gbraid/wbraid click ids,
    // for instance) without editing this schema in the same commit.
    //
    // Losing a lead over a tracking field is never the right trade. Unknown
    // keys are dropped; the enquiry goes through.
    const { error, value } = enquirySchema.validate(req.body, {
      stripUnknown: true,
    });
    if (error) return res.status(400).json({ error: error.details[0].message });

    let result;
    try {
      result = await query(
      `INSERT INTO leads (
         name, phone, email, city, address, message, project_type, source, stage,
         utm_source, utm_medium, utm_campaign, utm_content, utm_term, gclid, landing_page, referrer
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, 'Website', 'New', $8, $9, $10, $11, $12, $13, $14, $15)
       RETURNING id, name, created_at AS "createdAt"`,
      [
        value.name, value.phone, value.email, value.city, value.address, value.message,
        value.project_type || null,
        value.utm_source || null, value.utm_medium || null, value.utm_campaign || null,
        value.utm_content || null, value.utm_term || null, value.gclid || null,
        value.landing_page || null, value.referrer || null,
      ],
      );
    } catch (dbError) {
      // The database is the usual home for an enquiry, not the only one. If it
      // is down, email the enquiry instead: once that email is accepted, the
      // business really does have it, so telling the visitor "received" is
      // true. If the email fails too (or is not set up), fall through to the
      // error so the visitor is told to call or use WhatsApp.
      const emailed = await sendEnquiryEmail(value, { savedToCrm: false });
      if (!emailed) throw dbError;
      console.error("Enquiry emailed but NOT saved to the CRM:", dbError.code || "", dbError.message);
      return res.status(202).json({ received: true });
    }

    res.status(201).json(result.rows[0]);
    // After the response on purpose: the enquiry is already safe, so the
    // visitor should not wait on the mail provider. Never rejects.
    sendEnquiryEmail(value, { savedToCrm: true });
  } catch (err) {
    next(err);
  }
});

router.get("/leads", requireAuth, requirePermission("leads", "read"), async (req, res, next) => {
  try {
    const result = await query(
      `SELECT ${LEAD_COLUMNS} FROM leads l LEFT JOIN employees e ON e.id = l.owner_id ORDER BY l.created_at DESC`,
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
});

router.post("/leads", requireAuth, requirePermission("leads", "create"), async (req, res, next) => {
  try {
    const { error, value } = leadSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const inserted = await query(
      `INSERT INTO leads (name, phone, project, source, value, stage, owner_id, next_action_date)
       VALUES ($1, $2, $3, $4, $5, 'New', $6, $7)
       RETURNING id`,
      [value.name, value.phone, value.project, value.source, value.value, req.employee.id, value.nextActionDate],
    );

    const created = await query(
      `SELECT ${LEAD_COLUMNS} FROM leads l LEFT JOIN employees e ON e.id = l.owner_id WHERE l.id = $1`,
      [inserted.rows[0].id],
    );
    res.status(201).json(created.rows[0]);
  } catch (err) {
    next(err);
  }
});

router.patch("/leads/:id", requireAuth, requirePermission("leads", "update"), async (req, res, next) => {
  try {
    const { error, value } = leadUpdateSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const setClauses = [];
    const params = [];
    const columnByField = {
      stage: "stage",
      project: "project",
      value: "value",
      nextActionDate: "next_action_date",
      ownerId: "owner_id",
    };
    for (const [field, column] of Object.entries(columnByField)) {
      if (value[field] !== undefined) {
        params.push(value[field]);
        setClauses.push(`${column} = $${params.length}`);
      }
    }

    params.push(req.params.id);
    await query(
      `UPDATE leads SET ${setClauses.join(", ")}, updated_at = CURRENT_TIMESTAMP WHERE id = $${params.length}`,
      params,
    );

    const updated = await query(
      `SELECT ${LEAD_COLUMNS} FROM leads l LEFT JOIN employees e ON e.id = l.owner_id WHERE l.id = $1`,
      [req.params.id],
    );
    if (!updated.rows.length) return res.status(404).json({ error: "Lead not found." });
    res.json(updated.rows[0]);
  } catch (err) {
    next(err);
  }
});

router.delete("/leads/:id", requireAuth, requirePermission("leads", "delete"), async (req, res, next) => {
  try {
    const result = await query("DELETE FROM leads WHERE id = $1 RETURNING id", [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: "Lead not found." });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
