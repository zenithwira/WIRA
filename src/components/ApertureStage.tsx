"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMedia, useReducedMotion } from "../lib";
import type { ApertureScene, Mode } from "../three/aperture/ApertureScene";

const CAPS = [
  { n: "01", name: "Digital Presence", text: "A considered first impression — a website that makes a business feel as capable as it is." },
  { n: "02", name: "Interactive Experiences", text: "Complex products made clear. Journeys that let people explore before they enquire." },
  { n: "03", name: "Digital Catalogues", text: "Every specification and finish presented with clarity, and easy to share." },
] as const;

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Static, honest fallback when WebGL is unavailable or the context is lost. */
function IrisFallback() {
  const n = 9;
  const rp = 0.92;
  const d = 0.62;
  const delta = Math.PI - Math.asin(Math.min(1, (d + 0.045) / rp));
  const blade =
    "M -0.3 0.045 Q 0.46 0.135 1.22 0.045 Q 1.27 0.025 1.21 -0.015 C 1.05 -0.5 0.5 -0.78 -0.12 -0.68 Q -0.44 -0.58 -0.43 -0.2 Q -0.42 0.055 -0.3 0.045 Z";
  return (
    <svg className="ap-fallback" viewBox="-2.7 -2.7 5.4 5.4" role="img" aria-label="WIRA aperture" focusable="false">
      <defs>
        <radialGradient id="apf-core">
          <stop offset="0" stopColor="#bfd2ff" />
          <stop offset=".25" stopColor="#5a84ff" />
          <stop offset="1" stopColor="#111318" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="apf-blade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a414e" />
          <stop offset="1" stopColor="#171b22" />
        </linearGradient>
      </defs>
      <circle r="2.55" fill="#0b0d11" stroke="#b7c1cc" strokeOpacity=".35" strokeWidth=".02" />
      <circle r="2.33" fill="none" stroke="#b7c1cc" strokeOpacity=".25" strokeWidth=".1" strokeDasharray=".01 .09" />
      <circle r="1.1" fill="url(#apf-core)" />
      <g transform="scale(1,-1)">
        {Array.from({ length: n }, (_, i) => (
          <path
            key={i}
            d={blade}
            fill="url(#apf-blade)"
            stroke="#b7c1cc"
            strokeOpacity=".4"
            strokeWidth=".008"
            transform={`rotate(${(i / n) * 360}) translate(${rp},0) rotate(${(delta * 180) / Math.PI})`}
          />
        ))}
      </g>
      <circle r="1.74" fill="none" stroke="#5a84ff" strokeOpacity=".8" strokeWidth=".012" />
    </svg>
  );
}

/** The hero's right-hand column: WebGL aperture + three capability hotspots. */
export default function ApertureStage() {
  const reduced = useReducedMotion();
  const mobile = useMedia("(max-width: 767px)");
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ApertureScene | null>(null);
  const nodes = useRef<(HTMLButtonElement | null)[]>([]);
  const touched = useRef(false);
  const [active, setActive] = useState<number>(-1);
  const [live, setLive] = useState(false);
  const [gl, setGl] = useState<"pending" | "ok" | "none">("pending");

  const select = useCallback((i: number, user = true) => {
    if (user) touched.current = true;
    setActive((cur) => (cur === i && user ? -1 : i));
  }, []);

  useEffect(() => {
    setGl(webglAvailable() ? "ok" : "none");
  }, []);

  useEffect(() => {
    scene.current?.setMode(active as Mode);
  }, [active]);

  useEffect(() => {
    if (gl !== "ok" || !canvas.current) return;
    let disposed = false;
    let cleanup = () => {};
    const el = canvas.current;
    // Defer the Three.js chunk until the browser is idle so it never competes with first paint / hydration.
    const idle = new Promise<void>((resolve) => {
      const w = window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void };
      if (w.requestIdleCallback) w.requestIdleCallback(() => resolve(), { timeout: 1500 });
      else window.setTimeout(resolve, 400);
    });
    idle
      .then(() => import("../three/aperture/ApertureScene"))
      .then(({ ApertureScene }) => {
        if (disposed) return;
        const s = new ApertureScene({
          canvas: el,
          mobile,
          reduced,
          onOpened: () => {
            setLive(true);
            // a quiet final beat: the first capability comes into focus
            if (!touched.current) setActive((a) => (a === -1 ? 0 : a));
          },
        });
        s.onContextLost = () => setGl("none");
        scene.current = s;
        if (process.env.NODE_ENV === "development") (window as unknown as { __ap: unknown }).__ap = s;
        s.setHotspots(nodes.current.filter(Boolean) as HTMLElement[]);
        s.setMode(-1);
        s.renderOnce();
        if (reduced) setLive(true); // static scene: reveal the controls straight away

        // Begin only when the site's opening/logo sequence has cleared.
        const html = document.documentElement;
        let started = false;
        const go = () => {
          if (started || disposed) return;
          started = true;
          mo.disconnect();
          window.clearTimeout(guard);
          window.setTimeout(() => !disposed && s.start(), reduced ? 0 : 260);
        };
        const mo = new MutationObserver(() => {
          if (!html.classList.contains("intro-active")) go();
        });
        mo.observe(html, { attributes: true, attributeFilter: ["class"] });
        const guard = window.setTimeout(go, 6000); // never wait forever
        if (!html.classList.contains("intro-active")) go();
        cleanup = () => {
          mo.disconnect();
          window.clearTimeout(guard);
        };
      })
      .catch(() => !disposed && setGl("none"));
    return () => {
      disposed = true;
      cleanup();
      scene.current?.dispose();
      scene.current = null;
    };
    // The scene is created once per mount; mode/reduced changes are handled live.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl === "ok"]);

  const cap = active >= 0 ? CAPS[active] : null;

  return (
    <div className={`ap-stage ${live ? "is-live" : ""}`} data-gl={gl}>
      <div className="ap-view">
      <div className="ap-glow" aria-hidden />
      <div className="ap-canvas-host">
        {gl !== "none" ? <canvas ref={canvas} className="ap-canvas" aria-hidden /> : <IrisFallback />}
      </div>

      <div className="ap-nodes" role="group" aria-label="Explore WIRA's capabilities">
        {CAPS.map((c, i) => (
          <button
            key={c.n}
            ref={(el) => {
              nodes.current[i] = el;
            }}
            type="button"
            className={`ap-node ${active === i ? "is-active" : ""} ${gl === "none" ? "ap-node--static" : ""}`}
            style={{ ["--i" as string]: i }}
            aria-pressed={active === i}
            aria-label={`${c.n} — ${c.name}`}
            onClick={() => select(i)}
          >
            <span className="ap-node__dot" aria-hidden />
            <span className="ap-node__n mono">{c.n}</span>
            <span className="ap-node__tip mono" aria-hidden>
              {c.name}
            </span>
          </button>
        ))}
      </div>
      </div>

      <div className="ap-caption" aria-live="polite">
        <div className={`ap-caption__inner ${cap ? "is-in" : ""}`} key={cap ? cap.n : "none"}>
          {cap && (
            <>
              <p className="ap-caption__label mono">
                <span>{cap.n}</span> — {cap.name}
              </p>
              <p className="ap-caption__text">{cap.text}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
