"use client";
import { useState } from "react";
import { CapabilityVisual } from "../../components/Previews";
import { CAPABILITIES } from "../../data";
import { Arrow, Link, Reveal } from "../../lib";

/* ----------------------------- Capabilities ----------------------------- */
export function CapabilitiesTeaser() {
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
        <Reveal className="mt-14 flex sm:justify-end">
          <Link to="/capabilities" className="btn btn-primary w-full sm:w-auto">
            Explore capabilities &amp; try the experiences <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
