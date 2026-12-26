import { Check } from "lucide-react";
import PageCTAButton from "./PageCTAButton";

/** What to have ready before the first call. Used by the home and commercial pages. */
export default function BriefChecklist({ items, triggerSource, projectType }) {
  return (
    <section className="section !pb-0 !pt-20" id="brief">
      <div className="shell relative">
        <div className="grid gap-10 rounded-[1.75rem] border border-line bg-white p-7 shadow-hair sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-14">
          <div>
            <h2 className="display text-[2.1rem] text-ink sm:text-[2.4rem]">
              Five things that make the{" "}
              <span className="accent text-sage-600">first call useful.</span>
            </h2>
            <p className="mt-5 text-[1rem] leading-[1.85] text-ink-soft">
              Send whatever you have. If some of it is still undecided, tell us
              that too and we will start from there.
            </p>
            <div className="mt-8">
              <PageCTAButton triggerSource={triggerSource} projectType={projectType}>
                Send Your Brief
              </PageCTAButton>
            </div>
          </div>
          <ul className="divide-y divide-line">
            {items.map((item) => (
              <li key={item} className="flex gap-3.5 py-4 text-[0.98rem] leading-[1.7] text-ink">
                <Check size={17} strokeWidth={2.2} className="mt-1 shrink-0 text-sage-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
