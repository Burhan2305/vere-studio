import type { Metadata } from "next";
import { Collection } from "@/components/shop/Collection";
import { PageIntro } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Shop all",
  description: "Browse every VÉRÉ piece: dresses, eastern wear, western wear and accessories.",
};

export default function Page() {
  return (
    <>
      <PageIntro eyebrow="The collection" title="Shop all.">
        Every piece in the studio, in one place. Filter by category or size, or search by name and fabric.
      </PageIntro>
      <Collection />
    </>
  );
}