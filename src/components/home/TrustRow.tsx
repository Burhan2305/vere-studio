const items = [
  ["COD", "Nationwide", "Pay when it arrives"],
  ["7 days", "Easy exchange", "Unworn, tags attached"],
  ["Free", "Over PKR 25,000", "Complimentary shipping"],
  ["Personal", "Styling on WhatsApp", "Sizing and fabric advice"],
];

/** Service promises, set as quiet editorial typography directly under the hero. */
export function TrustRow() {
  return (
    <section aria-label="Service" className="border-b border-sand bg-ivory">
      <div className="page-wrap grid grid-cols-2 gap-y-8 py-10 lg:grid-cols-4 lg:py-12">
        {items.map(([big, mid, small]) => (
          <div key={big} data-reveal className="lg:border-l lg:border-sand lg:pl-8 lg:first:border-l-0 lg:first:pl-0">
            <p className="display text-[clamp(1.75rem,1.2rem+1.6vw,2.75rem)] leading-none italic">{big}</p>
            <p className="eyebrow mt-3 text-charcoal">{mid}</p>
            <p className="mt-1 text-[0.8125rem] text-taupe">{small}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
