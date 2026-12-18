import { useMemo, useState } from "react";
import { GarmentSvgPreview, FINISHING_EXTRAS, NECK_LABELS, type CustomElementKey, type CustomElementPositions } from "../meridian/GarmentPreview";
import {
  ACCENT_COLOURS,
  CREST_PRESETS,
  CUSTOMIZER_PRODUCTS,
  DECORATION_METHODS,
  FABRICS,
  FITS,
  LOGO_PLACEMENTS,
  NUMBER_PLACEMENTS,
  PATTERNS,
  PRIMARY_COLOURS,
  SIZES,
  TYPOGRAPHY_STYLES,
} from "../meridian/siteData";
import {
  Choice,
  ChoiceGroup,
  Disclosure,
  Field,
  Group,
  QuoteActions,
  Range,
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
  { id: "garment", label: "Garment" },
  { id: "fabric", label: "Fabric" },
  { id: "colour", label: "Colour" },
  { id: "branding", label: "Branding" },
  { id: "personalise", label: "Personalise" },
  { id: "fit", label: "Fit" },
  { id: "summary", label: "Summary" },
];

const GROUPS = ["All", "Match & Team", "Training & Outer", "Gym & Compression"] as const;
const GROUP_SHORT: Record<string, string> = { All: "All", "Match & Team": "Match", "Training & Outer": "Training", "Gym & Compression": "Gym" };
const CREST_SHORT: Record<string, string> = { shield: "Shield", wing: "Wing", crown: "Star", none: "None" };
const METHOD_SHORT: Record<string, string> = { sublimation: "Sublimation", embroidery: "Embroidery", screen: "Screen print", "heat-transfer": "Heat transfer" };
const PLACE_SHORT: Record<string, string> = {
  "front-left": "Chest left",
  "front-centre": "Chest centre",
  "front-right": "Chest right",
  "back-upper": "Back neck",
  "sleeve-left": "Sleeve",
  "shorts-thigh": "Thigh",
};
const NUMBER_SHORT: Record<string, string> = { back: "Back", front: "Chest", shorts: "Shorts", both: "All three", none: "None" };
const ZONES = [
  { id: "bodyColour", label: "Body", list: PRIMARY_COLOURS },
  { id: "secondaryColour", label: "Secondary", list: PRIMARY_COLOURS },
  { id: "sleeveColour", label: "Sleeves", list: PRIMARY_COLOURS },
  { id: "collarColour", label: "Collar", list: ACCENT_COLOURS },
  { id: "sidePanelColour", label: "Panels", list: ACCENT_COLOURS },
] as const;
type ZoneKey = (typeof ZONES)[number]["id"];

const DEFAULT_POS: CustomElementPositions = {
  phrase: { x: 200, y: 206 },
  frontNumber: { x: 200, y: 246 },
  shortsNumber: { x: 144, y: 288 },
  initials: { x: 152, y: 148 },
  playerName: { x: 200, y: 132 },
  backNumber: { x: 200, y: 262 },
};

const DEFAULTS = {
  productId: "football-jersey",
  fabricId: "poly-performance",
  bodyColour: PRIMARY_COLOURS[0].hex,
  secondaryColour: PRIMARY_COLOURS[1].hex,
  sleeveColour: PRIMARY_COLOURS[0].hex,
  collarColour: ACCENT_COLOURS[0].hex,
  sidePanelColour: ACCENT_COLOURS[0].hex,
  patternId: "stripes",
  fitId: "regular",
  size: "L" as string,
  playerName: "ATHLETE",
  squadNumber: "10",
  numberPlacement: "back",
  initials: "",
  customPhrase: "",
  fontId: "block",
  textColour: ACCENT_COLOURS[1].hex,
  logoAsset: "shield",
  uploadedLogoUrl: null as string | null,
  uploadedFileName: "",
  decorationMethod: "embroidery",
  logoPos: { x: 248, y: 146 },
  logoScale: 1,
  logoRotation: 0,
  elementPositions: DEFAULT_POS,
  neckLabel: NECK_LABELS[0],
  extras: ["Hang tag"] as string[],
  angle: 0,
};
type Cfg = typeof DEFAULTS;

