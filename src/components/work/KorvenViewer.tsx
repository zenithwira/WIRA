"use client";
import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { Browser } from "../Previews";
import { PhoneLive } from "./PhoneLive";
import { IMG } from "../../assets";

type View = { src: StaticImageData; alt: string; caption: string };

/** KORVEN staged presentation: switchable desktop views plus the real mobile site (loaded on request). */
export function KorvenViewer({ views, live }: { views: View[]; live: string }) {
  const [i, setI] = useState(0);
  const v = views[i];
  return (
    <div className="mt-10 border border-silver/15 bg-deep p-4 sm:p-6 lg:mt-14 lg:p-10">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          <Browser url="korven-tau.vercel.app" className="!rounded-[3px]">
            <a href={live} target="_blank" rel="noreferrer" className="shot !border-0" aria-label="Open the live KORVEN website (opens in a new tab)">
              <Image key={v.caption} src={v.src} alt={v.alt} sizes="(min-width:1024px) 60vw, 100vw" className="ed-swap aspect-[16/10] w-full object-cover object-top" />
            </a>
          </Browser>
          <div role="group" aria-label="KORVEN pages" className="mt-5 flex flex-wrap gap-x-7 gap-y-1">
            {views.map((x, n) => (
              <button
                key={x.caption}
                type="button"
                aria-pressed={n === i}
                onClick={() => setI(n)}
                className={`mono min-h-11 border-b py-2 text-[0.72rem] uppercase tracking-[0.16em] transition-colors ${n === i ? "border-cobalt text-ivory" : "border-transparent text-silver/65 hover:text-ivory"}`}
              >
                {x.caption}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center justify-end gap-3 lg:col-span-4 lg:items-start">
          <PhoneLive url={live} name="KORVEN" poster={IMG.korvenPhone} posterAlt="KORVEN mobile site: a model in a black oversized hoodie." />
          <p className="ed-note">Mobile site — live</p>
        </div>
      </div>
    </div>
  );
}
