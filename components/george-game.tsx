"use client";

import { useEffect, useRef, useState } from "react";

// George 的網頁試玩版：規則照 iOS 版，圓點有轉彎慣性、會被繞成一團，再撿技能一次清掉。
type Dot = { x: number; y: number; vx: number; vy: number; r: number; c: string; wait: number };
type Skill = { x: number; y: number; kind: Kind; life: number };
type Bit = { x: number; y: number; vx: number; vy: number; r: number; c: string; life: number };
type Kind = "bomb" | "ice" | "wiper";
type Result = { time: number; kills: number; best: number };

const COLORS = ["#e2483d", "#2f7de1", "#8b51cf", "#1f9d78", "#e0559b"];
const SKILL = {
  bomb: { name: "炸彈", c: "#e2483d" },
  ice: { name: "結冰", c: "#2f9fd8" },
  wiper: { name: "雨刷", c: "#1f9d78" },
} satisfies Record<Kind, { name: string; c: string }>;
const KINDS = Object.keys(SKILL) as Kind[];
const CURSOR = [[0, 0], [0, 17], [3.9, 13.4], [6.5, 19.6], [9.3, 18.4], [6.7, 12.3], [12.1, 12]];
const KEY = "george-best";
const readBest = () => { try { return Number(localStorage.getItem(KEY)) || 0; } catch { return 0; } };

