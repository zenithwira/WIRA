import { useRef, useState } from "react";
import { IMG } from "../assets";
import { CapabilityVisual } from "../components/Previews";
import { CAPABILITIES, PROJECT_TYPES } from "../data";
import { Arrow, CONTACT, Ext, Link, Mark, Reveal } from "../lib";
import { Approach } from "./Home";
import { ForzaFeature, KorvenFeature, MeridianFeature } from "../components/Showcase";

export function PageHeader({ title, lead, image }: { title: React.ReactNode; lead?: string; image?: string }) {
  return (
    <header className="relative overflow-hidden pb-16 pt-[calc(var(--nav-h)+5rem)] sm:pb-24 sm:pt-[calc(var(--nav-h)+8rem)]">
      <div aria-hidden className="absolute inset-0 -z-10">
        {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-[0.16] [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" />}
        <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_80%_at_80%_0%,#000,transparent)]" />
        <div className="page-hero-mark absolute -right-[10%] top-[8%] hidden h-[80%] w-[46%] sm:block"><Mark className="h-full w-full" /></div>
      </div>
      <div className="wrap relative z-10">
        <Reveal as="h1" className="ed-display max-w-[17ch] text-[clamp(2.7rem,8vw,8rem)]">
          {title}
        </Reveal>
        {lead && (
          <Reveal delay={160} className="mt-10 grid lg:mt-16 lg:grid-cols-12">
            <p className="ed-body lg:col-span-5 lg:col-start-8">{lead}</p>
          </Reveal>
        )}
      </div>
    </header>
  );
}

/* ------------------------------ WORK ------------------------------ */
export function Work() {
  return (
    <>
      <PageHeader
        title={
          <>
            Three websites. <span className="serif font-normal text-silver">Built to be explored.</span>
          </>
        }
        lead="Manufacturing websites designed and built by WIRA, together with the product experiences inside them. Each one is live — open it and use it."
      />
      <section className="pb-[var(--space-section)]" aria-label="Projects">
        <div className="wrap space-y-[clamp(5rem,9vw,9rem)]">
          <MeridianFeature full level={2} />
          <ForzaFeature full level={2} />
          <KorvenFeature full level={2} />
          <Reveal className="work-sep flex flex-col items-start justify-between gap-6 pt-12 sm:flex-row sm:items-center">
            <p className="ed-h3 max-w-xl">Want to try the customizers yourself?</p>
            <Link to="/lab" className="btn btn-ghost">
              Open the interactive experiences <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* --------------------------- CAPABILITIES --------------------------- */
export function CapabilitiesPage() {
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

/* ------------------------------ ABOUT ------------------------------ */
const THINKING = [
  { n: "I", t: "Clarity before decoration.", d: "A business can have excellent products and still struggle to be understood online. When buyers can't quickly see what is made, what is possible and how to start a conversation, good products lose to better presentation. Our first job is to remove that friction." },
  { n: "II", t: "Interaction that explains.", d: "We're drawn to interactive technology where it genuinely helps: a configurator that lets a buyer try options, a catalogue that is pleasant to browse on a phone, a story that unfolds as you scroll. If an interaction doesn't make something clearer, it doesn't ship." },
  { n: "III", t: "Craft you can feel.", d: "Typography, spacing, motion and detail are treated as part of the message. A website is often the first impression a serious buyer gets, and it should feel as considered as the business behind it." },
];
const STANDARDS = [
  ["Accessible", "Semantic structure, visible focus states and keyboard-operable interactions."],
  ["Responsive", "Designed for narrow phones and wide screens, not scaled down from one of them."],
  ["Respectful motion", "Animation supports the story and steps aside for visitors who prefer reduced motion."],
  ["Fast by default", "Optimised imagery, lazy loading and restrained scripts."],
  ["Honest", "Concept projects are presented as concepts, not as client work. No invented clients, results or credentials."],
  ["Documented handover", "A finished website with a clear handover, so the business can run it with confidence."],
];
export function About() {
  return (
    <>
      <PageHeader
        image={IMG.archGlass}
        title={
          <>
            Good digital experiences help people <span className="serif font-normal text-silver">understand</span> a business — and act.
          </>
        }
      />
      <section className="pb-[var(--space-section)]" aria-label="Introduction">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-5">
            <p className="serif text-[clamp(1.6rem,2.8vw,2.4rem)] leading-snug text-ivory/95">“We'd rather show you real, working things than tell you stories.”</p>
          </Reveal>
          <Reveal delay={100} className="space-y-6 lg:col-span-5 lg:col-start-8">
            <p className="ed-body">WIRA is a digital studio focused on closing the gap between what a business makes and what its buyers understand. We design and build websites and interactive experiences that make products, capabilities and information clear.</p>
            <p className="ed-body">WIRA is building its reputation one carefully made project at a time.</p>
            <Link to="/work" className="ed-textlink">
              See the work <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-silver/10 bg-deep/70 py-[var(--space-section)]" aria-labelledby="think-title">
        <div className="wrap">
          <Reveal as="h2" id="think-title" className="ed-h2 max-w-3xl">
            How we <span className="serif font-normal text-silver">think.</span>
          </Reveal>
          <div className="mt-16 grid gap-x-12 lg:mt-24 lg:grid-cols-3">
            {THINKING.map((t, i) => (
              <Reveal key={t.n} delay={i * 90} className="border-t border-silver/20 py-8 lg:py-10">
                <span className="serif text-5xl text-[color:var(--accent-text)]">{t.n}</span>
                <h3 className="ed-h3 mt-8 text-[clamp(1.6rem,2.3vw,2.1rem)]">{t.t}</h3>
                <p className="ed-small mt-5 !text-silver/85">{t.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[var(--space-section)]" aria-labelledby="std-title">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal as="h2" id="std-title" className="ed-h2 text-[clamp(2.4rem,5vw,4.6rem)]">
              The standards we <span className="serif text-silver">hold.</span>
            </Reveal>
            <Reveal mask className="mt-12 hidden lg:block">
              <div className="overflow-hidden border border-silver/15">
                <img src={IMG.materialMetal} alt="Precision-machined metal components in a dark studio" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
              </div>
            </Reveal>
          </div>
          <ul className="lg:col-span-7">
            {STANDARDS.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 40} className="grid gap-2 border-t border-silver/15 py-7 sm:grid-cols-[14rem_1fr] sm:gap-8 last:border-b">
                <h3 className="font-display text-xl font-extrabold text-ivory">{t}</h3>
                <p className="ed-small !text-silver/85">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <Approach />
      <section className="pb-[var(--space-section)]">
        <div className="wrap">
          <Reveal className="flex flex-col items-start justify-between gap-6 border-t border-silver/15 pt-14 sm:flex-row sm:items-center">
            <p className="ed-h3 max-w-xl">Let's talk about what your business needs to say.</p>
            <Link to="/contact" className="btn btn-primary">
              Start a Project <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

/* ----------------------------- CONTACT ----------------------------- */
type Form = { name: string; business: string; email: string; whatsapp: string; website: string; industry: string; type: string; package: string; budget: string; message: string };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function validate(v: Form) {
  const e: Partial<Record<keyof Form, string>> = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "That email address doesn't look right — check for a typo.";
  if (!v.industry) e.industry = "Please choose your industry.";
  if (!v.type) e.type = "Please choose the closest project type.";
  if (v.message.trim().length < 20) e.message = `Please describe your project in a little more detail (${Math.max(0, 20 - v.message.trim().length)} more characters).`;
  return e;
}
const compose = (v: Form) =>
  `Hello WIRA,\n\nMy name is ${v.name.trim()}${v.business.trim() ? `, and I’m reaching out on behalf of ${v.business.trim()}` : ""}.\nEmail: ${v.email.trim()}\n${v.whatsapp.trim() ? `WhatsApp: ${v.whatsapp.trim()}\n` : ""}${v.website.trim() ? `Current website: ${v.website.trim()}\n` : ""}Industry: ${v.industry}\nService required: ${v.type}\n${v.package ? `Preferred package: ${v.package}\n` : ""}${v.budget ? `Estimated budget: ${v.budget}\n` : ""}\nProject details:\n${v.message.trim()}\n\nI look forward to hearing from you.\n\nBest regards,\n${v.name.trim()}`;

function takePrefill() {
  try {
    const t = sessionStorage.getItem("wira-prefill");
    if (t) sessionStorage.removeItem("wira-prefill");
    return t ?? "";
  } catch {
    return "";
  }
}

function EnquiryForm() {
  const [v, setV] = useState<Form>(() => {
    const pre = takePrefill();
    return { name: "", business: "", email: "", whatsapp: "", website: "", industry: "", type: pre ? "Interactive product experience" : "", package: "", budget: "", message: pre ? `I'd like to discuss a build like this:\n\n${pre}` : "" };
  });
  const [err, setErr] = useState<Partial<Record<keyof Form, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Form, boolean>>>({});
  const [done, setDone] = useState<null | "email" | "whatsapp">(null);
  const [copied, setCopied] = useState(false);
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [privacyError, setPrivacyError] = useState(false);
  const ref = useRef<HTMLFormElement>(null);

  const change = (k: keyof Form, val: string) => {
    const nv = { ...v, [k]: val };
    setV(nv);
    if (touched[k] || err[k]) setErr((o) => ({ ...o, [k]: validate(nv)[k] }));
  };
  const blur = (k: keyof Form) => {
    setTouched((o) => ({ ...o, [k]: true }));
    setErr((o) => ({ ...o, [k]: validate(v)[k] }));
  };
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === "whatsapp" ? "whatsapp" : "email";
    const errs = validate(v);
    setErr(errs);
    setTouched({ name: true, business: true, email: true, whatsapp: true, website: true, industry: true, type: true, package: true, budget: true, message: true });
    const first = (["name", "business", "email", "whatsapp", "website", "industry", "type", "package", "budget", "message"] as const).find((k) => errs[k]);
    if (first) {
      (ref.current?.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus();
      return;
    }
    if (!privacyAccepted) {
      setPrivacyError(true);
      (ref.current?.querySelector("#f-privacy") as HTMLElement | null)?.focus();
      return;
    }
    setPrivacyError(false);
    const body = compose(v);
    if (via === "email") {
      const subj = encodeURIComponent(`Project enquiry — ${v.business.trim() || v.name.trim()}`);
      const mailto = `${CONTACT.mailto}?subject=${subj}&body=${encodeURIComponent(body)}`;
      const anchor = document.createElement("a");
      anchor.href = mailto;
      anchor.target = "_self";
      anchor.rel = "noopener";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
    } else window.open(`${CONTACT.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener,noreferrer");
    setDone(via);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(compose(v));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };
  const inp = (k: keyof Form) =>
    `mt-2 w-full rounded-[var(--radius-wira)] border bg-noir/70 px-4 py-3.5 text-[0.98rem] text-ivory placeholder:text-silver/40 outline-none transition-colors focus:border-silver focus:ring-2 focus:ring-cobalt/60 ${err[k] ? "border-[#E58A8A]" : "border-silver/25 hover:border-silver/50"}`;
  const lbl = "mono text-[0.7rem] uppercase tracking-[0.18em] text-silver";
  const props = (k: keyof Form) => ({ name: k, id: `f-${k}`, value: v[k], "aria-invalid": err[k] ? (true as const) : undefined, "aria-describedby": err[k] ? `e-${k}` : undefined, onBlur: () => blur(k) });
  const Err = ({ k }: { k: keyof Form }) =>
    err[k] ? (
      <p id={`e-${k}`} className="mt-2 flex gap-2 text-sm text-[#F0A3A3]">
        <span aria-hidden>▲</span>
        {err[k]}
      </p>
    ) : null;

  return (
    <form ref={ref} onSubmit={submit} noValidate aria-label="Project enquiry composer" className="rounded-[4px] border border-silver/20 bg-deep/70 p-5 sm:p-10">
      <div className="mb-7 border-l-2 border-cobalt bg-navy/40 px-4 py-3 text-sm text-silver/90">
        <strong className="font-semibold text-ivory">How this works:</strong> This form prepares your enquiry in your email app or WhatsApp. WIRA does not automatically receive or store it; it is sent only when you press send in that app.
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={lbl}>Name <span aria-hidden className="text-[color:var(--accent-text)]">*</span></label>
          <input type="text" autoComplete="name" placeholder="Your name" required {...props("name")} onChange={(e) => change("name", e.target.value)} className={inp("name")} />
          <Err k="name" />
        </div>
        <div>
          <label htmlFor="f-business" className={lbl}>Business name</label>
          <input type="text" autoComplete="organization" placeholder="Optional" {...props("business")} onChange={(e) => change("business", e.target.value)} className={inp("business")} />
        </div>
        <div>
          <label htmlFor="f-email" className={lbl}>Email <span aria-hidden className="text-[color:var(--accent-text)]">*</span></label>
          <input type="email" inputMode="email" autoComplete="email" placeholder="you@company.com" required {...props("email")} onChange={(e) => change("email", e.target.value)} className={inp("email")} />
          <Err k="email" />
        </div>
        <div>
          <label htmlFor="f-whatsapp" className={lbl}>WhatsApp number</label>
          <input type="tel" autoComplete="tel" placeholder="Optional, include country code" {...props("whatsapp")} onChange={(e) => change("whatsapp", e.target.value)} className={inp("whatsapp")} />
        </div>
        <div>
          <label htmlFor="f-website" className={lbl}>Current website</label>
          <input type="url" autoComplete="url" placeholder="https://example.com (optional)" {...props("website")} onChange={(e) => change("website", e.target.value)} className={inp("website")} />
        </div>
        <div>
          <label htmlFor="f-industry" className={lbl}>Industry <span aria-hidden className="text-[color:var(--accent-text)]">*</span></label>
          <select required {...props("industry")} onChange={(e) => change("industry", e.target.value)} className={inp("industry")}>
            <option value="">Select your industry…</option>
            {["Sportswear & apparel", "Sports equipment", "Manufacturing", "Other"].map((item) => <option key={item} value={item} className="bg-noir">{item}</option>)}
          </select>
          <Err k="industry" />
        </div>
        <div>
          <label htmlFor="f-type" className={lbl}>Service required <span aria-hidden className="text-[color:var(--accent-text)]">*</span></label>
          <select required {...props("type")} onChange={(e) => change("type", e.target.value)} className={inp("type")}>
            <option value="">Select one…</option>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t} className="bg-noir">{t}</option>
            ))}
          </select>
          <Err k="type" />
        </div>
        <div>
          <label htmlFor="f-package" className={lbl}>Preferred package</label>
          <select {...props("package")} onChange={(e) => change("package", e.target.value)} className={inp("package")}>
            <option value="">Not sure yet</option>
            {["Manufacturer Starter", "Manufacturer Business", "Advanced Custom Experience"].map((item) => <option key={item} value={item} className="bg-noir">{item}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="f-budget" className={lbl}>Estimated budget</label>
          <select {...props("budget")} onChange={(e) => change("budget", e.target.value)} className={inp("budget")}>
            <option value="">Not decided yet</option>
            {["Under PKR 40,000", "PKR 40,000–80,000", "PKR 80,000–150,000", "PKR 150,000+"].map((item) => <option key={item} value={item} className="bg-noir">{item}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-message" className={lbl}>Project description <span aria-hidden className="text-[color:var(--accent-text)]">*</span></label>
          <textarea rows={6} placeholder="What does your business make, and what should the website help people do?" required {...props("message")} onChange={(e) => change("message", e.target.value)} className={`${inp("message")} resize-y`} />
          <Err k="message" />
        </div>
      </div>
      <div className="mt-6">
        <label htmlFor="f-privacy" className="flex items-start gap-3 text-sm text-silver/80">
          <input id="f-privacy" type="checkbox" checked={privacyAccepted} onChange={(e) => { setPrivacyAccepted(e.target.checked); if (e.target.checked) setPrivacyError(false); }} className="mt-1 h-4 w-4 accent-[#3153CE]" />
          <span>I agree that WIRA may use the details in this enquiry to respond to my request. Read the <Link to="/legal#privacy" className="link-line">Privacy Policy</Link>. <span className="text-cobalt">*</span></span>
        </label>
        {privacyError && <p className="mt-2 text-sm text-[#F0A3A3]" role="alert">Please review and accept the privacy notice before preparing your enquiry.</p>}
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button type="submit" value="email" className="btn btn-primary">Prepare email</button>
        <button type="submit" value="whatsapp" className="btn btn-ghost">Prepare WhatsApp message</button>
      </div>
      <div aria-live="polite" className="mt-6">
        {done && (
          <div className="border border-silver/25 bg-navy/40 p-5 text-sm text-silver/90">
            <p className="font-semibold text-ivory">{done === "email" ? "Your email app should be opening with your enquiry ready." : "WhatsApp should be opening with your enquiry ready."}</p>
            <p className="mt-2">
              This is a prepared message — it has <strong>not</strong> been sent until you press send. If nothing opened, copy the enquiry, or contact us directly at{" "}
              <a href={CONTACT.mailto} className="link-line">{CONTACT.email}</a> or{" "}
              <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="link-line">WhatsApp {CONTACT.phoneDisplay}</a>.
            </p>
            <button type="button" className="btn btn-ghost btn-sm mt-4" onClick={copy}>{copied ? "Copied ✓" : "Copy enquiry text"}</button>
          </div>
        )}
      </div>
    </form>
  );
}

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
