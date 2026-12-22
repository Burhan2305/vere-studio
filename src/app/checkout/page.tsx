import type { Metadata } from "next";
import { CheckoutForm } from "@/components/cart/CheckoutForm";
import { PageIntro } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Checkout" };

export default function CheckoutPage() {
  return (
    <>
      <PageIntro eyebrow="Demo checkout" title="Checkout." />
      <CheckoutForm />
    </>
  );
}
