/**
 * Tiered 1-Pc Evaluation Sample Pricing (USD, EXW Fuzhou, excludes buyer-paid courier shipping).
 * Tiers anchored to 50-pc wholesale baseline (`tier50`):
 *   - tier50 < $10        -> $25
 *   - $10 <= tier50 < $15 -> $30
 *   - $15 <= tier50 < $20 -> $40
 *   - $20 <= tier50 <=$25 -> $50
 *   - tier50 > $25        -> Math.ceil((tier50 * 2) / 10) * 10 (e.g. $52.31 -> $110)
 */
export function calcBlankSamplePrice(tier50Input: number | string): number {
  const p = typeof tier50Input === 'number' ? tier50Input : Number.parseFloat(String(tier50Input || '0'));
  if (!Number.isFinite(p) || p <= 0) return 25;
  if (p < 10) return 25;
  if (p < 15) return 30;
  if (p < 20) return 40;
  if (p <= 25) return 50;
  return Math.ceil((p * 2) / 10) * 10;
}

export const SAMPLE_PRICE_TIERS = [
  { range: 'tier50 < $10', blankUsd: 25 },
  { range: '$10 <= tier50 < $15', blankUsd: 30 },
  { range: '$15 <= tier50 < $20', blankUsd: 40 },
  { range: '$20 <= tier50 <= $25', blankUsd: 50 },
  { range: 'tier50 > $25', formula: '2x tier50 rounded up to nearest $10' }
] as const;
