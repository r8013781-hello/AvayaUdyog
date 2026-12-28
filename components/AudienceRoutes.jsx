"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import SectionLink from "./SectionLink";
import { imageSize } from "../lib/imageDimensions";
import { responsive } from "../lib/responsiveImage";

/**
 * The homepage's two routes in: homes and business. They share one layout on
 * purpose, so neither audience is treated as an afterthought.
 */
const HOME_SPACES = [
  {
    title: "Full homes",
    href: "/services/residential-interior-design",
    src: "/gallery/renders/living-room/living-room-render-06.jpg",
    alt: "3D design of a living room with a white textured feature wall and a corner sofa",
    text: "Every room planned together as one home.",
  },
  {
    title: "Luxury homes",
    href: "/services/luxury-home-interiors",
    src: "/gallery/renders/bedroom/bedroom-render-09.jpg",
    alt: "3D design of a bedroom with a tan panelled headboard and warm cove lighting",
    text: "Furniture and materials made for you.",
  },
  {
    title: "Modular kitchens",
    href: "/services/modular-kitchen",
    src: "/gallery/renders/living-room/living-room-render-05.jpg",
    alt: "3D design of an L-shaped modular kitchen in cream with dark accents",
    text: "Planned around how you cook.",
  },
  {
    title: "Renovation",
    href: "/services/home-renovation",
    src: "/gallery/renders/living-room/living-room-render-08.jpg",
    alt: "3D design of a living room with mirrored wall panels and a grey-blue corner sofa",
    text: "The home you live in, reworked.",
  },
];

/**
 * The commercial work the studio offers. Restaurants, cafés, bars and pubs were
 * added at the owner's request; clinics, salons and hotels are not listed until
 * the owner asks for them. The pictures are stock, so they are labelled as
 * reference pictures.
 */
const COMMERCIAL_PAGE = "/services/commercial-interior-design";
const BUSINESS_SPACES = [
  {
    title: "Offices",
    href: `${COMMERCIAL_PAGE}#offices`,
    src: "/commercial/office-boardroom.webp",
    alt: "Boardroom with a long timber table and tan leather chairs",
    text: "Planned around how your team works.",
  },
  {
    title: "Shops",
    href: `${COMMERCIAL_PAGE}#shops`,
    src: "/commercial/shop-wooden-cabinets.webp",
    alt: "Shop lined with carved wooden display cabinets",
    text: "More stock on show, without crowding.",
  },
  {
    title: "Showrooms",
    href: `${COMMERCIAL_PAGE}#showrooms`,
    src: "/commercial/showroom-jewellery.webp",
    alt: "Jewellery showroom with lit glass display counters and wood-panelled walls",
    text: "Lighting that puts the product first.",
  },
  {
    title: "Restaurants",
    href: `${COMMERCIAL_PAGE}#restaurants`,
    src: "/commercial/restaurant-carved-wall.webp",
    alt: "Restaurant with a carved lotus wall, cane-backed chairs and woven lamps",
    text: "Cafés, bars and pubs too.",
  },
];

const GROUPS = [
  { id: "for-homes", title: "For your home", spaces: HOME_SPACES, href: "/services/residential-interior-design" },
  { id: "for-business", title: "For your business", spaces: BUSINESS_SPACES, href: COMMERCIAL_PAGE },
];
const ALL = [...HOME_SPACES, ...BUSINESS_SPACES];

/** Phones and tablets: swipeable cards. Desktop: the names over the room. */
export default function AudienceRoutes() {
  const [{ active, previous }, setRooms] = useState({ active: 0, previous: 0 });
  const setActive = (next) =>
    setRooms((now) => (now.active === next ? now : { active: next, previous: now.active }));

  return (
    <>
      <div className="absolute inset-0 isolate hidden lg:block" aria-hidden="true">
        {/* The last room stays put underneath while the next fades in over it,
            so the picture never dips to dark between the two. */}
        {ALL.map(({ title, src }, index) => (
          <img
            key={title}
            src={src}
            {...responsive(src, "100vw")}
            {...imageSize(src)}
            alt=""
            loading="lazy"
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover ${
              index === active
                ? "z-[2] opacity-100 transition-opacity duration-1000 ease-in-out"
                : index === previous
                  ? "z-[1] opacity-100"
                  : "opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 z-[3] bg-[linear-gradient(to_top,rgba(10,14,11,0.88),rgba(10,14,11,0.64)_45%,rgba(10,14,11,0.58))]" />
      </div>

      <div className="relative grid gap-12 lg:grid-cols-2 lg:gap-16">
        {GROUPS.map((group, g) => (
          <div key={group.id} id={group.id} className="min-w-0 scroll-mt-24">
            <h3 className="font-sans text-[1rem] font-normal text-white/85">
              <SectionLink href={group.href} className="inline-flex items-center gap-2 py-1 transition-colors duration-300 hover:text-white">
                {group.title} <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </SectionLink>
            </h3>
            <ul className="no-scrollbar -mx-5 mt-4 flex snap-x lg:mt-2 snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:block lg:overflow-visible lg:border-b lg:border-white/25 lg:px-0">
              {group.spaces.map(({ title, href, src, alt, text }, i) => {
                const index = g * HOME_SPACES.length + i;
                const on = index === active;
                return (
                  <li key={title} className="w-[66vw] max-w-[17rem] shrink-0 snap-start lg:w-auto lg:max-w-none">
                    <SectionLink
                      href={href}
                      onMouseEnter={() => setActive(index)}
                      onFocus={() => setActive(index)}
                      className="relative block text-white lg:flex lg:h-[3.75rem] lg:items-center lg:justify-between lg:gap-6 lg:border-t lg:border-white/25"
                    >
                      <span className="block aspect-[4/5] overflow-hidden bg-sage-900 lg:hidden">
                        <img
                          src={src}
                          {...responsive(src, "272px")}
                          {...imageSize(src)}
                          alt={alt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </span>
                      {/* The line above the chosen name draws itself across. */}
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -top-px hidden h-px origin-left bg-white transition-transform duration-700 ease-in-out lg:block ${
                          on ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                      <span
                        className={`mt-4 block font-display text-[1.2rem] font-normal leading-tight tracking-[-0.01em] transition-opacity duration-700 ease-in-out lg:mt-0 lg:whitespace-nowrap lg:text-[clamp(1.4rem,1.8vw,1.65rem)] ${
                          on ? "" : "lg:opacity-85"
                        }`}
                      >
                        {title}
                      </span>
                      <span
                        className={`mt-1 block text-[0.95rem] leading-snug text-white/85 transition-opacity duration-700 ease-in-out lg:mt-0 lg:max-w-[11.5rem] lg:text-right lg:[text-wrap:balance] ${
                          on ? "lg:opacity-100" : "lg:opacity-0"
                        }`}
                      >
                        {text}
                      </span>
                    </SectionLink>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
