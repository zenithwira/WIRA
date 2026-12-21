import { PRINCIPLES } from "../../data";
import { Arrow, Link, Reveal } from "../../lib";

/* ----------------------------- Statement ----------------------------- */
export function Statement() {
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
