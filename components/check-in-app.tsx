"use client";

import { useState } from "react";

const SIDES = [
  { id: "front", label: "新生看到的", hint: "輸入 D001 到 D096 任一個學號就能簽到，也可以切到課程志願序排排看。" },
  { id: "admin", label: "工作人員看到的", hint: "已經用展示帳號登入。剛剛在新生那邊簽到的人，這裡看得到。" },
] as const;

/** 原本的前後台直接嵌進來，資料由 public/demos/check-in/mock.js 假裝成後端。 */
export function CheckInApp() {
  const [side, setSide] = useState(0);
  const [round, setRound] = useState(0);
  const { id, label, hint } = SIDES[side];
  const src = `/demos/check-in/${id}/index.html`;
  const reset = () => {
    try { localStorage.removeItem("check-in-demo-v1"); } catch {}
    setRound(round + 1);
  };
  return (
    <div>
      <div className="ci-tabs">
        {SIDES.map((s, i) => (
          <button key={s.id} type="button" aria-pressed={i === side} onClick={() => setSide(i)}>{s.label}</button>
        ))}
        <a href={src} target="_blank" rel="noopener noreferrer">開成整頁</a>
        <button type="button" className="ci-reset" onClick={reset}>資料重來</button>
      </div>
      <div className="ci-frame"><iframe key={`${id}${round}`} src={src} title={`新生簽到系統：${label}`} /></div>
      <p className="ci-hint">{hint}</p>
    </div>
  );
}
