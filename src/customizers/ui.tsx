import { useEffect, useRef, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { Arrow } from "../lib";

/* Shared WIRA customizer primitives — controls, tabs, swatches, stage, summary.
   Everything here uses the WIRA palette, Manrope / IBM Plex Mono and the site's
   existing .btn styles. No product-specific branding lives in this file. */

export const labelCls = "mono text-[0.68rem] uppercase tracking-[0.18em] text-silver/70";

export function Label({ children, htmlFor, className }: { children: ReactNode; htmlFor?: string; className?: string }) {
  return htmlFor ? (
    <label htmlFor={htmlFor} className={cn(labelCls, "block", className)}>
      {children}
    </label>
  ) : (
    <span className={cn(labelCls, className)}>{children}</span>
  );
}

/** A titled group of controls; `aside` shows the current value on the right. */
export function Group({ label, aside, children, className }: { label: string; aside?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <div className="mb-3.5 flex items-baseline justify-between gap-4">
        <Label>{label}</Label>
        {aside != null && aside !== "" && <span className="mono truncate text-[0.7rem] tracking-[0.06em] text-ivory/80">{aside}</span>}
      </div>
      {children}
    </div>
  );
}

/* ------------------------------ tabs ------------------------------ */
export function Tabs({
  items,
  value,
  onChange,
  label,
  prefix,
}: {
  items: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
  label: string;
  prefix: string;
}) {
  const nav = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = nav.current;
    const btn = el?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (!el || !btn || el.scrollWidth <= el.clientWidth) return;
    el.scrollTo({ left: btn.offsetLeft - (el.clientWidth - btn.clientWidth) / 2, behavior: "smooth" });
  }, [value]);
  const move = (e: React.KeyboardEvent, i: number) => {
    const n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? items.length - 1 : -1;
    if (n < 0) return;
    e.preventDefault();
    const t = (n + items.length) % items.length;
    onChange(items[t].id);
    nav.current?.querySelectorAll<HTMLElement>('[role="tab"]')[t]?.focus();
  };
  return (
    <div ref={nav} role="tablist" aria-label={label} className="no-scrollbar relative -mx-1 flex gap-x-5 overflow-x-auto border-b border-silver/15 px-1 sm:gap-x-6">
      {items.map((t, i) => {
        const on = t.id === value;
        return (
          <button
            key={t.id}
            id={`${prefix}-tab-${t.id}`}
            role="tab"
            type="button"
            aria-selected={on}
            aria-controls={`${prefix}-panel`}
            tabIndex={on ? 0 : -1}
            onClick={() => onChange(t.id)}
            onKeyDown={(e) => move(e, i)}
            className={cn(
              "mono relative shrink-0 py-4 text-[0.68rem] uppercase tracking-[0.14em] transition-colors duration-200",
              on ? "text-ivory" : "text-silver/60 hover:text-silver",
            )}
          >
            {t.label}
            <span
              aria-hidden
              className={cn("absolute inset-x-0 -bottom-px h-[2px] origin-left bg-cobalt transition-transform duration-500 ease-[var(--ease-wira)]", on ? "scale-x-100" : "scale-x-0")}
            />
          </button>
        );
      })}
    </div>
  );
}

