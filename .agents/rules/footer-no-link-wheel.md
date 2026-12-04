# Footer Anti-Link-Wheel & Star-Topology Schema Invariants

To prevent sitewide reciprocal link-wheel / PBN footprint penalties from Google Search:

1. **Zero Sitewide Footer Sister-Domain Links (Option A — Strict No-Link-Wheel)**:
   - `src/components/Footer.astro` MUST contain **zero** `<a>` links to any sister manufacturing domain (`ruixinggifts.com`, `ecopacksourcing.com`, `carrysourcing.com`, `medalpinsupply.com`, `cafesupplychain.com`, `towelsourcing.com`). Sitewide sister-network card grids in the Footer are permanently banned to prevent PBN / reciprocal link-wheel footprints across thousands of static pages.
   - At most one lightweight corporate parent attribution link to `https://geteie.com` (`Geteie Group`) is permitted in `.footer-bottom`, and it MUST carry `rel="nofollow noopener noreferrer"`.

2. **Star-Topology Entity Schema (Zero Clique Graph)**:
   - `Organization.parentOrganization` MUST point cleanly up to the corporate parent (`Geteie Group` at `https://geteie.com/#corporation`) using `@type: 'Corporation'`.
   - `Organization.sameAs` MUST ONLY list verified official third-party profiles of **this exact brand** (e.g., `https://github.com/FidgetSupply`, LinkedIn, YouTube, Crunchbase). NEVER place sister-brand domains inside `sameAs`.
   - NEVER place horizontal sibling cliques (`sponsor: [...]` or `subOrganization: [...]`) in sitewide JSON-LD.

3. **Editorial Context Only for Cross-Brand Citations**:
   - Editorial mentions between sister domains belong exclusively inside relevant blog/guide paragraphs or product-line sourcing callouts where genuinely helpful to procurement readers — never as sitewide header/footer Dofollow rings.
