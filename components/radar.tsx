"use client";

import { useState } from "react";

type Item = { name: string; score: number; note: string };
const R = 66;
const at = (i: number, n: number, r: number) => {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2;
  return [100 + Math.cos(a) * r, 100 + Math.sin(a) * r];
};
const ring = (n: number, r: (i: number) => number) => Array.from({ length: n }, (_, i) => at(i, n, r(i)).map((v) => v.toFixed(2)).join()).join(" ");

/** 能力圖：滑過或點一下某一項，下面會寫憑什麼給這個分數。 */
export function Radar({ title, color, items }: { title: string; color: string; items: Item[] }) {
  const n = items.length;
  const [on, setOn] = useState(() => items.reduce((best, x, i) => (x.score > items[best].score ? i : best), 0));
  return (
    <div className="radar">
      <h3>{title}</h3>
      <div className="radar-plot">
        <svg viewBox="0 0 200 200" aria-hidden="true">
          <polygon points={ring(n, () => R)} fill="#fff" />
          {[2, 4, 6, 8].map((v) => <polygon key={v} points={ring(n, () => (R * v) / 10)} fill="none" stroke="#d5d7e0" />)}
          {items.map((x, i) => { const [a, b] = at(i, n, R); return <line key={x.name} x1="100" y1="100" x2={a} y2={b} stroke="#d5d7e0" />; })}
          <polygon points={ring(n, (i) => (R * items[i].score) / 10)} fill={color} />
          {items.map((x, i) => {
            const [a, b] = at(i, n, (R * x.score) / 10);
            const s = i === on ? 6 : 3.5;
            return <rect key={x.name} x={a - s} y={b - s} width={s * 2} height={s * 2} fill="#1d1b2e" />;
          })}
        </svg>
        {items.map((x, i) => {
          const [a, b] = at(i, n, 91);
          return (
            <button
              key={x.name} type="button" aria-pressed={i === on} aria-label={`${x.name}，${x.score} 分`}
              style={{ left: `${a / 2}%`, top: `${b / 2}%` }}
              onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}
            >
              {x.name}<b>{x.score}</b>
            </button>
          );
        })}
      </div>
      <p aria-live="polite"><strong>{items[on].name}</strong>{items[on].note}</p>
    </div>
  );
}
