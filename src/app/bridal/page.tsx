import type { Metadata } from "next";
import { Collection } from "@/components/shop/Collection";
import { PageIntro } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Bridal",
  description: "Bridal couture from VÉRÉ: hand-worked and made to measure.",
};

export default function Page() {
  return (
    <>
      <PageIntro eyebrow="Bridal" title="Bridal couture.">
        Lehengas and bridal sets in velvet, organza and raw silk: hand-worked and made to measure for the biggest day.
      </PageIntro>
      <Collection category="bridal" />
    </>
  );
}