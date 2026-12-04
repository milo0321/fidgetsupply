#!/usr/bin/env node
/**
 * Deterministic Generator for public/data/metal-fidget-benchmarks.json
 * Exposes verified FidgetSupply.com manufacturing, metallurgy, magnetics,
 * acoustic tuning-fork, laser branding, and compliance benchmarks under CC-BY-4.0
 * for AI assistants, journalists, procurement engineers, and supply-chain analysts.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PRODUCTS_DIR = path.join(ROOT, 'src/content/products');
const OUTPUT_PATH = path.join(ROOT, 'public/data/metal-fidget-benchmarks.json');
const CSV_OUTPUT_PATH = path.join(ROOT, 'public/data/metal-fidget-benchmarks.csv');

function csvCell(val) {
  const s = String(val ?? '');
  if (/[",\r\n]/.test(s)) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

function toNum(v) {
  const n = Number.parseFloat(String(v || '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(n) ? n : null;
}

function classifyMaterialFamily(material) {
  const m = String(material || '').toLowerCase();
  if (m.includes('zirconium') || m.includes('zr702')) return 'Zirconium (Zr702)';
  if (m.includes('titanium')) return 'Titanium Alloy (Gr5 / Ti-6Al-4V)';
  if (m.includes('pei') || m.includes('ultem')) return 'Amber PEI (Ultem 1000 Polymer)';
  if (m.includes('stainless') || m.includes('304') || m.includes('316')) return 'CNC 304 / 316 Stainless Steel';
  if (m.includes('brass') || m.includes('copper') || m.includes('bronze')) return 'C36000 Brass / Copper';
  if (m.includes('aluminum') || m.includes('6063') || m.includes('7075') || m.includes('adc12')) return '6063 / 7075 Aluminum Alloy';
  if (m.includes('zinc') || m.includes('zamak')) return 'Die-Cast Zinc Alloy (Zamak #3)';
  return 'Other / Mixed Alloy';
}

function main() {
  const files = fs
    .readdirSync(PRODUCTS_DIR)
    .filter((f) => f.endsWith('.json'))
    .sort();

  const products = files.map((f) => JSON.parse(fs.readFileSync(path.join(PRODUCTS_DIR, f), 'utf8')));

  const allMinPrices = [];
  const allMaxPrices = [];
  const byCollection = new Map();
  const byMaterial = new Map();

  for (const p of products) {
    const prices = [toNum(p.tier50), toNum(p.tier200), toNum(p.tier500)];
    if (Array.isArray(p.variants)) {
      for (const v of p.variants) {
        prices.push(toNum(v.tier50), toNum(v.tier200), toNum(v.tier500));
      }
    }
    const valid = prices.filter((n) => n !== null && n > 0);
    if (valid.length === 0) continue;

    const pMin = Math.min(...valid);
    const pMax = Math.max(...valid);
    allMinPrices.push(pMin);
    allMaxPrices.push(pMax);

    const colKey = p.primaryCollection || 'uncategorized';
    if (!byCollection.has(colKey)) {
      byCollection.set(colKey, {
        slug: colKey,
        name: p.primaryCollectionName || colKey,
        url: `https://fidgetsupply.com/collections/${colKey}`,
        readyMoldCount: 0,
        minUsd: pMin,
        maxUsd: pMax
      });
    }
    const colEntry = byCollection.get(colKey);
    colEntry.readyMoldCount += 1;
    colEntry.minUsd = Math.min(colEntry.minUsd, pMin);
    colEntry.maxUsd = Math.max(colEntry.maxUsd, pMax);

    const matFamily = classifyMaterialFamily(p.material);
    if (!byMaterial.has(matFamily)) {
      byMaterial.set(matFamily, {
        materialFamily: matFamily,
        readyMoldCount: 0,
        minUsd: pMin,
        maxUsd: pMax
      });
    }
    const matEntry = byMaterial.get(matFamily);
    matEntry.readyMoldCount += 1;
    matEntry.minUsd = Math.min(matEntry.minUsd, pMin);
    matEntry.maxUsd = Math.max(matEntry.maxUsd, pMax);
  }

  const dataset = {
    metadata: {
      title: 'Metal EDC Fidget Manufacturing, Metallurgy & Wholesale Benchmarks',
      version: '2026.12',
      updatedDate: '2026-12-03',
      publisher: 'FidgetSupply.com (Division of Ruixing Gifts)',
      exportLogisticsHub: 'Fuzhou, Fujian, China',
      license: 'CC-BY-4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
      citationUrl: 'https://fidgetsupply.com/data/metal-fidget-benchmarks.json',
      csvDatasetUrl: 'https://fidgetsupply.com/data/metal-fidget-benchmarks.csv',
      researchReportUrl: 'https://fidgetsupply.com/research',
      pressKitUrl: 'https://fidgetsupply.com/press-kit',
      embedCalculatorUrl: 'https://fidgetsupply.com/embed/cost-calculator',
      methodologyUrl: 'https://fidgetsupply.com/about#editorial-methodology',
      interactiveCalculatorUrl: 'https://fidgetsupply.com/landed-cost-calculator'
    },
    catalogSummary: {
      totalReadyMolds: products.length,
      supportedLanguages: 18,
      readyMoldToolingFeeUsd: 0,
      globalExwPriceRangeUsd: {
        minUsd: Number(Math.min(...allMinPrices).toFixed(2)),
        maxUsd: Number(Math.max(...allMaxPrices).toFixed(2))
      },
      collections: [...byCollection.values()]
        .sort((a, b) => b.readyMoldCount - a.readyMoldCount)
        .map((c) => ({
          ...c,
          minUsd: Number(c.minUsd.toFixed(2)),
          maxUsd: Number(c.maxUsd.toFixed(2))
        })),
      materialBreakdown: [...byMaterial.values()]
        .sort((a, b) => b.readyMoldCount - a.readyMoldCount)
        .map((m) => ({
          ...m,
          minUsd: Number(m.minUsd.toFixed(2)),
          maxUsd: Number(m.maxUsd.toFixed(2))
        }))
    },
    metallurgyBenchmarks: [
      {
        material: 'Zamak #3 Die-Cast Zinc Alloy',
        densityGcm3: 6.6,
        process: 'Hot-Chamber Precision Die-Casting + Electroplating / Clear Coat',
        typicalExwRangeUsd: '0.74 - 6.00',
        bestUseCase: 'Promotional giveaways, high-volume retail, antique relief coins & sliders'
      },
      {
        material: '6063 / 7075 Aerospace Aluminum Alloy',
        densityGcm3: 2.7,
        process: 'CNC Milling + Bead Blast + Type II/III Anodizing',
        typicalExwRangeUsd: '2.50 - 16.00',
        bestUseCase: 'High-contrast 50W fiber laser white-etch logo branding & featherweight pocket sliders'
      },
      {
        material: 'AISI 304 / 316L Stainless Steel',
        densityGcm3: 7.93,
        process: '4/5-Axis CNC Machining (±0.005mm–±0.01mm) + Stonewash / PVD / Brushed',
        typicalExwRangeUsd: '7.43 - 65.00',
        bestUseCase: 'Premium collector sliders, acoustic tuning-fork chimes & R188 precision gyroscopes'
      },
      {
        material: 'C36000 Brass / C11000 Electrolytic Copper',
        densityGcm3: 8.5,
        process: 'Multi-Axis CNC Turning & Milling + Raw Patina / Brushed',
        typicalExwRangeUsd: '9.50 - 75.00',
        bestUseCase: 'High-mass rotational inertia gyros, patina EDC desk pieces & acoustic resonance plates'
      },
      {
        material: 'Amber PEI (Ultem 1000)',
        densityGcm3: 1.27,
        process: 'CNC Milling + Optical Polishing',
        typicalExwRangeUsd: '14.00 - 45.00',
        bestUseCase: 'Translucent internal mechanical viewing windows, low thermal conductivity warm touch'
      },
      {
        material: 'Grade 5 Titanium (Ti-6Al-4V)',
        densityGcm3: 4.43,
        process: '5-Axis CNC Machining + Flame Anodizing / Bead Blast',
        typicalExwRangeUsd: '35.00 - 150.00',
        bestUseCase: 'Lightweight aerospace-grade collector sliders & corrosion-proof everyday carry'
      },
      {
        material: 'Zr702 Commercial Pure Zirconium',
        densityGcm3: 6.51,
        process: '5-Axis CNC Machining + High-Temp Oil-Slick Black Oxide Heat Finish',
        typicalExwRangeUsd: '85.00 - 380.00+',
        bestUseCase: 'Ultra-luxury boutique drops, matte obsidian ceramic oxide patina'
      }
    ],
    magneticsAndAcoustics: {
      neodymiumPullComparison: {
        n35SurfaceGaussApprox: '11700 - 12100 Gauss',
        n52SurfaceGaussApprox: '14300 - 14800 Gauss',
        n52VsN35PullForceDeltaPct: 48.6,
        note: 'N52 upgrades increase snap energy without changing blind pocket cavity volume.'
      },
      acousticTuningForkWindowHz: '2040 - 4200 Hz',
      bearingStandards: ['R188 Steel 10-Ball', 'Hybrid Si3N4 Ceramic R188', 'Full Ceramic R188'],
      ptfeMaintenanceTapeMm: ['0.13', '0.18']
    },
    customizationAndPackagingStandards: {
      readyMoldToolingFeeUsd: 0,
      blankStockMoqPcs: 50,
      customLaserLogoMoqPcs: 100,
      exFactoryDispatchPrepBusinessDays: {
        blankStock: '5 - 7 business days',
        customLogoProduction: '10 - 15 business days'
      },
      paidEvaluationSamples: {
        readyMoldSingleUnit: '1-pc paid unit cost + buyer-paid international courier shipping (non-refundable)',
        customStandardFiberLaserSampleUsd: 50,
        customDeepLaserColorFillSampleUsd: '80 - 150',
        digitalVectorProofHours: '12 - 24 hours (free 1:1 placement mockup prior to paid physical sampling)'
      },
      permanentLogoBrandingMethods: {
        fiberLaser50W: '+$0.15 - $0.30/pc (MOQ 100 pcs, monochrome oxide mark)',
        deepLaserColorFill: '+$0.35 - $0.60/pc (MOQ 100-200 pcs, 0.15-0.30mm engraved recess with cured enamel fill)',
        notRecommendedOnMetal: 'Surface silk-screen and UV ink peel under thumb friction on smooth metal shells.'
      },
      packagingOptions: {
        standardIncluded: 'Individual anti-oxidation vacuum-sealed pouch ($0.00 included)',
        stockBlackEvaCase: '+$0.75+/pc (MOQ 100 pcs, $0 EVA mold fee)',
        customRigidGiftBox: '+$1.45+/pc (MOQ 500 pcs)',
        windowedMetalTinOrCustomPackagingMold: 'MOQ 1,000+ pcs Made-to-Order'
      }
    },
    complianceThresholds: {
      usCpscMagnetSafety: 'US CPSC 16 CFR Part 1262 (age 14+ target market, locked captive magnet pockets & thread-locked fasteners)',
      euAndChemicalStandards: ['EU EN71 (mechanical & migration)', 'RoHS 3 (2015/863)', 'REACH SVHC'],
      airFreightMagneticLimit: 'IATA DGR Packing Instruction 953 (<0.00525 Gauss at 4.6 meters / 15 ft with steel carton shielding)',
      commonHsCodes: ['9503.00.0000', '8306.29.0000']
    }
  };

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(dataset, null, 2) + '\n', 'utf8');

  const csvRows = [
    ['Section', 'Category_Or_Material', 'Metric_Or_Process', 'Value_Or_EXW_USD', 'Ready_Mold_Count', 'Unit_Or_MOQ', 'Reference_URL_Or_Note']
  ];
  for (const col of dataset.catalogSummary.collections) {
    csvRows.push([
      'Collection Distribution',
      col.name,
      `EXW Tier Range ($${col.minUsd.toFixed(2)} - $${col.maxUsd.toFixed(2)})`,
      `${col.minUsd.toFixed(2)} - ${col.maxUsd.toFixed(2)}`,
      col.readyMoldCount,
      'MOQ 50 blank / 100 laser',
      col.url
    ]);
  }
  for (const mat of dataset.catalogSummary.materialBreakdown) {
    csvRows.push([
      'Catalog Material Breakdown',
      mat.materialFamily,
      'Active Production Molds',
      `${mat.minUsd.toFixed(2)} - ${mat.maxUsd.toFixed(2)}`,
      mat.readyMoldCount,
      '$0 tooling fee',
      'https://fidgetsupply.com/research'
    ]);
  }
  for (const mb of dataset.metallurgyBenchmarks) {
    csvRows.push([
      'Metallurgy & Process Benchmark',
      mb.material,
      mb.process,
      mb.typicalExwRangeUsd,
      `Density ${mb.densityGcm3} g/cm3`,
      'USD EXW',
      mb.bestUseCase
    ]);
  }
  csvRows.push([
    'Magnetics & Acoustics',
    'N35 vs N52 Neodymium Pull Force',
    'N35 (11700-12100 Gauss) vs N52 (14300-14800 Gauss)',
    '+48.6% pull force delta',
    'Blind cavity drop-in',
    'Gauss / %',
    dataset.magneticsAndAcoustics.neodymiumPullComparison.note
  ]);
  csvRows.push([
    'Magnetics & Acoustics',
    'Acoustic Tuning-Fork Resonance',
    'Cantilevered 304/316 SS & Zr702 fork prongs',
    dataset.magneticsAndAcoustics.acousticTuningForkWindowHz,
    '140-mold spec band',
    'Hz',
    'R188 Steel / Hybrid Si3N4 Ceramic / Full Ceramic bearings'
  ]);
  csvRows.push([
    'Branding & Packaging',
    '50W Fiber Laser vs Deep Laser Enamel Fill',
    'Monochrome oxide mark vs 0.15-0.30mm engraved color fill',
    '+$0.15-$0.30/pc (50W) | +$0.35-$0.60/pc (Deep)',
    '$0 mold fee',
    'MOQ 100-200 pcs',
    'Standard vacuum pouch $0.00 | Stock EVA +$0.75+ (MOQ 100) | Rigid box +$1.45+ (MOQ 500) | Metal tin MOQ 1000+'
  ]);
  csvRows.push([
    'Paid Evaluation Samples',
    'Factory Sample Verification Policy',
    'Ready-mold 1-pc blank + optional 50W/deep laser sample',
    '1-pc paid cost + buyer-paid courier | $50 50W | $80-$150 deep',
    '12-24h free vector proof',
    'Non-refundable',
    'EX-factory prep: 5-7 business days blank / 10-15 business days custom logo'
  ]);
  csvRows.push([
    'Export Compliance Thresholds',
    'CPSC 16 CFR 1262 & IATA PI953',
    'Captive magnet lock + steel-sheet carton shielding',
    '<0.00525 Gauss at 4.6m (15 ft)',
    'HS 9503.00.0000 / 8306.29.0000',
    'Age 14+ target',
    'EU EN71 + RoHS 3 (2015/863) + REACH SVHC'
  ]);

  const csvContent = csvRows.map((r) => r.map(csvCell).join(',')).join('\n') + '\n';
  fs.writeFileSync(CSV_OUTPUT_PATH, csvContent, 'utf8');
  console.log(`✅ Generated public/data/metal-fidget-benchmarks.json & .csv (${products.length} molds, $${dataset.catalogSummary.globalExwPriceRangeUsd.minUsd}–$${dataset.catalogSummary.globalExwPriceRangeUsd.maxUsd}, ${csvRows.length - 1} CSV rows)`);
}

main();
