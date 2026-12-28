"use client";

import useGoogleRating from "../hooks/useGoogleRating";
import { GOOGLE_PROFILE_URL } from "../lib/googleProfile";
import { trackGoogleReviewClick } from "../lib/tracking";
import { GoogleMark, Stars } from "./ReviewParts";

/**
 * The Google rating on one line, linked to the listing that proves it.
 * `dark` is for use over a photograph or a dark band.
 */
export default function GoogleRatingLink({ sourceSection, dark = false, className = "" }) {
  const rating = useGoogleRating();

  return (
    <a
      href={GOOGLE_PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackGoogleReviewClick({
          sourceSection,
          pagePath: window.location.pathname,
          ctaType: "view_profile",
        })
      }
      className={`group inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 py-1 text-[0.95rem] font-semibold ${
        dark ? "text-white" : "text-ink"
      } ${className}`}
    >
      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white">
        <GoogleMark size={14} />
      </span>
      <span className="tabular-nums">{rating.rating.toFixed(1)}</span>
      <Stars rating={rating.rating} size={15} className={dark ? "text-gold-light" : "text-gold-deep"} />
      <span
        className={`underline underline-offset-4 ${
          dark ? "decoration-white/40 group-hover:decoration-gold-light" : "decoration-line-strong group-hover:decoration-gold-deep"
        }`}
      >
        {rating.count} Google reviews
      </span>
      {rating.checked && (
        <span className={`text-[0.8rem] font-normal ${dark ? "text-white/70" : "text-ink-muted"}`}>
          {rating.checked}
        </span>
      )}
    </a>
  );
}
