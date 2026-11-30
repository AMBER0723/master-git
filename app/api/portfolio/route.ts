import { NextRequest, NextResponse } from "next/server";
import { revalidatePath, revalidateTag } from "next/cache";
import { readStore, writeStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await readStore());
}

// Replace/merge any top-level sections: PUT { "skills": [...], "profile": {...} }
export async function PUT(req: NextRequest) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.ADMIN_TOKEN}`)
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const patch = await req.json();
  await writeStore({ ...(await readStore()), ...patch });
  revalidateTag("portfolio");
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
