import { useRef, useState } from "react";
import Hero from "../components/Hero";
import Story from "../components/Story";
import { CapabilityVisual } from "../components/Previews";
import { ForzaFeature, KorvenFeature, MeridianFeature } from "../components/Showcase";
import { Flipbook, FootballStudio, MeridianStudio, RevealSlider } from "../components/Studios";
import { CAPABILITIES, PRINCIPLES, PROCESS } from "../data";
import { Arrow, CONTACT, Ext, Link, Reveal, useScrollProgress } from "../lib";

/* ----------------------------- Statement ----------------------------- */
function Statement() {
  return (
    <section className="section" aria-labelledby="statement-title">
      <div className="wrap">
        <Reveal as="h2" id="statement-title" className="ed-h2 max-w-[16ch] sm:max-w-5xl">
          Websites that help buyers <span className="serif font-normal text-silver">understand</span> what you make.
        </Reveal>
        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={80} className="lg:col-span-5">
            <p className="ed-body">
              WIRA is a digital studio for manufacturers and B2B businesses. We design and build high-quality websites and interactive experiences — product catalogues, configurators and enquiry journeys — that present what a business makes, clearly and with care.
            </p>
            <Link to="/about" className="ed-textlink mt-6">
              How we work <Arrow />
            </Link>
          </Reveal>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {PRINCIPLES.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 70} className="border-t border-silver/15 py-6">
                <h3 className="font-display text-xl font-extrabold tracking-tight text-ivory">{p.title}</h3>
                <p className="ed-small mt-3">{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Selected work ----------------------------- */
function SelectedWork() {
  return (
    <section id="work" className="relative pb-[var(--space-section)] pt-4" aria-labelledby="work-title">
      <div className="wrap">
        <div className="grid gap-8 pb-14 lg:grid-cols-12 lg:items-end lg:pb-20">
          <Reveal as="h2" id="work-title" className="ed-display lg:col-span-8">
            Selected <span className="serif font-normal text-silver">work.</span>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4">
            <p className="ed-body">Three manufacturing websites, designed and built by WIRA. Open them, use them, and see how each one is put together.</p>
          </Reveal>
        </div>
        <div className="space-y-[clamp(5rem,9vw,9rem)]">
          <MeridianFeature />
          <ForzaFeature />
          <KorvenFeature />
        </div>
        <Reveal className="mt-16 flex sm:justify-end">
          <Link to="/work" className="btn btn-ghost w-full sm:w-auto">
            See each project in detail <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------- Capabilities ----------------------------- */
function CapabilitiesSection() {
  const [active, setActive] = useState(0);
  const a = CAPABILITIES[active];
  return (
    <section id="capabilities" className="section border-t border-silver/10 bg-deep/70" aria-labelledby="cap-title">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal as="h2" id="cap-title" className="ed-h2 lg:col-span-8">
            What we <span className="serif font-normal text-silver">build.</span>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-4">
            <p className="ed-body">Six kinds of work, each answering a real business communication problem.</p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
          <ul className="lg:col-span-7">
            {CAPABILITIES.map((c, i) => (
              <li key={c.id} className="border-t border-silver/15 last:border-b" onMouseEnter={() => setActive(i)}>
                <Link
                  to={`/capabilities#${c.id}`}
                  onFocus={() => setActive(i)}
                  aria-label={`${c.title} — read more`}
                  className="group grid grid-cols-[2.75rem_1fr] gap-x-4 py-7 sm:grid-cols-[4rem_1fr] sm:py-9"
                >
                  <span className="ed-index pt-2">{c.n}</span>
                  <span>
                    <span className={`ed-h3 block transition-colors duration-500 ${active === i ? "!text-ivory" : "lg:!text-silver/55"} group-hover:!text-ivory`}>{c.title}</span>
                    <span className="ed-small mt-3 block max-w-md">{c.short}</span>
                  </span>
                </Link>
                <div className="pb-8 lg:hidden">
                  <CapabilityVisual id={c.id} className="aspect-[16/10]" />
                </div>
              </li>
            ))}
          </ul>
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <CapabilityVisual key={a.id} id={a.id} className="ed-swap aspect-[16/10]" />
              <ul className="mt-8 space-y-3" aria-live="polite">
                {a.build.map((b) => (
                  <li key={b} className="flex gap-4 text-[0.95rem] leading-relaxed text-silver/90">
                    <span aria-hidden className="mt-[0.7em] h-px w-4 flex-none bg-cobalt" />
                    {b}
                  </li>
                ))}
              </ul>
              <Link to="/capabilities" className="ed-textlink mt-6">
                All capabilities <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Interactive experiences ----------------------------- */
function ExpHead({ id, title, text }: { id: string; title: string; text: string }) {
  return (
    <div id={id} className="scroll-mt-24 border-t border-silver/15 pt-8">
      <div className="mb-10 grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-12">
        <Reveal className="lg:col-span-7">
          <h3 className="ed-h3 text-[clamp(2rem,4.4vw,4rem)]">{title}</h3>
        </Reveal>
        <Reveal delay={80} className="lg:col-span-4 lg:col-start-9">
          <p className="ed-body">{text}</p>
        </Reveal>
      </div>
    </div>
  );
}

const LAB_NAV = [
  ["lab-garment", "Garment customizer"],
  ["lab-football", "Football studio"],
  ["lab-catalogue", "Digital catalogue"],
  ["lab-interface", "Structure to design"],
];

function Experiences() {
  return (
    <section id="lab" className="section relative pb-0" aria-labelledby="lab-title">
      <div className="wrap relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal as="h2" id="lab-title" className="ed-display lg:col-span-9">
            Don't read about it. <span className="serif font-normal text-silver">Try it.</span>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-3">
            <p className="ed-body">Working recreations of the experiences built for Meridian and FORZA, and two more interactions.</p>
          </Reveal>
        </div>
        <nav aria-label="Interactive experiences" className="mt-12 flex flex-wrap gap-x-8 gap-y-1 border-t border-silver/15 pt-4">
          {LAB_NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }} className="mono inline-flex min-h-11 items-center text-[0.72rem] uppercase tracking-[0.16em] text-silver/75 transition-colors hover:text-ivory">
              {label}
            </a>
          ))}
        </nav>

        <div className="mt-20 space-y-[clamp(6rem,11vw,10rem)]">
          <div>
            <ExpHead id="lab-garment" title="Design a garment, front and back." text="Fabric, colour, branding and fit — then request a quote." />
            <Reveal><MeridianStudio /></Reveal>
          </div>
          <div>
            <ExpHead id="lab-football" title="Build a football, then spin it." text="Size, panels, colour and branding — rotate it to inspect every side." />
            <Reveal><FootballStudio /></Reveal>
          </div>
          <div>
            <ExpHead id="lab-catalogue" title="Turn the pages of a catalogue." text="A flipbook that turns pages on desktop and becomes a swipeable single-page view on phones, with visible controls and page indicators." />
            <Reveal><Flipbook /></Reveal>
          </div>
          <div>
            <ExpHead id="lab-interface" title="From structure to finished design." text="A custom drag interaction on a website interface. Slide between the structural layer and the finished page — mouse, touch or keyboard." />
            <Reveal><RevealSlider /></Reveal>
          </div>
        </div>
      </div>
      <div className="h-[var(--space-section)]" />
    </section>
  );
}

/* ----------------------------- Approach ----------------------------- */
export function Approach() {
  const list = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  useScrollProgress(
    list,
    (p) => {
      if (fill.current) fill.current.style.transform = `scaleY(${Math.min(1, Math.max(0, (p - 0.12) / 0.62))})`;
    },
    "through",
  );
  return (
    <section id="approach" className="section border-t border-silver/10 bg-deep/70" aria-labelledby="approach-title">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal as="h2" id="approach-title" className="ed-h2 text-[clamp(2.4rem,5.4vw,5rem)]">
              Understand the business <span className="serif font-normal text-silver">before</span> designing the screen.
            </Reveal>
            <Reveal delay={100}>
              <p className="ed-body mt-8">Five steps. Each one starts with the business and its audience, and ends with something people can actually use.</p>
            </Reveal>
          </div>
        </div>
        <ol ref={list} className="relative lg:col-span-7">
          <div aria-hidden className="absolute bottom-6 left-[0.45rem] top-6 w-px bg-silver/15 sm:left-[0.6rem]">
            <div ref={fill} className="h-full origin-top bg-cobalt" style={{ transform: "scaleY(0)" }} />
          </div>
          {PROCESS.map((s, i) => (
            <Reveal as="li" key={s.n} delay={40} className="relative pb-12 pl-10 last:pb-0 sm:pl-14">
              <span aria-hidden className="absolute left-0 top-[0.7rem] h-0 w-0 border-x-[0.55rem] border-t-[0.8rem] border-x-transparent border-t-cobalt sm:left-[0.15rem]" />
              <div className="flex items-baseline gap-5">
                <span className="ed-index">{s.n}</span>
                <h3 className="ed-h3 text-[clamp(2rem,4.5vw,3.6rem)]">{s.title}</h3>
              </div>
              <p className="ed-body mt-3">{s.text}</p>
              {i < PROCESS.length - 1 && <div className="mt-10 border-t border-silver/10" />}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ----------------------------- Closing CTA ----------------------------- */
export function CtaBand() {
  const rows: { label: string; value: string; node: (c: React.ReactNode) => React.ReactNode }[] = [
    { label: "Start a project", value: "Tell us what you need", node: (c) => <Link to="/contact" className="group flex items-center justify-between gap-6 py-6">{c}</Link> },
    { label: "Email", value: CONTACT.email, node: (c) => <a href={CONTACT.mailto} className="group flex items-center justify-between gap-6 py-6">{c}</a> },
    { label: "WhatsApp", value: CONTACT.phoneDisplay, node: (c) => <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-6 py-6">{c}</a> },
  ];
  return (
    <section className="section" aria-labelledby="cta-title">
      <div className="wrap">
        <Reveal as="h2" id="cta-title" className="ed-display max-w-[13ch]">
          Let's build something <span className="serif font-normal text-silver">worth presenting.</span>
        </Reveal>
        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <Reveal delay={80} className="lg:col-span-4">
            <p className="ed-body">Tell us about your products and what your website needs to do. We'll respond with honest thoughts on how to approach it.</p>
          </Reveal>
          <Reveal delay={140} className="lg:col-span-7 lg:col-start-6">
            <ul className="border-t border-silver/20">
              {rows.map((r) => (
                <li key={r.label} className="border-b border-silver/20">
                  {r.node(
                    <>
                      <span>
                        <span className="ed-note block">{r.label}</span>
                        <span className="mt-1 block break-all font-display text-xl font-extrabold tracking-tight text-ivory sm:text-3xl">{r.value}</span>
                      </span>
                      <span className="text-cobalt transition-transform duration-500 group-hover:translate-x-1.5">{r.label === "WhatsApp" ? <Ext /> : <Arrow className="!h-5 !w-5" />}</span>
                      {r.label === "WhatsApp" && <span className="sr-only">(opens in a new tab)</span>}
                    </>,
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <SelectedWork />
      <CapabilitiesSection />
      <Story />
      <Experiences />
      <Approach />
      <CtaBand />
    </>
  );
}
