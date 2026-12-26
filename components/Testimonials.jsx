"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import useGoogleRating from "../hooks/useGoogleRating";
import useReveal from "../hooks/useReveal";
import { api } from "../lib/api";
import { trackGoogleReviewClick } from "../lib/tracking";
import { GOOGLE_PROFILE_URL, GOOGLE_REVIEW_URL } from "../lib/googleProfile";
import ReviewCard, { GoogleMark, Stars } from "./ReviewCard";

/**
 * Client reviews and the studio's Google rating.
 *
 * The site never talks to Google. The backend copies the listing's reviews
 * into the CRM, a super admin approves them, and this reads the approved ones
 * plus the listing's overall rating.
 *
 * There is deliberately no fallback quote: with nothing approved, or the
 * request failing, the cards are simply absent. The rating panel and the
 * review button always stay, because they don't depend on our server.
 */
export default function Testimonials() {
  const ref = useReveal();
  const trackRef = useRef(null);
  const [reviews, setReviews] = useState(null); // null while loading
  const rating = useGoogleRating();
  const [position, setPosition] = useState({ first: 0, atStart: true, atEnd: true });

  useEffect(() => {
    let cancelled = false;
    api
      .getPublicReviews()
      .then((data) => {
        // A rating left without a comment has nothing to put on a card.
        if (!cancelled) setReviews(Array.isArray(data) ? data.filter((r) => r.text) : []);
      })
      .catch(() => {
        if (!cancelled) setReviews([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const cardStep = () => {
    const card = trackRef.current?.querySelector("[data-card]");
    return card ? card.offsetWidth + 20 /* gap-5 */ : 0;
  };

  const syncPosition = useCallback(() => {
    const track = trackRef.current;
    const step = cardStep();
    if (!track || !step) return;
    setPosition({
      first: Math.round(track.scrollLeft / step),
      atStart: track.scrollLeft < 4,
      atEnd: track.scrollLeft + track.clientWidth > track.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    syncPosition();
    window.addEventListener("resize", syncPosition);
    return () => window.removeEventListener("resize", syncPosition);
  }, [reviews, syncPosition]);

  const move = (direction) => {
    trackRef.current?.scrollBy({
      left: direction * cardStep(),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  const trackClick = (ctaType) =>
    trackGoogleReviewClick({
      sourceSection: "testimonials",
      pagePath: window.location.pathname,
      ctaType,
    });

  const loading = reviews === null;
  const hasReviews = !loading && reviews.length > 0;
  const canScroll = hasReviews && !(position.atStart && position.atEnd);
  const arrowClass =
    "flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 hover:border-gold-light hover:text-gold-light disabled:pointer-events-none disabled:opacity-30";

  return (
    <section id="testimonials" className="section bg-sage-900">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.07)_1px,transparent_0)] [background-size:28px_28px]" />
        <div className="absolute left-1/4 -top-20 h-96 w-96 rounded-full bg-sage-500/25 blur-[130px]" />
        <div className="absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-gold/[0.12] blur-[120px]" />
      </div>

      <div ref={ref} className="shell relative">
        {/* The className on a .reveal element must never change across a
            re-render. useReveal adds .is-visible imperatively and then
            unobserves the node, so React rewriting this attribute later
            strips that class and the element is stuck at opacity 0 forever. */}
        <div className="reveal grid items-end gap-9 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            <span className="eyebrow !text-gold-light">Client Stories</span>
            <h2 className="display display-fluid mt-6 text-white lg:!text-[2.5rem]">
              Trusted by the people
              <br />
              <span className="accent text-gold-light">who live in our work.</span>
            </h2>
          </div>

          <div className="rounded-card border border-white/15 bg-white/[0.07] p-6 sm:p-7">
            {/* The rating is a claim, so it links to the place that proves it. */}
            <a
              href={GOOGLE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick("view_profile")}
              className="group flex items-center gap-5"
            >
              <span className="font-display text-[3.25rem] font-semibold leading-none text-white">
                {rating.rating.toFixed(1)}
              </span>
              <span className="min-w-0">
                <Stars rating={rating.rating} size={20} className="text-gold-light" />
                <span className="mt-1.5 flex items-center gap-2 text-[0.94rem] font-semibold text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white">
                    <GoogleMark size={14} />
                  </span>
                  <span className="underline decoration-white/40 underline-offset-4 transition-colors group-hover:decoration-gold-light">
                    {rating.count} reviews on Google
                  </span>
                </span>
                {rating.checked && (
                  <span className="mt-1.5 block text-[0.8rem] text-sage-100/80">
                    As of {rating.checked}
                  </span>
                )}
              </span>
            </a>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick("outbound_link")}
              className="btn mt-6 w-full border border-gold-light/60 px-6 py-3.5 text-gold-light hover:border-gold-light hover:bg-white/10"
            >
              Review us on Google
            </a>
          </div>
        </div>

        {loading && (
          <div className="mt-10 flex gap-5 overflow-hidden" aria-hidden="true">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-64 w-[86%] shrink-0 rounded-card bg-white/[0.07] motion-safe:animate-pulse sm:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]"
              />
            ))}
          </div>
        )}

        {/* One scroll-snapped track at every size: swipe on touch, arrows and
            keyboard elsewhere. */}
        {hasReviews && (
          <div
            ref={trackRef}
            onScroll={syncPosition}
            tabIndex={0}
            role="group"
            aria-label="Client reviews"
            className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light"
          >
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}

        {canScroll && (
          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="text-[0.9rem] tabular-nums text-sage-100/80">
              {position.atEnd ? reviews.length : position.first + 1} of {reviews.length}
            </p>
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => move(-1)}
                disabled={position.atStart}
                aria-label="Previous review"
                className={arrowClass}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                disabled={position.atEnd}
                aria-label="Next review"
                className={arrowClass}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        )}

        <p
          className="reveal mx-auto mt-12 flex max-w-2xl items-center justify-center gap-3.5 text-center text-[0.94rem] leading-[1.7] text-sage-100/80"
          data-reveal-delay="0.1s"
        >
          <ShieldCheck size={20} className="hidden shrink-0 text-gold-light sm:block" />
          <span>
            Every client receives the same promise:{" "}
            <span className="font-semibold text-white">homely atmosphere, home-like care</span>, and
            100% satisfaction.
          </span>
        </p>
      </div>
    </section>
  );
}
