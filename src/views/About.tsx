import Image from "next/image";
import { IMG } from "../assets";
import { Arrow, Link, Reveal } from "../lib";
import { Approach } from "./Approach";
import { PageHeader } from "./PageHeader";

/* ------------------------------ ABOUT ------------------------------ */
const THINKING = [
  { n: "I", t: "Clarity before decoration.", d: "A business can have excellent products and still struggle to be understood online. When buyers can't quickly see what is made, what is possible and how to start a conversation, good products lose to better presentation. Our first job is to remove that friction." },
  { n: "II", t: "Interaction that explains.", d: "We're drawn to interactive technology where it genuinely helps: a configurator that lets a buyer try options, a catalogue that is pleasant to browse on a phone, a story that unfolds as you scroll. If an interaction doesn't make something clearer, it doesn't ship." },
  { n: "III", t: "Craft you can feel.", d: "Typography, spacing, motion and detail are treated as part of the message. A website is often the first impression a serious buyer gets, and it should feel as considered as the business behind it." },
];
const STANDARDS = [
  ["Accessible", "Semantic structure, visible focus states and keyboard-operable interactions."],
  ["Responsive", "Designed for narrow phones and wide screens, not scaled down from one of them."],
  ["Respectful motion", "Animation supports the story and steps aside for visitors who prefer reduced motion."],
  ["Fast by default", "Optimised imagery, lazy loading and restrained scripts."],
  ["Honest", "Concept projects are presented as concepts, not as client work. No invented clients, results or credentials."],
  ["Documented handover", "A finished website with a clear handover, so the business can run it with confidence."],
];
export function About() {
  return (
    <>
      <PageHeader
        image={IMG.archGlass}
        title={
          <>
            Good digital experiences help people <span className="serif font-normal text-silver">understand</span> a business — and act.
          </>
        }
      />
      <section className="pb-[var(--space-section)]" aria-label="Introduction">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <p className="serif text-[clamp(1.6rem,2.8vw,2.4rem)] leading-snug text-ivory/95">“We'd rather show you real, working things than tell you stories.”</p>
          </Reveal>
          <Reveal delay={100} className="space-y-6 lg:col-span-5 lg:col-start-8">
            <p className="ed-body">WIRA is a digital studio focused on closing the gap between what a business makes and what its buyers understand. We design and build websites and interactive experiences that make products, capabilities and information clear.</p>
            <p className="ed-body">WIRA is building its reputation one carefully made project at a time.</p>
            <Link to="/work" className="ed-textlink">
              See the work <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-silver/10 bg-deep/70 py-[var(--space-section)]" aria-labelledby="think-title">
        <div className="wrap">
          <Reveal as="h2" id="think-title" className="ed-h2 max-w-3xl">
            How we <span className="serif font-normal text-silver">think.</span>
          </Reveal>
          <div className="mt-16 grid gap-x-12 lg:mt-24 lg:grid-cols-3">
            {THINKING.map((t, i) => (
              <Reveal key={t.n} delay={i * 90} className="border-t border-silver/20 py-8 lg:py-10">
                <span className="serif text-5xl text-[color:var(--accent-text)]">{t.n}</span>
                <h3 className="ed-h3 mt-8 text-[clamp(1.6rem,2.3vw,2.1rem)]">{t.t}</h3>
                <p className="ed-small mt-5 !text-silver/85">{t.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[var(--space-section)]" aria-labelledby="std-title">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal as="h2" id="std-title" className="ed-h2 text-[clamp(2.4rem,5vw,4.6rem)]">
              The standards we <span className="serif text-silver">hold.</span>
            </Reveal>
            <Reveal mask className="mt-12 hidden lg:block">
              <div className="overflow-hidden border border-silver/15">
                <Image src={IMG.materialMetal} sizes="(min-width:1024px) 40vw, 100vw" alt="Precision-machined metal components in a dark studio" className="aspect-[4/3] w-full object-cover" />
              </div>
            </Reveal>
          </div>
          <ul className="lg:col-span-7">
            {STANDARDS.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 40} className="grid gap-2 border-t border-silver/15 py-7 sm:grid-cols-[14rem_1fr] sm:gap-8 last:border-b">
                <h3 className="font-display text-xl font-extrabold text-ivory">{t}</h3>
                <p className="ed-small !text-silver/85">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <Approach />
      <section className="pb-[var(--space-section)]">
        <div className="wrap">
          <Reveal className="flex flex-col items-start justify-between gap-6 border-t border-silver/15 pt-14 sm:flex-row sm:items-center">
            <p className="ed-h3 max-w-xl">Let's talk about what your business needs to say.</p>
            <Link to="/contact" className="btn btn-primary">
              Start a Project <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
