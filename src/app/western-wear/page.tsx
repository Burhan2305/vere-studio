import type { Metadata } from "next";
import { Collection } from "@/components/shop/Collection";
import { PageIntro } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Western wear",
  description: "Tailored blazers, shirts and coats from VÉRÉ.",
};

export default function Page() {
  return (
    <>
      <PageIntro eyebrow="Western wear" title="Western wear.">
        Tailored blazers, crisp shirts and easy coats: separates cut to work hard and look effortless.
      </PageIntro>
      <Collection category="western" />
    </>
  );
}