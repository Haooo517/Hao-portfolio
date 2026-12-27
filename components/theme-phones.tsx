"use client";

import Image from "next/image";
import { useState } from "react";

const THEMES = [
  { id: "classic-light", name: "歐古經典" },
  { id: "candy", name: "糖果" },
  { id: "haooo", name: "Haooo" },
  { id: "aquarium", name: "水族館" },
  { id: "pixel-arcade", name: "像素電玩" },
];

export function ThemePhones() {
  const [on, setOn] = useState(2);
  return (
    <div className="phones" role="group" aria-label="切換 Allcu 主題">
      {THEMES.map((t, i) => (
        <button
          key={t.id}
          type="button"
          aria-pressed={on === i}
          onClick={() => setOn(i)}
          style={{ "--off": i - on } as React.CSSProperties}
        >
          <Image src={`/work/allcu-${t.id}.webp`} alt={`Allcu「${t.name}」主題的首頁`} width={560} height={1149} />
          <span>{t.name}</span>
        </button>
      ))}
    </div>
  );
}
