import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CalendarClock,
  Check,
  ClipboardCheck,
  Layers,
  PackageSearch,
  ShieldCheck,
  Users,
} from "lucide-react";
import BriefChecklist from "../../../../components/BriefChecklist";
import Breadcrumbs from "../../../../components/Breadcrumbs";
import GoogleRatingLink from "../../../../components/GoogleRatingLink";
import PageCTAButton from "../../../../components/PageCTAButton";
import StatStrip from "../../../../components/StatStrip";
import { faqSchema, serviceSchema, webPageSchema } from "../../../../lib/schema";
import { imageSize } from "../../../../lib/imageDimensions";
import SectionLink from "../../../../components/SectionLink";
import { responsive } from "../../../../lib/responsiveImage";
import { COMMERCIAL_PROJECT } from "../../../../lib/projectTypes";

const SITE_URL = "https://avayaudyog.com";
const TITLE = "Office, Shop & Restaurant Interiors in Kolkata | Avaya Udyog";
const DESCRIPTION =
  "Office, shop, showroom and restaurant interior designers in Kolkata with 35+ years of experience. Planning, design and turnkey fit-out for your business.";
const OG_IMAGE = `${SITE_URL}/commercial/office-workspace.webp`;
const PAGE_URL = `${SITE_URL}/services/commercial-interior-design`;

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
  name: "Office, Shop, Showroom and Restaurant Interior Design",
  description:
    "Interior design and fit-out for offices, shops, showrooms, restaurants, cafés and bars, planned around how each business runs.",
  url: PAGE_URL,
});

// Offices, shops, showrooms, and restaurants, cafés and bars are offered at the
// owner's request. The points are planning advice, not claims about completed
// projects. Hotels, clinics and salons stay off until the owner asks for them.
const OFFICE_POINTS = [
  {
    title: "Room for how you work",
    text: "Desks, meeting rooms and quiet corners in proportion to how the team spends its day, with space to grow.",
  },
  {
    title: "A reception that speaks for you",
    text: "The first minute a client spends in your office, planned as carefully as the boardroom.",
  },
  {
    title: "Light, sound and air",
    text: "Lighting, acoustics and cooling settled with the ceiling plan, because they decide whether people can concentrate.",
  },
  {
    title: "Power and data where people sit",
    text: "Sockets, cabling and screens placed from the furniture plan, so nothing trails across a floor.",
  },
];

const SHOWROOM_POINTS = [
  {
    title: "The view from the door",
    text: "What a customer sees first, and the path they naturally take from there.",
  },
  {
    title: "Display made for the product",
    text: "Fixtures and joinery sized to what you sell, and easy to rearrange when the range changes.",
  },
  {
    title: "Light on the product",
    text: "Accent lighting that shows colour and finish honestly, balanced against the room around it.",
  },
  {
    title: "Billing and storage out of the way",
    text: "Close enough for your staff to work quickly, and quiet enough that customers never notice.",
  },
];

// How the plan changes with the product. General retail practice, written as
// planning advice; none of it says the studio has completed a shop of this kind.
const SHOP_TYPES = [
  {
    title: "Clothing and sarees",
    text: "Trial rooms people want to use, mirrors where decisions happen, and light that shows the true colour of the fabric.",
  },
  {
    title: "Jewellery",
    text: "Seated counters, focused case lighting, clear sight lines for staff, and secure storage planned in from the start.",
  },
  {
    title: "Mobiles and electronics",
    text: "Demo counters with power at every point, lockable display, and a service desk that does not block the sales floor.",
  },
  {
    title: "Footwear and accessories",
    text: "Enough seating to try things on, and stock close by so staff are not away from the customer for long.",
  },
  {
    title: "Opticals and pharmacies",
    text: "Dense, well-labelled shelving, a clear queue, and a quieter corner for a test or a conversation.",
  },
  {
    title: "Furniture and home",
    text: "Room settings instead of rows, with wide paths and lighting close to what customers have at home.",
  },
];

