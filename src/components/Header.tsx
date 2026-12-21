"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { NAV } from "../data";
import { CONTACT, Link, Lockup } from "../lib";


export function Header() {
  const path = usePathname() || "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const cur = path;

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 24);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btn.current?.focus();
      }
    };
    window.addEventListener("keydown", k);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", k);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
          scrolled || open ? "border-b border-silver/10 bg-noir/80 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <div className="wrap flex h-[var(--nav-h)] items-center justify-between">
          <Link to="/" aria-label="WIRA Digital Studio — home" className="-ml-1 rounded p-1">
            <Lockup size="sm" />
          </Link>
          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            {NAV.map((n) => (
              <Link
                key={n.path}
                to={n.path}
                aria-current={cur === n.path ? "page" : undefined}
                className={`group relative py-2 font-display text-[0.82rem] font-semibold tracking-[0.04em] transition-colors ${
                  cur === n.path ? "text-ivory" : "text-silver/75 hover:text-ivory"
                }`}
              >
                {n.label}
                <span
                  aria-hidden
                  className={`absolute -bottom-0.5 left-1/2 h-0 w-0 -translate-x-1/2 border-x-[4px] border-t-[5px] border-x-transparent border-t-cobalt transition-opacity duration-300 ${
                    cur === n.path ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                  }`}
                />
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/contact" className="btn btn-primary btn-sm hidden sm:inline-flex">
              Start a Project
            </Link>
            <button
              ref={btn}
              type="button"
              className="relative grid h-11 w-11 place-items-center rounded border border-silver/25 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3.5 w-5">
                <span className={`absolute left-0 h-px w-5 bg-ivory transition-all duration-300 ${open ? "top-[7px] rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-[7px] h-px w-5 bg-ivory transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-px w-5 bg-ivory transition-all duration-300 ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <div id="mobile-menu" hidden={!open} className="fixed inset-x-0 bottom-0 top-[var(--nav-h)] z-40 overflow-y-auto bg-noir/98 backdrop-blur-xl lg:hidden">
        <nav aria-label="Mobile" className="wrap flex min-h-full flex-col justify-between gap-10 pb-10 pt-8">
          <ul className="flex flex-col">
            {NAV.map((n, i) => (
              <li key={n.path} className="border-b border-silver/10">
                <Link
                  to={n.path}
                  aria-current={cur === n.path ? "page" : undefined}
                  className="flex min-h-[4.25rem] items-center justify-between font-display text-3xl font-extrabold tracking-tight text-ivory"
                >
                  <span>{n.label}</span>
                  <span className="mono text-xs tracking-[0.2em] text-silver/60">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3">
            <Link to="/contact" className="btn btn-primary w-full">
              Start a Project
            </Link>
            <div className="mono mt-4 flex flex-col gap-2 text-sm text-silver/80">
              <a href={CONTACT.mailto} className="link-line w-fit">
                {CONTACT.email}
              </a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="link-line w-fit">
                WhatsApp {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
