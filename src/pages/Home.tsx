import { useRef } from "react";
import Hero from "../components/Hero";
import Story from "../components/Story";
import { CapabilityVisual } from "../components/Previews";
import { Flipbook, FootballStudio, MeridianStudio, RevealSlider } from "../components/Studios";
import { CAPABILITIES, PROCESS, PROJECTS } from "../data";
import { Arrow, CONTACT, Ext, Link, Mark, Reveal, SectionHead, useScrollProgress } from "../lib";

const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-12"];

function CapabilitiesSection() {
  return (
    <section id="capabilities" className="section wira-glow-section relative isolate overflow-hidden" aria-labelledby="cap-title">
      <div aria-hidden className="wira-section-mark absolute -right-[8%] top-[4%] -z-10 w-[48%] opacity-[0.075]"><Mark className="w-full h-auto" /></div>
      <div aria-hidden className="absolute right-[8%] top-[18%] -z-10 h-[22rem] w-[22rem] rounded-full bg-cobalt/10 blur-[120px]" />
      <div className="wrap relative">
        <SectionHead
          title={
            <span id="cap-title">
              Six capabilities. <span className="serif text-silver">One purpose:</span> make products and businesses clear.
            </span>
          }
          lead="Our focus is high-quality websites and digital experiences that solve real business communication and presentation problems."
        />
        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {CAPABILITIES.map((c, i) => {
            const wide = i === 5;
            return (
              <Reveal as="li" key={c.id} delay={(i % 3) * 90} className={`group ${SPANS[i]} ${wide ? "sm:col-span-2" : ""}`}>
                <article
                  className={`panel relative flex h-full flex-col overflow-hidden p-3 transition-[border-color,transform,box-shadow] duration-500 hover:border-silver/40 sm:p-4 ${
                    wide ? "lg:flex-row lg:items-center lg:gap-14 lg:p-5" : ""
                  }`}
                >
                  <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 z-10 h-40 w-40 rounded-full bg-cobalt/0 blur-3xl transition-colors duration-700 group-hover:bg-cobalt/25" />
                  <div className={`overflow-hidden rounded-[10px] border border-silver/15 ${wide ? "lg:order-2 lg:w-[58%] lg:flex-none" : ""}`}>
                    <CapabilityVisual
                      id={c.id}
                      className={`${wide ? "aspect-[16/9] lg:aspect-[16/8]" : "aspect-[16/10]"} transition-transform duration-[1400ms] ease-[var(--ease-wira)] group-hover:scale-[1.03]`}
                    />
                  </div>
                  <div className={`px-4 pb-4 pt-7 sm:px-5 ${wide ? "lg:max-w-xl lg:flex-1 lg:px-8 lg:py-6" : ""}`}>
                    <span className="mono text-xs tracking-[0.2em] text-cobalt">{c.n}</span>
                    <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ivory sm:text-[1.7rem]">{c.title}</h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-silver/85">{c.short}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function WorkTeaser() {
  return (
    <section id="work" className="section wira-glow-section relative isolate overflow-hidden" aria-labelledby="work-title">
      <div aria-hidden className="absolute -left-[12%] top-[15%] -z-10 h-[28rem] w-[28rem] rounded-full bg-navy/50 blur-[130px]" />
      <div className="wrap relative">
        <SectionHead
          title={
            <span id="work-title">
              Two demonstrations. <span className="serif text-silver">Built as real websites.</span>
            </span>
          }
          lead="Meridian and FORZA are independent manufacturing website demonstrations. Each is a live, working site — explore them, or watch the walkthrough."
        />
        <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:gap-10">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.id} delay={i * 120}>
              <article className="group" aria-labelledby={`t-${p.id}`}>
                <a
                  href={p.live}
                  target="_blank"
                  rel="noreferrer"
                  className="relative block overflow-hidden rounded-[var(--radius-panel)] border border-silver/15 shadow-[var(--shadow-panel)]"
                  aria-label={`Open the live ${p.name} website (opens in a new tab)`}
                >
                  <img src={p.image} alt={p.imageAlt} width={1200} height={750} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-wira)] group-hover:scale-[1.03]" />
                  <span className="mono absolute left-4 top-4 rounded-sm bg-noir/80 px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.2em] text-silver backdrop-blur">Live site preview</span>
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-sm bg-cobalt px-4 py-2.5 text-xs font-bold text-white shadow-lg">
                    Visit <Ext />
                  </span>
                </a>
                <h3 id={`t-${p.id}`} className="h-display mt-8 text-[clamp(1.8rem,3vw,2.6rem)]">
                  {p.name}
                </h3>
                <p className="mt-3 max-w-xl text-silver/85">{p.blurb.split(". ")[0].replace(/\.$/, "")}.</p>
                <p className="mt-3 text-xs text-silver/60">{p.note}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-16 text-center">
          <Link to="/work" className="btn btn-ghost">
            View the work in detail <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function ExpHead({ title, text, note }: { title: string; text: string; note?: React.ReactNode }) {
  return (
    <div className="mb-8 grid gap-4 lg:grid-cols-12 lg:items-end">
      <Reveal className="lg:col-span-6">
        <h3 className="h-display text-balance text-[clamp(1.8rem,3.6vw,3rem)]">{title}</h3>
      </Reveal>
      <Reveal delay={80} className="lg:col-span-5 lg:col-start-8">
        <p className="text-silver/85">{text}</p>
        {note && <p className="mt-3 text-xs text-silver/60">{note}</p>}
      </Reveal>
    </div>
  );
}

function Experiences() {
  return (
    <section id="lab" className="section wira-glow-section relative isolate overflow-hidden pb-0" aria-labelledby="lab-title">
      <div aria-hidden className="wira-section-mark absolute -right-[9%] top-[8%] -z-10 w-[44%] opacity-[0.07]"><Mark className="h-auto w-full" /></div>
      <div aria-hidden className="absolute right-[12%] top-[12%] -z-10 h-[26rem] w-[26rem] rounded-full bg-cobalt/10 blur-[140px]" />
      <div className="wrap relative">
        <SectionHead
          title={
            <span id="lab-title">
              Don't read about it. <span className="serif text-silver">Try it.</span>
            </span>
          }
          lead="Working recreations of the experiences inside our two demonstration projects. Click, drag, rotate and turn pages."
        />
        <div className="mt-20">
          <ExpHead
            title="Meridian: customize a garment, front and back."
            text="Change colours, collar and neck label, choose a club shield, then drag the shield, name and number into place. The live studio on Meridian goes further — this recreation shows the interaction."
            note="Recreated from Meridian Athletic Works' observable customization experience."
          />
          <Reveal>
            <MeridianStudio />
          </Reveal>
        </div>
        <div className="mt-28 sm:mt-36">
          <ExpHead
            title="FORZA: build a football, then spin it."
            text="FORZA's Customization Studio treats panel design, colour and branding as a structured specification. Pick a panel layout and colours, then drag the ball to inspect it from every angle."
            note="Recreated from FORZA Athletic Manufacturing's observable Customization Studio. FORZA is a separate project with its own functionality."
          />
          <Reveal>
            <FootballStudio />
          </Reveal>
        </div>
        <div className="mt-28 sm:mt-36">
          <ExpHead
            title="Turn the pages of a digital catalogue."
            text="A flipbook that turns pages on desktop and becomes a swipeable single-page view on phones — with visible controls and page indicators."
          />
          <Reveal>
            <Flipbook />
          </Reveal>
        </div>
        <div className="mt-28 sm:mt-36">
          <ExpHead title="From structure to finished design." text="A custom drag interaction on a website interface. Slide between the structural layer and the finished page — mouse, touch or keyboard." />
          <Reveal>
            <RevealSlider />
          </Reveal>
        </div>
      </div>
      <div className="h-[var(--space-section)]" />
    </section>
  );
}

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
    <section id="approach" className="section wira-glow-section relative isolate overflow-hidden" aria-labelledby="approach-title">
      <div aria-hidden className="wira-section-mark absolute -left-[13%] top-[10%] -z-10 w-[42%] opacity-[0.055]"><Mark className="h-auto w-full" /></div>
      <div className="wrap relative grid gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHead
              title={
                <span id="approach-title">
                  Understand the business <span className="serif text-silver">before</span> designing the screen.
                </span>
              }
              lead="Five clear steps. Each one starts with the business and its audience — and ends with something people can actually use."
            />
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
                <span className="mono text-sm tracking-[0.2em] text-silver/60">{s.n}</span>
                <h3 className="h-display text-[clamp(2rem,4.5vw,3.6rem)]">{s.title}</h3>
              </div>
              <p className="mt-3 max-w-lg text-silver/85">{s.text}</p>
              {i < PROCESS.length - 1 && <div className="mt-10 border-t border-silver/10" />}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="section pt-0" aria-labelledby="cta-title">
      <div className="wrap">
        <Reveal className="panel relative overflow-hidden p-8 sm:p-14">
          <div aria-hidden className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cobalt/25 blur-[100px]" />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
            <h2 id="cta-title" className="h-display text-balance text-[clamp(2.2rem,5vw,4.4rem)] lg:col-span-7">
              Let's build something <span className="serif font-normal text-silver">worth presenting.</span>
            </h2>
            <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
              <Link to="/contact" className="btn btn-primary w-full sm:w-auto">
                Start a Project <Arrow />
              </Link>
              <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost w-full sm:w-auto">
                WhatsApp {CONTACT.phoneDisplay} <Ext />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <a href={CONTACT.mailto} className="mono link-line mt-2 text-sm">
                {CONTACT.email}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <CapabilitiesSection />
      <WorkTeaser />
      <Experiences />
      <Approach />
      <CtaBand />
    </>
  );
}
