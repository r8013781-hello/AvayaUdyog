"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SectionLink from "./SectionLink";
import { InstagramLogo, WhatsAppLogo } from "./BrandLogos";
import { useLoginModal } from "./LoginModalProvider";
import { AlertTriangle, ArrowRight, Check, ChevronDown, Mail, Phone } from "lucide-react";
import { createEnquirySubmitter } from "../lib/enquirySubmission";
import { GOOGLE_PROFILE_URL, STUDIO } from "../lib/googleProfile";
import { PROJECT_TYPES } from "../lib/projectTypes";
import { api, warmUpApi } from "../lib/api";
import {
  trackPhoneClick,
  trackEmailClick,
  trackWhatsAppClick,
  trackDirectionsClick,
  trackInstagramClick,
  trackConsultationSubmit,
  trackConsultationError,
} from "../lib/tracking";

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  city: "",
  address: "",
  message: "",
  project_type: "",
};

const FIELD_LABELS = {
  name: "Your name",
  phone: "Phone number",
  email: "Email address",
  city: "City",
  address: "Address / locality",
  message: "A short description",
  project_type: "Project type",
};

const REQUIRED_FIELDS = ["name", "phone", "message"];

// See ContactPanel — the same optional, closed-list qualification field on
// this form's second, independent instance.

/**
 * Its own submitter, separate from the contact drawer's.
 *
 * The two forms are genuinely independent surfaces: someone can legitimately
 * send from the footer and then send a different enquiry from the drawer, and
 * a shared duplicate-guard would refuse the second one. What each instance
 * still guarantees is the thing that matters — one lead per press of ITS
 * button, however many times it is pressed.
 *
 * Module scope rather than per-render, so the guards survive a re-render.
 */
const submitter = createEnquirySubmitter({ submit: (formData) => api.submitEnquiry(formData) });

