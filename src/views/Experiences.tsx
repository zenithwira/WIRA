import { Reveal } from "../lib";
import { LazyExperience } from "../components/experiences/LazyExperience";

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

/** The four interactive experiences. Headings and copy are server-rendered; each experience's code loads only when it nears the viewport or is activated. */
export function Experiences() {
  return (
    <section id="experiences" className="section relative scroll-mt-20 border-t border-silver/10 bg-deep/70 pb-0" aria-labelledby="lab-title">
      <div className="wrap relative">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal as="h2" id="lab-title" className="ed-display lg:col-span-9">
            Don&apos;t read about it. <span className="serif font-normal text-silver">Try it.</span>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-3">
            <p className="ed-body">Working recreations of the experiences built for Meridian and FORZA, and two more interactions.</p>
          </Reveal>
        </div>
        <nav aria-label="Interactive experiences" className="mt-12 flex flex-wrap gap-x-8 gap-y-1 border-t border-silver/15 pt-4">
          {LAB_NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="mono inline-flex min-h-11 items-center text-[0.72rem] uppercase tracking-[0.16em] text-silver/75 transition-colors hover:text-ivory">
              {label}
            </a>
          ))}
        </nav>

        <div className="mt-20 space-y-[clamp(6rem,11vw,10rem)]">
          <div>
            <ExpHead id="lab-garment" title="Design a garment, front and back." text="Fabric, colour, branding and fit — then request a quote." />
            <LazyExperience kind="garment" label="garment customizer" />
          </div>
          <div>
            <ExpHead id="lab-football" title="Build a football, then spin it." text="Size, panels, colour and branding — rotate it to inspect every side." />
            <LazyExperience kind="football" label="football studio" />
          </div>
          <div>
            <ExpHead id="lab-catalogue" title="Turn the pages of a catalogue." text="A flipbook that turns pages on desktop and becomes a swipeable single-page view on phones, with visible controls and page indicators." />
            <LazyExperience kind="catalogue" label="digital catalogue" />
          </div>
          <div>
            <ExpHead id="lab-interface" title="From structure to finished design." text="A custom drag interaction on a website interface. Slide between the structural layer and the finished page — mouse, touch or keyboard." />
            <LazyExperience kind="interface" label="structure-to-design slider" />
          </div>
        </div>
      </div>
      <div className="h-[var(--space-section)]" />
    </section>
  );
}
