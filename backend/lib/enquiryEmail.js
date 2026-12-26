"use strict";

/**
 * Emails a copy of every website enquiry to the business.
 *
 * Why it exists: an enquiry used to live in exactly one place, the database.
 * When the database went down, every enquiry was lost and nobody was told. This
 * is the second copy — and routes/leads.js also uses it as the fallback when
 * the database write fails.
 *
 * Off until all three are set (see .env.example):
 *   SENDGRID_API_KEY     SendGrid key with "Mail Send" permission
 *   ENQUIRY_EMAIL_FROM   a sender address verified in SendGrid
 *   ENQUIRY_EMAIL_TO     who receives enquiries; comma-separate several
 */

const SEND_TIMEOUT_MS = 8000;

function recipients() {
  return (process.env.ENQUIRY_EMAIL_TO || "")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
}

function isConfigured() {
  return Boolean(
    process.env.SENDGRID_API_KEY && process.env.ENQUIRY_EMAIL_FROM && recipients().length,
  );
}

/** Visitor text is folded to one line wherever it goes into a header. */
const oneLine = (value) => String(value).replace(/\s+/g, " ").trim();

function buildMessage(enquiry, { savedToCrm }) {
  const rows = [
    ["Name", enquiry.name],
    ["Phone", enquiry.phone],
    ["Email", enquiry.email],
    ["City", enquiry.city],
    ["Address", enquiry.address],
    ["Project type", enquiry.project_type],
    ["Message", enquiry.message],
    ["Came from", enquiry.utm_source || enquiry.referrer],
    ["Landing page", enquiry.landing_page],
  ].filter(([, value]) => value);

  const warning = savedToCrm
    ? ""
    : "IMPORTANT: the CRM database was unavailable, so this enquiry is NOT in the CRM. This email is the only copy. Please add it by hand.\n\n";

  return {
    to: recipients(),
    from: process.env.ENQUIRY_EMAIL_FROM,
    ...(enquiry.email ? { replyTo: enquiry.email } : {}),
    subject: `${savedToCrm ? "" : "[NOT IN CRM] "}New website enquiry: ${oneLine(enquiry.name)}`,
    // Plain text only. Everything here was typed by a stranger; without an
    // HTML part there is nothing for them to inject markup into.
    text: `${warning}${rows.map(([label, value]) => `${label}: ${value}`).join("\n")}\n`,
  };
}

/**
 * Resolves true if the email was accepted, false otherwise. Never throws: a
 * mail problem must not turn a saved enquiry into an error for the visitor.
 */
async function sendEnquiryEmail(enquiry, { savedToCrm }) {
  if (!isConfigured()) return false;
  try {
    // Required here so the server does not load it when email is switched off.
    const sgMail = require("@sendgrid/mail");
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
    sgMail.setTimeout(SEND_TIMEOUT_MS);
    await sgMail.send(buildMessage(enquiry, { savedToCrm }));
    return true;
  } catch (err) {
    // Status and message only — the full error object carries the enquiry.
    console.error("Enquiry email failed:", err.code || "", err.message);
    return false;
  }
}

module.exports = { sendEnquiryEmail, isConfigured, buildMessage };
