"use client";

import { useEffect, useRef, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { imageSize } from "../lib/imageDimensions";
import { responsive } from "../lib/responsiveImage";

/* One of the studio's own 3D rooms, and a working drawing of it on the same
   1600 x 1200 sheet, so the two line up exactly. */
const ROOM = "/gallery/renders/bedroom/bedroom-render-11.jpg";
const DRAWING = "/gallery/renders/bedroom/bedroom-render-11-plan.svg";
const SIZES = "(min-width: 1152px) 1056px, 130vw";
const REST = 40;

/** Drag across to turn the drawing into the finished room. */
export default function RoomReveal({ children }) {
  const ref = useRef(null);
  const frame = useRef(0);
  const [drawn, setDrawn] = useState(REST);

  // Plays once when it comes into view: all drawing, then mostly finished.
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const begin = performance.now();
        const step = (now) => {
          const t = Math.min((now - begin) / 2200, 1);
          setDrawn(100 - (100 - REST) * (1 - (1 - t) ** 3));
          if (t < 1) frame.current = requestAnimationFrame(step);
        };
        frame.current = requestAnimationFrame(step);
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const image = "absolute inset-0 h-full w-full object-cover object-[42%_60%]";

  return (
    <div
      ref={ref}
      className="relative aspect-[4/5] overflow-hidden border border-line-strong bg-white shadow-float has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-ink sm:aspect-[16/10] lg:aspect-[16/9]"
    >
      <img
        src={ROOM}
        {...responsive(ROOM, SIZES)}
        {...imageSize(ROOM)}
        alt="3D view of a finished bedroom with a timber slat wall, padded headboard and lit shelves"
        loading="lazy"
        decoding="async"
        className={image}
      />
      <img
        src={DRAWING}
        {...responsive(DRAWING, SIZES)}
        {...imageSize(ROOM)}
        alt=""
        loading="lazy"
        decoding="async"
        className={image}
        style={{ clipPath: `inset(0 ${100 - drawn}% 0 0)` }}
      />

      <span className={`clear-blur absolute left-4 top-4 px-4 py-2 text-[0.88rem] font-semibold transition-opacity duration-300 sm:left-6 sm:top-6 ${drawn > 14 ? "" : "opacity-0"}`}>The plan</span>
      <span className={`clear-blur absolute right-4 top-4 px-4 py-2 text-[0.88rem] font-semibold transition-opacity duration-300 sm:right-6 sm:top-6 ${drawn < 82 ? "" : "opacity-0"}`}>The finished room</span>

      <div className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-ink" style={{ left: `${drawn}%` }} aria-hidden="true">
        <span className="absolute left-1/2 top-[42%] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center border-2 border-white bg-ink text-white shadow-float">
          <MoveHorizontal size={22} />
        </span>
      </div>

      <input
        type="range"
        min="0"
        max="100"
        value={Math.round(drawn)}
        onChange={(event) => {
          cancelAnimationFrame(frame.current);
          setDrawn(Number(event.target.value));
        }}
        aria-label="Drag to turn the plan into the finished room"
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />

      {children && <div className="pointer-events-none absolute inset-x-3 bottom-3 sm:inset-x-6 sm:bottom-6">{children}</div>}
    </div>
  );
}
