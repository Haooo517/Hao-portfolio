"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EYES, FACE, PALETTE, SIZE } from "@/lib/pixel-face";

const CELL = 32;
const BRUSHES = [
  { name: "橘色", color: "#ff9e1f" },
  { name: "草綠", color: "#1f6422" },
  { name: "泥土", color: "#64350c" },
  { name: "天空", color: "#a9dcf2" },
  { name: "白色", color: "#ffffff" },
  { name: "黑色", color: "#000000" },
];

const base = () => FACE.map((row) => [...row].map((c) => PALETTE[c]));

/** 首頁的大頭像，就是我的 Minecraft 角色：會看向游標、會眨眼，每一格都能重畫。 */
export function PixelFace() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const grid = useRef<string[][]>(base());
  const painted = useRef<Set<string>>(new Set());
  const look = useRef({ x: 0, y: 0 });
  const blink = useRef(false);
  const shown = useRef(SIZE * SIZE);
  const [brush, setBrush] = useState(0);
  const [dirty, setDirty] = useState(false);

  const draw = useCallback(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = PALETTE["."];
    ctx.fillRect(0, 0, SIZE * CELL, SIZE * CELL);
    const put = (x: number, y: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(x * CELL, y * CELL, CELL, CELL);
    };
    for (let y = 0; y < SIZE; y++)
      for (let x = 0; x < SIZE; x++)
        // 進場時從最下面一排往上疊
        if ((SIZE - 1 - y) * SIZE + x < shown.current) put(x, y, grid.current[y][x]);

    if (shown.current < SIZE * SIZE) return;
    const cell = (x: number, y: number, color: string) => {
      if (!painted.current.has(`${x},${y}`)) put(x, y, color);
    };
    for (const { x, y } of EYES) {
      cell(x, y, PALETTE.S);
      cell(x, y + 1, PALETTE.S);
      const ex = x + look.current.x;
      const ey = y + look.current.y;
      if (!blink.current) cell(ex, ey, PALETTE.H);
      cell(ex, ey + 1, PALETTE.H);
    }
  }, []);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;

    if (!still) {
      const start = performance.now();
      const build = (now: number) => {
        shown.current = Math.min(SIZE * SIZE, Math.floor(((now - start) / 900) * SIZE * SIZE));
        draw();
        if (shown.current < SIZE * SIZE) raf = requestAnimationFrame(build);
      };
      shown.current = 0;
      raf = requestAnimationFrame(build);
      const loop = () => {
        timer = setTimeout(() => {
          blink.current = true;
          draw();
          timer = setTimeout(() => {
            blink.current = false;
            draw();
            loop();
          }, 140);
        }, 2600 + Math.random() * 3200);
      };
      loop();
    } else draw();

    const onMove = (e: PointerEvent) => {
      const box = canvas.current?.getBoundingClientRect();
      if (!box) return;
      const dx = e.clientX - (box.left + box.width / 2);
      const dy = e.clientY - (box.top + box.height * 0.35);
      const dead = box.width * 0.14;
      const x = dx < -dead ? -1 : dx > dead ? 1 : 0;
      const y = dy > dead ? 1 : 0;
      if (x !== look.current.x || y !== look.current.y) {
        look.current = { x, y };
        draw();
      }
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      shown.current = SIZE * SIZE;
      window.removeEventListener("pointermove", onMove);
    };
  }, [draw]);

  const paint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = Math.floor(((e.clientX - box.left) / box.width) * SIZE);
    const y = Math.floor(((e.clientY - box.top) / box.height) * SIZE);
    if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return;
    grid.current[y][x] = BRUSHES[brush].color;
    painted.current.add(`${x},${y}`);
    setDirty(true);
    draw();
  };

  const reset = () => {
    grid.current = base();
    painted.current.clear();
    setDirty(false);
    draw();
  };

  return (
    <div className="face">
      <canvas
        ref={canvas}
        width={SIZE * CELL}
        height={SIZE * CELL}
        role="img"
        aria-label="張訓豪的 Minecraft 角色：黑髮、腮紅、橘色外套，白 T 恤上有一塊草地方塊"
        onPointerDown={paint}
        onPointerMove={(e) => e.buttons === 1 && e.pointerType === "mouse" && paint(e)}
      />
      <div className="face-tools">
        <span>點角色就能換方塊</span>
        <div role="radiogroup" aria-label="方塊顏色">
          {BRUSHES.map((b, i) => (
            <button
              key={b.color}
              type="button"
              role="radio"
              aria-checked={brush === i}
              aria-label={b.name}
              title={b.name}
              style={{ background: b.color }}
              onClick={() => setBrush(i)}
            />
          ))}
        </div>
        <button type="button" className="face-reset" onClick={reset} disabled={!dirty}>
          復原
        </button>
      </div>
    </div>
  );
}
