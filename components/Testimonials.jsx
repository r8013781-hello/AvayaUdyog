"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import useGoogleRating from "../hooks/useGoogleRating";
import useReveal from "../hooks/useReveal";
import { api } from "../lib/api";
import { startQuote } from "../lib/startQuote";
import { trackGoogleReviewClick } from "../lib/tracking";
import { GOOGLE_PROFILE_URL, GOOGLE_REVIEW_URL } from "../lib/googleProfile";
import { Avatar, GoogleMark, Stars } from "./ReviewParts";

/** Beyond this many characters a review is shortened behind "Read more". */
const LONG_REVIEW = 230;

/** Under this, a review is a few kind words rather than an account of the work. */
const BRIEF_REVIEW = 60;

/* Opens on a review that says something about the work. The CRM's order is
   otherwise kept, and nothing is left out. */
function arrange(list) {
  const written = list.filter((r) => r.text);
  const brief = (r) => r.text.length < BRIEF_REVIEW;
  return [...written.filter((r) => !brief(r)), ...written.filter(brief)];
}

/* A short review is set large; a long one steps down so it still fits. */
function quoteSize(length) {
  if (length <= 100) return "text-[clamp(1.55rem,3vw,2.6rem)] leading-[1.25]";
  if (length <= LONG_REVIEW) return "text-[clamp(1.3rem,2.2vw,1.9rem)] leading-[1.4]";
  return "text-[clamp(1.12rem,1.6vw,1.35rem)] leading-[1.6]";
}

