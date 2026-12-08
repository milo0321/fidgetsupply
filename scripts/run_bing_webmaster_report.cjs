#!/usr/bin/env node
/**
 * Bing Webmaster Tools Live Telemetry & Diagnostics CLI (Zero-Dependency Native Node.js)
 * Pulls live metrics from https://ssl.bing.com/webmaster/api.svc/json for https://fidgetsupply.com/.
 */
const fs = require('fs');
const path = require('path');

const KEY_PATH = process.env.BING_KEY_PATH || path.join(__dirname, '../scratch/bing_webmaster_key.txt');
const SITE_URL = process.env.BING_SITE_URL || 'https://fidgetsupply.com/';
const BASE_URL = 'https://ssl.bing.com/webmaster/api.svc/json';

function loadApiKey() {
  if (process.env.BING_WEBMASTER_API_KEY) {
    return process.env.BING_WEBMASTER_API_KEY.trim();
  }
  if (fs.existsSync(KEY_PATH)) {
    return fs.readFileSync(KEY_PATH, 'utf8').trim();
  }
  throw new Error(`Missing Bing Webmaster API key. Set BING_WEBMASTER_API_KEY or create ${KEY_PATH}`);
}

function parseMsDate(val) {
  if (!val || typeof val !== 'string') return String(val || '');
  const m = val.match(/\/Date\((\d+)/);
  if (!m) return val;
  return new Date(Number(m[1])).toISOString();
}

async function fetchBing(endpoint, apiKey, siteUrl = SITE_URL) {
  const qs = endpoint === 'GetUserSites'
    ? `apikey=${encodeURIComponent(apiKey)}`
    : `siteUrl=${encodeURIComponent(siteUrl)}&apikey=${encodeURIComponent(apiKey)}`;
  const res = await fetch(`${BASE_URL}/${endpoint}?${qs}`);
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Bing API ${endpoint} failed (HTTP ${res.status}): ${text}`);
  }
  const json = JSON.parse(text);
  return json.d;
}

async function main() {
  const apiKey = loadApiKey();
  const [sites, feeds, quota, rankStats, crawlStats, queryStats, pageStats, crawlIssues, linkCounts] =
    await Promise.all([
      fetchBing('GetUserSites', apiKey),
      fetchBing('GetFeeds', apiKey),
      fetchBing('GetUrlSubmissionQuota', apiKey),
      fetchBing('GetRankAndTrafficStats', apiKey),
      fetchBing('GetCrawlStats', apiKey),
      fetchBing('GetQueryStats', apiKey),
      fetchBing('GetPageStats', apiKey),
      fetchBing('GetCrawlIssues', apiKey),
      fetchBing('GetLinkCounts', apiKey)
    ]);

  const targetSite = Array.isArray(sites) ? sites.find((s) => s.Url === SITE_URL) : null;
  console.log('=== Bing Webmaster Tools Telemetry (https://fidgetsupply.com/) ===');
  console.log(`Site Verified: ${targetSite ? `${targetSite.IsVerified} (${targetSite.Url})` : 'Not found in GetUserSites'}`);
  console.log(`URL Submission Quota: Daily=${quota?.DailyQuota ?? '?'}, Monthly=${quota?.MonthlyQuota ?? '?'}`);

  console.log('\n--- Sitemaps / Feeds ---');
  for (const f of Array.isArray(feeds) ? feeds : []) {
    console.log(`- ${f.Url} | Type=${f.Type} | Status=${f.Status} | Submitted=${parseMsDate(f.Submitted)} | LastCrawled=${parseMsDate(f.LastCrawled)} | UrlCount=${f.UrlCount}`);
  }

  console.log(`\n--- Traffic & Crawl Summary ---`);
  console.log(`Rank & Traffic rows: ${Array.isArray(rankStats) ? rankStats.length : 0}`);
  for (const r of (Array.isArray(rankStats) ? rankStats.slice(-7) : [])) {
    console.log(`  ${parseMsDate(r.Date).slice(0, 10)} | Clicks=${r.Clicks} | Imp=${r.Impressions}`);
  }
  console.log(`Crawl Stats rows: ${Array.isArray(crawlStats) ? crawlStats.length : 0}`);
  for (const c of (Array.isArray(crawlStats) ? crawlStats.slice(-7) : [])) {
    console.log(`  ${parseMsDate(c.Date).slice(0, 10)} | CrawledPages=${c.CrawledPages} | CrawlErrors=${c.CrawlErrors} | InIndex=${c.InIndex}`);
  }
  console.log(`Query Stats rows: ${Array.isArray(queryStats) ? queryStats.length : 0}`);
  for (const q of (Array.isArray(queryStats) ? queryStats.slice(0, 15) : [])) {
    console.log(`  "${q.Query}" | Clicks=${q.Clicks} | Imp=${q.Impressions} | AvgImpPos=${q.AvgImpressionPosition}`);
  }
  console.log(`Page Stats rows: ${Array.isArray(pageStats) ? pageStats.length : 0}`);
  for (const p of (Array.isArray(pageStats) ? pageStats.slice(0, 15) : [])) {
    console.log(`  ${p.Query || p.Url} | Clicks=${p.Clicks} | Imp=${p.Impressions}`);
  }
  console.log(`Crawl Issues: ${Array.isArray(crawlIssues) ? crawlIssues.length : 0}`);
  console.log(`Link Counts: TotalPages=${linkCounts?.TotalPages ?? 0}, Links=${Array.isArray(linkCounts?.Links) ? linkCounts.Links.length : 0}`);
}

main().catch((err) => {
  console.error('Error:', err.message);
  process.exit(1);
});
