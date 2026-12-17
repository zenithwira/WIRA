# WIRA homepage motion update

## Scope
This update changes only the homepage hero, the immediately following scroll narrative, their supporting styles, and the shared scroll-progress calculation required by the narrative. Other pages, the navigation, approved logo assets, intro component, portfolio sections, and customizers are retained from the supplied `wira.zip`.

## Hero — BraunBlock reference direction
- Replaced the photographic architecture / oversized-logo / interface-card composition with a clean, dark, dimensional scene built from three interactive metallic-glass capability blocks.
- Blocks have layered faces, perspective, restrained silver reflections, cobalt lighting, slow floating motion, and active-state elevation.
- Selecting a block changes the active capability and its accessible pressed state.
- Kept WIRA's dark navy/noir, cool silver, and cobalt identity.
- Increased vertical spacing between the headline, paragraph, and calls to action.
- Mobile uses a full-viewport hero with the visual scene behind the text rather than adding a second full-height section.

## Section below hero — Elysia reference direction
- Replaced the old liquid-logo morph with a scroll-driven environmental scene.
- The scene transitions through four light moods as the visitor scrolls: morning, daylight, golden hour, and after dark.
- A moving sun, atmospheric haze, distant ridge, layered architectural planes, reflections, and chapter copy change with scroll progress.
- Includes a reduced-motion presentation with the complete narrative visible without scroll animation.

## Functional fix
- Repaired `useScrollProgress` in `src/lib.tsx`. The supplied source had a broken reference to `raw` inside the scroll callback. It now calculates normalized progress for both pinned and through modes and clamps the result to 0–1.

## Validation and limitations
- TypeScript/TSX syntax transpilation passed for all 14 `.ts` / `.tsx` source files.
- CSS stylesheet parsed with zero top-level syntax errors.
- A full Vite production build was not verified: dependency installation (`npm ci`) timed out in this environment. Please run `npm ci` and `npm run build` in the GitHub Actions/Vercel environment before deployment.
- This ZIP is a source update only. It has not been published or deployed.
