import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://wira-cyan.vercel.app";

export const META = {
  "/": {
    title: "WIRA Digital Studio — Designed to Make an Impact.",
    description: "WIRA Digital Studio creates premium websites, interactive product experiences and digital catalogues for manufacturers and ambitious B2B businesses.",
  },
  "/work": {
    title: "Work — Meridian, FORZA and KORVEN | WIRA Digital Studio",
    description: "Three manufacturing websites designed and built by WIRA: Meridian Athletic Works, FORZA Athletic Manufacturing and KORVEN, a self-initiated streetwear manufacturing concept.",
  },
  "/capabilities": {
    title: "Capabilities — Manufacturing websites, configurators, catalogues | WIRA",
    description: "Manufacturing websites, interactive product experiences, digital catalogues, B2B enquiry journeys, corporate websites and custom digital experiences — with four experiences you can try.",
  },
  "/pricing": {
    title: "Pricing — Manufacturer website packages | WIRA Digital Studio",
    description: "WIRA's manufacturer website packages: starting prices, inclusions, estimated delivery of 7, 10 or 14 calendar days, project process and FAQs.",
  },
  "/legal": {
    title: "Legal & Policies — Privacy and terms | WIRA Digital Studio",
    description: "Read WIRA Digital Studio's privacy policy and project terms and conditions.",
  },
  "/about": {
    title: "About — Purposeful design, honest delivery | WIRA Digital Studio",
    description: "WIRA is a digital studio focused on helping businesses present products and capabilities clearly through purposeful design and interactive technology.",
  },
  "/contact": {
    title: "Contact — Start a project | WIRA Digital Studio",
    description: "Start a project conversation with WIRA Digital Studio by email, WhatsApp or the enquiry composer.",
  },
} as const;

export type PagePath = keyof typeof META;

export function pageMeta(path: PagePath): Metadata {
  const m = META[path];
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "WIRA Digital Studio", title: m.title, description: m.description, url: path },
    twitter: { card: "summary_large_image", title: m.title, description: m.description },
  };
}
