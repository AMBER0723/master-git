// Built-in storage: a JSON file. Swap these two functions for Postgres/Mongo/Supabase/etc.
// NOTE: serverless hosts (e.g. Vercel) have a read-only filesystem, so use a real DB there.
import { promises as fs } from "fs";
import path from "path";
import type { Portfolio } from "./types";

const FILE = path.join(process.cwd(), "data", "portfolio.json");

export async function readStore(): Promise<Portfolio> {
  return JSON.parse(await fs.readFile(FILE, "utf8"));
}
export async function writeStore(data: Portfolio) {
  await fs.writeFile(FILE, JSON.stringify(data, null, 2));
}
