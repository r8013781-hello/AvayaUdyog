"use client";

import { handleImageError } from "../lib/imageFallback";
import { imageSize } from "../lib/imageDimensions";
import { responsive } from "../lib/responsiveImage";

// Rendered inside the (client) Hero component and re-rendered every time
// `active` changes, so there is no server-rendering win to chase here.

/* The studio's own 3D designs, not stock photography: the first thing a
   visitor sees should be Avaya Udyog's work. Captions name the room and say
   "design" — none of these is presented as a photo of a finished project. */
export const HERO_SLIDES = [
  {
    id: "living",
    src: "/gallery/renders/living-room/living-room-render-03.jpg",
    eyebrow: "Living room design",
    title: "Soft arches, warm layered light",
  },
  {
    id: "dining",
    src: "/gallery/renders/dining-room/dining-room-render-01.jpg",
    eyebrow: "Dining room design",
    title: "Bevelled mirror and lit timber",
  },
  {
    id: "bedroom",
    src: "/gallery/renders/bedroom/bedroom-render-12.jpg",
    eyebrow: "Bedroom design",
    title: "Panelled headboard, quiet storage",
  },
];

export const HERO_SLIDE_MS = 6000;

/**
 * Purely the visual background layer — image stack, zoom, contrast grade,
 * and scrim. State (active index, pause, timing) lives in Hero.jsx so the
 * caption/progress UI it renders elsewhere on the page never drifts out of
 * sync with what's actually on screen.
 */
export default function HeroSlideshow({ active, className = "" }) {
  return (
    <div
      className={`overflow-hidden bg-sage-950 ${className}`}
      aria-hidden="true"
    >
      {HERO_SLIDES.map((slide, index) => (
        <img
          key={slide.id}
          src={slide.src}
          {...responsive(slide.src)}
          {...imageSize(slide.src)}
          alt=""
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : undefined}
          decoding="async"
          onError={handleImageError}
          className={`animate-slow-zoom absolute inset-0 h-full w-full object-cover brightness-90 transition-opacity duration-[1600ms] ease-smooth ${
            index === active ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* Brand-tint wash — ties the different rooms to one palette. */}
      <div className="absolute inset-0 bg-sage-950/10 mix-blend-multiply" />

      {/* Phones only: the copy spans the full width there, so the left-hand
          scrim below never covers the end of each line. */}
      <div className="absolute inset-0 bg-sage-950/45 sm:hidden" />

      {/* Multi-directional scrim: dark left for the copy, dark bottom for the
          info ribbon, a soft top vignette so the transparent nav stays legible. */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(20,39,27,0.88)_0%,rgba(20,39,27,0.62)_42%,transparent_78%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(20,39,27,0.88)_0%,rgba(20,39,27,0.32)_26%,transparent_52%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(20,39,27,0.5)_0%,transparent_20%)]" />
    </div>
  );
}
