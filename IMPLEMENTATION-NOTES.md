# WIRA visual revision — 17 December 2026

## Direction
This revision replaces the previous hero and the first scroll-story section, using the supplied BraunBlock and Elysia Dribbble references as design direction while retaining WIRA's approved identity.

## Hero
- Replaced the architectural-photo/oversized-logo/interface collage with an art-directed material study.
- Three dimensional material panels use the project's own glass, brushed-metal and cobalt assets.
- Panels respond to pointer movement with restrained perspective and light movement.
- Each panel is keyboard-accessible and clickable; selection changes the explanatory copy.
- Added deliberate vertical spacing between heading, paragraph and calls to action.
- Kept WIRA's approved palette and typography.

## Section below the hero
- Replaced the liquid-logo morph with a scroll-led architectural light environment.
- A glass-and-metal spatial composition remains consistent while the light source, atmosphere and time-of-day label progress through four chapters.
- The narrative follows the customer journey: first impression, understanding, confidence and action.
- Mobile layout and reduced-motion fallback are included.

## Bug fix
- Repaired `useScrollProgress` in `src/lib.tsx`. The prior source referenced an undefined `raw` variable and passed a string into the progress callback. It now calculates and clamps numeric scroll progress for pinned and through modes.

## Validation
- TypeScript/TSX syntax transpilation: passed for changed files.
- CSS parsing: passed.
- Full Vite production build: not verified; dependency installation did not complete in this environment.
- This ZIP is source-only. It has not been deployed or published.
