import Hero from "../../components/Hero";
import WhyUs from "../../components/WhyUs";
import Services from "../../components/Services";
import HowWeWork from "../../components/HowWeWork";
import Gallery from "../../components/Gallery";
import AboutCompany from "../../components/AboutCompany";
import Testimonials from "../../components/Testimonials";
import FAQ from "../../components/FAQ";
import GuideLinks from "../../components/GuideLinks";
import { faqSchema } from "../../lib/schema";
import { FAQS } from "../../lib/faqs";

// This file itself has no "use client" — it's a Server Component that
// simply composes the section components in order, same stack as the Vite
// app's App.jsx (Hero, Marquee, About, Services, Gallery, AboutCompany,
// Testimonials). Navbar/Footer/WhatsappButton/ContactModalProvider live in
// layout.jsx since they wrap every route, not just this one.
// The guides that answer what people ask before hiring a studio.
const HOME_GUIDES = [
  "interior-design-cost-kolkata",
  "how-to-read-an-interior-design-quotation",
  "modular-vs-carpenter-kitchen-kolkata",
  "old-vs-new-build-kolkata-flats",
  "apartment-society-rules-renovation-kolkata",
  "materials-for-kolkata-climate",
];

export default function HomePage() {
  return (
    <>
      {/* No manual hero preload here, and none in the layout either.

          React emits one automatically for an <img loading="eager"> — that is
          where the single <link rel="preload" as="image"> in this page's <head>
          comes from, and it is why the two service pages get one for their own
          intro image without anyone writing a tag. Adding a hand-written tag on
          top produced two identical preloads for the same file.

          The generated tag is also strictly better than a hand-written one: it
          cannot drift from the image actually rendered, and it appears only on
          pages that render an eager image. The previous layout-level tag
          preloaded the hero on all sixteen marketing routes, fifteen of which
          never display it. Verified in out/ — exactly one on the homepage,
          zero elsewhere. */}

      <Hero />
      <WhyUs />
      <Services />
      {/* Execution is the business, so it comes before the pictures. */}
      <HowWeWork />
      <Gallery />
      <Testimonials />
      <AboutCompany />
      {/* Objections last, immediately before the footer's enquiry form —
          answer the hesitation, then offer the way to act on it. */}
      <FAQ />
      <GuideLinks slugs={HOME_GUIDES} compact />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(FAQS)) }}
      />
    </>
  );
}
