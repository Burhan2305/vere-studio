import type { Metadata } from "next";
import { BtnLink } from "@/components/ui/Btn";
import { Photo } from "@/components/ui/Photo";
import { PageIntro } from "@/components/ui/Section";
import { img } from "@/content/images";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind VÉRÉ Studio, a concept luxury fashion house built by BURHAN.",
};

const values = [
  ["Fewer, better", "We release small collections and keep pieces in the line for seasons, not weeks."],
  ["Fabric first", "Every design begins with a cloth we love to touch, and the cut follows."],
  ["Finished by hand", "Seams, hems and embroidery are checked closely, because they are what you notice over time."],
];

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="About VÉRÉ" title="A quieter way to dress.">
        <p>VÉRÉ is a studio for considered women&apos;s fashion: dresses, eastern wear and tailoring made to be worn for years.</p>
      </PageIntro>

      <section className="page-wrap grid gap-12 pb-24 lg:grid-cols-12 lg:gap-20 lg:pb-32">
        <div data-mask className="relative aspect-[4/5] overflow-hidden lg:col-span-5">
          <Photo id={img.lookbookA.id} alt={img.lookbookA.alt} sizes="(min-width: 64rem) 40vw, 100vw" focus="50% 30%" />
        </div>
        <div className="flex flex-col justify-center lg:col-span-7">
          <h2 data-split className="display text-[clamp(2rem,1.2rem+3.2vw,4rem)]">
            Luxury is how it feels, not how loud it looks.
          </h2>
          <p data-reveal className="mt-8 max-w-[56ch] text-[1.0625rem] text-ink/80">
            We design in small runs, choose fabrics for how they age, and cut silhouettes that move easily from morning to evening. The
            result is a wardrobe that feels personal, not seasonal.
          </p>
          <p data-reveal className="mt-4 max-w-[56ch] text-[1.0625rem] text-ink/80">
            VÉRÉ is a concept brand. It was created by BURHAN, a digital studio, to show how a luxury fashion house can come alive online:
            editorial photography, unhurried motion and a shop that is genuinely easy to use.
          </p>
        </div>
      </section>

      <section className="bg-cream py-20 lg:py-28">
        <div className="page-wrap grid gap-10 md:grid-cols-3">
          {values.map(([t, d], i) => (
            <div key={t} data-reveal className="border-t border-charcoal pt-6">
              <p className="eyebrow text-bronze">0{i + 1}</p>
              <h3 className="display mt-3 text-[1.9rem]">{t}</h3>
              <p className="mt-3 max-w-[34ch] text-ink/75">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="page-wrap py-24 text-center lg:py-32">
        <h2 data-split className="display mx-auto max-w-[18ch] text-[clamp(2rem,1.2rem+3.4vw,4.25rem)]">
          Come and see what we have made.
        </h2>
        <div data-reveal className="mt-10 flex flex-wrap justify-center gap-3">
          <BtnLink href="/shop">Shop the collection</BtnLink>
          <BtnLink href="/contact" variant="outline">
            Contact the studio
          </BtnLink>
        </div>
      </section>
    </>
  );
}
