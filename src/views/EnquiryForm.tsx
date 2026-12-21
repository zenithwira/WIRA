"use client";
import { useRef, useState } from "react";
import { PROJECT_TYPES } from "../data";
import { CONTACT, Link } from "../lib";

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

export function EnquiryForm() {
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
