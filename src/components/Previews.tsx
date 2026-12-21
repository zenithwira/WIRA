import Image, { type StaticImageData } from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { IMG } from "../assets";
import type { Capability } from "../data";

/* Real, rendered interface previews (HTML/CSS) composed with art-directed photography.
   Everything inside a <Browser> scales with its own width using container units. */
const f = (n: number): CSSProperties => ({ fontSize: `${n}cqw` });

export function Browser({ children, className = "", url = "yourcompany.com" }: { children: ReactNode; className?: string; url?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-[1.2cqw] border border-silver/25 bg-noir shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)] [container-type:inline-size] ${className}`}
      style={{ borderRadius: 8 }}
    >
      <div className="flex items-center gap-[1.2cqw] border-b border-silver/15 bg-deep px-[2.4cqw] py-[1.5cqw]">
        <span className="h-[1.3cqw] w-[1.3cqw] rounded-full bg-silver/40" />
        <span className="h-[1.3cqw] w-[1.3cqw] rounded-full bg-silver/25" />
        <span className="h-[1.3cqw] w-[1.3cqw] rounded-full bg-cobalt/80" />
        <span className="mono ml-[2cqw] flex-1 truncate rounded-sm bg-silver/10 px-[2cqw] py-[0.6cqw] text-silver/70" style={f(1.9)}>
          {url}
        </span>
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

function Nav({ items }: { items: string[] }) {
  return (
    <div className="flex items-center justify-between border-b border-silver/10 px-[3cqw] py-[2cqw]">
      <span className="font-display font-extrabold tracking-[0.3em] text-ivory" style={f(2.2)}>
        COMPANY
      </span>
      <span className="flex gap-[2.5cqw] text-silver/70" style={f(1.8)}>
        {items.map((i) => (
          <span key={i}>{i}</span>
        ))}
      </span>
    </div>
  );
}

function Backdrop({ src, op = 0.55 }: { src: StaticImageData; op?: number }) {
  return (
    <>
      <Image src={src} sizes="(min-width:1024px) 60vw, 100vw" alt="" className="absolute inset-0 h-full w-full object-cover" style={{ opacity: op }} />
      <div className="absolute inset-0 bg-gradient-to-br from-navy/75 via-noir/60 to-noir/90" />
    </>
  );
}

/** Interactive product configurator window (used in the hero and the capability cards). */
export function ProductWindow({ className = "" }: { className?: string }) {
  return (
    <Browser className={className} url="yourcompany.com/configure">
      <div className="grid grid-cols-[1.45fr_1fr]" style={{ minHeight: "30cqw" }}>
        <div className="relative overflow-hidden bg-black">
          <Image src={IMG.storyPart} sizes="(min-width:1024px) 60vw, 100vw" alt="" className="absolute inset-0 h-full w-full object-cover object-center" />
          <span className="mono absolute left-[3cqw] top-[2.5cqw] rounded-sm bg-noir/80 px-[1.6cqw] py-[0.6cqw] text-silver" style={f(1.7)}>
            360° VIEW
          </span>
        </div>
        <div className="flex flex-col gap-[2.2cqw] p-[3cqw]">
          <div>
            <p className="font-display font-extrabold text-ivory" style={f(3)}>
              Precision housing
            </p>
            <p className="text-silver/70" style={f(1.8)}>
              Choose finish and options
            </p>
          </div>
          <div>
            <p className="mono uppercase tracking-[0.2em] text-silver/60" style={f(1.5)}>
              Finish
            </p>
            <div className="mt-[1cqw] flex gap-[1.4cqw]">
              {["#b7c1cc", "#3153ce", "#4a4f57"].map((c, i) => (
                <span key={c} className="h-[3.4cqw] w-[3.4cqw] rounded-full" style={{ background: c, boxShadow: i === 1 ? "0 0 0 0.35cqw #111318, 0 0 0 0.6cqw #3153ce" : "inset 0 0 0 1px #ffffff30" }} />
              ))}
            </div>
          </div>
          <div>
            <p className="mono uppercase tracking-[0.2em] text-silver/60" style={f(1.5)}>
              Length
            </p>
            <div className="relative mt-[1.4cqw] h-[0.5cqw] rounded bg-silver/25">
              <span className="absolute left-0 top-0 h-full w-[62%] rounded bg-cobalt" />
              <span className="absolute top-1/2 h-[2.4cqw] w-[2.4cqw] -translate-y-1/2 rounded-full bg-ivory" style={{ left: "60%" }} />
            </div>
          </div>
          <span className="mt-auto inline-flex items-center justify-center rounded-sm bg-cobalt py-[1.6cqw] font-display font-bold text-white" style={f(2)}>
            Add to enquiry
          </span>
        </div>
      </div>
    </Browser>
  );
}

function CapabilityVisualInner({ id }: { id: Capability["id"] }) {
  switch (id) {
    case "manufacturing":
      return (
        <>
          <Backdrop src={IMG.archFacade} />
          <Browser className="absolute left-[6%] top-[9%] w-[88%]" url="yourcompany.com">
            <Nav items={["Products", "Capabilities", "Process", "Contact"]} />
            <div className="relative grid grid-cols-[1.1fr_1fr] items-center" style={{ minHeight: "30cqw" }}>
              <div className="relative z-10 p-[3.5cqw]">
                <p className="font-display font-extrabold leading-[1.02] tracking-tight text-ivory" style={f(4.4)}>
                  Precision parts,
                  <br />
                  clearly presented.
                </p>
                <p className="mt-[1.5cqw] text-silver/70" style={f(1.8)}>
                  Browse the range by category and request a quote.
                </p>
                <span className="mt-[2.4cqw] inline-block rounded-sm bg-cobalt px-[2.6cqw] py-[1.2cqw] font-display font-bold text-white" style={f(1.9)}>
                  Browse products
                </span>
              </div>
              <div className="absolute inset-y-0 right-0 w-[56%] overflow-hidden bg-black">
                <Image src={IMG.storyPart} sizes="(min-width:1024px) 60vw, 100vw" alt="" className="h-full w-full object-cover" />
              </div>
            </div>
            <div className="grid grid-cols-3 border-t border-silver/10">
              {["Machined components", "Assemblies", "Custom orders"].map((t) => (
                <span key={t} className="border-r border-silver/10 px-[3cqw] py-[1.8cqw] text-silver/80 last:border-r-0" style={f(1.8)}>
                  {t}
                </span>
              ))}
            </div>
          </Browser>
        </>
      );
    case "product-experiences":
      return (
        <>
          <Backdrop src={IMG.materialMetal} op={0.5} />
          <ProductWindow className="absolute left-[6%] top-[11%] w-[88%]" />
        </>
      );
    case "catalogues":
      return (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_45%,rgba(23,38,79,0.85),transparent)]" />
          <Image src={IMG.storyCatalogue} sizes="(min-width:1024px) 60vw, 100vw" alt="" className="absolute inset-x-0 top-[2%] h-[78%] w-full object-cover" />
          <div className="absolute inset-x-[8%] bottom-[7%] flex items-center justify-between rounded-sm border border-silver/25 bg-noir/80 px-[3cqw] py-[1.6cqw] backdrop-blur [container-type:inline-size]">
            <span className="mono text-silver" style={f(3.2)}>
              ‹ PREV
            </span>
            <span className="flex items-center gap-[1cqw]">
              {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className={`h-[0.9cqw] rounded-full ${i === 2 ? "w-[4cqw] bg-cobalt" : "w-[0.9cqw] bg-silver/40"}`} />
              ))}
            </span>
            <span className="mono text-ivory" style={f(3.2)}>
              NEXT ›
            </span>
          </div>
        </>
      );
    case "b2b":
      return (
        <>
          <Backdrop src={IMG.archGlass} op={0.4} />
          <Browser className="absolute left-[6%] top-[9%] w-[88%]" url="yourcompany.com/enquiry">
            <div className="p-[3.5cqw]">
              <div className="flex items-center gap-[1.5cqw]">
                {["Product", "Quantity", "Contact"].map((s, i) => (
                  <span key={s} className="flex flex-1 items-center gap-[1.2cqw]">
                    <span className={`grid h-[3.6cqw] w-[3.6cqw] place-items-center rounded-full font-display font-bold ${i < 2 ? "bg-cobalt text-white" : "border border-silver/40 text-silver"}`} style={f(1.8)}>
                      {i + 1}
                    </span>
                    <span className={i < 2 ? "text-ivory" : "text-silver/60"} style={f(1.9)}>
                      {s}
                    </span>
                    {i < 2 && <span className="h-px flex-1 bg-silver/25" />}
                  </span>
                ))}
              </div>
              <div className="mt-[3cqw] grid grid-cols-2 gap-[2.4cqw]">
                {[
                  ["Product", "Precision housing"],
                  ["Quantity", "500 units"],
                  ["Target market", "Europe"],
                  ["Required by", "Q3"],
                ].map(([l, v]) => (
                  <div key={l}>
                    <p className="mono uppercase tracking-[0.18em] text-silver/60" style={f(1.4)}>
                      {l}
                    </p>
                    <p className="mt-[0.6cqw] rounded-sm border border-silver/25 bg-noir/70 px-[1.8cqw] py-[1.2cqw] text-ivory" style={f(1.9)}>
                      {v}
                    </p>
                  </div>
                ))}
              </div>
              <span className="mt-[3cqw] inline-block rounded-sm bg-cobalt px-[3cqw] py-[1.4cqw] font-display font-bold text-white" style={f(2)}>
                Continue →
              </span>
            </div>
          </Browser>
        </>
      );
    case "corporate":
      return (
        <>
          <Browser className="absolute inset-[5%]" url="yourcompany.com">
            <div className="relative" style={{ height: "46cqw" }}>
              <Image src={IMG.archGlass} sizes="(min-width:1024px) 60vw, 100vw" alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/70 to-transparent" />
              <div className="relative">
                <Nav items={["About", "Services", "Insights", "Contact"]} />
                <div className="p-[3.5cqw] pt-[6cqw]">
                  <p className="max-w-[60%] font-display font-extrabold leading-[1.02] tracking-tight text-ivory" style={f(5.2)}>
                    Built on <span className="serif font-normal text-silver">clarity.</span>
                  </p>
                  <p className="mt-[1.6cqw] max-w-[44%] text-silver/80" style={f(1.9)}>
                    Who we are, what we do and how to reach us — stated plainly.
                  </p>
                  <span className="mt-[2.6cqw] inline-block rounded-sm border border-silver/50 px-[2.6cqw] py-[1.2cqw] font-display font-bold text-ivory" style={f(1.9)}>
                    Get in touch
                  </span>
                </div>
              </div>
            </div>
          </Browser>
        </>
      );
    case "custom":
      return (
        <>
          <Image src={IMG.materialGlass} sizes="(min-width:1024px) 60vw, 100vw" alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
          <div className="absolute inset-0 bg-gradient-to-r from-noir via-noir/40 to-navy/40" />
          <Image src={IMG.heroObject} sizes="(min-width:1024px) 60vw, 100vw" alt="" className="absolute right-[6%] top-[4%] h-[92%] w-auto object-contain" />
          <div className="absolute bottom-[10%] left-[5%] flex items-center gap-[2cqw] rounded-sm border border-silver/25 bg-noir/75 px-[2cqw] py-[1.2cqw] backdrop-blur [container-type:inline-size]">
            <span className="h-[1.4cqw] w-[1.4cqw] rounded-full bg-cobalt" />
            <span className="mono tracking-[0.2em] text-silver" style={f(5)}>
              DRAG · SCROLL · EXPLORE
            </span>
          </div>
        </>
      );
  }
}

export function CapabilityVisual({ id, className = "" }: { id: Capability["id"]; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-deep [container-type:inline-size] ${className}`} role="img" aria-label={`${id} interface preview`}>
      <CapabilityVisualInner id={id} />
    </div>
  );
}
