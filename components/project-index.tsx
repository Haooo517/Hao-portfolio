"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Kind } from "@/lib/projects";

type Row = { slug: string; name: string; summary: string; year: number; kind: Kind; cover?: string };

export function ProjectIndex({ rows, kinds }: { rows: Row[]; kinds: { id: Kind; label: string }[] }) {
  const [kind, setKind] = useState<Kind | "all">("all");
  const list = rows.filter((r) => kind === "all" || r.kind === kind);
  return (
    <>
      <div className="filter" role="group" aria-label="篩選作品">
        <button type="button" aria-pressed={kind === "all"} onClick={() => setKind("all")}>
          全部 <span>{rows.length}</span>
        </button>
        {kinds.map((k) => (
          <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => setKind(k.id)}>
            {k.label} <span>{rows.filter((r) => r.kind === k.id).length}</span>
          </button>
        ))}
      </div>
      <ul className="index">
        {list.map((r) => (
          <li key={r.slug}>
            <Link href={`/projects/${r.slug}`}>
              <span className={`thumb thumb-${r.kind}`}>
                {r.cover && <Image src={r.cover} alt="" fill sizes="160px" unoptimized={r.cover.endsWith(".gif")} />}
              </span>
              <span className="index-text">
                <strong>{r.name}</strong>
                <span>{r.summary}</span>
              </span>
              <span className="index-year">{r.year}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
