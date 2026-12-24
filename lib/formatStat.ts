import type { Stat } from "./stats";

/** Live numbers are shown as they are (41.8K, 439). Saved ones may be a little
 *  old, so they are rounded down to two figures with a "+" (41K+, 430+). */
export function formatStat({ value, live }: Stat): string {
  let n = Math.floor(value);
  if (!live && n >= 10) {
    const step = 10 ** (String(n).length - 2);
    n = Math.floor(n / step) * step;
  }
  const text =
    n >= 1_000_000
      ? `${Math.floor(n / 10_000) / 100}M`
      : n >= 10_000
        ? `${Math.floor(n / 100) / 10}K`
        : n.toLocaleString("en-US");
  return live ? text : `${text}+`;
}

/** 54,100 → "50,000+". Kept cautious because some people follow both accounts. */
export function formatAudience(total: number): string {
  return `${(Math.floor(total / 10_000) * 10_000).toLocaleString("en-US")}+`;
}
