import type { Metadata } from "next";
import { CartView } from "@/components/cart/CartView";
import { PageIntro } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Your bag" };

export default function CartPage() {
  return (
    <>
      <PageIntro eyebrow="Shopping bag" title="Your bag." />
      <CartView />
    </>
  );
}
