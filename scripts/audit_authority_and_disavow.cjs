#!/usr/bin/env node
/**
 * scripts/audit_authority_and_disavow.cjs
 *
 * Automated Authority, Link-Magnet Asset & Disavow Hygiene Auditor for FidgetSupply.com
 * 1. Verifies integrity of JSON + CSV open datasets, /research, /press-kit, /embed/cost-calculator, /rss.xml, and 5 distribution drafts.
 * 2. Audits Organization.sameAs in src/layouts/Layout.astro and reports registered vs. missing high-DA third-party entity anchors.
 * 3. Supports `--add-spam-domains=a.com,b.com` and `--from-json=<ubersuggest.json>` to automatically detect, deduplicate,
 *    and append new spam referring domains to docs/authority/disavow-fidgetsupply.txt.
 * 4. Emits docs/authority/authority-status-snapshot.json.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const LAYOUT_PATH = path.join(ROOT, 'src/layouts/Layout.astro');
const JSON_PATH = path.join(ROOT, 'public/data/metal-fidget-benchmarks.json');
const CSV_PATH = path.join(ROOT, 'public/data/metal-fidget-benchmarks.csv');
const DISAVOW_PATH = path.join(ROOT, 'docs/authority/disavow-fidgetsupply.txt');
const DIST_PACK_DIR = path.join(ROOT, 'docs/authority/distribution-pack');
const SNAPSHOT_PATH = path.join(ROOT, 'docs/authority/authority-status-snapshot.json');
const DIST_DIR = path.join(ROOT, 'dist');

const EXPECTED_DIST_FILES = [
  '01-github-metal-fidget-benchmarks-README.md',
  '02-medium-zinc-diecast-vs-cnc-stainless-2026.md',
  '03-substack-n35-vs-n52-magnetics-iata-pi953.md',
  '04-linkedin-zero-tooling-corporate-metal-edc.md',
  '05-devto-open-supply-chain-dataset-embed-widget.md'
];

const HIGH_DA_PROFILES = [
  { name: 'GitHub Organization', match: /github\.com\//i, estimatedDa: 96 },
  { name: 'YouTube Official Channel', match: /youtube\.com\//i, estimatedDa: 100 },
  { name: 'LinkedIn Company Page', match: /linkedin\.com\/company\//i, estimatedDa: 99 },
  { name: 'Crunchbase', match: /crunchbase\.com\//i, estimatedDa: 91 },
  { name: 'Made-in-China / B2B Directory', match: /(made-in-china|europages|kompass|thomasnet)\./i, estimatedDa: 85 }
];

const SPAM_ANCHOR_RE = /build strong seo authority|cheap backlinks|free backlink|seo link building/i;

function normalizeDomain(raw) {
  let d = String(raw || '').trim().toLowerCase();
  d = d.replace(/^domain:/, '').replace(/^https?:\/\//, '').replace(/^www\./, '');
  d = d.split('/')[0].split('?')[0].split(':')[0];
  return /^[a-z0-9.-]+\.[a-z]{2,}$/.test(d) ? d : null;
}

function loadDisavowDomains() {
  if (!fs.existsSync(DISAVOW_PATH)) return new Set();
  const lines = fs.readFileSync(DISAVOW_PATH, 'utf8').split(/\r?\n/);
  const set = new Set();
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const norm = normalizeDomain(trimmed);
    if (norm) set.add(norm);
  }
  return set;
}

function detectSpamFromUbersuggestJson(filePath, existingSet) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Input JSON not found: ${filePath}`);
  }
  const parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const rows = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed.backlinks)
      ? parsed.backlinks
      : Array.isArray(parsed.linking_domains)
        ? parsed.linking_domains
        : [];
  const added = [];
  for (const row of rows) {
    const target = String(row.url_to || row.targetUrl || '');
    const anchor = String(row.anchor || row.anchor_text || '');
    const rank = Number(row.domain_inlink_rank ?? row.inlinkRank ?? row.domainAuthority ?? 99);
    const urlFrom = String(row.url_from || row.domain || row.root_domain || '');
    const domain = normalizeDomain(urlFrom);
    if (!domain || existingSet.has(domain)) continue;
    const isPasswordSpam = /\/password(?:\b|\/|$)/i.test(target);
    const isAnchorSpam = SPAM_ANCHOR_RE.test(anchor) && rank <= 15;
    if (isPasswordSpam || isAnchorSpam) {
      existingSet.add(domain);
      added.push(domain);
    }
  }
  return added;
}

function main() {
  const args = process.argv.slice(2);
  let errors = 0;

  console.log('\n=== Authority Assets, Disavow & Entity Anchor Audit ===');

  const existingDisavow = loadDisavowDomains();
  let newlyAddedDomains = [];

  for (const arg of args) {
    if (arg.startsWith('--add-spam-domains=')) {
      const list = arg.slice('--add-spam-domains='.length).split(',');
      for (const raw of list) {
        const d = normalizeDomain(raw);
        if (d && !existingDisavow.has(d)) {
          existingDisavow.add(d);
          newlyAddedDomains.push(d);
        }
      }
    } else if (arg.startsWith('--from-json=')) {
      const jsonFile = path.resolve(ROOT, arg.slice('--from-json='.length));
      newlyAddedDomains = newlyAddedDomains.concat(detectSpamFromUbersuggestJson(jsonFile, existingDisavow));
    }
  }

  if (newlyAddedDomains.length > 0) {
    newlyAddedDomains.sort();
    const headerNote = `\n# Auto-appended (${new Date().toISOString().slice(0, 10)}) — ${newlyAddedDomains.length} newly detected spam domain(s)\n`;
    fs.appendFileSync(
      DISAVOW_PATH,
      headerNote + newlyAddedDomains.map((d) => `domain:${d}`).join('\n') + '\n',
      'utf8'
    );
    console.log(`⚠️ Appended ${newlyAddedDomains.length} new spam domain(s) to disavow-fidgetsupply.txt — please re-upload in GSC Disavow Tool.`);
  }

  // 1. Datasets
  let moldCount = 0;
  let csvRows = 0;
  if (!fs.existsSync(JSON_PATH)) {
    console.error('❌ FAIL: public/data/metal-fidget-benchmarks.json missing');
    errors++;
  } else {
    const json = JSON.parse(fs.readFileSync(JSON_PATH, 'utf8'));
    moldCount = Number(json?.catalogSummary?.totalReadyMolds || 0);
    if (moldCount < 140) {
      console.error(`❌ FAIL: Benchmark JSON mold count is ${moldCount} (<140)`);
      errors++;
    } else {
      console.log(`✅ PASS: Benchmarks JSON valid (${moldCount} molds, v${json?.metadata?.version})`);
    }
  }

  if (!fs.existsSync(CSV_PATH)) {
    console.error('❌ FAIL: public/data/metal-fidget-benchmarks.csv missing');
    errors++;
  } else {
    csvRows = fs.readFileSync(CSV_PATH, 'utf8').trim().split(/\r?\n/).length - 1;
    if (csvRows < 20) {
      console.error(`❌ FAIL: Benchmarks CSV has only ${csvRows} data rows`);
      errors++;
    } else {
      console.log(`✅ PASS: Benchmarks CSV valid (${csvRows} data rows)`);
    }
  }

  // 2. Disavow Hygiene
  if (existingDisavow.size < 150) {
    console.error(`❌ FAIL: Disavow domain count is ${existingDisavow.size} (<150)`);
    errors++;
  } else {
    console.log(`✅ PASS: Disavow file ready (${existingDisavow.size} spam domains in docs/authority/disavow-fidgetsupply.txt)`);
  }

  // 3. Distribution Pack
  for (const f of EXPECTED_DIST_FILES) {
    const full = path.join(DIST_PACK_DIR, f);
    if (!fs.existsSync(full) || fs.statSync(full).size < 400) {
      console.error(`❌ FAIL: Missing or empty distribution pack draft: ${f}`);
      errors++;
    }
  }
  if (errors === 0) {
    console.log(`✅ PASS: All ${EXPECTED_DIST_FILES.length} multi-platform distribution drafts verified.`);
  }

  // 4. Built dist/ link-magnet artifacts (if dist/ exists)
  const distArtifacts = [
    'rss.xml',
    'data/metal-fidget-benchmarks.json',
    'data/metal-fidget-benchmarks.csv',
    'research/index.html',
    'press-kit/index.html',
    'embed/cost-calculator/index.html'
  ];
  const builtStatus = {};
  if (fs.existsSync(DIST_DIR)) {
    for (const rel of distArtifacts) {
      const exists = fs.existsSync(path.join(DIST_DIR, rel));
      builtStatus[rel] = exists;
      if (!exists) {
        console.error(`❌ FAIL: Missing built artifact dist/${rel}`);
        errors++;
      }
    }
    if (builtStatus['rss.xml']) {
      const rssXml = fs.readFileSync(path.join(DIST_DIR, 'rss.xml'), 'utf8');
      const itemCount = (rssXml.match(/<item>/g) || []).length;
      if (!rssXml.includes('<rss version="2.0"') || itemCount < 40) {
        console.error(`❌ FAIL: dist/rss.xml invalid or incomplete (items=${itemCount})`);
        errors++;
      } else {
        console.log(`✅ PASS: Built dist/rss.xml valid (${itemCount} RSS items) & all link-magnet HTML/data artifacts present.`);
      }
    }
  }

  // 5. Organization.sameAs Audit
  const layoutSrc = fs.readFileSync(LAYOUT_PATH, 'utf8');
  const sameAsBlock = (layoutSrc.match(/sameAs:\s*\[([\s\S]*?)\]/) || [])[1] || '';
  const sameAsUrls = [...sameAsBlock.matchAll(/'(https?:\/\/[^']+)'/g)].map((m) => m[1]);

  const registeredProfiles = [];
  const missingProfiles = [];
  for (const p of HIGH_DA_PROFILES) {
    const hit = sameAsUrls.find((u) => p.match.test(u));
    if (hit) registeredProfiles.push({ name: p.name, url: hit, estimatedDa: p.estimatedDa });
    else missingProfiles.push({ name: p.name, estimatedDa: p.estimatedDa });
  }

  console.log(`\n📌 Organization.sameAs Anchors (${sameAsUrls.length} URLs registered):`);
  sameAsUrls.forEach((u) => console.log(`   - ${u}`));
  if (missingProfiles.length > 0) {
    console.log('⏳ Pending High-DA External Profiles (manual registration required -> add URLs to Layout.astro sameAs):');
    missingProfiles.forEach((p) => console.log(`   - [DA ~${p.estimatedDa}] ${p.name}`));
  }

  const snapshot = {
    auditedAt: new Date().toISOString(),
    datasets: { moldCount, csvRows },
    disavowDomainCount: existingDisavow.size,
    newlyAddedSpamDomains: newlyAddedDomains,
    distributionPackCount: EXPECTED_DIST_FILES.length,
    builtArtifacts: builtStatus,
    sameAsUrls,
    registeredExternalProfiles: registeredProfiles,
    missingExternalProfiles: missingProfiles
  };
  fs.writeFileSync(SNAPSHOT_PATH, JSON.stringify(snapshot, null, 2) + '\n', 'utf8');
  console.log(`\n📄 Wrote snapshot: ${path.relative(ROOT, SNAPSHOT_PATH)}`);

  if (errors > 0) {
    console.error(`\n❌ Authority audit failed with ${errors} error(s).`);
    process.exit(1);
  }
  console.log('✅ AUTHORITY ASSET AUDIT PASSED WITH 0 ERRORS');
}

main();
