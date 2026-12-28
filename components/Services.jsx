"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AudienceRoutes from "./AudienceRoutes";
import { useContactModal } from "./ContactModalProvider";
import { startQuote } from "../lib/startQuote";

/**
 * Execution is the business, so it is the one offer here. Design on its own is
 * still available, as a line below it. Neither has a page, so the footer links
 * to these blocks by id.
 */
export default function Services() {
  const openContactModal = useContactModal();

  return (
    <section
      id="services"
      className="relative scroll-mt-16 overflow-hidden bg-sage-950 py-16 lg:py-14"
    >
      <div className="shell w-full">
        <div className="relative z-[1] flex items-baseline justify-between gap-8">
        <h2 className="font-display text-[clamp(1.75rem,7.4vw,2.4rem)] font-normal leading-[1.15] tracking-[-0.02em] text-white lg:text-[clamp(2rem,2.7vw,2.4rem)]">
          Homes and businesses, built with care.
        </h2>
        <p className="hidden shrink-0 text-[0.85rem] text-white/75 lg:block">3D views and reference pictures.</p>
        </div>
        <div className="mt-8 lg:mt-6">
          <AudienceRoutes />
        </div>

        <div className="relative mt-10 grid items-center gap-7 lg:mt-8 lg:grid-cols-2 lg:gap-16">
          <div id="turnkey-execution" className="scroll-mt-24 text-white">
            <h3 className="font-display text-[1.3rem] font-normal tracking-[-0.01em]">Complete execution</h3>
            <p className="mt-2 max-w-md text-[1rem] leading-[1.65] text-white/85">
              We design it, build it and manage every detail on site through to the final styling.
            </p>
          </div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <Link
              href="/free-quote"
              onClick={(event) => startQuote(event, { source: "services" })}
              className="btn group !rounded-none bg-white px-7 py-4 !font-medium text-ink transition-colors duration-300 hover:bg-gold-light"
            >
              Get a Free Quote
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <p id="design-consultation" className="scroll-mt-24 text-[0.95rem] text-white/85">
              Only the design?{" "}
              <button
                type="button"
                onClick={() => openContactModal("services_design-consultation")}
                className="py-1 text-white underline decoration-white/50 underline-offset-4 transition-colors duration-300 hover:decoration-white"
              >
                Talk to us
              </button>
            </p>
          </div>
        </div>
        <p className="relative mt-6 text-[0.85rem] text-white/75 lg:hidden">3D views and reference pictures.</p>
      </div>
    </section>
  );
}
