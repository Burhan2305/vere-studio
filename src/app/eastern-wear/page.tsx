import type { Metadata } from "next";
import { Collection } from "@/components/shop/Collection";
import { PageIntro } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Eastern wear",
  description: "Kurtas, shirts and festive pieces with hand-finished detail.",
};

export default function Page() {
  return (
    <>
      <PageIntro eyebrow="Eastern wear" title="Eastern wear.">
        Kurtas, shirts and festive pieces in fine lawn, raw silk and chanderi, finished with delicate detail.
      </PageIntro>
      <Collection category="eastern" />
    </>
  );
}