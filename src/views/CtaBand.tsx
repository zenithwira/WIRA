import { Arrow, CONTACT, Ext, Link, Reveal } from "../lib";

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
