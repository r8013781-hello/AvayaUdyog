import Breadcrumbs from "../../../components/Breadcrumbs";
import Gallery from "../../../components/Gallery";
import QuoteBand from "../../../components/QuoteBand";
import { webPageSchema } from "../../../lib/schema";

const SITE_URL = "https://avayaudyog.com";
const PAGE_URL = `${SITE_URL}/gallery`;
const TITLE = "Interior Gallery: Homes, Kitchens & Offices | Avaya Udyog";
const DESCRIPTION =
  "Living rooms, bedrooms, modular kitchens, wardrobes, pooja units, offices and shops. See the interiors Avaya Udyog designs and builds, then get a free quote.";
const OG_IMAGE = `${SITE_URL}/gallery/renders/living-room/living-room-render-03.jpg`;

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { type: "website", siteName: "Avaya Udyog", title: TITLE, description: DESCRIPTION, url: PAGE_URL, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

export default function GalleryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: TITLE, description: DESCRIPTION, url: PAGE_URL })) }}
      />
      <div className="bg-sage-100/50 pt-28 md:pt-32">
        <div className="shell">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Gallery", path: "/gallery" }]} />
          <h1 className="display display-fluid mt-8 text-ink">
            The interiors{" "}
            <span className="accent text-sage-600">we design and build.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-[1.05rem] leading-[1.8] text-ink-soft">
            Living rooms, bedrooms, kitchens, pooja units, wardrobes and business spaces. Tap the heart on what
            you want built, and we&apos;ll quote for it. The home pictures are 3D views by our studio.
          </p>
        </div>
      </div>
      <Gallery full />
      <QuoteBand location="gallery" />
    </>
  );
}
