"use client";

import { useState, useEffect, useRef } from "react";
import HeroSlideshow, { HERO_SLIDES, HERO_SLIDE_MS } from "./HeroSlideshow";
import GoogleRatingLink from "./GoogleRatingLink";
import QuoteForm from "./QuoteForm";
import { useContactModal } from "./ContactModalProvider";

/** One room, one line and the free quote card. */
export default function Hero() {
  const openContactModal = useContactModal();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (paused || reducedMotionRef.current) return undefined;
    const timer = setTimeout(() => setActive((i) => (i + 1) % HERO_SLIDES.length), HERO_SLIDE_MS);
    return () => clearTimeout(timer);
  }, [active, paused]);

  // Movement only, never opacity: the copy is readable in the very first paint
  // instead of staying invisible until the page's JavaScript has loaded.
  const enter = "animate-hero-rise";

  return (
    <section id="hero" className="min-h-hero relative isolate flex flex-col bg-sage-950">
      <HeroSlideshow active={active} className="absolute inset-0 -z-10" />

      <div className="shell flex flex-1 flex-col justify-center pb-10 pt-28 lg:pb-6">
        {/* Two equal columns whose tops and bottoms meet: the headline starts
            level with the card and the rating ends level with it. */}
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className={`flex flex-col justify-between gap-8 ${enter}`}>
            <div>
              <h1 className="font-display text-[1rem] font-semibold leading-snug text-white [text-shadow:0_1px_14px_rgba(12,24,16,0.75)] sm:text-[1.2rem] lg:-mt-1">
                Interior Design and Turnkey Execution in Kolkata, Serving Clients Across India
              </h1>
              <p className="mt-4 font-display text-[clamp(1.6rem,9.1vw,3.4rem)] font-semibold leading-[1] tracking-[-0.035em] text-white sm:text-[clamp(3.6rem,8.1vw,5.2rem)] lg:mt-6 lg:text-[clamp(3.5rem,5.2vw,4.7rem)]">
                Where every <br className="hidden lg:block" />
                room <br className="lg:hidden" />
                <span className="text-gold-light">
                  feels <br className="hidden lg:block" />
                  like home
                </span>
              </p>
            </div>
            <div>
              <p className="max-w-[28rem] text-[1.05rem] leading-[1.7] text-white/90">
                We build, furnish and finish homes and business spaces, from bare walls to handover.
              </p>
              <button
                type="button"
                onClick={() => openContactModal("hero")}
                className="btn mt-6 w-full border border-white/45 px-7 py-4 text-white backdrop-blur-md hover:border-white hover:bg-white/10 sm:w-auto"
              >
                Book a Free Consultation
              </button>
              <GoogleRatingLink dark sourceSection="hero" className="mt-6 !flex !pb-0" />
            </div>
          </div>

          <div id="free-quote" className="scroll-mt-20">
            <QuoteForm location="home_quote" title="Get your free quote" glass />
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-6">
          <p className="text-[0.88rem] text-white/80">{HERO_SLIDES[active].eyebrow}</p>
          <div className="flex items-center gap-3">
            {HERO_SLIDES.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Show picture ${index + 1}: ${item.eyebrow}`}
                aria-current={index === active}
                className="group py-3"
              >
                <span className={`block h-[3px] rounded-full transition-all duration-500 ${index === active ? "w-12 bg-white" : "w-6 bg-white/40 group-hover:bg-white/70"}`} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
