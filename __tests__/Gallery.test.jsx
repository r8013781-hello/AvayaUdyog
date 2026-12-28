import React from "react";
import { act, render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import Gallery from "../components/Gallery";
import QuoteForm from "../components/QuoteForm";
import { IMAGES } from "../lib/galleryImages";

describe("Gallery Component", () => {
  beforeEach(() => {
    localStorage.clear();
    act(() => window.dispatchEvent(new StorageEvent("storage")));
    global.fetch = vi.fn(() =>
      Promise.resolve({
        ok: true,
        headers: {
          get: () => "application/json",
        },
        json: () => Promise.resolve([]),
      }),
    );
  });

  afterEach(() => {
    global.fetch.mockRestore();
  });

  it("renders the Gallery header", async () => {
    render(<Gallery />);
    expect(screen.getByRole("heading", { level: 2 })).toHaveTextContent(
      /The interiors we design and build/i,
    );
  });

  // The gallery images are self-hosted stock photography (see commit 054f46d),
  // not photographs of delivered Avaya Udyog projects. Alt text must therefore
  // describe the room rather than attribute it to a completed project — this
  // guards against the attribution creeping back in.
  it("does not attribute gallery photography to completed projects", () => {
    render(<Gallery />);
    screen.getAllByRole("img").forEach((img) => {
      const alt = img.getAttribute("alt") || "";
      expect(alt.length).toBeGreaterThan(0);
      expect(alt).not.toMatch(/by Avaya Udyog|Avaya Udyog .*project/i);
    });
  });

  it("renders filter buttons with correct labels and default active", () => {
    render(<Gallery />);
    const allBtn = screen.getByRole("button", { name: /^all$/i });
    const residentialBtn = screen.getByRole("button", { name: /^bedrooms$/i });
    const commercialBtn = screen.getByRole("button", { name: /^business$/i });

    expect(allBtn).toBeInTheDocument();
    expect(residentialBtn).toBeInTheDocument();
    expect(commercialBtn).toBeInTheDocument();

    expect(allBtn).toHaveAttribute("aria-pressed", "true");
    expect(residentialBtn).toHaveAttribute("aria-pressed", "false");
    expect(commercialBtn).toHaveAttribute("aria-pressed", "false");
  });

  it("filter buttons change the filter state and ariat-pressed attribute", () => {
    render(<Gallery />);
    const residentialBtn = screen.getByRole("button", { name: /^bedrooms$/i });
    fireEvent.click(residentialBtn);
    expect(residentialBtn).toHaveAttribute("aria-pressed", "true");
    const allBtn = screen.getByRole("button", { name: /^all$/i });
    expect(allBtn).toHaveAttribute("aria-pressed", "false");
  });

  it("favorites toggle button adds and removes favorites in localStorage", async () => {
    render(<Gallery />);
    // The real aria-label is "Add {title} to favorites" — the image title
    // sits between "Add" and "to favorites", so it can never match a
    // literal "Add to favorites" substring.
    const firstFavoriteBtn = await screen.findAllByRole("button", {
      name: /^Add .+ to favorites$/i,
    });
    expect(firstFavoriteBtn.length).toBeGreaterThan(0);

    const firstBtn = firstFavoriteBtn[0];

    fireEvent.click(firstBtn);
    let favs = JSON.parse(localStorage.getItem("gallery-favorites"));
    expect(favs.length).toBe(1);

    fireEvent.click(firstBtn);
    favs = JSON.parse(localStorage.getItem("gallery-favorites"));
    expect(favs.length).toBe(0);
  });

  it("shows only the chosen room", () => {
    render(<Gallery full />);
    fireEvent.click(screen.getByRole("button", { name: /^kitchens$/i }));
    expect(screen.getAllByRole("button", { name: /^View .+ Kitchen$/ })).toHaveLength(
      IMAGES.filter((img) => img.room === "kitchen").length,
    );
  });

  it("shows the chosen interior large, and starts again when the room changes", () => {
    render(<Gallery />);
    fireEvent.click(screen.getByRole("button", { name: "Show Folk Art Bedroom" }));
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Folk Art Bedroom");
    fireEvent.click(screen.getByRole("button", { name: "Next interior" }));
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Sea Green Kitchen");
    fireEvent.click(screen.getByRole("button", { name: /^wardrobes$/i }));
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Deep Green Wardrobe");
    fireEvent.click(screen.getByRole("button", { name: "Previous interior" }));
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Cane and Green Wardrobe");
  });

  it("sends the saved designs with the quote request", async () => {
    render(<><Gallery /><QuoteForm /></>);
    fireEvent.click(screen.getByRole("button", { name: "Show Folk Art Bedroom" }));
    fireEvent.click(screen.getByRole("button", { name: "Add Folk Art Bedroom to favorites" }));
    expect(screen.getByText("1 interior saved")).toBeInTheDocument();
    ["A home", "2 BHK", "As soon as possible"].forEach((name) =>
      fireEvent.click(screen.getByRole("button", { name: new RegExp(`^${name}`) })),
    );
    expect(decodeURIComponent(screen.getByRole("link", { name: /Message us on WhatsApp/ }).href)).toMatch(
      /Wants work like: Folk Art Bedroom\./,
    );
  });
});
