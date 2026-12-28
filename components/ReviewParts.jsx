"use client";

import { useState } from "react";
import { Star } from "lucide-react";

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

/* Google cuts its photos into circles unless the address leaves this part off. */
const squarePhoto = (url) => url?.replace(/-br\d+/, "");

export function Avatar({ name, photoUrl: givenUrl }) {
  const photoUrl = squarePhoto(givenUrl);
  const [failed, setFailed] = useState(false);
  if (photoUrl && !failed) {
    return (
      // Google refuses profile photos requested with a referrer from another site.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photoUrl}
        alt=""
        width={44}
        height={44}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-11 w-11 shrink-0 object-cover"
      />
    );
  }
  return (
    <span
      className="flex h-11 w-11 shrink-0 items-center justify-center bg-white/10 font-display text-lg text-white"
      aria-hidden="true"
    >
      {name?.[0] || "·"}
    </span>
  );
}
