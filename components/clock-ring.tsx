"use client";

import { useEffect, useState } from "react";

// 一天的示範行程，單位是分鐘；沒排到的時間就是自由時間（細綠線）
const SLOTS = [
  { from: 0, to: 450, name: "睡覺", color: "#aa9cde" },
  { from: 450, to: 480, name: "吃飯", color: "#edc96e" },
  { from: 540, to: 720, name: "讀書", color: "#92b8e4" },
  { from: 720, to: 780, name: "吃飯", color: "#edc96e" },
  { from: 840, to: 1020, name: "做專案", color: "#92b8e4" },
  { from: 1050, to: 1110, name: "運動", color: "#e3958e" },
  { from: 1140, to: 1200, name: "吃飯", color: "#edc96e" },
  { from: 1200, to: 1290, name: "玩遊戲", color: "#5db5a6" },
  { from: 1350, to: 1365, name: "C-LOCK IN!", color: "#ff6a1a" },
  { from: 1410, to: 1440, name: "睡覺", color: "#aa9cde" },
];
const pad = (n: number) => String(n).padStart(2, "0");
const span = (m: number) =>
  m >= 60 ? `${Math.floor(m / 60)} 小時${m % 60 ? ` ${m % 60} 分` : ""}` : `${m} 分`;

export function ClockRing() {
  const [now, setNow] = useState(870);
  const [pick, setPick] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setNow(d.getHours() * 60 + d.getMinutes());
    };
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);

  const t = pick ?? now;
  const slot = SLOTS.find((s) => t >= s.from && t < s.to);
  const next = SLOTS.find((s) => s.from > t)?.from ?? 1440;

  return (
    <div className="dial">
      <svg viewBox="0 0 300 300" aria-hidden="true">
        <circle cx="150" cy="150" r="150" fill="#f5efe6" />
        <circle cx="150" cy="150" r="134" fill="none" stroke="#b9cba9" strokeWidth="3" />
        <g fill="none" strokeWidth="24" transform="rotate(-90 150 150)">
          {SLOTS.map((s) => (
            <g key={s.from}>
              <circle
                cx="150" cy="150" r="134" pathLength={1440} stroke="#f5efe6"
                strokeDasharray={`${s.to - s.from - 3} 1440`} strokeDashoffset={-s.from - 1.5}
              />
              <circle
                cx="150" cy="150" r="134" pathLength={1440} stroke={s.color}
                opacity={s.to <= t ? 0.38 : 1}
                strokeDasharray={`${s.to - s.from - 3} 1440`} strokeDashoffset={-s.from - 1.5}
              />
            </g>
          ))}
        </g>
        <circle cx="150" cy="150" r="112" fill="#fffcf7" />
        <circle
          cx="150" cy="150" r="103" fill="none" stroke="#cfc4b6" strokeWidth="6"
          pathLength={1440} strokeDasharray="3 57" strokeDashoffset="1.5"
          transform="rotate(-90 150 150)"
        />
        <g transform={`rotate(${(t / 1440) * 360} 150 150)`}>
          <line x1="150" y1="62" x2="150" y2="24" stroke="#2b211b" strokeWidth="5" strokeLinecap="round" />
        </g>
        <g textAnchor="middle" fill="#2b211b">
          <text x="150" y="143" fontSize="50" className="dial-time">{`${pad(Math.floor(t / 60))}:${pad(t % 60)}`}</text>
          <text x="150" y="174" fontSize="19" fontWeight="700">{slot?.name ?? "自由時間"}</text>
          <text x="150" y="197" fontSize="13" fill="#6b5d52">{`還有 ${span((slot?.to ?? next) - t)}`}</text>
        </g>
      </svg>
      <label className="dial-slider">
        <span>拖拉看看這一天</span>
        <input
          type="range" min={0} max={1435} step={5} value={t}
          aria-valuetext={`${pad(Math.floor(t / 60))}:${pad(t % 60)}，${slot?.name ?? "自由時間"}`}
          onChange={(e) => setPick(Number(e.target.value))}
        />
        <button type="button" onClick={() => setPick(null)} disabled={pick === null}>
          回到現在
        </button>
      </label>
    </div>
  );
}
