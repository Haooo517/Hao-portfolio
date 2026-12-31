"use client";

import { useState } from "react";
import { BLOCKS, texture } from "@/lib/wall-blocks";

// 「喜歡的東西」：一座展示架，每一樣都能碰。圖案全部自己畫，不用原作的角色和標誌。
const BOOKS = [
  { name: "葬送的芙莉蓮", note: "特別是艾冉", color: "#4d8f86", h: 232, w: 64 },
  { name: "咒術迴戰", note: "乙骨、五條悟、夏油傑", color: "#2b2a4c", h: 214, w: 72 },
  { name: "暗殺教室", color: "#e9b91f", ink: "var(--ink)", h: 222, w: 58 },
  { name: "相反的你和我", color: "#e4738f", h: 204, w: 56 },
];
const ROLES = {
  阿瓦隆: ["梅林", "派西維爾", "忠臣", "莫甘娜", "刺客", "爪牙"],
  狼人殺: ["狼人", "預言家", "女巫", "獵人", "村民"],
};
const SCALE = [
  { name: "鳳梨", at: 0.03 },
  { name: "蛋料理", at: 0.97 },
  { name: "海鮮", at: 0.97 },
];
const LEGO = ["#d62f2f", "#ffd02e", "#2457c5", "#2f9e44", "#ff6a1a", "#ffffff"];
const COPY = [
  { name: "草方塊", style: { ...texture("grass"), backgroundSize: "88px 88px", color: "#fff", paddingTop: 34 } },
  { name: "一本漫畫", style: { background: BOOKS[1].color, color: "#fff", borderRadius: "2px 6px 6px 2px" } },
  { name: "紅色積木", style: { background: LEGO[0], color: "#fff" } },
  { name: "一片鬆餅", style: { background: "#d99a4e", borderRadius: 99, boxShadow: "inset 0 -10px 0 #b97a34" } },
  { name: "鍵帽", style: { background: "#f4f2ec", borderRadius: 10, boxShadow: "inset 0 -12px 0 #cfccc2, inset 0 0 0 3px #e2dfd6" } },
];

const pick = (pool: string[]) => pool[Math.floor(Math.random() * pool.length)];

function Unit({ title, note, wide, children }: { title: string; note: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <section className={wide ? "unit unit-wide" : "unit"}>
      <div className="unit-things">{children}</div>
      <div className="unit-board" style={{ ...texture("plank"), color: undefined }}>
        <h3>{title}</h3>
        <p aria-live="polite">{note}</p>
      </div>
    </section>
  );
}

function Games() {
  const [n, setN] = useState(0);
  const [hop, setHop] = useState("");
  const box = (name: string, color: string, icon: React.ReactNode, w = 104) => (
    <button key={name + (hop === name ? "!" : "")} type="button" className={hop === name ? "gamebox hop" : "gamebox"} style={{ background: color, width: w }} onClick={() => setHop(name)} onAnimationEnd={() => setHop("")}>
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">{icon}</svg>
      <b>{name}</b>
    </button>
  );
  return (
    <Unit wide title="遊戲" note={n ? `現在是${BLOCKS[n % BLOCKS.length].name}` : "點方塊換一種材質"}>
      <button type="button" className="cube" onClick={() => setN(n + 1)} aria-label={`Minecraft，換一種方塊，現在是${BLOCKS[n % BLOCKS.length].name}`}>
        <span style={{ ...texture(BLOCKS[n % BLOCKS.length].id), paddingTop: 0 }} /><b>Minecraft</b>
      </button>
      {box("英雄聯盟", "#1f3a5f", <path fill="#e8c66a" d="M2 1h2v1h1v1h1v1h1v1h2V4h1V3h1V2h1V1h2v2h-1v1h-1v1h-1v1h-1v1H9v1h1v1h1v1h1v1h1v2h1v1h-2v-1h-1v-1h-1v-1H9v-1H7v1H6v1H5v1H4v1H2v-1h1v-2h1v-1h1v-1h1V9h1V8H6V7H5V6H4V5H3V4H2z" />)}
      {box("傳說對決", "#7a2230", <path fill="#f0d9a8" d="M3 2h10v7h-1v2h-1v1h-1v1H9v1H7v-1H6v-1H5v-1H4V9H3zM5 4v4h1v2h1v1h1V4z" />, 96)}
      {box("Pokopia", "#4fae7b", <path fill="#fff" d="M8 1h1v1h1v1h1v1h1v1h1v1h1v1h-2v6H9v-3H7v3H4V7H2V6h1V5h1V4h1V3h1V2h2z" />, 88)}
    </Unit>
  );
}

function Desk() {
  const [n, setN] = useState(3);
  return (
    <Unit title="擺在桌上的" note={n === 6 ? "再疊就要倒了" : `疊了 ${n} 塊`}>
      <button type="button" className="tower" onClick={() => setN(n === 6 ? 1 : n + 1)} aria-label={`樂高，再疊一塊，現在 ${n} 塊`}>
        <span>{LEGO.slice(0, n).reverse().map((c, i) => <i key={c} style={{ background: c, color: c, marginLeft: ((n - i) % 3) * 9 }} />)}</span>
        <b>樂高</b>
      </button>
      <a href="#keys" className="caps" aria-label="客製化鍵盤，跳到下面兩把可以按的鍵盤">
        <span>{["H", "A", "O"].map((k) => <i key={k}>{k}</i>)}</span>
        <b>客製化鍵盤</b>
      </a>
    </Unit>
  );
}

