import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import BriefChecklist from "../../../../components/BriefChecklist";
import Breadcrumbs from "../../../../components/Breadcrumbs";
import GuideLinks from "../../../../components/GuideLinks";
import GoogleRatingLink from "../../../../components/GoogleRatingLink";
import PageCTAButton from "../../../../components/PageCTAButton";
import StatStrip from "../../../../components/StatStrip";
import { serviceSchema, webPageSchema, faqSchema } from "../../../../lib/schema";
import { imageSize } from "../../../../lib/imageDimensions";
import SectionLink from "../../../../components/SectionLink";
import { responsive } from "../../../../lib/responsiveImage";
import { RESIDENTIAL_PROJECT } from "../../../../lib/projectTypes";

const SITE_URL = "https://avayaudyog.com";
const TITLE = "Home Interior Designers in Kolkata | Avaya Udyog";
const DESCRIPTION =
  "Home interior designers in Kolkata with 35+ years of experience. Living rooms, bedrooms, kitchens and full homes, from design to handover.";
const OG_IMAGE = `${SITE_URL}/gallery/renders/living-room/living-room-render-01.jpg`;
const PAGE_URL = `${SITE_URL}/services/residential-interior-design`;

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    siteName: "Avaya Udyog",
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const service = serviceSchema({
  name: "Residential Interior Design",
  description:
    "Warm, modern homes shaped around your lifestyle — thoughtful layouts, curated finishes, and elevated details.",
  url: PAGE_URL,
});

// Room types describe the studio's residential *capability*, which the
// published "Residential Interiors" service copy supports. The images are
// design-direction references, not completed-project photography — all of them
// are 3D renders, so alt text says so and describes what is actually pictured
// rather than attributing the room to a delivered project.
const ROOMS = [
  {
    title: "Living Rooms",
    text: "Layouts and finishes built for how a family actually gathers, not just how a room photographs.",
    src: "/gallery/renders/living-room/living-room-render-03.jpg",
    alt: "3D design of a warm neutral living room with arched wall panels, a cream sofa and cove lighting",
  },
  {
    title: "Bedrooms",
    text: "Calm, restful spaces in soft neutral tones, plush textures and warm wood finishes.",
    src: "/gallery/renders/bedroom/bedroom-render-01.jpg",
    alt: "3D design of a bedroom in soft beige tones with arched wardrobe panels and an upholstered bed",
  },
  {
    title: "Kitchens",
    text: "Modular kitchens with minimalist cabinetry, planned around how you actually cook and host.",
    src: "/gallery/renders/kitchen/kitchen-render-01.jpg",
    alt: "3D design of an L-shaped modular kitchen with aqua and white cabinets and a dark countertop",
  },
  {
    title: "Dining Spaces",
    text: "Refined dining rooms with statement lighting that anchor the rest of the home around them.",
    src: "/gallery/renders/dining-room/dining-room-render-01.jpg",
    alt: "3D design of a six-seater dining room with ring pendant lights and a mirrored lattice wall",
  },
  {
    title: "Pooja Rooms",
    text: "A calm, well-lit place for prayer, with storage for everything that belongs beside it.",
    src: "/gallery/renders/pooja-unit/pooja-unit-render-01.jpg",
    alt: "3D design of a white pooja unit with a backlit carved panel and built-in storage",
  },
  {
    title: "Study Corners",
    text: "A desk, shelves and good light worked into a room you already have.",
    src: "/gallery/renders/foyer/foyer-render-02.jpg",
    alt: "3D design of a compact wall-mounted study desk with lit shelves and storage above",
  },
];

