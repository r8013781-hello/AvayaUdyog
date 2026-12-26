"use client";

import Link from "next/link";
import SectionLink from "./SectionLink";
import { ForBusiness, ForHomes } from "./AudienceRoutes";
import { ArrowUpRight } from "lucide-react";
import useReveal from "../hooks/useReveal";
import { handleImageError } from "../lib/imageFallback";
import { imageSize } from "../lib/imageDimensions";
import { useContactModal } from "./ContactModalProvider";
import { responsive } from "../lib/responsiveImage";

/* The two ways to work with the studio, whatever the space. Homes and business
   have their own sections above these, in AudienceRoutes.jsx. */
const SERVICES = [
  {
    title: "Design Consultation",
    // These two have no page of their own and should not get a thin one. They
    // used to anchor into the /services hub; that hub is now merged into this
    // homepage, so the anchor target is this block itself — hence the id and
    // the absent href.
    id: "design-consultation",
    tag: "Guidance",
    href: null,
    linkLabel: null,
    text: "Concept development, material guidance, and clear design direction that turn rough ideas into a refined, buildable vision.",
    src: "/services/s3-consultation.webp",
    alt: "Designer hand-drafting architectural interior plans during a consultation",
  },
  {
    title: "Turnkey Execution",
    id: "turnkey-execution",
    tag: "End-to-end",
    href: null,
    linkLabel: null,
    text: "From first sketch to final styling, we manage every detail so your project feels effortless from start to finish.",
    src: "/gallery/renders/living-room/living-room-render-03.jpg",
    alt: "A beautifully executed luxury interior living space",
  },
];

