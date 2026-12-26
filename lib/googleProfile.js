/**
 * The Avaya Udyog Google Business Profile.
 *
 * The code in REVIEW_URL is case-sensitive: with two letters in the wrong case
 * Google silently sends people to its home page instead of the review form.
 * It encodes the same listing number as GOOGLE_PROFILE_CID, and
 * __tests__/googleProfile.test.js checks that the two agree.
 */
export const GOOGLE_PROFILE_CID = "16805198990640285900";
export const GOOGLE_PROFILE_URL = `https://www.google.com/maps?cid=${GOOGLE_PROFILE_CID}`;
export const GOOGLE_REVIEW_URL = "https://g.page/r/CcwI3rhxDzjpEAE/review";

/**
 * Shown only until the server has synced the listing, which then supplies the
 * live figures. Copied by hand, so it always appears with its date. Never put
 * this in structured data: Google does not allow a business to mark up its own
 * rating taken from another site.
 */
export const GOOGLE_RATING = { rating: 5, count: 14, checked: "December 2026" };

/**
 * Location and hours. The hours match the listing, so change the listing first
 * and then these. The street and neighbourhood are left out on purpose: the
 * owner wants the site to say only "Kolkata, West Bengal" (2026-12-26). The
 * directions links open the listing, which has the full address.
 */
export const STUDIO = {
  city: "Kolkata",
  region: "West Bengal",
  latitude: 22.4929225,
  longitude: 88.3363703,
  opens: "10:00",
  closes: "19:00",
  hoursText: "Every day, 10 AM to 7 PM",
};
