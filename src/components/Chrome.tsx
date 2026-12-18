import { useEffect, useRef, useState } from "react";
import { NAV, PROJECTS } from "../data";
import { Arrow, CONTACT, Ext, Link, Lockup, Mark, Reveal } from "../lib";
import { IMG } from "../assets";

export function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  const cur = path === "/lab" ? "/" : path;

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

/** Closing scene: statement, contact action, large navigation, oversized wordmark. */
export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-silver/10 bg-deep">
      <div aria-hidden className="absolute inset-0 -z-10">
        <img src={IMG.archFacade} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover opacity-[0.16] [mask-image:linear-gradient(to_bottom,transparent,#000_40%,transparent)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-deep via-navy/30 to-deep" />
        <div className="bg-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_70%_at_30%_30%,#000,transparent)]" />
        <div className="absolute -right-[10%] top-[10%] h-[60%] w-[45%] rounded-full bg-cobalt/20 blur-[140px]" />
      </div>

      <div className="wrap pb-10 pt-20 sm:pt-28">
        <Reveal as="p" className="h-display max-w-[14ch] text-balance text-[clamp(3rem,10.5vw,10rem)]">
          Designed to make an <span className="serif font-normal tracking-[-0.02em] text-silver">impact.</span>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          <Reveal delay={100} className="lg:col-span-6">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-5 rounded-full border border-silver/30 bg-navy/40 py-3 pl-8 pr-3 font-display text-xl font-extrabold text-ivory backdrop-blur transition-colors hover:border-cobalt hover:bg-cobalt sm:text-2xl"
            >
              Start a Project
              <span className="grid h-14 w-14 place-items-center rounded-full bg-cobalt text-white transition-transform duration-500 ease-[var(--ease-wira)] group-hover:rotate-[-45deg] group-hover:bg-ivory group-hover:text-cobalt">
                <Arrow className="!h-5 !w-5" />
              </span>
            </Link>
            <div className="mono mt-10 flex flex-col gap-3 text-[0.95rem]">
              <a href={CONTACT.mailto} className="link-line w-fit break-all text-lg sm:text-xl">
                {CONTACT.email}
              </a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer" className="link-line w-fit text-lg sm:text-xl">
                WhatsApp {CONTACT.phoneDisplay}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-6">
            <nav aria-label="Footer">
              <ul className="border-t border-silver/15">
                {NAV.map((n, i) => (
                  <li key={n.path} className="border-b border-silver/15">
                    <Link to={n.path} className="group flex items-center justify-between py-4 sm:py-5">
                      <span className="foot-link font-display text-[clamp(1.8rem,4vw,3.2rem)] font-extrabold tracking-tight text-ivory">
                        <span>{n.label}</span>
                        <span aria-hidden>{n.label}</span>
                      </span>
                      <span className="mono flex items-center gap-4 text-xs tracking-[0.2em] text-silver/60">
                        0{i + 1}
                        <span className="text-cobalt transition-transform duration-500 group-hover:translate-x-1">
                          <Arrow />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <ul className="mono mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.8rem] text-silver/75">
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-ivory">
                    {p.name} <Ext />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <ul className="mono mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.72rem] uppercase tracking-[0.12em] text-silver/55">
              <li><Link to="/legal#privacy" className="transition-colors hover:text-ivory">Privacy Policy</Link></li>
              <li><Link to="/legal#terms" className="transition-colors hover:text-ivory">Terms & Conditions</Link></li>
            </ul>
          </Reveal>
        </div>

        <div aria-hidden className="pointer-events-none mt-16 flex select-none items-end justify-between gap-6 overflow-hidden sm:mt-24">
          <span
            className="font-display text-[clamp(5rem,26vw,24rem)] font-extrabold leading-[0.8] tracking-[-0.05em]"
            style={{ backgroundImage: "linear-gradient(180deg,#b7c1cc 0%,rgba(23,38,79,.0) 92%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", opacity: 0.55 }}
          >
            WIRA
          </span>
          <Mark className="mb-[3vw] hidden w-[18vw] max-w-[16rem] shrink-0 opacity-80 sm:block" />
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-silver/10 pt-8 text-xs text-silver/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="mono tracking-wider">© {new Date().getFullYear()} WIRA DIGITAL STUDIO</p>
          
        </div>
      </div>
    </footer>
  );
}
