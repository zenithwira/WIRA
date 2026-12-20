import { useEffect } from "react";
import { Link, Reveal } from "../lib";
import { PageHeader } from "./Pages";

const PRIVACY: [string, string][] = [
  ["Information you provide", "If you contact WIRA by email, WhatsApp or the website enquiry composer, you may provide your name, company, email address, phone number, website, industry, project requirements, budget range and other information you choose to include."],
  ["How information is used", "Information is used to understand and respond to enquiries, discuss project scope, prepare quotations, communicate about agreed work and maintain necessary business records. WIRA should not use enquiry details for unrelated marketing without an appropriate basis and, where required, your consent."],
  ["How enquiries are transmitted", "The current website enquiry composer prepares a message in your own email application or WhatsApp. It does not automatically submit the information to a WIRA server or CRM. The information is transmitted only when you choose to send the prepared message through that third-party service. Their own privacy terms and data practices also apply."],
  ["Sharing and service providers", "WIRA does not intend to sell personal information. Information may be handled by communication, hosting or project service providers when necessary to operate the website or respond to you. Any future form backend, analytics or CRM integration must be reflected in this policy before it is enabled."],
  ["Retention and security", "Information should be retained only for as long as reasonably needed to respond to an enquiry, perform an agreed project, meet legitimate record-keeping needs or comply with applicable requirements. Reasonable safeguards should be used, but no internet transmission or storage method can be guaranteed completely secure."],
  ["Your requests", "You may contact WIRA to request access to, correction of or deletion of information you have provided, subject to applicable legal and record-keeping requirements. If you sent information through email or WhatsApp, you may also need to manage copies held in those services."],
  ["Cookies and analytics", "WIRA's current website does not use advertising cookies or analytics. If analytics, tracking, embedded third-party content or other non-essential storage is introduced, this policy and any required consent controls will be updated before activation."],
  ["Contact", "For privacy questions, contact WIRA at zenithwira@gmail.com or +92 306 1522885."],
];

const TERMS: [string, string][] = [
  ["Written project scope", "Each engagement should begin with a written proposal or agreement describing deliverables, exclusions, package limits, price, estimated timeline, revision rounds, responsibilities and any third-party services. Work outside the approved scope requires a separate quotation and approval."],
  ["Pricing and quotations", "Published package prices are starting prices, not automatic fixed quotations. Final fees depend on the agreed requirements. A written quotation should be accepted before work begins."],
  ["Payment", "The standard payment structure is 45% advance to begin and 55% before production launch and final handover. The accepted project proposal states the exact amounts, payment recipient and due dates. Any applicable taxes or payment-provider charges are disclosed in advance."],
  ["Timeline and client responsibilities", "Estimated delivery depends on the package: 7 calendar days for Manufacturer Starter, 10 calendar days for Manufacturer Business and 14 calendar days for Advanced Custom Experience. These are estimates, not unconditional guarantees. The delivery period begins only after the advance payment has been received, the project scope has been confirmed and all required client materials have been received. The client is responsible for supplying accurate company information, product facts, images, approvals and timely feedback. Delays in content, feedback, approvals or other required information may extend the timeline, and additional scope or features may require a revised quotation and a revised timeline."],
  ["Revisions and additional work", "Starter includes one, Business two and Advanced three consolidated revision rounds, subject to the accepted scope. WIRA implementation bugs are corrected without counting as revisions. Additional rounds, new pages, extra products, redesigns or new functionality require a separate quotation and approval."],
  ["Content and factual claims", "The client is responsible for verifying factual business claims, product specifications, certifications, export figures, customer references and other supplied information before publication. WIRA will not knowingly invent or misrepresent these details."],
  ["Ownership and third-party services", "The project proposal identifies ownership and permitted use of the agreed deliverables, source files, licences, fonts, imagery and third-party components, and when any transfer takes effect. For Manufacturer Starter, the client pays for the domain and hosting. For Manufacturer Business and Advanced Custom, WIRA covers one agreed domain and standard website hosting for the first 12 months; the client is responsible for renewals after that period. Sanity Free is used only for the agreed product catalogue editing scope. Paid CMS plans and other paid third-party services are excluded unless separately approved and paid for by the client. Provider outages, policy changes or failures outside WIRA's control are not WIRA implementation bugs."],
  ["Launch and handover", "The production launch and final handover are planned after the agreed balance is paid and the client has approved the content and preview. Access credentials should be transferred securely, and the client should maintain control of accounts registered in its own name."],
  ["Support and maintenance", "Each package includes 30 days of technical bug-fix support for the delivered functionality, implementation issues, responsive/display problems and initial CMS access guidance. New features, redesign, new pages, content management, ongoing SEO and third-party failures are excluded. Ongoing maintenance is optional and requires a separate agreement."],
  ["Cancellation, refunds and disputes", "Cancellation, work completed to date, expenses, refunds, dispute handling and governing law are addressed in the signed project agreement. Applicable consumer and other mandatory legal rights remain unaffected."],
  ["No guaranteed commercial results", "WIRA does not guarantee a specific number of leads, enquiries, sales, search rankings or revenue. Website performance depends on factors outside WIRA's control, including market demand, product quality, traffic and promotion."],
  ["Contact and updates", "Questions about a project agreement or these terms may be directed to zenithwira@gmail.com. The applicable contracting party and effective date are identified in the accepted project agreement."],
];