function Anime() {
  const [open, setOpen] = useState<number | null>(null);
  const b = open === null ? null : BOOKS[open];
  return (
    <Unit wide title="動漫" note={b ? (b.note ? `${b.name}，${b.note}` : b.name) : "抽一本出來"}>
      <div className="books">
        {BOOKS.map((k, i) => (
          <button key={k.name} type="button" aria-pressed={open === i} onClick={() => setOpen(open === i ? null : i)} style={{ background: k.color, color: k.ink ?? "#fff", height: k.h, width: k.w }}>
            <b>{k.name}</b>
          </button>
        ))}
      </div>
    </Unit>
  );
}

function Characters() {
  const [jump, setJump] = useState(0);
  const [form, setForm] = useState(-1);
  const c = form < 0 ? null : COPY[form % COPY.length];
  return (
    <Unit title="角色" note={c ? `百變怪變成了${c.name}` : "點百變怪，看它變成什麼"}>
      <button key={jump} type="button" className={jump ? "plate hop" : "plate"} onClick={() => setJump(jump + 1)}><b>兔兔</b><small>吉伊卡哇</small></button>
      <button key={`f${form}`} type="button" className={c ? "plate morph" : "plate"} style={c?.style ?? { background: "#b79ad9" }} onClick={() => setForm(form + 1)}><b>百變怪</b></button>
    </Unit>
  );
}

function Hidden() {
  const [role, setRole] = useState<Partial<Record<keyof typeof ROLES, string>>>({});
  const [last, setLast] = useState("");
  const deal = (g: keyof typeof ROLES) => {
    const r = pick(ROLES[g].filter((x) => x !== role[g]));
    setRole({ ...role, [g]: r });
    setLast(`${g}這局，你是${r}`);
  };
  return (
    <Unit title="陣營桌遊" note={last || "翻一張身分"}>
      {(Object.keys(ROLES) as (keyof typeof ROLES)[]).map((g) => (
        <button key={g + role[g]} type="button" className={role[g] ? "role role-up" : "role"} data-g={g} onClick={() => deal(g)}>
          {role[g] ? <strong>{role[g]}</strong> : <i aria-hidden="true">？</i>}
          <b>{g}</b>
        </button>
      ))}
    </Unit>
  );
}

function Party() {
  const [left, setLeft] = useState(5);
  const [n, setN] = useState(-1);
  const [say, setSay] = useState("");
  const s = n < 0 ? null : SCALE[n % SCALE.length];
  const move = () => {
    const next = left === 0 ? 5 : left - 1;
    setLeft(next);
    setSay(next === 5 ? "鬆餅重新疊好了" : next ? `還有 ${next} 片` : "全部吸過去了");
  };
  const ask = () => { const k = n + 1; setN(k); setSay(`${SCALE[k % SCALE.length].name}放在這裡`); };
  return (
    <Unit wide title="派對桌遊" note={say || "吸一片鬆餅，或轉一下量表"}>
      <button type="button" className="cakes" onClick={move} aria-label={`吸爆鬆餅，搬一片，左邊剩 ${left} 片`}>
        <span>
          {[left, 5 - left].map((k, side) => (
            <i key={side} className="dish">{Array.from({ length: k }, (_, i) => <em key={i} />)}</i>
          ))}
        </span>
        <b>吸爆鬆餅</b>
      </button>
      <button type="button" className="meter" onClick={ask} aria-label="腦洞量表，換一個題目">
        <svg viewBox="0 0 200 112" aria-hidden="true">
          <path d="M8 104a92 92 0 0 1 184 0z" fill="#fff" />
          <path d="M8 104a92 92 0 0 1 11.500-44.500L100 104z" fill="#d62f2f" />
          <path d="M19.500 59.500a92 92 0 0 1 34.500-34.500L100 104z" fill="#ffd02e" />
          <path d="M192 104a92 92 0 0 0-11.500-44.500L100 104z" fill="#2f9e44" />
          <path d="M180.500 59.500a92 92 0 0 0-34.500-34.500L100 104z" fill="#ffd02e" />
          <g className="needle" style={{ transform: `rotate(${((s?.at ?? 0.5) - 0.5) * 180}deg)` }}><path d="M97 104 100 22l3 82z" fill="var(--ink)" /></g>
          <circle cx="100" cy="104" r="11" fill="var(--ink)" />
        </svg>
        <span><i>超討厭</i><i>{s?.name}</i><i>超喜歡</i></span>
        <b>腦洞量表</b>
      </button>
    </Unit>
  );
}

export function Shelf() {
  return <div className="shelf"><Games /><Desk /><Anime /><Characters /><Hidden /><Party /></div>;
}
