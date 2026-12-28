const express = require("express");
const Joi = require("joi");
const { query } = require("../lib/db");
const { requireAuth, requireSuperAdmin } = require("../middleware/auth");
const { postReply } = require("../lib/googleReviews");
const { STILL_PUBLISHED, runSync, ratingSummary, syncStatus } = require("../lib/reviewSync");

const router = express.Router();

const ADMIN_COLUMNS = `r.id, r.source, r.external_id AS "externalId", r.author_name AS "authorName",
  r.author_role AS "authorRole",
  r.author_photo_url AS "authorPhotoUrl", r.rating, r.text, r.review_url AS "reviewUrl",
  r.reviewed_at AS "reviewedAt", r.display_status AS "displayStatus",
  r.display_order AS "displayOrder", r.moderated_at AS "moderatedAt",
  e.name AS "moderatedBy", r.synced_at AS "syncedAt", r.created_at AS "createdAt",
  r.reply_text AS "replyText", r.replied_at AS "repliedAt"`;

/* -------------------------------------------------------------------------
 * PUBLIC — the only reviews endpoint the marketing site may call.
 *
 * Returns approved rows only. Moderation state, internal ids and the
 * moderator's identity are deliberately not exposed. No auth, because the
 * marketing site is a static export with no session of its own.
 * ---------------------------------------------------------------------- */
router.get("/public", async (req, res) => {
  try {
    const result = await query(
      `SELECT id, author_name AS "authorName", author_role AS "authorRole",
              author_photo_url AS "authorPhotoUrl",
              rating, text, review_url AS "reviewUrl", reviewed_at AS "reviewedAt", source
         FROM reviews
        WHERE display_status = 'approved' AND ${STILL_PUBLISHED}
        ORDER BY display_order ASC, reviewed_at DESC NULLS LAST, id DESC`,
    );
    // Cached briefly at the edge/CDN if one is in front of the API — approval
    // changes should show up quickly, but every visitor need not hit the DB.
    res.set("Cache-Control", "public, max-age=300");
    res.json(result.rows);
  } catch {
    // DB unavailable or misconfigured — return empty list so the marketing
    // site's Testimonials section renders its "no reviews yet" state instead
    // of a visible error. The server stays running; nothing is logged to the
    // visitor's console.
    res.set("Cache-Control", "no-store");
    res.json([]);
  }
});

/** The listing's overall Google rating, or null before the first sync. */
router.get("/public/summary", async (req, res) => {
  try {
    const summary = await ratingSummary();
    res.set("Cache-Control", "public, max-age=300");
    res.json(summary);
  } catch {
    res.set("Cache-Control", "no-store");
    res.json(null);
  }
});

/* -------------------------------------------------------------------------
 * Everything below is super-admin only, per the moderation requirement.
 * ---------------------------------------------------------------------- */

router.get("/", requireAuth, requireSuperAdmin, async (req, res, next) => {
  try {
    const result = await query(
      `SELECT ${ADMIN_COLUMNS} FROM reviews r
         LEFT JOIN employees e ON e.id = r.moderated_by
        ORDER BY r.display_status = 'pending' DESC, r.display_order ASC,
                 r.reviewed_at DESC NULLS LAST, r.id DESC`,
    );
    res.json({
      reviews: result.rows,
      google: await syncStatus(),
    });
  } catch (err) {
    next(err);
  }
});

const updateSchema = Joi.object({
  displayStatus: Joi.string().valid("pending", "approved", "hidden"),
  displayOrder: Joi.number().integer().min(0),
}).min(1);

router.patch("/:id", requireAuth, requireSuperAdmin, async (req, res, next) => {
  try {
    const { error, value } = updateSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const sets = [];
    const params = [];
    if (value.displayStatus !== undefined) {
      params.push(value.displayStatus);
      sets.push(`display_status = $${params.length}`);
    }
    if (value.displayOrder !== undefined) {
      params.push(value.displayOrder);
      sets.push(`display_order = $${params.length}`);
    }
    params.push(req.employee.id);
    sets.push(`moderated_by = $${params.length}`);
    params.push(req.params.id);

    const result = await query(
      `UPDATE reviews SET ${sets.join(", ")}, moderated_at = CURRENT_TIMESTAMP,
              updated_at = CURRENT_TIMESTAMP
        WHERE id = $${params.length}
        RETURNING id`,
      params,
    );
    if (!result.rows.length) return res.status(404).json({ error: "Review not found." });

    const updated = await query(
      `SELECT ${ADMIN_COLUMNS} FROM reviews r
         LEFT JOIN employees e ON e.id = r.moderated_by WHERE r.id = $1`,
      [req.params.id],
    );
    res.json(updated.rows[0]);
  } catch (err) {
    next(err);
  }
});

/**
 * Manual entry. Exists because Business Profile API access can take weeks to
 * be granted — this lets a super admin publish a genuine review in the
 * meantime. Stored with source='manual' so its provenance is never confused
 * with an API-verified one.
 */
const manualSchema = Joi.object({
  authorName: Joi.string().trim().max(150).required(),
  authorRole: Joi.string().trim().allow("", null).max(100),
  // Optional: a transcribed Google review has a star rating, a written
  // testimonial does not. Requiring one here would force whoever enters a
  // testimonial to make a number up.
  rating: Joi.number().integer().min(1).max(5).allow(null),
  text: Joi.string().trim().allow("").max(4000),
  reviewUrl: Joi.string().trim().uri().allow("").max(500),
  reviewedAt: Joi.date().iso().allow(null),
});

