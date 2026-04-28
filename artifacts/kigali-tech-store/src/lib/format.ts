export const USD_TO_RWF = 1300;

export function usdToRwf(usd: number): number {
  return Math.round(usd * USD_TO_RWF);
}

export function formatRwf(amountRwf: number): string {
  return `RWF ${Math.round(amountRwf).toLocaleString("en-US")}`;
}

export function formatUsdAsRwf(usd: number): string {
  return formatRwf(usdToRwf(usd));
}

export function shortTitle(title: string, max = 60): string {
  if (title.length <= max) return title;
  return title.slice(0, Math.max(0, max - 1)).trimEnd() + "…";
}
