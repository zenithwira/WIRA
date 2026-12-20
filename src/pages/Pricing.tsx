
import type { ReactNode } from "react";
import { DELIVERY, DELIVERY_CONDITIONS } from "../data";
import { Arrow, Link, Reveal } from "../lib";
import { PageHeader } from "./Pages";

type PackageKey = keyof typeof DELIVERY;

type PackageDefinition = {
  key: PackageKey;
  name: string;
  priceLabel: string;
  price: string;
  text: string;
  cta: string;
  heading: string;
  items: string[];
  details: string;
};

const PACKAGES: PackageDefinition[] = [
  {
    key: "starter",
    name: "Manufacturer Starter",
    priceLabel: "Starting from",
    price: "PKR 39,000",
    text: "A professional digital foundation for manufacturers establishing or improving their online presence.",
    cta: "Discuss Starter",
    heading: "What's included",
    items: [
      "Up to 5 website pages",
      "Up to 30 product listings",
      "Up to 4 images per product",
      "Product catalogue management and enquiry routes",
      "Basic copywriting and SEO",
      "1 consolidated revision round",
      "30 days bug-fix support",
    ],
    details:
      "Includes product catalogue management through Sanity's Free plan, limited to product content and images within the plan's available capabilities and limits; product-specific WhatsApp enquiry links; email contact; basic technical SEO foundations; and basic copywriting based on facts supplied and verified by the client. The client pays for the domain and hosting.",
  },
  {
    key: "business",
    name: "Manufacturer Business",
    priceLabel: "Starting from",
    price: "PKR 79,000",
    text: "A broader digital presence for manufacturers with larger catalogues and more extensive business information.",
    cta: "Discuss Business",
    heading: "What's included",
    items: [
      "Up to 10 website pages",
      "Up to 45 product listings",
      "Up to 6 images per product",
      "Product catalogue management and enquiry routes",
      "Basic copywriting and SEO",
      "2 consolidated revision rounds",
      "30 days bug-fix support",
    ],
    details:
      "Includes product catalogue management through Sanity's Free plan, limited to product content and images within the plan's available capabilities and limits; one agreed domain and standard website hosting covered by WIRA for the first 12 months; product-specific WhatsApp enquiry links; email contact; basic technical SEO foundations; and basic copywriting based on facts supplied and verified by the client. Renewals after the first 12 months are the client's responsibility.",
  },
  {
    key: "advanced",
    name: "Advanced Custom Experience",
    priceLabel: "Investment",
    price: "Custom Pricing",
    text: "A tailored engagement for manufacturers who need specialist functionality, advanced product experiences or custom integrations.",
    cta: "Discuss a Custom Project",
    heading: "Defined around your project",
    items: [
      "Custom page and catalogue scope",
      "Tailored product experiences",
      "Advanced functionality as scoped",
      "CMS and enquiry foundations",
      "Basic copywriting and SEO",
      "3 consolidated revision rounds",
      "30 days bug-fix support",
    ],
    details:
      "Advanced projects are quoted individually. WIRA covers one agreed domain and standard website hosting for the first 12 months. The proposal will define page and catalogue limits, Sanity Free product-editing scope, integrations, custom functionality, delivery estimate, revision boundaries and any additional third-party costs before work begins.",
  },
];

