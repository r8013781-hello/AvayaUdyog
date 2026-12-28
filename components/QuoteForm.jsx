"use client";

import { WhatsAppGlyph } from "./BrandLogos";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Building2, Check, CookingPot, Hammer, Home, X } from "lucide-react";
import { createEnquirySubmitter } from "../lib/enquirySubmission";
import useSavedDesigns from "../hooks/useSavedDesigns";
import { api, warmUpApi } from "../lib/api";
import { QUOTE_SPACES, QUOTE_STARTS, quoteMessage } from "../lib/quoteOptions";
import { trackConsultationError, trackConsultationSubmit, trackEvent, trackWhatsAppClick } from "../lib/tracking";

const ICONS = { home: Home, kitchen: CookingPot, renovation: Hammer, business: Building2 };
const STEPS = 4;
const CONTACT_BY = ["Phone call", "WhatsApp"];

/** Module scope, so the duplicate guards survive a remount. */
const submitter = createEnquirySubmitter({ submit: (formData) => api.submitEnquiry(formData) });

const choiceClass = (selected) =>
  `rounded-2xl border px-4 py-3.5 text-left text-[0.95rem] font-semibold transition-colors duration-200 ${
    selected
      ? "border-sage-700 bg-sage-50 text-sage-900"
      : "border-line-strong bg-white text-ink hover:border-sage-500 hover:bg-sage-50"
  }`;

