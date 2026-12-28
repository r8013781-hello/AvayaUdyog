"use client";

import Link from "next/link";
import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { Heart, X, ChevronLeft, ChevronRight, Maximize2, ArrowRight } from "lucide-react";
import InstagramStrip from "./InstagramStrip";
import useReveal from "../hooks/useReveal";
import { handleImageError } from "../lib/imageFallback";
import { imageSize } from "../lib/imageDimensions";
import { IMAGES, ROOMS } from "../lib/galleryImages";
import useSavedDesigns from "../hooks/useSavedDesigns";
import { startQuote } from "../lib/startQuote";
import { trackEvent } from "../lib/tracking";
import { responsive } from "../lib/responsiveImage";

const FILTERS = [{ id: "all", label: "All" }, ...ROOMS];

/* Editorial rhythm: one large featured tile per page of results, not a wide
   tile every four — the old "every fourth" rule produced a different number
   of wide tiles depending on how many results a filter returned, which is
   what made the grid look unbalanced rather than designed. A single hero
   tile at the top of each filtered set always reads as a deliberate choice. */
const spanFor = (index) =>
  index === 0
    ? "col-span-2 h-72 sm:row-span-2 sm:h-auto"
    : index === 5
      ? "max-lg:col-span-2 h-48 sm:h-auto" // completes the last row on phones and tablets
      : "h-48 sm:h-auto";

/** A soft blur of the room, from its smallest copy. It fills whatever the whole
    picture does not, so no room is ever cropped or stretched past its size. */
function Blur({ src, className = "" }) {
  return (
    <img
      src={src}
      {...responsive(src, "1px")}
      {...imageSize(src)}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className={`absolute inset-0 h-full w-full scale-125 object-cover blur-2xl ${className}`}
    />
  );
}

/** The width of the screen behind the room, melting from one to the next. */
function Backdrop({ src }) {
  const [{ top, under }, setPair] = useState({ top: src, under: null });
  if (top !== src) setPair({ top: src, under: top });
  return (
    <span className="absolute inset-0 -z-[1] overflow-hidden bg-sage-100" aria-hidden="true">
      {[under, top].filter(Boolean).map((item) => (
        <Blur key={item} src={item} className={item === top && under ? "z-[1] backdrop-in" : ""} />
      ))}
    </span>
  );
}

/** The room itself, always whole. A new one waits until it has loaded, then opens
    across the last from the side the visitor is heading to, so it never
    flashes or jumps. The movement itself is in globals.css (.room). */
function Stage({ design, heading }) {
  const [{ top, under }, setPair] = useState({ top: design, under: null });
  const [ready, setReady] = useState(true);
  if (top.id !== design.id) {
    setPair({ top: design, under: top });
    setReady(false);
  }
  return [under, top].filter(Boolean).map((item) => {
    const isTop = item === top;
    const moving = under && ready ? (isTop ? "room-in" : "room-out") : "";
    return (
      <span
        key={item.id}
        className={`room absolute inset-0 block overflow-hidden ${isTop ? "z-[1]" : ""} ${isTop && !ready ? "invisible" : ""} ${moving}`}
        style={{ "--from": heading }}
      >
        <Blur src={item.src} />
        <img
          ref={isTop ? (img) => img?.complete && img.naturalWidth > 0 && setReady(true) : undefined}
          src={item.src}
          {...responsive(item.src, "(min-width: 1024px) 720px, 100vw")}
          {...imageSize(item.src)}
          alt={isTop ? item.alt : ""}
          loading="lazy"
          decoding="async"
          onLoad={isTop ? () => setReady(true) : undefined}
          onError={(event) => {
            handleImageError(event);
            setReady(true);
          }}
          className="relative h-full w-full object-contain"
        />
      </span>
    );
  });
}

/**
 * The gallery, by room. The homepage shows one room across the full width of the
 * screen, with its quote button and the other rooms laid over it; `full` is
 * the /gallery page, a grid with its own heading.
 */