const PACKAGE_FAQ: [string, string][] = [
  [
    "Are the displayed prices fixed?",
    "No. The prices shown are starting prices. Final pricing depends on the agreed scope, content, functionality and project requirements. WIRA provides a written quotation before work begins.",
  ],
  [
    "Can I request more pages or products than a package includes?",
    "Yes. Additional pages, product listings, product images or functionality can be included through a separate quotation approved before the extra work begins.",
  ],
  [
    "Can I request a completely custom website?",
    "Yes. Advanced Custom Experience is intended for projects that need a tailored scope, specialist functionality or more involved product experiences.",
  ],
  [
    "Can I manage my own products?",
    "Yes. Every package includes product catalogue management through Sanity's Free plan, limited to product content and images within the plan's available capabilities and limits. It does not include editing website layouts or adding new functionality.",
  ],
  [
    "Do I need technical knowledge to update products?",
    "Product catalogue updates are designed to be straightforward. WIRA will demonstrate the verified product-editing workflow before handover. The CMS scope is limited to capabilities available on Sanity's Free plan.",
  ],
  [
    "Are product configurators included in every package?",
    "No. Product configurators and advanced interactive experiences are scoped according to the project. They may require an Advanced Custom Experience quotation or a separately agreed scope.",
  ],
  [
    "What are your payment terms?",
    "The standard payment structure is 45% advance to begin the project and 55% before production launch and final handover. The exact quotation and payment schedule will be stated in writing.",
  ],
  [
    "How long does delivery take?",
    "Estimated delivery is 7 calendar days for Manufacturer Starter, 10 for Manufacturer Business and 14 for Advanced Custom Experience. These are estimates, not unconditional guarantees. The clock starts after the advance payment, confirmed project scope and receipt of all required client materials. Missing content or delayed feedback and approvals can extend delivery, and additional scope or features may require a revised quotation and timeline.",
  ],
  [
    "How many revisions are included?",
    "Starter includes one consolidated revision round, Business includes two, and Advanced includes three. Additional rounds and changes outside the approved scope are quoted separately. Fixing bugs or implementation mistakes in WIRA's delivered work does not count as a revision.",
  ],
  [
    "What support do you provide after launch?",
    "Every package includes 30 days of technical bug-fix support for the delivered functionality and initial CMS access/setup guidance. New features, redesigns, new pages, ongoing content work and third-party failures are outside this support. Optional maintenance can be discussed separately.",
  ],
  [
    "Who pays for the domain and hosting?",
    "For Manufacturer Starter, the client pays for the domain and hosting. For Manufacturer Business and Advanced Custom projects, WIRA covers one agreed domain and standard website hosting for the first 12 months. After that period, renewals are the client's responsibility. Sanity Free is used for the agreed product catalogue editing scope; paid CMS plans and any other paid third-party services are not included and require the client's approval and payment.",
  ],
  [
    "Will my website guarantee enquiries, sales or search rankings?",
    "No. A well-built website can improve how your business presents its products and makes it easier for buyers to contact you. Results also depend on demand, product-market fit, traffic, promotion and other factors. WIRA does not guarantee a particular number of enquiries, sales or search rankings.",
  ],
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

const STEPS: [string, string, string][] = [
  ["01", "Discovery", "Understand your business, products and objectives."],
  ["02", "Scope & proposal", "Agree deliverables, timeline and written quotation."],
  ["03", "Design & build", "Create the approved digital experience."],
  ["04", "Review", "Collect consolidated feedback and complete included revisions."],
  ["05", "Launch & handover", "Complete final payment, launch and transfer agreed access."],
];

function Details({ children }: { children: ReactNode }) {
  return (
    <details className="group border-t border-silver/15 py-4">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ivory marker:hidden [&::-webkit-details-marker]:hidden">
        <span>Full package details</span>
        <span
          aria-hidden
          className="grid h-8 w-8 flex-none place-items-center rounded-full border border-silver/25 text-lg text-silver transition-transform group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="pb-2 pt-4 text-sm leading-relaxed text-silver/80">
        {children}
      </div>
    </details>
  );
}

export function Pricing() {
  return (
    <>
      <PageHeader
        title={
          <>
            Digital solutions,{" "}
            <span className="serif font-normal text-silver">
              thoughtfully priced.
            </span>
          </>
        }
        lead="Every manufacturer has different requirements. Our engagements are shaped around clear scope, considered design and practical functionality. Choose a starting point or discuss a tailored solution."
      />

      <section
        id="packages"
        className="pb-[var(--space-section)]"
        aria-labelledby="packages-title"
      >
        <div className="wrap">
          <Reveal className="mb-12 grid gap-5 border-b border-silver/15 pb-8 lg:grid-cols-12 lg:items-end">
            <h2 id="packages-title" className="ed-h3 lg:col-span-7">
              Three starting points.
            </h2>
            <p className="ed-small lg:col-span-4 lg:col-start-9">
              All prices are starting prices. Final scope and quotation are
              confirmed in writing before work begins.
            </p>
          </Reveal>

          {/* Original boxed pricing-card layout */}
          <div className="grid items-stretch gap-5 lg:grid-cols-3">
            {PACKAGES.map((p, i) => (
              <article
                key={p.key}
                className={`grid grid-rows-[minmax(4.5rem,auto)_5.5rem_minmax(5rem,auto)_5rem_3rem_auto_1fr] rounded-[var(--radius-panel)] border p-6 sm:p-8 ${
                  i === 1
                    ? "relative border-cobalt/70 bg-cobalt/[0.07]"
                    : "border-cobalt/15 bg-deep/45"
                }`}
              >
                <h3 className="h-display min-h-[4.5rem] text-2xl sm:text-3xl">
                  {p.name}
                </h3>

                <div className="flex min-h-[5.5rem] flex-col justify-start">
                  <p className="text-sm text-silver/70">{p.priceLabel}</p>
                  <p className="mt-1 font-display text-4xl font-extrabold tracking-tight text-ivory">
                    {p.price}
                  </p>
                </div>

                <p className="mt-4 min-h-[5rem] text-sm leading-relaxed text-silver/80">
                  {p.text}
                </p>

                <div className="flex min-h-[5rem] flex-col justify-center border-y border-cobalt/15 py-3">
                  <p className="text-xs uppercase tracking-[0.14em] text-silver/70">
                    Estimated delivery
                  </p>
                  <p className="mt-2 font-display text-xl font-extrabold tracking-tight text-ivory">
                    {DELIVERY[p.key].label}
                  </p>
                </div>

                <Link
                  to="/contact"
                  className={`btn mt-0 min-h-12 w-full self-start ${
                    i === 1 ? "btn-primary" : "btn-ghost"
                  }`}
                >
                  {p.cta} <Arrow />
                </Link>

                <div
                  className={`mt-8 border-t pt-6 ${
                    i === 1
                      ? "border-cobalt/30"
                      : "border-cobalt/15"
                  }`}
                >
                  <h4 className="font-display text-sm font-bold text-ivory">
                    {p.heading}
                  </h4>

                  <ul className="mt-4 grid grid-rows-7 gap-3 text-sm text-silver/85">
                    {p.items.map((x) => (
                      <li
                        key={x}
                        className="flex min-h-9 items-start gap-3"
                      >
                        <span
                          aria-hidden
                          className="mt-[0.65em] h-px w-3 flex-none bg-cobalt"
                        />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 self-end">
                  <Details>{p.details}</Details>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="border-y border-silver/10 bg-deep/70 py-[var(--space-section)]"
        aria-labelledby="delivery-title"
      >
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <h2
              id="delivery-title"
              className="ed-h2 text-[clamp(2.2rem,4.6vw,4.2rem)]"
            >
              Estimated,{" "}
              <span className="serif font-normal text-silver">
                and honest about it.
              </span>
            </h2>
            <p className="ed-body mt-8">
              Delivery periods are estimates, not unconditional guarantees.
              These are the conditions that apply to all three packages.
            </p>
          </Reveal>

          <ol className="lg:col-span-6 lg:col-start-7">
            {DELIVERY_CONDITIONS.map((c, i) => (
              <Reveal
                as="li"
                key={c}
                delay={i * 70}
                className="grid grid-cols-[3rem_1fr] border-t border-silver/15 py-6 last:border-b"
              >
                <span className="ed-index pt-1">0{i + 1}</span>
                <p className="text-[1.02rem] leading-relaxed text-silver/90">
                  {c}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="comparison-title">
        <div className="wrap">
          <Reveal>
            <h2
              id="comparison-title"
              className="ed-h2 max-w-3xl text-[clamp(2.2rem,4.6vw,4.2rem)]"
            >
              Compare the{" "}
              <span className="serif font-normal text-silver">scope.</span>
            </h2>
          </Reveal>

          <div
            className="mt-12 overflow-x-auto"
            tabIndex={0}
            role="region"
            aria-label="Package comparison table"
          >
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Comparison of Manufacturer Starter, Manufacturer Business and
                Advanced Custom Experience
              </caption>

              <thead>
                <tr className="border-b border-silver/30">
                  <th
                    scope="col"
                    className="py-4 pr-4 font-semibold text-silver/70"
                  >
                    Included
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 font-display text-base font-extrabold text-ivory"
                  >
                    Starter
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 font-display text-base font-extrabold text-ivory"
                  >
                    Business
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-4 font-display text-base font-extrabold text-ivory"
                  >
                    Advanced
                  </th>
                </tr>
              </thead>

              <tbody>
                {PACKAGE_FEATURES.map((row, n) => (
                  <tr
                    key={row[0]}
                    className={`border-b border-silver/10 ${
                      n === 0 ? "bg-cobalt/[0.08]" : ""
                    }`}
                  >
                    <th
                      scope="row"
                      className="py-4 pr-4 font-medium text-silver/90"
                    >
                      {row[0]}
                    </th>

                    {row.slice(1).map((value, i) => (
                      <td
                        key={i}
                        className={`px-4 py-4 ${
                          n === 0
                            ? "font-semibold text-ivory"
                            : "text-silver/80"
                        }`}
                      >
                        {value}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="ed-small mt-5 max-w-4xl">
            Product listings are CMS entries and are not counted as separate
            website pages. Product variants and unusual catalogue requirements
            are defined in the project scope. Advanced page, product and
            functionality limits are confirmed in its custom quotation.
            Estimated delivery is subject to the conditions above.
          </p>
        </div>
      </section>

      <section
        className="border-t border-silver/10 pb-[var(--space-section)] pt-[var(--space-section)]"
        aria-labelledby="project-details-title"
      >
        <div className="wrap">
          <Reveal>
            <h2
              id="project-details-title"
              className="ed-h2 max-w-3xl text-[clamp(2.2rem,4.6vw,4.2rem)]"
            >
              Clear expectations.{" "}
              <span className="serif font-normal text-silver">
                No surprises.
              </span>
            </h2>
          </Reveal>

          <div className="mt-14 grid sm:grid-cols-2 sm:gap-x-14">
            {[
              [
                "Payment structure",
                "45% advance payment to begin the project. The remaining 55% is due before production launch and final handover. A working preview is provided for review before the final balance.",
              ],
              [
                "Estimated delivery",
                `Starter ${DELIVERY.starter.label}, Business ${DELIVERY.business.label}, Advanced Custom ${DELIVERY.advanced.label}. The clock starts after the advance payment, confirmed project scope and receipt of all required client materials. Delays in content, feedback or approvals may extend delivery, and additional scope may require a revised quotation and timeline.`,
              ],
              [
                "Domain and hosting",
                "For Starter, the client pays for the domain and hosting. For Business and Advanced Custom, WIRA covers one agreed domain and standard website hosting for the first 12 months. The client is responsible for renewals after that period. Paid CMS plans and other paid third-party services are excluded and require the client's approval and direct payment.",
              ],
              [
                "Revisions and changes",
                "Each round is consolidated and limited to the approved scope. Extra rounds, pages, products or new functionality are quoted separately and approved before work.",
              ],
              [
                "30-day technical support",
                "Covers bugs in delivered functionality, implementation issues, responsive/display problems and initial CMS access guidance. It excludes new features, redesigns and third-party failures outside WIRA's control.",
              ],
              [
                "After-launch maintenance",
                "Ongoing maintenance is optional and separately agreed. It is not required to complete a project. New features and substantial content work are separately quoted.",
              ],
            ].map(([title, body]) => (
              <Reveal
                key={title}
                as="article"
                className="border-t border-silver/15 py-8"
              >
                <h3 className="font-display text-xl font-extrabold tracking-tight text-ivory">
                  {title}
                </h3>
                <p className="ed-small mt-3 !text-silver/80">{body}</p>
              </Reveal>
            ))}
          </div>

          <p className="ed-small mt-6 border-t border-silver/15 pt-6">
            All prices are starting prices. Final pricing depends on project
            requirements, content, functionality and agreed scope. A written
            quotation will be provided before work begins.
          </p>
        </div>
      </section>

      <section
        className="border-y border-silver/10 bg-deep/70 py-[var(--space-section)]"
        aria-labelledby="process-title"
      >
        <div className="wrap">
          <Reveal>
            <h2
              id="process-title"
              className="ed-h2 max-w-4xl text-[clamp(2.2rem,4.6vw,4.2rem)]"
            >
              A clear path from first conversation to{" "}
              <span className="serif font-normal text-silver">launch.</span>
            </h2>
          </Reveal>

          <ol className="mt-14 grid border-t border-silver/20 md:grid-cols-5">
            {STEPS.map(([n, title, body]) => (
              <li
                key={n}
                className="border-b border-silver/10 py-7 md:border-b-0 md:border-r md:border-silver/10 md:px-5 md:first:pl-0 md:last:border-r-0"
              >
                <span className="ed-index">{n}</span>
                <h3 className="mt-4 font-display text-lg font-extrabold text-ivory">
                  {title}
                </h3>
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
              <h2
                id="faq-title"
                className="ed-h2 text-[clamp(2.2rem,4.2vw,3.8rem)]"
              >
                Good questions deserve{" "}
                <span className="serif font-normal text-silver">
                  clear answers.
                </span>
              </h2>

              <p className="ed-small mt-6">
                Still unsure which route is right for your business? Tell us
                what you need and we'll discuss the scope honestly.
              </p>

              <Link to="/contact" className="btn btn-ghost mt-7">
                Ask WIRA <Arrow />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-3">
            {PACKAGE_FAQ.map(([q, a], i) => (
              <details
                key={q}
                className="group border-t border-silver/15 py-5"
              >
                <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-5 text-left font-display text-base font-bold text-ivory marker:hidden [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="ed-index mr-3 font-normal">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {q}
                  </span>
                  <span
                    aria-hidden
                    className="text-xl text-silver transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>

                <p className="max-w-2xl pb-2 pl-9 pt-4 text-sm leading-relaxed text-silver/80">
                  {a}
                </p>
              </details>
            ))}

            <div className="border-t border-silver/15" />
          </div>
        </div>
      </section>

      <section className="pb-[var(--space-section)]">
        <div className="wrap border-t border-silver/20 pt-14">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 className="ed-h2 text-[clamp(2.4rem,5.4vw,5rem)] lg:col-span-8">
              Have a bigger vision for your business?
            </h2>

            <div className="lg:col-span-4">
              <p className="ed-body">
                Let's discuss what your manufacturer needs and shape a solution
                around it.
              </p>

              <Link to="/contact" className="btn btn-primary mt-8">
                Discuss Your Project <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
