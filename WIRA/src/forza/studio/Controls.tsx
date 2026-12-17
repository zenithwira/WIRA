// @ts-nocheck
import { useRef } from "react";
import { cn } from "../utils/cn";
import { CheckIcon, CloseIcon, UploadIcon } from "../components/ui/icons";
import {
  ballModel,
  ballSizes,
  colourPalette,
  ei,
  panelDesigns,
  printColours,
  viewLabels,
} from "./ballModel";
import { BallPreview } from "./BallPreview";

export const Ox = ei(ballModel.front);

export function ColourSelect({ label, value, options, onChange }) {
  const h = options.find((v) => v.hex.toLowerCase() === value.toLowerCase());
  return (
    <fieldset>
      <legend className="mb-3 flex w-full items-baseline justify-between text-sm font-extrabold">
        {label}
        <span className="tech text-xs font-normal text-slate">{h?.name}</span>
      </legend>
      <div
        className="flex flex-wrap gap-2.5"
        role="radiogroup"
        aria-label={label}
      >
        {options.map((v) => {
          const M = v.hex.toLowerCase() === value.toLowerCase();
          return (
            <button
              type="button"
              role="radio"
              aria-checked={M}
              aria-label={v.name}
              title={v.name}
              onClick={() => onChange(v.hex)}
              className={cn(
                "relative h-11 w-11 rounded-full border-2 p-[3px] transition-colors",
                M ? "border-electric" : "border-transparent hover:border-line",
              )}
              key={v.hex}
            >
              <span
                className="flex h-full w-full items-center justify-center rounded-full border border-black/15"
                style={{
                  background:
                    v.hex === "auto"
                      ? "linear-gradient(135deg,#fff 50%,#0B1930 50%)"
                      : v.hex,
                }}
              >
                {M && (
                  <CheckIcon
                    className="h-4 w-4"
                    style={{
                      color:
                        v.hex === "auto"
                          ? "#1479E8"
                          : isLightColour(v.hex)
                            ? "#0B1930"
                            : "#fff",
                    }}
                    strokeWidth={3}
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function isLightColour(u) {
  if (u === "auto") return true;
  const f = parseInt(u.slice(1), 16);
  return (
    (0.299 * ((f >> 16) & 255) + 0.587 * ((f >> 8) & 255) + 0.114 * (f & 255)) /
      255 >
    0.62
  );
}

export function ZoneSelect({ label, value, onChange }) {
  const o = [null, "front", "left", "right", "back", "top"];
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="flex flex-wrap gap-1.5"
    >
      {o.map((h) => (
        <button
          type="button"
          role="radio"
          aria-checked={value === h}
          onClick={() => onChange(h)}
          className={cn(
            "h-10 min-w-[3.25rem] rounded border px-3 text-[13px] font-bold transition-colors",
            value === h
              ? "border-navy bg-navy text-white"
              : "border-line bg-white text-navy hover:border-navy",
          )}
          key={h ?? "off"}
        >
          {h ? viewLabels[h] : "Off"}
        </button>
      ))}
    </div>
  );
}

export function StudioControls({ config, set, onZone, tab }) {
  const h = useRef(null),
    v = useRef(null),
    M = (T) => {
      if (!T) return;
      const x = v.current;
      if (!/^image\/(png|jpeg|svg\+xml|webp)$/.test(T.type)) {
        x.textContent = "Please choose a PNG, JPG, SVG or WebP image.";
        return;
      }
      if (T.size > 2 * 1024 * 1024) {
        x.textContent =
          "Image is larger than 2 MB. Please choose a smaller file.";
        return;
      }
      x.textContent = "";
      const g = new FileReader();
      ((g.onload = () =>
        set({
          logo: {
            ...config.logo,
            src: String(g.result),
            fileName: T.name,
            zone: config.logo.zone ?? "front",
          },
        })),
        g.readAsDataURL(T));
    };
  return tab === "colour" ? (
    <div className="space-y-7">
      <ColourSelect
        label="Main colour (hexagon panels)"
        value={config.main}
        options={colourPalette}
        onChange={(T) =>
          set({
            main: T,
          })
        }
      />
      <ColourSelect
        label="Accent colour (pentagons / bands)"
        value={config.accent}
        options={colourPalette}
        onChange={(T) =>
          set({
            accent: T,
          })
        }
      />
      <fieldset>
        <legend className="mb-3 text-sm font-extrabold">Ball size</legend>
        <div
          role="radiogroup"
          aria-label="Ball size"
          className="flex flex-wrap gap-2"
        >
          {ballSizes.map((T) => (
            <button
              type="button"
              role="radio"
              aria-checked={config.size === T}
              onClick={() =>
                set({
                  size: T,
                })
              }
              className={cn(
                "tech h-10 rounded border px-4 text-xs font-medium transition-colors",
                config.size === T
                  ? "border-navy bg-navy text-white"
                  : "border-line bg-white hover:border-navy",
              )}
              key={T}
            >
              {T}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  ) : tab === "panels" ? (
    <fieldset>
      <legend className="mb-3 text-sm font-extrabold">Panel design</legend>
      <div
        role="radiogroup"
        aria-label="Panel design"
        className="grid grid-cols-2 gap-3"
      >
        {panelDesigns.map((T) => {
          const x = config.design === T.id;
          return (
            <button
              type="button"
              role="radio"
              aria-checked={x}
              onClick={() =>
                set({
                  design: T.id,
                })
              }
              className={cn(
                "flex flex-col items-center gap-2 rounded-xl border-2 bg-white p-3 text-center transition-colors",
                x ? "border-electric" : "border-line hover:border-navy",
              )}
              key={T.id}
            >
              <BallPreview
                simple
                config={{
                  ...config,
                  design: T.id,
                }}
                rotation={Ox}
                className="h-24 w-24"
                label={`${T.name} preview`}
              />
              <span className="text-sm font-extrabold">{T.name}</span>
              <span className="text-xs leading-snug text-slate">{T.note}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  ) : (
    <div className="space-y-7">
      <fieldset>
        <legend className="mb-1 text-sm font-extrabold">Logo placement</legend>
        <p className="mb-3 text-xs text-slate">
          Pick a panel. The ball rotates to show it.
        </p>
        <ZoneSelect
          label="Logo placement"
          value={config.logo.zone}
          onChange={(T) => {
            (set({
              logo: {
                ...config.logo,
                zone: T,
              },
            }),
              onZone(T));
          }}
        />
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <input
            ref={h}
            type="file"
            accept="image/png,image/jpeg,image/svg+xml,image/webp"
            className="sr-only"
            id="logo-upload"
            onChange={(T) => {
              (M(T.target.files?.[0]), (T.target.value = ""));
            }}
          />
          <label
            htmlFor="logo-upload"
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded border border-line bg-white px-4 text-[13px] font-bold hover:border-navy focus-within:outline focus-within:outline-2"
          >
            <UploadIcon className="h-4 w-4" />
            {" Upload your logo"}
          </label>
          {config.logo.src && (
            <button
              type="button"
              onClick={() =>
                set({
                  logo: {
                    ...config.logo,
                    src: null,
                    fileName: null,
                  },
                })
              }
              className="inline-flex h-10 items-center gap-1.5 rounded px-3 text-[13px] font-bold text-slate hover:text-navy"
            >
              <CloseIcon className="h-4 w-4" />
              {" Remove "}
              {config.logo.fileName}
            </button>
          )}
        </div>
        <p className="mt-2 text-xs text-slate">
          {config.logo.src
            ? "Your logo is shown for preview only; it stays in your browser."
            : "Showing a placeholder mark. Upload PNG, JPG, SVG or WebP (max 2 MB) to preview your own."}
        </p>
        <p
          ref={v}
          role="alert"
          className="mt-1 text-xs font-bold text-red-700"
        />
      </fieldset>
      <div>
        <label
          htmlFor="brand-text"
          className="mb-2 block text-sm font-extrabold"
        >
          Brand name
        </label>
        <input
          id="brand-text"
          type="text"
          maxLength={14}
          value={config.brand.text}
          onChange={(T) =>
            set({
              brand: {
                ...config.brand,
                text: T.target.value,
              },
            })
          }
          onFocus={() => config.brand.zone && onZone(config.brand.zone)}
          placeholder="e.g. YOUR BRAND"
          className="h-12 w-full rounded-md border border-line bg-white px-4 text-[15px] font-semibold placeholder:font-normal placeholder:text-slate/70 focus:border-electric"
        />
        <p className="mb-2 mt-3 text-xs text-slate">Placement</p>
        <ZoneSelect
          label="Brand name placement"
          value={config.brand.zone}
          onChange={(T) => {
            (set({
              brand: {
                ...config.brand,
                zone: T,
              },
            }),
              onZone(T));
          }}
        />
      </div>
      <div>
        <label
          htmlFor="custom-text"
          className="mb-2 block text-sm font-extrabold"
        >
          Custom text
        </label>
        <input
          id="custom-text"
          type="text"
          maxLength={18}
          value={config.custom.text}
          onChange={(T) =>
            set({
              custom: {
                ...config.custom,
                text: T.target.value,
              },
            })
          }
          onFocus={() => config.custom.zone && onZone(config.custom.zone)}
          placeholder="e.g. Season 2026"
          className="h-12 w-full rounded-md border border-line bg-white px-4 text-[15px] font-semibold placeholder:font-normal placeholder:text-slate/70 focus:border-electric"
        />
        <p className="mb-2 mt-3 text-xs text-slate">Placement</p>
        <ZoneSelect
          label="Custom text placement"
          value={config.custom.zone}
          onChange={(T) => {
            (set({
              custom: {
                ...config.custom,
                zone: T,
              },
            }),
              onZone(T));
          }}
        />
      </div>
      <ColourSelect
        label="Print colour"
        value={config.printColour}
        options={printColours}
        onChange={(T) =>
          set({
            printColour: T,
          })
        }
      />
    </div>
  );
}
