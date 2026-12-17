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
        lead="Meridian Athletic Works and FORZA Athletic Manufacturing are independent demonstration projects showing how a manufacturer can present products, customization and enquiry routes online."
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
                <p className="mt-6 text-xs text-silver/60">{m.note}</p>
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
                <p className="mt-6 text-xs text-silver/60">{f.note}</p>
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
              A recreation of the football studio is on the home page —{" "}
              <Link to="/lab" className="link-line">
                try it
              </Link>
              . FORZA is its own project with its own functionality; it is not a variant of Meridian.
            </p>
          </div>
        </div>
      </section>

      <section className="py-[var(--space-section)]" aria-labelledby="honest-title">
        <div className="wrap">
          <Reveal className="panel grid gap-8 p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 id="honest-title" className="h-display text-[clamp(1.8rem,3.4vw,2.8rem)]">
                Demonstrations, described honestly.
              </h2>
            </div>
            <div className="space-y-4 text-silver/90 lg:col-span-7">
              <p>Meridian and FORZA are independent demonstration projects created by WIRA to show what a manufacturing-focused website can do. They are not confirmed paid client engagements, and we make no claims about commercial results.</p>
              <p>Use the live links to explore each site yourself, or watch the walkthrough videos to see how each one is designed to work.</p>
              <Link to="/contact" className="btn btn-primary mt-4">
                Start a project <Arrow />
              </Link>
            </div>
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
                    <h3 className="eyebrow">The business problem</h3>
                    <p className="mt-3 text-silver/90">{c.problem}</p>
                  </div>
                  <div>
                    <h3 className="eyebrow">What we build</h3>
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
                    <h3 className="eyebrow">Relevant experience</h3>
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
              <p>WIRA is building its reputation one carefully made project at a time. Our portfolio currently consists of two independent demonstrations — Meridian and FORZA — and this website itself.</p>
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
type Form = { name: string; business: string; email: string; type: string; message: string };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function validate(v: Form) {
  const e: Partial<Record<keyof Form, string>> = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!v.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(v.email.trim())) e.email = "That email address doesn't look right — check for a typo.";
  if (!v.type) e.type = "Please choose the closest project type.";
  if (v.message.trim().length < 20) e.message = `Please describe your project in a little more detail (${Math.max(0, 20 - v.message.trim().length)} more characters).`;
  return e;
}
const compose = (v: Form) =>
  `Hello WIRA,\n\nMy name is ${v.name.trim()}${v.business.trim() ? `, and I’m reaching out on behalf of ${v.business.trim()}` : ""}. You can reach me at ${v.email.trim()}.\n\nI’m interested in discussing ${v.type.toLowerCase()}.\n\n${v.message.trim()}\n\nI look forward to hearing from you.\n\nBest regards,\n${v.name.trim()}`;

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
    return { name: "", business: "", email: "", type: pre ? "Interactive product experience" : "", message: pre ? `I'd like to discuss a build like this:\n\n${pre}` : "" };
  });
  const [err, setErr] = useState<Partial<Record<keyof Form, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Form, boolean>>>({});
  const [done, setDone] = useState<null | "email" | "whatsapp">(null);
  const [copied, setCopied] = useState(false);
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
    setTouched({ name: true, business: true, email: true, type: true, message: true });
    const first = (["name", "business", "email", "type", "message"] as const).find((k) => errs[k]);
    if (first) {
      (ref.current?.querySelector(`[name="${first}"]`) as HTMLElement | null)?.focus();
      return;
    }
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
        <strong className="font-semibold text-ivory">How this works:</strong> WIRA doesn't run a form server. When you continue, your enquiry is prepared and opened in your email app or WhatsApp for you to send. Nothing is sent or stored until you press send there.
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
          <label htmlFor="f-type" className={lbl}>Project type <span aria-hidden className="text-cobalt">*</span></label>
          <select required {...props("type")} onChange={(e) => change("type", e.target.value)} className={inp("type")}>
            <option value="">Select one…</option>
            {PROJECT_TYPES.map((t) => (
              <option key={t} value={t} className="bg-noir">{t}</option>
            ))}
          </select>
          <Err k="type" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-message" className={lbl}>Project description <span aria-hidden className="text-cobalt">*</span></label>
          <textarea rows={6} placeholder="What does your business make, and what should the website help people do?" required {...props("message")} onChange={(e) => change("message", e.target.value)} className={`${inp("message")} resize-y`} />
          <Err k="message" />
        </div>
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
