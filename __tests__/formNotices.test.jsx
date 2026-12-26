import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";

/**
 * A "connecting to our team, please don't refresh" banner once appeared inside
 * the live forms before anyone had pressed Send. Our server's state is never
 * the visitor's problem to read about.
 */
describe("customer forms", () => {
  it.each(["ContactPanel", "Footer", "PromoPopup"])("%s never tells visitors about our server", (name) => {
    const source = readFileSync(`components/${name}.jsx`, "utf8");
    expect(source).not.toMatch(/connecting to our team|waking|don&apos;t (refresh|close)|slowRequest/i);
    expect(source).toContain('"Sending…"');
  });
});