/** Four different home projects, each with its own page or section. */
const HOME_ROUTES = [
  {
    title: "A new or empty flat",
    text: "Every decision is still open, so the whole home can be planned as one. Start on this page.",
    href: "/services/residential-interior-design#process",
    label: "See how it runs",
  },
  {
    title: "A home you want made for you",
    text: "Furniture, materials and rooms designed together, with more made to order.",
    href: "/services/luxury-home-interiors",
    label: "Luxury homes",
  },
  {
    title: "A home you already live in",
    text: "The order of work matters as much as the design, because you are living beside it.",
    href: "/services/home-renovation",
    label: "Home renovation",
  },
  {
    title: "Only the kitchen",
    text: "A complete project on its own, and worth doing properly even if the rest waits.",
    href: "/services/modular-kitchen",
    label: "Modular kitchens",
  },
];

const BRIEF_ITEMS = [
  "The city, and whether it is a flat or a house",
  "The number of rooms and the area in square feet",
  "A floor plan if you have one, or a few phone photos",
  "Who lives there, and what bothers you about the space today",
  "When you get the keys, or when you would like to move in",
];

// The four phases of the studio's own published offer catalog
// (lib/schema.js — Design Consultation, then Turnkey Execution, ending in
// styling), broken out into what actually happens at each stage. Nothing
// here fixes a timeline or a price; both genuinely depend on the flat.
const PHASES = [
  {
    step: "01",
    title: "Design Consultation",
    text: "We walk the space with you, understand how you actually use each room, and talk through layout options, material direction and budget expectations before anything is drawn.",
  },
  {
    step: "02",
    title: "Concept & Material Selection",
    text: "Layouts, finishes and furniture direction are worked through room by room until the whole home reads as one considered scheme rather than a set of unrelated rooms.",
  },
  {
    step: "03",
    title: "Turnkey Execution",
    text: "Civil work, electrical and plumbing coordination, carpentry, painting and fitting are managed on your behalf, so you are dealing with one point of contact rather than a list of separate contractors.",
  },
  {
    step: "04",
    title: "Final Styling & Handover",
    text: "Soft furnishings, art, lighting layers and the small details that make a finished room feel considered rather than merely complete.",
  },
];

// What "residential interior design" includes and what it doesn't — the
// single most common source of confusion at enquiry stage, and answerable
// honestly without inventing a price list or a guarantee.
const SCOPE = [
  {
    title: "One room, or the whole home",
    text: "A full home is designed as one scheme so rooms relate to each other, but a single room — a living room refresh, one bedroom — is just as much a real project. The process is the same; only the scale changes.",
  },
  {
    title: "Design and execution, under one roof",
    text: "We do not hand you a mood board and leave you to find contractors. Design decisions and the people who build them are managed together, so nothing gets lost in translation between the drawing and the site.",
  },
  {
    title: "Structural and civil work, when the layout needs it",
    text: "Where a layout genuinely requires breaking or moving a wall, re-routing plumbing, or upgrading an electrical point, that work is coordinated as part of the project rather than left for you to arrange separately.",
  },
  {
    title: "Your existing furniture, where it earns its place",
    text: "A full re-fit is not the only starting point. Pieces worth keeping are worked into the new layout rather than replaced by default — replacing everything is a choice, not a requirement.",
  },
];

const FAQS = [
  {
    q: "Do I have to redesign the whole flat, or can I start with one room?",
    a: "Either. A full-home scheme reads better because every room relates to the next, but a single room is a complete project in its own right, priced and scheduled on its own terms.",
  },
  {
    q: "Do you handle civil work like breaking a wall or moving plumbing, or only decor?",
    a: "Where the layout genuinely calls for it, yes — civil and MEP work is coordinated as part of the project rather than something you arrange separately with a different contractor.",
  },
  {
    q: "Can I keep and reuse furniture I already own?",
    a: "Yes. Pieces worth keeping are worked into the new layout. A full replacement is one option among several, not the default.",
  },
  {
    q: "Can I keep living at home while the work is happening?",
    a: "It depends on scope and sequencing more than on the size of the home — a single room can often be done while you stay put; a full re-fit usually cannot. This is covered in more detail in our note on living at home during a renovation.",
  },
  {
    q: "What actually happens at the first consultation?",
    a: "We look at how you use each space, talk through layout and material direction, and set realistic expectations on budget — before any design work starts. The full walkthrough is in what actually happens in a design consultation.",
  },
];

