"use client";

import { WhatsAppGlyph } from "./BrandLogos";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FileText, Phone } from "lucide-react";
import { startQuote } from "../lib/startQuote";
import { trackCTAClick, trackPhoneClick, trackWhatsAppClick } from "../lib/tracking";

const item = "flex flex-1 flex-col items-center justify-center gap-1 text-[0.82rem] font-semibold";

/** Phones only: call, chat or ask for a quote from anywhere on the page. */
export default function QuickBar() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > 320);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      {/* Keeps the last lines of the footer clear of the bar. */}
      <div className="h-[calc(4rem+env(safe-area-inset-bottom))] bg-sage-50 sm:hidden" aria-hidden="true" />
      <nav
        aria-label="Quick contact"
        className={`fixed inset-x-0 bottom-0 z-[55] flex h-[calc(4rem+env(safe-area-inset-bottom))] border-t border-line-strong bg-white pb-[env(safe-area-inset-bottom)] shadow-float transition-[transform,visibility] duration-300 sm:hidden ${
          shown ? "visible translate-y-0" : "invisible translate-y-full"
        }`}
      >
        <a href="tel:+917980640714" onClick={() => trackPhoneClick("quick_bar")} className={`${item} text-ink`}>
          <Phone size={19} aria-hidden="true" /> Call
        </a>
        <a
          href="https://wa.me/917980640714"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("quick_bar")}
          className={`${item} text-ink`}
        >
          <WhatsAppGlyph size={19} /> WhatsApp
        </a>
        <Link href="/free-quote" onClick={(event) => {
            trackCTAClick("Get a Free Quote", "quick_bar");
            startQuote(event, { source: "quick_bar" });
          }} className={`${item} flex-[1.4] bg-sage-800 text-white`}>
          <FileText size={19} aria-hidden="true" /> Free Quote
        </Link>
      </nav>
    </>
  );
}
