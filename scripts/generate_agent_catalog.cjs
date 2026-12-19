#!/usr/bin/env node
/**
 * Deterministic Generator for public/catalog.json and public/specs.csv
 * Exposes sanitized, machine-readable FidgetSupply.com SKU specs, MOQs,
 * USD volume pricing tiers (fixed 6.4 RMB/USD basis), and lead times
 * for AI procurement agents and purchasing automation workflows.
 *
 * Strictly strips internal RMB costs, Chinese names, and internal notes.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PRODUCTS_DIR = path.join(ROOT, 'src/content/products');
const CATALOG_JSON = path.join(ROOT, 'public/catalog.json');
const SPECS_CSV = path.join(ROOT, 'public/specs.csv');
const CJK_RE = /[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;

function stripCjk(val) {
  if (val == null) return '';
  let s = String(val).replace(/\s*\([^)]*[\u3400-\u9fff][^)]*\)/g, '');
  s = s.replace(/[\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]+/g, '');
  return s.replace(/\s{2,}/g, ' ').trim();
}

function csvCell(val) {
  const s = String(val ?? '');
  if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

function main() {
  const files = fs
    .readdirSync(PRODUCTS_DIR)
    .filter((f) => f.endsWith('.json'))
    .sort();

  const items = files.map((f) => {
    const p = JSON.parse(fs.readFileSync(path.join(PRODUCTS_DIR, f), 'utf8'));
    const slug = stripCjk(p.slug || p.id);
    return {
      sku: stripCjk(p.skuDisplay || p.sku || p.id),
      slug,
      title: stripCjk(p.title),
      url: `https://fidgetsupply.com/products/${slug}`,
      collection: stripCjk(p.primaryCollectionName || p.primaryCollection),
      material: stripCjk(p.material),
      size: stripCjk(p.size),
      weight: stripCjk(p.weight),
      magnets: stripCjk(p.magnetsEn),
      accessories: stripCjk(p.accessoriesEn),
      finishes: stripCjk(p.colorsEn),
      moq: stripCjk(p.moq),
      leadTime: stripCjk(p.leadTime),
      toolingFee: stripCjk(p.toolingFee || '$0 (Ready Production Mold)'),
      tier50Usd: p.tier50 ? Number(p.tier50) : null,
      tier200Usd: p.tier200 ? Number(p.tier200) : null,
      tier500Usd: p.tier500 ? Number(p.tier500) : null,
      priceRangeUsd: stripCjk(p.priceRange),
      logoReady: Boolean(p.logoReady),
      tuningFork: Boolean(p.tuningFork),
      compliance: ['ASTM F963', 'EN71', 'CPSIA'],
    };
  });

  const payload = {
    schemaVersion: '1.0',
    brand: 'FidgetSupply',
    domain: 'https://fidgetsupply.com',
    license: 'CC-BY-4.0',
    currency: 'USD',
    fxRateBasis: '6.4 RMB/USD',
    rfqUrl: 'https://fidgetsupply.com/contact',
    llmsUrl: 'https://fidgetsupply.com/llms.txt',
    totalSkus: items.length,
    updatedAt: new Date().toISOString().slice(0, 10),
    items,
  };

  const jsonStr = JSON.stringify(payload, null, 2) + '\n';
  if (CJK_RE.test(jsonStr)) throw new Error('CJK leak detected in catalog.json');
  if (/"rmb(Raw)?"\s*:/.test(jsonStr)) throw new Error('RMB field leak detected in catalog.json');

  const headers = [
    'sku',
    'title',
    'url',
    'collection',
    'material',
    'size',
    'weight',
    'magnets',
    'moq',
    'leadTime',
    'toolingFee',
    'tier50Usd',
    'tier200Usd',
    'tier500Usd',
    'priceRangeUsd',
    'logoReady',
    'tuningFork',
    'compliance',
  ];
  const csvLines = [headers.join(',')];
  for (const it of items) {
    csvLines.push(
      [
        it.sku,
        it.title,
        it.url,
        it.collection,
        it.material,
        it.size,
        it.weight,
        it.magnets,
        it.moq,
        it.leadTime,
        it.toolingFee,
        it.tier50Usd ?? '',
        it.tier200Usd ?? '',
        it.tier500Usd ?? '',
        it.priceRangeUsd,
        it.logoReady,
        it.tuningFork,
        it.compliance.join(' | '),
      ]
        .map(csvCell)
        .join(',')
    );
  }
  const csvStr = csvLines.join('\n') + '\n';
  if (CJK_RE.test(csvStr)) throw new Error('CJK leak detected in specs.csv');

  fs.mkdirSync(path.dirname(CATALOG_JSON), { recursive: true });
  fs.writeFileSync(CATALOG_JSON, jsonStr, 'utf8');
  fs.writeFileSync(SPECS_CSV, csvStr, 'utf8');
  console.log(`Generated public/catalog.json (${items.length} SKUs) and public/specs.csv (${items.length} rows).`);
}

main();
