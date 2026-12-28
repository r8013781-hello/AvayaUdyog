"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { startQuote } from "../lib/startQuote";
import SectionLink from "./SectionLink";
import { Menu, X, Phone, ArrowUpRight, ChevronDown } from "lucide-react";
import { useContactModal } from "./ContactModalProvider";
import { trackCTAClick, trackPhoneClick } from "../lib/tracking";

// Every entry is a real href. Section entries point at /#id so they work from
// any route, not only the homepage.
//
// Five at most (__tests__/navigation.test.js enforces it): past that, nothing
// in a header is emphasised. The service pages hang off Services rather
// than taking slots of their own — they are the pages that answer what people
// search for, so they get a sitewide link from the header. Process, Founder
// and FAQ are homepage sections and stay in the footer.
//
// Staff login lives in the footer. It was the most prominent button here,
// which spent the header's one call to action on employees, not customers.
const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/#about", label: "About" },
  { href: "/insights", label: "Insights" },
];

const SERVICE_PAGES = [
  { href: "/services/residential-interior-design", label: "Residential Interiors" },
  { href: "/services/luxury-home-interiors", label: "Luxury Homes" },
  { href: "/services/commercial-interior-design", label: "Commercial Interiors" },
  { href: "/services/modular-kitchen", label: "Modular Kitchens" },
  { href: "/services/home-renovation", label: "Home Renovation" },
];

/**
 * The full Avaya Udyog logo — roundel + wordmark in one image. White lettering
 * over the hero photo, dark lettering once the header goes solid on scroll.
 */
function Logo({ scrolled }) {
  return (
    <Image
      src={scrolled ? "/logo-lockup-dark-text.webp" : "/logo-lockup-light-text.webp"}
      alt="Avaya Udyog — Furniture & Interior Design & Decoration"
      height={80}
      width={364}
      priority
      className="h-9 w-auto object-contain md:h-10"
    />
  );
}

