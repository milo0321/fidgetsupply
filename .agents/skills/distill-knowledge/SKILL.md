---
name: distill-knowledge
description: >-
  Continuous auto-learning and evolution engine that captures durable user preferences, defect root causes, architectural fixes, and SEO/GEO standards from conversations into versioned plugin rules, executable QA checks, and cross-site skills. Use automatically whenever the user corrects behavior, highlights recurring omissions ("丢三落四", "一直存在", "记住", "以后都"), or requests "/learn" or rule/skill distillation.
---

# Continuous Auto-Learning & Skill/Rule Evolution Engine

Turn every conversation correction, debugging discovery, and strategic decision into permanent, non-duplicative guardrails across all sites—converting fragile prose reminders into deterministic scripts and hooks whenever possible.

---

## 1. Auto-Trigger Conditions

Proactively run this workflow whenever any of the following occurs in a session (even if the user didn't explicitly type `/learn`):
1. **User Correction or Preference**: User points out a repeated omission, UI bug, tone/format preference, or cadence constraint.
2. **Root-Cause Defect Discovery**: Investigation uncovers a silent gap in existing templates, scripts, or verification rules (e.g., an unaudited route type or CSS contrast edge case).
3. **Validated Workflow Upgrade**: A new multi-step playbook or platform constraint (e.g., new AI crawler behavior, Cloudflare rule, or Antigravity hook capability) proves valuable across sites.

---

## 2. Routing Destination Matrix (Shared vs. Site-Specific)

| Insight Type | Target Destination |
| :--- | :--- |
| **Cross-Site Engineering / SEO / GEO / UI Rules** | `~/code/skills/plugins/geteie-growth-kit/rules/AGENTS.md` |
| **Repeatable Automated Check (DOM / FAQ / SEO)** | `~/code/skills/plugins/geteie-growth-kit/scripts/` or site `scripts/verify_all_rules.cjs` |
| **Lifecycle Enforcement (Prevent Forgetting)** | `~/code/skills/plugins/geteie-growth-kit/hooks/qa_and_learning_hook.mjs` |
| **Cross-Site Multi-Step SOP** | `~/code/skills/plugins/geteie-growth-kit/skills/<skill-name>/SKILL.md` |
| **Single-Site Facts (SKUs, Pricing, Properties)** | `<workspace>/.agents/rules/` or `<workspace>/.agents/skills/` |

**Zero-Hardcoding Law**: Never place brand-specific domains, SKU IDs, GA4/GSC Property IDs, or niche factory jargon inside `~/code/skills/plugins/geteie-growth-kit/`. Parameterize examples or keep site constants in `<workspace>/.agents/`.

---

## 3. Anti-Bloat Distillation Protocol

1. **Deduplicate & Merge Atomically**: Search `rules/AGENTS.md` and `skills/` first. Update existing sections surgically rather than appending duplicate bullets.
2. **Prefer Executable Checks Over Prose**: Whenever an omission can be counted or measured (FAQ count, `scrollWidth`, WCAG contrast, JSON-LD keys, title length), encode it into a script + hook instead of adding another text warning.
3. **Respect Budget Limits**: Keep `~/code/skills/plugins/geteie-growth-kit/rules/AGENTS.md` crisp and strictly **`< 16,000` bytes** (well under Antigravity's 24 KB limit). Prune obsolete or superseded lines whenever adding new ones.
4. **Record Evolution History**: Append a dated entry to `~/code/skills/EVOLUTION_LOG.md` documenting Trigger, Root Cause, What Changed (Files), and Verification.

---

## 4. Verification & Cross-Site Rollout

1. Validate shared plugin integrity after any change to `~/code/skills/`:
   ```bash
   node ~/code/skills/plugins/geteie-growth-kit/scripts/validate_plugin.mjs
   ```
   Confirm `status: PASS`, `bodyLeaks: 0`, and `agentsBytes < 16000`.
2. If site files or `verify_all_rules.cjs` in an Astro repo were updated, run `node scripts/verify_all_rules.cjs` there as well.
3. Commit and push `~/code/skills` when updates to the shared plugin are ready for all sister repos, and report exact modified file paths to the user.
