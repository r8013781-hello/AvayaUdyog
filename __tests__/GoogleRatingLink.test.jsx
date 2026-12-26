import React from "react";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import GoogleRatingLink from "../components/GoogleRatingLink";
import { api } from "../lib/api";
import { GOOGLE_PROFILE_URL } from "../lib/googleProfile";

vi.mock("../lib/api", () => ({ api: { getReviewSummary: vi.fn() } }));

describe("GoogleRatingLink", () => {
  beforeEach(() => {
    api.getReviewSummary.mockReset();
  });

  it("links the dated rating to the listing when the server is unavailable", async () => {
    api.getReviewSummary.mockRejectedValue(new Error("asleep"));
    render(<GoogleRatingLink sourceSection="hero" />);
    const link = await screen.findByRole("link", { name: /5\.0.*14 Google reviews.*December 2026/ });
    expect(link).toHaveAttribute("href", GOOGLE_PROFILE_URL);
  });

  it("shows the live rating without a date, from one shared request", async () => {
    api.getReviewSummary.mockResolvedValue({ rating: 4.9, count: 21 });
    render(
      <>
        <GoogleRatingLink sourceSection="hero" />
        <GoogleRatingLink sourceSection="stats" />
      </>,
    );
    expect(await screen.findAllByRole("link", { name: /4\.9.*21 Google reviews$/ })).toHaveLength(2);
    expect(api.getReviewSummary).toHaveBeenCalledTimes(1);
  });
});
