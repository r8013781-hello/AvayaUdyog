"use client";

import { useState } from "react";
import { Star } from "lucide-react";

/** Beyond this many characters a review is shortened behind "Read more". */
const LONG_REVIEW = 230;

export function GoogleMark({ size = 18, className = "" }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.3 9.14 5.38 12 5.38z" />
    </svg>
  );
}

/** Stars filled to the exact rating, so 4.7 doesn't look like 5. */
export function Stars({ rating, size = 16, className = "" }) {
  const row = (filled) =>
    [1, 2, 3, 4, 5].map((n) => (
      <Star key={n} size={size} className={`shrink-0 ${filled ? "fill-current" : "opacity-30"}`} />
    ));
  return (
    <span
      role="img"
      aria-label={`${rating} out of 5 stars`}
      className={`relative inline-flex ${className}`}
    >
      {row(false)}
      <span
        className="absolute inset-y-0 left-0 flex overflow-hidden"
        style={{ width: `${(rating / 5) * 100}%` }}
      >
        {row(true)}
      </span>
    </span>
  );
}

function Avatar({ name, photoUrl }) {
  const [failed, setFailed] = useState(false);
  if (photoUrl && !failed) {
    return (
      // Google refuses profile photos requested with a referrer from another site.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photoUrl}
        alt=""
        width={48}
        height={48}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-12 w-12 shrink-0 rounded-full object-cover ring-1 ring-line-strong"
      />
    );
  }
  return (
    <span
      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sage-100 font-display text-lg text-sage-700 ring-1 ring-line-strong"
      aria-hidden="true"
    >
      {name?.[0] || "·"}
    </span>
  );
}

export default function ReviewCard({ review }) {
  const [open, setOpen] = useState(false);
  const isGoogle = review.source === "google";
  const isLong = review.text.length > LONG_REVIEW;
  const date =
    review.reviewedAt &&
    new Date(review.reviewedAt).toLocaleDateString("en-IN", { month: "long", year: "numeric" });

  return (
    <figure
      data-card
      className="flex w-[86%] shrink-0 snap-start flex-col rounded-card bg-white p-6 shadow-float sm:w-[calc(50%-0.625rem)] sm:p-7 lg:w-[calc(33.333%-0.834rem)]"
    >
      <figcaption className="flex items-center gap-3.5">
        <Avatar name={review.authorName} photoUrl={review.authorPhotoUrl} />
        <div className="min-w-0 flex-1">
          <p className="line-clamp-2 break-words font-display text-[1.02rem] font-semibold leading-snug text-ink">
            {review.authorName}
          </p>
          {/* "Google review" means Google holds the original. A testimonial
              the studio typed in must never carry that label. */}
          <p className="mt-0.5 truncate text-[0.8rem] text-ink-muted">
            {isGoogle ? "Google review" : review.authorRole || "Client testimonial"}
          </p>
        </div>
        {isGoogle && <GoogleMark size={20} className="shrink-0" />}
      </figcaption>

      {/* No stars when the client never gave a score: five empty ones would
          read as a zero-star review. */}
      {(typeof review.rating === "number" || date) && (
        <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
          {typeof review.rating === "number" && (
            <Stars rating={review.rating} className="text-gold" />
          )}
          {date && <span className="text-[0.8rem] text-ink-muted">{date}</span>}
        </div>
      )}

      <blockquote
        className={`mt-4 whitespace-pre-line text-[0.96rem] leading-[1.75] text-ink-soft ${
          isLong && !open ? "line-clamp-6" : ""
        }`}
      >
        {review.text}
      </blockquote>
      {isLong && (
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          className="mt-1 self-start py-2 text-[0.85rem] font-bold text-sage-700 underline underline-offset-4 hover:text-sage-900"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </figure>
  );
}
