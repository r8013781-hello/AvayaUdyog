import { describe, it, expect } from "vitest";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import MANIFEST from "../lib/responsiveImages.json";
import { responsive, imageAtLeast } from "../lib/responsiveImage";
import { IMAGES } from "../lib/galleryImages";
import { PROMO_BACKGROUNDS } from "../lib/promoQuotes";

const ROOT = process.cwd();
const FIX = "run: python3 scripts/build_responsive_images.py";

describe("responsive images", () => {
  it("has every generated file it advertises", () => {
    Object.keys(MANIFEST).forEach((src) => {
      responsive(src).srcSet.split(", ").forEach((entry) => {
        const url = entry.split(" ")[0];
        expect(existsSync(join(ROOT, "public", url)), `${url} is missing — ${FIX}`).toBe(true);
      });
    });
  });

  it("covers the gallery and the popup", () => {
    [...IMAGES.map((i) => i.src), ...PROMO_BACKGROUNDS].forEach((src) => {
      expect(MANIFEST[src], `${src} has no phone sizes — ${FIX}`).toBeDefined();
    });
  });

  it("is used by every <img> on the marketing pages", () => {
    const files = [
      ...readdirSync(join(ROOT, "components")).filter((f) => f.endsWith(".jsx")).map((f) => `components/${f}`),
      ...["residential-interior-design", "luxury-home-interiors", "commercial-interior-design", "modular-kitchen", "home-renovation"].map(
        (s) => `app/(marketing)/services/${s}/page.jsx`,
      ),
    ];
    files.forEach((file) => {
      (readFileSync(join(ROOT, file), "utf8").match(/<img[\s\S]*?\/>/g) || []).forEach((img) => {
        if (img.includes("src={photoUrl}")) return; // a reviewer's photo, hosted by Google
        if (file === "components/InstagramStrip.jsx") return; // our posts, hosted by Instagram
        expect(img, `${file} has an <img> without responsive()`).toMatch(/responsive\(/);
      });
    });
  });

  it("falls back to the original for an unknown photo", () => {
    expect(responsive("/nope.webp")).toEqual({});
    expect(imageAtLeast("/nope.webp", 800)).toBe("/nope.webp");
  });
});
