/** PUT /api/reviews/:id/reply. Google and the database are both mocked. */

process.env.JWT_SECRET = "test-secret";

jest.mock("../lib/db", () => ({ query: jest.fn() }));
jest.mock("../lib/googleReviews", () => ({
  fetchReviews: jest.fn(),
  postReply: jest.fn(),
  isConfigured: jest.fn(() => true),
  missingConfig: jest.fn(() => []),
}));

const jwt = require("jsonwebtoken");
const request = require("supertest");
const { query } = require("../lib/db");
const { postReply } = require("../lib/googleReviews");
const app = require("../server");

const token = `Bearer ${jwt.sign({ id: 1 }, process.env.JWT_SECRET)}`;
const signIn = (isSuperAdmin = true) =>
  query.mockResolvedValueOnce({
    rows: [{ id: 1, employee_code: "E1", name: "Admin", role: "Super Admin", is_super_admin: isSuperAdmin, permissions: {}, status: "Active" }],
  });
const stored = (row) =>
  query.mockResolvedValueOnce({ rows: row ? [{ source: "google", externalId: "abc", replyText: null, ...row }] : [] });
const reply = (body) => request(app).put("/api/reviews/7/reply").set("Authorization", token).send(body);

beforeEach(() => {
  query.mockReset();
  postReply.mockReset();
});

it("posts to Google, then records the reply and who sent it", async () => {
  signIn();
  stored({});
  query.mockResolvedValueOnce({ rows: [] }).mockResolvedValueOnce({ rows: [{ id: 7, replyText: "Thank you" }] });

  const res = await reply({ text: "  Thank you " });

  expect(res.status).toBe(200);
  expect(res.body.replyText).toBe("Thank you");
  expect(postReply).toHaveBeenCalledWith("abc", "Thank you");
  expect(query.mock.calls[2][1]).toEqual(["Thank you", 1, "7"]);
});

it.each([
  ["ACCESS_DENIED", 502, /not approved/],
  ["NOT_FOUND", 502, /customer may have deleted it/],
  ["RATE_LIMITED", 429, /Wait a minute/],
  ["NETWORK", 502, /Could not reach Google/],
])("records nothing when Google fails with %s", async (code, status, message) => {
  signIn();
  stored({});
  postReply.mockRejectedValueOnce(Object.assign(new Error("boom"), { code }));

  const res = await reply({ text: "Thank you" });

  expect(res.status).toBe(status);
  expect(res.body.error).toMatch(message);
  expect(query).toHaveBeenCalledTimes(2); // sign-in and lookup only
});

it("replaces an existing reply only when asked to", async () => {
  signIn();
  stored({ replyText: "Earlier reply" });
  expect((await reply({ text: "New" })).status).toBe(409);
  expect(postReply).not.toHaveBeenCalled();

  signIn();
  stored({ replyText: "Earlier reply" });
  query.mockResolvedValue({ rows: [{ id: 7 }] });
  expect((await reply({ text: "New", replace: true })).status).toBe(200);
  expect(postReply).toHaveBeenCalledTimes(1);
});

it.each([
  ["an empty reply", { text: "   " }],
  ["a reply that is too long", { text: "a".repeat(1001) }],
])("rejects %s", async (_, body) => {
  signIn();
  expect((await reply(body)).status).toBe(400);
  expect(postReply).not.toHaveBeenCalled();
});

it("refuses a review typed in by hand, a missing review, and staff without access", async () => {
  signIn();
  stored({ source: "manual", externalId: null });
  expect((await reply({ text: "Hi" })).status).toBe(400);
  signIn();
  stored(null);
  expect((await reply({ text: "Hi" })).status).toBe(404);
  signIn(false);
  expect((await reply({ text: "Hi" })).status).toBe(403);
  expect((await request(app).put("/api/reviews/7/reply").send({ text: "Hi" })).status).toBe(401);
  expect(postReply).not.toHaveBeenCalled();
});
