import type { Metadata } from "next";
import { Collection } from "@/components/shop/Collection";
import { PageIntro } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "New arrivals",
  description: "The newest pieces from VÉRÉ Studio.",
};

export default function Page() {
  return (
    <>
      <PageIntro eyebrow="Just arrived" title="New arrivals.">
        The latest from the studio: fresh fabrics, new silhouettes and the pieces we are wearing now.
      </PageIntro>
      <Collection onlyNew />
    </>
  );
}