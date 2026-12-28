import { Check } from "lucide-react";
import QuoteForm from "./QuoteForm";

const POINTS = [
  "Homes, kitchens, renovations and business spaces",
  "One team for the design and all the work on site",
  "Every quote prepared around your own space",
];

/** The free quote form with its introduction. `as` sets the heading level. */
export default function QuoteBand({ as: Heading = "h2", location, children }) {
  return (
    <section id="free-quote" className="section scroll-mt-16 bg-gold-soft/50 md:scroll-mt-20">
      <div className="shell relative">
        {children}
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Heading className="display display-fluid text-ink">
              Know the cost
              <span className="accent block text-sage-600">before you start.</span>
            </Heading>
            <p className="mt-6 max-w-md text-[1.02rem] leading-[1.85] text-ink-soft">
              Tell us about your space in four quick steps. We will contact you to understand it properly, then
              prepare a quote for your project.
            </p>
            <ul className="mt-7 hidden space-y-3 sm:block">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-[0.98rem] text-ink">
                  <Check size={18} className="mt-1 shrink-0 text-sage-600" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <QuoteForm location={location} />
        </div>
      </div>
    </section>
  );
}
