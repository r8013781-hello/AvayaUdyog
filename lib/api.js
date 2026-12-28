// Trimmed from the root app's src/lib/api.js: the marketing site only
// ever calls one endpoint (submitEnquiry) against the same CRM backend.
// No auth/token handling here at all — this app has no login of its own,
// see components/LoginLink.jsx.
import { getTrackingParams } from "./trackingParams";
import { API_BASE_URL as BASE_URL } from "./apiConfig";

/**
 * The backend runs on a free-tier host that sleeps when idle and takes up to a
 * minute to wake. While it wakes, the host can answer without our CORS headers,
 * which the browser reports as a failed request. Left alone, that tells a
 * visitor "could not reach the server" about a server that is seconds away.
 */
const WAKE_LIMIT_MS = 60_000;
const WAKE_RETRY_MS = 3_000;
/* The host sleeps after 15 idle minutes; trust a good answer for less. */
const AWAKE_FOR_MS = 10 * 60_000;

let lastAwakeAt = 0;

async function checkAwake(signal) {
  try {
    // Any answer the browser lets us read came from our server, so it is up.
    await fetch(`${BASE_URL}/health`, { method: "GET", cache: "no-store", signal });
    lastAwakeAt = Date.now();
    return true;
  } catch {
    return false;
  }
}

/** Resolves once the server answers, or when waiting any longer is pointless. */
export async function waitUntilAwake() {
  if (lastAwakeAt && Date.now() - lastAwakeAt < AWAKE_FOR_MS) return;
  const deadline = Date.now() + WAKE_LIMIT_MS;
  const controller = new AbortController();
  const limit = setTimeout(() => controller.abort(), WAKE_LIMIT_MS);
  try {
    while (!(await checkAwake(controller.signal))) {
      // No connection at all: the visitor should hear about it now.
      if (globalThis.navigator?.onLine === false) return;
      if (Date.now() + WAKE_RETRY_MS >= deadline) return;
      await new Promise((resolve) => setTimeout(resolve, WAKE_RETRY_MS));
    }
  } finally {
    clearTimeout(limit);
  }
}

function send(path, { method = "GET", body } = {}) {
  return fetch(`${BASE_URL}${path}`, {
    method,
    // Only with a body: on a plain GET this header forces an extra round trip.
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
}

async function request(path, options = {}) {
  const isRead = !options.body;
  let response;
  try {
    if (isRead) {
      // Reading twice is harmless, so try first and wait only if that fails.
      response = await send(path, options).catch(async () => {
        lastAwakeAt = 0;
        await waitUntilAwake();
        return send(path, options);
      });
    } else {
      // An enquiry is sent exactly once, after the server is known to be up.
      // Retrying a send that may have arrived would file the lead twice.
      await waitUntilAwake();
      response = await send(path, options);
    }
  } catch {
    lastAwakeAt = 0;
    throw new Error("Could not reach the server. Check your connection and try again.");
  }
  lastAwakeAt = Date.now();

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Request failed.");
  }
  return data;
}

/**
 * Cold-start warm-up.
 *
 * The backend sleeps on its free tier and takes 30-60s to wake. That whole
 * delay currently lands on the visitor's first enquiry — the single request
 * where a minute of apparent silence costs a lead. Waking the server while
 * they are still typing moves the delay off the critical path entirely: by the
 * time they press Send, the instance is usually already up.
 *
 * The behaviour is constrained on purpose:
 *
 *   * At most ONE request per page load, whatever calls it. `warmUpStarted`
 *     is set synchronously before the fetch, so concurrent callers cannot
 *     race past it. No polling, no interval, no retry.
 *   * Fired on real intent only — the first focus inside the enquiry form
 *     (see components/ContactPanel.jsx), not on page load and not on merely
 *     opening the panel. A visitor who never touches the form never causes a
 *     request, so this adds nothing to the traffic of ordinary browsing.
 *   * GET /api/health, which is the cheapest route the server has: no
 *     database call, no auth, and generously above the enquiry rate limit
 *     (backend/server.js applies the 20-per-15-min limiter to
 *     /api/enquiries only, so a warm-up can never consume a visitor's
 *     enquiry allowance).
 *   * Invisible: no thrown errors and no tracking call of any kind.
 *
 * If the server is still waking when they press Send, request() above waits
 * for it before sending.
 */
let warmUpStarted = false;

export function warmUpApi() {
  if (warmUpStarted) return Promise.resolve(false);
  warmUpStarted = true;
  return checkAwake();
}

/** Test-only: lets a spec exercise the once-per-page-load guard from a clean start. */
export function __resetWarmUpForTests() {
  warmUpStarted = false;
  lastAwakeAt = 0;
}

export const api = {
  submitEnquiry: (formData) =>
    request("/enquiries", {
      method: "POST",
      body: { ...formData, ...getTrackingParams() },
    }),

  /**
   * Approved Google reviews only. The marketing site never contacts Google
   * directly — these have already been synced into the CRM and explicitly
   * approved for display by a super admin.
   */
  getPublicReviews: () => request("/reviews/public"),

  /** { rating, count } for the whole Google listing, or null before a sync. */
  getReviewSummary: () => request("/reviews/public/summary"),

  /** Our latest Instagram posts; empty until the account is connected. */
  getInstagramPosts: () => request("/instagram/public"),
};
