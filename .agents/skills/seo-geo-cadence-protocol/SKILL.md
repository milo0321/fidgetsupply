---
name: seo-geo-cadence-protocol
description: >-
  Global SEO & GEO Optimization Cadence, Re-Crawl Dip ("重抓波谷") Diagnostics, and Anti-Churn Protection Protocol for all sister manufacturing and B2B sourcing websites (FidgetSupply, CarrySourcing, RuixingGifts, EcoPack, CafeSupplyChain, GetEIE, and any new Astro/Cloudflare site). Activate whenever analyzing GSC/GA4/Bing/Ubersuggest traffic drops, planning SEO/GEO optimization schedules, modifying page titles/meta tags/layout templates, or scheduling indexing submissions.
---

# SEO & GEO Optimization Cadence & Anti-Churn Protocol

This skill establishes a sustainable, algorithm-friendly iteration rhythm across all sister sites so that SEO and GEO improvements compound authority rather than triggering repeated re-crawl turbulence ("重抓波谷") on low-to-mid DA sites.

---

## 1. Four-Tier SEO & GEO Cadence Schedule

| Cadence | Permitted Actions (Do This) | Prohibited Actions (Never Do This) |
| :--- | :--- | :--- |
| **Daily** *(Monitor, Convert & Off-Page)* | Inspect GA4 real sessions, key events, and WhatsApp/RFQ leads (excluding owner self-tests and datacenter bots); reply to leads; log real buyer questions for content backlog; execute off-page authority & backlink building (YouTube, LinkedIn, industry directories, datasets, PR — the #1 growth lever when `DA < 15` and Site Audit `>= 95`). | **NEVER** edit global layout templates or rewrite existing `<title>` / `<meta>` tags in reaction to a single 1-day GSC impression drop. |
| **Weekly (1x/Week)** *(7-Day Rolling Window Sprint)* | Evaluate GSC + GA4 + Bing on a **minimum 7-day rolling window**. Optimize at most **10–25 disjoint URLs** NOT modified in the past **14–21 days** (high-impression/zero-click or Pos 4–20 striking distance), or publish **1–2 net-new buyer-question guides/SKUs**. Submit ONLY exact new/modified delta URLs via Google Indexing API (`--dry-run` first, 200/day cap) + Bing `SubmitUrlbatch` + IndexNow. | **NEVER** pad the Google Indexing API queue with untouched URLs; **NEVER** re-edit URLs modified within the last 14 days. |
| **Bi-Weekly (14–21 Days)** *(Per-URL Freeze Lock)* | Verify via `git log -n 5 -- <file>` (or local action ledger) that a page has cleared its **14–21 day cooldown window** before evaluating CTR/ranking deltas or scheduling a second SEO revision on that URL. | **NEVER** overturn `<title>` / `<meta>` / `<h1>` edits before Googlebot completes 14+ days of post-recrawl scoring. |
| **Monthly (1x/Month)** *(Structural & GEO Audit)* | Batch all sitewide template changes (`Layout`, Header, Footer, global JSON-LD, sitewide CSS, title calibrators) into **at most 1 monthly release** (except P0 outages, broken forms, or security/indexing bugs). Run Ubersuggest Site Audit, Core Web Vitals check, Bing Sitemap/coverage review, `/llms.txt` & `/llms-full.txt` refresh, and AI citation tracking (ChatGPT, Perplexity, Google AI Overviews). | **NEVER** fragment sitewide layout changes across weekly pushes (touching shared templates forces a full-site re-crawl across 100% of localized routes). |

---

## 2. Re-Crawl Dip ("重抓波谷") 4-Step Triage Protocol

Whenever single-day GSC impressions or clicks drop sharply, run these 4 checks **before touching any SEO code**:

1. **Cross-Check GA4 Real Traffic & KeyEvents**: Compare the drop day against GA4 real users, engaged sessions, conversions (`KeyEvents`), and non-Google acquisition (`chatgpt.com / ai-assistant`, Bing, direct). A GSC impression dip with steady GA4 engagement indicates search re-scoring rather than a site outage.
2. **Inspect 72-Hour Sitewide Git & Sitemap History**: Check `git log --since="72 hours ago"` for global template, i18n, or sitemap edits and compare against GSC Sitemap `lastDownloaded`. Full-site template updates commonly cause temporary 24–72h re-scoring dips while old snapshots are replaced.
3. **Verify Technical Indexability**: Confirm target routes return `HTTP 200`, have zero accidental `noindex` directives, valid canonicals, and clean `robots.txt`.
4. **Apply the 48–72 Hour Hold Rule**: On low-DA (`DA < 15`) or low-volume (`< 500` daily impressions) sites, hold for **48–72 hours** after any major re-crawl before evaluating or editing code. Do not stack reactive TDK rewrites on top of an active re-crawl.

---

## 3. Change Risk Classification Matrix

- **Tier A — Zero Re-Crawl Risk (Daily Safe)**: Net-new buyer guides or SKU pages, UI/form/WhatsApp conversion fixes, and external backlink/authority asset publishing.
- **Tier B — Controlled Risk (Weekly Max 1x, Disjoint URLs)**: Per-URL `<title>` / `<meta>` / `<h2>` / `.geo-direct-answer` upgrades on `10–25` cooled-down URLs (`>= 14` days untouched) paired with strict delta-only indexing.
- **Tier C — High Re-Crawl Churn Risk (Monthly Max 1x; P0 Emergency Only)**: Global `Layout` wrappers, sitewide `<title>` calibration logic, shared Navigation/Footer, URL slug/301 changes, or repeated edits to the same ranking URL inside 14 days.

---

## 4. Cross-Site TDK & Entity Hygiene Guardrails

- **Raw + HTML-Encoded `<title>` Length**: Always validate BOTH raw characters and HTML-encoded length (`&` expands to `&amp;` adding `+4` chars). Prefer `+` or `·` over `&` in titles. Keep English `<title>` strictly `< 60` chars, localized `<title>` `<= 60` chars including locale suffix (e.g., ` · DE`), and `<meta description>` `< 155` chars ending cleanly with `.` or `)`.
- **Star-Topology Entity Isolation**: Keep site Footers free of sister-domain cross-link wheels. Consolidate parent entity links cleanly in structured JSON-LD without horizontal promotional clutter.
- **Sister-Site Drop-In Rule Template**: Copy [rule-template-seo-geo-cadence.md](./references/rule-template-seo-geo-cadence.md) into any sister site's `.agents/rules/` directory as `seo-geo-cadence-and-recrawl-protection.md` to enforce these constraints automatically.

---

## 5. 2026 GEO Six-Pillar Audit Checklist (Monthly Review)

Because generative engines (ChatGPT Search, Google AI Overviews / AI Mode, Perplexity, Claude) layer RAG retrieval on top of search indexes, evaluate third-party consensus, and increasingly support agentic workflows, run this 6-pillar audit during every monthly cycle:

1. **Dual-Engine + Edge Bot Access Audit**: Serve full prose, spec tables, and structured data as SSR/static HTML with zero client-JS traps; keep **Google Sitemaps and Bing (IndexNow + `SubmitFeed`)** synced (Bing feeds ChatGPT Search). Explicitly inspect Cloudflare edge settings (`fight_mode`, `ai_bots_protection`, `ai_search`, `ai_agents`, custom WAF rules) and probe `HTTP 200` for `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `GPTBot`, and `Bingbot` on HTML + JSON/CSV endpoints. Never rely on GA4 alone to monitor AI bots (crawlers rarely run client JS).
2. **Answer-First Clarity Over Gimmicks**: Write `<h2>`/`<h3>` tags as natural buyer questions and open each section with a plain, self-contained **`40–60` word summary**, short 2–3 line paragraphs, and dated HTML comparison tables—prioritizing factual readability over superficial quote or statistic stuffing.
3. **Query Fan-Out & Third-Party Round-Up Consensus**: Cover the full procurement decision fan-out across linked on-site hubs (material → tolerance/process → branding & MOQ → compliance & shipping → sample/quote) while earning placement in third-party comparison lists, directories, and independent reviews (strongly preferred by LLMs on `"best X"` / `"A vs B"` queries).
4. **High Information Gain & Brand–Data Tight Coupling**: Publish proprietary measured specs, tooling thresholds, test metrics, and industry standards with **Brand Name + First-Party Number in the same quotable sentence** so AI citations preserve attribution.
5. **Schema Disambiguation, `llms.txt` Realism & Agentic Catalog Readiness**: Treat Schema (`Organization`, `Product`, `TechArticle`, `FAQPage`, `BreadcrumbList`) as an entity/price/date accuracy filter matching visible copy; maintain `/llms.txt` & `/llms-full.txt` purely as a low-cost bonus rather than a ranking lever; expose clean static JSON/CSV benchmarks (and prepare for WebMCP / read-only search endpoints) for Agentic Commerce readiness.
6. **Off-Site Citation Ecosystem (YouTube #1 UGC) & Monthly AI KPIs**: When `Site Audit >= 95` (`0 Errors`) and `DA < 15`, shift primary off-site effort to **YouTube** (factory/product demos with clean English transcripts, chapters, and SKU/URL descriptions—now the top-cited LLM social source ahead of Reddit), alongside GitHub/Kaggle/HuggingFace datasets, Crunchbase/Wikidata, LinkedIn, and B2B directories. Monitor Citation Rate, Share of Model (`brand_visibility_overview` / `brand_prompts` / `brand_citations`), Cloudflare AI bot hits, and GA4 AI referral conversions (`chatgpt.com`, `perplexity.ai`, `claude.ai`).
