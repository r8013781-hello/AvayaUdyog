import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Testimonials from "../components/Testimonials";

vi.mock("../lib/api", () => ({
  api: {
    getPublicReviews: vi.fn(),
    getReviewSummary: vi.fn(),
  },
}));

import { api } from "../lib/api";
import { GOOGLE_PROFILE_URL, GOOGLE_REVIEW_URL } from "../lib/googleProfile";


const APPROVED_REVIEW = {
  id: 1,
  source: "manual",
  authorName: "A client",
  text: "A genuine testimonial.",
};

const findCta = () => screen.findByRole("link", { name: "Review us on Google" });

/**
 * The CTA must survive an empty or failing reviews API. Zero approved
 * reviews is precisely when the business most needs to be asking for one,
 * so gating the ask on already having reviews is backwards.
 */
describe("Testimonials Google review CTA", () => {
  beforeEach(() => {
    window.gtag = vi.fn();
    api.getPublicReviews.mockReset();
    api.getReviewSummary.mockReset().mockResolvedValue(null);
  });

  it("uses the official outbound URL and records only CTA context", async () => {
    api.getPublicReviews.mockResolvedValue([APPROVED_REVIEW]);
    render(<Testimonials />);

    const link = await findCta();
    expect(link).toHaveAttribute("href", GOOGLE_REVIEW_URL);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");

    fireEvent.click(link);
    await waitFor(() => {
      expect(window.gtag).toHaveBeenCalledWith("event", "google_review_click", {
        source_section: "testimonials",
        page_path: "/",
        cta_type: "outbound_link",
      });
    });
  });

  it("shows the CTA alongside the cards when reviews are approved", async () => {
    api.getPublicReviews.mockResolvedValue([APPROVED_REVIEW]);
    render(<Testimonials />);

    expect(await findCta()).toBeInTheDocument();
    expect(await screen.findByText("A genuine testimonial.")).toBeInTheDocument();
  });

  it("still shows the CTA when no review has been approved", async () => {
    api.getPublicReviews.mockResolvedValue([]);
    render(<Testimonials />);

    const link = await findCta();
    expect(link).toHaveAttribute("href", GOOGLE_REVIEW_URL);
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("still shows the CTA when the reviews API is unavailable", async () => {
    api.getPublicReviews.mockRejectedValue(new Error("backend asleep"));
    render(<Testimonials />);

    expect(await findCta()).toBeInTheDocument();
  });

  it("links the Google rating to the listing, even with no approved reviews", async () => {
    api.getPublicReviews.mockResolvedValue([]);
    render(<Testimonials />);

    const link = await screen.findByRole("link", { name: /5\.0.*15 reviews on Google/ });
    expect(link).toHaveAttribute("href", GOOGLE_PROFILE_URL);
  });

  it("replaces the dated rating with the live one once Google has synced", async () => {
    api.getPublicReviews.mockResolvedValue([]);
    api.getReviewSummary.mockResolvedValue({ rating: 4.9, count: 21 });
    render(<Testimonials />);

    expect(await screen.findByRole("link", { name: /4\.9.*21 reviews on Google/ })).toBeInTheDocument();
    expect(screen.queryByText(/As of/)).toBeNull();
  });

  it("labels only real Google reviews as Google reviews", async () => {
    api.getPublicReviews.mockResolvedValue([
      APPROVED_REVIEW,
      { id: 2, source: "google", authorName: "B", text: "From Google.", rating: 4 },
    ]);
    render(<Testimonials />);

    await screen.findByText("From Google.");
    expect(screen.getAllByText("Google review")).toHaveLength(1);
    expect(screen.getByText("Client testimonial")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^B/ }));
    expect(screen.getByRole("img", { name: "4 out of 5 stars" })).toBeInTheDocument();
  });

  it("shows one review at a time, chosen by name or by the arrows", async () => {
    api.getPublicReviews.mockResolvedValue([
      APPROVED_REVIEW,
      { id: 2, source: "manual", authorName: "Second client", text: "Another one." },
    ]);
    render(<Testimonials />);

    const shown = () => screen.getAllByRole("figure").map((el) => el.textContent);
    await screen.findByText("Another one.");
    expect(shown()).toEqual(["A genuine testimonial."]);

    fireEvent.click(screen.getByRole("button", { name: /Second client/ }));
    expect(shown()).toEqual(["Another one."]);
    expect(screen.getByRole("button", { name: /Second client/ })).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(screen.getByRole("button", { name: "Next review" })); // round to the first
    expect(shown()).toEqual(["A genuine testimonial."]);
  });

  it("opens on a review that says something, and keeps the brief ones", async () => {
    api.getPublicReviews.mockResolvedValue([
      { ...APPROVED_REVIEW, authorName: "Brief", text: "Very good." },
      { ...APPROVED_REVIEW, id: 2, authorName: "Fuller", text: "They planned our kitchen carefully and finished every corner of it well." },
    ]);
    render(<Testimonials />);

    await screen.findByRole("button", { name: /Fuller/ });
    expect(screen.getByRole("figure")).toHaveTextContent("They planned our kitchen");
    expect(screen.getByRole("button", { name: /Brief/ })).toBeInTheDocument();
  });

  it("shows no card for a rating left without a comment", async () => {
    api.getPublicReviews.mockResolvedValue([
      { id: 3, source: "google", authorName: "C", text: null, rating: 5 },
    ]);
    render(<Testimonials />);

    await waitFor(() => expect(document.querySelector(".animate-pulse, [class*=animate-pulse]")).toBeNull());
    expect(document.querySelector("figure")).toBeNull();
  });

  it("opens a long review in full on request", async () => {
    api.getPublicReviews.mockResolvedValue([{ ...APPROVED_REVIEW, text: "Lovely work. ".repeat(40) }]);
    render(<Testimonials />);

    fireEvent.click(await screen.findByRole("button", { name: "Read more" }));
    expect(screen.getByRole("button", { name: "Show less" })).toHaveAttribute("aria-expanded", "true");
  });

  it("renders no placeholder testimonial when nothing is approved", async () => {
    api.getPublicReviews.mockResolvedValue([]);
    render(<Testimonials />);

    await findCta();
    // No cards, no carousel affordances — an empty section must never invent
    // a quote to fill itself.
    expect(document.querySelector("figure")).toBeNull();
    expect(document.querySelector("blockquote")).toBeNull();
    expect(screen.queryByRole("group", { name: "Client reviews" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Next review" })).toBeNull();
  });

  it("records the same GA4 payload when fired from the empty state", async () => {
    api.getPublicReviews.mockResolvedValue([]);
    render(<Testimonials />);

    fireEvent.click(await findCta());
    await waitFor(() => {
      expect(window.gtag).toHaveBeenCalledWith("event", "google_review_click", {
        source_section: "testimonials",
        page_path: "/",
        cta_type: "outbound_link",
      });
    });
    expect(window.gtag).toHaveBeenCalledTimes(1);
  });

  it("keeps the reveal animation class when reviews arrive", async () => {
    /* Regression: useReveal adds .is-visible imperatively, then unobserves
       the node. If React rewrites className on a later render, that class is
       stripped and the heading/CTA sit at opacity 0 permanently — cards
       visible, everything around them blank. Any conditional class on a
       .reveal element brings this straight back. */
    let resolveReviews;
    api.getPublicReviews.mockReturnValue(
      new Promise((resolve) => {
        resolveReviews = resolve;
      }),
    );
    const { container } = render(<Testimonials />);

    const revealed = [...container.querySelectorAll(".reveal")];
    expect(revealed.length).toBeGreaterThan(0);
    revealed.forEach((el) => el.classList.add("is-visible"));

    resolveReviews([APPROVED_REVIEW]);
    await screen.findByText("A genuine testimonial.");

    revealed.forEach((el) => {
      expect(el).toHaveClass("reveal");
      expect(el).toHaveClass("is-visible");
    });
  });

  it("exposes no review or rating input of its own", async () => {
    api.getPublicReviews.mockResolvedValue([APPROVED_REVIEW]);
    render(<Testimonials />);

    await findCta();
    // Reviews are written on Google, synced, and moderated in the CRM. This
    // section collects nothing.
    expect(document.querySelector("form")).toBeNull();
    expect(document.querySelector("input")).toBeNull();
    expect(document.querySelector("textarea")).toBeNull();
  });
});
