"use client";

import { ArrowUpRight } from "lucide-react";
import PageCTAButton from "./PageCTAButton";
import SectionLink from "./SectionLink";
import { imageSize } from "../lib/imageDimensions";
import { COMMERCIAL_PROJECT, RESIDENTIAL_PROJECT } from "../lib/projectTypes";
import { responsive } from "../lib/responsiveImage";

/**
 * The homepage's two routes in: homes and business. They share one layout on
 * purpose, so neither audience is treated as an afterthought.
 */
const HOME_SPACES = [
  {
    title: "Full homes",
    tag: "Every room",
    href: "/services/residential-interior-design",
    src: "/gallery/renders/living-room/living-room-render-06.jpg",
    alt: "3D design of a living room with a white textured feature wall and a corner sofa",
    text: "Every room planned as one home, from the first layout to the last cushion.",
  },
  {
    title: "Luxury homes",
    tag: "Made for you",
    href: "/services/luxury-home-interiors",
    src: "/gallery/renders/bedroom/bedroom-render-09.jpg",
    alt: "3D design of a bedroom with a tan panelled headboard and warm cove lighting",
    text: "Rooms, furniture and materials designed together and made for you.",
  },
  {
    title: "Modular kitchens",
    tag: "Cooking and storage",
    href: "/services/modular-kitchen",
    src: "/gallery/renders/living-room/living-room-render-05.jpg",
    alt: "3D design of an L-shaped modular kitchen in cream with dark accents",
    text: "Planned around how you cook, with hardware chosen to last.",
  },
  {
    title: "Renovation",
    tag: "Homes you live in",
    href: "/services/home-renovation",
    src: "/gallery/renders/living-room/living-room-render-08.jpg",
    alt: "3D design of a living room with mirrored wall panels and a grey-blue corner sofa",
    text: "A home you already live in, reworked in an order you can live with.",
  },
];

/**
 * The commercial work the studio offers. Restaurants, cafés, bars and pubs were
 * added at the owner's request; clinics, salons and hotels are not listed until
 * the owner asks for them. The pictures are stock, so they are labelled as
 * design inspiration.
 */
const COMMERCIAL_PAGE = "/services/commercial-interior-design";
const BUSINESS_SPACES = [
  {
    title: "Offices",
    tag: "Work",
    href: `${COMMERCIAL_PAGE}#offices`,
    src: "/commercial/office-boardroom.webp",
    alt: "Boardroom with a long timber table and tan leather chairs",
    text: "Reception, cabins and meeting rooms planned around how your team works.",
  },
  {
    title: "Shops",
    tag: "Retail",
    href: `${COMMERCIAL_PAGE}#shops`,
    src: "/commercial/shop-wooden-cabinets.webp",
    alt: "Shop lined with carved wooden display cabinets",
    text: "Clothing, jewellery, electronics and more. More stock on show, without the crowding.",
  },
  {
    title: "Showrooms",
    tag: "Display",
    href: `${COMMERCIAL_PAGE}#showrooms`,
    src: "/commercial/showroom-jewellery.webp",
    alt: "Jewellery showroom with lit glass display counters and wood-panelled walls",
    text: "Display and lighting that give the product the attention and the customer room to decide.",
  },
  {
    title: "Restaurants",
    tag: "Dining",
    href: `${COMMERCIAL_PAGE}#restaurants`,
    src: "/commercial/restaurant-carved-wall.webp",
    alt: "Restaurant with a carved lotus wall, cane-backed chairs and woven lamps",
    text: "Cafés, bars and pubs too. Seating, light and service planned so guests want to stay.",
  },
];

/* Wide and narrow tiles swap sides from one row to the next. The business
   section starts on the opposite side, so the pair reads as a mirror. */
const WIDE = "lg:col-span-7";
const NARROW = "lg:col-span-5";
const SPANS = [WIDE, NARROW, NARROW, WIDE];
const MIRRORED_SPANS = [NARROW, WIDE, WIDE, NARROW];

