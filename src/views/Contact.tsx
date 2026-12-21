import { Arrow, CONTACT, Ext, Reveal } from "../lib";
import { EnquiryForm } from "./EnquiryForm";
import { PageHeader } from "./PageHeader";

export function Contact() {
  return (
    <>
      <PageHeader
        title={
          <>
            Let's build something <span className="serif font-normal text-silver">worth presenting.</span>
          </>
        }
        lead="Tell us about your products and what your website needs to do. We'll respond with honest thoughts on how to approach it."
      />
      <section className="pb-[var(--space-section)]" aria-labelledby="enquiry-title">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal as="h2" id="enquiry-title" className="ed-h3">Talk to us directly.</Reveal>
              <Reveal delay={100}>
                <ul className="mt-8 border-t border-silver/20">
                  <li className="border-b border-silver/20">
                    <a href={CONTACT.mailto} className="group flex items-center justify-between gap-4 py-5">
                      <span className="min-w-0">
                        <span className="ed-note block">Email</span>
                        <span className="mt-1 block break-all font-display text-lg font-extrabold tracking-tight text-ivory sm:text-xl">{CONTACT.email}</span>
                      </span>
                      <span className="text-cobalt transition-transform duration-500 group-hover:translate-x-1"><Arrow /></span>
                    </a>
                  </li>
                  <li className="border-b border-silver/20">
                    <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 py-5">
                      <span>
                        <span className="ed-note block">WhatsApp</span>
                        <span className="mt-1 block font-display text-lg font-extrabold tracking-tight text-ivory sm:text-xl">{CONTACT.phoneDisplay}</span>
                      </span>
                      <span className="text-cobalt"><Ext /></span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                </ul>
              </Reveal>
            </div>
          </div>
          <Reveal className="lg:col-span-8" delay={120}>
            <h2 className="ed-h3 mb-8">Tell us about the project.</h2>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
