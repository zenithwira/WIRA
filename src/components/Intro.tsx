"use client";
import { useCallback, useEffect, useState } from "react";
import { CONTACT, Mark } from "../core/brand";
import { useReducedMotion } from "../core/hooks";

const KEY = "wira-intro-seen";

/** The original WIRA opening sequence: bars and accent fly into the mark, divider draws, wordmark unfurls, tagline fades up. */
export default function Intro() {
  const reduced = useReducedMotion();
  // Server and first client render both start at "show" (the overlay is part of the static HTML);
  // returning visitors are skipped by the inline head script (html.intro-seen) and settle to "done" here.
  const [phase, setPhase] = useState<"show" | "leave" | "done">("show");
  const leave = useCallback(() => setPhase((p) => (p === "show" ? "leave" : p)), []);

  useEffect(() => {
    if (phase === "show" && document.documentElement.classList.contains("intro-seen")) {
      setPhase("done");
      return;
    }
    if (phase === "show") {
      document.documentElement.classList.add("intro-active");
      const t = window.setTimeout(leave, reduced ? 1100 : 3500);
      document.documentElement.style.overflow = "hidden";
      return () => window.clearTimeout(t);
    }
    if (phase === "leave") {
      document.documentElement.style.overflow = "";
      document.documentElement.classList.remove("intro-active");
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* ignore */
      }
      const t = window.setTimeout(() => setPhase("done"), reduced ? 50 : 800);
      return () => window.clearTimeout(t);
    }
  }, [phase, leave, reduced]);

  useEffect(() => {
    if (phase !== "show") return;
    const f = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") leave();
    };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [phase, leave]);

  if (phase === "done") return null;
  return (
    <div
      className={`intro ${phase === "leave" ? "intro--leave" : ""} ${reduced ? "intro--reduced" : ""}`}
      role="dialog"
      aria-label="WIRA Digital Studio — opening"
      onClick={leave}
    >
      <div className="intro__glow" aria-hidden />
      <div className="intro__stage">
        <div className="intro__lockup">
          <Mark parts className="intro__mark" />
          <span className="intro__divider" aria-hidden />
          <span className="intro__word">
            <span className="intro__wira">WIRA</span>
            <span className="intro__sub">Digital Studio</span>
          </span>
        </div>
        <p className="intro__tag">“{CONTACT.tagline}”</p>
      </div>
      <button type="button" className="intro__skip" onClick={leave}>
        Skip intro
      </button>
    </div>
  );
}
