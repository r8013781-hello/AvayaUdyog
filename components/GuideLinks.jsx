import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getInsight } from "../lib/insights";
import { imageSize } from "../lib/imageDimensions";
import { responsive } from "../lib/responsiveImage";

/**
 * A short list of our own guides, for the homepage and the service pages.
 * Search engines and visitors both reach an article through links like these,
 * so each guide should be listed on at least one page that people land on.
 */
export default function GuideLinks({ slugs, title = "Helpful guides", accent = "before you start.", className = "", compact = false }) {
  const guides = slugs.map(getInsight).filter(Boolean);
  if (guides.length === 0) return null;

  return (
    <section className={`section lg:!py-20 ${className}`}>
      <div className="shell relative">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="font-display text-[clamp(1.75rem,7.4vw,2.4rem)] font-normal leading-[1.15] tracking-[-0.02em] text-ink lg:text-[clamp(2rem,2.7vw,2.4rem)]">
            {title} {accent}
          </h2>
          <Link
            href="/insights"
            className="btn group h-12 shrink-0 !rounded-none border border-ink px-6 !font-medium text-ink hover:bg-ink hover:text-white"
          >
            See all guides
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
        <ul className={`mt-9 grid md:grid-cols-2 md:gap-x-6 lg:mt-10 ${compact ? "lg:grid-cols-3" : "lg:gap-x-16"}`}>
          {guides.map(({ slug, seoTitle, excerpt, image }) => (
            <li key={slug} className="border-t border-line-strong">
              <Link href={`/insights/${slug}`} className="group flex h-full items-center gap-5 py-5">
                <span className="block h-24 w-32 shrink-0 overflow-hidden bg-sage-100">
                  <img
                    src={image}
                    {...responsive(image, "160px")}
                    {...imageSize(image)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-1000 ease-smooth group-hover:scale-[1.06]"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.08rem] font-normal leading-snug tracking-[-0.01em] text-ink underline decoration-transparent underline-offset-4 transition-colors duration-300 group-hover:decoration-ink">
                    {seoTitle}
                  </span>
                  {!compact && <span className="mt-2 block text-[0.95rem] leading-[1.65] text-ink-soft">{excerpt}</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
