process.env.JWT_SECRET = "test-secret";
jest.mock("../lib/db", () => ({ query: jest.fn() }));

const DAY = 24 * 60 * 60 * 1000;
const answer = (body, status = 200) => ({ ok: status < 400, status, json: async () => body });
const MEDIA = {
  data: [
    { id: "1", media_type: "IMAGE", media_url: "https://cdn/1.jpg", permalink: "https://ig/1", caption: "New kitchen\n#tags", timestamp: "2026-12-01T00:00:00+0000" },
    { id: "2", media_type: "VIDEO", thumbnail_url: "https://cdn/2.jpg", permalink: "https://ig/2" },
    { id: "3", media_type: "VIDEO", permalink: "https://ig/3" },
  ],
};

let query, instagram, app, request, row;

beforeEach(() => {
  jest.resetModules();
  process.env.INSTAGRAM_ACCESS_TOKEN = "seed-token";
  ({ query } = require("../lib/db"));
  row = null;
  query.mockImplementation(async (sql, params) => {
    if (sql.startsWith("SELECT seed")) return { rows: row ? [row] : [] };
    if (sql.startsWith("INSERT INTO instagram_token")) row = { seed: params[0], token: params[1], renewed_at: params[2] };
    return { rows: [] };
  });
  global.fetch = jest.fn(async () => answer(MEDIA));
  jest.spyOn(console, "error").mockImplementation(() => {});
  instagram = require("../lib/instagram");
  app = require("../server");
  request = require("supertest");
});
afterEach(() => jest.restoreAllMocks());

const usedToken = (call) => new URL(call[0]).searchParams.get("access_token");

it("serves the latest posts without the token, skipping posts with no picture", async () => {
  const res = await request(app).get("/api/instagram/public");
  expect(res.status).toBe(200);
  expect(res.body.map((p) => [p.id, p.image, p.isVideo, p.caption])).toEqual([
    ["1", "https://cdn/1.jpg", false, "New kitchen"],
    ["2", "https://cdn/2.jpg", true, ""],
  ]);
  expect(res.text).not.toContain("seed-token");
});

it("asks Instagram once for visitors who arrive together or soon after", async () => {
  await Promise.all([instagram.latestPosts(), instagram.latestPosts()]);
  await instagram.latestPosts();
  expect(global.fetch).toHaveBeenCalledTimes(1);
});

it("answers with an empty list when not connected", async () => {
  delete process.env.INSTAGRAM_ACCESS_TOKEN;
  const res = await request(app).get("/api/instagram/public");
  expect(res.body).toEqual([]);
  expect(global.fetch).not.toHaveBeenCalled();
});

it("answers with an empty list, and never logs the token, when Instagram fails", async () => {
  global.fetch.mockResolvedValue(answer({ error: { message: "expired" } }, 400));
  const res = await request(app).get("/api/instagram/public");
  expect(res.body).toEqual([]);
  expect(JSON.stringify(console.error.mock.calls)).not.toContain("seed-token");
  await instagram.latestPosts();
  expect(global.fetch).toHaveBeenCalledTimes(1); // waits before trying again
});

it("renews weekly, keeps the renewed token encrypted, and uses it", async () => {
  global.fetch.mockResolvedValueOnce(answer({ access_token: "renewed-token" }));
  expect(await instagram.renewIfDue()).toBe(true);
  expect(row.token).not.toContain("renewed-token");
  expect(await instagram.renewIfDue()).toBe(false);

  await instagram.latestPosts();
  expect(usedToken(global.fetch.mock.calls[1])).toBe("renewed-token");

  row.renewed_at = new Date(Date.now() - 8 * DAY);
  global.fetch.mockResolvedValueOnce(answer({ access_token: "third-token" }));
  expect(await instagram.renewIfDue()).toBe(true);
  expect(usedToken(global.fetch.mock.calls[2])).toBe("renewed-token");
});

it("drops the stored token when a new one is set", async () => {
  global.fetch.mockResolvedValueOnce(answer({ access_token: "renewed-token" }));
  await instagram.renewIfDue();
  process.env.INSTAGRAM_ACCESS_TOKEN = "new-seed";
  await instagram.latestPosts();
  expect(usedToken(global.fetch.mock.calls[1])).toBe("new-seed");
});
