import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { api, warmUpApi, __resetWarmUpForTests } from "../lib/api";

// Trimmed to match the trimmed lib/api.js — only submitEnquiry and
// the review reads exist in this app (no auth/token surface, see the
// migration report for why). The root app's api.test.js has equivalent
// coverage for the full CRM API client, unchanged, in the Vite app.

function mockFetchOnce(body, ok = true, status = ok ? 200 : 400) {
  global.fetch = vi.fn(() =>
    Promise.resolve({
      ok,
      status,
      json: () => Promise.resolve(body),
    }),
  );
}

const isHealth = ([url]) => url.endsWith("/health");
const posts = () => global.fetch.mock.calls.filter(([, options]) => options?.method === "POST");

describe("marketing api client", () => {
  beforeEach(() => __resetWarmUpForTests());

  afterEach(() => {
    global.fetch?.mockRestore?.();
  });

  it("submitEnquiry posts the form data without an Authorization header", async () => {
    mockFetchOnce({ id: 1, name: "Priya", createdAt: "2026-08-08T00:00:00.000Z" });
    const formData = { name: "Priya", phone: "9999999999", email: "", city: "", address: "", message: "Hello" };
    await api.submitEnquiry(formData);

    expect(posts()).toHaveLength(1);
    const [url, options] = posts()[0];
    expect(url).toContain("/enquiries");
    expect(options.method).toBe("POST");
    expect(options.headers.Authorization).toBeUndefined();
    expect(JSON.parse(options.body)).toEqual(formData);
  });

  it("throws the server-provided error message on a failed request", async () => {
    mockFetchOnce({ error: "Request failed." }, false, 500);
    await expect(
      api.submitEnquiry({ name: "", phone: "", email: "", city: "", address: "", message: "" }),
    ).rejects.toThrow("Request failed.");
  });

  it("throws a clear message straight away when the visitor is offline", async () => {
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    global.fetch = vi.fn(() => Promise.reject(new TypeError("Failed to fetch")));
    await expect(api.submitEnquiry({ name: "Test" })).rejects.toThrow("Could not reach the server");
    vi.restoreAllMocks();
  });
});

/**
 * A sleeping server makes the browser reject requests outright for up to a
 * minute. That used to surface as "Could not reach the server" on an enquiry.
 */
describe("a sleeping server", () => {
  const ok = (body) => ({ ok: true, status: 200, json: () => Promise.resolve(body) });

  beforeEach(() => {
    __resetWarmUpForTests();
    vi.useFakeTimers();
  });
  afterEach(() => vi.useRealTimers());

  /** Rejects everything until `wakesAt` ms have passed, then answers. */
  function sleepingUntil(wakesAt, body = { id: 1 }) {
    const start = Date.now();
    global.fetch = vi.fn(() =>
      Date.now() - start < wakesAt ? Promise.reject(new TypeError("Failed to fetch")) : Promise.resolve(ok(body)),
    );
  }

  it("holds the enquiry until the server is up, then sends it once", async () => {
    sleepingUntil(40_000);
    const pending = api.submitEnquiry({ name: "Priya" });
    await vi.advanceTimersByTimeAsync(39_000);
    expect(posts()).toHaveLength(0);
    await vi.advanceTimersByTimeAsync(5_000);
    await expect(pending).resolves.toEqual({ id: 1 });
    expect(posts()).toHaveLength(1);
  });

  it("never sends an enquiry twice, even when the send itself fails", async () => {
    global.fetch = vi.fn((url) =>
      url.endsWith("/health") ? Promise.resolve(ok({})) : Promise.reject(new TypeError("Failed to fetch")),
    );
    await expect(api.submitEnquiry({ name: "Priya" })).rejects.toThrow("Could not reach the server");
    expect(posts()).toHaveLength(1);
  });

  it("gives up with a clear message after about a minute", async () => {
    sleepingUntil(Infinity);
    const outcome = expect(api.submitEnquiry({ name: "Priya" })).rejects.toThrow("Could not reach the server");
    await vi.advanceTimersByTimeAsync(61_000);
    await outcome;
    expect(posts()).toHaveLength(1);
  });

  it("gives up on a wake-up check that never answers", async () => {
    global.fetch = vi.fn((url, { signal }) =>
      url.endsWith("/health")
        ? new Promise((_, reject) => signal.addEventListener("abort", () => reject(new Error("aborted"))))
        : Promise.resolve(ok({ id: 2 })),
    );
    const pending = api.submitEnquiry({ name: "Priya" });
    await vi.advanceTimersByTimeAsync(61_000);
    await expect(pending).resolves.toEqual({ id: 2 });
  });

  it("does not check again when the warm-up already found it awake", async () => {
    sleepingUntil(0);
    await warmUpApi();
    await api.submitEnquiry({ name: "Priya" });
    expect(global.fetch.mock.calls.filter(isHealth)).toHaveLength(1);
  });

  it("loads the reviews once the server is up", async () => {
    sleepingUntil(20_000, [{ id: 1 }]);
    const pending = api.getPublicReviews();
    await vi.advanceTimersByTimeAsync(25_000);
    await expect(pending).resolves.toEqual([{ id: 1 }]);
  });

  it("reads without a content type, which would cost an extra round trip", async () => {
    sleepingUntil(0, []);
    await api.getPublicReviews();
    expect(global.fetch.mock.calls[0][1].headers).toBeUndefined();
  });
});

/**
 * Cold-start warm-up.
 *
 * The backend sleeps on its free tier; the wake-up currently lands on the
 * visitor's first enquiry, which is the worst possible request to make them
 * wait a minute for. Warming on first engagement with the form moves that
 * delay off the submit path.
 *
 * The constraint that matters is that it stays cheap and invisible: exactly
 * one request per page load, no polling, and
 * nothing that could show up in analytics.
 */
describe("cold-start warm-up", () => {
  beforeEach(() => {
    __resetWarmUpForTests();
  });

  afterEach(() => {
    global.fetch?.mockRestore?.();
  });

  it("hits the health endpoint, which is the cheapest route the server has", async () => {
    mockFetchOnce({ ok: true });
    await warmUpApi();

    expect(global.fetch).toHaveBeenCalledTimes(1);
    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toMatch(/\/health$/);
    expect(options.method).toBe("GET");
    // /api/health carries no rate limiter of its own, and crucially is not
    // /api/enquiries — a warm-up must never eat a visitor's enquiry allowance
    // (backend/server.js: 20 per 15 minutes on that route).
    expect(url).not.toMatch(/enquiries/);
  });

  it("fires at most once per page load, however many times it is called", async () => {
    mockFetchOnce({ ok: true });
    await warmUpApi();
    await warmUpApi();
    await warmUpApi();
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it("cannot be raced into a second request", async () => {
    // Two fields focused in the same tick must still produce one request.
    global.fetch = vi.fn(() => new Promise(() => {}));
    warmUpApi();
    warmUpApi();
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it("swallows a failure — a warm-up must never surface to the visitor", async () => {
    global.fetch = vi.fn(() => Promise.reject(new TypeError("Failed to fetch")));
    await expect(warmUpApi()).resolves.toBe(false);
  });
});
