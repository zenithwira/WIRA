import { PROJECTS, type Project } from "../../data";
import { Reveal } from "../../lib";
import { KorvenViewer } from "./KorvenViewer";
import { PhoneLive } from "./PhoneLive";
import { Heading, ProjectLinks, Shot } from "./shared";

const byId = (id: Project["id"]) => PROJECTS.find((p) => p.id === id)!;

/* Meridian — a wide plate: the website leads, the copy sits beside it. */
export function MeridianFeature() {
  const p = byId("meridian");
  return (
    <article aria-labelledby="p-meridian" className="work-sep pt-8 sm:pt-12">
      <Reveal>
        <Heading level={2} id="p-meridian">{p.name}</Heading>
      </Reveal>
      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-12">
        <Reveal mask className="lg:col-span-8">
          <Shot p={p} sizes="(min-width:1024px) 66vw, 100vw" />
        </Reveal>
        <Reveal delay={120} className="lg:col-span-4">
          <p className="ed-body">{p.blurb}</p>
          <ProjectLinks p={p} className="mt-8" />
        </Reveal>
      </div>
      <div className="mt-16 grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          <h3 className="ed-h3">What the garment customization does</h3>
          <ul className="mt-8 grid gap-x-12 sm:grid-cols-2">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-4 border-t border-silver/15 py-5 text-[0.95rem] leading-relaxed text-silver/90">
                <span aria-hidden className="mt-[0.7em] h-px w-4 flex-none bg-cobalt" />
                {h}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col items-center gap-3 lg:col-span-4 lg:items-start">
          <PhoneLive url={p.live} name={p.name} />
          <p className="ed-note">Mobile site — live on request</p>
        </div>
      </div>
    </article>
  );
}

/* FORZA — offset composition: copy and specification path on the left, a taller crop on the right. */
export function ForzaFeature() {
  const p = byId("forza");
  return (
    <article aria-labelledby="p-forza" className="work-sep pt-8 sm:pt-12">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal className="mt-5">
            <Heading level={2} id="p-forza" className="!text-[clamp(2.6rem,4.3vw,4.4rem)]">{p.name}</Heading>
          </Reveal>
          <Reveal delay={100}>
            <p className="ed-body mt-8">{p.blurb}</p>
            <ProjectLinks p={p} className="mt-8" />
          </Reveal>
          <ol className="mt-12 border-t border-silver/15">
            {p.highlights.map((h, i) => (
              <li key={h} className="flex items-baseline gap-5 border-b border-silver/15 py-4 text-[0.95rem] text-silver/90">
                <span className="ed-index">0{i + 1}</span>
                <span>{h}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-7 lg:mt-32">
          <Reveal mask>
            <Shot p={p} sizes="(min-width:1024px) 58vw, 100vw" />
          </Reveal>
          <div className="mt-10 flex flex-col items-center gap-3 lg:items-start">
            <PhoneLive url={p.live} name={p.name} />
            <p className="ed-note">Mobile site — live on request</p>
          </div>
        </div>
      </div>
    </article>
  );
}

/* KORVEN — self-initiated concept project (not a client commission). */
export function KorvenFeature() {
  const p = byId("korven");
  const views = [{ src: p.image, alt: p.imageAlt, caption: "Home" }, ...(p.gallery ?? [])];
  return (
    <article aria-labelledby="p-korven" className="work-sep pt-8 sm:pt-12">
      <Reveal>
        <Heading level={2} id="p-korven">{p.name}</Heading>
        <p className="ed-note mt-4">Self-initiated concept project — not a client commission</p>
      </Reveal>
      <KorvenViewer views={views} live={p.live} />
      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <p className="ed-body">{p.blurb}</p>
          <ProjectLinks p={p} className="mt-8" />
        </Reveal>
        <Reveal delay={100} className="lg:col-span-7">
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-4 border-t border-silver/15 py-4 text-[0.92rem] leading-relaxed text-silver/90">
                <span aria-hidden className="mt-[0.7em] h-px w-4 flex-none bg-cobalt" />
                {h}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </article>
  );
}
