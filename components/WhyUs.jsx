import RoomReveal from "./RoomReveal";

/* Only what the owner has confirmed. */
const STATS = [
  { value: "35+", label: "Years of experience" },
  { value: "700+", label: "Spaces delivered" },
  { value: "100%", label: "Client satisfaction" },
];

/** The promise to the client, shown: a plan that becomes a finished room. */
export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-16 lg:py-24">
      <div className="shell">
        <h2 className="font-display text-[clamp(1.85rem,8.2vw,2.6rem)] font-normal leading-[1.15] tracking-[-0.03em] text-ink sm:text-[clamp(2.4rem,5vw,3.4rem)] lg:text-[clamp(2.9rem,3.9vw,3.6rem)]">
          Hand us the keys.
          <span className="block">We&apos;ll hand back a finished space.</span>
        </h2>
        <p className="mt-5 max-w-3xl text-[1.08rem] leading-[1.7] text-ink-soft sm:text-[1.2rem]">
          Design, site work and furniture, all handled by one team.
        </p>
        <div className="mt-9 lg:mt-12">
          <RoomReveal>
            <dl className="clear-blur grid grid-cols-3 gap-3 px-4 py-4 sm:gap-6 sm:px-8 sm:py-6">
              {STATS.map(({ value, label }) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-[0.82rem] leading-snug sm:text-[1rem]">{label}</dt>
                  <dd className="font-display text-[clamp(1.45rem,7vw,2.2rem)] font-normal lining-nums leading-none tracking-[-0.03em] sm:text-[clamp(2.4rem,4.6vw,3.8rem)]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </RoomReveal>
          <p className="mt-4 text-[0.92rem] text-ink-muted">Drag across to see the room take shape. 3D view by our studio.</p>
        </div>
      </div>
    </section>
  );
}
