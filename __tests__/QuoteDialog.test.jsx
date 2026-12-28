import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";

vi.mock("../lib/api", () => ({ api: { submitEnquiry: vi.fn() }, warmUpApi: vi.fn() }));

import QuoteDialog from "../components/QuoteDialog";
import { startQuote } from "../lib/startQuote";

const Page = () => (
  <>
    <a href="/free-quote" onClick={(event) => startQuote(event)}>Quote</a>
    <QuoteDialog />
  </>
);

describe("QuoteDialog", () => {
  it("opens over the page instead of leaving it, then closes", () => {
    render(<Page />);
    // fireEvent returns false when the click was cancelled, i.e. no page change.
    expect(fireEvent.click(screen.getByText("Quote"))).toBe(false);
    expect(screen.getByText("What can we build for you?")).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Close", { selector: "button" }));
    expect(screen.queryByText("What can we build for you?")).toBeNull();
    expect(document.body.style.overflow).toBe("");
  });

  it("uses the page's own quote card when there is one", () => {
    Element.prototype.scrollIntoView = vi.fn();
    render(<><Page /><section id="free-quote" /></>);
    expect(fireEvent.click(screen.getByText("Quote"))).toBe(false);
    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
    expect(screen.queryByText("What can we build for you?")).toBeNull();
  });
});
