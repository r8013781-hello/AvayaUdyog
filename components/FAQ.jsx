"use client";

import { WhatsAppGlyph } from "./BrandLogos";
import { Phone, Plus } from "lucide-react";
import useReveal from "../hooks/useReveal";
import { FAQS } from "../lib/faqs";
import { trackPhoneClick, trackWhatsAppClick } from "../lib/tracking";

/**
 * Rendered as native <details>/<summary>: the open/closed state, keyboard
 * behaviour and screen-reader semantics all come from the browser, so there
 * is no accordion state to write or get wrong. Content lives in lib/faqs.js,
 * shared with the page's FAQPage JSON-LD. The smooth opening is in globals.css;
 * browsers without it simply open at once.
 */
export default function FAQ() {
  const ref = useReveal();

  return (
    <section id="faq" className="relative scroll-mt-16 border-t border-line-strong py-16 md:scroll-mt-20 lg:py-20">
      <div ref={ref} className="shell grid gap-9 lg:grid-cols-[21rem_minmax(0,1fr)] lg:gap-20">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-[clamp(1.75rem,7.4vw,2.4rem)] font-normal leading-[1.15] tracking-[-0.02em] text-ink lg:text-[clamp(2rem,2.7vw,2.4rem)]">
            Before you get in touch.
          </h2>
          <p className="mt-4 text-[1.05rem] leading-[1.6] text-ink-soft">Have another question? Just ask us.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href="tel:+917980640714"
              onClick={() => trackPhoneClick("faq")}
              className="btn-primary h-14 !rounded-none !py-0 !font-medium"
            >
              <Phone size={17} strokeWidth={1.5} aria-hidden="true" />
              Call +91 79806 40714
            </a>
            <a
              href="https://wa.me/917980640714"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("faq")}
              className="btn h-14 !rounded-none border border-ink px-7 !font-medium text-ink hover:bg-ink hover:text-white"
            >
              <WhatsAppGlyph size={17} />
              Ask on WhatsApp
            </a>
          </div>
        </div>

        {/* Not a <dl>: <details> is not a permitted child of a description
            list, and the question/answer relationship is already carried by
            <summary> and its disclosure semantics. */}
        <div className="reveal border-t border-ink" data-reveal-delay="0.12s">
          {FAQS.map(({ q, a }, index) => (
            <details key={q} open={index === 0} className="answer group border-b border-line-strong">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-[1.12rem] font-normal leading-snug tracking-[-0.01em] text-ink sm:text-[1.2rem]">
                  {q}
                </h3>
                <Plus
                  size={22}
                  strokeWidth={1.3}
                  aria-hidden="true"
                  className="shrink-0 text-ink transition-transform duration-500 ease-smooth group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[40rem] pb-7 pr-8 text-[1.02rem] leading-[1.7] text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
