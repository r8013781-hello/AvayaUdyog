import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { COMMERCIAL_PROJECT, PROJECT_TYPES, RESIDENTIAL_PROJECT } from "../lib/projectTypes";

const read = (...path) => readFileSync(join(process.cwd(), ...path), "utf8");
const values = PROJECT_TYPES.map((type) => type.value);

describe("project types", () => {
  it("sends only values the server and the database accept", () => {
    const route = read("backend", "routes", "leads.js").match(/PROJECT_TYPES = (\[[^\]]+\])/)[1];
    expect(JSON.parse(route)).toEqual(values);
    const migration = read("backend", "migrations", "013_add_lead_project_type.sql");
    values.forEach((value) => expect(migration).toContain(`'${value}'`));
  });

  it("includes the types that page buttons preselect", () => {
    expect(values).toContain(COMMERCIAL_PROJECT);
    expect(values).toContain(RESIDENTIAL_PROJECT);
  });
});