const RESTAURANT_POINTS = [
  {
    title: "Seating that suits the service",
    text: "Table sizes and spacing set by how you serve, with clear routes for guests and staff.",
  },
  {
    title: "Light for day and evening",
    text: "Bright enough for lunch and warm enough for dinner, controlled separately so the room can change.",
  },
  {
    title: "A counter or bar that works",
    text: "Height, storage, sinks and power planned around the people serving behind it.",
  },
  {
    title: "Kitchen, sound and air",
    text: "Extraction, noise and cooling settled with the layout, so the dining area stays comfortable when it is full.",
  },
];

// Planning advice by type of place, not claims about completed projects.
const RESTAURANT_TYPES = [
  {
    title: "Family restaurants",
    text: "Tables that join for larger groups, a comfortable place to wait, and finishes that clean easily after every sitting.",
  },
  {
    title: "Cafés",
    text: "A clear counter and queue, a mix of quick and longer seating, and charging points where people settle down to work.",
  },
  {
    title: "Bars and pubs",
    text: "The bar as the centre of the room, low and layered light, and sound kept inside the space.",
  },
];

const BRIEF_ITEMS = [
  "The type of business and what you sell or do there",
  "The city, and the area in square feet",
  "A floor plan if you have one, or a few phone photos",
  "The date you want to open, and when you get the keys",
  "Whether you need to keep trading while the work is done",
];

// Stock photographs, so the page labels them as design inspiration. Replace
// them with the studio's own projects as soon as there are photos to use.
const OFFICE_IMAGE = "/commercial/office-boardroom.webp";
const SHOP_IMAGE = "/commercial/shop-wooden-cabinets.webp";
const SHOWROOM_IMAGE = "/commercial/showroom-jewellery.webp";
const RESTAURANT_IMAGE = "/commercial/restaurant-carved-wall.webp";

const FAQS = [
  {
    q: "Can our office stay open while the work is done?",
    a: "Often, yes. The work can move through the space zone by zone, or be done out of hours where the building allows it. Both take longer than an empty site, so we settle this with you before the programme is drawn up.",
  },
  {
    q: "Do you handle the full fit-out, or only the design?",
    a: "Both. We offer design consultation on its own, and turnkey execution where one studio manages the design, the site work and the finishing.",
  },
  {
    q: "My business is something else. Can I still enquire?",
    a: "Yes. Tell us what you are planning, whether that is a clinic, a salon or something different, and we will tell you straight away whether we are the right studio for it.",
  },
  {
    q: "Do you work outside Kolkata?",
    a: "Yes. Our studio is in Kolkata and we take on projects across India. Tell us the city when you enquire and we will talk through how site visits and supervision would work.",
  },
  {
    q: "What should we settle first for a restaurant or café?",
    a: "The menu, how you will serve, and roughly how many guests you want to seat. Those three decide the size of the kitchen, the counter and the dining area. If you have not signed the lease yet, it helps to check water, drainage, power and kitchen exhaust before you do.",
  },
  {
    q: "What does an office, shop or restaurant interior cost?",
    a: "It depends on the area, the condition of the space, the building services and the finish you want. We prefer to understand the project before giving a figure, and we discuss cost openly during the consultation.",
  },
];

/**
 * The four constraints that separate a workplace fit-out from a home.
 *
 * All four are general commercial-interiors practice, not claims about
 * completed projects — this page still has no project evidence behind it (every
 * photograph in the repository is stock), so it earns attention by being useful
 * about the decision rather than by asserting a portfolio.
 */
