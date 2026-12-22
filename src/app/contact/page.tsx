import type { Metadata } from "next";
import { ContactForm } from "@/components/layout/ContactForm";
import { PageIntro } from "@/components/ui/Section";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with VÉRÉ Studio about sizing, styling or orders.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Contact" title="Talk to the studio.">
        <p>Questions about sizing, fabrics or an order? Write to us and we will reply within two working days (concept policy).</p>
      </PageIntro>
      <div className="page-wrap grid gap-14 pb-24 lg:grid-cols-12 lg:gap-20 lg:pb-36">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
        <aside className="lg:col-span-5">
          <div className="grid gap-8 border-t border-charcoal pt-8 text-[1.0625rem]">
            <div>
              <h2 className="eyebrow text-taupe">Studio</h2>
              <p className="mt-2">{site.address}</p>
            </div>
            <div>
              <h2 className="eyebrow text-taupe">Email</h2>
              <a href={`mailto:${site.email}`} className="link-draw mt-2 inline-block">
                {site.email}
              </a>
            </div>
            <div>
              <h2 className="eyebrow text-taupe">Phone and WhatsApp</h2>
              <p className="mt-2">{site.phone}</p>
            </div>
            <div>
              <h2 className="eyebrow text-taupe">Hours</h2>
              <p className="mt-2">Monday to Saturday, 11:00 to 19:00</p>
            </div>
            <p className="text-[0.8125rem] text-taupe">These details are placeholders for the demo.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
