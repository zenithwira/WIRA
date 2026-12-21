import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import Intro from "../components/Intro";
import { SITE_URL } from "../seo";
import "./globals.css";

const manrope = localFont({
  src: "../assets/fonts/Manrope-200-800-normal.woff2",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--font-manrope",
});
const playfair = localFont({
  src: [
    { path: "../assets/fonts/PlayfairDisplay-400-900-normal.woff2", weight: "400 900", style: "normal" },
    { path: "../assets/fonts/PlayfairDisplay-400-900-italic.woff2", weight: "400 900", style: "italic" },
  ],
  display: "swap",
  variable: "--font-playfair",
});
const plex = localFont({
  src: [
    { path: "../assets/fonts/IBMPlexMono-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/IBMPlexMono-500-normal.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-plex",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "WIRA Digital Studio — Designed to Make an Impact.", template: "%s" },
  description: "WIRA Digital Studio creates premium websites, interactive product experiences and digital catalogues for manufacturers and ambitious B2B businesses.",
  applicationName: "WIRA Digital Studio",
  openGraph: { type: "website", siteName: "WIRA Digital Studio" },
};
export const viewport: Viewport = { themeColor: "#111318", colorScheme: "dark", width: "device-width", initialScale: 1 };

/* Runs before first paint: returning visitors skip the opening sequence; first-time visitors hold the hero animation until it ends. */
const INIT = `try{var d=document.documentElement;if(sessionStorage.getItem("wira-intro-seen")){d.classList.add("intro-seen")}else{d.classList.add("intro-active");setTimeout(function(){d.classList.remove("intro-active")},7500)}}catch(e){}`;

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "WIRA Digital Studio",
  slogan: "Designed to Make an Impact.",
  url: SITE_URL,
  email: "zenithwira@gmail.com",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable} ${plex.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: INIT }} />
        <noscript>
          <style>{`.reveal,.mask-reveal{opacity:1!important;transform:none!important;clip-path:none!important}.intro{display:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
      </head>
      <body>
        <Intro />
        <a href="#main" className="sr-only-skip">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