const COMMERCIAL_CONSTRAINTS = [
  {
    icon: CalendarClock,
    title: "A date that costs money",
    text: "A home can slip a fortnight. A workplace opening late means rent on two spaces, a team without desks, or a shop not trading. The programme is therefore designed backwards from the date, and the decisions that sit on the critical path get made first — even when they are the least interesting ones.",
  },
  {
    icon: Building2,
    title: "A landlord and a lease",
    text: "Fit-out guidelines, permitted working hours, service-lift booking, core-and-shell conditions and reinstatement obligations at the end of the term. These are usually discoverable in a week and expensive to discover in month three, so they are checked before layouts are fixed rather than after.",
  },
  {
    icon: Users,
    title: "More than one decision-maker",
    text: "Someone owns the budget, someone owns the brand, someone owns IT, and someone will be responsible for the space once it opens. Sign-off is quicker when it is clear from the start who approves what — and slower, always, when that is discovered at the drawing stage.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance and building services",
    text: "Fire detection and egress, sprinkler and smoke-detector layouts, HVAC distribution, power density and structured cabling all interact with the ceiling and the partition plan. Coordinating them early is cheaper than moving a partition later, and it is the most common reason a fit-out has to be reworked.",
  },
];

/** The delivery sequence, and what the client actually holds at each stage. */
const WORKFLOW = [
  {
    step: "01",
    title: "Brief and feasibility",
    text: "Headcount and how the team actually works, the operating constraints, the lease conditions, and what the space physically allows. This is also where the phasing decision below gets made, because it changes everything downstream.",
    output: "An agreed brief, a test-fit showing what the space can hold, and a realistic programme.",
  },
  {
    step: "02",
    title: "Design and specification",
    text: "Layout, materials, lighting, joinery and finishes, developed against the brand rather than against a catalogue. Specification is written to a standard, not to a look, so that what is priced is what gets built.",
    output: "Drawings, material boards and a written specification detailed enough to quote and to build from.",
  },
  {
    step: "03",
    title: "Services coordination and approvals",
    text: "Electrical, data, HVAC, fire and plumbing resolved against the ceiling and partition plan, then whatever the landlord and the building require before work can start.",
    output: "Coordinated drawings and the approvals in hand, before the first day on site.",
  },
  {
    step: "04",
    title: "Procurement and long-lead items",
    text: "Ordering sequenced against the programme rather than against the build, so the items with the longest lead times are placed first and never become the reason a date moves.",
    output: "A procurement schedule tied to the programme, with the long-lead items already committed.",
  },
  {
    step: "05",
    title: "Execution on site",
    text: "Trades sequenced in the right order and supervised daily, under whichever phasing arrangement was agreed. Progress and any variation are reported as they happen, not at the end.",
    output: "A single point of responsibility for the site, and no gap where a contractor takes over midway.",
  },
  {
    step: "06",
    title: "Snagging and handover",
    text: "Systems tested, defects listed and closed, and the space handed over with what the people who maintain it will need a year from now.",
    output: "A signed-off snag list, tested services, and the handover pack described below.",
  },
];

/**
 * The three phasing options. Presented as trade-offs rather than
 * recommendations — which one is right depends on the business's own numbers,
 * which we do not have and should not pretend to.
 */
const PHASING = [
  {
    title: "Vacant possession",
    text: "The fastest and usually the cheapest per unit of work: trades overlap freely, noise and dust are irrelevant, and there is no daily make-safe. It requires somewhere else for the team to be, so the real cost sits outside the fit-out budget — in temporary space, or in downtime.",
  },
  {
    title: "Phased, zone by zone",
    text: "The business keeps operating while the work moves through the space in sections. It extends the programme, because each zone needs its own sealing, protection and make-good, and some trades get mobilised more than once. Usually the right answer when relocating is not practical.",
  },
  {
    title: "Out of hours",
    text: "Evenings, weekends, or whatever window the building permits. Least disruptive to trading and the most expensive per hour, with a longer programme because each shift loses time to setting up and clearing down. Frequently the only option in a retail unit that cannot close.",
  },
];

