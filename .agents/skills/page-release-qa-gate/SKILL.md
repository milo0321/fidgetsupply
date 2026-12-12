---
name: page-release-qa-gate
description: >-
  Mandatory end-to-end release QA gate for newly created or modified insights, collections, and product pages across all Astro/B2B websites. Enforces llms.txt/llms-full.txt sync, deterministic static rules (9-12 FAQs across collections/products/insights, image uniqueness, Backlinko depth, SEO/GEO meta & schema), and headless Chrome DOM checks for zero horizontal overflow ("爆框"), WCAG color contrast, and reading ergonomics before finishing any page task.
---

# Page Release QA Gate (`insights` / `collections` / `products`)

Activate this checklist automatically after generating or editing any content page (`insights`, `collections`, `products`) or UI/layout stylesheet. **Never report a page task complete until all 5 steps pass.**

---

## Step 1: Sync Machine Corpus & Build Production Bundle

1. When any product, collection, or insight page is created, renamed, or structurally updated:
   ```bash
   node scripts/generate_llms_txt.cjs
   ```
   *(Verify both `public/llms.txt` and `public/llms-full.txt` reflect the new/updated routes and contain zero trailing-slash duplicates.)*
2. Run a clean production build:
   ```bash
   npm run build
   ```
   Confirm zero build errors across all localized routes.

---

## Step 2: Run Deterministic Static Audit (`verify_all_rules.cjs`)

Execute the project's deterministic rule auditor:
```bash
node scripts/verify_all_rules.cjs
```
Verify **0 errors** across all gates, especially:
- **Unique & Valid Images**: Every `featuredImage` and inline asset exists on disk, has unique path & MD5 hash, `.webp` format, descriptive slug, and valid dimensions/size cap (`< 150 KB`).
- **FAQ Count & Schema Invariant (9–12 FAQs)**: Verify **ALL** `products`, `collections` (both JSON-LD `FAQPage` and rendered `.accordion-item` blocks), and `insights` contain **9–12 FAQs** with matching visible accordion items and `FAQPage` JSON-LD.
- **Backlinko & Semantic Mesh**: Insight word count `>= 1,200` words (`>= 8 min` reading time), clean readability formatting, zero banned buzzwords, and bidirectional links between collections, products, and insights.
- **SEO & GEO Hygiene**: Unique `<title>` (`< 60` raw & HTML-encoded chars, `<= 60` localized), `<meta description>` (`< 155` chars ending cleanly), Canonical, `hreflang`, `.geo-direct-answer`, JSON-LD parity, and zero stray Chinese characters.

---

## Step 3: Run Real Headless Chrome UI, Contrast & Overflow Audit

Never guess contrast or mobile layout from source CSS alone. Execute the shared Chrome DevTools auditor against `./dist` across desktop (`1440x900`) and mobile (`375x812`):
```bash
node ~/code/skills/plugins/geteie-growth-kit/scripts/audit_ui_contrast_overflow.mjs \
  --dist ./dist \
  --routes /collections/<target-slug>,/products/<target-slug>,/insights/<target-slug>
```
*(Omit `--routes` to auto-sample `/`, first collection, first product, and first insight.)*

Confirm **0 issues** reported across:
1. **Zero Horizontal Overflow ("不爆框")**: `documentElement.scrollWidth <= window.innerWidth` and zero clipped/overflowing visible cards, buttons, figures, or tables outside horizontal scroll wrappers.
2. **WCAG 2.1 Color Contrast**: Every visible paragraph, heading, link, CTA button, badge, and table cell achieves **`>= 4.5:1`** (`>= 3.0:1` for large text `>= 24px` or bold `>= 18.66px`) against its actual rendered background/gradient.
3. **Reading Ergonomics & Live Media**: Main `<p>` font size `>= 13px`, line-height `>= 1.35x`, and every visible `<img>` loads with `naturalWidth > 0`.

If ANY check fails, fix the CSS/template/content root cause, rebuild, and re-run Step 2 & Step 3 before finishing.

---

## Step 4: Editorial & Scannability Spot-Check

Quickly confirm on newly authored pages:
- Section headings (`H2`/`H3`) directly answer buyer procurement questions cleanly without filler intros.
- Spec tables, comparison matrices, and numbered steps are formatted as concise scannable HTML lists/tables (2–3 line paragraphs) following Backlinko editorial standards.
- Adjacent sections alternate contrast cleanly (no identical heavy backgrounds colliding).

---

## Step 5: Report Exact QA Receipt

In your response to the user, state the exact scope checked and real outcomes observed for:
- `llms.txt` / `llms-full.txt` sync + `npm run build`
- `verify_all_rules.cjs` result (including `collections` FAQ & schema checks)
- `audit_ui_contrast_overflow.mjs` tested routes, viewports (`1440x900`, `375x812`), contrast, overflow, and image results.
