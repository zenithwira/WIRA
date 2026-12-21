import { PROCESS } from "../data";
import { Reveal } from "../lib";
import { ProcessRail } from "./ProcessRail";

export function Approach() {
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
        <ProcessRail>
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
        </ProcessRail>
      </div>
    </section>
  );
}