/** What actually decides whether the date holds. */
const DELIVERY = [
  {
    icon: Layers,
    title: "Coordination",
    text: "One studio holding design and execution together, so nothing is handed to a separate contractor midway and re-interpreted.",
    points: [
      "Services coordinated against the ceiling plan before site starts",
      "One point of contact, not a designer and a contractor blaming each other",
      "Daily site supervision rather than periodic visits",
      "Variations recorded and priced as they arise",
    ],
  },
  {
    icon: PackageSearch,
    title: "Procurement",
    text: "Ordering driven by lead time rather than by build sequence — the discipline that keeps a programme from being decided by whichever item arrives last.",
    points: [
      "Long-lead items identified at specification, not at ordering",
      "Named specification per item, so substitutions are a decision and not a surprise",
      "Delivery dates tied to the programme and tracked against it",
      "Client-supplied items scheduled with the same rigour as ours",
    ],
  },
  {
    icon: ClipboardCheck,
    title: "Handover",
    text: "Agreeing what “finished” means at the start, so the end of the project is a checklist rather than an argument.",
    points: [
      "Joint snag walk, with a written list and closing dates",
      "Services tested and demonstrated, not merely installed",
      "Warranties and product documentation collected in one pack",
      "Care and maintenance guidance for the finishes actually used",
    ],
  },
];

const webPage = webPageSchema({
  url: PAGE_URL,
  name: TITLE,
  description: DESCRIPTION,
  about: `${PAGE_URL}#service`,
});

const faq = faqSchema(FAQS);

