import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Breadcrumbs from "../../../../components/Breadcrumbs";
import GoogleRatingLink from "../../../../components/GoogleRatingLink";
import PageCTAButton from "../../../../components/PageCTAButton";
import SectionLink from "../../../../components/SectionLink";
import StatStrip from "../../../../components/StatStrip";
import { imageSize } from "../../../../lib/imageDimensions";
import { responsive } from "../../../../lib/responsiveImage";
import { faqSchema, serviceSchema, webPageSchema } from "../../../../lib/schema";

const SITE_URL = "https://avayaudyog.com";
const PATH = "/services/luxury-home-interiors";
const PAGE_URL = `${SITE_URL}${PATH}`;
const TITLE = "Luxury Interior Designers in Kolkata | Avaya Udyog";
const DESCRIPTION =
  "Luxury home interiors from a Kolkata studio with 35+ years of experience. Bespoke furniture, curated materials and one team from design to handover.";
const HERO_IMAGE = "/gallery/renders/dining-room/dining-room-render-04.jpg";
const OG_IMAGE = `${SITE_URL}${HERO_IMAGE}`;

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

// No villa, bungalow, duplex or penthouse is named on this page. The owner has
// not yet confirmed which of those the studio has completed; add only the ones
// they do confirm.

// Every photo here is a 3D design, not a finished home, and the section says so.
const ROOMS = [
  {
    title: "The living room",
    text: "Seating placed for conversation first. Arched panels, concealed light and a quiet palette give the room its character, so the furniture does not have to shout.",
    src: "/gallery/renders/living-room/living-room-render-03.jpg",
    alt: "3D design of a cream living room with arched wall niches, a channelled sofa and concealed ceiling lighting",
  },
  {
    title: "The principal bedroom",
    text: "A panelled headboard, storage that disappears into the wall, and lighting you can lower at the end of the day.",
    src: "/gallery/renders/bedroom/bedroom-render-12.jpg",
    alt: "3D design of a bedroom with a tall cream panelled headboard edged in brass and walnut",
  },
  {
    title: "The pooja space",
    text: "Given a proper place in the plan from the first drawing, with its own light and joinery, rather than fitted into whatever corner is left.",
    src: "/gallery/renders/pooja-unit/pooja-unit-render-01.jpg",
    alt: "3D design of a backlit pooja unit set into white and walnut cabinetry beside a window",
  },
  {
    title: "The entrance",
    text: "The first thing a guest sees and the last thing you pass each morning. Full-height storage keeps it calm.",
    src: "/gallery/renders/foyer/foyer-render-01.jpg",
    alt: "3D design of an entrance hall with full-height blush and cream storage and brass inlay",
  },
];

const DETAILS = [
  {
    title: "Furniture made for the room",
    text: "Bespoke pieces are drawn to the dimensions of your home and the way you use it, so proportions are right and nothing looks borrowed from another house.",
  },
  {
    title: "Materials chosen together",
    text: "Stone, veneer, fabric and metal are selected side by side, as one palette, and shown to you on material boards during the consultation.",
  },
  {
    title: "Light in layers",
    text: "General, task and accent lighting are planned with the ceiling and joinery, not added once the ceiling is closed.",
  },
  {
    title: "One team to the end",
    text: "The studio that designs your home also manages the civil work, electrical, plumbing, carpentry and finishing. You have one point of contact.",
  },
];

const STEPS = [
  {
    title: "Conversation",
    text: "We learn how your family lives, hosts and rests, and agree what the home needs to do.",
  },
  {
    title: "Design",
    text: "Layouts, drawings and material boards are worked through with you until the whole home reads as one idea.",
  },
  {
    title: "Making",
    text: "Site work, joinery and finishing are coordinated by us, in the order that protects the finished surfaces.",
  },
  {
    title: "Handover",
    text: "Furnishings, art and lighting are set in place, so you walk into a home and not a completed site.",
  },
];

const FAQS = [
  {
    q: "Do you work outside Kolkata?",
    a: "Yes. Our studio is in Kolkata and we take on projects across India. Tell us the city when you enquire and we will talk through how site visits and supervision would work for your home.",
  },
  {
    q: "Do you design and build, or only design?",
    a: "Both. We offer design consultation on its own, and turnkey execution where we manage everything from the first sketch to the final styling.",
  },
  {
    q: "Can furniture be made specially for our home?",
    a: "Yes. Bespoke furniture and material curation are part of what we do, so pieces are designed with the rooms they belong to.",
  },
  {
    q: "What does a luxury interior cost?",
    a: "It depends on the size of the home, how much is being built new, and the materials you choose. We prefer to understand the project before giving a figure, and we discuss cost openly during the consultation.",
  },
];

