# WIRA refinement handover

Base: WIRA source ZIP supplied by the founder.
Reference implementations inspected: Meridian and FORZA source ZIPs supplied by the founder.

Applied in this revision:
- Removed the requested hero micro-labels and bottom micro-copy (while preserving the hero headline, paragraph and CTAs).
- Removed the requested Story section label.
- Removed repeated demonstration/recreation labels where they appeared as standalone metadata.
- Reworked the contact email body into a natural message rather than a rigid Name/Business/Email/Project type table.
- Removed the visible "How this works" explanation.
- Changed the email launch from assigning window.location.href to a directly activated mailto anchor.

Important outstanding work:
- Full functional parity of the WIRA garment customizer with Meridian has NOT yet been integrated.
- Full functional parity of the WIRA football customizer with FORZA has NOT yet been integrated.
- The supplied Meridian and FORZA implementations are separate, substantial codebases with their own supporting modules and styles. A safe integration requires adapting and testing their complete component dependency trees, not copying isolated controls.
- Animation loading/performance tuning has NOT yet been completed or browser-profiled.

Validation:
- ZIP integrity is checked after packaging.
- No production build or browser regression test is claimed by this handover.
