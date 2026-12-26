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
    href: "/services/residential-interior-design",
    src: "/gallery/renders/living-room/living-room-render-06.jpg",
    alt: "3D design of a living room with a white textured feature wall and a corner sofa",
    text: "Every room planned as one home, from the first layout to the last cushion.",
  },
  {
    title: "Luxury homes",
    href: "/services/luxury-home-interiors",
    src: "/gallery/renders/bedroom/bedroom-render-09.jpg",
    alt: "3D design of a bedroom with a tan panelled headboard and warm cove lighting",
    text: "Rooms, furniture and materials designed together and made for you.",
  },
  {
    title: "Modular kitchens",
    href: "/services/modular-kitchen",
    src: "/gallery/renders/living-room/living-room-render-05.jpg",
    alt: "3D design of an L-shaped modular kitchen in cream with dark accents",
    text: "Planned around how you cook, with hardware chosen to last.",
  },
  {
    title: "Renovation",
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
    href: `${COMMERCIAL_PAGE}#offices`,
    src: "/commercial/office-boardroom.webp",
    alt: "Boardroom with a long timber table and tan leather chairs",
    text: "Reception, workstations, cabins and meeting rooms, planned around how your team works and what your clients see first.",
  },
  {
    title: "Shops",
    href: `${COMMERCIAL_PAGE}#shops`,
    src: "/commercial/shop-wooden-cabinets.webp",
    alt: "Shop lined with carved wooden display cabinets",
    text: "Clothing, jewellery, electronics and more. A layout that shows more stock without making the shop feel crowded.",
  },
  {
    title: "Showrooms",
    href: `${COMMERCIAL_PAGE}#showrooms`,
    src: "/commercial/showroom-jewellery.webp",
    alt: "Jewellery showroom with lit glass display counters and wood-panelled walls",
    text: "Display, lighting and movement arranged so the product gets the attention and the customer has room to decide.",
  },
  {
    title: "Restaurants",
    href: `${COMMERCIAL_PAGE}#restaurants`,
    src: "/commercial/restaurant-carved-wall.webp",
    alt: "Restaurant with a carved lotus wall, cane-backed chairs and woven lamps",
    text: "Cafés, bars and pubs too. Seating, light and service planned so guests want to stay.",
  },
];

function AudienceSection({ id, eyebrow, title, accent, intro, spaces, columns, note, cta, more, dark }) {
  const tone = dark
    ? {
        section: "bg-sage-950",
        eyebrow: "[&::before]:bg-gold-light/70 text-gold-light",
        heading: "text-white",
        accent: "text-gold-light",
        body: "text-white/80",
        cardTitle: "text-white group-hover:text-gold-light",
        arrow: "text-gold-light",
        link: "text-white decoration-gold-light/60 hover:text-gold-light",
        note: "text-white/60",
        button: "bg-white text-sage-900 hover:bg-gold-soft",
      }
    : {
        section: "bg-canvas",
        eyebrow: "",
        heading: "text-ink",
        accent: "text-sage-600",
        body: "text-ink-soft",
        cardTitle: "text-ink group-hover:text-sage-700",
        arrow: "text-sage-600",
        link: "text-sage-800 decoration-gold hover:text-sage-600",
        note: "text-ink-muted",
        button: "",
      };

  return (
    <div id={id} className={`section scroll-mt-16 !py-20 md:scroll-mt-20 ${tone.section}`}>
      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className={`eyebrow ${tone.eyebrow}`}>{eyebrow}</span>
            <h3 className={`display mt-6 text-[2.2rem] sm:text-5xl ${tone.heading}`}>
              {title} <span className={`accent ${tone.accent}`}>{accent}</span>
            </h3>
          </div>
          <p className={`max-w-prose2 text-[1rem] leading-[1.85] lg:col-span-5 ${tone.body}`}>{intro}</p>
        </div>

        <ul className={`mt-12 grid gap-10 md:gap-6 lg:gap-8 ${columns}`}>
          {spaces.map(({ title: name, href, src, alt, text }) => (
            <li key={name}>
              <SectionLink href={href} className="group flex h-full flex-col">
                <span className="block overflow-hidden rounded-[1.25rem]">
                  <img
                    src={src}
                    {...responsive(src, "(min-width: 768px) 33vw, 100vw")}
                    {...imageSize(src)}
                    alt={alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] h-auto w-full object-cover transition-transform duration-700 ease-smooth group-hover:scale-[1.03]"
                  />
                </span>
                <span className="mt-6 flex items-center justify-between gap-4">
                  <span className={`font-display text-[1.35rem] font-semibold leading-tight transition-colors ${tone.cardTitle}`}>
                    {name}
                  </span>
                  <ArrowUpRight
                    size={20}
                    aria-hidden="true"
                    className={`flex-shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${tone.arrow}`}
                  />
                </span>
                <span className={`mt-3 text-[0.95rem] leading-[1.8] ${tone.body}`}>{text}</span>
              </SectionLink>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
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
      columns="md:grid-cols-2 lg:grid-cols-4"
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
      intro="We design and fit out workplaces, shops and restaurants with one studio responsible from the first plan to handover, and the work planned around the day you need to open."
      spaces={BUSINESS_SPACES}
      columns="md:grid-cols-2 lg:grid-cols-4"
      note="Photographs are design inspiration."
      cta={{ label: "Discuss Your Business Space", source: "home_business_cta", projectType: COMMERCIAL_PROJECT }}
      more={{ label: "How a commercial project runs", href: `${COMMERCIAL_PAGE}#workflow` }}
    />
  );
}
