# Open Hardware Supply Chain Data: Embedding a 140-Mold Metal EDC Cost Calculator & CC-BY-4.0 JSON/CSV Dataset

*Formatted for Dev.to / Hashnode / Technical E-Commerce Blogs.*

If you write product sourcing guides, Amazon FBA margin breakdowns, or cross-border procurement articles, static price guesses go stale within a quarter.

We opened two developer- and editor-friendly resources under **CC-BY-4.0** backed by live production data across 140 Chinese metal fidget molds:

1. **Machine-Readable JSON & CSV Benchmarks**:
   - JSON: `https://fidgetsupply.com/data/metal-fidget-benchmarks.json`
   - CSV: `https://fidgetsupply.com/data/metal-fidget-benchmarks.csv`
   - Full Study + SVG Charts: `https://fidgetsupply.com/research`

2. **Drop-In Responsive Cost Calculator Widget (`<iframe>`)**:
Embed an interactive calculator allowing your readers to test 50/200/500+ EXW tiers, 50W fiber laser logo add-ons, packaging upgrades, and gross retail margin directly inside your article:

```html
<iframe
  src="https://fidgetsupply.com/embed/cost-calculator"
  width="100%"
  height="560"
  style="border:0;border-radius:14px;overflow:hidden;"
  loading="lazy"
  title="Metal Fidget Cost Calculator by FidgetSupply"
></iframe>
<p style="font-size:13px;margin-top:6px;">
  Powered by <a href="https://fidgetsupply.com/landed-cost-calculator">FidgetSupply Metal Fidget Cost Calculator</a>
</p>
```

The embed widget supports **18 languages** (`/de/embed/cost-calculator`, `/ja/embed/cost-calculator`, `/fr/embed/cost-calculator`, etc.) and sets `frame-ancestors *` via edge headers for frictionless cross-origin embedding.

Subscribe to engineering & material benchmark updates via RSS: `https://fidgetsupply.com/rss.xml`
