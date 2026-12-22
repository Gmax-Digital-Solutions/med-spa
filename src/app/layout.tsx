import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { isDemo, siteUrl } from "@/config/env";
import { images } from "@/config/images";
import { paletteCss, paletteIds, palettes } from "@/config/palettes";
import { site } from "@/config/site";
import { Studio } from "@/components/demo/studio";
import { Motion } from "@/components/motion/motion";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import "./globals.css";

/* To change the typeface, put a .woff2 file in src/fonts and point to it here. */
const brand = localFont({
  src: "../fonts/FamiljenGrotesk.woff2",
  weight: "400 700",
  variable: "--font-brand",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.legalName} in ${site.contact.city}`,
    template: `%s | ${site.legalName}`,
  },
  description: site.description,
  openGraph: { siteName: site.legalName, type: "website", images: [images.hero.src] },
  // A fictional clinic must not turn up in search results.
  robots: isDemo ? { index: false, follow: false } : undefined,
};

export const viewport: Viewport = { themeColor: palettes[site.palette].ink };

/* Runs before the first paint: hides what will animate, and restores a visitor's colours. */
const early = `(function(d){if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("motion");setTimeout(function(){d.classList.remove("motion")},4000)}${
  isDemo
    ? `try{var p=new URLSearchParams(location.search).get("palette")||JSON.parse(sessionStorage.getItem("med-spa-trial")||"{}").palette;if(${JSON.stringify(paletteIds)}.indexOf(p)>-1)d.dataset.palette=p}catch(e){}`
    : ""
}})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={brand.variable} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: paletteCss(site.palette, isDemo) }} />
        <script dangerouslySetInnerHTML={{ __html: early }} />
      </head>
      <body>
        <a
          href="#main"
          className="absolute top-2 left-2 z-50 -translate-y-20 rounded-press bg-white px-4 py-3 font-semibold focus:translate-y-0"
        >
          Skip to the page
        </a>
        {children}
        {isDemo && <Studio />}
        <Motion />
        {site.smoothScroll && <SmoothScroll />}
      </body>
    </html>
  );
}
