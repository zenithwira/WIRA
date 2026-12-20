import { useEffect, useRef } from "react";
import Intro from "./components/Intro";
import { Footer, Header } from "./components/Chrome";
import Home from "./pages/Home";
import { About, CapabilitiesPage, Contact, Work } from "./pages/Pages";
import { Legal } from "./pages/Legal";
import { Pricing } from "./pages/Pricing";
import { Link, scrollToId, usePath } from "./lib";

const META: Record<string, { title: string; description: string }> = {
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
    description: "Manufacturing websites, interactive product experiences, digital catalogues, B2B enquiry journeys, corporate websites and custom digital experiences.",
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
};


function NotFound() {
  return (
    <section className="section grid min-h-[70svh] place-items-center pt-[calc(var(--nav-h)+4rem)] text-center">
      <div className="wrap">
        <h1 className="h-display text-5xl">That page doesn't exist.</h1>
        <Link to="/" className="btn btn-primary mt-10">
          Back to home
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  const path = usePath();
  const first = useRef(true);
  const key = path === "/lab" ? "/" : path === "/terms" || path === "/privacy" ? "/legal" : path;
  const known = path in META || path === "/lab" || path === "/terms" || path === "/privacy";

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  }, []);

  useEffect(() => {
    const m = META[key] ?? { title: "Page not found | WIRA Digital Studio", description: META["/"].description };
    document.title = m.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", m.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", m.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", m.description);
    if (path === "/lab") {
      const t = window.setTimeout(() => scrollToId("lab"), first.current ? 600 : 80);
      first.current = false;
      return () => window.clearTimeout(t);
    }
    if (!first.current) window.scrollTo(0, 0);
    first.current = false;
  }, [path, key]);

  return (
    <>
      <Intro />
      <a
        href="#main"
        className="sr-only-skip"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <Header path={path} />
      <main id="main" tabIndex={-1} className="outline-none">
        <div className="page-in" key={key}>
          {key === "/" && <Home />}
          {key === "/work" && <Work />}
          {key === "/capabilities" && <CapabilitiesPage />}
          {key === "/pricing" && <Pricing />}
          {key === "/legal" && <Legal />}
          {key === "/about" && <About />}
          {key === "/contact" && <Contact />}
          {!known && <NotFound />}
        </div>
      </main>
      <Footer />
    </>
  );
}