/* ----------------------------- choices ----------------------------- */
type ChoiceProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> & { active: boolean; onClick: () => void; kind?: "radio" | "toggle" };
export function Choice({ active, onClick, kind = "radio", className, children, ...rest }: ChoiceProps) {
  return (
    <button
      type="button"
      {...(kind === "radio" ? { role: "radio", "aria-checked": active } : { "aria-pressed": active })}
      onClick={onClick}
      className={cn(
        "min-h-11 rounded-[var(--radius-wira)] border px-4 py-2 text-left text-[0.86rem] font-semibold leading-snug transition-[border-color,background-color,color] duration-200",
        active ? "border-silver/70 bg-navy/70 text-ivory" : "border-silver/20 text-silver hover:border-silver/50 hover:text-ivory",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export function ChoiceGroup({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <div role="radiogroup" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {children}
    </div>
  );
}

/* ----------------------------- swatches ----------------------------- */
export function Swatches({
  options,
  value,
  onChange,
  label,
  custom = false,
}: {
  options: { name: string; hex: string }[];
  value: string;
  onChange: (hex: string) => void;
  label: string;
  custom?: boolean;
}) {
  const same = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();
  const isCustom = custom && !options.some((o) => same(o.hex, value));
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-x-2 gap-y-1">
      {options.map((o) => {
        const on = same(o.hex, value);
        return (
          <button
            key={o.hex}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={o.name}
            title={o.name}
            onClick={() => onChange(o.hex)}
            className={cn("grid h-10 w-10 place-items-center rounded-full border transition-colors duration-200", on ? "border-silver" : "border-transparent hover:border-silver/40")}
          >
            <span
              className="block h-[1.65rem] w-[1.65rem] rounded-full border border-silver/25"
              style={{ background: o.hex === "auto" ? "linear-gradient(135deg,#eef0f3 50%,#17264f 50%)" : o.hex }}
            />
          </button>
        );
      })}
      {custom && (
        <label
          title="Custom colour"
          className={cn(
            "relative grid h-10 w-10 cursor-pointer place-items-center rounded-full border transition-colors duration-200 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-silver",
            isCustom ? "border-silver" : "border-transparent hover:border-silver/40",
          )}
        >
          <span
            aria-hidden
            className="mono grid h-[1.65rem] w-[1.65rem] place-items-center rounded-full border border-dashed border-silver/50 text-[0.8rem] leading-none text-silver/80"
            style={isCustom ? { background: value, color: "transparent", borderStyle: "solid" } : undefined}
          >
            +
          </span>
          <input type="color" value={value} onChange={(e) => onChange(e.target.value)} aria-label={`Custom ${label}`} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
        </label>
      )}
    </div>
  );
}

/* ------------------------------ fields ------------------------------ */
export const inputCls =
  "h-12 w-full rounded-[var(--radius-wira)] border border-silver/25 bg-noir/70 px-4 text-[0.95rem] text-ivory outline-none transition-colors placeholder:text-silver/40 hover:border-silver/50 focus:border-silver focus:ring-2 focus:ring-cobalt/60";

export function Field({ label, id, className, ...rest }: { label: string; id: string; className?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={className}>
      <Label htmlFor={id}>{label}</Label>
      <input id={id} {...rest} className={cn(inputCls, "mt-2.5")} />
    </div>
  );
}

export function Range({ label, id, value, display, ...rest }: { label: string; id: string; value: number; display: string } & Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "id">) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <Label htmlFor={id}>{label}</Label>
        <span className="mono text-[0.7rem] text-ivory/80">{display}</span>
      </div>
      <input id={id} type="range" value={value} {...rest} className="wz-range mt-3 w-full" />
    </div>
  );
}

export function UploadButton({ id, accept, onFile, children }: { id: string; accept: string; onFile: (f: File) => void; children: ReactNode }) {
  return (
    <>
      <input
        id={id}
        type="file"
        accept={accept}
        className="peer sr-only"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
          e.target.value = "";
        }}
      />
      <label
        htmlFor={id}
        className="btn btn-ghost btn-sm cursor-pointer peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-silver"
      >
        {children}
      </label>
    </>
  );
}