export default function Gallery({ full = false }) {
  const [activeRoom, setActiveRoom] = useState("all");
  const ref = useReveal([activeRoom]);
  const stripRef = useRef(null);
  const swipeFrom = useRef(null);
  const [current, setCurrent] = useState(0);
  const [heading, setHeading] = useState(1);
  const { saved, isSaved, toggle, save } = useSavedDesigns();
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleImages = useMemo(
    () => (activeRoom === "all" ? IMAGES : IMAGES.filter((img) => img.room === activeRoom)),
    [activeRoom],
  );

  /** To the form on this page when there is one, otherwise the link's page. */
  const goToQuote = (event, design) => {
    if (design) save(design.id);
    trackEvent("design_quote", { design: design?.id ?? "saved_list" });
    setLightboxIndex(null);
    startQuote(event, { source: "designs" });
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const stepLightbox = useCallback((dir) => {
    setLightboxIndex((current) => {
      if (current === null) return current;
      const next = current + dir;
      if (next < 0) return visibleImages.length - 1;
      if (next >= visibleImages.length) return 0;
      return next;
    });
  }, [visibleImages.length]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") stepLightbox(1);
      if (event.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, closeLightbox, stepLightbox]);

  /** Shows one interior and brings its small picture into view, without moving the page. */
  const show = (index) => {
    const next = (index + visibleImages.length) % visibleImages.length;
    setHeading(index < current ? -1 : 1);
    setCurrent(next);
    // Fetch the rooms either side, so the next step starts at once.
    [next + 1, next - 1].forEach((i) => {
      const near = visibleImages[(i + visibleImages.length) % visibleImages.length];
      Object.assign(new Image(), { sizes: "(min-width: 1024px) 720px, 100vw", srcset: responsive(near.src).srcSet ?? "", src: near.src });
    });
    const strip = stripRef.current;
    const thumb = strip?.children[next];
    if (thumb) strip.scrollTo?.({ left: thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2, behavior: "smooth" });
  };

  const chosen = visibleImages[current];
  const active = lightboxIndex !== null ? visibleImages[lightboxIndex] : null;

  return (
    <section
      id="gallery"
      className={`relative scroll-mt-16 md:scroll-mt-20 ${full ? "bg-sage-100/50 py-14" : "border-t border-line-strong py-16"}`}
    >
      <div ref={ref} className="shell relative">
        {!full && (
          <>
            <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-8">
              <div>
              <h2 className="font-display text-[clamp(1.75rem,7.4vw,2.4rem)] font-normal leading-[1.15] tracking-[-0.02em] text-ink lg:text-[clamp(2rem,2.7vw,2.4rem)]">
                The interiors we design and build.
              </h2>
              <p className="mt-3 text-[1.05rem] leading-[1.6] text-ink-soft">Pick one you like. We&apos;ll quote to build it for you.</p>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 self-start py-1 text-[1rem] text-ink underline decoration-ink/30 underline-offset-[6px] transition-colors duration-300 hover:decoration-ink"
              >
                View full gallery <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </>
        )}

        {/* Rooms: one swipeable row on phones, wrapping on larger screens. */}
        <div
          role="group"
          aria-label="Choose a room"
          className={`no-scrollbar -mx-5 flex gap-7 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:justify-between lg:gap-4 lg:border-b lg:border-line-strong lg:px-0 ${full ? "" : "mt-6"}`}
        >
          {FILTERS.map(({ id, label }) => {
            const isActive = activeRoom === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveRoom(id);
                  setCurrent(0);
                  setHeading(1);
                  if (stripRef.current) stripRef.current.scrollLeft = 0;
                }}
                className={`relative shrink-0 whitespace-nowrap py-3 text-[1rem] transition-colors duration-300 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:bg-ink after:transition-transform after:duration-500 after:ease-smooth lg:after:-bottom-px ${
                  isActive ? "text-ink after:scale-x-100" : "text-ink-soft after:scale-x-0 hover:text-ink"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {!full && (
          <>
            <div className="relative isolate ml-[calc(50%-50vw)] mt-6 w-screen pb-5 sm:py-8 lg:mt-7">
              <Backdrop src={chosen.src} />
              <div className="shell grid gap-3 max-sm:px-0 lg:grid-cols-[20.5rem_minmax(0,1fr)]">
                <button
                  type="button"
                  onClick={() => setLightboxIndex(current)}
                  onTouchStart={(event) => (swipeFrom.current = event.touches[0].clientX)}
                  onTouchEnd={(event) => {
                    const moved = event.changedTouches[0].clientX - swipeFrom.current;
                    if (Math.abs(moved) > 45) show(current + (moved < 0 ? 1 : -1));
                  }}
                  aria-label={`View ${chosen.title} full size`}
                  className="relative isolate block aspect-[4/3] w-full cursor-zoom-in overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white lg:col-start-2 lg:row-start-1"
                >
                  <Stage design={chosen} heading={heading} />
                </button>

                <div className="clear-blur is-firm flex flex-col p-5 max-sm:mx-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:p-6 lg:col-start-1 lg:row-start-1 lg:flex-col lg:items-stretch lg:p-7">
                  <div aria-live="polite">
                    <h3 key={chosen.id} className="room-name font-display text-[1.45rem] font-normal leading-tight tracking-[-0.015em] lg:text-[1.75rem]">
                      {chosen.title}
                    </h3>
                    <p className="mt-2 text-[1rem] lg:mt-3">{chosen.meta}</p>
                    {chosen.source === "render" && <p className="mt-0.5 text-[0.9rem]">3D view by our studio</p>}
                  </div>
                  <div className="mt-5 flex gap-2 sm:mt-0 sm:shrink-0">
                    <Link
                      href="/free-quote"
                      onClick={(event) => goToQuote(event, chosen)}
                      className="btn-primary flex-1 whitespace-nowrap !rounded-none !px-4"
                    >
                      Get a quote to build this
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggle(chosen.id)}
                      aria-label={isSaved(chosen.id) ? `Remove ${chosen.title} from favorites` : `Add ${chosen.title} to favorites`}
                      aria-pressed={isSaved(chosen.id)}
                      className="flex w-[3.25rem] shrink-0 items-center justify-center border border-ink/40 transition-colors duration-300 hover:border-ink hover:bg-white/60"
                    >
                      <Heart size={19} strokeWidth={1.5} className={isSaved(chosen.id) ? "fill-current" : ""} aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="flex min-w-0 flex-col gap-3 max-sm:px-5 sm:flex-row lg:col-span-2">
                  <div className="flex shrink-0 sm:h-[4.875rem]">
                    {[[-1, "Previous interior", ChevronLeft], [1, "Next interior", ChevronRight]].map(([direction, label, Icon]) => (
                      <button
                        key={label}
                        type="button"
                        aria-label={label}
                        onClick={() => show(current + direction)}
                        className="clear-blur is-firm flex min-h-12 w-14 items-center justify-center transition-colors duration-300 hover:!bg-ink hover:text-white"
                      >
                        <Icon size={20} strokeWidth={1.5} />
                      </button>
                    ))}
                    <p className="clear-blur is-firm flex items-center justify-center whitespace-nowrap px-4 text-[0.95rem] tabular-nums max-sm:ml-auto sm:w-24 sm:px-0">
                      {current + 1} of {visibleImages.length}
                    </p>
                  </div>
                  <div
                    ref={stripRef}
                    role="group"
                    aria-label="Choose an interior"
                    className="no-scrollbar relative flex min-w-0 gap-3 overflow-x-auto max-sm:-mx-5 max-sm:gap-2 max-sm:px-5"
                  >
                    {visibleImages.map((img, index) => (
                      <button
                        key={img.id}
                        type="button"
                        aria-label={`Show ${img.title}`}
                        aria-pressed={index === current}
                        onClick={() => show(index)}
                        className="group relative h-[4.875rem] w-[6.5rem] shrink-0 overflow-hidden bg-sage-100 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink"
                      >
                        <img
                          src={img.src}
                          {...responsive(img.src, "110px")}
                          {...imageSize(img.src)}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          onError={handleImageError}
                          className="h-full w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-110"
                        />
                        <span
                          aria-hidden="true"
                          className={`absolute inset-0 border-white transition-[border-width] duration-300 ${index === current ? "border-4" : "border"}`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {full && (
        <div className="mt-7 grid grid-cols-2 gap-3 sm:auto-rows-[19rem] sm:gap-5 lg:grid-cols-3">
          {visibleImages.map((img, index) => {
            const isFavorite = isSaved(img.id);
            const isHero = index === 0;
            return (
              <figure
                key={img.id}
                className={`group relative overflow-hidden bg-sage-100 ${spanFor(index)}`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="relative block h-full w-full cursor-zoom-in text-left"
                  aria-label={`View ${img.title}`}
                >
                  <img
                    src={img.src}
                    {...responsive(img.src, "(min-width: 1024px) 50vw, 100vw")}
                    {...imageSize(img.src)}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    onError={handleImageError}
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-smooth group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sage-950/85 via-sage-950/15 via-35% to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-95" />

                  <span className="absolute left-4 top-4 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white opacity-0 backdrop-blur-md transition-all duration-500 ease-smooth group-hover:translate-y-0 group-hover:opacity-100">
                    <Maximize2 size={14} />
                  </span>

                  <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <span
                      className={`block font-display font-normal leading-tight text-white ${isHero ? "text-[1.5rem]" : "text-[1rem] sm:text-[1.2rem]"}`}
                    >
                      {img.title}
                    </span>
                    <span className="mt-1 hidden text-[0.88rem] text-white/85 sm:block">{img.meta}</span>
                  </figcaption>
                </button>

                <button
                  type="button"
                  onClick={() => toggle(img.id)}
                  aria-label={
                    isFavorite
                      ? `Remove ${img.title} from favorites`
                      : `Add ${img.title} to favorites`
                  }
                  aria-pressed={isFavorite}
                  className={`absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 hover:scale-110 ${
                    isFavorite
                      ? "border-gold/60 bg-gold text-sage-950"
                      : "border-white/40 bg-sage-950/45 text-white hover:bg-sage-950/70"
                  }`}
                >
                  <Heart size={18} className={isFavorite ? "fill-current" : ""} />
                </button>
              </figure>
            );
          })}
        </div>
        )}

        {saved.length > 0 && (
          <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 bg-sage-900 p-4 text-white ${full ? "sticky bottom-20 z-20 mt-8 shadow-float sm:bottom-6 sm:p-5" : "mt-4"}`}>
            <div className="flex gap-1.5" aria-hidden="true">
              {saved.slice(0, 4).map((design) => (
                <img
                  key={design.id}
                  src={design.src}
                  {...responsive(design.src, "48px")}
                  {...imageSize(design.src)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 object-cover"
                />
              ))}
            </div>
            <p className="flex-1">
              {saved.length} {saved.length === 1 ? "interior" : "interiors"} saved
            </p>
            <Link href="/free-quote" onClick={(event) => goToQuote(event)} className="btn !rounded-none bg-white px-6 py-3 text-sage-900 hover:bg-gold-soft">
              Get a quote for {saved.length === 1 ? "it" : "these"}
            </Link>
          </div>
        )}

        <InstagramStrip location="gallery" />
      </div>

      {/* ---------- Lightbox ---------- */}
      {active && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-sage-950/95 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-3 sm:gap-6">
              <div>
                <span className="block text-[0.95rem] text-white/75">
                  {active.meta}
                </span>
                <h3 className="mt-1.5 font-display text-xl font-normal text-white sm:text-2xl">
                  {active.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={closeLightbox}
                className="flex h-11 w-11 flex-shrink-0 items-center justify-center border border-white/20 text-white transition-all duration-300 hover:border-white"
                aria-label="Close image viewer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="relative overflow-hidden border border-white/10">
              <img
                src={active.src}
                {...responsive(active.src)}
                {...imageSize(active.src)}
                alt={active.title}
                decoding="async"
                onError={handleImageError}
                className="max-h-[70vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                className="absolute left-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-sage-950/60 text-white backdrop-blur-md transition-colors hover:border-white sm:left-4 sm:h-11 sm:w-11"
                aria-label="Previous image"
              >
                <ChevronLeft size={19} />
              </button>
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-white/20 bg-sage-950/60 text-white backdrop-blur-md transition-colors hover:border-white sm:right-4 sm:h-11 sm:w-11"
                aria-label="Next image"
              >
                <ChevronRight size={19} />
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[0.92rem] tabular-nums text-white/75">
                {lightboxIndex + 1} of {visibleImages.length}
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => toggle(active.id)}
                  aria-pressed={isSaved(active.id)}
                  className="btn !rounded-none border border-white/35 px-5 py-3 text-white hover:border-gold-light"
                >
                  <Heart size={16} className={isSaved(active.id) ? "fill-current text-gold-light" : ""} aria-hidden="true" />
                  {isSaved(active.id) ? "Saved" : "Save"}
                </button>
                <Link href="/free-quote" onClick={(event) => goToQuote(event, active)} className="btn !rounded-none bg-white px-6 py-3 text-sage-900 hover:bg-gold-soft">
                  Get a quote to build this
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
