import { IMG } from "../assets";
import { CapabilityVisual } from "../components/Previews";
import { CAPABILITIES } from "../data";
import { Arrow, Link, Reveal } from "../lib";
import { Experiences } from "./Experiences";
import { PageHeader } from "./PageHeader";

/* --------------------------- CAPABILITIES --------------------------- */
export function Capabilities() {
  return (
    <>
      <PageHeader
        image={IMG.materialMetal}
        title={
          <>
            Focused on one thing: <span className="serif font-normal text-silver">presenting a business well.</span>
          </>
        }
        lead="Six capabilities, each answering a real business communication problem. Not a studio that does everything — a studio that does this properly."
      />
      <section aria-label="Capabilities in detail" className="pb-[var(--space-section)]">
        <div className="wrap">
          {CAPABILITIES.map((c, i) => (
            <article key={c.id} id={c.id} className="grid gap-10 border-t border-silver/15 py-14 sm:py-20 lg:grid-cols-12 lg:gap-16">
              <Reveal mask className={`lg:sticky lg:top-28 lg:self-start lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}>
                <CapabilityVisual id={c.id} className="aspect-[16/10]" />
              </Reveal>
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
                <Reveal>
                  <span className="ed-index">{c.n}</span>
                  <h2 className="ed-h3 mt-4 text-[clamp(2.1rem,4vw,3.6rem)]">{c.title}</h2>
                  <p className="ed-body mt-5">{c.short}</p>
                </Reveal>
                <Reveal delay={80} className="mt-8 space-y-7">
                  <div>
                    <p className="mt-3 text-silver/90">{c.problem}</p>
                  </div>
                  <div>
                    <ul className="mt-3 space-y-3 text-silver/90">
                      {c.build.map((b) => (
                        <li key={b} className="flex gap-3">
                          <span aria-hidden className="mt-[0.6em] h-px w-4 flex-none bg-cobalt" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t border-silver/10 pt-6">
                    <p className="mt-3 text-silver/90">{c.example}</p>
                    {c.exampleLink && (
                      <Link to={c.exampleLink.href} className="link-line mt-4 inline-block font-semibold">
                        {c.exampleLink.label}
                      </Link>
                    )}
                  </div>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Experiences />
      <section className="pb-[var(--space-section)]">
        <div className="wrap">
          <Reveal className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-silver/15 pt-14 sm:flex-row sm:items-center">
            <p className="ed-h3 max-w-xl">Have a product that deserves better presentation?</p>
            <Link to="/contact" className="btn btn-primary">
              Start a Project <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
