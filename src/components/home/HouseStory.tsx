import { BtnLink } from "@/components/ui/Btn";
import { Photo } from "@/components/ui/Photo";
import { img } from "@/content/images";

/** The house story: one arched portrait, one honest paragraph. */
export function HouseStory() {
  return (
    <section aria-labelledby="story-title" className="bg-ivory py-24 lg:py-36">
      <div className="page-wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-24">
        <div data-mask className="relative mx-auto aspect-[3/4.4] w-full max-w-md overflow-hidden rounded-t-[999px] bg-cream lg:col-span-5 lg:max-w-none">
          <Photo id={img.suitPlum.id} alt={img.suitPlum.alt} sizes="(min-width: 64rem) 38vw, 90vw" focus="50% 22%" />
        </div>
        <div className="lg:col-span-7">
          <p data-reveal className="eyebrow text-bronze">
            The house of VÉRÉ
          </p>
          <h2 id="story-title" data-split className="display mt-5 text-[clamp(2.5rem,1rem+5vw,6rem)] leading-[0.98]">
            Made slowly, <em>worn for years</em>.
          </h2>
          <p data-reveal className="mt-8 max-w-[52ch] text-[1.0625rem] text-ink/80">
            VÉRÉ is a studio for eastern formals and bridal couture. We cut in small runs, choose fabrics for how they hold embroidery, and finish every seam as if it will be looked at closely.
          </p>
          <p data-reveal className="mt-4 max-w-[52ch] text-[1.0625rem] text-ink/80">
            VÉRÉ is a concept brand created by BURHAN to show how a Pakistani fashion house can feel online: rich, unhurried and easy to shop.
          </p>
          <div data-reveal className="mt-10">
            <BtnLink href="/about" variant="outline">
              Our story
            </BtnLink>
          </div>
        </div>
      </div>
    </section>
  );
}
