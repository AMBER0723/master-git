import { readStore } from "./store";
import type { Portfolio } from "./types";

// Server-side data access used by pages.
// If API_URL is set -> fetch from that external API (tagged for on-demand revalidation).
// Otherwise -> read from the built-in store (same data the /api routes serve).
export async function getPortfolio(): Promise<Portfolio> {
  const base = process.env.API_URL;
  if (!base) return readStore();
  const res = await fetch(`${base}/portfolio`, { next: { tags: ["portfolio"], revalidate: 60 } });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}