/* --------------------------- disclosure --------------------------- */
export function Disclosure({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-t border-silver/15 pt-1">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="group flex min-h-12 w-full items-center justify-between gap-4 text-left">
        <Label className="transition-colors group-hover:text-silver">{title}</Label>
        <span className="flex items-center gap-3">
          {hint && !open && <span className="mono hidden text-[0.7rem] text-silver/50 sm:inline">{hint}</span>}
          <svg viewBox="0 0 12 12" className={cn("h-3 w-3 text-silver/70 transition-transform duration-300", open && "rotate-180")} fill="none" aria-hidden>
            <path d="M2 4.25 6 8l4-3.75" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
          </svg>
        </span>
      </button>
      <div className={cn("grid transition-[grid-template-rows] duration-300 ease-[var(--ease-wira)]", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
        <div className="overflow-hidden" inert={!open}>
          <div className="space-y-7 pb-4 pt-3">{children}</div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------- stage / preview ------------------------- */
export function Stage({ caption, sub, toolbar, hint, children }: { caption: ReactNode; sub?: ReactNode; toolbar: ReactNode; hint?: string; children: ReactNode }) {
  return (
    <div className="relative">
      {/* A soft cobalt glow in WIRA's own language — fades into the page, no panel edges. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-[12%] inset-y-[4%] -z-10 bg-[radial-gradient(ellipse_at_50%_46%,rgb(49_83_206/.17),transparent_62%)]"
      />
      <div className="flex items-start justify-between gap-6">
        <span className="mono text-[0.68rem] uppercase tracking-[0.18em] text-silver/70">{caption}</span>
        {sub && <span className="mono text-right text-[0.68rem] uppercase tracking-[0.18em] text-silver/45">{sub}</span>}
      </div>
      {children}
      <div className="mt-6 flex flex-col items-center gap-3.5">
        {toolbar}
        {hint && <p className="mono text-[0.64rem] uppercase tracking-[0.2em] text-silver/45">{hint}</p>}
      </div>
    </div>
  );
}

export function ViewToggle<T extends string | number>({ options, value, onChange, label }: { options: { id: T; label: string }[]; value: T | null; onChange: (id: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="no-scrollbar inline-flex max-w-full overflow-x-auto rounded-[var(--radius-wira)] border border-silver/20 p-1">
      {options.map((o) => {
        const on = o.id === value;
        return (
          <button
            key={String(o.id)}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.id)}
            className={cn(
              "mono min-h-10 shrink-0 rounded-[3px] px-4 text-[0.68rem] uppercase tracking-[0.16em] transition-colors duration-200 sm:px-5",
              on ? "bg-navy text-ivory" : "text-silver/70 hover:text-ivory",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

/* ----------------------- step footer & summary ----------------------- */
export function StepFooter({ index, total, onPrev, onNext }: { index: number; total: number; onPrev: () => void; onNext: () => void }) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="mt-10 flex items-center justify-between gap-4 border-t border-silver/15 pt-5">
      <button
        type="button"
        onClick={onPrev}
        disabled={index === 0}
        className="mono min-h-11 pr-3 text-[0.7rem] uppercase tracking-[0.18em] text-silver transition-colors hover:text-ivory disabled:pointer-events-none disabled:opacity-30"
      >
        ← Back
      </button>
      <span className="mono text-[0.7rem] tracking-[0.18em] text-silver/50" aria-live="polite">
        {pad(index + 1)} / {pad(total)}
      </span>
      <button type="button" onClick={onNext} disabled={index === total - 1} className="btn btn-ghost btn-sm disabled:pointer-events-none disabled:opacity-30">
        Next <Arrow />
      </button>
    </div>
  );
}

export function SummaryList({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="divide-y divide-silver/15 border-y border-silver/15">
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 py-3.5 sm:grid-cols-[8rem_1fr] sm:gap-5">
          <dt className="mono pt-0.5 text-[0.68rem] uppercase tracking-[0.18em] text-silver/60">{k}</dt>
          <dd className="break-words text-[0.9rem] leading-relaxed text-ivory/90">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export function QuoteActions({ onQuote, onCopy, onReset, status }: { onQuote: () => void; onCopy: () => void; onReset: () => void; status: string }) {
  return (
    <div className="mt-7">
      <button type="button" onClick={onQuote} className="btn btn-primary w-full">
        Request a quote <Arrow />
      </button>
      <div className="mt-3 flex items-center justify-between gap-4">
        <button type="button" onClick={onCopy} className="btn btn-ghost btn-sm">
          Copy summary
        </button>
        <button type="button" onClick={onReset} className="mono min-h-11 text-[0.7rem] uppercase tracking-[0.18em] text-silver transition-colors hover:text-ivory">
          Reset design
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-3 min-h-[1.25rem] text-[0.82rem] leading-relaxed text-silver/80">
        {status}
      </p>
    </div>
  );
}

/** Opens the visitor's mail app with the configuration (copy is the fallback). */
export const QUOTE_EMAIL = "zenithwira@gmail.com";
export function openQuote(subject: string, intro: string, details: string) {
  const body = `Hello WIRA,\n\n${intro}\n\n${details}\n\nPlease let me know the next steps.`;
  window.location.href = `mailto:${QUOTE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export const panelAnim = "animate-[wira-fade-up_.45s_var(--ease-wira)_both]";