export default function Services() {
  const ref = useReveal();
  const openContactModal = useContactModal();

  return (
    <section
      ref={ref}
      id="services"
      className="section scroll-mt-16 bg-gradient-to-br from-sage-50 via-canvas to-gold-soft/60 md:scroll-mt-20"
    >
      {/* Sandwiched between two full-bleed photo bands, this header block
          used to sit on flat bg-canvas — the one dull beat in an otherwise
          rich stretch of page. A soft diagonal wash plus the same blurred
          color-blob device used elsewhere on the site (About, the CTA band
          below) ties it back into the surrounding sage/gold palette instead
          of reading as a plain gap between two photos. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="dot-paper absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_50%_0%,#000,transparent_65%)]" />
        <div className="absolute -left-24 top-0 h-[26rem] w-[26rem] rounded-full bg-sage-300/35 blur-[120px]" />
        <div className="absolute -right-16 bottom-0 h-[22rem] w-[22rem] rounded-full bg-gold/25 blur-[110px]" />
      </div>

      <div className="shell relative">
        {/* Homes and business share the plain line, so the green accent never
            favours one of them. Centred, like the gallery's opener, so it reads as the title of the
            whole section and not as a twin of the "For Your Home" heading. */}
        <div className="reveal text-center">
          <span className="eyebrow-center">Our Services</span>
          <h2 className="display display-fluid mt-6 text-ink">
            Homes and businesses,
            <br />
            <span className="accent text-sage-600">designed with care.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[1rem] leading-[1.8] text-ink-soft">
            Family homes, offices, shops and restaurants, all held to the same
            standard of design and finish.
          </p>
          <SectionLink
            href="/#which-service"
            className="mt-4 inline-block text-[0.95rem] font-semibold text-sage-800 underline decoration-gold underline-offset-4 transition-colors hover:text-sage-600"
          >
            Not sure which one you need?
          </SectionLink>
        </div>
      </div>

      <div className="mt-6 md:mt-8">
        <ForHomes />
        <ForBusiness />
      </div>

      <div className="shell relative pt-20">
        <h3 className="display max-w-2xl text-[2.2rem] text-ink sm:text-5xl">
          Design only,{" "}
          <span className="accent text-sage-600">or design and build.</span>
        </h3>
        <p className="mt-5 max-w-prose2 text-[1rem] leading-[1.85] text-ink-soft">
          Homes and businesses can start either way.
        </p>
      </div>

      {/* ---------- Full-bleed photo rows, alternating sides ----------
          Each service used to pair a small inset thumbnail with copy on a
          plain canvas background. The photo is now the row's actual
          background — edge-to-edge, outside the `shell` max-width, the same
          device as the About section above — with a scrim gradient on
          whichever side holds the copy, so the room itself does the selling
          instead of a cropped rectangle next to it. */}
      <div className="mt-10">
        {SERVICES.map(({ id, title, tag, text, src, alt, href, linkLabel }, index) => {
          const reversed = index % 2 === 1;
          return (
            <div
              key={title}
              id={id}
              className="reveal relative isolate flex min-h-[19rem] scroll-mt-16 items-center overflow-hidden sm:min-h-[28rem] md:scroll-mt-20 lg:min-h-[36rem]"
              data-reveal-delay={`${index * 0.08}s`}
            >
              <img
                src={src}
                {...responsive(src)}
                {...imageSize(src)}
                alt={alt}
                loading="lazy"
                decoding="async"
                onError={handleImageError}
                className="absolute inset-0 -z-10 h-full w-full object-cover"
              />
              {/* Scrim: opaque on the copy's side, sheer toward the photo's
                  open side — flipped left/right to match the alternation. */}
              {/* Phones: the copy spans the full width, so shade all of it. */}
              <div className="pointer-events-none absolute inset-0 -z-10 bg-sage-950/60 sm:hidden" />
              <div
                className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r ${
                  reversed
                    ? "from-transparent via-sage-950/70 to-sage-950/95"
                    : "from-sage-950/95 via-sage-950/70 to-transparent"
                }`}
              />

              <div className="shell relative w-full py-9 sm:py-14 lg:py-16">
                <div
                  className={`flex w-full max-w-lg flex-col ${
                    reversed ? "sm:ml-auto items-start text-left" : "items-start text-left"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 items-center rounded-full border border-white/30 bg-white/10 px-5 font-display text-[1.05rem] font-semibold text-white backdrop-blur-sm">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-[0.85rem] font-bold uppercase tracking-label text-gold-light">
                      {tag}
                    </span>
                  </div>

                  <h3 className="display mt-6 text-[2rem] leading-[1.1] text-white sm:text-[2.35rem]">
                    {title}
                  </h3>
                  <p className="mt-4 max-w-md text-[0.98rem] leading-[1.85] text-white/80">
                    {text}
                  </p>

                  {/* Two shapes, and the label always matches what the click
                      actually does.

                      Services with a page link to it. The two without one used
                      to anchor into the /services hub; now that the hub is
                      merged into this page, THIS block is the destination —
                      there is nowhere further to send anyone, so they get an
                      honest contact CTA instead.

                      What is deliberately not done: the original code rendered
                      "Explore {tag}" for those two and opened the contact
                      modal, so the label promised information and the click
                      demanded a form. A CTA that says it opens a conversation
                      is fine; one disguised as a link is not. */}
                  {href ? (
                    <SectionLink
                      href={href}
                      className="group/link mt-7 inline-flex items-center gap-2 text-[0.84rem] font-bold uppercase tracking-label text-white transition-colors hover:text-gold-light"
                    >
                      <span className="relative">
                        {linkLabel}
                        <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-gold-light transition-transform duration-300 ease-smooth group-hover/link:scale-x-100" />
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-0.5"
                      />
                    </SectionLink>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openContactModal(`services_${id}`)}
                      className="group/link mt-7 inline-flex items-center gap-2 text-[0.84rem] font-bold uppercase tracking-label text-white transition-colors hover:text-gold-light"
                    >
                      <span className="relative">
                        Talk to us about this
                        <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-gold-light transition-transform duration-300 ease-smooth group-hover/link:scale-x-100" />
                      </span>
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-0.5"
                      />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="shell relative mt-10">
        {/* ---------- CTA band: the one deep-green moment in this section ---------- */}
        <div className="reveal relative overflow-hidden rounded-[2rem] bg-sage-900 px-8 py-12 shadow-lift md:px-10">
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <div className="absolute inset-0 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.10)_1px,transparent_0)] [background-size:26px_26px]" />
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sage-500/25 blur-[100px]" />
            <div className="absolute -bottom-24 right-1/4 h-56 w-56 rounded-full bg-gold/[0.14] blur-[90px]" />
          </div>

          <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div>
              <h3 className="display text-[1.7rem] text-white sm:text-[2rem] md:text-[2.4rem]">
                Have a space in mind?{" "}
                <span className="accent text-gold-light">Let&apos;s design it.</span>
              </h3>
              <p className="mt-3 max-w-md text-[0.94rem] leading-[1.8] text-sage-100/75">
                Share your vision with us and receive a personalised
                consultation from our design team.
              </p>
            </div>

            <button
              onClick={() => openContactModal("service_cta")}
              className="btn group shrink-0 bg-white px-7 py-3.5 text-sage-900 shadow-soft hover:-translate-y-0.5 hover:shadow-lift"
            >
              Start Your Project
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