const jsonLd = [
  webPageSchema({ url: PAGE_URL, name: TITLE, description: DESCRIPTION, about: `${PAGE_URL}#service` }),
  serviceSchema({
    name: "Luxury Home Interiors",
    description:
      "Complete home interiors with bespoke furniture, curated materials and turnkey execution, designed and managed by one studio.",
    url: PAGE_URL,
  }),
  faqSchema(FAQS),
];

export default function LuxuryHomeInteriorsPage() {
  return (
    <div className="bg-canvas">
      {jsonLd.map((data) => (
        <script
          key={data["@type"]}
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}

      {/* ---------- Opening ---------- */}
      <section className="relative overflow-hidden bg-sage-950">
        <div className="shell relative pb-14 pt-32 md:pt-36 lg:flex lg:min-h-[46rem] lg:items-center lg:pb-20">
          <div className="lg:w-1/2 lg:pr-10">
            <Breadcrumbs
              light
              items={[
                { name: "Home", path: "/" },
                { name: "Luxury Home Interiors", path: PATH },
              ]}
            />
            <span className="eyebrow mt-12 text-gold-light [&::before]:bg-gold-light/70">
              Luxury Homes
            </span>
            <h1 className="display mt-6 text-[2.5rem] leading-[1.08] text-white sm:text-5xl">
              Luxury home interiors in Kolkata,{" "}
              <span className="accent text-gold-light">made to be lived in.</span>
            </h1>
            <p className="mt-7 max-w-prose2 text-[1.02rem] leading-[1.85] text-white/80">
              Luxury is a home where every decision has been made with care and
              none of them get in your way. We design complete homes, make the
              furniture that belongs in them, and stay with the work until the
              last lamp is placed. Our studio is in Kolkata, and we work across
              India.
            </p>
            <div className="mt-9">
              <PageCTAButton
                triggerSource="luxury_page_hero"
                className="!bg-white !text-sage-900 hover:!bg-gold-soft"
              >
                Book a Consultation
              </PageCTAButton>
            </div>
          </div>
        </div>

        <div className="relative h-[24rem] sm:h-[30rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-1/2">
          <img
            src={HERO_IMAGE}
            {...responsive(HERO_IMAGE, "(min-width: 1024px) 50vw, 100vw")}
            {...imageSize(HERO_IMAGE)}
            alt="3D design of a formal dining room with a brass chandelier, a mirrored wall and seating for eight"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-sage-950 to-transparent lg:inset-y-0 lg:left-0 lg:right-auto lg:h-full lg:w-28 lg:bg-gradient-to-r"
            aria-hidden="true"
          />
          {/* Keeps the white menu readable where it crosses the photo. */}
          <div
            className="absolute inset-x-0 top-0 hidden h-36 bg-gradient-to-b from-sage-950/75 to-transparent lg:block"
            aria-hidden="true"
          />
        </div>
      </section>

      {/* ---------- Proof ---------- */}
      <section className="bg-white">
        <div className="shell">
          <StatStrip className="!border-none !pb-6" />
          <div className="pb-10 text-center">
            <GoogleRatingLink sourceSection="luxury_page" className="justify-center" />
          </div>
        </div>
      </section>

      {/* ---------- Rooms ---------- */}
      <section className="section !py-20">
        <div className="shell relative">
          <div className="max-w-2xl">
            <span className="eyebrow">Room by Room</span>
            <h2 className="display mt-6 text-[2.1rem] text-ink sm:text-4xl">
              One home, <span className="accent text-sage-600">one idea.</span>
            </h2>
            <p className="mt-5 text-[0.98rem] leading-[1.8] text-ink-soft">
              Each room has its own purpose, but they should clearly belong to
              the same house. The pictures here are 3D designs, the stage at
              which you can still change anything.
            </p>
          </div>

          <div className="mt-14 space-y-14 lg:space-y-20">
            {ROOMS.map((room, i) => (
              <div key={room.title} className="grid items-center gap-7 lg:grid-cols-12 lg:gap-14">
                <div
                  className={`overflow-hidden rounded-[1.5rem] shadow-lift lg:col-span-7 ${
                    i % 2 ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={room.src}
                    {...responsive(room.src, "(min-width: 1024px) 58vw, 100vw")}
                    {...imageSize(room.src)}
                    alt={room.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] h-auto w-full object-cover"
                  />
                </div>
                <div className="lg:col-span-5">
                  <h3 className="font-display text-[1.5rem] font-semibold leading-tight text-ink sm:text-[1.75rem]">
                    {room.title}
                  </h3>
                  <div className="mt-4 h-px w-12 bg-gold" aria-hidden="true" />
                  <p className="mt-5 max-w-md text-[1rem] leading-[1.85] text-ink-soft">
                    {room.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Details ---------- */}
      <section className="section bg-sage-950 !py-20">
        <div className="shell relative">
          <div className="max-w-2xl">
            <span className="eyebrow text-gold-light [&::before]:bg-gold-light/70">
              Where the Care Goes
            </span>
            <h2 className="display mt-6 text-[2.1rem] text-white sm:text-4xl">
              The parts you notice{" "}
              <span className="accent text-gold-light">years later.</span>
            </h2>
          </div>
          <div className="mt-12 grid gap-x-14 sm:grid-cols-2">
            {DETAILS.map(({ title, text }) => (
              <div key={title} className="border-t border-white/15 py-8">
                <h3 className="font-display text-[1.2rem] font-semibold text-white">{title}</h3>
                <p className="mt-3 max-w-md text-[0.95rem] leading-[1.85] text-white/75">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Founder ---------- */}
      <section className="section !py-20">
        <div className="shell relative grid items-center gap-10 md:grid-cols-[0.7fr_1.3fr] md:gap-14">
          <div className="mx-auto w-full max-w-[20rem] overflow-hidden rounded-[1.5rem] shadow-lift">
            <img
              src="/BISWANATH.jpeg"
              {...responsive("/BISWANATH.jpeg", "320px")}
              {...imageSize("/BISWANATH.jpeg")}
              alt="Mr. Biswanath Adhikari, Founder and Director of Avaya Udyog"
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] h-auto w-full object-cover object-top"
            />
          </div>
          <div>
            <span className="eyebrow">The Founder</span>
            <h2 className="sr-only">Who leads your project</h2>
            <blockquote className="mt-6 font-serif text-[1.45rem] font-medium italic leading-[1.55] text-ink sm:text-[1.8rem]">
              Every space we design carries a simple promise — it should feel
              like home the moment you step in, and feel like heirloom for years
              to come.
            </blockquote>
            <p className="mt-6 font-display text-[1.05rem] font-semibold text-ink">
              Mr. Biswanath Adhikari
            </p>
            <p className="mt-1 text-[0.92rem] text-ink-muted">
              Founder &amp; Director, with over 35 years in the industry
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section className="section bg-sage-50/60 !py-20">
        <div className="shell relative">
          <div className="max-w-2xl">
            <span className="eyebrow">How It Runs</span>
            <h2 className="display mt-6 text-[2.1rem] text-ink sm:text-4xl">
              Four stages, <span className="accent text-sage-600">one studio.</span>
            </h2>
          </div>
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ title, text }, i) => (
              <li key={title} className="border-t border-line-strong pt-6">
                <span className="font-display text-[0.85rem] font-semibold text-sage-600">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-display text-[1.2rem] font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-[0.93rem] leading-[1.8] text-ink-soft">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Questions ---------- */}
      <section className="section !py-20">
        <div className="shell relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow">Questions</span>
            <h2 className="display mt-6 text-[2.1rem] text-ink sm:text-[2.4rem]">
              Before we <span className="accent text-sage-600">meet.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[0.95rem] leading-[1.8] text-ink-soft">
              Planning a single room or a simpler refresh? Our{" "}
              <Link
                href="/services/residential-interior-design"
                className="font-semibold text-sage-700 underline underline-offset-2 hover:text-sage-900"
              >
                residential interiors
              </Link>{" "}
              page is the better place to start.
            </p>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="font-display text-[1.1rem] font-semibold leading-snug text-ink group-hover:text-sage-700">
                    {q}
                  </h3>
                  <span
                    className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-line-strong text-sage-600 transition-transform duration-300 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 pr-12 text-[0.94rem] leading-[1.85] text-ink-muted">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Invitation ---------- */}
      <section className="section !pb-16 !pt-0">
        <div className="shell relative">
          <div className="rounded-[2rem] bg-sage-900 px-8 py-14 text-center shadow-lift md:px-10">
            <h2 className="display text-[2rem] text-white sm:text-[2.4rem]">
              Tell us about your home.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[0.96rem] leading-[1.8] text-sage-100/80">
              Share the city, the size of the home and what you have in mind.
              We will take the conversation from there.
            </p>
            <div className="mt-8 flex flex-col items-center gap-6">
              <PageCTAButton
                triggerSource="luxury_page_cta"
                className="!bg-white !text-sage-900 hover:!bg-gold-soft"
              >
                Book a Consultation
              </PageCTAButton>
              <SectionLink
                href="/#gallery"
                className="inline-flex items-center gap-1.5 text-[0.92rem] font-medium text-sage-200/90 transition-colors hover:text-white"
              >
                See the gallery
                <ArrowUpRight size={15} aria-hidden="true" />
              </SectionLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
