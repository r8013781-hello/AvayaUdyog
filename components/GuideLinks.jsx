import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getInsight } from "../lib/insights";

/**
 * A short list of our own guides, for the homepage and the service pages.
 * Search engines and visitors both reach an article through links like these,
 * so each guide should be listed on at least one page that people land on.
 */
export default function GuideLinks({ slugs, title = "Helpful guides", accent = "before you start.", className = "" }) {
  const guides = slugs.map(getInsight).filter(Boolean);
  if (guides.length === 0) return null;

  return (
    <section className={`section !py-20 ${className}`}>
      <div className="shell relative">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="display text-[2.1rem] text-ink sm:text-[2.4rem]">
            {title} <span className="accent text-sage-600">{accent}</span>
          </h2>
          <Link
            href="/insights"
            className="text-[0.95rem] font-semibold text-sage-800 underline decoration-gold underline-offset-4 transition-colors hover:text-sage-600"
          >
            See all guides
          </Link>
        </div>
        <ul className="mt-10 grid gap-x-10 md:grid-cols-2">
          {guides.map(({ slug, seoTitle, excerpt }) => (
            <li key={slug} className="border-t border-line-strong">
              <Link href={`/insights/${slug}`} className="group flex h-full items-start justify-between gap-6 py-6">
                <span>
                  <span className="block font-display text-[1.12rem] font-semibold leading-snug text-ink transition-colors group-hover:text-sage-700">
                    {seoTitle}
                  </span>
                  <span className="mt-2 block text-[0.92rem] leading-[1.8] text-ink-muted">{excerpt}</span>
                </span>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="mt-1 flex-shrink-0 text-sage-600 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
