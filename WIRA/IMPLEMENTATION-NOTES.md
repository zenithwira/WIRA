# WIRA refinement — implementation handover

## Completed in this source package

- Removed the crowded hero kicker and the small redundant tagline/strategy labels.
- Removed the repeated recreation notes from the customization experience headings.
- Removed the duplicate footer demonstration disclaimer.
- Simplified the customization section descriptions so the controls and product experiences are the focus.
- Integrated Meridian's original `CustomizationStudioSection` and its supporting product/configuration data and UI helpers. This brings across its product selection, fabric, colour/pattern, branding, personalization, sizing/fit, garment preview, and quote-summary workflow.
- Integrated FORZA's original football `Studio`, `StudioControls`, `BallPreview`, and `ballModel`. This brings across its ball size, panel layouts, colour zones, branding, multiple viewing angles, drag rotation, summary, reset, and copy-summary workflow.
- Recoloured the two imported studios with WIRA's cobalt / midnight / noir palette while retaining the original garment and ball design options.
- Both quote actions now prepare an email to WIRA with the selected configuration details.

## Important limitations / QA status

- No deployment or publishing was performed.
- A production build and browser interaction test could not be completed in this environment because dependency installation timed out. The source has been integrated and inspected, but it must still pass `npm ci` and `npm run build` before deployment.
- The email action uses a `mailto:` link. Whether it opens a desktop/mobile mail app depends on the visitor's browser and device mail-handler settings.
- The original Meridian and FORZA product configurators are integrated; their surrounding page content and global site branding have not been copied over. WIRA's brand and surrounding site remain in place.
- The single concise project-truth disclosure on the Work page remains intentional: the Meridian and FORZA showcase websites are demonstrations, not claims of paid client work.

## Before deployment

1. Run `npm ci`.
2. Run `npm run build`.
3. Test garment selection, each customization step, logo upload/placement, preview rotation, summary and quote email.
4. Test ball size, panel design, colour, branding, logo upload, front/side/back/top views, drag rotation, summary/reset/copy, and quote email.
5. Test responsive layouts and keyboard navigation on desktop and mobile.
6. Review the final rendered colours and spacing in a browser.
