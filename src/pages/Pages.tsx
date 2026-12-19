import { useRef, useState } from "react";
import { IMG } from "../assets";
import { CapabilityVisual } from "../components/Previews";
import { CAPABILITIES, PROJECTS, PROJECT_TYPES, type Project } from "../data";
import { Arrow, CONTACT, Ext, Link, Mark, Reveal } from "../lib";
import { Approach } from "./Home";

function PageHeader({ title, lead, image }: { title: React.ReactNode; lead?: string; image?: string }) {
  return (
    <header className="page-hero relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-[calc(var(--nav-h)+5rem)] sm:pb-24 sm:pt-[calc(var(--nav-h)+6rem)]">
      <div aria-hidden className="absolute inset-0 -z-10">
        {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-[0.22]" />}
        <div className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(70%_80%_at_75%_20%,#000,transparent)]" />
        <div className="absolute -right-[10%] -top-[30%] h-[120%] w-[60%] rounded-full bg-navy/60 blur-[120px]" />
        <div className="page-hero-mark absolute -right-[8%] top-[12%] h-[72%] w-[52%]"><Mark className="h-full w-full" /></div>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-noir to-transparent" />
      </div>
      <div className="wrap relative z-10">
        <Reveal as="h1" className="h-display max-w-5xl text-balance text-[clamp(2.4rem,6.6vw,5.8rem)]">
          {title}
        </Reveal>
        {lead && (
          <Reveal delay={160}>
            <p className="lead mt-8">{lead}</p>
          </Reveal>
        )}
      </div>
    </header>
  );
}

function Links({ p }: { p: Project }) {
  return (
    <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary">
        Explore Live Website <Ext />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
      <a href={p.loom} target="_blank" rel="noreferrer" className="btn btn-ghost">
        Watch Project Walkthrough <Ext />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  );
}

/* ------------------------------ WORK ------------------------------ */
export function Work() {
  const [m, f] = PROJECTS;
  return (
    <>
      <PageHeader
        title={
          <>
            Two live websites. <span className="serif font-normal text-silver">Built to be explored.</span>
          </>
        }
        lead="Explore two WIRA-built manufacturing demonstrations, including their product and customization experiences."
      />

      {/* Meridian — stacked, screenshot first */}
      <section className="pb-[var(--space-section)]" aria-labelledby="p-meridian">
        <div className="wrap">
          <Reveal mask>
            <a href={m.live} target="_blank" rel="noreferrer" className="group relative block overflow-hidden rounded-[var(--radius-panel)] border border-silver/15 shadow-[var(--shadow-panel)]" aria-label={`Open the live ${m.name} website (opens in a new tab)`}>
              <img src={m.image} alt={m.imageAlt} width={1200} height={750} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover object-top transition-transform duration-[1400ms] ease-[var(--ease-wira)] group-hover:scale-[1.02] lg:aspect-[16/8]" />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-sm bg-cobalt px-4 py-2.5 text-xs font-bold text-white shadow-lg">
                Visit live site <Ext />
              </span>
            </a>
          </Reveal>
          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal as="h2" id="p-meridian" className="h-display text-[clamp(2rem,4vw,3.4rem)]">
                {m.name}
              </Reveal>
              <Reveal delay={100}>
                <p className="mt-6 text-[1.02rem] leading-relaxed text-silver/90">{m.blurb}</p>
                <Links p={m} />
              </Reveal>
            </div>
            <Reveal delay={140} className="lg:col-span-7">
              <h3 className="font-display text-xl font-extrabold text-ivory">What the customization experience does</h3>
              <ul className="mt-6 grid gap-px overflow-hidden rounded-[var(--radius-panel)] border border-silver/15 bg-silver/10 sm:grid-cols-2">
                {m.highlights.map((h, i) => (
                  <li key={h} className="bg-noir p-6">
                    <span className="mono text-xs tracking-[0.2em] text-cobalt">0{i + 1}</span>
                    <p className="mt-3 text-sm text-silver/90">{h}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-silver/70">
                A working recreation of the garment customization is on the home page —{" "}
                <Link to="/lab" className="link-line">
                  try it
                </Link>
                .
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FORZA — split, numbered specification path */}
      <section className="border-t border-silver/10 bg-deep/60 py-[var(--space-section)]" aria-labelledby="p-forza">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:order-1">
            <div className="lg:sticky lg:top-28">
              <Reveal as="h2" id="p-forza" className="h-display text-[clamp(2rem,4vw,3.4rem)]">
                {f.name}
              </Reveal>
              <Reveal delay={100}>
                <p className="mt-6 text-[1.02rem] leading-relaxed text-silver/90">{f.blurb}</p>
                <Links p={f} />
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-7 lg:order-2">
            <Reveal mask>
              <a href={f.live} target="_blank" rel="noreferrer" className="group relative block overflow-hidden rounded-[var(--radius-panel)] border border-silver/15 shadow-[var(--shadow-panel)]" aria-label={`Open the live ${f.name} website (opens in a new tab)`}>
                <img src={f.image} alt={f.imageAlt} width={1200} height={750} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-wira)] group-hover:scale-[1.03]" />
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-sm bg-cobalt px-4 py-2.5 text-xs font-bold text-white shadow-lg">
                  Visit live site <Ext />
                </span>
              </a>
            </Reveal>
            <ol className="mt-12 border-t border-silver/15">
              {f.highlights.map((h, i) => (
                <Reveal as="li" key={h} delay={i * 40} className="flex items-baseline gap-6 border-b border-silver/15 py-5">
                  <span className="mono text-xs tracking-[0.2em] text-cobalt">0{i + 1}</span>
                  <span className="text-silver/90">{h}</span>
                </Reveal>
              ))}
            </ol>
            <p className="mt-6 text-sm text-silver/70">
              Try the football customizer on the home page —{" "}
              <Link to="/lab" className="link-line">open it</Link>.
            </p>
          </div>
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
                <div className="overflow-hidden rounded-[var(--radius-panel)] border border-silver/15 shadow-[var(--shadow-panel)]">
                  <CapabilityVisual id={c.id} className="aspect-[16/10]" />
                </div>
              </Reveal>
              <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
                <Reveal>
                  <span className="mono text-xs tracking-[0.22em] text-cobalt">{c.n}</span>
                  <h2 className="h-display mt-4 text-[clamp(1.9rem,3.6vw,3.2rem)]">{c.title}</h2>
                  <p className="mt-4 text-silver/85">{c.short}</p>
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
            <p className="h-display max-w-xl text-[clamp(1.6rem,3vw,2.4rem)]">Have a product that deserves better presentation?</p>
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
  ["Honest", "Demonstration projects are labelled as demonstrations. No invented clients, results or credentials."],
  ["Documented handover", "A finished website with a clear handover, so the business can run it with confidence."],
];
export function About() {
  return (
    <>
      <section className="page-hero relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-[calc(var(--nav-h)+5rem)] sm:pb-24">
        <div aria-hidden className="absolute inset-0 -z-10">
          <img src={IMG.archGlass} alt="" className="absolute inset-x-0 top-0 h-[75%] w-full object-cover opacity-[0.28] [mask-image:linear-gradient(to_bottom,#000,transparent)]" />
          <div className="absolute -right-[10%] top-0 h-[80%] w-[50%] rounded-full bg-navy/60 blur-[120px]" />
          <div className="page-hero-mark absolute -right-[8%] top-[12%] h-[72%] w-[52%]"><Mark className="h-full w-full" /></div>
        </div>
        <div className="wrap">
          <Reveal as="h1" className="h-section mt-10 max-w-5xl text-balance sm:mt-16">
            Good digital experiences help people <span className="serif text-silver">understand</span> a business — and act.
          </Reveal>
          <div className="mt-20 grid gap-12 lg:grid-cols-12 lg:gap-20">
            <Reveal className="lg:col-span-5">
              <p className="serif text-[clamp(1.5rem,2.6vw,2.2rem)] leading-snug text-ivory/95">“We'd rather show you real, working things than tell you stories.”</p>
            </Reveal>
            <Reveal delay={100} className="space-y-6 text-[1.05rem] leading-relaxed text-silver/90 lg:col-span-6 lg:col-start-7">
              <p>WIRA is a digital studio focused on closing the gap between what a business makes and what its buyers understand. We design and build websites and interactive experiences that make products, capabilities and information clear.</p>
              <p>WIRA is building its reputation one carefully made project at a time.</p>
              <Link to="/work" className="link-line inline-block font-semibold">
                See the work
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-silver/10 bg-deep/60 py-[var(--space-section)]" aria-labelledby="think-title">
        <div className="wrap">
          <Reveal as="h2" id="think-title" className="h-section max-w-3xl">
            How we <span className="serif text-silver">think.</span>
          </Reveal>
          <div className="mt-16 grid gap-px overflow-hidden rounded-[var(--radius-panel)] border border-silver/15 bg-silver/10 lg:grid-cols-3">
            {THINKING.map((t, i) => (
              <Reveal key={t.n} delay={i * 90} className="bg-noir p-8 sm:p-10">
                <span className="serif text-6xl text-cobalt">{t.n}</span>
                <h3 className="mt-6 font-display text-2xl font-extrabold tracking-tight text-ivory">{t.t}</h3>
                <p className="mt-4 text-sm leading-relaxed text-silver/85">{t.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-[var(--space-section)]" aria-labelledby="std-title">
        <div className="wrap grid gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal as="h2" id="std-title" className="h-section">
              The standards we <span className="serif text-silver">hold.</span>
            </Reveal>
            <Reveal mask className="mt-12 hidden lg:block">
              <div className="overflow-hidden rounded-[var(--radius-panel)] border border-silver/15">
                <img src={IMG.materialMetal} alt="Precision-machined metal components in a dark studio" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
              </div>
            </Reveal>
          </div>
          <ul className="lg:col-span-7">
            {STANDARDS.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 40} className="grid gap-2 border-t border-silver/15 py-7 sm:grid-cols-[14rem_1fr] sm:gap-8 last:border-b">
                <h3 className="font-display text-xl font-extrabold text-ivory">{t}</h3>
                <p className="text-silver/85">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <Approach />
      <section className="pb-[var(--space-section)]">
        <div className="wrap">
          <Reveal className="flex flex-col items-start justify-between gap-6 border-t border-silver/15 pt-14 sm:flex-row sm:items-center">
            <p className="h-display max-w-xl text-[clamp(1.6rem,3vw,2.4rem)]">Let's talk about what your business needs to say.</p>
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
    <form ref={ref} onSubmit={submit} noValidate aria-label="Project enquiry composer" className="panel p-6 sm:p-9">
      <div className="mb-7 border-l-2 border-cobalt bg-navy/40 px-4 py-3 text-sm text-silver/90">
        <strong className="font-semibold text-ivory">How this works:</strong> This form prepares your enquiry in your email app or WhatsApp. WIRA does not automatically receive or store it; it is sent only when you press send in that app.
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={lbl}>Name <span aria-hidden className="text-cobalt">*</span></label>
          <input type="text" autoComplete="name" placeholder="Your name" required {...props("name")} onChange={(e) => change("name", e.target.value)} className={inp("name")} />
          <Err k="name" />
        </div>
        <div>
          <label htmlFor="f-business" className={lbl}>Business name</label>
          <input type="text" autoComplete="organization" placeholder="Optional" {...props("business")} onChange={(e) => change("business", e.target.value)} className={inp("business")} />
        </div>
        <div>
          <label htmlFor="f-email" className={lbl}>Email <span aria-hidden className="text-cobalt">*</span></label>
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
          <label htmlFor="f-industry" className={lbl}>Industry <span aria-hidden className="text-cobalt">*</span></label>
          <select required {...props("industry")} onChange={(e) => change("industry", e.target.value)} className={inp("industry")}>
            <option value="">Select your industry…</option>
            {["Sportswear & apparel", "Sports equipment", "Manufacturing", "Other"].map((item) => <option key={item} value={item} className="bg-noir">{item}</option>)}
          </select>
          <Err k="industry" />
        </div>
        <div>
          <label htmlFor="f-type" className={lbl}>Service required <span aria-hidden className="text-cobalt">*</span></label>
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
          <label htmlFor="f-message" className={lbl}>Project description <span aria-hidden className="text-cobalt">*</span></label>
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
      <section className="page-hero relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-[calc(var(--nav-h)+5rem)]" aria-labelledby="contact-title">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_42%,rgba(49,83,206,.2),transparent_52%)]" />
          <div className="page-hero-mark absolute -right-[8%] top-[10%] h-[76%] w-[54%]"><Mark className="h-full w-full" /></div>
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-noir to-transparent" />
        </div>
        <div className="wrap relative z-10">
          <Reveal as="h1" className="h-display max-w-5xl text-balance text-[clamp(2.5rem,7vw,6.2rem)]">
            <span id="contact-title">Let's build something <span className="serif font-normal text-silver">worth presenting.</span></span>
          </Reveal>
          <Reveal delay={160}>
            <p className="lead mt-7 max-w-[36rem]">Tell us about your products and what your website needs to do. We'll respond with honest thoughts on how to approach it.</p>
          </Reveal>
          <Reveal delay={240} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={CONTACT.mailto} className="btn btn-primary">Email WIRA <Ext /></a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="btn btn-ghost">WhatsApp {CONTACT.phoneDisplay} <Ext /></a>
          </Reveal>
        </div>
      </section>
      <section className="section relative" aria-labelledby="enquiry-title">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal as="h2" id="enquiry-title" className="h-section">Tell us about the <span className="serif text-silver">project.</span></Reveal>
            <Reveal delay={100} className="mt-6 space-y-4 text-silver/85">
              <p>Share the business, the product and what you need the digital experience to achieve.</p>
              <p className="break-all">{CONTACT.email}</p>
              <p>{CONTACT.phoneDisplay}</p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-7" delay={120}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}


/* ------------------------------ PRICING ------------------------------ */
const PACKAGE_FAQ = [
  ["Are the displayed prices fixed?", "No. The prices shown are starting prices. Final pricing depends on the agreed scope, content, functionality and project requirements. WIRA provides a written quotation before work begins."],
  ["Can I request more pages or products than a package includes?", "Yes. Additional pages, product listings, product images or functionality can be included through a separate quotation approved before the extra work begins."],
  ["Can I request a completely custom website?", "Yes. Advanced Custom Experience is intended for projects that need a tailored scope, specialist functionality or more involved product experiences."],
  ["Can I manage my own products?", "Yes. Every package includes product catalogue management through Sanity's Free plan, limited to product content and images within the plan's available capabilities and limits. It does not include editing website layouts or adding new functionality."],
  ["Do I need technical knowledge to update products?", "Product catalogue updates are designed to be straightforward. WIRA will demonstrate the verified product-editing workflow before handover. The CMS scope is limited to capabilities available on Sanity's Free plan."],
  ["Are product configurators included in every package?", "No. Product configurators and advanced interactive experiences are scoped according to the project. They may require an Advanced Custom Experience quotation or a separately agreed scope."],
  ["What are your payment terms?", "The standard payment structure is 45% advance to begin the project and 55% before production launch and final handover. The exact quotation and payment schedule will be stated in writing."],
  ["How long does development take?", "The estimated delivery period is 10–14 calendar days after the advance payment and receipt of essential materials. The estimate can change if content, approvals or feedback are delayed."],
  ["How many revisions are included?", "Starter includes one consolidated revision round, Business includes two, and Advanced includes three. Additional rounds and changes outside the approved scope are quoted separately. Fixing bugs or implementation mistakes in WIRA's delivered work does not count as a revision."],
  ["What support do you provide after launch?", "Every package includes 30 days of technical bug-fix support for the delivered functionality and initial CMS access/setup guidance. New features, redesigns, new pages, ongoing content work and third-party failures are outside this support. Optional maintenance can be discussed separately."],
  ["Who pays for the domain and hosting?", "For Manufacturer Starter, the client pays for the domain and hosting. For Manufacturer Business and Advanced Custom projects, WIRA covers one agreed domain and standard website hosting for the first 12 months. After that period, renewals are the client's responsibility. Sanity Free is used for the agreed product catalogue editing scope; paid CMS plans and any other paid third-party services are not included and require the client's approval and payment."],
  ["Will my website guarantee enquiries, sales or search rankings?", "No. A well-built website can improve how your business presents its products and makes it easier for buyers to contact you. Results also depend on demand, product-market fit, traffic, promotion and other factors. WIRA does not guarantee a particular number of enquiries, sales or search rankings."],
];

const PACKAGE_FEATURES = [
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
            <article className="relative grid grid-rows-[minmax(4.5rem,auto)_5.5rem_minmax(5rem,auto)_3rem_auto_1fr] rounded-[var(--radius-panel)] border border-cobalt/70 bg-cobalt/[0.07] p-6 sm:p-8">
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

            <article className="relative grid grid-rows-[minmax(4.5rem,auto)_5.5rem_minmax(5rem,auto)_3rem_auto_1fr] rounded-[var(--radius-panel)] border border-cobalt/70 bg-cobalt/[0.07] p-6 sm:p-8">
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

      <section className="border-y border-silver/10 bg-deep/60 py-[var(--space-section)]" aria-labelledby="comparison-title">
        <div className="wrap">
          <Reveal>
            <h2 id="comparison-title" className="h-section max-w-3xl">Compare the <span className="serif text-silver">scope.</span></h2>
          </Reveal>
          <div className="mt-10 overflow-x-auto rounded-[var(--radius-panel)] border border-silver/15">
            <table className="w-full min-w-[650px] border-collapse text-left text-sm">
              <thead className="bg-navy/45 text-ivory">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">Included feature</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Starter</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Business</th>
                  <th scope="col" className="px-5 py-4 font-semibold">Advanced</th>
                </tr>
              </thead>
              <tbody>
                {PACKAGE_FEATURES.map((row) => (
                  <tr key={row[0]} className="border-t border-silver/10">
                    <th scope="row" className="px-5 py-4 font-medium text-silver/90">{row[0]}</th>
                    {row.slice(1).map((value, i) => <td key={i} className="px-5 py-4 text-silver/75">{value}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-4xl text-xs leading-relaxed text-silver/60">Product listings are CMS entries and are not counted as separate website pages. Product variants and unusual catalogue requirements are defined in the project scope. Advanced page, product and functionality limits are confirmed in its custom quotation.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="project-details-title">
        <div className="wrap">
          <Reveal>
            <h2 id="project-details-title" className="h-section max-w-3xl">Clear expectations. <span className="serif text-silver">No surprises.</span></h2>
          </Reveal>
          <div className="mt-12 grid gap-0 border-t border-silver/15 sm:grid-cols-2 sm:gap-x-12">
            {[
              ["Payment structure", "45% advance payment to begin the project. The remaining 55% is due before production launch and final handover. A working preview is provided for review before the final balance."],
              ["Estimated delivery", "Typically 10–14 calendar days after the advance and receipt of essential materials. Client delays in content or feedback may extend the timeline."],
              ["Domain and hosting", "For Starter, the client pays for the domain and hosting. For Business and Advanced Custom, WIRA covers one agreed domain and standard website hosting for the first 12 months. The client is responsible for renewals after that period. Paid CMS plans and other paid third-party services are excluded and require the client's approval and direct payment."],
              ["Revisions and changes", "Each round is consolidated and limited to the approved scope. Extra rounds, pages, products or new functionality are quoted separately and approved before work."],
              ["30-day technical support", "Covers bugs in delivered functionality, implementation issues, responsive/display problems and initial CMS access guidance. It excludes new features, redesigns and third-party failures outside WIRA's control."],
              ["After-launch maintenance", "Ongoing maintenance is optional and separately agreed. It is not required to complete a project. New features and substantial content work are separately quoted."],
            ].map(([title, body]) => (
              <Reveal key={title} as="article" className="border-b border-silver/15 py-7">
                <h3 className="font-display text-lg font-extrabold text-ivory">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver/80">{body}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-silver/60">All prices are starting prices. Final pricing depends on project requirements, content, functionality and agreed scope. A written quotation will be provided before work begins.</p>
        </div>
      </section>

      <section className="border-y border-silver/10 bg-deep/60 py-[var(--space-section)]" aria-labelledby="process-title">
        <div className="wrap">
          <Reveal>
            <h2 id="process-title" className="h-section max-w-3xl">A clear path from first conversation to <span className="serif text-silver">launch.</span></h2>
          </Reveal>
          <ol className="mt-12 grid gap-px overflow-hidden border border-silver/15 bg-silver/10 md:grid-cols-5">
            {[
              ["01", "Discovery", "Understand your business, products and objectives."],
              ["02", "Scope & proposal", "Agree deliverables, timeline and written quotation."],
              ["03", "Design & build", "Create the approved digital experience."],
              ["04", "Review", "Collect consolidated feedback and complete included revisions."],
              ["05", "Launch & handover", "Complete final payment, launch and transfer agreed access."],
            ].map(([n, title, body]) => (
              <li key={n} className="bg-noir p-6">
                <span className="mono text-xs tracking-[0.2em] text-cobalt">{n}</span>
                <h3 className="mt-5 font-display text-lg font-extrabold text-ivory">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver/75">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="wrap grid gap-12 lg:grid-cols-5 lg:gap-20">
          <div className="lg:col-span-2">
            <Reveal>
              <h2 id="faq-title" className="h-section">Good questions deserve <span className="serif text-silver">clear answers.</span></h2>
              <p className="mt-6 text-sm leading-relaxed text-silver/75">Still unsure which route is right for your business? Tell us what you need and we'll discuss the scope honestly.</p>
              <Link to="/contact" className="btn btn-ghost mt-7">Ask WIRA <Arrow /></Link>
            </Reveal>
          </div>
          <div className="lg:col-span-3">
            {PACKAGE_FAQ.map(([q, a], i) => (
              <details key={q} className="group border-t border-silver/15 py-5 first:border-t">
                <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-5 text-left font-display text-base font-bold text-ivory marker:hidden [&::-webkit-details-marker]:hidden">
                  <span><span className="mono mr-3 text-[0.68rem] font-normal tracking-widest text-cobalt">0{i + 1}</span>{q}</span>
                  <span aria-hidden className="grid h-8 w-8 flex-none place-items-center rounded-full border border-silver/25 text-lg text-silver transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-2 pl-10 pt-4 text-sm leading-relaxed text-silver/75">{a}</p>
              </details>
            ))}
            <div className="border-t border-silver/15" />
          </div>
        </div>
      </section>

      <section className="pb-[var(--space-section)]">
        <div className="wrap">
          <div className="overflow-hidden rounded-[var(--radius-panel)] border border-silver/15 bg-navy/65 p-8 sm:p-12 lg:p-16">
            <h2 className="h-display mt-5 max-w-3xl text-[clamp(2.2rem,5vw,4.8rem)]">Have a bigger vision for your business?</h2>
            <p className="mt-5 max-w-xl text-silver/80">Let's discuss what your manufacturer needs and shape a solution around it.</p>
            <Link to="/contact" className="btn btn-primary mt-8">Discuss Your Project <Arrow /></Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------- LEGAL ------------------------------- */
export function Legal() {
  return (
    <>
      <PageHeader
        title={<>Legal & policies. <span className="serif font-normal text-silver">Clear by design.</span></>}
        lead="Information about how WIRA handles project enquiries and the principles that guide our working relationships."
      />
      <section id="privacy" className="scroll-mt-28 py-16 sm:py-24" aria-labelledby="privacy-title">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 id="privacy-title" className="h-section">Privacy <span className="serif text-silver">Policy.</span></h2>
          </div>
          <div className="space-y-8 lg:col-span-7 lg:col-start-6">
            {[
              ["1. Information you provide", "If you contact WIRA by email, WhatsApp or the website enquiry composer, you may provide your name, company, email address, phone number, website, industry, project requirements, budget range and other information you choose to include."],
              ["2. How information is used", "Information is used to understand and respond to enquiries, discuss project scope, prepare quotations, communicate about agreed work and maintain necessary business records. WIRA should not use enquiry details for unrelated marketing without an appropriate basis and, where required, your consent."],
              ["3. How enquiries are transmitted", "The current website enquiry composer prepares a message in your own email application or WhatsApp. It does not automatically submit the information to a WIRA server or CRM. The information is transmitted only when you choose to send the prepared message through that third-party service. Their own privacy terms and data practices also apply."],
              ["4. Sharing and service providers", "WIRA does not intend to sell personal information. Information may be handled by communication, hosting or project service providers when necessary to operate the website or respond to you. Any future form backend, analytics or CRM integration must be reflected in this policy before it is enabled."],
              ["5. Retention and security", "Information should be retained only for as long as reasonably needed to respond to an enquiry, perform an agreed project, meet legitimate record-keeping needs or comply with applicable requirements. Reasonable safeguards should be used, but no internet transmission or storage method can be guaranteed completely secure."],
              ["6. Your requests", "You may contact WIRA to request access to, correction of or deletion of information you have provided, subject to applicable legal and record-keeping requirements. If you sent information through email or WhatsApp, you may also need to manage copies held in those services."],
              ["7. Cookies and analytics", "WIRA's current website does not use advertising cookies or analytics. If analytics, tracking, embedded third-party content or other non-essential storage is introduced, this policy and any required consent controls will be updated before activation."],
              ["8. Contact", "For privacy questions, contact WIRA at zenithwira@gmail.com or +92 306 1522885."],
            ].map(([title, body]) => (
              <article key={title} className="border-t border-silver/15 pt-6">
                <h3 className="font-display text-lg font-extrabold text-ivory">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver/80">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="terms" className="scroll-mt-28 border-t border-silver/10 bg-deep/60 py-16 sm:py-24" aria-labelledby="terms-title">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <h2 id="terms-title" className="h-section">Terms & <span className="serif text-silver">Conditions.</span></h2>
          </div>
          <div className="space-y-8 lg:col-span-7 lg:col-start-6">
            {[
              ["1. Written project scope", "Each engagement should begin with a written proposal or agreement describing deliverables, exclusions, package limits, price, estimated timeline, revision rounds, responsibilities and any third-party services. Work outside the approved scope requires a separate quotation and approval."],
              ["2. Pricing and quotations", "Published package prices are starting prices, not automatic fixed quotations. Final fees depend on the agreed requirements. A written quotation should be accepted before work begins."],
              ["3. Payment", "The standard payment structure is 45% advance to begin and 55% before production launch and final handover. The accepted project proposal states the exact amounts, payment recipient and due dates. Any applicable taxes or payment-provider charges are disclosed in advance."],
              ["4. Timeline and client responsibilities", "The estimated delivery period is generally 10–14 calendar days after the advance payment and receipt of essential materials. The client is responsible for supplying accurate company information, product facts, images, approvals and timely feedback. Delays in these items may extend the timeline."],
              ["5. Revisions and additional work", "Starter includes one, Business two and Advanced three consolidated revision rounds, subject to the accepted scope. WIRA implementation bugs are corrected without counting as revisions. Additional rounds, new pages, extra products, redesigns or new functionality require a separate quotation and approval."],
              ["6. Content and factual claims", "The client is responsible for verifying factual business claims, product specifications, certifications, export figures, customer references and other supplied information before publication. WIRA will not knowingly invent or misrepresent these details."],
              ["7. Ownership and third-party services", "The project proposal identifies ownership and permitted use of the agreed deliverables, source files, licences, fonts, imagery and third-party components, and when any transfer takes effect. For Manufacturer Starter, the client pays for the domain and hosting. For Manufacturer Business and Advanced Custom, WIRA covers one agreed domain and standard website hosting for the first 12 months; the client is responsible for renewals after that period. Sanity Free is used only for the agreed product catalogue editing scope. Paid CMS plans and other paid third-party services are excluded unless separately approved and paid for by the client. Provider outages, policy changes or failures outside WIRA's control are not WIRA implementation bugs."],
              ["8. Launch and handover", "The production launch and final handover are planned after the agreed balance is paid and the client has approved the content and preview. Access credentials should be transferred securely, and the client should maintain control of accounts registered in its own name."],
              ["9. Support and maintenance", "Each package includes 30 days of technical bug-fix support for the delivered functionality, implementation issues, responsive/display problems and initial CMS access guidance. New features, redesign, new pages, content management, ongoing SEO and third-party failures are excluded. Ongoing maintenance is optional and requires a separate agreement."],
              ["10. Cancellation, refunds and disputes", "Cancellation, work completed to date, expenses, refunds, dispute handling and governing law are addressed in the signed project agreement. Applicable consumer and other mandatory legal rights remain unaffected."],
              ["11. No guaranteed commercial results", "WIRA does not guarantee a specific number of leads, enquiries, sales, search rankings or revenue. Website performance depends on factors outside WIRA's control, including market demand, product quality, traffic and promotion."],
              ["12. Contact and updates", "Questions about a project agreement or these terms may be directed to zenithwira@gmail.com. The applicable contracting party and effective date are identified in the accepted project agreement."],
            ].map(([title, body]) => (
              <article key={title} className="border-t border-silver/15 pt-6">
                <h3 className="font-display text-lg font-extrabold text-ivory">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-silver/80">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="pb-[var(--space-section)]">
        <div className="wrap border-t border-silver/15 pt-8 text-sm text-silver/65">
          <p>For questions about these policies, contact WIRA.</p>
          <p className="mt-3"><Link to="/contact" className="link-line">Contact WIRA</Link></p>
        </div>
      </section>
    </>
  );
}
