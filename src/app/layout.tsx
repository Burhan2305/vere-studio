import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { CartProvider } from "@/components/cart/CartProvider";
import { Curtain } from "@/components/layout/Curtain";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageMotion } from "@/components/layout/PageMotion";
import { site } from "@/content/site";
import "./globals.css";

const bodoni = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-bodoni", display: "swap" });
const jost = Jost({ subsets: ["latin"], variable: "--font-jost", display: "swap" });

/**
 * Runs before first paint: decides whether the motion layer is on (respecting
 * prefers-reduced-motion, with ?motion=on|off as a stored override), flags a fine
 * pointer, and plays the intro curtain once per session. A fallback class makes
 * sure nothing stays hidden if scripts fail.
 */
const bootScript = `(function(){try{var d=document.documentElement,q=new URLSearchParams(location.search).get('motion');if(q==='on'||q==='off'){localStorage.setItem('vere-motion',q);var u=new URL(location.href);u.searchParams.delete('motion');history.replaceState(null,'',u.pathname+u.search+u.hash)}var s=localStorage.getItem('vere-motion');var r=matchMedia('(prefers-reduced-motion: reduce)').matches;if(s==='on'||(s!=='off'&&!r)){d.classList.add('motion');if(!sessionStorage.getItem('vere-intro')){d.classList.add('intro');d.dataset.introDelay='1.05'}}if(matchMedia('(hover: hover) and (pointer: fine)').matches)d.classList.add('fine-pointer');setTimeout(function(){d.classList.add('reveal-fallback');d.classList.remove('intro')},6000)}catch(e){}})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://vere-studio.example"),
  title: { default: `${site.fullName}: ${site.tagline}`, template: `%s | ${site.fullName}` },
  description: site.description,
  applicationName: site.fullName,
  openGraph: { type: "website", siteName: site.fullName, title: site.fullName, description: site.description },
};

export const viewport: Viewport = { themeColor: "#f6f1e9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <CartProvider>
          <a
            href="#main"
            className="eyebrow fixed top-3 left-3 z-[100] -translate-y-24 bg-charcoal px-5 py-3 text-ivory focus:translate-y-0"
          >
            Skip to content
          </a>
          <Curtain />
          <Header />
          <main id="main">
            <PageMotion>{children}</PageMotion>
          </main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