export default function Footer() {
  const openLoginModal = useLoginModal();
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitFailed, setSubmitFailed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const revertTimer = useRef(null);
  const warmedRef = useRef(false);

  useEffect(() => () => clearTimeout(revertTimer.current), []);

  /**
   * Wake the sleeping backend on first engagement with this form. Once per
   * page load across the whole app — warmUpApi() holds the guard, so the
   * footer and the contact drawer between them still make at most one request.
   */
  const handleFirstIntent = () => {
    if (warmedRef.current) return;
    warmedRef.current = true;
    warmUpApi();
  };
  // The backend spins down after inactivity on its current hosting plan —
  // the first submission after idle can take up to a minute to wake it back
  // up. Say so, rather than leaving the button looking frozen.

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    /* Clear a field's error as soon as the visitor starts fixing it. */
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    REQUIRED_FIELDS.forEach((key) => {
      if (!formData[key].trim()) nextErrors[key] = `${FIELD_LABELS[key]} is required`;
    });

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setSubmitting(true);
    setSubmitFailed(false);

    /* Delivery, duplicate suppression and the local draft all live in the
       submitter (lib/enquirySubmission.js). It never throws, so this handler
       has no path that can leave the button stuck mid-send. */
    const outcome = await submitter.send(formData);

    if (outcome.status === "sent" || outcome.status === "duplicate") {
      /* "duplicate" means the server already has this exact enquiry — showing
         the confirmation is the accurate answer, not a convenient one. Only a
         real send is counted as a conversion. */
      setSubmitted(true);
      setFormData(emptyForm);
      setErrors({});
      if (outcome.status === "sent") {
        trackConsultationSubmit("footer", {
          has_email: Boolean(formData.email),
          city: formData.city || undefined,
        });
      }
      /* Briefly confirm, then return to a blank form so a visitor (or the
         same device) can send another enquiry without feeling stuck. */
      revertTimer.current = setTimeout(() => setSubmitted(false), 2600);
    } else {
      /* Never claim success we did not have. Their typing stays on screen and
         the banner offers retry plus the channels that work when the API
         does not. */
      setSubmitFailed(true);
      trackConsultationError("footer", "submit_failed");
    }

    setSubmitting(false);
  };

  return (
    <footer className="relative border-t border-line-strong bg-sage-50">
      <div className="shell relative pt-16 lg:pt-20">
        {/* Two panels, so our details and the visitor's form never read as one. */}
        <div className="grid lg:grid-cols-[25rem_minmax(0,1fr)]">
          {/* ---------- Brand + channels ---------- */}
          <div className="flex flex-col bg-sage-950 p-6 pb-4 text-white sm:p-10 sm:pb-6 lg:p-12 lg:pb-8">
            <Image
              src="/logo-lockup-light-text.webp"
              alt="Avaya Udyog — Furniture & Interior Design & Decoration"
              height={80}
              width={364}
              className="h-11 w-auto self-start object-contain"
            />

            <p className="mt-7 text-[1.05rem] leading-[1.6] text-white/85">
              Interior design and execution for homes and businesses, for over 35 years.
            </p>

            <ul className="mt-10 divide-y divide-white/20 border-t border-white/20 lg:mt-auto">
              <ContactRow
                label="Call us"
                value="+91 79806 40714"
                href="tel:+917980640714"
                onClick={() => trackPhoneClick("footer")}
              />
              <ContactRow
                label="Email us"
                value="info.avayaudyog@gmail.com"
                href="mailto:info.avayaudyog@gmail.com"
                onClick={() => trackEmailClick("footer")}
              />
              <ContactRow
                label="Get directions"
                value={`${STUDIO.city}, ${STUDIO.region}`}
                href={GOOGLE_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackDirectionsClick("footer")}
              />
              <ContactRow label="Open" value={STUDIO.hoursText} />
            </ul>
          </div>

          {/* ---------- Consultation form ---------- */}
          <div className="border border-line-strong bg-white p-6 max-lg:border-t-0 sm:p-10 lg:border-l-0 lg:p-12">
            <div>
              <h2 className="font-display text-[clamp(1.75rem,7.4vw,2.4rem)] font-normal leading-[1.15] tracking-[-0.02em] text-ink lg:text-[clamp(2rem,2.7vw,2.4rem)]">
                Let&apos;s build your space.
              </h2>
              <p className="mt-4 text-[1.05rem] leading-[1.6] text-ink-soft">
                Share a few details and we&apos;ll get back to you within 24 hours.
              </p>

              {submitted ? (
                <div role="status" className="mt-9 border border-ink p-8 sm:p-10">
                  <span className="flex h-14 w-14 items-center justify-center bg-sage-800 text-white">
                    <Check size={24} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <p className="mt-6 font-display text-[1.6rem] tracking-[-0.01em] text-ink">
                    Thank you!
                  </p>
                  <p className="mt-2 text-[1.05rem] leading-[1.6] text-ink-soft">
                    We&apos;ve received your enquiry and will contact you shortly.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  /* onFocusCapture / onInputCapture drive the cold-start
                     warm-up on first engagement — the pair covers keyboard
                     focus and browser autofill, and both funnel into the same
                     once-per-page-load guard in warmUpApi(). */
                  onFocusCapture={handleFirstIntent}
                  onInputCapture={handleFirstIntent}
                  noValidate
                  className="mt-8 space-y-6"
                >
                  {/* role="alert" so the failure is announced rather than
                      leaving a screen-reader user on a button that appears to
                      have done nothing. The copy states plainly that the
                      message did NOT send and never implies anyone has a copy
                      of it — nobody does. */}
                  {submitFailed && (
                    <div role="alert" className="flex items-start gap-3 border border-red-300 bg-red-50 p-4">
                      <AlertTriangle size={17} className="mt-0.5 shrink-0 text-red-600" />
                      <div className="text-[0.95rem] leading-6 text-red-800">
                        <p className="font-semibold">We couldn&apos;t send that just now.</p>
                        <p className="mt-0.5 text-red-700">
                          Your details are still filled in below — please try again, or reach us directly on{" "}
                          <a href="tel:+917980640714" onClick={() => trackPhoneClick("error_fallback")} className="font-semibold underline underline-offset-2">call</a>
                          {" "}or{" "}
                          <a href="https://wa.me/917980640714" target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick("error_fallback")} className="font-semibold underline underline-offset-2">WhatsApp</a>.
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="grid gap-6 sm:grid-cols-2 sm:gap-x-8">
                    <Field
                      name="name"
                      id="footer-name"
                      label="Your name"
                      autoComplete="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      error={errors.name}
                    />
                    <Field
                      type="tel"
                      name="phone"
                      id="footer-phone"
                      label="Phone number"
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      error={errors.phone}
                    />
                    <Field
                      type="email"
                      name="email"
                      id="footer-email"
                      label="Email address"
                      autoComplete="email"
                      optional
                      value={formData.email}
                      onChange={handleInputChange}
                      error={errors.email}
                    />
                    <Field
                      name="city"
                      id="footer-city"
                      label="City"
                      autoComplete="address-level2"
                      optional
                      value={formData.city}
                      onChange={handleInputChange}
                      error={errors.city}
                    />
                    <Field
                      name="address"
                      id="footer-address"
                      label="Address or locality"
                      autoComplete="street-address"
                      optional
                      value={formData.address}
                      onChange={handleInputChange}
                      error={errors.address}
                    />
                    <Field
                      as="select"
                      name="project_type"
                      id="footer-project"
                      label="Project type"
                      optional
                      value={formData.project_type}
                      onChange={handleInputChange}
                    >
                      <option value="">Choose one</option>
                      {PROJECT_TYPES.map(({ value, label }) => (
                        <option key={value} value={value}>{label}</option>
                      ))}
                    </Field>
                  </div>

                  <Field
                    as="textarea"
                    rows="3"
                    name="message"
                    id="footer-message"
                    label="What would you like us to build?"
                    required
                    value={formData.message}
                    onChange={handleInputChange}
                    error={errors.message}
                  />

                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary group h-14 w-full !rounded-none !py-0 !font-medium disabled:opacity-60 sm:w-auto sm:px-10"
                  >
                    {submitting ? "Sending…" : submitFailed ? "Try again" : "Send Enquiry"}
                    <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* ---------- Studio / Services / Connect ---------- */}
        <FooterNav />

        {/* ---------- Bottom bar ---------- */}
        {/* Extra room so the WhatsApp button never covers these links. */}
        <div className="border-t border-line-strong pb-28 pt-8 md:pb-24">
          <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
            <div className="flex items-center gap-3.5">
              {/* A small heritage mark — not a certification, just a nod to "35 years". */}
              <span
                className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-gold/45 text-center"
                aria-hidden="true"
              >
                <span className="leading-none">
                  <span className="block font-display text-[0.8rem] font-bold text-gold-deep">
                    35
                  </span>
                  <span className="block text-[0.3rem] font-bold uppercase tracking-[0.08em] text-ink-muted">
                    Years
                  </span>
                </span>
              </span>
              <p className="text-[0.8rem] text-ink-muted">
                © {new Date().getFullYear()} Avaya Udyog. Crafted with care in
                Kolkata.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:flex-nowrap sm:justify-start sm:gap-5">
              <Link href="/privacy-policy" className="text-[0.8rem] font-medium text-ink-muted transition-colors hover:text-sage-700">
                Privacy Policy
              </Link>
              <span className="h-1 w-1 rotate-45 bg-gold/60" aria-hidden="true" />
              <Link href="/terms" className="text-[0.8rem] font-medium text-ink-muted transition-colors hover:text-sage-700">
                Terms of Service
              </Link>
              <span className="h-1 w-1 rotate-45 bg-gold/60" aria-hidden="true" />
              <button type="button" onClick={() => openLoginModal()} className="text-[0.8rem] font-medium text-ink-muted transition-colors hover:text-sage-700">
                Staff Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* Scrolls to an in-page section without ever touching the URL — no more
   `/#services`-style hashes cluttering the address bar. */
// "Services" appeared twice here — once as a route and once as a dead
// homepage-section scroll. Section entries are now /#id so they work from
// every page rather than only the homepage.
const STUDIO_LINKS = [
  { label: "Free Quote", href: "/free-quote" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Process", href: "/#how-we-work" },
  { label: "Gallery", href: "/gallery" },
  { label: "Founder", href: "/#founder" },
  { label: "Insights", href: "/insights" },
  { label: "FAQ", href: "/#faq" },
];

// Two of these have a dedicated page and should go to it. The other two are
// homepage sections. Previously all four scrolled to #services, which meant
// four different labels did exactly the same thing and neither service page
// got a footer link at all.
// Design Consultation and Turnkey Execution have no page of their own, and
// should not get a thin one. They now anchor to their card on the services
// hub instead of scrolling to a section that exists only on the homepage.
const SERVICE_LINKS = [
  { label: "Residential Interiors", href: "/services/residential-interior-design" },
  { label: "Luxury Homes", href: "/services/luxury-home-interiors" },
  { label: "Commercial Interiors", href: "/services/commercial-interior-design" },
  { label: "Modular Kitchens", href: "/services/modular-kitchen" },
  { label: "Renovation", href: "/services/home-renovation" },
  { label: "Design Consultation", href: "/#design-consultation" },
  { label: "Turnkey Execution", href: "/#turnkey-execution" },
];

// Only channels that actually go somewhere.
//
// Instagram, Facebook and LinkedIn were listed here with href="#" — three
// links that looked like a social presence and did nothing when clicked. A
// dead link is worse than an absent one: it spends a visitor's intent and
// returns nothing, and search engines read it as a broken outbound link.
// Instagram is the studio's official profile. Its canonical URL is used
// rather than a share-link with tracking parameters, so this footer and the
// JSON-LD business profile always point to one stable destination.
const CONNECT_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/avayaudyog/" },
  { label: "WhatsApp", href: "https://wa.me/917980640714" },
  { label: "Call us", href: "tel:+917980640714" },
  { label: "Email us", href: "mailto:info.avayaudyog@gmail.com" },
];

const tile = "flex h-10 w-10 items-center justify-center rounded-[23%] bg-ink text-white";
const CONNECT_LOGOS = {
  Instagram: <InstagramLogo className="block h-10 w-10" />,
  WhatsApp: <WhatsAppLogo className="h-10 w-10" />,
  "Call us": <span className={tile}><Phone size={19} strokeWidth={1.6} aria-hidden="true" /></span>,
  "Email us": <span className={tile}><Mail size={19} strokeWidth={1.6} aria-hidden="true" /></span>,
};

function FooterColumn({ heading, children }) {
  return (
    <div>
      <p className="font-display text-[1.2rem] tracking-[-0.01em] text-ink">{heading}</p>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function FooterNav() {
  return (
    <div className="pb-12 pt-14 lg:pt-16">
      <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 sm:gap-x-10">
        <FooterColumn heading="Studio">
          <ul className="space-y-1.5">
            {STUDIO_LINKS.map((link) => (
              <li key={link.href}>
                <SectionLink
                  href={link.href}
                  className="inline-block py-1 text-[1rem] text-ink-soft transition-colors duration-300 hover:text-ink"
                >
                  {link.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn heading="Services">
          <ul className="space-y-1.5">
            {SERVICE_LINKS.map((link) => (
              <li key={link.href}>
                <SectionLink
                  href={link.href}
                  className="inline-block py-1 text-[1rem] text-ink-soft transition-colors duration-300 hover:text-ink"
                >
                  {link.label}
                </SectionLink>
              </li>
            ))}
          </ul>
        </FooterColumn>

        <FooterColumn heading="Connect">
          <ul className="space-y-3.5">
            {CONNECT_LINKS.map((link) => {
              // Only http(s) destinations open in a new tab. tel: and mailto:
              // hand off to the device, so a new tab would leave a blank one
              // behind — and both are still real links, not buttons.
              const isHttp = link.href.startsWith("http");
              const onClick =
                link.label === "WhatsApp"
                  ? () => trackWhatsAppClick("footer")
                  : link.label === "Instagram"
                    ? () => trackInstagramClick("footer")
                  : link.href.startsWith("tel:")
                    ? () => trackPhoneClick("footer_connect")
                    : link.href.startsWith("mailto:")
                      ? () => trackEmailClick("footer_connect")
                      : undefined;

              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={isHttp ? "_blank" : undefined}
                    rel={isHttp ? "noopener noreferrer" : undefined}
                    onClick={onClick}
                    className="group flex w-fit items-center gap-3.5 text-[1rem] text-ink-soft transition-colors duration-300 hover:text-ink"
                  >
                    <span className="flex shrink-0 transition-transform duration-500 ease-smooth group-hover:scale-110">
                      {CONNECT_LOGOS[link.label]}
                    </span>
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </FooterColumn>
      </div>
    </div>
  );
}

/* One line of contact details; a link when there is somewhere to go. */
function ContactRow({ label, value, href, ...props }) {
  const content = (
    <>
      <span className="min-w-0">
        <span className="block text-[0.92rem] text-white/75">{label}</span>
        <span className="mt-0.5 block break-words text-[1.12rem] leading-snug text-white">{value}</span>
      </span>
      {href && (
        <ArrowRight
          size={18}
          strokeWidth={1.4}
          aria-hidden="true"
          className="shrink-0 text-white transition-transform duration-500 ease-smooth group-hover:translate-x-1.5"
        />
      )}
    </>
  );
  const className = "group flex items-center justify-between gap-4 py-4";
  return (
    <li>
      {href ? (
        <a href={href} className={className} {...props}>
          {content}
        </a>
      ) : (
        <div className={className}>{content}</div>
      )}
    </li>
  );
}

function Field({ as: Control = "input", id, label, optional = false, error, children, ...props }) {
  const isSelect = Control === "select";
  return (
    <div>
      <label htmlFor={id} className="block text-[0.95rem] text-ink-soft">
        {label}
        {optional && <span className="text-ink-muted"> (optional)</span>}
      </label>
      <div className="relative">
        <Control
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`line-field ${error ? "is-wrong" : ""}`}
          {...props}
        >
          {children}
        </Control>
        {isSelect && (
          <ChevronDown
            size={18}
            strokeWidth={1.4}
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-ink"
          />
        )}
      </div>
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[0.92rem] text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
