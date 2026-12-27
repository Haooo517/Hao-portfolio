import { revalidatePath } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { moderate } from "@/lib/wall";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  if (!isAdmin(req)) return NextResponse.json({ error: "密碼不對" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { id?: string; action?: string } | null;
  try {
    if (!body?.id || !body.action || !(await moderate(body.id, body.action)))
      return NextResponse.json({ error: "找不到這則留言" }, { status: 400 });
    revalidatePath("/wall");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "沒有成功，再試一次" }, { status: 500 });
  }
}
