/**
 * The insights registry.
 *
 * One source of truth for the hub listing, each article's own metadata, the
 * sitemap and the cross-links. The hub cannot list an article that does not
 * exist, and an article cannot drift from how the hub describes it.
 *
 * Why this content type exists: insights is the only authority-building asset
 * on this site that needs NO business facts the studio has not confirmed. It
 * is domain knowledge — how materials behave, how projects actually run, what
 * goes wrong. That makes it the fastest legitimate route to topical authority
 * while photography, coverage and pricing remain blocked.
 *
 * Rules for anything added here:
 *   - No prices, no project claims, no named clients, no invented results.
 *   - Every article names an `owningService`, and links to it in prose. An
 *     article that sends research traffic nowhere commercial is decoration.
 *   - `published` is the real date the article was written, never backdated.
 */

// `title` is the headline on the page. `seoTitle` is the browser/search title:
// short enough (65 characters with the brand) that Google does not cut it off.
// `image` is the picture shown when the article is shared.
export const INSIGHTS = [
  {
    slug: "interior-design-cost-kolkata",
    title: "What actually drives interior design cost in Kolkata",
    seoTitle: "Interior Design Cost in Kolkata: What Drives It",
    image: "/gallery/renders/living-room/living-room-render-03.jpg",
    description:
      "Scope, materials, civil work, joinery and execution decide what an interior project costs — not a single rate. How the numbers are built up, and why two quotes for the same flat can differ enormously.",
    excerpt:
      "Two quotes for the same flat can differ enormously and both be honest. The difference is almost never the rate — it is what each one has quietly included or left out.",
    owningService: { href: "/#services", label: "Interior design services" },
    // 8 -> 10: the quote-normalisation worksheet added roughly 450 words. A
    // reading time that no longer matches the article is a small lie in the
    // one place a reader uses to decide whether to start.
    readingMinutes: 10,
    published: "2026-08-23",
    // Substantive addition (the quote-normalisation worksheet), not a typo
    // fix — so the sitemap should say the page changed. `published` stays as
    // the date the article first went live; see app/sitemap.js.
    updated: "2026-08-24",
  },
  {
    slug: "false-ceiling-kolkata-humidity",
    title: "False ceilings in Kolkata: what humidity actually does to them",
    seoTitle: "False Ceilings in Kolkata's Humidity: What Lasts",
    image: "/gallery/renders/dining-room/dining-room-render-01.jpg",
    description:
      "Gypsum, POP, PVC and grid ceilings behave differently in Kolkata's humidity. Which sag, which stain, how ventilation and access panels decide whether a ceiling lasts.",
    excerpt:
      "A false ceiling is the one element in a room that is expensive to open up and impossible to inspect. In a humid climate that combination decides how it should be built.",
    owningService: { href: "/services/residential-interior-design", label: "Residential interior design" },
    readingMinutes: 7,
    published: "2026-08-23",
  },
  {
    slug: "apartment-society-rules-renovation-kolkata",
    title: "Apartment society rules that shape a Kolkata renovation",
    seoTitle: "Apartment Renovation Rules in Kolkata",
    image: "/gallery/renders/foyer/foyer-render-01.jpg",
    description:
      "Working hours, service lift booking, debris removal, NOCs and contractor access. The apartment society rules that decide a renovation schedule in Kolkata, and how to plan around them.",
    excerpt:
      "The building often constrains a renovation more than the work does. Finding that out after the schedule is written is how projects quietly slip by weeks.",
    owningService: { href: "/services/home-renovation", label: "Home renovation" },
    readingMinutes: 7,
    published: "2026-08-23",
  },
  {
    slug: "materials-for-kolkata-climate",
    title: "Choosing interior materials that survive Kolkata's climate",
    seoTitle: "Interior Materials for Kolkata's Climate",
    image: "/gallery/renders/living-room/living-room-render-02.jpg",
    description:
      "Humidity, monsoon and salt air decide which interior materials last in Kolkata and which fail early. What that means for plywood, veneer, paint, metal and flooring.",
    excerpt:
      "Most material failures in Kolkata homes are not manufacturing defects. They are the predictable result of specifying for a drier climate than the one the material has to live in.",
    owningService: { href: "/services/modular-kitchen", label: "Modular kitchen design" },
    readingMinutes: 7,
    published: "2026-08-23",
  },
  {
    slug: "what-happens-in-a-design-consultation",
    title: "What actually happens in an interior design consultation",
    seoTitle: "What Happens in an Interior Design Consultation",
    image: "/gallery/renders/foyer/foyer-render-02.jpg",
    description:
      "What a first interior design consultation covers, what to bring, what gets decided and what does not — so the meeting is useful rather than vague.",
    excerpt:
      "People arrive at a first consultation expecting to discuss style. The conversation that actually shapes the project is about how you use the space.",
    owningService: { href: "/#how-we-work", label: "Our process" },
    readingMinutes: 6,
    published: "2026-08-23",
  },
  {
    slug: "living-at-home-during-renovation",
    title: "Can you live at home during a renovation?",
    seoTitle: "Can You Live at Home During a Renovation?",
    image: "/gallery/renders/bedroom/bedroom-render-02.jpg",
    description:
      "When staying put during a renovation works, when it does not, and how sequencing, dust and services decide the answer for your specific project.",
    excerpt:
      "The honest answer depends far more on scope than on the size of the home — and getting it wrong means months in one room rather than weeks.",
    owningService: { href: "/services/home-renovation", label: "Home renovation" },
    readingMinutes: 6,
    published: "2026-08-23",
  },
  {
    slug: "modular-vs-carpenter-kitchen-kolkata",
    title: "Modular kitchen vs. carpenter-built: the real trade-offs in Kolkata",
    seoTitle: "Modular vs Carpenter Kitchen in Kolkata",
    image: "/gallery/renders/kitchen/kitchen-render-02.jpg",
    description:
      "Construction control, materials, hardware, edge finishing, maintenance, site conditions and repairability — the honest differences between a modular kitchen and a carpenter-built one, not a verdict in either direction.",
    excerpt:
      "“Which is better” is the wrong question. The right one is which set of trade-offs suits your kitchen, your site, and how you actually use the room.",
    owningService: { href: "/services/modular-kitchen", label: "Modular kitchen design" },
    readingMinutes: 8,
    published: "2026-09-02",
  },
  {
    slug: "how-to-read-an-interior-design-quotation",
    title: "What an interior design quotation should actually itemise",
    seoTitle: "How to Read an Interior Design Quotation",
    image: "/gallery/renders/living-room/living-room-render-01.jpg",
    description:
      "How to read and compare interior design quotations line by line — scope, materials, hardware, labour, exclusions, assumptions and payment stages — so a lower number isn't mistaken for a better one.",
    excerpt:
      "Two quotations for the same flat can be pages apart in what they actually include. This is how to find out which one, if either, is complete.",
    owningService: { href: "/services/residential-interior-design", label: "Residential interior design" },
    readingMinutes: 9,
    published: "2026-09-02",
  },
  {
    slug: "old-vs-new-build-kolkata-flats",
    title: "Old vs. new-build Kolkata flats: what changes about the interior design brief",
    seoTitle: "Old vs New Flats in Kolkata: Interior Design",
    image: "/gallery/renders/dining-room/dining-room-render-02.jpg",
    description:
      "Why a bare-shell new-build handover and an occupied older Kolkata flat start from a genuinely different brief — structure, services, moisture history, access and sequencing, before design work even begins.",
    excerpt:
      "The same three-bedroom layout means two different projects depending on whether the flat is a bare shell or a home someone has lived in for twenty years.",
    owningService: { href: "/services/home-renovation", label: "Home renovation" },
    readingMinutes: 7,
    published: "2026-09-02",
  },
];

export function getInsight(slug) {
  return INSIGHTS.find((i) => i.slug === slug) || null;
}

/** Newest first — the order the hub lists them in. */
export function listInsights() {
  return [...INSIGHTS].sort((a, b) => b.published.localeCompare(a.published));
}