export default function Navbar() {
  const openContactModal = useContactModal();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pastTop, setPastTop] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const pathname = usePathname();
  // Only these pages open with a dark photo. White menu text anywhere else
  // would sit on a white page and disappear.
  const overPhoto = pathname === "/" || pathname.startsWith("/services/");
  const scrolled = pastTop || !overPhoto;

  /** A nav entry is current if its route matches, or its section is in view. */
  const isCurrent = (href) => {
    const [path, hash] = href.split("#");
    const target = path || "/";
    if (href === "/#services" && pathname.startsWith("/services/")) return true;
    if (href === "/insights") return pathname.startsWith("/insights");
    if (hash) return pathname === target && activeId === hash;
    return pathname === target;
  };

  useEffect(() => {
    const handleScroll = () => setPastTop(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Highlight the link for whichever section owns the upper third of the viewport. */
  useEffect(() => {
    // Every section, not only the ones in the menu: otherwise the last menu
    // entry passed (Gallery) stays lit for the whole rest of the page.
    const sections = [...document.querySelectorAll("main section[id]")];
    if (!sections.length || !("IntersectionObserver" in window))
      return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const closeAndContact = () => {
    setMobileMenuOpen(false);
    openContactModal("mobile_menu");
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-smooth ${
          scrolled
            ? "border-b border-line bg-white/95 shadow-hair backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="shell">
          <div
            className={`flex items-center justify-between transition-all duration-500 ease-smooth ${
              scrolled ? "h-16" : "h-[4.75rem] md:h-[5.25rem]"
            }`}
          >
            <Link
              href="/"
              className="group flex items-center"
              aria-label="Avaya Udyog — home"
            >
              <Logo scrolled={scrolled} />
            </Link>

            {/* Desktop links, thin underline. */}
            <nav className="hidden items-center gap-1 lg:flex">
              {/* Home is left out here: the logo beside it already goes there. */}
              {NAV_LINKS.filter((link) => link.href !== "/").map((link) => {
                const isActive = isCurrent(link.href);
                const className = `group relative whitespace-nowrap px-2.5 py-2 text-[0.98rem] font-semibold xl:px-3.5 transition-colors duration-300 ${
                  scrolled
                    ? isActive
                      ? "text-sage-700"
                      : "text-ink-muted hover:text-sage-700"
                    : isActive
                      ? "text-white"
                      : "text-white/85 hover:text-white"
                }`;
                const underline = (
                  <span
                    className={`absolute inset-x-2.5 bottom-0.5 xl:inset-x-3.5 h-px origin-left bg-gold-hair transition-transform duration-500 ease-smooth ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                );

                const item = (
                  <SectionLink
                    key={link.href}
                    href={link.href}
                    className={className}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {link.label}
                    {link.href === "/#services" && (
                      <ChevronDown size={13} className="ml-1 inline-block" aria-hidden="true" />
                    )}
                    {underline}
                  </SectionLink>
                );
                if (link.href !== "/#services") return item;

                // Opens on hover and on keyboard focus, with no state to get
                // stuck. pt-3 bridges the gap so the pointer can cross it.
                return (
                  <div key={link.href} className="group/menu relative flex">
                    {item}
                    <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-opacity duration-200 group-focus-within/menu:visible group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:opacity-100">
                      <ul className="w-60 rounded-2xl border border-line bg-white p-2 shadow-float">
                        {SERVICE_PAGES.map((page) => (
                          <li key={page.href}>
                            <Link
                              href={page.href}
                              aria-current={pathname === page.href ? "page" : undefined}
                              className="block rounded-xl px-4 py-2.5 text-[0.9rem] font-semibold text-ink-soft transition-colors hover:bg-sage-50 hover:text-sage-700"
                            >
                              {page.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </nav>

            <div className="hidden items-center gap-5 lg:flex">
              <a
                href="tel:+917980640714"
                aria-label="Call +91 79806 40714"
                onClick={() => trackPhoneClick("navbar")}
                className={`group flex items-center gap-2.5 whitespace-nowrap transition-colors ${
                  scrolled
                    ? "text-ink-soft hover:text-sage-700"
                    : "text-white/85 hover:text-white"
                }`}
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${
                    scrolled
                      ? "border-line-strong text-sage-600 group-hover:border-sage-500 group-hover:bg-sage-50"
                      : "border-white/30 text-white group-hover:border-white/60 group-hover:bg-white/10"
                  }`}
                >
                  <Phone size={13} />
                </span>
                <span className="hidden text-[0.9rem] font-semibold tracking-tight min-[1440px]:inline">
                  +91 79806 40714
                </span>
              </a>

              <Link
                href="/free-quote"
                onClick={(event) => {
                  trackCTAClick("Get a Free Quote", "navbar");
                  startQuote(event, { source: "navbar" });
                }}
                className="btn-primary group whitespace-nowrap !px-6 !py-3"
              >
                Get a Free Quote
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            <button
              onClick={() => setMobileMenuOpen((open) => !open)}
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden ${
                scrolled
                  ? "border-line-strong bg-white/70 text-sage-800 hover:border-sage-400"
                  : "border-white/30 bg-white/10 text-white hover:border-white/60"
              }`}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile sheet */}
      <div
        className={`fixed inset-x-3 top-3 z-[60] max-h-[calc(100dvh-1.5rem)] origin-top overflow-y-auto rounded-3xl2 border border-line bg-white p-4 shadow-float transition-all duration-500 ease-smooth sm:p-6 lg:hidden ${
          mobileMenuOpen
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none invisible -translate-y-2 scale-[0.98] opacity-0"
        }`}
      >
        <div className="flex items-center justify-between">
          <Image
            src="/logo-lockup-dark-text.webp"
            alt="Avaya Udyog"
            height={80}
            width={364}
            className="h-8 w-auto object-contain"
          />
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-sage-800"
            aria-label="Close menu"
          >
            <X size={17} />
          </button>
        </div>

        <div className="hair-gold my-5" />

        <nav className="space-y-0.5">
          {NAV_LINKS.map((link) => {
            const className =
              "flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-left font-display text-lg font-medium text-ink transition-colors hover:bg-sage-50 hover:text-sage-700";
            return (
              <div key={link.href}>
                <SectionLink
                  href={link.href}
                  onNavigate={() => setMobileMenuOpen(false)}
                  className={className}
                >
                  {link.label}
                  <ArrowUpRight size={16} className="text-sage-300" />
                </SectionLink>
                {link.href === "/#services" && (
                  <ul className="mb-2 ml-4 border-l border-line pl-2">
                    {SERVICE_PAGES.map((page) => (
                      <li key={page.href}>
                        <Link
                          href={page.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block rounded-xl px-4 py-2.5 text-[0.95rem] font-medium text-ink-soft transition-colors hover:bg-sage-50 hover:text-sage-700"
                        >
                          {page.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>

        <div className="mt-5 border-t border-line pt-5">
          <a
            href="tel:+917980640714"
            onClick={() => trackPhoneClick("navbar_mobile")}
            className="flex items-center gap-3 text-ink-soft transition-colors hover:text-sage-700"
          >
            <Phone size={15} className="text-sage-500" />
            <span className="text-sm font-semibold">+91 79806 40714</span>
          </a>
        </div>

        <Link
          href="/free-quote"
          onClick={(event) => {
            setMobileMenuOpen(false);
            trackCTAClick("Get a Free Quote", "mobile_menu");
            startQuote(event, { source: "mobile_menu" });
          }}
          className="btn-primary mt-5 w-full"
        >
          Get a Free Quote
        </Link>
        <button onClick={closeAndContact} className="btn-ghost mt-3 w-full">
          Book a Consultation
        </button>
      </div>

      {mobileMenuOpen && (
        <button
          className="fixed inset-0 z-[55] cursor-default bg-sage-950/25 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close menu"
          tabIndex={-1}
        />
      )}
    </>
  );
}
