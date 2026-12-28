"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import QuoteForm from "./QuoteForm";
import { QUOTE_EVENT } from "../lib/startQuote";

/** The quote form in a side panel (a bottom sheet on phones), on any page. */
export default function QuoteDialog() {
  const ref = useRef(null);
  const [request, setRequest] = useState(null);

  useEffect(() => {
    const onQuote = (event) => {
      event.preventDefault();
      setRequest({ ...event.detail, key: Date.now() });
    };
    window.addEventListener(QUOTE_EVENT, onQuote);
    return () => window.removeEventListener(QUOTE_EVENT, onQuote);
  }, []);

  useEffect(() => {
    if (!request) return undefined;
    // A native dialog keeps focus inside, closes on Escape and returns focus.
    ref.current?.showModal?.();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [request]);

  if (!request) return null;
  const close = () => {
    ref.current?.close?.();
    setRequest(null);
  };

  return (
    <dialog
      ref={ref}
      aria-label="Get a free quote"
      onClose={() => setRequest(null)}
      onClick={(event) => event.target === ref.current && close()}
      className="quote-sheet"
    >
      <div className="min-h-full p-5 pb-10 sm:p-10">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="font-display text-[1.6rem] font-semibold text-ink sm:text-[2rem]">Your free quote</h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line-strong text-ink transition-colors hover:bg-sage-50"
          >
            <X size={19} />
          </button>
        </div>
        <QuoteForm key={request.key} location={`panel_${request.source}`} bare />
      </div>
    </dialog>
  );
}
