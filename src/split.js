/** Half of cents, leftover penny stays with the remainder. */
function half(cents) {
  const left = Math.floor(cents / 2);
  return { left, right: cents - left };
}

/**
 * Successive 50/50 splits in integer cents so the four buckets always sum to the input.
 * @param {number} amountDollars
 * @returns {null | {
 *   total: number,
 *   investments: number,
 *   remainder1: number,
 *   business: number,
 *   remainder2: number,
 *   savings: number,
 *   fun: number,
 * }}
 */
export function splitPayout(amountDollars) {
  if (!Number.isFinite(amountDollars) || amountDollars <= 0) return null;

  const total = Math.round(amountDollars * 100);
  if (total <= 0) return null;

  const { left: investments, right: remainder1 } = half(total);
  const { left: business, right: remainder2 } = half(remainder1);
  const { left: savings, right: fun } = half(remainder2);

  return {
    total,
    investments,
    remainder1,
    business,
    remainder2,
    savings,
    fun,
  };
}

export function formatCents(cents) {
  const negative = cents < 0;
  const abs = Math.abs(cents);
  const dollars = Math.floor(abs / 100);
  const remainder = abs % 100;
  const body = `$${dollars.toLocaleString("en-US")}.${String(remainder).padStart(2, "0")}`;
  return negative ? `-${body}` : body;
}

export function parseAmount(raw) {
  const cleaned = String(raw).trim().replace(/[$,\s]/g, "");
  if (cleaned === "" || cleaned === ".") return null;
  if (!/^\d*\.?\d*$/.test(cleaned)) return null;
  const n = Number(cleaned);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}
