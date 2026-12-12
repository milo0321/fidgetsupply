# SEO & GEO Optimization Cadence & Re-Crawl Protection Rule

This rule enforces sustainable SEO/GEO release hygiene across all B2B manufacturing and sourcing websites so technical stability and search trust compound without triggering repeated re-crawl dips ("重抓波谷").

---

## 1. Mandatory 7-Day Window & 14–21 Day Per-URL Lock

1. **No Reactive 1-Day Code Edits**: Never modify `<title>`, `<meta description>`, `<h1>`, or layout templates in response to a single 1-day GSC impression drop. Always analyze GSC, GA4, and Bing over a **minimum 7-day rolling window**.
2. **14–21 Day Cooldown Per URL**: After updating any page's SEO metadata or core heading structure, lock that URL for **14–21 days**. Before editing a page, verify via `git log -n 5 -- <file>` (or local action ledger) that it was not modified for SEO in the past 14 days.
3. **Weekly Batch Cap**: Limit routine TDK/snippet sprints to **once per week** touching **10–25 disjoint cooled-down URLs**, plus optional net-new buyer guides or SKU pages.
4. **Monthly Structural Window**: Consolidate all sitewide changes (`Layout`, Header, Footer, global JSON-LD, sitewide CSS, title calibrators) into **at most 1 monthly release**, unless fixing a P0 outage, broken lead form, or critical indexing/security defect.

---

## 2. Re-Crawl Dip ("重抓波谷") Triage Checklist

Before diagnosing a sudden GSC dip as a penalty or regression:
1. Verify **GA4 real users and conversion events** (`KeyEvents` / `generate_lead`, plus `chatgpt.com` / Bing / direct traffic) excluding owner self-tests and datacenter crawlers.
2. Check the past **72 hours of git history** for sitewide template changes and inspect GSC Sitemap `lastDownloaded`.
3. Confirm live pages return `HTTP 200`, valid canonicals, and zero `noindex` regressions.
4. Wait **48–72 hours** for low-DA (`DA < 15`) sites to complete search re-scoring before touching code again.

---

## 3. Delta-Only Indexing & TDK Encoding Discipline

- **Google Indexing API (`200/day` quota)**: Always run `--dry-run` first and submit **ONLY net-new or modified delta URLs**. Never backfill untouched historical URLs.
- **Multilingual & Entity-Safe Titles**: Validate BOTH raw and HTML-encoded `<title>` length (`&` encodes to `&amp;`, adding `+4` chars — prefer `+` or `·` instead of `&`). Keep EN titles `< 60` chars, localized titles `<= 60` chars including locale suffix, and `<meta description>` `< 155` chars ending cleanly with `.` or `)`.
- **Growth Priority Allocation**: Once automated technical/SEO verification gates pass (`0 Errors` and Site Audit `>= 95`), prioritize daily effort on **off-page authority building (YouTube with accurate English transcripts/chapters, high-DA backlinks, external datasets/directories, and third-party comparisons)** and conversion rate optimization rather than high-frequency on-page TDK churn.
- **Cloudflare AI Bot & Agentic Readiness**: Verify `robots.txt` and Cloudflare edge rules return `HTTP 200` for `OAI-SearchBot`, `PerplexityBot`, `Claude-SearchBot`, `GPTBot`, and `Bingbot` across HTML pages and static JSON/CSV benchmarks (never rely on `/llms.txt` as a ranking lever, and keep Turnstile strictly on `/api/*` form endpoints).