function LegalDoc({ id, title, items, index }: { id: "privacy" | "terms"; title: React.ReactNode; items: [string, string][]; index: string }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-silver/10 py-[var(--space-section)] odd:bg-deep/70" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <Reveal as="h2" id={`${id}-title`} className="ed-display text-[clamp(3rem,9.2vw,9rem)]">
          {title}
        </Reveal>
        <div className="mt-14 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-12">
          <nav aria-label={`${index} sections`} className="hidden lg:col-span-3 lg:block">
            <ol className="sticky top-28 space-y-1 border-l border-silver/15">
              {items.map(([t], i) => (
                <li key={t}>
                  <a href={`#${id}-${i + 1}`} className="flex min-h-9 items-baseline gap-3 py-1 pl-4 text-[0.82rem] leading-snug text-silver/65 transition-colors hover:text-ivory">
                    <span className="mono text-[0.68rem] text-silver/45">{String(i + 1).padStart(2, "0")}</span>
                    {t}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="legal-body lg:col-span-8 lg:col-start-5">
            {items.map(([t, body], i) => (
              <article key={t} id={`${id}-${i + 1}`} className="scroll-mt-24 grid gap-x-8 gap-y-3 border-t border-silver/15 py-9 sm:grid-cols-[3.5rem_1fr] sm:py-11">
                <span className="ed-index pt-2">{String(i + 1).padStart(2, "0")}</span>
                <div className="max-w-[var(--legal-w)]">
                  <h3 className="font-display text-[clamp(1.35rem,2.2vw,1.85rem)] font-extrabold leading-tight tracking-tight text-ivory">{t}</h3>
                  <p className="mt-4 text-[1.02rem] leading-[1.85] text-silver/85">{body}</p>
                </div>
              </article>
            ))}
            <div className="border-t border-silver/15" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Legal() {
  // Direct navigation to /legal#terms (or /terms, /privacy): scroll once the page has rendered.
  useEffect(() => {
    const fromPath = window.location.pathname.replace(/\/+$/, "").slice(1);
    const id = window.location.hash.slice(1) || (fromPath === "terms" || fromPath === "privacy" ? fromPath : "");
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView(), 650);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <PageHeader
        title={
          <>
            Legal & policies. <span className="serif font-normal text-silver">Clear by design.</span>
          </>
        }
        lead="How WIRA handles project enquiries, and the terms that guide our working relationships."
      />
      <div className="wrap -mt-6 mb-[var(--space-section)] flex flex-wrap gap-x-10 gap-y-2 border-t border-silver/15 pt-4">
        <a href="#privacy" className="ed-textlink">Privacy Policy</a>
        <a href="#terms" className="ed-textlink">Terms & Conditions</a>
      </div>
      <LegalDoc id="privacy" index="Privacy Policy" title={<>Privacy <span className="serif font-normal text-silver">Policy.</span></>} items={PRIVACY} />
      <LegalDoc id="terms" index="Terms & Conditions" title={<>Terms & <span className="serif font-normal text-silver">Conditions.</span></>} items={TERMS} />
      <section className="pb-[var(--space-section)]">
        <div className="wrap border-t border-silver/15 pt-8 text-sm text-silver/70">
          <p>For questions about these policies, contact WIRA.</p>
          <p className="mt-3"><Link to="/contact" className="link-line">Contact WIRA</Link></p>
        </div>
      </section>
    </>
  );
}
