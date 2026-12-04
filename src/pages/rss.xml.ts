import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';

export const prerender = true;

interface InsightMeta {
  title: string;
  slug: string;
  summary: string;
  publishDate: string;
  updatedDate: string;
  category: string;
}

function escapeXml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function parseFrontmatter(raw: string): Record<string, string> {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const data: Record<string, string> = {};
  if (!m) return data;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    let val = kv[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    data[kv[1]] = val;
  }
  return data;
}

function toRfc822(dateStr: string): string {
  const ms = Date.parse(dateStr || '2026-12-03');
  return new Date(Number.isNaN(ms) ? Date.parse('2026-12-03') : ms).toUTCString();
}

export const GET: APIRoute = () => {
  const insightsDir = path.resolve(process.cwd(), 'src/content/insights');
  const files = fs.existsSync(insightsDir)
    ? fs.readdirSync(insightsDir).filter((f) => f.endsWith('.md')).sort()
    : [];

  const articles: InsightMeta[] = files.map((file) => {
    const raw = fs.readFileSync(path.join(insightsDir, file), 'utf8');
    const fm = parseFrontmatter(raw);
    const slug = (fm.slug || file.replace(/\.md$/, '')).replace(/\/+$/, '');
    return {
      title: fm.title || slug,
      slug,
      summary: fm.summary || '',
      publishDate: fm.publishDate || '2026-12-01',
      updatedDate: fm.updatedDate || fm.publishDate || '2026-12-03',
      category: fm.category || 'Engineering & Supply Chain'
    };
  });

  articles.sort((a, b) => Date.parse(b.updatedDate) - Date.parse(a.updatedDate));

  const pinnedItems = [
    {
      title: '2026 Metal EDC Fidget Supply Chain & Metallurgy Benchmarks (CC-BY-4.0 Dataset)',
      link: 'https://fidgetsupply.com/research',
      category: 'Open Benchmarks & Research',
      pubDate: toRfc822('2026-12-04'),
      description:
        'Empirical CC-BY-4.0 dataset across 140 Chinese ready-to-produce metal molds ($0.74-$470.77 EXW, $0 tooling fee): Zamak #3 vs CNC 304SS cost, N35 vs N52 Gauss delta (+48.6%), and IATA PI953 / US CPSC 16 CFR 1262 thresholds.'
    },
    {
      title: 'Interactive Metal Fidget Wholesale & 50W Laser Logo Cost Calculator (+Embed Widget)',
      link: 'https://fidgetsupply.com/landed-cost-calculator',
      category: 'Procurement Tools',
      pubDate: toRfc822('2026-12-04'),
      description:
        'Calculate 50/200/500+ EXW pricing brackets, 50W fiber laser (+$0.15-$0.30) vs deep color fill (+$0.35-$0.60), stock EVA cases ($0 mold fee), and retail gross margins across 140 molds.'
    },
    {
      title: 'Official Media, Press & Creator Asset Kit (Fuzhou Export Hub)',
      link: 'https://fidgetsupply.com/press-kit',
      category: 'Press & Media',
      pubDate: toRfc822('2026-12-04'),
      description:
        'NAP-verified brand bio, 140-mold manufacturing fact sheet, downloadable SVG logos, and CC-BY-4.0 studio photography cleared for reviewers and journalists.'
    }
  ];

  const insightItems = articles.map((art) => ({
    title: art.title,
    link: `https://fidgetsupply.com/insights/${art.slug}`,
    category: art.category,
    pubDate: toRfc822(art.updatedDate),
    description: art.summary
  }));

  const allItems = [...pinnedItems, ...insightItems];
  const lastBuildDate = new Date().toUTCString();

  const itemsXml = allItems
    .map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid isPermaLink="true">${escapeXml(item.link)}</guid>
      <category>${escapeXml(item.category)}</category>
      <pubDate>${escapeXml(item.pubDate)}</pubDate>
      <description>${escapeXml(item.description)}</description>
    </item>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>FidgetSupply Engineering &amp; Supply Chain Insights</title>
    <link>https://fidgetsupply.com/insights</link>
    <atom:link href="https://fidgetsupply.com/rss.xml" rel="self" type="application/rss+xml" />
    <description>Empirical China metal EDC fidget manufacturing, metallurgy, magnetics, 50W fiber laser branding, and export compliance benchmarks across 140 ready molds.</description>
    <language>en-us</language>
    <lastBuildDate>${escapeXml(lastBuildDate)}</lastBuildDate>
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8'
    }
  });
};
