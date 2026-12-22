import type { Metadata } from "next";
import { Collection } from "@/components/shop/Collection";
import { PageIntro } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Co-ord sets",
  description: "Matching sets from VÉRÉ, cut to be worn together or apart.",
};

export default function Page() {
  return (
    <>
      <PageIntro eyebrow="Co-ord sets" title="Co-ord sets.">
        Matching pieces, cut to be worn together or apart: the easiest way to look finished.
      </PageIntro>
      <Collection category="coords" />
    </>
  );
}