export function GeorgeGame() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const start = useRef<() => void>(() => {});
  const [mode, setMode] = useState<"idle" | "play" | "pause" | "over">("idle");
  const [result, setResult] = useState<Result>({ time: 0, kills: 0, best: 0 });

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d")!;
    let W = 0, H = 0, state: "idle" | "play" | "pause" | "over" = "idle", raf = 0, last = 0;
    const me = { x: 0, y: 0 }, want = { x: 0, y: 0 }, held = new Set<string>();
    let touch: { x: number; y: number } | null = null;
    let dots: Dot[] = [], skills: Skill[] = [], bits: Bit[] = [], stains: Bit[] = [];
    let time = 0, spawn = 0, nextSkill = 0, kills = 0, combo = 0, comboAge = 9, ice = 0, wipe = -1, boom: { x: number; y: number; t: number } | null = null;
    const rnd = (a: number, b: number) => a + Math.random() * (b - a);
    const go = (s: typeof state) => { state = s; setMode(s); };

    const size = () => {
      const w = el.clientWidth, h = el.clientHeight, k = Math.min(devicePixelRatio || 1, 2);
      if (!w || !h) return;
      if (W) for (const o of [me, want, ...dots, ...skills]) { o.x *= w / W; o.y *= h / H; }
      else { me.x = want.x = w / 2; me.y = want.y = h / 2; }
      W = w; H = h; el.width = w * k; el.height = h * k; ctx.setTransform(k, 0, 0, k, 0, 0);
      draw();
    };
    const kill = (hit: (d: Dot) => boolean) => {
      dots = dots.filter((d) => {
        if (!hit(d)) return true;
        kills++; combo++; comboAge = 0;
        stains.push({ ...d, vx: 0, vy: 0, r: d.r * rnd(0.9, 1.7), life: 1 });
        for (let i = 0; i < 4; i++) { const a = rnd(0, 6.3), v = rnd(60, 220); bits.push({ x: d.x, y: d.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rnd(2, 4.5), c: d.c, life: 0.5 }); }
        return false;
      });
      stains = stains.slice(-90); bits = bits.slice(-300);
    };
    const use = (k: Kind) => {
      if (k === "bomb") { boom = { ...me, t: 0 }; const { x, y } = me, R = Math.min(W, H) * 0.42; kill((d) => Math.hypot(d.x - x, d.y - y) < R); }
      if (k === "ice") ice = 3.2;
      if (k === "wiper") wipe = 0;
    };
    const step = (dt: number) => {
      time += dt; comboAge += dt; if (comboAge > 1.1) combo = 0;
      ice = Math.max(0, ice - dt);
      const kx = +(held.has("ArrowRight") || held.has("KeyD")) - +(held.has("ArrowLeft") || held.has("KeyA"));
      const ky = +(held.has("ArrowDown") || held.has("KeyS")) - +(held.has("ArrowUp") || held.has("KeyW"));
      if (kx || ky) { const n = Math.hypot(kx, ky); want.x = me.x + (kx / n) * 330 * dt; want.y = me.y + (ky / n) * 330 * dt; }
      want.x = Math.min(W - 6, Math.max(6, want.x)); want.y = Math.min(H - 8, Math.max(6, want.y));
      const dx = want.x - me.x, dy = want.y - me.y, d = Math.hypot(dx, dy), m = Math.min(d, 1500 * dt);
      if (d) { me.x += (dx / d) * m; me.y += (dy / d) * m; }

      // 整體往上爬，每 24 秒一個起伏，讓人有得喘
      const room = Math.min(1, (W * H) / 420000);
      const swarm = Math.min(8 + time * 0.8, 95) * (0.8 + 0.2 * Math.sin((time / 24) * 6.283 - 1.2)) * (0.45 + 0.55 * room);
      if ((spawn -= dt) <= 0 && dots.length < swarm) {
        spawn = Math.max(0.3 - time * 0.002, 0.09);
        let x = 0, y = 0;
        for (let i = 0; i < 6; i++) {   // 不從玩家旁邊冒出來
          const side = Math.floor(rnd(0, 4));
          x = side < 2 ? rnd(0, W) : side === 2 ? -12 : W + 12; y = side >= 2 ? rnd(0, H) : side === 0 ? -12 : H + 12;
          if (Math.hypot(x - me.x, y - me.y) > 170) break;
        }
        dots.push({ x, y, vx: 0, vy: 0, r: rnd(7, 10), c: COLORS[Math.floor(rnd(0, COLORS.length))], wait: 0.35 });
      }
      if (time > nextSkill && skills.length < 2) {
        nextSkill = time + rnd(4.5, 7);
        let x = 0, y = 0;
        for (let i = 0; i < 8; i++) { x = rnd(40, W - 40); y = rnd(40, H - 40); if (Math.hypot(x - me.x, y - me.y) > 130) break; }
        skills.push({ x, y, kind: KINDS[Math.floor(rnd(0, 3))], life: 9 });
      }
      skills = skills.filter((s) => {
        s.life -= dt;
        if (Math.hypot(s.x - me.x - 4, s.y - me.y - 8) < 30) { use(s.kind); return false; }
        return s.life > 0;
      });
      if (boom && (boom.t += dt) > 0.45) boom = null;
      if (wipe >= 0) { const from = wipe * W; wipe += dt / 0.8; const to = wipe * W; kill((o) => o.x >= from - 14 && o.x <= to + 14); if (wipe > 1) wipe = -1; }

      const speed = Math.min(118 + time * 0.9, 190), turn = 1 - Math.exp(-2.6 * dt);
      for (const o of dots) {
        if ((o.wait -= dt) > 0 || ice) continue;
        const ax = me.x + 4 - o.x, ay = me.y + 8 - o.y, n = Math.hypot(ax, ay) || 1;
        o.vx += ((ax / n) * speed - o.vx) * turn; o.vy += ((ay / n) * speed - o.vy) * turn;
        o.x += o.vx * dt; o.y += o.vy * dt;
      }
      // 圓點互相推開一點，才會是一團而不是一個點
      for (let i = 0; i < dots.length && !ice; i++) for (let j = i + 1; j < dots.length; j++) {
        const a = dots[i], b = dots[j], x = b.x - a.x, y = b.y - a.y, min = (a.r + b.r) * 0.86, q = x * x + y * y;
        if (q < min * min && q > 0.01) { const n = Math.sqrt(q), p = ((min - n) / n) * 0.25; a.x -= x * p; a.y -= y * p; b.x += x * p; b.y += y * p; }
      }
      if (ice) kill((o) => Math.hypot(o.x - me.x - 4, o.y - me.y - 8) < o.r + 8);
      else if (dots.some((o) => o.wait <= 0 && Math.hypot(o.x - me.x - 4, o.y - me.y - 8) < o.r + 4.5)) {
        const best = Math.max(readBest(), time);
        try { localStorage.setItem(KEY, String(best)); } catch {}
        setResult({ time, kills, best }); go("over");
      }
    };

    const icon = (k: Kind) => {
      ctx.strokeStyle = ctx.fillStyle = "#fff"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath();
      if (k === "bomb") { ctx.arc(-1.5, 2.5, 7.5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(4, -4); ctx.quadraticCurveTo(6, -10, 10, -9); ctx.stroke(); }
      if (k === "ice") { for (let i = 0; i < 3; i++) { const a = (i * Math.PI) / 3 + 0.52; ctx.moveTo(Math.cos(a) * 10, Math.sin(a) * 10); ctx.lineTo(-Math.cos(a) * 10, -Math.sin(a) * 10); } ctx.stroke(); }
      if (k === "wiper") { ctx.arc(0, 9, 15, Math.PI * 1.2, Math.PI * 1.8); ctx.moveTo(0, 9); ctx.lineTo(7, -5); ctx.stroke(); }
    };
    function draw() {
      ctx.fillStyle = "#fffdf8"; ctx.fillRect(0, 0, W, H);
      const disc = (o: { x: number; y: number; r: number; c: string }, a = 1) => { ctx.globalAlpha = a; ctx.fillStyle = o.c; ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, 7); ctx.fill(); };
      for (const s of stains) disc(s, 0.13);
      ctx.globalAlpha = 1;
      if (combo > 4) { ctx.fillStyle = "rgb(29 27 46 / 0.12)"; ctx.font = `900 ${Math.min(W * 0.26, 190)}px "Chiron GoRound TC Variable", sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(`×${combo}`, W / 2, H / 2); }
      if (ice) { ctx.fillStyle = `rgb(120 200 240 / ${Math.min(0.3, ice * 0.3)})`; ctx.fillRect(0, 0, W, H); }
      if (wipe >= 0) { ctx.fillStyle = "rgb(31 157 120 / 0.16)"; ctx.fillRect(0, 0, wipe * W, H); ctx.fillStyle = "#1d1b2e"; ctx.fillRect(wipe * W - 5, 0, 10, H); }
      for (const s of skills) {
        ctx.save(); ctx.translate(s.x, s.y); const k = 1 + 0.05 * Math.sin(time * 6); ctx.scale(k, k);
        ctx.globalAlpha = s.life < 2 && Math.floor(s.life * 6) % 2 ? 0.35 : 1;
        ctx.fillStyle = SKILL[s.kind].c; ctx.beginPath(); ctx.roundRect(-20, -20, 40, 40, 6); ctx.fill(); icon(s.kind);
        ctx.fillStyle = "#1d1b2e"; ctx.font = "700 14px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "top"; ctx.fillText(SKILL[s.kind].name, 0, 24); ctx.restore();
      }
      for (const o of dots) { disc(o, o.wait > 0 ? 0.4 : 1); if (ice) { ctx.globalAlpha = 0.75; ctx.fillStyle = "#cdeeff"; ctx.fillRect(o.x - o.r - 2, o.y - o.r - 2, o.r * 2 + 4, o.r * 2 + 4); disc({ ...o, r: o.r * 0.6 }, 0.8); } }
      for (const b of bits) disc(b, Math.min(1, b.life * 3));
      ctx.globalAlpha = 1;
      if (boom) { ctx.strokeStyle = "#e2483d"; ctx.lineWidth = 16 * (1 - boom.t / 0.45) + 1; ctx.beginPath(); ctx.arc(boom.x, boom.y, Math.min(W, H) * 0.42 * Math.min(1, boom.t / 0.18), 0, 7); ctx.stroke(); }
      if (state !== "idle") {
        ctx.save(); ctx.translate(me.x, me.y); ctx.scale(1.35, 1.35); ctx.beginPath(); CURSOR.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.closePath();
        ctx.lineJoin = "round"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 4.5; ctx.stroke(); ctx.fillStyle = "#1d1b2e"; ctx.fill(); ctx.restore();
        ctx.fillStyle = "#1d1b2e"; ctx.font = '800 20px "Noto Sans TC Variable", sans-serif'; ctx.textBaseline = "top";
        ctx.textAlign = "left"; ctx.fillText(`${time.toFixed(1)} 秒`, 16, 13); ctx.textAlign = "right"; ctx.fillText(`清掉 ${kills}`, W - 16, 13);
      }
    }
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.033, (now - last) / 1000); last = now;
      if (state === "play") step(dt);
      bits = bits.filter((b) => { b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt; return b.life > 0; });
      draw();
      if (state === "play" || bits.length) raf = requestAnimationFrame(frame);
    };
    const run = () => { last = performance.now(); if (!raf) raf = requestAnimationFrame(frame); };
    start.current = () => {
      if (state !== "pause") {
        dots = []; skills = []; bits = []; stains = []; time = spawn = kills = combo = ice = 0; comboAge = 9; wipe = -1; boom = null; nextSkill = 1.5;
        me.x = want.x = W / 2; me.y = want.y = H / 2;
      }
      held.clear(); go("play"); run(); el.focus({ preventScroll: true });
    };
    const pause = () => { if (state === "play") go("pause"); };
    const at = (e: PointerEvent) => { const b = el.getBoundingClientRect(); return { x: e.clientX - b.left - el.clientLeft, y: e.clientY - b.top - el.clientTop }; };
    // 滑鼠：游標就是你。手指：拖多少動多少，才不會擋住自己
    const move = (e: PointerEvent) => {
      if (state !== "play") return;
      const p = at(e);
      if (e.pointerType === "mouse") { want.x = p.x; want.y = p.y; }
      else if (touch) { want.x += (p.x - touch.x) * 1.25; want.y += (p.y - touch.y) * 1.25; touch = p; }
    };
    const down = (e: PointerEvent) => { if (e.pointerType !== "mouse") { touch = at(e); el.setPointerCapture(e.pointerId); } };
    const up = () => { touch = null; };
    const key = (e: KeyboardEvent) => {
      if (state !== "play") return;
      if (e.code === "Escape") return pause();
      if (/^(Arrow|Key[WASD])/.test(e.code)) { if (e.code.startsWith("Arrow")) e.preventDefault(); held.add(e.code); }
    };
    const keyup = (e: KeyboardEvent) => { held.delete(e.code); };
    const seen = new IntersectionObserver(([e]) => { if (!e.isIntersecting) pause(); }, { threshold: 0.2 });
    const resized = new ResizeObserver(size);
    seen.observe(el); resized.observe(el);
    el.addEventListener("pointermove", move); el.addEventListener("pointerdown", down); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
    el.addEventListener("keydown", key); el.addEventListener("keyup", keyup); el.addEventListener("blur", pause); window.addEventListener("blur", pause);
    return () => { cancelAnimationFrame(raf); seen.disconnect(); resized.disconnect(); window.removeEventListener("blur", pause); state = "idle"; };
  }, []);

  return (
    <div className="george" data-mode={mode}>
      <canvas ref={canvas} tabIndex={mode === "play" ? 0 : -1} role="img" aria-label="George 的遊戲畫面：你是滑鼠游標，要躲開追過來的圓點" />
      {mode !== "play" && (
        <div className="george-menu">
          {mode === "over" ? (
            <>
              <strong>撐了 {result.time.toFixed(1)} 秒</strong>
              <p>清掉 {result.kills} 顆，最久 {result.best.toFixed(1)} 秒</p>
            </>
          ) : (
            <>
              <strong>{mode === "pause" ? "先停一下" : "你是那個游標"}</strong>
              <p>{mode === "pause" ? "準備好再回來。" : "圓點會一直追你。把它們繞成一團，再撿技能一次清掉。"}</p>
            </>
          )}
          <button type="button" onClick={() => start.current()}>{mode === "over" ? "再一局" : mode === "pause" ? "繼續" : "開始"}</button>
          {mode === "idle" && <small>滑鼠、手指拖曳或方向鍵都可以</small>}
        </div>
      )}
    </div>
  );
}
