import Image from "next/image";
import { PROJECTS } from "../../data";
import { Arrow, Link, Reveal } from "../../lib";

/** Lightweight homepage teaser: three cards linking into /work. The full presentations live on the Work page. */
export function WorkTeaser() {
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
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 80} className="group">
              <Link to="/work" aria-label={`${p.name} — see the project`} className="block">
                <span className="shot block rounded-[3px] shadow-[var(--shadow-panel)]">
                  <Image src={p.image} alt={p.imageAlt} sizes="(min-width:768px) 33vw, 100vw" className="aspect-[16/10] h-full w-full object-cover object-top" />
                </span>
                <span className="ed-h3 mt-6 block text-[clamp(1.5rem,2.2vw,2rem)]">{p.name}</span>
              </Link>
              {p.id === "korven" && <p className="ed-note mt-2">Self-initiated concept</p>}
              <p className="ed-small mt-3">{p.summary}</p>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-16 flex sm:justify-end">
          <Link to="/work" className="btn btn-primary w-full sm:w-auto">
            See each project in detail <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
