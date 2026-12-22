import { BtnLink } from "@/components/ui/Btn";

export default function NotFound() {
  return (
    <div className="page-wrap py-32 text-center">
      <p className="eyebrow text-bronze">404</p>
      <h1 className="display mt-4 text-[clamp(2.5rem,1.4rem+5vw,6rem)]">Page not found.</h1>
      <p className="mx-auto mt-4 max-w-[40ch] text-taupe">The page you are looking for has moved or never existed.</p>
      <BtnLink href="/shop" className="mt-8">
        Back to the shop
      </BtnLink>
    </div>
  );
}
