"use client";

import { useMemo, useRef, useState } from "react";

// 全部都是編出來的示範資料，不連任何資料庫；重新整理就會清空。
const PEOPLE = [
  ["D001", "林小橘", "Mandarin Lin", "第 1 小隊"],
  ["D002", "陳方塊", "Block Chen", "第 1 小隊"],
  ["D003", "吳草地", "Grass Wu", "第 1 小隊"],
  ["D004", "黃火把", "Torch Huang", "第 1 小隊"],
  ["D005", "張木板", "Plank Chang", "第 2 小隊"],
  ["D006", "李紅石", "Redstone Lee", "第 2 小隊"],
  ["D007", "王鐵鎬", "Pickaxe Wang", "第 2 小隊"],
  ["D008", "蔡南瓜", "Pumpkin Tsai", "第 2 小隊"],
  ["D009", "周史萊", "Slime Chou", "第 3 小隊"],
  ["D010", "許鑽石", "Diamond Hsu", "第 3 小隊"],
  ["D011", "鄭羊毛", "Wool Cheng", "第 3 小隊"],
  ["D012", "郭礦車", "Minecart Kuo", "第 3 小隊"],
].map(([id, zh, en, team]) => ({ id, zh, en, team }));

const T = {
  zh: {
    title: "新生簽到系統", open: "開幕式簽到中", closed: "目前無活動", label: "學號",
    ph: "輸入 D001 到 D012", go: "簽到", off: "非活動時段",
    ok: (n: string, t: string) => `${n}，簽到成功！你在${t}`,
    dup: (n: string, at: string) => `${n} 已經在 ${at} 簽到過了`,
    none: "找不到這個學號，請輸入 D001 到 D012",
  },
  en: {
    title: "Freshman check-in", open: "Opening ceremony", closed: "No active event", label: "Student ID",
    ph: "Try D001 to D012", go: "Check in", off: "Closed",
    ok: (n: string, t: string) => `Welcome, ${n}! You are in Team ${t.replace(/\D/g, "")}`,
    dup: (n: string, at: string) => `${n} already checked in at ${at}`,
    none: "ID not found. Try D001 to D012",
  },
};

export function CheckInDemo() {
  const [lang, setLang] = useState<"zh" | "en">("zh");
  const [open, setOpen] = useState(true);
  const [value, setValue] = useState("");
  const [done, setDone] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState<{ kind: "ok" | "bad"; text: string } | null>(null);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const t = T[lang];
  const count = Object.keys(done).length;

  const list = useMemo(
    () => PEOPLE.filter((p) => `${p.id}${p.zh}${p.en}${p.team}`.toLowerCase().includes(q.trim().toLowerCase())),
    [q],
  );
  const stamp = () => new Date().toLocaleTimeString("zh-TW", { hour: "2-digit", minute: "2-digit", hour12: false });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!open) return;
    const p = PEOPLE.find((x) => x.id === value.trim().toUpperCase());
    const name = p && (lang === "zh" ? p.zh : p.en);
    if (!p || !name) setMsg({ kind: "bad", text: t.none });
    else if (done[p.id]) setMsg({ kind: "bad", text: t.dup(name, done[p.id]) });
    else {
      setDone((d) => ({ ...d, [p.id]: stamp() }));
      setMsg({ kind: "ok", text: t.ok(name, p.team) });
      setValue("");
    }
    input.current?.focus();
  };

  const toggle = (id: string) =>
    setDone((d) => {
      const n = { ...d };
      if (n[id]) delete n[id];
      else n[id] = stamp();
      return n;
    });

  const exportCsv = () => {
    const rows = [["學號", "姓名", "小隊", "簽到時間"], ...PEOPLE.map((p) => [p.id, p.zh, p.team, done[p.id] ?? ""])];
    const url = URL.createObjectURL(new Blob(["\ufeff" + rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "check-in-demo.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="ci">
      <section className="ci-front" aria-label="新生看到的簽到畫面">
        <button type="button" className="ci-lang" onClick={() => { setLang(lang === "zh" ? "en" : "zh"); setMsg(null); }}>
          {lang === "zh" ? "English" : "中文"}
        </button>
        <h3>{t.title}</h3>
        <p className={open ? "ci-state on" : "ci-state"}>{open ? t.open : t.closed}</p>
        <form onSubmit={submit}>
          <label htmlFor="ci-id">{t.label}</label>
          <input
            id="ci-id" ref={input} value={value} placeholder={t.ph} autoComplete="off" disabled={!open}
            onChange={(e) => { setValue(e.target.value); setMsg(null); }}
          />
          <button type="submit" disabled={!open || !value.trim()}>{open ? t.go : t.off}</button>
          <p className={`ci-msg ${msg?.kind ?? ""}`} role="status">{msg?.text}</p>
        </form>
      </section>

      <section className="ci-admin" aria-label="工作人員看到的後台">
        <header>
          <p><strong>{count}</strong> / {PEOPLE.length} 人已簽到</p>
          <label className="ci-switch">
            <input type="checkbox" checked={open} onChange={(e) => { setOpen(e.target.checked); setMsg(null); }} />
            <span>{open ? "開放簽到" : "已關閉"}</span>
          </label>
        </header>
        <progress max={PEOPLE.length} value={count} aria-label="簽到進度" />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜尋學號、姓名或小隊" aria-label="搜尋名單" />
        <ul>
          {list.map((p) => (
            <li key={p.id}>
              <span>{p.id}</span>
              <span>{p.zh}</span>
              <span>{p.team}</span>
              <button type="button" className={done[p.id] ? "in" : ""} onClick={() => toggle(p.id)} aria-label={`${p.zh}：${done[p.id] ? "取消簽到" : "手動簽到"}`}>
                {done[p.id] ?? "手動簽到"}
              </button>
            </li>
          ))}
          {list.length === 0 && <li className="ci-empty">沒有符合的人，換個關鍵字試試</li>}
        </ul>
        <footer>
          <button type="button" onClick={exportCsv}>匯出 CSV</button>
          <button type="button" onClick={() => { setDone({}); setMsg(null); }} disabled={!count}>清空紀錄</button>
        </footer>
      </section>
    </div>
  );
}
