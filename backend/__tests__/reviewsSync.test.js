/**
 * POST /api/reviews/sync — verifies that each tagged failure from the Google
 * library becomes a specific HTTP status and an actionable message, never a
 * bare 500. googleReviews is fully mocked here; its own branches are covered
 * in googleReviews.test.js.
 */

process.env.JWT_SECRET = "test-secret";

jest.mock("../lib/db", () => ({ query: jest.fn() }));
jest.mock("../lib/googleReviews", () => ({
  fetchReviews: jest.fn(),
  isConfigured: jest.fn(() => true),
  missingConfig: jest.fn(() => []),
}));

const jwt = require("jsonwebtoken");
const request = require("supertest");
const { query } = require("../lib/db");
const { fetchReviews } = require("../lib/googleReviews");
const app = require("../server");

const token = `Bearer ${jwt.sign({ id: 1 }, process.env.JWT_SECRET)}`;

function mockSuperAdmin() {
  query.mockResolvedValueOnce({
    rows: [{ id: 1, employee_code: "E1", name: "Admin", role: "Super Admin", is_super_admin: true, permissions: {}, status: "Active" }],
  });
}

function taggedError(code, message = "boom") {
  const err = new Error(message);
  err.code = code;
  if (code === "NOT_CONFIGURED") err.missing = ["GOOGLE_CLIENT_ID"];
  return err;
}

beforeEach(() => {
  query.mockReset();
  fetchReviews.mockReset();
});

describe("sync failure → HTTP status mapping", () => {
  const cases = [
    ["NOT_CONFIGURED", 503],
    ["TOKEN_REVOKED", 502],
    ["AUTH_FAILED", 502],
    ["ACCESS_DENIED", 502],
    ["NOT_FOUND", 502],
    ["RATE_LIMITED", 429],
    ["NETWORK", 502],
  ];

  it.each(cases)("%s → %i with a non-empty message", async (code, status) => {
    mockSuperAdmin();
    fetchReviews.mockRejectedValueOnce(taggedError(code));

    const res = await request(app).post("/api/reviews/sync").set("Authorization", token);

    expect(res.status).toBe(status);
    expect(typeof res.body.error).toBe("string");
    expect(res.body.error.length).toBeGreaterThan(0);
  });

  it("NOT_CONFIGURED still returns the missing-vars list", async () => {
    mockSuperAdmin();
    fetchReviews.mockRejectedValueOnce(taggedError("NOT_CONFIGURED"));

    const res = await request(app).post("/api/reviews/sync").set("Authorization", token);
    expect(res.body.missing).toEqual(["GOOGLE_CLIENT_ID"]);
  });

  it("ACCESS_DENIED includes Google's raw message as detail", async () => {
    mockSuperAdmin();
    fetchReviews.mockRejectedValueOnce(taggedError("ACCESS_DENIED", "PERMISSION_DENIED: not approved"));

    const res = await request(app).post("/api/reviews/sync").set("Authorization", token);
    expect(res.body.detail).toMatch(/not approved/);
  });

  it("an untagged error still falls through to the generic 500 handler", async () => {
    mockSuperAdmin();
    fetchReviews.mockRejectedValueOnce(new Error("something unexpected"));

    const res = await request(app).post("/api/reviews/sync").set("Authorization", token);
    expect(res.status).toBe(500);
  });
});

describe("sync success", () => {
  it("upserts each incoming review and reports inserted / updated counts", async () => {
    mockSuperAdmin();
    fetchReviews.mockResolvedValueOnce([
      { externalId: "a", authorName: "A", authorPhotoUrl: null, rating: 5, text: "x", reviewUrl: null, reviewedAt: null },
      { externalId: "b", authorName: "B", authorPhotoUrl: null, rating: 4, text: "y", reviewUrl: null, reviewedAt: null },
    ]);
    query.mockResolvedValueOnce({ rows: [{ isInsert: true }, { isInsert: false }] });

    const res = await request(app).post("/api/reviews/sync").set("Authorization", token);

    expect(res.status).toBe(200);
    expect(res.body).toEqual({ synced: 2, inserted: 1, updated: 1 });
  });

  it("sends a review Google returned twice to the database once", async () => {
    mockSuperAdmin();
    const review = { externalId: "a", authorName: "A", rating: 5 };
    fetchReviews.mockResolvedValueOnce([review, review]);
    query.mockResolvedValueOnce({ rows: [{ isInsert: true }] });

    const res = await request(app).post("/api/reviews/sync").set("Authorization", token);

    expect(res.body.synced).toBe(1);
    expect(JSON.parse(query.mock.calls[1][1][0])).toHaveLength(1);
  });
});

describe("automatic sync", () => {
  const { syncIfStale } = require("../lib/reviewSync");
  const { isConfigured } = require("../lib/googleReviews");
  const syncedHoursAgo = (hours) => ({
    rows: [{ count: 14, rating: 5, syncedAt: new Date(Date.now() - hours * 3600e3) }],
  });

  beforeEach(() => {
    jest.spyOn(console, "log").mockImplementation(() => {});
    jest.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => jest.restoreAllMocks());

  it("does nothing until Google is connected", async () => {
    isConfigured.mockReturnValueOnce(false);
    await syncIfStale();
    expect(query).not.toHaveBeenCalled();
    expect(fetchReviews).not.toHaveBeenCalled();
  });

  it("skips when the last sync is recent", async () => {
    query.mockResolvedValueOnce(syncedHoursAgo(2));
    await syncIfStale();
    expect(fetchReviews).not.toHaveBeenCalled();
  });

  it("runs when the last sync is old", async () => {
    query.mockResolvedValueOnce(syncedHoursAgo(13)).mockResolvedValueOnce({ rows: [] });
    fetchReviews.mockResolvedValueOnce([]);
    await syncIfStale();
    expect(fetchReviews).toHaveBeenCalledTimes(1);
  });

  it("never throws, so a Google failure cannot take the server down", async () => {
    query.mockResolvedValueOnce({ rows: [{ count: 0 }] });
    fetchReviews.mockRejectedValueOnce(taggedError("ACCESS_DENIED"));
    await expect(syncIfStale()).resolves.toBeUndefined();
  });
});
