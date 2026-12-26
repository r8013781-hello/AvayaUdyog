process.env.JWT_SECRET = "test-secret";

jest.mock("../lib/db", () => ({ query: jest.fn() }));

const request = require("supertest");
const { query } = require("../lib/db");
const app = require("../server");

const ENQUIRY = { name: "Priya", phone: "9999999999", email: "priya@example.com", message: "3BHK" };
const SAVED = { rows: [{ id: 1, name: "Priya", createdAt: "2026-12-26T00:00:00.000Z" }] };

const accepted = () => Promise.resolve({ ok: true, json: async () => ({ id: "x" }) });
const refused = () =>
  Promise.resolve({ ok: false, status: 403, json: async () => ({ message: "not allowed" }) });
const sent = () => JSON.parse(fetchMock.mock.calls[0][1].body);
let fetchMock;

const post = (body = ENQUIRY) => request(app).post("/api/enquiries").send(body);

describe("enquiry emails", () => {
  let errorLog;

  beforeEach(() => {
    query.mockReset();
    fetchMock = jest.spyOn(global, "fetch").mockImplementation(accepted);
    process.env.RESEND_API_KEY = "test-key";
    process.env.ENQUIRY_EMAIL_TO = "owner@example.com, sales@example.com";
    errorLog = jest.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => {
    errorLog.mockRestore();
    fetchMock.mockRestore();
    delete process.env.RESEND_API_KEY;
    delete process.env.ENQUIRY_EMAIL_TO;
  });

  it("emails a copy of a saved enquiry to every recipient", async () => {
    query.mockResolvedValueOnce(SAVED);
    expect((await post()).status).toBe(201);
    const message = sent();
    expect(message.to).toEqual(["owner@example.com", "sales@example.com"]);
    expect(message.reply_to).toBe("priya@example.com");
    expect(message.text).toContain("Phone: 9999999999");
    expect(message.subject).not.toContain("NOT IN CRM");
  });

  it("still succeeds when the enquiry is saved but the email fails", async () => {
    query.mockResolvedValueOnce(SAVED);
    fetchMock.mockImplementationOnce(refused);
    expect((await post()).status).toBe(201);
  });

  it("falls back to email when the database is down, and says so", async () => {
    query.mockRejectedValueOnce(new Error("ECONNREFUSED"));
    const res = await post();
    expect(res.status).toBe(202);
    expect(res.body).toEqual({ received: true });
    const message = sent();
    expect(message.subject).toContain("NOT IN CRM");
    expect(message.text).toContain("only copy");
  });

  it("reports failure when neither the database nor the email worked", async () => {
    // Claiming success here would be telling a visitor someone has their
    // message when nobody does.
    query.mockRejectedValueOnce(new Error("ECONNREFUSED"));
    fetchMock.mockRejectedValueOnce(new Error("mail down"));
    expect((await post()).status).toBe(500);
  });

  it("sends nothing until the key is set", async () => {
    delete process.env.RESEND_API_KEY;
    query.mockRejectedValueOnce(new Error("ECONNREFUSED"));
    expect((await post()).status).toBe(500);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("goes to the published business address by default", async () => {
    delete process.env.ENQUIRY_EMAIL_TO;
    query.mockResolvedValueOnce(SAVED);
    await post();
    expect(sent().to).toEqual(["info.avayaudyog@gmail.com"]);
  });

  it("keeps line breaks in a name out of the subject", async () => {
    query.mockResolvedValueOnce(SAVED);
    await post({ ...ENQUIRY, name: "Priya\r\nBcc: someone@example.com" });
    expect(sent().subject).not.toMatch(/[\r\n]/);
  });
});

describe("GET /api/health/db", () => {
  let errorLog;
  beforeEach(() => {
    query.mockReset();
    errorLog = jest.spyOn(console, "error").mockImplementation(() => {});
  });
  afterEach(() => errorLog.mockRestore());

  it("is 200 when the database answers and 503 when it does not", async () => {
    query.mockResolvedValueOnce({ rows: [] });
    expect((await request(app).get("/api/health/db")).status).toBe(200);
    query.mockRejectedValueOnce(new Error("secret-host refused"));
    const down = await request(app).get("/api/health/db");
    expect(down.status).toBe(503);
    expect(JSON.stringify(down.body)).not.toContain("secret-host");
  });
});
