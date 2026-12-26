"use client";

import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { GOOGLE_RATING } from "../lib/googleProfile";

let pending = null;

/** Several parts of one page show the rating, so they share one request. */
function fetchSummary() {
  if (!pending) {
    pending = api.getReviewSummary().finally(() => {
      pending = null;
    });
  }
  return pending;
}

/** The listing's rating: the dated figure first, then the live one once synced. */
export default function useGoogleRating() {
  const [rating, setRating] = useState(GOOGLE_RATING);

  useEffect(() => {
    let cancelled = false;
    fetchSummary()
      .then((summary) => {
        if (!cancelled && summary?.count) setRating(summary);
      })
      .catch(() => {}); // the dated figure stays
    return () => {
      cancelled = true;
    };
  }, []);

  return rating;
}
