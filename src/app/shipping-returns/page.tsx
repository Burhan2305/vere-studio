import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/ui/Section";
import { site } from "@/content/site";
import { pkr } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Shipping and returns",
  description: "The concept shipping, exchange and return policy for VÉRÉ Studio.",
};

const blocks = [
  {
    h: "Shipping",
    items: [
      `Complimentary shipping on orders over ${pkr(site.freeShippingFrom)}. Below that, a flat fee of ${pkr(site.shippingFee)} applies.`,
      "Delivery within Karachi, Lahore and Islamabad takes 2 to 4 working days. Other cities take 4 to 7 working days.",
      "Orders are packed in recyclable, tissue-lined boxes and sent by tracked courier.",
    ],
  },
  {
    h: "Payment",
    items: [
      "A live store would offer cash on delivery, bank transfer and card payment through a local payment provider.",
      "In this demo, no payment is taken and no order is placed.",
    ],
  },
  {
    h: "Exchanges",
    items: [
      "Size exchanges are accepted within seven days of delivery for pieces that are unworn, unwashed and have their tags attached.",
      "The first exchange is complimentary. Later exchanges are charged at the standard shipping fee.",
    ],
  },
  {
    h: "Returns",
    items: [
      "Returns are accepted within seven days for store credit, provided the piece is unworn with tags attached.",
      "Final-sale items, fabrics cut to order and accessories that have been used are not returnable.",
      "Pieces that arrive damaged or incorrect will be replaced at no cost: contact the studio with a photograph within 48 hours.",
    ],
  },
];

export default function ShippingReturnsPage() {
  return (
    <>
      <PageIntro eyebrow="Policies" title="Shipping & returns.">
        <p>
          VÉRÉ is a concept store, so the policy below shows how a live store would operate. It is not a binding offer, and no orders are
          fulfilled.
        </p>
      </PageIntro>
      <div className="page-wrap grid gap-14 pb-24 lg:pb-36">
        {blocks.map((b) => (
          <section key={b.h} data-reveal className="grid gap-6 border-t border-charcoal pt-8 lg:grid-cols-12 lg:gap-16">
            <h2 className="display text-[2rem] lg:col-span-4">{b.h}</h2>
            <ul className="grid gap-4 text-[1.0625rem] text-ink/80 lg:col-span-8">
              {b.items.map((t) => (
                <li key={t} className="max-w-[62ch]">
                  {t}
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p data-reveal className="text-ink/80">
          Questions? See the{" "}
          <Link href="/faq" className="link-draw link-line">
            FAQ
          </Link>{" "}
          or{" "}
          <Link href="/contact" className="link-draw link-line">
            contact the studio
          </Link>
          .
        </p>
      </div>
    </>
  );
}
