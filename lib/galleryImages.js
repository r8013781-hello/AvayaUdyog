/**
 * The gallery, browsable by room (homepage section and /gallery).
 *
 * The shop, showroom and restaurant pictures are here because the owner
 * confirmed those are offered; they are stock, so their `meta` always says
 * "Reference picture". Everything else is the studio's own 3D design.
 *
 * Gallery image data — extracted from components/Gallery.jsx so the
 * provenance guardrail in __tests__/galleryImages.test.js can inspect it
 * directly, the same pattern lib/insights.js and lib/faqs.js already use.
 *
 * ── Why `source` exists ─────────────────────────────────────────────────
 * Every item carries a `source`: "render" | "site-work" | "stock". This is
 * NOT rendered anywhere in the UI — no visible "Render" or "Stock" badge.
 * Its only job is to let the tests below refuse a change that would let an
 * external or design-visualisation image imply completed Avaya project work
 * it cannot support. The customer sees a premium gallery; the codebase knows
 * the truth about every tile in it.
 *
 * ── Why two images were removed here, not just recaptioned ────────────────
 * The set previously included a stock "Retail Showroom Experience" and a
 * stock "Modern Boutique Hotel Lounge... bespoke hospitality interior" image.
 * Avaya has no evidenced retail or hospitality work anywhere in this
 * repository, and both captions independently asserted a specific capability
 * no amount of surrounding context could make true. A visible disclaimer was
 * ruled out deliberately — this is a premium site, not a caveats page — so
 * the only honest fix was removal. Nothing was added to replace them: this
 * pass sources no new imagery, and a gap is better than another ambiguous
 * placeholder in the same two slots.
 *
 * The remaining stock images were kept. Unlike the two removed,
 * none of them independently claims a specific vertical Avaya cannot support
 * — the bedroom sits within residential, the two
 * office images within commercial/office. Both
 * are services Avaya genuinely offers, so these read as mood/inspiration
 * imagery rather than a false capability claim.
 *
 * The duplicated heritage stained-glass entry (formerly r5 AND r6, same
 * file) is now a single entry. The orphaned `tag1`/`tag2` props that existed
 * only on the duplicate — and that the component never rendered — are gone
 * with it.
 */

export const ROOMS = [
  { id: "living", label: "Living rooms" },
  { id: "bedroom", label: "Bedrooms" },
  { id: "kitchen", label: "Kitchens" },
  { id: "dining", label: "Dining" },
  { id: "wardrobe", label: "Wardrobes" },
  { id: "tv", label: "TV units" },
  { id: "pooja", label: "Pooja units" },
  { id: "entrance", label: "Entrances" },
  { id: "business", label: "Business" },
];

