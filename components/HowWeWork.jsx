"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { startQuote } from "../lib/startQuote";
import useReveal from "../hooks/useReveal";
import { imageSize } from "../lib/imageDimensions";
import { responsive } from "../lib/responsiveImage";

/* What this section is for: showing a client that one team carries the whole
   job, and exactly what that covers. Every item is work the service pages
   already describe. The plan is a sample drawing; the photographs are from our
   own sites but not all from the same one, and the note says so. Durations,
   revision counts and visit frequency wait until the business confirms them. */
const PLAN = "/gallery/floor-plan.svg";
const STAGES = [
  {
    title: "Plan",
    work: ["Site measurements", "Layout in 3D", "Materials and finishes"],
    src: PLAN,
    alt: "Black and white floor plan of a home with furniture marked in",
    crop: "max-md:object-contain",
  },
  {
    title: "Build",
    work: ["Civil work", "Electrical and plumbing", "Carpentry and painting"],
    src: "/gallery/site-work/headboard-back-panel.jpg",
    alt: "Craftsman on site beside a panelled wall being built",
    crop: "object-[8%_50%]",
  },
  {
    title: "Furnish",
    work: ["Made-to-fit furniture", "Kitchens and wardrobes", "Fitting on site"],
    src: "/gallery/site-work/finished-study-tv-unit.jpg",
    alt: "Fitted wooden study desk, drawers and wall panel with a warm light behind it",
  },
  {
    title: "Hand over",
    work: ["Soft furnishings", "Art and lighting", "Final styling"],
    src: "/gallery/site-work/finished-foyer-jaali-niche.jpg",
    alt: "Finished wall with two lit niches and carved panels",
    crop: "object-[50%_36%]",
  },
];

/* Each line crosses the gap to the next stage, except at the end of a row:
   two to a row on tablets, four on computers. */
const ON = "md:w-[calc(100%+1.5rem)]";
const REACH = [ON, "lg:w-[calc(100%+1.5rem)]", ON, ""];

export default function HowWeWork() {
  const ref = useReveal();

  return (
    <section ref={ref} id="how-we-work" className="relative scroll-mt-16 py-16 md:scroll-mt-20 lg:py-20">
      <div className="shell">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-baseline lg:gap-6">
          <h2 className="font-display text-[clamp(1.75rem,7.4vw,2.4rem)] font-normal leading-[1.15] tracking-[-0.02em] text-ink lg:text-[clamp(2rem,2.7vw,2.4rem)]">
            From bare walls to handover.
          </h2>
          <p className="text-[1.05rem] leading-[1.6] text-ink-soft">
            One team takes care of all of this for you.
          </p>
        </div>

        <ol className="journey reveal mt-10 grid gap-y-10 md:grid-cols-2 md:gap-x-6 lg:mt-12 lg:grid-cols-4 lg:gap-y-0">
          {STAGES.map(({ title, work, src, alt, crop = "" }, index) => (
            <li
              key={title}
              className="journey-stage relative grid grid-cols-[8.5rem_minmax(0,1fr)] gap-x-5 pt-6 md:block"
              style={{ "--turn": index }}
            >
              {/* The route: each stretch draws on to the next stage. */}
              <span aria-hidden="true" className={`journey-line absolute left-0 top-0 h-px w-full bg-ink ${REACH[index]}`} />
              <span aria-hidden="true" className="absolute -top-1 left-0 h-[9px] w-[9px] bg-ink" />
              <h3 className="col-span-2 font-display text-[1.35rem] font-normal leading-tight tracking-[-0.01em] text-ink lg:text-[1.5rem]">
                {title}
              </h3>
              <div className="journey-picture mt-4 aspect-[4/5] overflow-hidden border border-line-strong bg-white md:mt-5 md:aspect-[4/3]">
                <img
                  src={src}
                  {...responsive(src, "(min-width: 1024px) 280px, (min-width: 768px) 50vw, 230px")}
                  {...(src === PLAN ? { width: 800, height: 600 } : imageSize(src))}
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover ${crop}`}
                />
              </div>
              <ul className="mt-4 divide-y divide-line-strong self-center text-[1rem] leading-snug text-ink-soft md:mt-3">
                {work.map((item) => (
                  <li key={item} className="py-3">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-5 border-t border-ink pt-7 md:flex-row md:items-center md:justify-between lg:mt-8">
          <div>
            <p className="font-display text-[1.25rem] tracking-[-0.01em] text-ink lg:text-[1.4rem]">Tell us about your space.</p>
            <p className="mt-1.5 text-[0.88rem] text-ink-muted">Pictures: a sample plan, and photos from our own sites.</p>
          </div>
          <Link
            href="/free-quote"
            onClick={(event) => startQuote(event, { source: "how_we_work" })}
            className="btn-primary group !rounded-none"
          >
            Get a Free Quote
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