function Quote({ review, active }) {
  const [open, setOpen] = useState(false);
  const isLong = review.text.length > LONG_REVIEW;
  const textRef = useRef(null);
  const [cutOff, setCutOff] = useState(isLong);

  // "Read more" only where the screen really is too narrow for all of it.
  useEffect(() => {
    if (!isLong || open) return undefined;
    const measure = () => {
      const text = textRef.current;
      if (text?.clientHeight) setCutOff(text.scrollHeight > text.clientHeight + 2);
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [isLong, open]);

  const date =
    review.reviewedAt &&
    new Date(review.reviewedAt).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  const hasRating = typeof review.rating === "number";

  return (
    <figure
      aria-hidden={!active}
      aria-label={`Review by ${review.authorName}`}
      className={`col-start-1 row-start-1 transition-[opacity,transform,visibility] ease-smooth motion-reduce:transition-none ${
        active ? "visible opacity-100 delay-200 duration-700" : "invisible translate-y-4 opacity-0 duration-200"
      }`}
    >
      {/* No stars when the client never gave a score: five empty ones would
          read as a zero-star review. */}
      {(hasRating || date) && (
        <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-1">
          {hasRating && <Stars rating={review.rating} className="text-gold-light" />}
          {date && <span className="text-[0.9rem] text-white/75">{date}</span>}
        </div>
      )}
      <blockquote
        ref={textRef}
        className={`max-w-[46rem] whitespace-pre-line font-display font-normal tracking-[-0.01em] text-white ${quoteSize(review.text.length)} ${
          isLong && !open ? "line-clamp-6" : ""
        }`}
      >
        {review.text}
      </blockquote>
      {cutOff && (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="mt-3 py-2 text-[0.95rem] text-white underline decoration-white/50 underline-offset-4 transition-colors duration-300 hover:decoration-white"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </figure>
  );
}

/**
 * What clients say, beside the studio's Google rating.
 *
 * The site never talks to Google. The backend copies the listing's reviews
 * into the CRM, a super admin approves them, and this reads the approved ones
 * plus the listing's overall rating.
 *
 * There is deliberately no fallback quote: with nothing approved, or the
 * request failing, the quotes are simply absent. The rating and both links
 * always stay, because they don't depend on our server.
 */
export default function Testimonials() {
  const ref = useReveal();
  const namesRef = useRef(null);
  const [reviews, setReviews] = useState(null); // null while loading
  const [current, setCurrent] = useState(0);
  const rating = useGoogleRating();

  useEffect(() => {
    let cancelled = false;
    api
      .getPublicReviews()
      .then((data) => {
        // A rating left without a comment has nothing to quote.
        if (!cancelled) setReviews(Array.isArray(data) ? arrange(data) : []);
      })
      .catch(() => {
        if (!cancelled) setReviews([]);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const loading = reviews === null;
  const count = reviews?.length ?? 0;

  const choose = (index) => {
    const next = (index + count) % count;
    setCurrent(next);
    // Moves the row of names only, never the page.
    const row = namesRef.current;
    const name = row?.children[next];
    if (!name) return;
    row.scrollTo?.({
      left: name.offsetLeft - (row.clientWidth - name.offsetWidth) / 2,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  const trackClick = (ctaType) =>
    trackGoogleReviewClick({
      sourceSection: "testimonials",
      pagePath: window.location.pathname,
      ctaType,
    });

  const arrowClass =
    "flex h-12 w-12 items-center justify-center border border-white/30 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink";

  return (
    <section id="testimonials" className="section bg-sage-950 lg:!py-20">
      <div ref={ref} className="shell relative">
        {/* The className on a .reveal element must never change across a
            re-render. useReveal adds .is-visible imperatively and then
            unobserves the node, so React rewriting this attribute later
            strips that class and the element is stuck at opacity 0 forever. */}
        <h2 className="reveal font-display text-[clamp(1.75rem,7.4vw,2.4rem)] font-normal leading-[1.15] tracking-[-0.02em] text-white lg:text-[clamp(2rem,2.7vw,2.4rem)]">
          Trusted by the people we build for.
        </h2>

        <div className="mt-9 grid gap-10 lg:mt-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20">
          {/* The rating is a claim, so it links to the place that proves it. */}
          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackClick("view_profile")}
            className="group flex items-center gap-6 self-start text-white lg:block"
          >
            <span className="block font-display text-[4.5rem] font-normal leading-[0.85] tracking-[-0.04em] lg:-mt-3 lg:text-[7rem]">
              {rating.rating.toFixed(1)}
            </span>
            <span className="block lg:mt-7">
              <Stars rating={rating.rating} size={19} className="text-gold-light" />
              <span className="mt-2.5 flex items-center gap-2.5 text-[1rem]">
                <GoogleMark size={18} className="shrink-0" />
                <span className="underline decoration-white/40 underline-offset-4 transition-colors duration-300 group-hover:decoration-white">
                  {rating.count} reviews on Google
                </span>
              </span>
              {rating.checked && (
                <span className="mt-1.5 block text-[0.88rem] text-white/75">As of {rating.checked}</span>
              )}
            </span>
          </a>

          {loading && (
            <div aria-hidden="true" className="min-h-[15rem] space-y-5 motion-safe:animate-pulse">
              <div className="h-8 w-full max-w-[40rem] bg-white/[0.07]" />
              <div className="h-8 w-4/5 max-w-[32rem] bg-white/[0.07]" />
              <div className="h-8 w-1/2 max-w-[20rem] bg-white/[0.07]" />
            </div>
          )}

          {/* Every quote shares one cell, so changing it never moves the page. */}
          {count > 0 && (
            <div aria-live="polite" className="grid">
              {reviews.map((review, index) => (
                <Quote key={review.id} review={review} active={index === current} />
              ))}
            </div>
          )}
        </div>

        {count > 0 && (
          <div
            ref={namesRef}
            role="group"
            aria-label="Client reviews"
            className="no-scrollbar relative -mx-5 mt-10 flex overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:mt-12 lg:px-0"
          >
            {reviews.map((review, index) => {
              const active = index === current;
              const isGoogle = review.source === "google";
              return (
                <button
                  key={review.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => choose(index)}
                  className={`relative flex w-[15rem] shrink-0 items-center gap-3.5 border-t border-white/25 py-5 pr-5 text-left text-white transition-opacity duration-300 lg:w-auto lg:min-w-[12.5rem] lg:flex-1 ${
                    active ? "" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -top-px h-0.5 origin-left bg-gold-light transition-transform duration-700 ease-smooth ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                  <Avatar name={review.authorName} photoUrl={review.authorPhotoUrl} />
                  <span className="min-w-0">
                    <span className="line-clamp-2 break-words text-[1rem] leading-snug">{review.authorName}</span>
                    {/* "Google review" means Google holds the original. A testimonial
                        the studio typed in must never carry that label. */}
                    <span className="mt-0.5 block text-[0.86rem] text-white/80">
                      {isGoogle ? "Google review" : review.authorRole || "Client testimonial"}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <Link
              href="/free-quote"
              onClick={(event) => startQuote(event, { source: "testimonials" })}
              className="btn group h-14 w-full !rounded-none bg-white px-7 !font-medium text-ink transition-colors duration-300 hover:bg-gold-light sm:w-auto"
            >
              Get a Free Quote
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackClick("outbound_link")}
              className="btn group h-14 w-full !justify-start !gap-0 !rounded-none border border-white !font-medium text-white hover:bg-white hover:text-ink sm:w-auto"
            >
              <span className="flex h-full w-14 shrink-0 items-center justify-center bg-white">
                <GoogleMark size={22} />
              </span>
              <span className="flex-1 px-6 text-center">Review us on Google</span>
            </a>
          </div>
          {count > 1 && (
            <div className="order-first flex items-center gap-5 md:order-none">
              <div className="flex">
                <button type="button" onClick={() => choose(current - 1)} aria-label="Previous review" className={arrowClass}>
                  <ChevronLeft size={20} strokeWidth={1.4} />
                </button>
                <button type="button" onClick={() => choose(current + 1)} aria-label="Next review" className={`${arrowClass} -ml-px`}>
                  <ChevronRight size={20} strokeWidth={1.4} />
                </button>
              </div>
              <p className="text-[0.95rem] tabular-nums text-white/80">
                {current + 1} of {count}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
