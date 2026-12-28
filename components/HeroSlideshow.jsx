"use client";

import { handleImageError } from "../lib/imageFallback";
import { imageSize } from "../lib/imageDimensions";
import { responsive } from "../lib/responsiveImage";

// Rendered inside the (client) Hero component and re-rendered every time
// `active` changes, so there is no server-rendering win to chase here.

/* Photographs chosen for mood, not projects by the studio, so every caption
   says "reference picture". The studio's own 3D designs are in the gallery.
   `imageClass` keeps the subject in view beside the copy when a phone crops
   the photo to a tall shape. */
export const HERO_SLIDES = [
  {
    id: "living",
    src: "/hero/sunlit-lounge.webp",
    imageClass: "object-[72%_60%]",
    eyebrow: "Living room, reference picture",
    title: "Warm wood and evening sun",
  },
  {
    id: "office",
    src: "/hero/office-lounge.webp",
    imageClass: "object-[78%_50%]",
    eyebrow: "Office, reference picture",
    title: "A lounge that welcomes clients",
  },
  {
    id: "bedroom",
    src: "/hero/garden-bedroom.webp",
    imageClass: "object-[80%_60%] brightness-90",
    eyebrow: "Bedroom, reference picture",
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
        {/* Only as much shade as the words need. It ends in the section's own
            colour, because on phones the section runs on below the picture. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#14271b_0%,rgba(20,39,27,0.5)_36%,rgba(20,39,27,0.62)_100%)] lg:bg-[linear-gradient(to_right,rgba(20,39,27,0.82),rgba(20,39,27,0.42)_48%,transparent_80%),linear-gradient(to_top,rgba(20,39,27,0.85),transparent_30%,transparent_85%,rgba(20,39,27,0.55))]" />
      </div>

    </div>
  );
}