function SpaceTile({ title, tag, href, src, alt, text, span }) {
  return (
    <li className={span}>
      <SectionLink
        href={href}
        className="group relative isolate flex h-[19rem] flex-col justify-end overflow-hidden rounded-[1.5rem] bg-sage-900 shadow-soft transition-shadow duration-500 ease-smooth hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold lg:h-[23rem]"
      >
        <img
          src={src}
          {...responsive(src, "(min-width: 1200px) 660px, (min-width: 768px) 55vw, 100vw")}
          {...imageSize(src)}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-[1100ms] ease-smooth group-hover:scale-[1.05]"
        />
        <span
          className="absolute inset-0 -z-10 bg-gradient-to-t from-sage-950 via-sage-950/70 via-40% to-transparent to-75%"
          aria-hidden="true"
        />
        <span className="flex items-end justify-between gap-5 p-6 sm:p-7">
          <span className="block">
            <span className="block text-[0.72rem] font-bold uppercase tracking-[0.16em] text-gold-light">{tag}</span>
            <span className="mt-2 block font-display text-[1.5rem] font-semibold leading-tight text-white lg:text-[1.7rem]">
              {title}
            </span>
            <span className="mt-2 block max-w-[25rem] text-[0.94rem] leading-[1.65] text-white/85">{text}</span>
          </span>
          <span
            className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-sm transition-colors duration-300 group-hover:border-gold-light group-hover:bg-gold-light group-hover:text-sage-950"
            aria-hidden="true"
          >
            <ArrowUpRight size={18} />
          </span>
        </span>
      </SectionLink>
    </li>
  );
}

function AudienceSection({ id, eyebrow, title, accent, intro, spaces, note, cta, more, dark }) {
  const tone = dark
    ? {
        section: "bg-sage-950 !py-20",
        eyebrow: "[&::before]:bg-gold-light/70 text-gold-light",
        heading: "text-white",
        accent: "text-gold-light",
        body: "text-white/80",
        link: "text-white decoration-gold-light/60 hover:text-gold-light",
        note: "text-white/60",
        button: "!bg-white !text-sage-900 hover:!bg-gold-soft",
      }
    : {
        // No background of its own: a second wash here left a visible seam.
        section: "!pb-20 !pt-10",
        eyebrow: "",
        heading: "text-ink",
        accent: "text-sage-600",
        body: "text-ink-soft",
        link: "text-sage-800 decoration-gold hover:text-sage-600",
        note: "text-ink-muted",
        button: "",
      };
  const spans = dark ? MIRRORED_SPANS : SPANS;

  return (
    <div id={id} className={`section scroll-mt-16 md:scroll-mt-20 ${tone.section}`}>
      {dark && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute -right-32 -top-24 h-[28rem] w-[28rem] rounded-full bg-sage-500/20 blur-[130px]" />
          <div className="absolute -bottom-32 -left-24 h-[24rem] w-[24rem] rounded-full bg-gold/[0.12] blur-[120px]" />
        </div>
      )}

      <div className="shell relative">
        <span className={`eyebrow ${tone.eyebrow}`}>{eyebrow}</span>
        <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-5">
          <h3 className={`display !leading-[1.12] text-[1.75rem] sm:text-[2rem] lg:col-span-7 ${tone.heading}`}>
            {title} <span className={`accent ${tone.accent}`}>{accent}</span>
          </h3>
          <p className={`max-w-prose2 text-[1rem] leading-[1.8] lg:col-span-5 ${tone.body}`}>{intro}</p>
        </div>

        <ul className="mt-9 grid gap-4 md:grid-cols-2 lg:mt-10 lg:grid-cols-12 lg:gap-5">
          {spaces.map((space, index) => (
            <SpaceTile key={space.title} {...space} span={spans[index]} />
          ))}
        </ul>

        <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
          <PageCTAButton triggerSource={cta.source} projectType={cta.projectType} className={tone.button}>
            {cta.label}
          </PageCTAButton>
          <SectionLink
            href={more.href}
            className={`text-[0.95rem] font-semibold underline underline-offset-4 transition-colors ${tone.link}`}
          >
            {more.label}
          </SectionLink>
          <p className={`text-[0.85rem] sm:ml-auto ${tone.note}`}>{note}</p>
        </div>
      </div>
    </div>
  );
}

export function ForHomes() {
  return (
    <AudienceSection
      id="for-homes"
      eyebrow="For Your Home"
      title="A home that already"
      accent="knows how you live."
      intro="Where the family gathers, how you cook, what you want out of sight. We start with your routine, then design and build around it, with one studio responsible throughout."
      spaces={HOME_SPACES}
      note="Pictures are 3D designs by our studio."
      cta={{ label: "Discuss Your Home", source: "home_residential_cta", projectType: RESIDENTIAL_PROJECT }}
      more={{ label: "How a home project runs", href: "/services/residential-interior-design#process" }}
    />
  );
}

export function ForBusiness() {
  return (
    <AudienceSection
      dark
      id="for-business"
      eyebrow="For Your Business"
      title="Your space is doing business"
      accent="before you say a word."
      intro="We design and fit out workplaces, shops and restaurants, with one studio responsible throughout and the work planned around your opening day."
      spaces={BUSINESS_SPACES}
      note="Photographs are design inspiration."
      cta={{ label: "Discuss Your Business Space", source: "home_business_cta", projectType: COMMERCIAL_PROJECT }}
      more={{ label: "How a commercial project runs", href: `${COMMERCIAL_PAGE}#workflow` }}
    />
  );
}
