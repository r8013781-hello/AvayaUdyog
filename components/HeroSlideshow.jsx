"use client";

import { handleImageError } from "../lib/imageFallback";
import { imageSize } from "../lib/imageDimensions";
import { responsive } from "../lib/responsiveImage";

// Rendered inside the (client) Hero component and re-rendered every time
// `active` changes, so there is no server-rendering win to chase here.

/* Photographs chosen for mood, not projects by the studio, so every caption
   says "inspiration". The studio's own 3D designs are in the gallery.
   `imageClass` keeps the subject in view beside the copy when a phone crops
   the photo to a tall shape. */
export const HERO_SLIDES = [
  {
    id: "living",
    src: "/hero/sunlit-lounge.webp",
    imageClass: "object-[72%_60%] brightness-90",
    eyebrow: "Living room inspiration",
    title: "Warm wood and evening sun",
  },
  {
    id: "office",
    src: "/hero/office-lounge.webp",
    imageClass: "object-[78%_50%] brightness-90",
    eyebrow: "Office inspiration",
    title: "A lounge that welcomes clients",
  },
  {
    id: "bedroom",
    src: "/hero/garden-bedroom.webp",
    imageClass: "object-[80%_60%] brightness-[0.8]",
    eyebrow: "Bedroom inspiration",
    title: "Timber ceiling, open to the garden",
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
      {/* One screen tall, not the full section: the copy runs past the first
          screen, and stretching the photo behind all of it pushed the room
          itself below the fold. */}
      <div className="absolute inset-x-0 top-0 h-[100svh] max-h-full overflow-hidden">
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
            className={`animate-slow-zoom absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-smooth ${slide.imageClass} ${
              index === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-sage-950 to-transparent" />
      </div>

      {/* Brand-tint wash — ties the different rooms to one palette. */}
      <div className="absolute inset-0 bg-sage-950/10 mix-blend-multiply" />

      {/* Phones only: an even scrim, because the copy spans the full width
          there. The left-hand one below is for wider screens. */}
      <div className="absolute inset-0 bg-sage-950/55 sm:hidden" />

      {/* Multi-directional scrim: dark left for the copy, a soft top vignette so the transparent nav stays legible. */}
      <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(20,39,27,0.9)_0%,rgba(20,39,27,0.66)_36%,transparent_74%)] sm:block" />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(20,39,27,0.5)_0%,transparent_20%)]" />
    </div>
  );
}
