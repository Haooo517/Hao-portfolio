import { NextRequest, NextResponse } from "next/server";
import { addPending, configured, parseNote } from "@/lib/wall";

export const runtime = "nodejs";

// 同一個人一小時 3 則，全部一小時 40 則。記在記憶體裡，重開就歸零，擋一般的洗版夠用。
const HOUR = 3_600_000;
const seen = new Map<string, number[]>();
function tooMany(key: string, max: number) {
  const now = Date.now();
  const recent = (seen.get(key) ?? []).filter((t) => now - t < HOUR);
  if (recent.length >= max) return true;
  seen.set(key, [...recent, now]);
  if (seen.size > 5000) seen.clear();
  return false;
}

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host"))
    return NextResponse.json({ error: "只能從網站上留言" }, { status: 403 });
  if (!configured()) return NextResponse.json({ error: "留言牆還沒設定好" }, { status: 500 });

  const raw = await req.text();
  if (raw.length > 2000) return NextResponse.json({ error: "太長了" }, { status: 413 });
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "格式不對" }, { status: 400 });
  }
  if (body?.website) return NextResponse.json({ ok: true }); // 人看不到的欄位，只有機器人會填
  const note = parseNote(body);
  if (!note) return NextResponse.json({ error: "先寫點什麼吧" }, { status: 400 });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (tooMany(ip, 3) || tooMany("everyone", 40))
    return NextResponse.json({ error: "留言太多了，晚點再來" }, { status: 429 });
  try {
    await addPending(note);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "沒有存成功，再試一次" }, { status: 500 });
  }
}
