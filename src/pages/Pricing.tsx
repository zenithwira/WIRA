import { DELIVERY, DELIVERY_CONDITIONS } from "../data";
import { Arrow, Link, Reveal } from "../lib";
import { PageHeader } from "./Pages";

const PACKAGE_FAQ = [
  ["Are the displayed prices fixed?", "No. The prices shown are starting prices. Final pricing depends on the agreed scope, content, functionality and project requirements. WIRA provides a written quotation before work begins."],
  ["Can I request more pages or products than a package includes?", "Yes. Additional pages, product listings, product images or functionality can be included through a separate quotation approved before the extra work begins."],
  ["Can I request a completely custom website?", "Yes. Advanced Custom Experience is intended for projects that need a tailored scope, specialist functionality or more involved product experiences."],
  ["Can I manage my own products?", "Yes. Every package includes product catalogue management through Sanity's Free plan, limited to product content and images within the plan's available capabilities and limits. It does not include editing website layouts or adding new functionality."],
  ["Do I need technical knowledge to update products?", "Product catalogue updates are designed to be straightforward. WIRA will demonstrate the verified product-editing workflow before handover. The CMS scope is limited to capabilities available on Sanity's Free plan."],
  ["Are product configurators included in every package?", "No. Product configurators and advanced interactive experiences are scoped according to the project. They may require an Advanced Custom Experience quotation or a separately agreed scope."],
  ["What are your payment terms?", "The standard payment structure is 45% advance to begin the project and 55% before production launch and final handover. The exact quotation and payment schedule will be stated in writing."],
  ["How long does delivery take?", "Estimated delivery is 7 calendar days for Manufacturer Starter, 10 for Manufacturer Business and 14 for Advanced Custom Experience. These are estimates, not unconditional guarantees. The clock starts after the advance payment, confirmed project scope and receipt of all required client materials. Missing content or delayed feedback and approvals can extend delivery, and additional scope or features may require a revised quotation and timeline."],
  ["How many revisions are included?", "Starter includes one consolidated revision round, Business includes two, and Advanced includes three. Additional rounds and changes outside the approved scope are quoted separately. Fixing bugs or implementation mistakes in WIRA's delivered work does not count as a revision."],
  ["What support do you provide after launch?", "Every package includes 30 days of technical bug-fix support for the delivered functionality and initial CMS access/setup guidance. New features, redesigns, new pages, ongoing content work and third-party failures are outside this support. Optional maintenance can be discussed separately."],
  ["Who pays for the domain and hosting?", "For Manufacturer Starter, the client pays for the domain and hosting. For Manufacturer Business and Advanced Custom projects, WIRA covers one agreed domain and standard website hosting for the first 12 months. After that period, renewals are the client's responsibility. Sanity Free is used for the agreed product catalogue editing scope; paid CMS plans and any other paid third-party services are not included and require the client's approval and payment."],
  ["Will my website guarantee enquiries, sales or search rankings?", "No. A well-built website can improve how your business presents its products and makes it easier for buyers to contact you. Results also depend on demand, product-market fit, traffic, promotion and other factors. WIRA does not guarantee a particular number of enquiries, sales or search rankings."],
];

const PACKAGE_FEATURES = [
  ["Estimated delivery", DELIVERY.starter.label, DELIVERY.business.label, DELIVERY.advanced.label],
  ["Website pages", "Up to 5", "Up to 10", "Custom scope"],
  ["Product listings", "Up to 30", "Up to 45", "Custom scope"],
  ["Images per product", "Up to 4", "Up to 6", "Custom scope"],
  ["Product catalogue management (Sanity Free)", "Included", "Included", "Included within agreed scope"],
  ["Domain + website hosting", "Client-paid", "Included for 12 months", "Included for 12 months"],
  ["Product-specific WhatsApp enquiries", "Included", "Included", "Included"],
  ["Email contact", "Included", "Included", "Included"],
  ["Basic SEO", "Included", "Included", "Included"],
  ["Basic copywriting", "Included", "Included", "Included"],
  ["Revision rounds", "1", "2", "3"],
  ["Post-launch bug-fix support", "30 days", "30 days", "30 days"],
];



