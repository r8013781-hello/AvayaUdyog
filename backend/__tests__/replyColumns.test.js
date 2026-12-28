jest.mock("../lib/db", () => ({ query: jest.fn() }));

const { query } = require("../lib/db");
const { ensureReplyColumns } = require("../lib/reviewSync");

beforeEach(() => query.mockReset());

describe("ensureReplyColumns", () => {
  it("changes nothing when the columns are already there", async () => {
    query.mockResolvedValueOnce({ rows: [{ found: 3 }] });
    expect(await ensureReplyColumns()).toBe(false);
    expect(query).toHaveBeenCalledTimes(1);
  });

  it("adds them when missing, with a migration that is safe to repeat", async () => {
    query.mockResolvedValueOnce({ rows: [{ found: 0 }] }).mockResolvedValueOnce({});
    expect(await ensureReplyColumns()).toBe(true);
    const sql = query.mock.calls[1][0];
    expect(sql.match(/ADD COLUMN IF NOT EXISTS/g)).toHaveLength(3);
    expect(sql).not.toMatch(/DROP|DELETE|TRUNCATE/i);
  });
});
