"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createFigure } from "@/lib/skin";

const BRUSHES: { name: string; rgb: [number, number, number] }[] = [
  { name: "草綠", rgb: [31, 100, 34] },
  { name: "泥土", rgb: [100, 53, 12] },
  { name: "天空", rgb: [90, 170, 214] },
  { name: "粉紅", rgb: [238, 130, 170] },
  { name: "白色", rgb: [255, 255, 255] },
  { name: "黑色", rgb: [20, 20, 24] },
];

const REST = { yaw: -0.5, pitch: 0.06 };
const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));

/** 首頁的角色，就是我的 Minecraft 皮膚：頭會轉向游標，拖曳可以轉身，點一下換掉那一格。 */
export function SkinFigure() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const figure = useRef<ReturnType<typeof createFigure>>(null);
  const goal = useRef({ ...REST, turn: 0 });
  const wake = useRef(() => {});
  const drag = useRef<{ x: number; y: number; turn: number; moved: boolean } | null>(null);
  const [brush, setBrush] = useState(0);
  const [dirty, setDirty] = useState(false);
  const [flat, setFlat] = useState(false); // 瀏覽器不支援 WebGL 時改放靜態圖

  useEffect(() => {
    const el = canvas.current!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const now = { ...REST, turn: 0 };
    let raf = 0;
    let gone = false;

    const draw = () =>
      figure.current?.render({ headYaw: now.yaw * 0.62, headPitch: now.pitch, bodyYaw: now.yaw * 0.38 + now.turn, tilt: 0.1 });
    const step = () => {
      raf = 0;
      const g = goal.current;
      const ease = still ? 1 : 0.14;
      now.yaw += (g.yaw - now.yaw) * ease;
      now.pitch += (g.pitch - now.pitch) * ease;
      now.turn += (g.turn - now.turn) * (still ? 1 : 0.3);
      draw();
      if (Math.abs(g.yaw - now.yaw) + Math.abs(g.pitch - now.pitch) + Math.abs(g.turn - now.turn) > 0.002) wake.current();
    };
    wake.current = () => { if (!raf) raf = requestAnimationFrame(step); };

    const fit = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      el.width = Math.max(1, Math.round(el.clientWidth * scale));
      el.height = Math.max(1, Math.round(el.clientHeight * scale));
      draw();
    };
    const watch = new ResizeObserver(fit);

    const img = new window.Image();
    img.onload = () => {
      if (gone) return;
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const ctx = c.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      figure.current = createFigure(el, ctx.getImageData(0, 0, 64, 64));
      if (!figure.current) return setFlat(true);
      watch.observe(el);
    };
    img.src = "/skin.png";

    const onMove = (e: PointerEvent) => {
      if (still || e.pointerType !== "mouse" || drag.current?.moved) return;
      const box = el.getBoundingClientRect();
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height * 0.36);
      goal.current.yaw = Math.atan(dx / (box.width * 0.75)) * 0.95;
      goal.current.pitch = clamp(Math.atan(dy / box.height) * 0.7, 0.5);
      wake.current();
    };
    const onLeave = () => {
      Object.assign(goal.current, REST);
      wake.current();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      watch.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, turn: goal.current.turn, moved: false };
  };
  const onDrag = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6) d.moved = true;
    if (!d.moved) return;
    goal.current.turn = d.turn + (e.clientX - d.x) * 0.011;
    wake.current();
  };
  const onUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.moved || !figure.current) return;
    const box = e.currentTarget.getBoundingClientRect();
    const px = figure.current.pick((e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height);
    if (px === null) return;
    figure.current.set(px, BRUSHES[brush].rgb);
    setDirty(true);
  };
  const reset = () => {
    figure.current?.reset();
    goal.current.turn = 0;
    wake.current();
    setDirty(false);
  };

  if (flat) return (
    <div className="figure">
      <Image src="/avatar.webp" alt="張訓豪的 Minecraft 角色" fill sizes="(min-width: 860px) 45vw, 100vw" />
    </div>
  );
  return (
    <>
      <div className="figure">
        <canvas
          ref={canvas}
          role="img"
          aria-label="張訓豪的 Minecraft 角色：黑髮、灰色耳機、橘色連帽外套，白 T 恤上有一塊草地方塊"
          onPointerDown={onDown}
          onPointerMove={onDrag}
          onPointerUp={onUp}
          onPointerCancel={() => { drag.current = null; }}
        />
      </div>
      <div className="figure-tools">
        <span>拖曳可以轉身，點一下換掉那一格</span>
        <div role="radiogroup" aria-label="方塊顏色">
          {BRUSHES.map((b, i) => (
            <button
              key={b.name} type="button" role="radio" aria-checked={brush === i} aria-label={b.name} title={b.name}
              style={{ background: `rgb(${b.rgb})` }} onClick={() => setBrush(i)}
            />
          ))}
        </div>
        <button type="button" className="figure-reset" onClick={reset} disabled={!dirty}>復原</button>
      </div>
    </>
  );
}