function PackageDetails({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-t border-silver/15 py-4">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ivory marker:hidden [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <span aria-hidden className="grid h-8 w-8 flex-none place-items-center rounded-full border border-silver/25 text-lg text-silver transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="pb-2 pt-4 text-sm leading-relaxed text-silver/80">{children}</div>
    </details>
  );
}

export function Pricing() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-[calc(var(--nav-h)+7rem)] sm:pb-28 sm:pt-[calc(var(--nav-h)+9rem)]">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="bg-grid absolute inset-0 opacity-35 [mask-image:radial-gradient(70%_70%_at_70%_20%,#000,transparent)]" />
          <div className="absolute -right-[12%] -top-[35%] h-[95%] w-[65%] rounded-full bg-navy/70 blur-[130px]" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-noir to-transparent" />
        </div>
        <div className="wrap">
          <Reveal delay={80} as="h1" className="h-display mt-7 max-w-5xl text-balance text-[clamp(2.8rem,7.5vw,7rem)]">
            Digital solutions, <span className="serif font-normal text-silver">thoughtfully priced.</span>
          </Reveal>
          <Reveal delay={160}>
            <p className="lead mt-8 max-w-2xl">Every manufacturer has different requirements. Our engagements are shaped around clear scope, considered design and practical functionality. Choose a starting point or discuss a tailored solution.</p>
          </Reveal>
          <Reveal delay={220} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/contact" className="btn btn-primary">Discuss Your Project <Arrow /></Link>
            <a href="#packages" className="btn btn-ghost">Explore Packages</a>
          </Reveal>
        </div>
      </section>

      <section id="packages" className="pb-[var(--space-section)]" aria-labelledby="packages-title">
        <div className="wrap">
          <Reveal className="mb-12 grid gap-5 border-b border-silver/15 pb-8 sm:grid-cols-12 sm:items-end">
            <div className="sm:col-span-8">
              <h2 id="packages-title" className="h-section">A considered starting point for <span className="serif text-silver">what comes next.</span></h2>
            </div>
            <p className="text-sm leading-relaxed text-silver/70 sm:col-span-4">All prices are starting prices. Final scope and quotation are confirmed in writing before work begins.</p>
          </Reveal>

          <div className="grid items-stretch gap-5 lg:grid-cols-3">
            <article className="grid grid-rows-[minmax(4.5rem,auto)_5.5rem_minmax(5rem,auto)_3rem_auto_1fr] rounded-[var(--radius-panel)] border border-silver/15 bg-deep/45 p-6 sm:p-8">
              <h3 className="h-display min-h-[4.5rem] text-2xl sm:text-3xl">Manufacturer Starter</h3>
              <div className="flex min-h-[5.5rem] flex-col justify-start">
                <p className="text-sm text-silver/70">Starting from</p>
                <p className="mt-1 font-display text-4xl font-extrabold tracking-tight text-ivory">PKR 39,000</p>
              </div>
              <p className="mt-4 min-h-[5rem] text-sm leading-relaxed text-silver/80">A professional digital foundation for manufacturers establishing or improving their online presence.</p>
              <Link to="/contact" className="btn btn-ghost mt-0 min-h-12 w-full self-start">Discuss Starter <Arrow /></Link>
              <div className="mt-8 border-t border-silver/15 pt-6">
                <h4 className="font-display text-sm font-bold text-ivory">What's included</h4>
                <ul className="mt-4 grid grid-rows-7 gap-3 text-sm text-silver/85">
                  {["Up to 5 website pages", "Up to 30 product listings", "Up to 4 images per product", "Product catalogue management and enquiry routes", "Basic copywriting and SEO", "1 consolidated revision round", "30 days bug-fix support"].map(x => <li key={x} className="flex min-h-9 items-start gap-3"><span className="mt-[0.65em] h-px w-3 flex-none bg-cobalt" />{x}</li>)}
                </ul>
              </div>
              <div className="mt-7 self-end">
                <PackageDetails title="View full package details">
                  Includes product catalogue management through Sanity's Free plan, limited to product content and images within the plan's available capabilities and limits; product-specific WhatsApp enquiry links; email contact; basic technical SEO foundations; and basic copywriting based on facts supplied and verified by the client.
                </PackageDetails>
              </div>
            </article>

            <article className="relative grid grid-rows-[minmax(4.5rem,auto)_5.5rem_minmax(5rem,auto)_3rem_auto_1fr] rounded-[var(--radius-panel)] border border-cobalt/70 bg-cobalt/[0.07] p-6 sm:p-8">
              <h3 className="h-display min-h-[4.5rem] text-2xl sm:text-3xl">Manufacturer Business</h3>
              <div className="flex min-h-[5.5rem] flex-col justify-start">
                <p className="text-sm text-silver/70">Starting from</p>
                <p className="mt-1 font-display text-4xl font-extrabold tracking-tight text-ivory">PKR 79,000</p>
              </div>
              <p className="mt-4 min-h-[5rem] text-sm leading-relaxed text-silver/80">A broader digital presence for manufacturers with larger catalogues and more extensive business information.</p>
              <Link to="/contact" className="btn btn-primary mt-0 min-h-12 w-full self-start">Discuss Business <Arrow /></Link>
              <div className="mt-8 border-t border-cobalt/30 pt-6">
                <h4 className="font-display text-sm font-bold text-ivory">What's included</h4>
                <ul className="mt-4 grid grid-rows-7 gap-3 text-sm text-silver/85">
                  {["Up to 10 website pages", "Up to 45 product listings", "Up to 6 images per product", "Product catalogue management and enquiry routes", "Basic copywriting and SEO", "2 consolidated revision rounds", "30 days bug-fix support"].map(x => <li key={x} className="flex min-h-9 items-start gap-3"><span className="mt-[0.65em] h-px w-3 flex-none bg-cobalt" />{x}</li>)}
                </ul>
              </div>
              <div className="mt-7 self-end">
                <PackageDetails title="View full package details">
                  Includes product catalogue management through Sanity's Free plan, limited to product content and images within the plan's available capabilities and limits; one agreed domain and standard website hosting covered by WIRA for the first 12 months; product-specific WhatsApp enquiry links; email contact; basic technical SEO foundations; and basic copywriting based on facts supplied and verified by the client.
                </PackageDetails>
              </div>
            </article>

            <article className="grid grid-rows-[minmax(4.5rem,auto)_5.5rem_minmax(5rem,auto)_3rem_auto_1fr] rounded-[var(--radius-panel)] border border-silver/15 bg-deep/45 p-6 sm:p-8">
              <h3 className="h-display min-h-[4.5rem] text-2xl sm:text-3xl">Advanced Custom Experience</h3>
              <div className="flex min-h-[5.5rem] flex-col justify-start">
                <p className="text-sm text-silver/70">Investment</p>
                <p className="mt-1 font-display text-4xl font-extrabold tracking-tight text-ivory">Custom Pricing</p>
              </div>
              <p className="mt-4 min-h-[5rem] text-sm leading-relaxed text-silver/80">A tailored engagement for manufacturers who need specialist functionality, advanced product experiences or custom integrations.</p>
              <Link to="/contact" className="btn btn-ghost mt-0 min-h-12 w-full self-start">Discuss a Custom Project <Arrow /></Link>
              <div className="mt-8 border-t border-silver/15 pt-6">
                <h4 className="font-display text-sm font-bold text-ivory">Defined around your project</h4>
                <ul className="mt-4 grid grid-rows-7 gap-3 text-sm text-silver/85">
                  {["Custom page and catalogue scope", "Tailored product experiences", "Advanced functionality as scoped", "CMS and enquiry foundations", "Basic copywriting and SEO", "3 consolidated revision rounds", "30 days bug-fix support"].map(x => <li key={x} className="flex min-h-9 items-start gap-3"><span className="mt-[0.65em] h-px w-3 flex-none bg-cobalt" />{x}</li>)}
                </ul>
              </div>
              <div className="mt-7 self-end">
                <PackageDetails title="View full package details">
                  Advanced projects are quoted individually. WIRA covers one agreed domain and standard website hosting for the first 12 months. The proposal will define page and catalogue limits, Sanity Free product-editing scope, integrations, custom functionality, delivery estimate, revision boundaries and any additional third-party costs before work begins.
                </PackageDetails>
              </div>
            </article>
          </div>
        </div>
      </section>

const STEPS = [
  ["01", "Discovery", "Understand your business, products and objectives."],
  ["02", "Scope & proposal", "Agree deliverables, timeline and written quotation."],
  ["03", "Design & build", "Create the approved digital experience."],
  ["04", "Review", "Collect consolidated feedback and complete included revisions."],
  ["05", "Launch & handover", "Complete final payment, launch and transfer agreed access."],
];

function Details({ children }: { children: React.ReactNode }) {
  return (
    <details className="group border-t border-silver/15 py-3">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ivory marker:hidden [&::-webkit-details-marker]:hidden">
        <span>Full package details</span>
        <span aria-hidden className="text-lg text-silver transition-transform group-open:rotate-45">+</span>
      </summary>
      <p className="pb-2 pt-2 text-sm leading-relaxed text-silver/80">{children}</p>
    </details>
  );
}

export function Pricing() {
  return (
    <>
      <PageHeader
        title={
          <>
            Digital solutions, <span className="serif font-normal text-silver">thoughtfully priced.</span>
          </>
        }
        lead="Every manufacturer has different requirements. Our engagements are shaped around clear scope, considered design and practical functionality. Choose a starting point or discuss a tailored solution."
      />

      <section id="packages" className="pb-[var(--space-section)]" aria-labelledby="packages-title">
        <div className="wrap">
          <Reveal className="mb-12 grid gap-5 border-b border-silver/15 pb-8 lg:grid-cols-12 lg:items-end">
            <h2 id="packages-title" className="ed-h3 lg:col-span-7">Three starting points.</h2>
            <p className="ed-small lg:col-span-4 lg:col-start-9">All prices are starting prices. Final scope and quotation are confirmed in writing before work begins.</p>
          </Reveal>

          <div className="grid gap-y-16 lg:grid-cols-3 lg:gap-y-0">
            {PACKAGES.map((p, i) => (
              <article
                key={p.key}
                aria-labelledby={`pkg-${p.key}`}
                className={`grid gap-y-0 lg:row-span-6 lg:grid-rows-subgrid ${i > 0 ? "lg:border-l lg:border-silver/15 lg:pl-8" : ""} ${i < 2 ? "lg:pr-8" : ""}`}
              >
                <h3 id={`pkg-${p.key}`} className="ed-h3 pb-6 text-[clamp(1.7rem,2.4vw,2.3rem)]">{p.name}</h3>
                <div className="pb-7">
                  <p className="ed-note">{p.priceLabel}</p>
                  <p className="mt-2 font-display text-[clamp(2rem,3vw,2.75rem)] font-extrabold leading-none tracking-tight text-ivory">{p.price}</p>
                </div>
                <div className="mb-7 border-y border-silver/15 py-5">
                  <p className="ed-note">Estimated delivery</p>
                  <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ivory">{DELIVERY[p.key].label}</p>
                </div>
                <p className="ed-small pb-7">{p.text}</p>
                <div className="pb-8">
                  <Link to="/contact" className={`btn w-full ${i === 1 ? "btn-primary" : "btn-ghost"}`}>{p.cta} <Arrow /></Link>
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-ivory">{p.heading}</h4>
                  <ul className="mt-4 space-y-3 text-sm text-silver/85">
                    {p.items.map((x) => (
                      <li key={x} className="flex items-start gap-3"><span aria-hidden className="mt-[0.7em] h-px w-3 flex-none bg-cobalt" />{x}</li>
                    ))}
                  </ul>
                  <div className="mt-7"><Details>{p.details}</Details></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-silver/10 bg-deep/70 py-[var(--space-section)]" aria-labelledby="delivery-title">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2 id="delivery-title" className="ed-h2 text-[clamp(2.2rem,4.6vw,4.2rem)]">Estimated, <span className="serif font-normal text-silver">and honest about it.</span></h2>
            <p className="ed-body mt-8">Delivery periods are estimates, not unconditional guarantees. These are the conditions that apply to all three packages.</p>
          </Reveal>
          <ol className="lg:col-span-6 lg:col-start-7">
            {DELIVERY_CONDITIONS.map((c, i) => (
              <Reveal as="li" key={c} delay={i * 70} className="grid grid-cols-[3rem_1fr] border-t border-silver/15 py-6 last:border-b">
                <span className="ed-index pt-1">0{i + 1}</span>
                <p className="text-[1.02rem] leading-relaxed text-silver/90">{c}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="comparison-title">
        <div className="wrap">
          <Reveal>
            <h2 id="comparison-title" className="ed-h2 max-w-3xl text-[clamp(2.2rem,4.6vw,4.2rem)]">Compare the <span className="serif font-normal text-silver">scope.</span></h2>
          </Reveal>
          <div className="mt-12 overflow-x-auto" tabIndex={0} role="region" aria-label="Package comparison table">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <caption className="sr-only">Comparison of Manufacturer Starter, Manufacturer Business and Advanced Custom Experience</caption>
              <thead>
                <tr className="border-b border-silver/30">
                  <th scope="col" className="py-4 pr-4 font-semibold text-silver/70">Included</th>
                  <th scope="col" className="px-4 py-4 font-display text-base font-extrabold text-ivory">Starter</th>
                  <th scope="col" className="px-4 py-4 font-display text-base font-extrabold text-ivory">Business</th>
                  <th scope="col" className="px-4 py-4 font-display text-base font-extrabold text-ivory">Advanced</th>
                </tr>
              </thead>
              <tbody>
                {PACKAGE_FEATURES.map((row, n) => (
                  <tr key={row[0]} className={`border-b border-silver/10 ${n === 0 ? "bg-cobalt/[0.08]" : ""}`}>
                    <th scope="row" className="py-4 pr-4 font-medium text-silver/90">{row[0]}</th>
                    {row.slice(1).map((value, i) => <td key={i} className={`px-4 py-4 ${n === 0 ? "font-semibold text-ivory" : "text-silver/80"}`}>{value}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="ed-small mt-5 max-w-4xl">Product listings are CMS entries and are not counted as separate website pages. Product variants and unusual catalogue requirements are defined in the project scope. Advanced page, product and functionality limits are confirmed in its custom quotation. Estimated delivery is subject to the conditions above.</p>
        </div>
      </section>

      <section className="border-t border-silver/10 pb-[var(--space-section)] pt-[var(--space-section)]" aria-labelledby="project-details-title">
        <div className="wrap">
          <Reveal>
            <h2 id="project-details-title" className="ed-h2 max-w-3xl text-[clamp(2.2rem,4.6vw,4.2rem)]">Clear expectations. <span className="serif font-normal text-silver">No surprises.</span></h2>
          </Reveal>
          <div className="mt-14 grid sm:grid-cols-2 sm:gap-x-14">
            {[
              ["Payment structure", "45% advance payment to begin the project. The remaining 55% is due before production launch and final handover. A working preview is provided for review before the final balance."],
              ["Estimated delivery", `Starter ${DELIVERY.starter.label}, Business ${DELIVERY.business.label}, Advanced Custom ${DELIVERY.advanced.label}. The clock starts after the advance payment, confirmed project scope and receipt of all required client materials. Delays in content, feedback or approvals may extend delivery, and additional scope may require a revised quotation and timeline.`],
              ["Domain and hosting", "For Starter, the client pays for the domain and hosting. For Business and Advanced Custom, WIRA covers one agreed domain and standard website hosting for the first 12 months. The client is responsible for renewals after that period. Paid CMS plans and other paid third-party services are excluded and require the client's approval and direct payment."],
              ["Revisions and changes", "Each round is consolidated and limited to the approved scope. Extra rounds, pages, products or new functionality are quoted separately and approved before work."],
              ["30-day technical support", "Covers bugs in delivered functionality, implementation issues, responsive/display problems and initial CMS access guidance. It excludes new features, redesigns and third-party failures outside WIRA's control."],
              ["After-launch maintenance", "Ongoing maintenance is optional and separately agreed. It is not required to complete a project. New features and substantial content work are separately quoted."],
            ].map(([title, body]) => (
              <Reveal key={title} as="article" className="border-t border-silver/15 py-8">
                <h3 className="font-display text-xl font-extrabold tracking-tight text-ivory">{title}</h3>
                <p className="ed-small mt-3 !text-silver/80">{body}</p>
              </Reveal>
            ))}
          </div>
          <p className="ed-small mt-6 border-t border-silver/15 pt-6">All prices are starting prices. Final pricing depends on project requirements, content, functionality and agreed scope. A written quotation will be provided before work begins.</p>
        </div>
      </section>

      <section className="border-y border-silver/10 bg-deep/70 py-[var(--space-section)]" aria-labelledby="process-title">
        <div className="wrap">
          <Reveal>
            <h2 id="process-title" className="ed-h2 max-w-4xl text-[clamp(2.2rem,4.6vw,4.2rem)]">A clear path from first conversation to <span className="serif font-normal text-silver">launch.</span></h2>
          </Reveal>
          <ol className="mt-14 grid border-t border-silver/20 md:grid-cols-5">
            {STEPS.map(([n, title, body]) => (
              <li key={n} className="border-b border-silver/10 py-7 md:border-b-0 md:border-r md:border-silver/10 md:px-5 md:first:pl-0 md:last:border-r-0">
                <span className="ed-index">{n}</span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-ivory">{title}</h3>
                <p className="ed-small mt-3">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="wrap grid gap-12 lg:grid-cols-5 lg:gap-20">
          <div className="lg:col-span-2">
            <Reveal>
              <h2 id="faq-title" className="ed-h2 text-[clamp(2.2rem,4.2vw,3.8rem)]">Good questions deserve <span className="serif font-normal text-silver">clear answers.</span></h2>
              <p className="ed-small mt-6">Still unsure which route is right for your business? Tell us what you need and we'll discuss the scope honestly.</p>
              <Link to="/contact" className="btn btn-ghost mt-7">Ask WIRA <Arrow /></Link>
            </Reveal>
          </div>
          <div className="lg:col-span-3">
            {PACKAGE_FAQ.map(([q, a], i) => (
              <details key={q} className="group border-t border-silver/15 py-5">
                <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-5 text-left font-display text-base font-bold text-ivory marker:hidden [&::-webkit-details-marker]:hidden">
                  <span><span className="ed-index mr-3 font-normal">{String(i + 1).padStart(2, "0")}</span>{q}</span>
                  <span aria-hidden className="text-xl text-silver transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-2 pl-9 pt-4 text-sm leading-relaxed text-silver/80">{a}</p>
              </details>
            ))}
            <div className="border-t border-silver/15" />
          </div>
        </div>
      </section>

      <section className="pb-[var(--space-section)]">
        <div className="wrap border-t border-silver/20 pt-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 className="ed-h2 text-[clamp(2.4rem,5.4vw,5rem)] lg:col-span-8">Have a bigger vision for your business?</h2>
            <div className="lg:col-span-4">
              <p className="ed-body">Let's discuss what your manufacturer needs and shape a solution around it.</p>
              <Link to="/contact" className="btn btn-primary mt-8">Discuss Your Project <Arrow /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
