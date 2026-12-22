"use client";

import Link from "next/link";
import { useState } from "react";
import { FREE_SHIPPING_FROM, SHIPPING_FEE, useCart } from "@/components/cart/CartProvider";
import { Btn, BtnLink } from "@/components/ui/Btn";
import { getProduct } from "@/content/products";
import { site } from "@/content/site";
import { pkr } from "@/lib/utils";

type Details = Record<"name" | "phone" | "email" | "address" | "city" | "province" | "notes", string>;
const empty: Details = { name: "", phone: "", email: "", address: "", city: "", province: "Sindh", notes: "" };
const provinces = ["Sindh", "Punjab", "Khyber Pakhtunkhwa", "Balochistan", "Islamabad Capital Territory", "Azad Kashmir", "Gilgit-Baltistan"];

export function CheckoutForm() {
  const { lines, subtotal } = useCart();
  const [d, setD] = useState<Details>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Details, string>>>({});
  const [review, setReview] = useState(false);
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  const set = (k: keyof Details) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setD((cur) => ({ ...cur, [k]: e.target.value }));

  function validate() {
    const e: Partial<Record<keyof Details, string>> = {};
    if (d.name.trim().length < 2) e.name = "Please enter your full name.";
    if (!/^(\+92|0092|0)?3\d{2}[-\s]?\d{7}$/.test(d.phone.trim())) e.phone = "Enter a Pakistani mobile number, e.g. 0300 1234567.";
    if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) e.email = "Enter a valid email address.";
    if (d.address.trim().length < 8) e.address = "Please enter your full delivery address.";
    if (d.city.trim().length < 2) e.city = "Please enter your city.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>("[aria-invalid=true]")?.focus());
      return;
    }
    setReview(true);
    window.scrollTo({ top: 0 });
  }

  if (lines.length === 0) {
    return (
      <div className="page-wrap pb-32 text-center">
        <p className="display text-[clamp(2rem,1.2rem+3vw,3.5rem)]">Nothing to check out yet.</p>
        <p className="mx-auto mt-4 max-w-[40ch] text-taupe">Add a piece to your bag first.</p>
        <BtnLink href="/shop" className="mt-8">
          Explore the shop
        </BtnLink>
      </div>
    );
  }

  const summaryText = [
    `VÉRÉ Studio: order request (demo)`,
    ``,
    ...lines.map((l) => {
      const p = getProduct(l.slug)!;
      return `${l.qty} x ${p.name} (${p.colour}, size ${l.size}): ${pkr(p.price * l.qty)}`;
    }),
    ``,
    `Subtotal: ${pkr(subtotal)}`,
    `Shipping: ${shipping === 0 ? "Complimentary" : pkr(shipping)}`,
    `Total: ${pkr(total)} (cash on delivery)`,
    ``,
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    `Email: ${d.email}`,
    `Address: ${d.address}, ${d.city}, ${d.province}`,
    d.notes ? `Notes: ${d.notes}` : "",
  ]
    .filter((x, i, a) => !(x === "" && a[i - 1] === ""))
    .join("\n");

  const Summary = (
    <aside aria-label="Order summary" className="bg-cream p-6 sm:p-8 lg:col-span-5">
      <div className="lg:sticky lg:top-36">
        <h2 className="display text-[1.75rem]">Your order</h2>
        <ul className="mt-6 divide-y divide-sand">
          {lines.map((l) => {
            const p = getProduct(l.slug)!;
            return (
              <li key={`${l.slug}-${l.size}`} className="flex justify-between gap-4 py-3 text-[0.9375rem]">
                <span>
                  {p.name}
                  <span className="block text-[0.8125rem] text-taupe">
                    Size {l.size} · Qty {l.qty}
                  </span>
                </span>
                <span className="tabular-nums">{pkr(p.price * l.qty)}</span>
              </li>
            );
          })}
        </ul>
        <dl className="mt-4 grid grid-cols-2 gap-y-2 border-t border-sand pt-4 text-[0.9375rem]">
          <dt>Subtotal</dt>
          <dd className="text-right tabular-nums">{pkr(subtotal)}</dd>
          <dt>Shipping</dt>
          <dd className="text-right tabular-nums">{shipping === 0 ? "Complimentary" : pkr(shipping)}</dd>
          <dt className="pt-2 text-[1.0625rem]">Total</dt>
          <dd className="display pt-2 text-right text-[1.5rem] tabular-nums">{pkr(total)}</dd>
        </dl>
      </div>
    </aside>
  );

  if (review) {
    return (
      <div className="page-wrap grid gap-12 pb-24 lg:grid-cols-12 lg:gap-16 lg:pb-36">
        <div className="lg:col-span-7">
          <div role="status" className="border border-charcoal p-6 sm:p-8">
            <p className="eyebrow text-bronze">Demo checkout · nothing has been placed</p>
            <h2 className="display mt-3 text-[clamp(1.75rem,1.2rem+2vw,2.75rem)]">Order summary ready.</h2>
            <p className="mt-4 max-w-[56ch] text-ink/80">
              VÉRÉ is a concept store, so this order has <strong>not</strong> been placed and no payment has been taken. In a live store,
              this is where the order would be confirmed. To see how an assisted order could work, you can send this summary to the studio.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(summaryText)}`}
                target="_blank"
                rel="noreferrer"
                className="group relative inline-flex min-h-12 items-center justify-center bg-charcoal px-8 text-[0.75rem] font-medium tracking-[0.2em] text-ivory uppercase"
              >
                Send via WhatsApp
              </a>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("VÉRÉ order request (demo)")}&body=${encodeURIComponent(summaryText)}`}
                className="inline-flex min-h-12 items-center justify-center border border-charcoal px-8 text-[0.75rem] font-medium tracking-[0.2em] uppercase"
              >
                Send by email
              </a>
            </div>
            <p className="mt-4 text-[0.8125rem] text-taupe">
              The WhatsApp number and email are placeholders for the demo: replace them with the brand&apos;s real contacts.
            </p>
          </div>

          <h3 className="display mt-10 text-[1.5rem]">Delivering to</h3>
          <p className="mt-3 whitespace-pre-line text-ink/80">
            {d.name}
            {"\n"}
            {d.address}, {d.city}, {d.province}
            {"\n"}
            {d.phone} · {d.email}
          </p>
          <p className="mt-4 text-ink/80">Payment method: cash on delivery (demo only).</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Btn variant="outline" onClick={() => setReview(false)}>
              Edit details
            </Btn>
            <Link href="/shop" className="link-draw eyebrow inline-flex min-h-12 items-center">
              Continue browsing
            </Link>
          </div>
        </div>
        {Summary}
      </div>
    );
  }

  const field = (k: keyof Details, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`f-${k}`} className="eyebrow text-taupe">
        {label}
      </label>
      <input
        id={`f-${k}`}
        name={k}
        value={d[k]}
        onChange={set(k)}
        aria-invalid={errors[k] ? true : undefined}
        aria-describedby={errors[k] ? `e-${k}` : undefined}
        className="field mt-1"
        {...props}
      />
      {errors[k] && (
        <p id={`e-${k}`} className="mt-1 text-[0.8125rem] text-[#9b2c2c]">
          {errors[k]}
        </p>
      )}
    </div>
  );

  return (
    <div className="page-wrap grid gap-12 pb-24 lg:grid-cols-12 lg:gap-16 lg:pb-36">
      <form onSubmit={onSubmit} noValidate className="lg:col-span-7">
        <p className="border-l-2 border-bronze bg-cream px-5 py-4 text-[0.9375rem] text-ink/80">
          This is a demo checkout. It collects delivery details and shows an order summary, but it does not take payment or place an order.
        </p>

        <fieldset className="mt-10">
          <legend className="display text-[1.5rem]">Contact</legend>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            {field("name", "Full name", { autoComplete: "name" })}
            {field("phone", "Mobile number", { autoComplete: "tel", inputMode: "tel", placeholder: "0300 1234567" })}
            <div className="sm:col-span-2">{field("email", "Email", { type: "email", autoComplete: "email" })}</div>
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <legend className="display text-[1.5rem]">Delivery</legend>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            <div className="sm:col-span-2">{field("address", "Address", { autoComplete: "street-address" })}</div>
            {field("city", "City", { autoComplete: "address-level2" })}
            <div>
              <label htmlFor="f-province" className="eyebrow text-taupe">
                Province
              </label>
              <select id="f-province" value={d.province} onChange={set("province")} className="field mt-1" autoComplete="address-level1">
                {provinces.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="f-notes" className="eyebrow text-taupe">
                Order notes (optional)
              </label>
              <textarea id="f-notes" value={d.notes} onChange={set("notes")} rows={3} className="field mt-1 resize-y" />
            </div>
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <legend className="display text-[1.5rem]">Payment</legend>
          <label className="mt-4 flex items-start gap-3 border border-charcoal p-5">
            <input type="radio" name="pay" defaultChecked className="mt-1 size-4 accent-charcoal" />
            <span>
              Cash on delivery
              <span className="block text-[0.875rem] text-taupe">
                Pay when your order arrives. Demo option only: card and bank payments are not connected.
              </span>
            </span>
          </label>
        </fieldset>

        <Btn type="submit" className="mt-10 w-full sm:w-auto sm:min-w-72">
          Review order summary
        </Btn>
      </form>
      {Summary}
    </div>
  );
}