const faq = faqSchema(FAQS);

const webPage = webPageSchema({
  url: PAGE_URL,
  name: TITLE,
  description: DESCRIPTION,
  about: `${PAGE_URL}#service`,
});

export default function ResidentialInteriorDesignerKolkataPage() {
  return (
    <div className="bg-canvas">
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPage) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }}
      />

      {/* ---------- Intro ---------- */}
      {/* Was a small inset image card beside the copy, with the breadcrumb
          sitting above it on plain white — leaving a visible seam between
          the navbar and the photo. The photo now runs full-bleed from right
          under the navbar, same as the homepage Hero, with the breadcrumb
          overlaid on it instead of occupying its own white band. */}
      <section className="section relative overflow-hidden !pt-0">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src="/gallery/renders/living-room/living-room-render-01.jpg"
            {...responsive("/gallery/renders/living-room/living-room-render-01.jpg")}
            {...imageSize("/gallery/renders/living-room/living-room-render-01.jpg")}
            alt=""
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sage-950 via-sage-950/85 to-sage-950/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-sage-950/70 via-transparent to-sage-950/20" />
        </div>

        <div className="shell relative pt-32 md:pt-36">
          <Breadcrumbs
            light
            items={[
              { name: "Home", path: "/" },
              {
                name: "Residential Interior Design",
                path: "/services/residential-interior-design",
              },
            ]}
          />

          <div className="mt-10 max-w-2xl">
            <span className="eyebrow [&::before]:bg-gold-light/70 text-gold-light">
              Homes &amp; Apartments
            </span>
            <h1 className="display mt-6 text-[2.6rem] text-white sm:text-5xl">
              Home interior design in Kolkata,{" "}
              <span className="accent text-gold-light">shaped around how you live.</span>
            </h1>
            <p className="mt-6 max-w-prose2 text-[1.02rem] leading-[1.85] text-white/80">
              A good home fits the people in it: where they gather, how they
              cook, what they want out of sight. Avaya Udyog designs and builds
              around that, with one studio responsible from the first plan to
              the final styling. We are based in Kolkata and work across India.
            </p>

            <div className="mt-9">
              <PageCTAButton triggerSource="residential_page_cta" projectType={RESIDENTIAL_PROJECT}>
                Book a Consultation
              </PageCTAButton>
            </div>

            {/* Confirmed figures, on a page that otherwise asks for an
                enquiry without offering any reason to trust it. Wrapped in
                its own surface rather than reworking the shared component's
                colors, since StatStrip is also used on a light background
                elsewhere (the commercial page). */}
            <div className="mt-10 inline-block rounded-[1.5rem] bg-white/95 p-6 shadow-lift backdrop-blur-sm">
              <StatStrip className="!border-none !py-0" />
              <div className="mt-6 border-t border-line pt-4 text-center">
                <GoogleRatingLink sourceSection="residential_page" className="justify-center" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- What we design ---------- */}
      <section className="section bg-sage-50/50 !py-20">
        <div className="shell relative">
          <div className="text-center">
            <span className="eyebrow-center">What We Design</span>
            <h2 className="display mt-6 text-[2.2rem] text-ink sm:text-4xl">
              Every room, <span className="accent text-sage-600">considered.</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ROOMS.map((room) => (
              <div key={room.title} className="card card-hover overflow-hidden">
                <img
                  src={room.src}
                  {...responsive(room.src, "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw")}
                  {...imageSize(room.src)}
                  alt={room.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] h-auto w-full object-cover"
                />
                <div className="p-6">
                  <h3 className="font-display text-[1.2rem] font-semibold text-ink">
                    {room.title}
                  </h3>
                  <p className="mt-2 text-[0.92rem] leading-[1.8] text-ink-muted">
                    {room.title === "Kitchens" ? (
                      <>
                        <Link href="/services/modular-kitchen" className="font-semibold text-sage-700 underline underline-offset-2 hover:text-sage-900">
                          Modular kitchens
                        </Link>{" "}
                        with minimalist cabinetry, planned around how you actually cook and host.
                      </>
                    ) : (
                      room.text
                    )}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[0.85rem] text-ink-muted">Pictures are 3D designs by our studio.</p>
        </div>
      </section>

      {/* ---------- Which home project ---------- */}
      <section className="section !pb-0 !pt-20">
        <div className="shell relative">
          <h2 className="display max-w-2xl text-[2.1rem] text-ink sm:text-4xl">
            Which one <span className="accent text-sage-600">sounds like yours?</span>
          </h2>
          <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
            {HOME_ROUTES.map(({ title, text, href, label }) => (
              <li key={title} className="border-t border-line-strong py-7">
                <h3 className="font-display text-[1.25rem] font-semibold text-ink">{title}</h3>
                <p className="mt-2 max-w-md text-[0.95rem] leading-[1.8] text-ink-muted">{text}</p>
                <SectionLink
                  href={href}
                  className="mt-4 inline-flex items-center gap-1.5 text-[0.95rem] font-semibold text-sage-700 underline decoration-gold underline-offset-4 hover:text-sage-900"
                >
                  {label}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </SectionLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Scope ---------- */}
      <section className="section !py-20">
        <div className="shell relative">
          <div className="max-w-2xl">
            <span className="eyebrow">Scope</span>
            <h2 className="display mt-6 text-[2.1rem] text-ink sm:text-4xl">
              What&apos;s included, <span className="accent text-sage-600">plainly.</span>
            </h2>
            <p className="mt-5 text-[0.98rem] leading-[1.8] text-ink-soft">
              The most common question at enquiry stage isn&apos;t about style — it&apos;s
              about scope. Here&apos;s the honest answer.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {SCOPE.map(({ title, text }) => (
              <div key={title} className="rounded-[1.25rem] border border-line bg-white p-7 shadow-hair">
                <h3 className="font-display text-[1.1rem] font-semibold text-ink">{title}</h3>
                <p className="mt-3 text-[0.93rem] leading-[1.8] text-ink-soft">
                  {title === "Structural and civil work, when the layout needs it" ? (
                    <>
                      Where a layout genuinely requires breaking or moving a wall, re-routing
                      plumbing, or upgrading an electrical point, that work is coordinated as
                      part of the project rather than left for you to arrange separately. If
                      the project is really about reworking a home you already live in rather
                      than a bare-shell fit-out, our{" "}
                      <Link href="/services/home-renovation" className="font-semibold text-sage-700 underline underline-offset-2 hover:text-sage-900">
                        home renovation
                      </Link>{" "}
                      page covers that in more depth.
                    </>
                  ) : (
                    text
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section id="process" className="section scroll-mt-16 bg-sage-50/50 !py-20 md:scroll-mt-20">
        <div className="shell relative">
          <div className="text-center">
            <span className="eyebrow-center">How a Residential Project Runs</span>
            <h2 className="display mt-6 text-[2.2rem] text-ink sm:text-4xl">
              From first idea to <span className="accent text-sage-600">final styling.</span>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {PHASES.map(({ step, title, text }) => (
              <div key={step} className="card p-7">
                <span className="flex h-9 items-center rounded-full border border-line-strong px-3.5 font-display text-[0.8rem] font-semibold text-sage-700">
                  {step}
                </span>
                <h3 className="mt-5 font-display text-[1.2rem] font-semibold text-ink">
                  {title}
                </h3>
                <p className="mt-2 text-[0.92rem] leading-[1.8] text-ink-muted">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BriefChecklist
        items={BRIEF_ITEMS}
        triggerSource="residential_brief_cta"
        projectType={RESIDENTIAL_PROJECT}
      />

      {/* ---------- FAQ ---------- */}
      <section className="section !py-20">
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <div>
              <span className="eyebrow">Questions</span>
              <h2 className="display mt-6 text-[2.1rem] text-ink sm:text-[2.4rem]">
                Before you <span className="accent text-sage-600">start.</span>
              </h2>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {FAQS.map(({ q, a }, i) => (
                <details key={q} className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                    <h3 className="font-display text-[1.1rem] font-semibold leading-snug text-ink group-hover:text-sage-700">{q}</h3>
                    <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-line-strong text-sage-600 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <p className="max-w-2xl pb-7 pr-12 text-[0.94rem] leading-[1.85] text-ink-muted">
                    {i === 0 ? (
                      <>
                        Either. A full-home scheme reads better because every room relates to
                        the next, but a single room is a complete project in its own right,
                        priced and scheduled on its own terms. If the kitchen is the room in
                        question, it&apos;s worth a look at our dedicated{" "}
                        <Link href="/services/modular-kitchen" className="font-semibold text-sage-700 underline underline-offset-2 hover:text-sage-900">
                          modular kitchen
                        </Link>{" "}
                        page — it goes deeper than we do here.
                      </>
                    ) : i === 3 ? (
                      <>
                        It depends on scope and sequencing more than on the size of the
                        home — a single room can often be done while you stay put; a
                        full re-fit usually cannot. This is covered in more detail in{" "}
                        <Link href="/insights/living-at-home-during-renovation" className="font-semibold text-sage-700 underline underline-offset-2 hover:text-sage-900">
                          our note on living at home during a renovation
                        </Link>.
                      </>
                    ) : i === 4 ? (
                      <>
                        We look at how you use each space, talk through layout and
                        material direction, and set realistic expectations on budget —
                        before any design work starts. The full walkthrough is in{" "}
                        <Link href="/insights/what-happens-in-a-design-consultation" className="font-semibold text-sage-700 underline underline-offset-2 hover:text-sage-900">
                          what actually happens in a design consultation
                        </Link>.
                      </>
                    ) : (
                      a
                    )}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <GuideLinks
        slugs={["how-to-read-an-interior-design-quotation", "old-vs-new-build-kolkata-flats", "interior-design-cost-kolkata", "false-ceiling-kolkata-humidity"]}
        className="!pb-0"
      />

      {/* ---------- Cross-links ---------- */}
      <section className="section !py-20">
        <div className="shell relative grid gap-6 sm:grid-cols-2">
          <SectionLink
            href="/#services"
            className="card card-hover group flex items-center justify-between gap-4 p-6"
          >
            <span className="font-display text-[1.05rem] font-semibold text-ink">
              ← All interior design services
            </span>
          </SectionLink>
          <Link
            href="/services/commercial-interior-design"
            className="card card-hover group flex items-center justify-between gap-4 p-6"
          >
            <span className="font-display text-[1.05rem] font-semibold text-ink">
              Need an office, shop or restaurant designed?
            </span>
            <ArrowUpRight
              size={16}
              className="flex-shrink-0 text-sage-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="section !pt-0 !pb-16">
        <div className="shell relative">
          <div className="relative overflow-hidden rounded-[2rem] bg-sage-900 px-8 py-12 text-center shadow-lift md:px-10">
            <h2 className="display text-[2rem] text-white sm:text-[2.4rem]">
              Have a home in mind?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[0.94rem] leading-[1.8] text-sage-100/75">
              Share your vision with us and receive a personalised
              consultation from our design team.
            </p>
            <div className="mt-8 flex flex-col items-center gap-6">
              <PageCTAButton triggerSource="residential_page_cta" projectType={RESIDENTIAL_PROJECT} className="bg-white text-sage-900 hover:bg-gold-soft">
                Book a Consultation
              </PageCTAButton>
              <div className="flex flex-wrap items-center justify-center gap-5 text-[0.9rem] font-medium text-sage-200/90">
                <SectionLink href="/#how-we-work" className="transition-colors hover:text-white">
                  Our process
                </SectionLink>
                <span className="h-1 w-1 rounded-full bg-sage-200/40" aria-hidden="true" />
                <Link href="/services/modular-kitchen" className="transition-colors hover:text-white">
                  Modular kitchens
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
