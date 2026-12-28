import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { responsive } from "../lib/responsiveImage";

/**
 * Routing by situation rather than by service name.
 *
 * Every destination is a page or a section that exists. The first seven go to
 * the standalone service pages; the next two are sections of
 * this same homepage; the last is the cost article's worksheet.
 */
const DECISION_PATHS = [
  {
    situation: "We have just been handed an empty flat.",
    answer:
      "A full residential fit-out: layout, joinery, finishes and services from a bare shell. This is the most straightforward case to plan, because nothing has to be worked around and every decision is still open.",
    href: "/services/residential-interior-design",
    linkLabel: "Residential interiors",
  },
  {
    situation: "We want the whole home designed and made for us.",
    answer:
      "Luxury home interiors. The rooms, the furniture and the materials are designed together as one idea, then built and furnished by the same studio.",
    href: "/services/luxury-home-interiors",
    linkLabel: "Luxury home interiors",
  },
  {
    situation: "We are living here and something has to change.",
    answer:
      "Renovation. A different discipline from fitting out an empty flat — the work has to be sequenced around the household, sealed off, and often paused, and that sequencing decides both cost and how bearable it is.",
    href: "/services/home-renovation",
    linkLabel: "Renovation",
  },
  {
    situation: "Only the kitchen is the problem.",
    answer:
      "A modular kitchen on its own is a legitimate standalone project, and usually the single largest concentrated cost in a home. Worth doing properly even if the rest of the house waits.",
    href: "/services/modular-kitchen",
    linkLabel: "Modular kitchens",
  },
  {
    situation: "We are moving into or reworking a workplace.",
    answer:
      "Office interiors. Your lease, your landlord's rules and your opening date come first. We plan the layout and the work around them, so the move is planned from the start.",
    href: "/services/commercial-interior-design",
    linkLabel: "Office interiors",
  },
  {
    situation: "We are opening or refitting a shop or showroom.",
    answer:
      "Commercial, starting from what you sell. How customers move, how the product is lit and where stock is kept are settled first, then the work is planned back from your opening date.",
    href: "/services/commercial-interior-design",
    linkLabel: "Shop and showroom interiors",
  },
  {
    situation: "We are planning a restaurant, café or bar.",
    answer:
      "Restaurant interiors, starting from how you serve. Seating, lighting, the counter and the kitchen are planned together, so guests are comfortable and staff can move freely.",
    href: "/services/commercial-interior-design",
    linkLabel: "Restaurant, café and bar interiors",
  },
  {
    situation: "We have ideas but no plan, and we are not ready to build.",
    answer:
      "Design consultation. Concept, material direction and a buildable plan, without committing to execution in the same breath. It is also the right starting point when two people want different things and the brief has to be settled first.",
    href: "/#design-consultation",
    linkLabel: "Design consultation",
  },
  {
    situation: "We do not want to coordinate contractors ourselves.",
    answer:
      "Turnkey execution. One studio holds design and build together, so nothing is handed off midway and re-interpreted — which is where most of the cost and most of the delay in an interiors project actually comes from.",
    href: "/#turnkey-execution",
    linkLabel: "Turnkey execution",
  },
  {
    situation: "We are trying to compare quotations we already have.",
    answer:
      "Nothing to buy here yet — the cost article sets out what each line in a quotation means, why two honest quotes for the same flat differ, and an eight-question worksheet for making them comparable.",
    href: "/insights/interior-design-cost-kolkata#normalising-quotes",
    linkLabel: "Comparing quotations",
  },
];

export default function ServicesMore() {
  return (
    <section
      id="which-service"
      className="section relative scroll-mt-16 overflow-hidden !py-20 md:scroll-mt-20"
    >
      {/* A real living-room render as the section's actual background — the
          same device as About/Services/HowWeWork above: full-bleed photo,
          a sage scrim for legibility, white text and floating white cards,
          instead of the barely-there tint this section had before. */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/services/s1-residential.webp"
          {...responsive("/services/s1-residential.webp")}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-sage-950/85" />
        <div className="absolute inset-0 bg-gradient-to-b from-sage-950/40 via-transparent to-sage-950/60" />
      </div>

      <div className="shell relative">
        <div className="max-w-2xl">
          <span className="eyebrow [&::before]:bg-gold-light/70 text-gold-light">Choosing</span>
          <h2 className="display mt-6 text-[2.2rem] text-white sm:text-4xl">
            Start from the problem,
            <span className="accent block text-gold-light">not the service name.</span>
          </h2>
          <p className="mt-6 text-[1rem] leading-[1.85] text-white/75">
            Most people arrive knowing what is wrong with their space and not which
            service fixes it. These are the situations we are asked about most, and
            where each one leads. If yours is not here, it is a conversation rather than
            a category.
          </p>
        </div>

        {/* Was a flat list with every answer expanded at once — seven full
            paragraphs stacked back to back read as a wall of text. Same
            <details>/<summary> device as FAQ below: collapsed by default, so
            the page shows seven short questions and a visitor opens only the
            one that matches their situation. No accordion state to write —
            open/closed, keyboard behaviour and screen-reader semantics all
            come from the browser. */}
        <div className="mt-12 divide-y divide-white/15 border-y border-white/15">
          {DECISION_PATHS.map(({ situation, answer, href, linkLabel }) => (
            <details key={situation} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-left [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-[1.05rem] font-semibold leading-snug text-white transition-colors group-hover:text-gold-light">
                  {situation}
                </h3>
                <span
                  className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-sm transition-all duration-300 group-open:rotate-45 group-open:border-gold-light/60 group-open:bg-white/20"
                  aria-hidden="true"
                >
                  <Plus size={14} />
                </span>
              </summary>
              <div className="max-w-2xl pb-7 pr-12">
                <p className="text-[0.94rem] leading-[1.8] text-white/75">{answer}</p>
                <Link
                  href={href}
                  className="mt-3 inline-flex items-center gap-1.5 text-[0.84rem] font-bold uppercase tracking-label text-gold-light underline underline-offset-4 hover:text-white"
                >
                  {linkLabel}
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