export default function GarmentCustomizer() {
  const [tab, setTab] = useState("garment");
  const [c, setC] = useState<Cfg>(DEFAULTS);
  const [zone, setZone] = useState<ZoneKey>("bodyColour");
  const [group, setGroup] = useState<string>("All");
  const [status, setStatus] = useState("");
  const [uploadErr, setUploadErr] = useState("");
  const set = (p: Partial<Cfg>) => setC((o) => ({ ...o, ...p }));

  const product = useMemo(() => CUSTOMIZER_PRODUCTS.find((p) => p.id === c.productId) ?? CUSTOMIZER_PRODUCTS[0], [c.productId]);
  const fabric = FABRICS[c.fabricId] ?? FABRICS["poly-performance"];
  const pattern = PATTERNS.find((p) => p.id === c.patternId) ?? PATTERNS[0];
  const fit = FITS.find((f) => f.id === c.fitId) ?? FITS[0];
  const font = TYPOGRAPHY_STYLES.find((f) => f.id === c.fontId) ?? TYPOGRAPHY_STYLES[0];
  const deco = DECORATION_METHODS.find((d) => d.id === c.decorationMethod) ?? DECORATION_METHODS[0];
  const colourName = (hex: string) => [...PRIMARY_COLOURS, ...ACCENT_COLOURS].find((x) => x.hex.toLowerCase() === hex.toLowerCase())?.name ?? hex.toUpperCase();
  const index = TABS.findIndex((t) => t.id === tab);
  const hasLogo = c.logoAsset !== "none" || !!c.uploadedLogoUrl;
  const activePlacement = LOGO_PLACEMENTS.find((p) => Math.abs(c.logoPos.x - p.x) < 10 && Math.abs(c.logoPos.y - p.y) < 10)?.id;
  const zoneDef = ZONES.find((z) => z.id === zone)!;

  const pickProduct = (id: string) => {
    const p = CUSTOMIZER_PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    set({ productId: id, fabricId: p.supportedFabrics.includes(c.fabricId) ? c.fabricId : p.defaultFabric });
  };

  const onUpload = (file: File) => {
    if (!file.type.startsWith("image/")) return setUploadErr("Please choose a PNG, JPG, SVG or WebP image.");
    if (file.size > 2 * 1024 * 1024) return setUploadErr("That image is larger than 2 MB.");
    setUploadErr("");
    const r = new FileReader();
    r.onload = () => typeof r.result === "string" && set({ uploadedLogoUrl: r.result, uploadedFileName: file.name });
    r.readAsDataURL(file);
  };

  const rows: [string, string][] = [
    ["Garment", `${product.name} · ${fit.name} · Size ${c.size}`],
    ["Fabric", `${fabric.name} · ${fabric.gsm}`],
    ["Colour", `Body ${colourName(c.bodyColour)} · Secondary ${colourName(c.secondaryColour)} · Sleeves ${colourName(c.sleeveColour)} · Collar ${colourName(c.collarColour)} · Panels ${colourName(c.sidePanelColour)}`],
    ["Pattern", `${pattern.name} (${pattern.method})`],
    ["Branding", `${c.uploadedLogoUrl ? `Uploaded logo (${c.uploadedFileName})` : (CREST_PRESETS.find((x) => x.id === c.logoAsset)?.name ?? "None")} · ${deco.name}`],
    [
      "Personalise",
      [
        c.playerName && `Name: ${c.playerName}`,
        c.squadNumber && c.numberPlacement !== "none" && `No. ${c.squadNumber} (${NUMBER_SHORT[c.numberPlacement].toLowerCase()})`,
        c.initials && `Initials: ${c.initials}`,
        c.customPhrase && `Chest text: “${c.customPhrase}”`,
      ]
        .filter(Boolean)
        .join(" · ") || "None",
    ],
    ["Trims", [c.neckLabel, ...c.extras].join(", ")],
  ];
  const details = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const reference = `CFG-${product.id.slice(0, 3).toUpperCase()}-${c.fabricId.slice(0, 3).toUpperCase()}-${c.fitId[0].toUpperCase()}${c.size}-${c.patternId.slice(0, 3).toUpperCase()}`;

  const quote = () => {
    openQuote(`Garment customization enquiry — ${product.name}`, "I would like to discuss this garment design.", details);
    setStatus(`Your email app should open. If it doesn’t, copy the summary and send it to zenithwira@gmail.com.`);
  };
  const copy = async () => setStatus((await copyText(`Garment design brief\n${details}`)) ? "Summary copied." : "Copy isn’t available in this browser — select the text above instead.");
  const reset = () => {
    setC(DEFAULTS);
    setZone("bodyColour");
    setTab("garment");
    setStatus("");
    setUploadErr("");
  };

  const previewProps = {
    product,
    fabric: c.fabricId,
    bodyColour: c.bodyColour,
    secondaryColour: c.secondaryColour,
    sleeveColour: c.sleeveColour,
    collarColour: c.collarColour,
    sidePanelColour: c.sidePanelColour,
    pattern: c.patternId,
    fit: c.fitId,
    playerName: c.playerName,
    squadNumber: c.squadNumber,
    numberPlacement: c.numberPlacement,
    initials: c.initials,
    customPhrase: c.customPhrase,
    fontFamily: font.family,
    textColour: c.textColour,
    logoAsset: c.logoAsset,
    uploadedLogoUrl: c.uploadedLogoUrl,
    decorationMethod: c.decorationMethod,
    logoPos: c.logoPos,
    logoScale: c.logoScale,
    logoRotation: c.logoRotation,
    neckLabel: c.neckLabel,
    extras: c.extras,
    angle: c.angle,
    elementPositions: c.elementPositions,
  };
  const products = group === "All" ? CUSTOMIZER_PRODUCTS : CUSTOMIZER_PRODUCTS.filter((p) => p.group === group);
  const toggleExtra = (x: string) => set({ extras: c.extras.includes(x) ? c.extras.filter((y) => y !== x) : [...c.extras, x] });

  return (
    <div className="wz grid gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16 xl:gap-24" data-customizer="garment">
      {/* ---------------- preview ---------------- */}
      <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
        <Stage
          caption={product.name}
          sub={`${fit.name} · ${c.size}`}
          hint="Drag marks on the garment to move them"
          toolbar={
            <ViewToggle
              label="Garment view"
              value={c.angle === 180 ? 180 : 0}
              onChange={(a) => set({ angle: a })}
              options={[
                { id: 0, label: "Front" },
                { id: 180, label: "Back" },
              ]}
            />
          }
        >
          <div className="mx-auto mt-4 aspect-[400/460] w-full max-w-[34rem]" style={{ maxHeight: "min(64svh, 36rem)" }}>
            <div key={product.id} className={cn("h-full w-full", panelAnim)}>
              <GarmentSvgPreview
                {...previewProps}
                onDragLogo={(p) => set({ logoPos: p })}
                onDragElement={(k: CustomElementKey, p) => setC((o) => ({ ...o, elementPositions: { ...o.elementPositions, [k]: p } }))}
              />
            </div>
          </div>
        </Stage>
      </div>

      {/* ---------------- controls ---------------- */}
      <div className="min-w-0">
        <Tabs items={TABS} value={tab} onChange={setTab} label="Customization steps" prefix="gz" />
        <div id="gz-panel" role="tabpanel" aria-labelledby={`gz-tab-${tab}`} key={tab} className={cn("min-h-[27rem] pt-8", panelAnim)}>
          {tab === "garment" && (
            <div className="space-y-8">
              <ChoiceGroup label="Garment type">
                {GROUPS.map((g) => (
                  <Choice key={g} active={group === g} onClick={() => setGroup(g)} className="min-h-10 px-3.5 text-[0.8rem]">
                    {GROUP_SHORT[g]}
                  </Choice>
                ))}
              </ChoiceGroup>
              <div role="radiogroup" aria-label="Garment" className="grid grid-cols-2 gap-2.5">
                {products.map((p) => (
                  <Choice key={p.id} active={c.productId === p.id} onClick={() => pickProduct(p.id)}>
                    {p.name}
                  </Choice>
                ))}
              </div>
            </div>
          )}

          {tab === "fabric" && (
            <div role="radiogroup" aria-label="Fabric" className="space-y-2.5">
              {Object.values(FABRICS).map((f) => {
                const on = c.fabricId === f.id;
                const rec = product.supportedFabrics.includes(f.id);
                return (
                  <Choice key={f.id} active={on} onClick={() => set({ fabricId: f.id })} className="block w-full py-3">
                    <span className="flex items-baseline justify-between gap-4">
                      <span>{f.name}</span>
                      <span className="mono shrink-0 text-[0.68rem] font-normal tracking-[0.06em] text-silver/70">
                        {rec && <span className="mr-2.5 text-ivory/80">Recommended</span>}
                        {f.gsm}
                      </span>
                    </span>
                    {on && (
                      <span className="mt-2 block text-[0.82rem] font-normal leading-relaxed text-silver/85">
                        <span className="mono mb-1 block text-[0.68rem] tracking-[0.04em] text-silver/60">{f.composition}</span>
                        {f.note}
                      </span>
                    )}
                  </Choice>
                );
              })}
            </div>
          )}

          {tab === "colour" && (
            <div className="space-y-9">
              <Group label="Area" aside={colourName(c[zone])}>
                <ChoiceGroup label="Colour area">
                  {ZONES.map((z) => (
                    <Choice key={z.id} active={zone === z.id} onClick={() => setZone(z.id)} className="min-h-10 px-3.5 text-[0.8rem]">
                      {z.label}
                    </Choice>
                  ))}
                </ChoiceGroup>
                <div className="mt-5">
                  <Swatches options={zoneDef.list as unknown as { name: string; hex: string }[]} value={c[zone]} onChange={(hex) => set({ [zone]: hex } as Partial<Cfg>)} label={`${zoneDef.label} colour`} custom />
                </div>
              </Group>
              <Group label="Pattern" aside={pattern.method}>
                <ChoiceGroup label="Pattern">
                  {PATTERNS.map((p) => (
                    <Choice key={p.id} active={c.patternId === p.id} onClick={() => set({ patternId: p.id })}>
                      {p.name.replace(" colours", "").replace(" patterns", "").replace("Custom design", "Custom")}
                    </Choice>
                  ))}
                </ChoiceGroup>
              </Group>
            </div>
          )}

          {tab === "branding" && (
            <div className="space-y-9">
              <Group label="Logo" aside={c.uploadedLogoUrl ? c.uploadedFileName : undefined}>
                <ChoiceGroup label="Logo">
                  {CREST_PRESETS.map((x) => (
                    <Choice key={x.id} active={!c.uploadedLogoUrl && c.logoAsset === x.id} onClick={() => set({ uploadedLogoUrl: null, uploadedFileName: "", logoAsset: x.id })}>
                      {CREST_SHORT[x.id]}
                    </Choice>
                  ))}
                </ChoiceGroup>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <UploadButton id="gz-logo" accept="image/png,image/jpeg,image/svg+xml,image/webp" onFile={onUpload}>
                    {c.uploadedLogoUrl ? "Replace logo" : "Upload logo"}
                  </UploadButton>
                  {c.uploadedLogoUrl && (
                    <button type="button" onClick={() => set({ uploadedLogoUrl: null, uploadedFileName: "" })} className="mono min-h-11 text-[0.7rem] uppercase tracking-[0.18em] text-silver hover:text-ivory">
                      Remove
                    </button>
                  )}
                </div>
                <p role="alert" className="mt-2 min-h-[1.1rem] text-[0.8rem] text-[#F0A3A3]">
                  {uploadErr}
                </p>
              </Group>
              {hasLogo && (
                <Group label="Placement">
                  <ChoiceGroup label="Logo placement">
                    {LOGO_PLACEMENTS.map((p) => (
                      <Choice key={p.id} active={activePlacement === p.id} onClick={() => set({ angle: p.viewAngle, logoPos: { x: p.x, y: p.y } })}>
                        {PLACE_SHORT[p.id]}
                      </Choice>
                    ))}
                  </ChoiceGroup>
                </Group>
              )}
              <Group label="Method" aside={deco.name}>
                <ChoiceGroup label="Decoration method">
                  {DECORATION_METHODS.map((m) => (
                    <Choice key={m.id} active={c.decorationMethod === m.id} onClick={() => set({ decorationMethod: m.id })}>
                      {METHOD_SHORT[m.id]}
                    </Choice>
                  ))}
                </ChoiceGroup>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-silver/75">{deco.note}</p>
              </Group>
              {hasLogo && (
                <Disclosure title="Size & rotation" hint={`${Math.round(c.logoScale * 100)}% · ${c.logoRotation}°`}>
                  <Range label="Scale" id="gz-scale" min={0.6} max={1.7} step={0.05} value={c.logoScale} display={`${Math.round(c.logoScale * 100)}%`} onChange={(e) => set({ logoScale: Number(e.target.value) })} />
                  <Range label="Rotation" id="gz-rot" min={-45} max={45} step={5} value={c.logoRotation} display={`${c.logoRotation}°`} onChange={(e) => set({ logoRotation: Number(e.target.value) })} />
                </Disclosure>
              )}
            </div>
          )}

          {tab === "personalise" && (
            <div className="space-y-9">
              <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
                <Field label="Name" id="gz-name" maxLength={14} value={c.playerName} placeholder="Player name" onChange={(e) => set({ playerName: e.target.value, angle: 180 })} />
                <Field label="Number" id="gz-num" maxLength={3} inputMode="numeric" value={c.squadNumber} placeholder="10" onChange={(e) => set({ squadNumber: e.target.value })} />
                <Field label="Initials" id="gz-ini" maxLength={4} value={c.initials} placeholder="Chest or thigh" onChange={(e) => set({ initials: e.target.value, angle: 0 })} />
                <Field label="Chest text" id="gz-phrase" maxLength={22} value={c.customPhrase} placeholder="Team or sponsor" onChange={(e) => set({ customPhrase: e.target.value, angle: 0 })} />
              </div>
              <Group label="Number placement">
                <ChoiceGroup label="Number placement">
                  {NUMBER_PLACEMENTS.map((n) => (
                    <Choice
                      key={n.id}
                      active={c.numberPlacement === n.id}
                      onClick={() => set({ numberPlacement: n.id, ...(n.id === "back" ? { angle: 180 } : n.id === "front" || n.id === "shorts" ? { angle: 0 } : {}) })}
                    >
                      {NUMBER_SHORT[n.id]}
                    </Choice>
                  ))}
                </ChoiceGroup>
              </Group>
              <Disclosure title="Typeface & colour" hint={`${font.name}`}>
                <ChoiceGroup label="Typeface">
                  {TYPOGRAPHY_STYLES.map((t) => (
                    <Choice key={t.id} active={c.fontId === t.id} onClick={() => set({ fontId: t.id })}>
                      {t.name}
                    </Choice>
                  ))}
                </ChoiceGroup>
                <Group label="Text colour" aside={colourName(c.textColour)}>
                  <Swatches options={ACCENT_COLOURS} value={c.textColour} onChange={(hex) => set({ textColour: hex })} label="Text colour" custom />
                </Group>
              </Disclosure>
            </div>
          )}

          {tab === "fit" && (
            <div className="space-y-9">
              <Group label="Fit" aside={fit.sub}>
                <ChoiceGroup label="Fit">
                  {FITS.map((f) => (
                    <Choice key={f.id} active={c.fitId === f.id} onClick={() => set({ fitId: f.id })}>
                      {f.name.replace(" fit", "")}
                    </Choice>
                  ))}
                </ChoiceGroup>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-silver/75">{fit.desc}</p>
              </Group>
              <Group label="Size" aside={`${product.measurements[c.size]?.primary} · ${product.measurements[c.size]?.secondary}`}>
                <div role="radiogroup" aria-label="Size" className="grid grid-cols-6 gap-2">
                  {SIZES.map((s) => (
                    <Choice key={s} active={c.size === s} onClick={() => set({ size: s })} className="mono px-0 text-center text-[0.8rem]">
                      {s}
                    </Choice>
                  ))}
                </div>
              </Group>
              <Disclosure title="Trims & finishing" hint={`${c.neckLabel.replace(" neck label", "")}`}>
                <Group label="Neck label">
                  <ChoiceGroup label="Neck label">
                    {NECK_LABELS.map((n) => (
                      <Choice key={n} active={c.neckLabel === n} onClick={() => set({ neckLabel: n })}>
                        {n.replace(" neck label", "")}
                      </Choice>
                    ))}
                  </ChoiceGroup>
                </Group>
                <Group label="Extras">
                  <div className="flex flex-wrap gap-2" role="group" aria-label="Finishing extras">
                    {FINISHING_EXTRAS.map((x) => (
                      <Choice key={x} kind="toggle" active={c.extras.includes(x)} onClick={() => toggleExtra(x)}>
                        {x}
                      </Choice>
                    ))}
                  </div>
                </Group>
              </Disclosure>
            </div>
          )}

          {tab === "summary" && (
            <div>
              <SummaryList rows={[...rows, ["Reference", reference]]} />
              <QuoteActions onQuote={quote} onCopy={copy} onReset={reset} status={status} />
            </div>
          )}
        </div>
        <StepFooter index={index} total={TABS.length} onPrev={() => setTab(TABS[Math.max(0, index - 1)].id)} onNext={() => setTab(TABS[Math.min(TABS.length - 1, index + 1)].id)} />
      </div>
    </div>
  );
}
