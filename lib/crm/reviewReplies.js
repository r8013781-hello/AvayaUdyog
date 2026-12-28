/**
 * Suggested replies to Google reviews. These only fill the box in the CRM; a
 * person reads each one and presses the button before anything is public.
 *
 * Low ratings and possible complaints get no suggestion on purpose: a canned
 * thank-you under an unhappy review does more harm than no reply.
 */

const SIGN_OFF = "Team Avaya Udyog";

// Errs towards caution: a false alarm only means someone writes the reply.
const COMPLAINT =
  /\b(but|however|although|delay(s|ed)?|late|slow|issues?|problems?|poor|bad|worst|rude|dirty|damaged?|broken|incomplete|unfinished|refund|disappoint\w*|expensive|overpriced|unprofessional|not|never|don'?t|didn'?t|wasn'?t|won'?t|isn'?t)\b/i;

const WITH_COMMENT = [
  "Thank you for your kind words. We are glad you had a good experience with us.",
  "Thank you for taking the time to share this. It means a lot to our team.",
  "We appreciate your review, and we are happy to know you were pleased with our work.",
];

const RATING_ONLY = [
  "Thank you for the {n}-star rating. We appreciate your support.",
  "Thank you for rating us {n} stars. It means a lot to our team.",
  "We appreciate your {n}-star rating. Thank you for your support.",
];

/** "Mr. Rakesh Tanwani" -> "Rakesh". Empty when there is no usable name. */
function firstName(authorName) {
  const words = (authorName || "").trim().split(/\s+/);
  if (/^(mr|mrs|ms|miss|dr|prof|shri|smt|sri)\.?$/i.test(words[0])) words.shift();
  const name = words[0] || "";
  if (/^google$/i.test(name) && /^user$/i.test(words[1] || "")) return "";
  return /^[\p{L}\p{M}'-]{2,}$/u.test(name) ? name : "";
}

/**
 * When the listing was connected. The owner chose not to answer the reviews
 * already there, so only later ones ask for a reply (2026-12-28).
 */
const REPLIES_FROM = Date.parse("2026-12-28T10:13:30Z");

export function needsReply(review) {
  if (review.source !== "google" || review.replyText) return false;
  return !review.reviewedAt || Date.parse(review.reviewedAt) > REPLIES_FROM;
}

/** Why a person has to write this reply, or null when a suggestion is fine. */
export function personalReplyReason(review) {
  if (!(review.rating >= 4)) return "This is a low rating, so please write this reply yourself.";
  if (COMPLAINT.test((review.text || "").replace(/’/g, "'"))) {
    return "This review may mention a problem, so please write this reply yourself.";
  }
  return null;
}

/** The suggested reply, or "" when a person should write it. */
export function draftReply(review) {
  if (personalReplyReason(review)) return "";
  const lines = review.text ? WITH_COMMENT : RATING_ONLY;
  // Varied by review, so neighbouring replies on the listing don't all match.
  const line = lines[review.id % lines.length].replace("{n}", review.rating);
  const name = firstName(review.authorName);
  return `${name ? `Hello ${name}. ` : ""}${line}\n${SIGN_OFF}`;
}
