import { Plus } from "lucide-react";
import { responsive } from "../lib/responsiveImage";

/**
 * What the client decides, stage by stage — merged onto the homepage from the
 * standalone /process page, which no longer exists.
 *
 * HowWeWork above already describes the four stages the studio runs. This is
 * the half that page carried and the homepage did not: what is asked of the
 * client, and when. That is the question people actually have before
 * committing — how much of my time is this, and which decisions am I on the
 * hook for — and it is the most useful thing that can be said without
 * publishing commitments the business has not made.
 *
 * Note what is still deliberately absent: stage durations, revision counts,
 * deliverable lists, site-visit frequency, payment schedules and sign-off
 * gates. Every one is a specific commitment the business has not published,
 * and they are exactly what a client would hold the studio to. "The layout is
 * your decision and it gets expensive to change after design" is how interiors
 * work everywhere; it is not a durations claim.
 */
const YOUR_DECISIONS = [
  {
    stage: "Before consultation",
    yours: [
      "Who the decision-makers are, and whether they agree",
      "A rough sense of budget — even a wide band helps more than none",
      "What is not working about the current space, in specifics",
    ],
    cost: "Costs nothing to change. Changing it later is what makes projects drift.",
  },
  {
    stage: "During design",
    yours: [
      "The layout — where walls, doors and services go",
      "Material and finish direction, against boards rather than descriptions",
      "What is in scope and what waits for a later phase",
    ],
    cost: "Cheap to change on a drawing. This is the stage worth taking slowly.",
  },
  {
    stage: "Before execution",
    yours: [
      "Sign-off on the layout and the specification",
      "Whether you live or operate in the space during the work",
      "Anything you are supplying yourself, and when it arrives",
    ],
    cost: "The last point at which changes are inexpensive.",
  },
  {
    stage: "During execution",
    yours: [
      "Decisions on anything the site uncovers that the drawings could not",
      "Approval of variations as they arise, not at the end",
    ],
    cost: "Changes here mean undoing work already done. Kept to a minimum by the three stages above.",
  },
];

export default function YourPart() {
  return (
    <section
      id="your-part"
      className="section relative scroll-mt-16 overflow-hidden !py-20 md:scroll-mt-20"
    >
      {/* A finished dining room — the layout, material and finish decisions
          this section is literally about — as the section's background.
          Same device as About/Services/HowWeWork/ServicesMore: full-bleed
          photo, sage scrim, white text, glass cards. */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="/gallery/renders/dining-room/dining-room-render-01.jpg"
          {...responsive("/gallery/renders/dining-room/dining-room-render-01.jpg")}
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
          <span className="eyebrow [&::before]:bg-gold-light/70 text-gold-light">Your Part</span>
          <h2 className="display mt-6 text-[2.1rem] text-white sm:text-[2.4rem]">
            What you decide, <span className="accent text-gold-light">and when.</span>
          </h2>
          <p className="mt-6 text-[1rem] leading-[1.85] text-white/75">
            A project has four stages, and those are our part. This is what is asked of you — worth
            knowing before you start, because the cost of a decision depends almost
            entirely on which stage it is made in. Nearly every interiors project that
            runs over does so because a decision that belonged in one column was
            actually made in the next one.
          </p>
        </div>

        {/* Collapsed by default, like the lists in ServicesMore and FAQ: four
            short stage names to scan instead of four full cards. */}
        <div className="mt-10 grid items-start gap-3 md:grid-cols-2 md:gap-5">
          {YOUR_DECISIONS.map(({ stage, yours, cost }) => (
            <details
              key={stage}
              className="group rounded-[1.5rem] border border-white/25 bg-white/10 px-6 py-5 shadow-lift backdrop-blur-xl transition-colors hover:border-white/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-[1.15rem] font-semibold text-white">{stage}</h3>
                <Plus size={16} className="shrink-0 text-gold-light transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
              </summary>
              <ul className="mt-4 space-y-2.5">
                {yours.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[0.92rem] leading-[1.75] text-white/75">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold-light" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-white/20 pt-4 text-[0.84rem] leading-[1.7] text-white/75">
                <span className="font-semibold text-gold-light">Cost of changing it here:</span>{" "}
                {cost}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
