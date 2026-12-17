// @ts-nocheck
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "./utils/cn";
import { Button } from "./components/ui/Button";
import { ArrowRightIcon, CopyIcon, ResetIcon } from "./components/ui/icons";
import { Section, SectionHeading } from "./components/ui/Section";
import {
  Cx,
  Dm,
  Ex,
  Mx,
  Nx,
  Tm,
  ballModel,
  defaultDesign,
  ei,
  oh,
  qm,
  viewLabels,
  zx,
} from "./studio/ballModel";
import { BallPreview } from "./studio/BallPreview";
import { StudioControls } from "./studio/Controls";

export const previewViews = ["front", "left", "right", "back", "top"];

export const studioTabs = [
  {
    id: "colour",
    label: "1 · Colour",
  },
  {
    id: "panels",
    label: "2 · Panels",
  },
  {
    id: "branding",
    label: "3 · Branding",
  },
  {
    id: "summary",
    label: "4 · Summary",
  },
];

export function WiraFootballStudio() {
  const [f, d] = useState(defaultDesign),
    [o, h] = useState("colour"),
    [v, M] = useState("front"),
    [T, x] = useState(() => ei(ballModel.front)),
    [g, C] = useState(""),
    z = useRef(T),
    Q = useRef(null),
    Z = useRef(null),
    ee = useCallback((H) => {
      ((z.current = H), x(H));
    }, []),
    F = () => {
      (Q.current !== null && cancelAnimationFrame(Q.current),
        (Q.current = null));
    },
    ae = useCallback(
      (H) => {
        (F(), M(H));
        const Ne = Dm(z.current),
          Ue = Dm(ei(ballModel[H]));
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          ee(ei(ballModel[H]));
          return;
        }
        const nt = performance.now(),
          He = 600,
          E = (k) => {
            const q = Math.min(1, (k - nt) / He),
              he = 1 - Math.pow(1 - q, 3);
            (ee(Mx(Cx(Ne, Ue, he))),
              (Q.current = q < 1 ? requestAnimationFrame(E) : null));
          };
        Q.current = requestAnimationFrame(E);
      },
      [ee],
    );
  useEffect(() => () => F(), []);
  const te = (H) =>
      d((Ne) => ({
        ...Ne,
        ...H,
      })),
    O = (H, Ne) => {
      const at = Ex(Tm(Tm(zx(H * 0.011), Nx(Ne * 0.011)), z.current));
      (ee(at), M("free"));
    },
    le = (H) => {
      (H.pointerType === "mouse" && H.button !== 0) ||
        (F(),
        (Z.current = {
          id: H.pointerId,
          x: H.clientX,
          y: H.clientY,
          touch: H.pointerType !== "mouse",
        }),
        H.currentTarget.setPointerCapture(H.pointerId));
    },
    ve = (H) => {
      const Ne = Z.current;
      if (!Ne || Ne.id !== H.pointerId) return;
      const Ue = H.clientX - Ne.x,
        at = H.clientY - Ne.y;
      ((Ne.x = H.clientX), (Ne.y = H.clientY), O(Ue, Ne.touch ? 0 : at));
    },
    Qe = (H) => {
      (Z.current?.id === H.pointerId && (Z.current = null),
        H.currentTarget.hasPointerCapture(H.pointerId) &&
          H.currentTarget.releasePointerCapture(H.pointerId));
    },
    we = (H) => {
      if (H.key === "ArrowLeft") O(-14, 0);
      else if (H.key === "ArrowRight") O(14, 0);
      else if (H.key === "ArrowUp") O(0, -14);
      else if (H.key === "ArrowDown") O(0, 14);
      else return;
      H.preventDefault();
    },
    P = async () => {
      try {
        (await navigator.clipboard.writeText(qm(f)), C("ok"));
      } catch {
        C("fail");
      }
      setTimeout(() => C(""), 2500);
    },
    L = () => {
      (d(defaultDesign), ae("front"));
    },
    Ae = oh(f);
  return (
    <div className="wira-forza-studio">
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        <div className="sticky top-16 z-20 min-w-0 self-start lg:top-24 lg:col-span-7">
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-[var(--shadow-card)]">
            <div
              role="group"
              tabIndex={0}
              aria-label="Football preview. Drag, or use arrow keys, to rotate the ball."
              onPointerDown={le}
              onPointerMove={ve}
              onPointerUp={Qe}
              onPointerCancel={Qe}
              onKeyDown={we}
              style={{
                touchAction: "pan-y",
              }}
              className="relative flex cursor-grab touch-pan-y select-none items-center justify-center bg-[radial-gradient(ellipse_at_50%_35%,#ffffff_0%,#eef3f9_70%)] py-3 active:cursor-grabbing lg:py-10"
            >
              <BallPreview
                config={f}
                rotation={T}
                className="pointer-events-none h-[210px] w-auto sm:h-[260px] lg:h-[480px]"
                label={`Custom football preview, ${v === "free" ? "custom angle" : viewLabels[v] + " view"}`}
              />
              <span className="tech pointer-events-none absolute left-3 top-3 hidden rounded bg-navy/90 px-2.5 py-1 text-[11px] uppercase tracking-wider text-white sm:block">
                Drag to rotate
              </span>
              <span className="tech pointer-events-none absolute right-3 top-3 rounded border border-line bg-white/90 px-2.5 py-1 text-[11px] uppercase tracking-wider text-slate">
                {f.size}
              </span>
            </div>
            <div
              className="flex items-center gap-2 overflow-x-auto border-t border-line px-3 py-2.5 sm:px-4"
              role="group"
              aria-label="Ball views"
            >
              <span className="tech mr-1 hidden shrink-0 text-[11px] uppercase tracking-wider text-slate sm:inline">
                View
              </span>
              {previewViews.map((H) => (
                <button
                  type="button"
                  aria-pressed={v === H}
                  onClick={() => ae(H)}
                  className={cn(
                    "h-10 shrink-0 rounded border px-4 text-[13px] font-bold transition-colors",
                    v === H
                      ? "border-electric bg-electric text-white"
                      : "border-line bg-white hover:border-navy",
                  )}
                  key={H}
                >
                  {viewLabels[H]}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="min-w-0 lg:col-span-5">
          <div className="rounded-[var(--radius-card)] border border-line bg-white shadow-[var(--shadow-card)]">
            <div
              role="tablist"
              aria-label="Customization steps"
              className="grid grid-cols-4 border-b border-line"
            >
              {studioTabs.map((H) => (
                <button
                  role="tab"
                  id={`studio-tab-${H.id}`}
                  aria-selected={o === H.id}
                  aria-controls="studio-panel"
                  type="button"
                  onClick={() => h(H.id)}
                  className={cn(
                    "min-h-12 border-b-[3px] px-1 py-2 text-[11px] font-extrabold leading-tight transition-colors min-[400px]:text-[12px] sm:text-[13px]",
                    o === H.id
                      ? "border-electric text-navy"
                      : "border-transparent text-slate hover:text-navy",
                  )}
                  key={H.id}
                >
                  {H.label}
                </button>
              ))}
            </div>
            <div
              id="studio-panel"
              role="tabpanel"
              aria-labelledby={`studio-tab-${o}`}
              className="p-5 sm:p-6"
            >
              {o === "summary" ? (
                <div>
                  <h3 className="text-lg font-extrabold">Design summary</h3>
                  <dl className="tech mt-4 divide-y divide-line rounded-lg border border-line text-[12.5px]">
                    {Ae.map((H) => (
                      <div
                        className="grid grid-cols-[7.5rem_1fr] gap-3 px-3.5 py-2.5"
                        key={H.label}
                      >
                        <dt className="text-slate">{H.label}</dt>
                        <dd className="break-words font-medium">{H.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button variant="ghost-dark" size="sm" onClick={P}>
                      <CopyIcon className="h-4 w-4" />
                      {" Copy summary"}
                    </Button>
                    <Button variant="ghost-dark" size="sm" onClick={L}>
                      <ResetIcon className="h-4 w-4" />
                      {" Reset design"}
                    </Button>
                  </div>
                  <p
                    role="status"
                    className="mt-2 min-h-5 text-xs font-bold text-electric-dark"
                  >
                    {g === "ok" && "Summary copied to clipboard."}
                    {g === "fail" &&
                      "Copy isn't available in this browser. Select the text above instead."}
                  </p>
                </div>
              ) : (
                <StudioControls
                  tab={o}
                  config={f}
                  set={te}
                  onZone={(H) => H && ae(H)}
                />
              )}
            </div>
            <div className="flex flex-col gap-3 border-t border-line bg-ice/60 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex gap-2">
                {o !== "summary" && (
                  <Button
                    variant="ghost-dark"
                    size="sm"
                    onClick={() =>
                      h(
                        studioTabs[
                          Math.min(
                            studioTabs.length - 1,
                            studioTabs.findIndex((H) => H.id === o) + 1,
                          )
                        ].id,
                      )
                    }
                  >
                    {"Next step "}
                    <ArrowRightIcon className="h-4 w-4" />
                  </Button>
                )}
              </div>
              <Button
                onClick={() =>
                  window.location.href = `mailto:zenithwira@gmail.com?subject=${encodeURIComponent("Custom football design enquiry")}&body=${encodeURIComponent("Hello WIRA,\n\nI would like to discuss this custom football design:\n\n" + qm(f))}`
                }
              >
                Request quote for this design
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
