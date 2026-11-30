import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { readStore, writeStore } from "@/lib/store";

export const dynamic = "force-dynamic";
type Ctx = { params: Promise<{ section: string }> };

export async function GET(_: NextRequest, { params }: Ctx) {
  const { section } = await params;
  const data = (await readStore()) as Record<string, unknown>;
  if (!(section in data)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(data[section]);
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.ADMIN_TOKEN}`)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { section } = await params;
  const data = (await readStore()) as unknown as Record<string, unknown>;
  if (!(section in data)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  data[section] = await req.json();
  await writeStore(data as never);
  revalidateTag("portfolio");
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
