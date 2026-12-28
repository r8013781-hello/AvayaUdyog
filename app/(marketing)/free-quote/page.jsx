import Breadcrumbs from "../../../components/Breadcrumbs";
import QuoteBand from "../../../components/QuoteBand";
import ServicesMore from "../../../components/ServicesMore";
import YourPart from "../../../components/YourPart";
import GuideLinks from "../../../components/GuideLinks";
import { webPageSchema } from "../../../lib/schema";

const SITE_URL = "https://avayaudyog.com";
const PAGE_URL = `${SITE_URL}/free-quote`;
const TITLE = "Get a Free Interior Design Quote in Kolkata | Avaya Udyog";
const DESCRIPTION =
  "Get a free interior design quote for your home, kitchen, office, shop or restaurant in Kolkata. Four quick steps, then our team prepares your quote.";
const OG_IMAGE = `${SITE_URL}/hero/exterior.webp`;

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { type: "website", siteName: "Avaya Udyog", title: TITLE, description: DESCRIPTION, url: PAGE_URL, images: [OG_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG_IMAGE] },
};

export default function FreeQuotePage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema({ name: TITLE, description: DESCRIPTION, url: PAGE_URL })) }}
      />
      <QuoteBand as="h1" location="free_quote_page">
        <div className="pb-8 pt-10">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Free Quote", path: "/free-quote" }]} />
        </div>
      </QuoteBand>
      <ServicesMore />
      <YourPart />
      <GuideLinks slugs={["interior-design-cost-kolkata", "how-to-read-an-interior-design-quotation"]} title="Understand your quote" accent="line by line." />
    </>
  );
}
