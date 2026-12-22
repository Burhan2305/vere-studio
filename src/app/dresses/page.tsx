import type { Metadata } from "next";
import { Collection } from "@/components/shop/Collection";
import { PageIntro } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Dresses",
  description: "Long lines, soft drape: VÉRÉ dresses.",
};

export default function Page() {
  return (
    <>
      <PageIntro eyebrow="Dresses" title="Dresses.">
        Long lines, soft drape and silhouettes made to move, from easy day dresses to evening columns.
      </PageIntro>
      <Collection category="dresses" />
    </>
  );
}