export const IMAGES = [
  {
    id: "tropical-living-room",
    title: "Tropical Living Room",
    alt: "Living room with a teal sofa and a leaf-pattern wall panel",
    room: "living",
    source: "render",
    src: "/gallery/renders/living-room/living-room-render-01.jpg",
    meta: "Leaf panel · teal seating",
  },
  {
    id: "folk-art-bedroom",
    title: "Folk Art Bedroom",
    alt: "Bedroom with an Indian folk mural above a deep teal headboard",
    room: "bedroom",
    source: "render",
    src: "/gallery/renders/bedroom/bedroom-render-05.jpg",
    meta: "Indian mural · teal velvet",
  },
  {
    id: "sea-green-kitchen",
    title: "Sea Green Kitchen",
    alt: "L-shaped kitchen with sea green and white cabinets and lit shelves",
    room: "kitchen",
    source: "render",
    src: "/gallery/renders/kitchen/kitchen-render-01.jpg",
    meta: "Modular design · lit shelves",
  },
  {
    id: "mirror-lattice-dining",
    title: "Mirror Lattice Dining",
    alt: "Dining table in front of a mirrored lattice wall with timber battens",
    room: "dining",
    source: "render",
    src: "/gallery/renders/dining-room/dining-room-render-01.jpg",
    meta: "Mirror lattice · warm timber",
  },
  {
    id: "white-pooja-unit",
    title: "White Pooja Unit",
    alt: "White pooja unit with an Om jaali panel beside storage cabinets",
    room: "pooja",
    source: "render",
    src: "/gallery/renders/pooja-unit/pooja-unit-render-01.jpg",
    meta: "Om jaali · soft light",
  },
  {
    id: "executive-boardroom",
    title: "Executive Boardroom",
    alt: "Boardroom with a long timber table, tan leather chairs and a marble feature wall",
    room: "business",
    source: "stock",
    src: "/commercial/office-boardroom.webp",
    meta: "Reference picture · timber and marble",
  },
  {
    id: "arched-living-room",
    title: "Arched Living Room",
    alt: "Living room with arched wall niches, a cream sofa and brass-legged chairs",
    room: "living",
    source: "render",
    src: "/gallery/renders/living-room/living-room-render-03.jpg",
    meta: "Soft arches · brass details",
  },
  {
    id: "arched-neutral-bedroom",
    title: "Arched Neutral Bedroom",
    alt: "Bedroom in soft neutral tones with arched wall panels",
    room: "bedroom",
    source: "render",
    src: "/gallery/renders/bedroom/bedroom-render-01.jpg",
    meta: "Calm colours · soft arches",
  },
  {
    id: "botanical-bedroom",
    title: "Botanical Bedroom",
    alt: "Bedroom with a lit botanical panel above the headboard",
    room: "bedroom",
    source: "render",
    src: "/gallery/renders/bedroom/bedroom-render-02.jpg",
    meta: "Botanical panel · warm light",
  },
  {
    id: "olive-tree-workspace",
    title: "Olive Tree Workspace",
    alt: "Open workspace with an olive tree growing through a shared table",
    room: "business",
    source: "stock",
    src: "/commercial/office-workspace.webp",
    meta: "Reference picture · greenery and daylight",
  },
  {
    id: "damask-tv-wall",
    title: "Damask TV Wall",
    alt: "TV wall with patterned panels, timber trims and floating storage",
    room: "tv",
    source: "render",
    src: "/gallery/renders/kitchen/kitchen-render-03.jpg",
    meta: "Patterned wall · hidden storage",
  },
  {
    id: "mirrored-living-room",
    title: "Mirrored Living Room",
    alt: "Living room with tall mirror strips and a grey-blue corner sofa",
    room: "living",
    source: "render",
    src: "/gallery/renders/living-room/living-room-render-08.jpg",
    meta: "Mirror strips · framed art",
  },
  {
    id: "teal-headboard-bedroom",
    title: "Teal Headboard Bedroom",
    alt: "Bedroom with a teal fluted headboard and a lit wall panel",
    room: "bedroom",
    source: "render",
    src: "/gallery/renders/bedroom/bedroom-render-03.jpg",
    meta: "Teal velvet · cove light",
  },
  {
    id: "lotus-wall-restaurant",
    title: "Lotus Wall Restaurant",
    alt: "Restaurant with a carved lotus wall, cane-backed chairs and woven lamps",
    room: "business",
    source: "stock",
    src: "/commercial/restaurant-carved-wall.webp",
    meta: "Reference picture · carved wall",
  },
  {
    id: "cream-and-black-kitchen",
    title: "Cream and Black Kitchen",
    alt: "L-shaped kitchen in cream with black accents and overhead storage",
    room: "kitchen",
    source: "render",
    src: "/gallery/renders/living-room/living-room-render-05.jpg",
    meta: "Cream finish · full-height storage",
  },
  {
    id: "walnut-slat-bedroom",
    title: "Walnut Slat Bedroom",
    alt: "Bedroom with walnut slats and a cushioned geometric headboard",
    room: "bedroom",
    source: "render",
    src: "/gallery/renders/bedroom/bedroom-render-12.jpg",
    meta: "Walnut slats · gold lines",
  },
  {
    id: "deep-green-wardrobe",
    title: "Deep Green Wardrobe",
    alt: "Bedroom with a deep green wardrobe framed in timber",
    room: "wardrobe",
    source: "render",
    src: "/gallery/renders/bedroom/bedroom-render-15.jpg",
    meta: "Deep green · timber frame",
  },
  {
    id: "textured-white-living-room",
    title: "Textured White Living Room",
    alt: "Living room with a white textured feature wall and a corner sofa",
    room: "living",
    source: "render",
    src: "/gallery/renders/living-room/living-room-render-06.jpg",
    meta: "Textured wall · dark timber",
  },
  {
    id: "garden-green-dining",
    title: "Garden Green Dining",
    alt: "Dining corner with green lit shelves and framed art",
    room: "dining",
    source: "render",
    src: "/gallery/renders/dining-room/dining-room-render-02.jpg",
    meta: "Green shelves · framed art",
  },
  {
    id: "jewellery-showroom",
    title: "Jewellery Showroom",
    alt: "Jewellery showroom with lit glass counters and wood-panelled walls",
    room: "business",
    source: "stock",
    src: "/commercial/showroom-jewellery.webp",
    meta: "Reference picture · lit displays",
  },
  {
    id: "tan-panel-bedroom",
    title: "Tan Panel Bedroom",
    alt: "Bedroom with a tan panelled headboard and warm cove lighting",
    room: "bedroom",
    source: "render",
    src: "/gallery/renders/bedroom/bedroom-render-09.jpg",
    meta: "Tan panelling · cove light",
  },
  {
    id: "white-and-walnut-wardrobe",
    title: "White and Walnut Wardrobe",
    alt: "Full-height white and walnut wardrobe beside a TV unit",
    room: "wardrobe",
    source: "render",
    src: "/gallery/renders/bedroom/bedroom-render-14.jpg",
    meta: "Full height · walnut base",
  },
  {
    id: "bedroom-pooja-unit",
    title: "Bedroom Pooja Unit",
    alt: "Compact lit pooja unit set beside a cushioned headboard",
    room: "pooja",
    source: "render",
    src: "/gallery/renders/pooja-unit/pooja-unit-render-02.jpg",
    meta: "Compact · lit from within",
  },
  {
    id: "chandelier-dining",
    title: "Chandelier Dining",
    alt: "Dining room with a chandelier, a mirrored wall and seating for ten",
    room: "dining",
    source: "render",
    src: "/gallery/renders/dining-room/dining-room-render-04.jpg",
    meta: "Chandelier · mirrored wall",
  },
  {
    id: "gold-pattern-tv-unit",
    title: "Gold Pattern TV Unit",
    alt: "TV unit on a gold-pattern wall with floating white storage",
    room: "tv",
    source: "render",
    src: "/gallery/renders/bedroom/bedroom-render-22.jpg",
    meta: "Gold pattern · floating storage",
  },
  {
    id: "compact-teal-kitchen",
    title: "Compact Teal Kitchen",
    alt: "Compact teal kitchen with a fitted oven and lit niches",
    room: "kitchen",
    source: "render",
    src: "/gallery/renders/kitchen/kitchen-render-02.jpg",
    meta: "Fitted oven · lit niches",
  },
  {
    id: "mountain-line-wardrobe",
    title: "Mountain Line Wardrobe",
    alt: "Wardrobe with a green and timber mountain-line pattern",
    room: "wardrobe",
    source: "render",
    src: "/gallery/renders/bedroom/bedroom-render-18.jpg",
    meta: "Two-tone doors · easy handles",
  },
  {
    id: "study-bedroom",
    title: "Study Bedroom",
    alt: "Bedroom with open cube shelves and a study ledge by the window",
    room: "bedroom",
    source: "render",
    src: "/gallery/renders/bedroom/bedroom-render-11.jpg",
    meta: "Study corner · open shelves",
  },
  {
    id: "arched-foyer",
    title: "Arched Foyer",
    alt: "Foyer in blush tones with arched panels and hidden storage",
    room: "entrance",
    source: "render",
    src: "/gallery/renders/foyer/foyer-render-01.jpg",
    meta: "Hidden storage · blush tones",
  },
  {
    id: "carved-timber-shop",
    title: "Carved Timber Shop",
    alt: "Shop lined with carved wooden display cabinets",
    room: "business",
    source: "stock",
    src: "/commercial/shop-wooden-cabinets.webp",
    meta: "Reference picture · carved timber",
  },
  {
    id: "cane-and-green-wardrobe",
    title: "Cane and Green Wardrobe",
    alt: "Pale green wardrobe with cane-pattern doors",
    room: "wardrobe",
    source: "render",
    src: "/gallery/renders/bedroom/bedroom-render-13.jpg",
    meta: "Cane pattern · pale green",
  },
  {
    id: "framed-art-foyer",
    title: "Framed Art Foyer",
    alt: "Foyer with framed line art and a small display unit",
    room: "entrance",
    source: "render",
    src: "/gallery/renders/foyer/foyer-render-02.jpg",
    meta: "Line art · display unit",
  },
  {
    id: "panelled-tv-wall",
    title: "Panelled TV Wall",
    alt: "TV wall with vertical panels, a slim console and spotlights",
    room: "tv",
    source: "render",
    src: "/gallery/renders/bedroom/bedroom-render-29.jpg",
    meta: "Slim console · spotlights",
  },
  {
    id: "open-dining-corner",
    title: "Open Dining Corner",
    alt: "Open dining corner with a green display unit and slatted partition",
    room: "dining",
    source: "render",
    src: "/gallery/renders/dining-room/dining-room-render-05.jpg",
    meta: "Slatted partition · display unit",
  },
];
