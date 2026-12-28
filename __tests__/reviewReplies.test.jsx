import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { draftReply, needsReply, personalReplyReason } from "../lib/crm/reviewReplies";

const replyToReview = vi.fn();
const toast = { success: vi.fn(), error: vi.fn() };
vi.mock("../lib/crm/api", () => ({ api: { replyToReview: (...args) => replyToReview(...args) } }));
vi.mock("../lib/crm/notifications", () => ({ useToast: () => toast }));

import ReviewReply from "../components/crm/ReviewReply";

const review = (over) => ({
  id: 3, source: "google", authorName: "Suraj Shaw", rating: 5, text: "Great work", replyText: null,
  reviewedAt: "2027-01-05T09:00:00Z", ...over,
});

describe("suggested replies", () => {
  it("thanks a happy customer by first name", () => {
    expect(draftReply(review())).toMatch(/^Hello Suraj\. [\s\S]*Team Avaya Udyog$/);
    expect(draftReply(review({ authorName: "Mr. Rakesh Tanwani" }))).toMatch(/^Hello Rakesh\. /);
  });

  it("leaves the name out when there isn't a real one", () => {
    ["Google user", "A", "user_123", ""].forEach((authorName) => {
      expect(draftReply(review({ authorName }))).not.toMatch(/^Hello/);
    });
  });

  it("thanks for the rating, not for words, when there is no comment", () => {
    [1, 2, 3].forEach((id) => {
      const draft = draftReply(review({ id, text: null, rating: 4 }));
      expect(draft).toMatch(/\b4[ -]star/);
      expect(draft).not.toMatch(/words|sharing/);
    });
  });

  it("varies from one review to the next", () => {
    expect(new Set([1, 2, 3].map((id) => draftReply(review({ id })))).size).toBe(3);
  });

  it("suggests nothing for a low rating or a possible complaint", () => {
    [
      { rating: 3 },
      { rating: 1, text: "Lovely" },
      { rating: null },
      { text: "Nice design but the work was delayed" },
      { text: "I didn’t like the finish" },
    ].forEach((over) => {
      expect(draftReply(review(over))).toBe("");
      expect(personalReplyReason(review(over))).toBeTruthy();
    });
  });

  it("counts only unanswered Google reviews", () => {
    expect(needsReply(review())).toBe(true);
    expect(needsReply(review({ replyText: "Thanks" }))).toBe(false);
    expect(needsReply(review({ source: "manual" }))).toBe(false);
  });

  it("does not ask about reviews from before the listing was connected", () => {
    expect(needsReply(review({ reviewedAt: "2026-12-27T18:00:00Z" }))).toBe(false);
    expect(needsReply(review({ reviewedAt: "2026-12-28T12:00:00Z" }))).toBe(true);
  });
});

describe("ReviewReply", () => {
  const show = (over, props) => {
    const onReplied = vi.fn();
    render(<ReviewReply review={review(over)} connected onReplied={onReplied} {...props} />);
    return onReplied;
  };
  beforeEach(() => vi.clearAllMocks());

  it("posts only when the button is pressed", async () => {
    replyToReview.mockResolvedValueOnce({ id: 3, replyText: "x" });
    const onReplied = show();
    expect(replyToReview).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Post reply" }));
    await waitFor(() => expect(onReplied).toHaveBeenCalled());
    expect(replyToReview).toHaveBeenCalledWith(3, { text: draftReply(review()), replace: false });
  });

  it("keeps the box closed on an older review until it is asked for", () => {
    show({ reviewedAt: "2026-12-10T09:00:00Z" });
    expect(screen.queryByLabelText("Reply on Google")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Write a reply" }));
    expect(screen.getByLabelText("Reply on Google")).toHaveValue(draftReply(review()));
  });

  it("keeps the text when Google refuses", async () => {
    replyToReview.mockRejectedValueOnce(new Error("not approved"));
    const onReplied = show();
    fireEvent.change(screen.getByLabelText("Reply on Google"), { target: { value: "My own words" } });
    fireEvent.click(screen.getByRole("button", { name: "Post reply" }));
    await waitFor(() => expect(toast.error).toHaveBeenCalled());
    expect(screen.getByLabelText("Reply on Google")).toHaveValue("My own words");
    expect(onReplied).not.toHaveBeenCalled();
  });

  it("starts empty for an unhappy customer, and can't post while Google isn't connected", () => {
    show({ rating: 2 });
    expect(screen.getByLabelText("Reply on Google")).toHaveValue("");
    expect(screen.getByRole("button", { name: "Post reply" })).toBeDisabled();
    show({ id: 4 }, { connected: false });
    screen.getAllByRole("button", { name: "Post reply" }).forEach((b) => expect(b).toBeDisabled());
  });

  it("shows a reply already on Google and marks an edit as a replacement", async () => {
    replyToReview.mockResolvedValueOnce({ id: 3 });
    show({ replyText: "Thanks Suraj" });
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    fireEvent.change(screen.getByLabelText("Edit your reply"), { target: { value: "Thank you Suraj" } });
    fireEvent.click(screen.getByRole("button", { name: "Post reply" }));
    await waitFor(() =>
      expect(replyToReview).toHaveBeenCalledWith(3, { text: "Thank you Suraj", replace: true }),
    );
  });
});
