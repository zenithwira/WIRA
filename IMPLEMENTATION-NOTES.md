# WIRA — Aperture hero + Chaos-to-Clarity story (refinement)

Branch: `feature/aperture-and-trails` (baseline commit = the deployed repo state, `31bd9ce`, branch `baseline`). Nothing has been deployed or published.

## Audit summary
- Source of truth: github.com/zenithwira/WIRA @ `31bd9ce`. The repo's `wira.zip` is byte-identical to that source, and the live HTML contains its class names, so the deployed site == this source.
- Stack: React 19 + Vite 7 + Tailwind 4, `vite-plugin-singlefile`, custom pathname router (`src/lib.tsx`), Vercel rewrite to `/`.
- The two target sections were `components/Hero.tsx` (`MaterialStage`) and `components/Story.tsx` (`LightEnvironment`, sun + architecture). Both are used **only** by `pages/Home.tsx`.
- Untouched: Intro (logo animation), Header/Footer (`Chrome.tsx`), `Studios`, `Previews`, `Pages`, `data.ts`, `lib.tsx`, `App.tsx`, fonts, assets, routes, `index.css` (legacy hero/story selectors remain but are unreferenced), `vercel.json`, `vite.config.ts`.

## Files
Added
- `src/three/aperture/parts.ts` – lathe/extrude helpers, blade geometry + kinematics, procedural metal textures, studio environment
- `src/three/aperture/ApertureScene.ts` – the aperture scene (Three.js, no R3F)
- `src/three/trails/TrailsScene.ts` – the generative light-trail scene
- `src/components/ApertureStage.tsx` – hero right column (canvas, hotspots, caption, SVG fallback)
- `src/styles/hero.css`, `src/styles/story.css`
- `docs/screenshots/*`

Replaced: `src/components/Hero.tsx`, `src/components/Story.tsx`
Changed: `package.json` / `package-lock.json` (+`three`, +`@types/three`), `IMPLEMENTATION-NOTES.md`

## The Aperture (hero)
- Nine extruded, bevelled, dished leaves with pivot bores, lightening slots, pivot pins and cam pegs. A single scalar (hole inradius) drives leaf angle `δ = π − asin((d+h)/R)`; the cam ring + engraved tick ring rotate from the peg's polar angle, so the radial cam slots are kinematically correct. Leaves overlap in a consistent cyclic order (tip proud of base).
- Lathe-turned bezel, tick ring (ticks, f-stop numerals in IBM Plex Mono), knurled wall, hex screws, cobalt hairline.
- Lighting: procedural studio environment (PMREM), soft-shadow key spot, cobalt point light inside the barrel, pointer rotates environment + key light.
- Sequence: closed → cobalt hairline wakes → leaves open on an eased clock (never lags on slow GPUs; hard 6.5 s safety net) → living idle (breathing, pointer tilt). Starts only after the existing site intro has cleared (waits on `html.intro-active`, 6 s guard).
- Hotspots 01/02/03 are real buttons projected from 3D anchors on the rim: 01 focus ring ignites, 02 a second small iris wakes inside, 03 a stack of fine leaves fans open in depth. One short description, bottom-left; click again to deselect. 01 is selected automatically after opening.
- Scrolling away "stops down" the aperture and fades it.

## Chaos → Clarity (story)
- ~620 threads (300 mobile), each a screen-space ribbon built in the vertex shader (one geometry, two draw calls: scene + floor reflection). Per-thread seed; position = mix(flow, ribbon). Scroll progress only moves the blend (chaos amplitude, coherence, order, twist, cobalt weight), camera path, beam and glow — one world, four chapters. Pointer parallax on desktop. Closing state: twisted ribbon with a luminous cobalt line, plus "Designed to Make an Impact."
- No sun, buildings, glass, particles or logos.

## Performance / robustness
- WebGL created lazily; story scene only when within ~1 viewport; both loops pause off-screen / on hidden tab; DPR capped (2 / 1.5 mobile); adaptive DPR, shadow and thread-count reduction after sustained slow frames; scroll progress goes through a ref (no per-frame React state).
- `prefers-reduced-motion`: static aperture (open, no loop), static story layout with composed frame.
- No WebGL / context lost: SVG iris and SVG thread-bundle fallbacks.

## Verification (headless Chromium, software WebGL)
Passed: `tsc --noEmit`, `npm run build` (single-file `dist/index.html` 2.81 MB, 1.65 MB gzip; baseline was 2.26 MB), zero console errors / failed requests across intro → hero → hotspot clicks → pointer → all 5 routes → back; reduced motion; no horizontal overflow at 1440, 1280, 768, 390, 375.

## Known limitations (honest list)
- Verified on SwiftShader (CPU), which runs at <1 fps, so real-GPU frame rate (60 fps target) was **not measured**. The animation is clock-driven so timing is right, but tune on real devices.
- `vite-plugin-singlefile` inlines dynamic imports, so Three.js (~550 KB) cannot be a separate network chunk; it is parsed with the page but WebGL work is deferred. Removing the single-file plugin would allow true code-splitting (config change not made).
- Real touch/iOS Safari were not available; touch was emulated (hasTouch). `touch-action: pan-y` keeps vertical scroll.
- On very short phones (e.g. 375×667) the second hero CTA sits just below the fold.
- Legacy CSS for the old hero/story remains in `index.css` (unused) to keep the diff minimal.
