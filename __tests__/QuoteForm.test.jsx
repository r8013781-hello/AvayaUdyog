import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";

const submitEnquiry = vi.fn();
vi.mock("../lib/api", () => ({ api: { submitEnquiry: (...a) => submitEnquiry(...a) }, warmUpApi: vi.fn() }));

import QuoteForm from "../components/QuoteForm";
import { QUOTE_SPACES } from "../lib/quoteOptions";
import { PROJECT_TYPES } from "../lib/projectTypes";

const click = (name) => fireEvent.click(screen.getByRole("button", { name }));
const fill = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const toLastStep = () => {
  click(/A home/);
  click("2 BHK");
  click("In 1 to 3 months");
};

describe("QuoteForm", () => {
  beforeEach(() => submitEnquiry.mockReset());

  it("sends the answers the CRM needs", async () => {
    submitEnquiry.mockResolvedValueOnce({ id: 1 });
    render(<QuoteForm />);
    toLastStep();
    click("WhatsApp");
    fill("Your name", "Asha Rao");
    fill("Phone number", "98300 00001");
    click(/Get my free quote/);
    await screen.findByText(/We have your details/);
    expect(submitEnquiry).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Asha Rao",
        project_type: "Residential",
        message: "Free quote request. Space: home (2 BHK). Start: In 1 to 3 months. Contact by: WhatsApp.",
      }),
    );
  });

  it("asks for a name and a full phone number before sending", () => {
    render(<QuoteForm />);
    toLastStep();
    fill("Phone number", "12345");
    click(/Get my free quote/);
    expect(screen.getByText("Please enter your name")).toBeInTheDocument();
    expect(screen.getByText("Please enter a 10-digit phone number")).toBeInTheDocument();
    expect(submitEnquiry).not.toHaveBeenCalled();
  });

  it("never claims success when sending fails, and keeps the typing", async () => {
    submitEnquiry.mockRejectedValueOnce(new Error("down"));
    render(<QuoteForm />);
    toLastStep();
    fill("Your name", "Ravi");
    fill("Phone number", "9830000002");
    click(/Get my free quote/);
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent(/didn't go through/));
    expect(screen.getByLabelText("Your name")).toHaveValue("Ravi");
  });

  it("goes back without losing the earlier answer, and forgets a size that no longer fits", () => {
    render(<QuoteForm />);
    toLastStep();
    click("Back");
    click("Back");
    expect(screen.getByRole("button", { name: "2 BHK" }).className).toMatch(/bg-sage-50 text/);
    click("Back");
    click(/A business space/);
    expect(screen.getByRole("button", { name: "Office" })).toBeInTheDocument();
  });

  it("uses only project types the server accepts", () => {
    const allowed = PROJECT_TYPES.map((t) => t.value);
    QUOTE_SPACES.forEach((s) => expect(allowed).toContain(s.project));
  });
});
