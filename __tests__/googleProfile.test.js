import { describe, expect, it } from "vitest";
import { GOOGLE_PROFILE_CID, GOOGLE_REVIEW_URL } from "../lib/googleProfile";

describe("Google Business Profile links", () => {
  it("sends reviewers to the same listing the profile link opens", () => {
    const code = GOOGLE_REVIEW_URL.match(/\/r\/([\w-]+)\/review$/)[1];
    // One tag byte, then the listing number as a little-endian 64-bit integer.
    const listing = Buffer.from(code, "base64url").readBigUInt64LE(1);
    expect(listing.toString()).toBe(GOOGLE_PROFILE_CID);
  });
});
