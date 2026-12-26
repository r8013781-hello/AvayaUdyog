import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import ReviewsPanel from "../components/crm/ReviewsPanel";
import { NotificationsProvider } from "../lib/crm/notifications";
import { api } from "../lib/crm/api";
import tailwind from "../tailwind.config.js";

describe("Google reviews before Google is connected", () => {
  it("explains the wait plainly and does not offer a sync that can only fail", async () => {
    vi.spyOn(api, "getReviews").mockResolvedValue({
      reviews: [],
      google: { configured: false, missing: ["GOOGLE_CLIENT_ID"] },
    });
    render(<NotificationsProvider><ReviewsPanel /></NotificationsProvider>);
    expect(await screen.findByText("Google reviews aren't connected yet.")).toBeInTheDocument();
    expect(screen.queryByText(/GOOGLE_/)).toBeNull();
    expect(screen.getByRole("button", { name: "Sync from Google" })).toBeDisabled();
  });

  it("builds styles for the pop-up messages kept in lib/", () => {
    expect(tailwind.content.some((glob) => glob.startsWith("./lib/"))).toBe(true);
  });
});
