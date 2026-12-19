// @ts-nocheck — the ball model is FORZA's original rotation / projection maths (minified names preserved).
import { useCallback, useEffect, useRef, useState } from "react";
import { Cx, Dm, Ex, Mx, Nx, Tm, ballModel, ballSizes, colourPalette, defaultDesign, ei, oh, panelDesigns, printColours, qm, viewLabels, zx } from "../forza/studio/ballModel";
import { BallPreview } from "../forza/studio/BallPreview";
import {
  Choice,
  ChoiceGroup,
  Disclosure,
  Field,
  Group,
  QuoteActions,
  Stage,
  StepFooter,
  SummaryList,
  Swatches,
  Tabs,
  UploadButton,
  ViewToggle,
  copyText,
  openQuote,
  panelAnim,
} from "./ui";
import { cn } from "../utils/cn";

const TABS = [
  { id: "ball", label: "Ball" },
  { id: "colour", label: "Colour" },
  { id: "branding", label: "Branding" },
  { id: "summary", label: "Summary" },
];
const VIEWS = ["front", "left", "right", "back", "top"];
const ZONES = [null, "front", "left", "right", "back", "top"];
const ITEMS = [
  { id: "logo", label: "Logo" },
  { id: "brand", label: "Name" },
  { id: "custom", label: "Text" },
];
const FRONT = ei(ballModel.front);

function Zones({ label, value, onChange }) {
  return (
    <ChoiceGroup label={label}>
      {ZONES.map((z) => (
        <Choice key={z ?? "off"} active={value === z} onClick={() => onChange(z)} className="min-h-10 min-w-[3.6rem] px-3.5 text-center text-[0.8rem]">
          {z ? viewLabels[z] : "Off"}
        </Choice>
      ))}
    </ChoiceGroup>
  );
}

