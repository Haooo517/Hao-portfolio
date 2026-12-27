import { del, list, put } from "@vercel/blob";
import { BLOCKS, type Note } from "@/lib/wall-blocks";

/*
  留言牆存在 Vercel Blob：
    wall/pending/<id>.json   等審核
    wall/approved/<id>.json  通過的
    wall/wall.json           通過的全部合成一份，頁面只讀這個
*/
const PENDING = "wall/pending/";
const APPROVED = "wall/approved/";
const WALL = "wall/wall.json";
const ID = /^\d{13}-[a-z0-9]{8}$/;

export const configured = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

/** 公開網址可以從 token 推出來，讀牆就不用每次列檔案 */
function publicUrl(path: string) {
  const store = process.env.BLOB_READ_WRITE_TOKEN?.split("_")[3]?.toLowerCase();
  const base = process.env.BLOB_PUBLIC_URL ?? `https://${store}.public.blob.vercel-storage.com`;
  return `${base}/${path}`;
}

export async function readWall(): Promise<Note[]> {
  if (!configured()) return [];
  try {
    const res = await fetch(publicUrl(WALL), { next: { revalidate: 60 } });
    return res.ok ? ((await res.json()) as Note[]) : [];
  } catch {
    return [];
  }
}

const write = (path: string, data: unknown) =>
  put(path, JSON.stringify(data), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 60,
  });

/** 去掉看不見的字元和多餘空白 */
const clean = (v: unknown, max: number) =>
  typeof v === "string"
    ? [...v.normalize("NFC").replace(/[\p{Cc}\p{Cf}\p{Co}]/gu, " ").replace(/\s+/g, " ").trim()].slice(0, max).join("")
    : "";

export function parseNote(body: unknown): Omit<Note, "id"> | null {
  const b = (body ?? {}) as Record<string, unknown>;
  const text = clean(b.text, 60);
  const block = BLOCKS.find((x) => x.id === b.block)?.id;
  if (!text || !block) return null;
  return { text, name: clean(b.name, 16) || "路過的人", block };
}

export async function addPending(note: Omit<Note, "id">) {
  const id = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
  await write(`${PENDING}${id}.json`, { id, ...note });
}

async function readAll(prefix: string): Promise<Note[]> {
  const urls: string[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix, cursor, limit: 1000 });
    urls.push(...page.blobs.map((b) => b.url));
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  const notes = await Promise.all(
    urls.map((u) => fetch(u, { cache: "no-store" }).then((r) => (r.ok ? (r.json() as Promise<Note>) : null)).catch(() => null)),
  );
  return notes.filter((n): n is Note => n !== null).sort((a, b) => b.id.localeCompare(a.id));
}

export async function readForAdmin() {
  const [pending, approved] = await Promise.all([readAll(PENDING), readAll(APPROVED)]);
  return { pending, approved };
}

export async function moderate(id: string, action: string) {
  if (!ID.test(id)) return false;
  if (action === "approve") {
    const res = await fetch(publicUrl(`${PENDING}${id}.json`), { cache: "no-store" });
    if (!res.ok) return false;
    await write(`${APPROVED}${id}.json`, await res.json());
    await del(publicUrl(`${PENDING}${id}.json`));
  } else if (action === "reject") {
    await del(publicUrl(`${PENDING}${id}.json`));
    return true;
  } else if (action === "remove") {
    await del(publicUrl(`${APPROVED}${id}.json`));
  } else return false;
  await write(WALL, await readAll(APPROVED));
  return true;
}
