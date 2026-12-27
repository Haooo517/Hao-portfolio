import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { readForAdmin } from "@/lib/wall";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  if (!isAdmin(req)) return NextResponse.json({ error: "密碼不對" }, { status: 401 });
  try {
    return NextResponse.json(await readForAdmin());
  } catch {
    return NextResponse.json({ error: "讀不到留言" }, { status: 500 });
  }
}