export default function BallCustomizer() {
  const [design, setDesign] = useState(defaultDesign);
  const [tab, setTab] = useState("ball");
  const [item, setItem] = useState("logo");
  const [view, setView] = useState("front");
  const [rot, setRot] = useState(() => FRONT);
  const [status, setStatus] = useState("");
  const [uploadErr, setUploadErr] = useState("");
  const rotRef = useRef(rot);
  const anim = useRef(null);
  const drag = useRef(null);
  const pend = useRef({ dx: 0, dy: 0, raf: 0 });

  const applyRot = useCallback((m) => {
    rotRef.current = m;
    setRot(m);
  }, []);
  const stopAnim = () => {
    if (anim.current !== null) cancelAnimationFrame(anim.current);
    anim.current = null;
  };
  const goView = useCallback(
    (v) => {
      stopAnim();
      setView(v);
      const from = Dm(rotRef.current);
      const to = Dm(ei(ballModel[v]));
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return applyRot(ei(ballModel[v]));
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / 600);
        applyRot(Mx(Cx(from, to, 1 - Math.pow(1 - p, 3))));
        anim.current = p < 1 ? requestAnimationFrame(step) : null;
      };
      anim.current = requestAnimationFrame(step);
    },
    [applyRot],
  );
  useEffect(
    () => () => {
      stopAnim();
      cancelAnimationFrame(pend.current.raf);
    },
    [],
  );

  const set = (p) => setDesign((o) => ({ ...o, ...p }));
  const spin = (dx, dy) => {
    applyRot(Ex(Tm(Tm(zx(dx * 0.011), Nx(dy * 0.011)), rotRef.current)));
    setView("free");
  };
  /* Pointer drags are batched to one render per frame. */
  const queueSpin = (dx, dy) => {
    const p = pend.current;
    p.dx += dx;
    p.dy += dy;
    if (p.raf) return;
    p.raf = requestAnimationFrame(() => {
      const { dx: x, dy: y } = p;
      p.dx = p.dy = p.raf = 0;
      spin(x, y);
    });
  };
  const down = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    stopAnim();
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, touch: e.pointerType !== "mouse" };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    d.x = e.clientX;
    d.y = e.clientY;
    queueSpin(dx, d.touch ? 0 : dy);
  };
  const up = (e) => {
    if (drag.current?.id === e.pointerId) drag.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
  };
  const keys = (e) => {
    const k = { ArrowLeft: [-14, 0], ArrowRight: [14, 0], ArrowUp: [0, -14], ArrowDown: [0, 14] }[e.key];
    if (!k) return;
    e.preventDefault();
    spin(k[0], k[1]);
  };

  const onUpload = (file) => {
    if (!/^image\/(png|jpeg|svg\+xml|webp)$/.test(file.type)) return setUploadErr("Please choose a PNG, JPG, SVG or WebP image.");
    if (file.size > 2 * 1024 * 1024) return setUploadErr("That image is larger than 2 MB.");
    setUploadErr("");
    const r = new FileReader();
    r.onload = () => set({ logo: { ...design.logo, src: String(r.result), fileName: file.name, zone: design.logo.zone ?? "front" } });
    r.readAsDataURL(file);
  };
  const place = (key, zone) => {
    set({ [key]: { ...design[key], zone } });
    if (zone) goView(zone);
  };

  const rows = oh(design).map((r) => [r.label, r.value]);
  const index = TABS.findIndex((t) => t.id === tab);
  const panel = panelDesigns.find((p) => p.id === design.design);
  const colourName = (hex, list = colourPalette) => list.find((x) => x.hex.toLowerCase() === hex.toLowerCase())?.name;

  const quote = () => {
    openQuote("Custom football design enquiry", "I would like to discuss this custom football design.", qm(design));
    setStatus("Your email app should open. If it doesn’t, copy the summary and send it to zenithwira@gmail.com.");
  };
  const copy = async () => setStatus((await copyText(qm(design))) ? "Summary copied." : "Copy isn’t available in this browser — select the text above instead.");
  const reset = () => {
    setDesign(defaultDesign);
    setItem("logo");
    setTab("ball");
    setStatus("");
    setUploadErr("");
    goView("front");
  };

  return (
    <div className="wz grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24" data-customizer="football">
      {/* ---------------- preview ---------------- */}
      <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
        <Stage
          caption={design.size}
          sub={panel?.name}
          hint="Drag to rotate"
          toolbar={<ViewToggle label="Ball view" value={view === "free" ? null : view} onChange={goView} options={VIEWS.map((v) => ({ id: v, label: viewLabels[v] }))} />}
        >
          <div
            role="group"
            tabIndex={0}
            aria-label="Football preview. Drag, or use the arrow keys, to rotate the ball."
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            onKeyDown={keys}
            style={{ touchAction: "pan-y", maxHeight: "min(62svh, 34rem)" }}
            className="mx-auto mt-4 aspect-[2.24/2.34] w-full max-w-[32rem] cursor-grab select-none rounded-[var(--radius-wira)] active:cursor-grabbing"
          >
            <BallPreview config={design} rotation={rot} className="pointer-events-none h-full w-full" label={`Custom football preview, ${view === "free" ? "custom angle" : viewLabels[view] + " view"}`} />
          </div>
        </Stage>
      </div>

      {/* ---------------- controls ---------------- */}
      <div className="min-w-0">
        <Tabs items={TABS} value={tab} onChange={setTab} label="Customization steps" prefix="bz" />
        <div id="bz-panel" role="tabpanel" aria-labelledby={`bz-tab-${tab}`} key={tab} className={cn("min-h-[27rem] pt-8", panelAnim)}>
          {tab === "ball" && (
            <div className="space-y-9">
              <Group label="Size" aside={design.size}>
                <ChoiceGroup label="Ball size">
                  {ballSizes.map((s) => (
                    <Choice key={s} active={design.size === s} onClick={() => set({ size: s })}>
                      {s}
                    </Choice>
                  ))}
                </ChoiceGroup>
              </Group>
              <Group label="Panels" aside={panel?.note}>
                <div role="radiogroup" aria-label="Panel design" className="grid grid-cols-2 gap-3">
                  {panelDesigns.map((p) => (
                    <Choice key={p.id} active={design.design === p.id} onClick={() => set({ design: p.id })} className="flex flex-col items-center gap-2 px-3 py-4 text-center">
                      <BallPreview simple config={{ ...design, design: p.id }} rotation={FRONT} className="h-20 w-20" label={`${p.name} preview`} />
                      <span>{p.name}</span>
                    </Choice>
                  ))}
                </div>
              </Group>
            </div>
          )}

          {tab === "colour" && (
            <div className="space-y-9">
              <Group label="Main" aside={colourName(design.main)}>
                <Swatches options={colourPalette} value={design.main} onChange={(hex) => set({ main: hex })} label="Main colour" />
              </Group>
              <Group label="Accent" aside={colourName(design.accent)}>
                <Swatches options={colourPalette} value={design.accent} onChange={(hex) => set({ accent: hex })} label="Accent colour" />
              </Group>
            </div>
          )}

          {tab === "branding" && (
            <div className="space-y-9">
              <ChoiceGroup label="Branding element">
                {ITEMS.map((i) => (
                  <Choice key={i.id} active={item === i.id} onClick={() => setItem(i.id)}>
                    {i.label}
                  </Choice>
                ))}
              </ChoiceGroup>

              {item === "logo" && (
                <>
                  <Group label="Placement" aside={design.logo.zone ? viewLabels[design.logo.zone] : "Off"}>
                    <Zones label="Logo placement" value={design.logo.zone} onChange={(z) => place("logo", z)} />
                  </Group>
                  <Group label="Artwork" aside={design.logo.fileName ?? "Placeholder mark"}>
                    <div className="flex flex-wrap items-center gap-3">
                      <UploadButton id="bz-logo" accept="image/png,image/jpeg,image/svg+xml,image/webp" onFile={onUpload}>
                        {design.logo.src ? "Replace logo" : "Upload logo"}
                      </UploadButton>
                      {design.logo.src && (
                        <button type="button" onClick={() => set({ logo: { ...design.logo, src: null, fileName: null } })} className="mono min-h-11 text-[0.7rem] uppercase tracking-[0.18em] text-silver hover:text-ivory">
                          Remove
                        </button>
                      )}
                    </div>
                    <p className="mt-3 text-[0.82rem] text-silver/65">PNG, JPG, SVG or WebP · up to 2 MB · stays in your browser</p>
                    <p role="alert" className="mt-1 min-h-[1.1rem] text-[0.8rem] text-[#F0A3A3]">
                      {uploadErr}
                    </p>
                  </Group>
                </>
              )}
              {item === "brand" && (
                <>
                  <Field label="Brand name" id="bz-brand" maxLength={14} value={design.brand.text} placeholder="Your brand" onChange={(e) => set({ brand: { ...design.brand, text: e.target.value } })} onFocus={() => design.brand.zone && goView(design.brand.zone)} />
                  <Group label="Placement" aside={design.brand.zone ? viewLabels[design.brand.zone] : "Off"}>
                    <Zones label="Brand name placement" value={design.brand.zone} onChange={(z) => place("brand", z)} />
                  </Group>
                </>
              )}
              {item === "custom" && (
                <>
                  <Field label="Custom text" id="bz-custom" maxLength={18} value={design.custom.text} placeholder="e.g. Season 2026" onChange={(e) => set({ custom: { ...design.custom, text: e.target.value } })} onFocus={() => design.custom.zone && goView(design.custom.zone)} />
                  <Group label="Placement" aside={design.custom.zone ? viewLabels[design.custom.zone] : "Off"}>
                    <Zones label="Custom text placement" value={design.custom.zone} onChange={(z) => place("custom", z)} />
                  </Group>
                </>
              )}

              <Disclosure title="Print colour" hint={colourName(design.printColour, printColours)}>
                <Swatches options={printColours} value={design.printColour} onChange={(hex) => set({ printColour: hex })} label="Print colour" />
              </Disclosure>
            </div>
          )}

          {tab === "summary" && (
            <div>
              <SummaryList rows={rows} />
              <QuoteActions onQuote={quote} onCopy={copy} onReset={reset} status={status} />
            </div>
          )}
        </div>
        <StepFooter index={index} total={TABS.length} onPrev={() => setTab(TABS[Math.max(0, index - 1)].id)} onNext={() => setTab(TABS[Math.min(TABS.length - 1, index + 1)].id)} />
      </div>
    </div>
  );
}