/** Four short steps. Nothing is typed until the last one. */
export default function QuoteForm({ location = "free_quote", title, bare = false, glass = false }) {
  const [step, setStep] = useState(1);
  const [space, setSpace] = useState(null);
  const [size, setSize] = useState("");
  const [start, setStart] = useState("");
  const [contactBy, setContactBy] = useState(CONTACT_BY[0]);
  const [form, setForm] = useState({ name: "", phone: "", city: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const { saved, toggle } = useSavedDesigns();
  // On a page, in the side panel (which is already a surface), or over a photo.
  const surface = bare ? "" : `rounded-card p-6 sm:p-8 ${glass ? "quote-glass" : "border border-line bg-white shadow-lift"}`;
  const headingRef = useRef(null);
  const movedRef = useRef(false);

  // Keep keyboard and screen-reader users with the question, but never pull
  // the page here on first load.
  useEffect(() => {
    if (movedRef.current) headingRef.current?.focus({ preventScroll: true });
  }, [step, status]);

  const goTo = (next) => {
    movedRef.current = true;
    setStep(next);
  };

  // Wakes the server while they answer, so sending is quick.
  const handleFirstIntent = () => warmUpApi();

  const chooseSpace = (choice) => {
    handleFirstIntent();
    if (choice.id !== space?.id) setSize("");
    setSpace(choice);
    trackEvent("quote_start", { form_location: location, space: choice.id });
    goTo(2);
  };

  const change = ({ target: { name, value } }) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const message = space ? quoteMessage({ space, size, start, contactBy, likes: saved.map((d) => d.title) }) : "";

  const submit = async (event) => {
    event.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name";
    if (form.phone.replace(/\D/g, "").length < 10) next.phone = "Please enter a 10-digit phone number";
    if (Object.keys(next).length) {
      setErrors(next);
      return;
    }
    setStatus("sending");
    const outcome = await submitter.send({ ...form, email: "", address: "", project_type: space.project, message });
    if (outcome.status === "failed") {
      setStatus("failed");
      trackConsultationError(location, "submit_failed");
      return;
    }
    movedRef.current = true;
    setStatus("sent");
    if (outcome.status === "sent") trackConsultationSubmit(location, { project_type: space.project });
  };

  const heading = "font-display text-[1.35rem] font-semibold leading-snug text-ink outline-none sm:text-[1.5rem]";
  const whatsapp = `https://wa.me/917980640714?text=${encodeURIComponent(
    space ? `Hello, I would like a free quote. ${message.replace("Free quote request. ", "")}` : "Hello, I would like a free quote.",
  )}`;

  if (status === "sent") {
    return (
      <div className={`text-center ${surface || "py-8"}`}>
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sage-800 text-white">
          <Check size={24} aria-hidden="true" />
        </span>
        <h3 ref={headingRef} tabIndex={-1} className={`mt-5 ${heading}`}>
          Thank you. We have your details.
        </h3>
        <p className="mx-auto mt-3 max-w-sm text-[0.98rem] leading-[1.75] text-ink-soft">
          Our team will contact you to talk about your space and prepare your quote. If you have a floor plan
          or photos, you can send them to us on WhatsApp now.
        </p>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("quote_sent")}
          className="btn-primary mt-7"
        >
          <WhatsAppGlyph size={16} /> Send on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div className={surface}>
      <div className="flex min-h-[2rem] items-center justify-between gap-4">
        {title && <p className="font-display text-[1.3rem] font-semibold text-sage-800">{title}</p>}
        <p className="text-[0.85rem] font-semibold text-ink-muted">
          Step {step} of {STEPS}
        </p>
        {step > 1 && (
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            className="inline-flex items-center gap-1.5 py-1 text-[0.9rem] font-semibold text-sage-700 hover:text-sage-900"
          >
            <ArrowLeft size={15} aria-hidden="true" /> Back
          </button>
        )}
      </div>
      <div className="mt-3 flex gap-1.5" aria-hidden="true">
        {Array.from({ length: STEPS }, (_, i) => (
          <span key={i} className={`h-1 flex-1 rounded-full ${i < step ? "bg-sage-700" : "bg-line"}`} />
        ))}
      </div>

      {saved.length > 0 && (
        <div className="mt-5 rounded-2xl bg-gold-soft/70 px-4 py-3">
          <p className="text-[0.88rem] font-semibold text-ink">Saved from the gallery, sent with your request</p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {saved.map((design) => (
              <li key={design.id}>
                <button
                  type="button"
                  onClick={() => toggle(design.id)}
                  aria-label={`Remove ${design.title}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[0.84rem] font-medium text-ink-soft hover:text-ink"
                >
                  {design.title} <X size={13} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-6 sm:min-h-[21rem]">
        {step === 1 && (
          <>
            <h3 ref={headingRef} tabIndex={-1} className={heading}>What can we build for you?</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {QUOTE_SPACES.map((choice) => {
                const Icon = ICONS[choice.id];
                return (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => chooseSpace(choice)}
                    className={`${choiceClass(space?.id === choice.id)} flex items-center gap-4 sm:flex-col sm:items-start sm:gap-3 sm:py-5`}
                  >
                    <Icon size={22} strokeWidth={1.6} className="shrink-0 text-sage-700" aria-hidden="true" />
                    <span>
                      <span className="block font-display text-[1.05rem]">{choice.label}</span>
                      <span className="mt-0.5 block text-[0.85rem] font-normal text-ink-muted [text-wrap:balance]">{choice.hint}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <h3 ref={headingRef} tabIndex={-1} className={heading}>
              {space.id === "kitchen" ? "What shape is the kitchen?" : space.id === "business" ? "What kind of business space?" : "How big is it?"}
            </h3>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {space.sizes.map((option) => (
                <button key={option} type="button" onClick={() => { setSize(option); goTo(3); }} className={choiceClass(size === option)}>
                  {option}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <h3 ref={headingRef} tabIndex={-1} className={heading}>When would you like to start?</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {QUOTE_STARTS.map((option) => (
                <button key={option} type="button" onClick={() => { setStart(option); goTo(4); }} className={choiceClass(start === option)}>
                  {option}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 4 && (
          <form onSubmit={submit} onFocusCapture={handleFirstIntent} onInputCapture={handleFirstIntent} noValidate>
            <input type="hidden" name="project_type" value={space.project} />
            <h3 ref={headingRef} tabIndex={-1} className={heading}>Where should we send your quote?</h3>
            <div className="mt-5 space-y-3">
              {[
                { name: "name", label: "Your name", autoComplete: "name" },
                { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
                { name: "city", label: "City (optional)", autoComplete: "address-level2" },
              ].map(({ name, label, ...props }) => (
                <div key={name}>
                  <label htmlFor={`${location}-${name}`} className="sr-only">{label}</label>
                  <input
                    id={`${location}-${name}`}
                    name={name}
                    placeholder={label}
                    value={form[name]}
                    onChange={change}
                    aria-invalid={Boolean(errors[name])}
                    aria-describedby={errors[name] ? `${location}-${name}-error` : undefined}
                    className={`field !pl-4 ${errors[name] ? "!border-red-300" : ""}`}
                    {...props}
                  />
                  {errors[name] && (
                    <p id={`${location}-${name}-error`} className="mt-1 pl-1 text-[0.84rem] font-medium text-red-600">{errors[name]}</p>
                  )}
                </div>
              ))}
              <div className="flex flex-wrap items-center gap-2 pt-1" role="group" aria-label="How should we contact you?">
                <span className="w-full text-[0.9rem] text-ink-soft sm:mr-1 sm:w-auto">Contact me by</span>
                {CONTACT_BY.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={contactBy === option}
                    onClick={() => setContactBy(option)}
                    className={`rounded-full border px-4 py-2 text-[0.85rem] font-semibold transition-colors ${
                      contactBy === option ? "border-sage-800 bg-sage-800 text-white" : "border-line-strong text-ink-soft hover:border-sage-500"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            {status === "failed" && (
              <p role="alert" className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-[0.88rem] leading-6 text-red-800">
                That didn&apos;t go through. Please try again, or call us on{" "}
                <a href="tel:+917980640714" className="font-semibold underline">+91 79806 40714</a>.
              </p>
            )}
            <button type="submit" disabled={status === "sending"} className="btn-primary group mt-5 w-full disabled:opacity-60">
              {status === "sending" ? "Sending…" : status === "failed" ? "Try again" : "Get my free quote"}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>
        )}
      </div>

      <p className="mt-5 border-t border-line pt-4 text-[0.88rem] text-ink-muted">
        Prefer to chat?{" "}
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick("quote_form")}
          className="font-semibold text-sage-700 underline underline-offset-4 hover:text-sage-900"
        >
          Message us on WhatsApp
        </a>
      </p>
    </div>
  );
}
