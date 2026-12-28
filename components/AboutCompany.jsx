"use client";

import { ArrowRight } from "lucide-react";
import useReveal from "../hooks/useReveal";
import { handleImageError } from "../lib/imageFallback";
import { imageSize } from "../lib/imageDimensions";
import { useContactModal } from "./ContactModalProvider";
import { responsive } from "../lib/responsiveImage";

/** The founder and his promise. The quote is his exact words: never edit it. */
export default function AboutCompany() {
  const ref = useReveal();
  const openContactModal = useContactModal();

  return (
    <section id="about" className="relative scroll-mt-16 py-16 md:scroll-mt-20 lg:py-24">
      <div
        ref={ref}
        className="shell grid gap-9 md:grid-cols-[17rem_minmax(0,1fr)] md:gap-10 lg:grid-cols-[24rem_minmax(0,1fr)] lg:gap-20"
      >
        <div className="reveal self-start">
          <div className="portrait overflow-hidden bg-sage-100">
            <img
              src="/BISWANATH.jpeg"
              {...responsive("/BISWANATH.jpeg", "(min-width: 1024px) 384px, (min-width: 768px) 272px, 100vw")}
              {...imageSize("/BISWANATH.jpeg")}
              alt="Mr. Biswanath Adhikari, Founder & Director of Avaya Udyog"
              className="h-auto w-full"
              loading="lazy"
              decoding="async"
              onError={handleImageError}
            />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-9">
          <div>
            <h2 className="reveal max-w-[34rem] text-[1.05rem] font-normal leading-[1.6] text-ink-soft">
              An interior design and execution company in Kolkata with more than 35 years of experience
            </h2>
            <blockquote className="reveal mt-6 text-balance font-display text-[clamp(1.5rem,6.4vw,1.9rem)] font-normal leading-[1.32] tracking-[-0.02em] text-ink md:text-[1.6rem] lg:mt-8 lg:text-[clamp(1.9rem,2.75vw,2.6rem)]">
              “Every space we design carries a simple promise — it should feel like home the moment you step in, and
              feel like heirloom for years to come.”
            </blockquote>
          </div>

          <div
            id="founder"
            className="reveal flex scroll-mt-24 flex-col gap-6 border-t border-ink pt-6 lg:flex-row lg:items-center lg:justify-between"
          >
            <p>
              <span className="block font-display text-[1.25rem] tracking-[-0.01em] text-ink">Mr. Biswanath Adhikari</span>
              <span className="mt-1 block text-[1rem] text-ink-soft">Founder &amp; Director</span>
            </p>
            <button
              type="button"
              onClick={() => openContactModal("founder_cta")}
              className="btn-primary group w-full !rounded-none !font-medium sm:w-auto sm:self-start lg:self-auto"
            >
              Book a Free Consultation
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
