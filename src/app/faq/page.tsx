import type { Metadata } from "next";
import { BtnLink } from "@/components/ui/Btn";
import { PageIntro } from "@/components/ui/Section";
import { faqs } from "@/content/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers about sizing, delivery, payment and how this demo store works.",
};

export default function FaqPage() {
  return (
    <>
      <PageIntro eyebrow="Help" title="Questions, answered." />
      <div className="page-wrap pb-24 lg:pb-36">
        <div className="max-w-4xl divide-y divide-sand border-y border-sand">
          {faqs.map((f) => (
            <details key={f.q} className="group py-2" data-reveal>
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-3">
                <span className="display text-[clamp(1.25rem,1rem+0.9vw,1.75rem)]">{f.q}</span>
                <span aria-hidden="true" className="text-2xl transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="max-w-[62ch] pb-5 text-[1.0625rem] text-ink/80">{f.a}</p>
            </details>
          ))}
        </div>
        <div data-reveal className="mt-14 flex flex-wrap items-center gap-6">
          <p className="display text-[1.5rem]">Still unsure?</p>
          <BtnLink href="/contact" variant="outline">
            Contact the studio
          </BtnLink>
        </div>
      </div>
    </>
  );
}