router.post("/", requireAuth, requireSuperAdmin, async (req, res, next) => {
  try {
    const { error, value } = manualSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const result = await query(
      `INSERT INTO reviews (source, author_name, author_role, rating, text, review_url,
                            reviewed_at, display_status, moderated_by, moderated_at)
       VALUES ('manual', $1, $2, $3, $4, $5, $6, 'pending', $7, CURRENT_TIMESTAMP)
       RETURNING id`,
      [
        value.authorName,
        value.authorRole || null,
        value.rating ?? null,
        value.text || null,
        value.reviewUrl || null,
        value.reviewedAt || null,
        req.employee.id,
      ],
    );

    const created = await query(
      `SELECT ${ADMIN_COLUMNS} FROM reviews r
         LEFT JOIN employees e ON e.id = r.moderated_by WHERE r.id = $1`,
      [result.rows[0].id],
    );
    res.status(201).json(created.rows[0]);
  } catch (err) {
    next(err);
  }
});

router.delete("/:id", requireAuth, requireSuperAdmin, async (req, res, next) => {
  try {
    const result = await query("DELETE FROM reviews WHERE id = $1 RETURNING id", [req.params.id]);
    if (!result.rows.length) return res.status(404).json({ error: "Review not found." });
    res.status(204).end();
  } catch (err) {
    next(err);
  }
});

/**
 * Each Google failure gets its own status and a message a super admin can act on
 * without reading server logs. See lib/googleReviews.js for the codes.
 */
const GOOGLE_FAILURES = {
  NOT_CONFIGURED: [
    503,
    "Google reviews aren't connected yet. You can add reviews by hand until they are.",
  ],
  TOKEN_REVOKED: [
    502,
    "Google rejected the saved sign-in. Re-run `npm run google:auth` and update GOOGLE_REFRESH_TOKEN, then try again.",
  ],
  AUTH_FAILED: [
    502,
    "Google rejected the OAuth client. Check GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET.",
  ],
  ACCESS_DENIED: [
    502,
    "Google refused the request — Business Profile API access is not approved for this project yet. This will work once Google grants it.",
  ],
  NOT_FOUND: [
    502,
    "Google could not find that business location. Check GOOGLE_BUSINESS_ACCOUNT_ID and GOOGLE_BUSINESS_LOCATION_ID (list them with `npm run google:auth -- --locations`).",
  ],
  RATE_LIMITED: [429, "Google is receiving too many requests. Wait a minute and try again."],
  NETWORK: [502, "Could not reach Google. Check the server's internet connection and try again."],
};

function sendGoogleFailure(err, res, next, messages = {}) {
  const hit = GOOGLE_FAILURES[err.code];
  if (!hit) return next(err);
  const body = { error: messages[err.code] || hit[1] };
  if (err.code === "NOT_CONFIGURED") body.missing = err.missing;
  // The raw Google message is useful when it's an access/quota problem.
  if (["ACCESS_DENIED", "NOT_FOUND", "AUTH_FAILED"].includes(err.code)) body.detail = err.message;
  return res.status(hit[0]).json(body);
}

/** Pull from Google now, without waiting for the automatic sync. */
router.post("/sync", requireAuth, requireSuperAdmin, async (req, res, next) => {
  try {
    res.json(await runSync());
  } catch (err) {
    sendGoogleFailure(err, res, next);
  }
});

/**
 * Post a public reply on Google. Only ever called by a person pressing the
 * button in the CRM; nothing in the system replies by itself.
 */
const replySchema = Joi.object({
  // Google allows 4,096 bytes; 1,000 characters fits in any script.
  text: Joi.string().trim().max(1000).required(),
  // Google keeps one reply per review, so replacing one must be deliberate.
  replace: Joi.boolean().default(false),
});

router.put("/:id/reply", requireAuth, requireSuperAdmin, async (req, res, next) => {
  try {
    const { error, value } = replySchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const found = await query(
      `SELECT source, external_id AS "externalId", reply_text AS "replyText"
         FROM reviews WHERE id = $1`,
      [req.params.id],
    );
    const review = found.rows[0];
    if (!review) return res.status(404).json({ error: "Review not found." });
    if (review.source !== "google" || !review.externalId) {
      return res.status(400).json({ error: "Only reviews that came from Google can be replied to." });
    }
    if (review.replyText && !value.replace) {
      return res.status(409).json({ error: "This review already has a reply. Reload the page to see it." });
    }

    await postReply(review.externalId, value.text);

    await query(
      `UPDATE reviews SET reply_text = $1, replied_at = CURRENT_TIMESTAMP, replied_by = $2,
              updated_at = CURRENT_TIMESTAMP
        WHERE id = $3`,
      [value.text, req.employee.id, req.params.id],
    );
    const updated = await query(
      `SELECT ${ADMIN_COLUMNS} FROM reviews r
         LEFT JOIN employees e ON e.id = r.moderated_by WHERE r.id = $1`,
      [req.params.id],
    );
    res.json(updated.rows[0]);
  } catch (err) {
    sendGoogleFailure(err, res, next, {
      NOT_FOUND: "Google could not find this review. The customer may have deleted it. Sync, then try again.",
    });
  }
});

module.exports = router;