function PointList({ points, dark = false }) {
  return (
    <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
      {points.map(({ title, text }) => (
        <li key={title} className={`border-t pt-5 ${dark ? "border-white/15" : "border-line-strong"}`}>
          <h4 className={`font-display text-[1.02rem] font-semibold ${dark ? "text-white" : "text-ink"}`}>
            {title}
          </h4>
          <p className={`mt-2 text-[0.9rem] leading-[1.8] ${dark ? "text-white/75" : "text-ink-muted"}`}>
            {text}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function CommercialInteriorDesignerKolkataPage() {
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
      {/* Same full-bleed "photo behind a scrim" treatment as the residential
          page and the homepage sections: the room is the background, and
          the breadcrumb sits overlaid on it instead of its own white band
          above (which left a visible seam under the navbar). */}
      <section className="section relative overflow-hidden !pt-0">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src="/commercial/office-workspace.webp"
            {...responsive("/commercial/office-workspace.webp")}
            {...imageSize("/commercial/office-workspace.webp")}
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
                name: "Commercial Interiors",
                path: "/services/commercial-interior-design",
              },
            ]}
          />

          <div className="mt-10 max-w-2xl">
            <span className="eyebrow [&::before]:bg-gold-light/70 text-gold-light">
              Commercial Interiors
            </span>
            <h1 className="display mt-6 text-[2.6rem] text-white sm:text-5xl">
              Office, shop and restaurant interiors in Kolkata,{" "}
              <span className="accent text-gold-light">built around your business.</span>
            </h1>
            <p className="mt-6 max-w-prose2 text-[1.02rem] leading-[1.85] text-white/80">
              A good workplace helps people do their best work. A good shop
              helps customers choose. A good restaurant brings them back. Avaya
              Udyog designs and fits out all three, with one studio responsible from the first plan to handover. We
              are based in Kolkata and work across India.
            </p>

            <div className="mt-9">
              <PageCTAButton triggerSource="commercial_page_cta" projectType={COMMERCIAL_PROJECT}>
                Discuss Your Project
              </PageCTAButton>
            </div>

            {/* Confirmed figures, on a page that otherwise asks for an
                enquiry without offering any reason to trust it. Wrapped in
                its own surface rather than reworking the shared component's
                colors, since StatStrip is also used on a light background
                elsewhere (the residential page's "What we design" flow). */}
            <div className="mt-10 inline-block rounded-[1.5rem] bg-white/95 p-6 shadow-lift backdrop-blur-sm">
              <StatStrip className="!border-none !py-0" />
              <div className="mt-6 border-t border-line pt-4 text-center">
                <GoogleRatingLink sourceSection="commercial_page" className="justify-center" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- What we design ---------- */}
      <section className="section bg-sage-50/50 !py-20">
        <div className="shell relative">
          <div className="max-w-2xl">
            <span className="eyebrow">What We Design</span>
            <h2 className="display mt-6 text-[2.2rem] text-ink sm:text-4xl">
              Work, retail and dining.{" "}
              <span className="accent text-sage-600">Each is a different job.</span>
            </h2>
          </div>

          <div id="offices" className="mt-12 grid scroll-mt-28 items-start gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="overflow-hidden rounded-[1.5rem] shadow-lift lg:col-span-5">
              <img
                src={OFFICE_IMAGE}
                {...responsive(OFFICE_IMAGE, "(min-width: 1024px) 40vw, 100vw")}
                {...imageSize(OFFICE_IMAGE)}
                alt="Boardroom with a long timber table, tan leather chairs and a marble feature wall"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] h-auto w-full object-cover lg:aspect-[4/5]"
              />
            </div>
            <div className="lg:col-span-7">
              <h3 className="font-display text-[1.6rem] font-semibold leading-tight text-ink sm:text-[1.9rem]">
                Office interior design
              </h3>
              <p className="mt-4 max-w-xl text-[1rem] leading-[1.85] text-ink-soft">
                Planned from the way your team works, then finished to the
                standard your clients expect.
              </p>
              <PointList points={OFFICE_POINTS} />
            </div>
          </div>

          <div id="shops" className="mt-20 scroll-mt-28">
            <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <h3 className="font-display text-[1.6rem] font-semibold leading-tight text-ink sm:text-[1.9rem]">
                  Shop interior design
                </h3>
                <p className="mt-4 text-[1rem] leading-[1.85] text-ink-soft">
                  What you sell decides the plan. The same floor area needs a
                  different layout, different light and different storage from
                  one trade to the next.
                </p>
              </div>
              <div className="order-first overflow-hidden rounded-[1.5rem] shadow-lift lg:order-none lg:col-span-7">
                <img
                  src={SHOP_IMAGE}
                  {...responsive(SHOP_IMAGE, "(min-width: 1024px) 55vw, 100vw")}
                  {...imageSize(SHOP_IMAGE)}
                  alt="Shop lined with carved wooden display cabinets around a central table"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] h-auto w-full object-cover lg:aspect-[16/9]"
                />
              </div>
            </div>
            <ul className="mt-8 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {SHOP_TYPES.map(({ title, text }) => (
                <li key={title} className="border-t border-line-strong py-6">
                  <h4 className="font-display text-[1.08rem] font-semibold text-ink">{title}</h4>
                  <p className="mt-2 text-[0.92rem] leading-[1.8] text-ink-muted">{text}</p>
                </li>
              ))}
            </ul>
          </div>

          <div
            id="showrooms"
            className="mt-14 grid scroll-mt-28 overflow-hidden rounded-[1.75rem] bg-sage-950 shadow-lift lg:grid-cols-12"
          >
            <img
              src={SHOWROOM_IMAGE}
              {...responsive(SHOWROOM_IMAGE, "(min-width: 1024px) 40vw, 100vw")}
              {...imageSize(SHOWROOM_IMAGE)}
              alt="Jewellery showroom with lit glass display counters and wood-panelled walls"
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] h-auto w-full object-cover lg:col-span-5 lg:aspect-auto lg:h-full"
            />
            <div className="p-7 sm:p-10 lg:col-span-7 lg:p-14">
              <h3 className="font-display text-[1.6rem] font-semibold leading-tight text-white sm:text-[1.9rem]">
                Showroom interior design
              </h3>
              <p className="mt-4 max-w-xl text-[1rem] leading-[1.85] text-white/80">
                A showroom should make your product the best-looking thing in the
                room. Everything else supports it.
              </p>
              <PointList points={SHOWROOM_POINTS} dark />
            </div>
          </div>

          <div id="restaurants" className="mt-20 grid scroll-mt-28 items-start gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
              <h3 className="font-display text-[1.6rem] font-semibold leading-tight text-ink sm:text-[1.9rem]">
                Restaurant, café and bar interior design
              </h3>
              <p className="mt-4 max-w-xl text-[1rem] leading-[1.85] text-ink-soft">
                Whether it is a family restaurant, a small café or a pub, the
                room should feel right to guests and run smoothly for your staff.
              </p>
              <PointList points={RESTAURANT_POINTS} />
            </div>
            <div className="order-first overflow-hidden rounded-[1.5rem] shadow-lift lg:order-none lg:col-span-5">
              <img
                src={RESTAURANT_IMAGE}
                {...responsive(RESTAURANT_IMAGE, "(min-width: 1024px) 40vw, 100vw")}
                {...imageSize(RESTAURANT_IMAGE)}
                alt="Restaurant with a carved lotus wall, cane-backed chairs and woven lamps"
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] h-auto w-full object-cover lg:aspect-[4/5]"
              />
            </div>
          </div>

          <ul className="mt-8 grid gap-x-10 md:grid-cols-3">
            {RESTAURANT_TYPES.map(({ title, text }) => (
              <li key={title} className="border-t border-line-strong py-6">
                <h4 className="font-display text-[1.08rem] font-semibold text-ink">{title}</h4>
                <p className="mt-2 text-[0.92rem] leading-[1.8] text-ink-muted">{text}</p>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-[0.85rem] text-ink-muted">
            Photographs on this page are design inspiration.
          </p>
        </div>
      </section>

      {/* ---------- What makes a commercial fit-out different ---------- */}
      <section className="section !py-20">
        <div className="shell relative">
          <div className="max-w-2xl">
            <span className="eyebrow">Before You Brief Anyone</span>
            <h2 className="display mt-6 text-[2.2rem] text-ink sm:text-4xl">
              A workplace fit-out is not{" "}
              <span className="accent text-sage-600">a large home.</span>
            </h2>
            <p className="mt-6 text-[1rem] leading-[1.85] text-ink-soft">
              The design vocabulary overlaps; almost nothing else does. A home has one
              decision-maker and no deadline that costs money. A workplace has a lease,
              a landlord, a finance approval, a team that has to keep working throughout,
              and a date by which it must open. Those four constraints shape the project
              far more than any material choice, so they are worth settling before a
              layout is drawn.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {COMMERCIAL_CONSTRAINTS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line-strong bg-sage-50 text-sage-600">
                  <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[1.2rem] font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-[0.92rem] leading-[1.8] text-ink-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Workflow ---------- */}
      <section className="section bg-sage-50/50 !py-20" id="workflow">
        <div className="shell relative">
          <div className="max-w-2xl">
            <span className="eyebrow">How a Commercial Project Runs</span>
            <h2 className="display mt-6 text-[2.2rem] text-ink sm:text-4xl">
              From brief to <span className="accent text-sage-600">final fit-out.</span>
            </h2>
            <p className="mt-6 text-[1rem] leading-[1.85] text-ink-soft">
              The same two services a residential project uses —{" "}
              <Link href="/insights/what-happens-in-a-design-consultation" className="font-semibold text-sage-700 underline underline-offset-2 hover:text-sage-900">
                design consultation
              </Link>{" "}
              and turnkey execution — but sequenced around an operating business. What
              changes is the order things have to be decided in, and how much of it has
              to be locked before anyone starts building.
            </p>
          </div>

          <ol className="mt-10 grid gap-6 md:grid-cols-2">
            {WORKFLOW.map(({ step, title, text, output }) => (
              <li key={step} className="flex flex-col rounded-[1.5rem] border border-line bg-white p-7 shadow-hair">
                <span className="flex h-9 w-fit items-center rounded-full border border-line-strong px-3.5 font-display text-[0.8rem] font-semibold text-sage-700">
                  {step}
                </span>
                <h3 className="mt-5 font-display text-[1.2rem] font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-[0.92rem] leading-[1.8] text-ink-muted">{text}</p>
                <p className="mt-4 border-t border-line pt-4 text-[0.82rem] leading-[1.7] text-ink-soft">
                  <span className="font-semibold text-sage-700">You end up with:</span>{" "}
                  {output}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Phasing ---------- */}
      <section className="section !py-20" id="phasing">
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <div>
              <span className="eyebrow">Phasing</span>
              <h2 className="display mt-6 text-[2.2rem] text-ink sm:text-[2.5rem]">
                Working around <span className="accent text-sage-600">a live business.</span>
              </h2>
              <p className="mt-6 text-[1rem] leading-[1.85] text-ink-soft">
                Almost every commercial project has to answer one question before
                anything else: does the business stop, move, or keep running through the
                work? The answer changes the programme, the cost and the sequence — and
                it is a commercial decision, not a design one, so it belongs to you.
                What we do is set out honestly what each option costs in time and
                disruption.
              </p>
            </div>

            <ul className="space-y-4">
              {PHASING.map(({ title, text }) => (
                <li key={title} className="rounded-[1.25rem] border border-line bg-canvas p-6">
                  <h3 className="font-display text-[1.1rem] font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-[0.92rem] leading-[1.8] text-ink-muted">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Coordination, procurement, handover ---------- */}
      <section className="section bg-sage-50/50 !py-20" id="delivery">
        <div className="shell relative">
          <div className="max-w-2xl">
            <span className="eyebrow">Delivery</span>
            <h2 className="display mt-6 text-[2.2rem] text-ink sm:text-4xl">
              The three things that decide{" "}
              <span className="accent text-sage-600">whether a date holds.</span>
            </h2>
            <p className="mt-6 text-[1rem] leading-[1.85] text-ink-soft">
              Commercial fit-outs rarely slip because of design. They slip because a
              consultant was appointed late, a long-lead item was ordered late, or
              nobody agreed in advance what &ldquo;finished&rdquo; meant. These are the three we
              manage most closely, and the three worth interrogating in anyone&apos;s
              proposal.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {DELIVERY.map(({ icon: Icon, title, text, points }) => (
              <div key={title} className="flex flex-col rounded-[1.5rem] border border-line bg-white p-7 shadow-hair">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-line-strong bg-sage-50 text-sage-600">
                  <Icon size={18} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[1.2rem] font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-[0.92rem] leading-[1.8] text-ink-muted">{text}</p>
                <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                  {points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[0.87rem] leading-[1.7] text-ink-soft">
                      <Check size={14} strokeWidth={2.2} className="mt-1 shrink-0 text-sage-600" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BriefChecklist
        items={BRIEF_ITEMS}
        triggerSource="commercial_brief_cta"
        projectType={COMMERCIAL_PROJECT}
      />

      {/* ---------- Questions ---------- */}
      <section className="section !pb-0 !pt-20">
        <div className="shell relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow">Questions</span>
            <h2 className="display mt-6 text-[2.1rem] text-ink sm:text-[2.4rem]">
              Before you <span className="accent text-sage-600">brief us.</span>
            </h2>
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
            href="/services/residential-interior-design"
            className="card card-hover group flex items-center justify-between gap-4 p-6"
          >
            <span className="font-display text-[1.05rem] font-semibold text-ink">
              Looking for home interiors instead?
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
              Planning an office, shop or restaurant?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-[0.94rem] leading-[1.8] text-sage-100/75">
              Share your project with us and receive a personalised
              consultation from our design team.
            </p>
            <div className="mt-8 flex flex-col items-center gap-6">
              <PageCTAButton triggerSource="commercial_page_cta" projectType={COMMERCIAL_PROJECT} className="bg-white text-sage-900 hover:bg-gold-soft">
                Discuss Your Project
              </PageCTAButton>
              <div className="flex flex-wrap items-center justify-center gap-5 text-[0.9rem] font-medium text-sage-200/90">
                <SectionLink href="/#how-we-work" className="transition-colors hover:text-white">
                  Our process
                </SectionLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
