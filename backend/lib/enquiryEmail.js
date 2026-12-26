"use strict";

/**
 * Emails a copy of every website enquiry to the business.
 *
 * Why it exists: an enquiry used to live in exactly one place, the database.
 * When the database went down, every enquiry was lost and nobody was told. This
 * is the second copy — and routes/leads.js also uses it as the fallback when
 * the database write fails.
 *
 * Sent through Resend's HTTPS API: Render's free tier blocks SMTP ports, and
 * Resend has a permanent free plan. No SDK needed for one POST.
 *
 * Off until RESEND_API_KEY is set. The other two have working defaults:
 *   ENQUIRY_EMAIL_TO     who receives enquiries; comma-separate several
 *   ENQUIRY_EMAIL_FROM   the sender. Resend's shared address only delivers to
 *                        the Resend account's own email, so to use any other
 *                        recipient, verify avayaudyog.com in Resend first and
 *                        set this to an address on that domain.
 */

const RESEND_URL = "https://api.resend.com/emails";
const SEND_TIMEOUT_MS = 8000;
const DEFAULT_TO = "info.avayaudyog@gmail.com"; // the address published on the site
const DEFAULT_FROM = "Avaya Udyog Website <onboarding@resend.dev>";

function recipients() {
  return (process.env.ENQUIRY_EMAIL_TO || DEFAULT_TO)
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
}

const isConfigured = () => Boolean(process.env.RESEND_API_KEY);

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
    from: process.env.ENQUIRY_EMAIL_FROM || DEFAULT_FROM,
    ...(enquiry.email ? { reply_to: enquiry.email } : {}),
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
    const response = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(buildMessage(enquiry, { savedToCrm })),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });
    if (!response.ok) {
      const { message } = await response.json().catch(() => ({}));
      throw new Error(`Resend answered ${response.status}: ${message || "no reason given"}`);
    }
    return true;
  } catch (err) {
    console.error("Enquiry email failed:", err.message);
    return false;
  }
}

module.exports = { sendEnquiryEmail };
