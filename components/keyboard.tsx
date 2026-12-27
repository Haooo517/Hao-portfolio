"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const BOARDS = [
  { name: "Wave75", parts: "PP 定位板、Y2X 軸", text: "平常用這把。聲音很悶，手感普通，正在考慮換軸。", base: "#5b6078", tone: 260, volume: 0.9 },
  { name: "Hi75C", parts: "高特水蜜桃 V3 軸、瑪利歐鍵帽", text: "有點廉價，但是安靜。需要小聲的時候才會拿出來。", base: "#c93a32", tone: 520, volume: 0.22 },
];

// 每一鍵：[字, 寬度, 鍵盤代碼]
type Key = [string, number, string];
const letters = (s: string): Key[] => [...s].map((c) => [c, 1, `Key${c}`]);
const ROWS: Key[][] = [
  [["Esc", 1, "Escape"], ...Array.from({ length: 12 }, (_, i): Key => [`F${i + 1}`, 1, `F${i + 1}`]), ["Prt", 1, "PrintScreen"], ["Del", 1, "Delete"], ["", 1, "knob"]],
  [["`", 1, "Backquote"], ...[..."1234567890"].map((c): Key => [c, 1, `Digit${c}`]), ["-", 1, "Minus"], ["=", 1, "Equal"], ["Back", 2, "Backspace"], ["Hm", 1, "Home"]],
  [["Tab", 1.5, "Tab"], ...letters("QWERTYUIOP"), ["[", 1, "BracketLeft"], ["]", 1, "BracketRight"], ["\\", 1.5, "Backslash"], ["Pu", 1, "PageUp"]],
  [["Caps", 1.75, "CapsLock"], ...letters("ASDFGHJKL"), [";", 1, "Semicolon"], ["'", 1, "Quote"], ["Enter", 2.25, "Enter"], ["Pd", 1, "PageDown"]],
  [["Shift", 2.25, "ShiftLeft"], ...letters("ZXCVBNM"), [",", 1, "Comma"], [".", 1, "Period"], ["/", 1, "Slash"], ["Shift", 1.75, "ShiftRight"], ["↑", 1, "ArrowUp"], ["End", 1, "End"]],
  [["Ctrl", 1.25, "ControlLeft"], ["Win", 1.25, "MetaLeft"], ["Alt", 1.25, "AltLeft"], ["", 6.25, "Space"], ["Alt", 1, "AltRight"], ["Fn", 1, "Fn"], ["Ctrl", 1, "ControlRight"], ["←", 1, "ArrowLeft"], ["↓", 1, "ArrowDown"], ["→", 1, "ArrowRight"]],
];
const ACCENT = new Set(["Escape", "Enter", "Space", "knob"]);

/** 我的兩把鍵盤。可以用滑鼠按，也可以直接打字；聲音是即時合成的，不是錄音。 */
export function Keyboard() {
  const [board, setBoard] = useState(0);
  const [down, setDown] = useState<Set<string>>(new Set());
  const root = useRef<HTMLDivElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const { name, parts, text, base, tone, volume } = BOARDS[board];

  const click = useCallback((code: string) => {
    const ctx = (audio.current ??= new AudioContext());
    ctx.resume().catch(() => {});
    const big = code === "Space" || code === "Enter";
    const len = 0.07;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate);
    const d = buffer.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.011));
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = tone * (big ? 1.6 : 2.6) * (0.92 + Math.random() * 0.16);
    filter.Q.value = 3;
    const gain = ctx.createGain();
    gain.gain.value = volume;
    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start();
  }, [tone, volume]);

  const press = useCallback((code: string, on: boolean) => setDown((s) => {
    const next = new Set(s);
    if (on) next.add(code); else next.delete(code);
    return next;
  }), []);

  // 真的鍵盤也會連動；要先點過畫面上的鍵盤才會出聲
  useEffect(() => {
    let visible = false;
    const watch = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.4 });
    watch.observe(root.current!);
    const onDown = (e: KeyboardEvent) => {
      if (!visible || e.repeat) return;
      press(e.code, true);
      if (audio.current) click(e.code);
    };
    const onUp = (e: KeyboardEvent) => press(e.code, false);
    const clear = () => setDown(new Set());
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", clear);
    return () => {
      watch.disconnect();
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", clear);
    };
  }, [click, press]);

  return (
    <div className="kb">
      <div className="kb-text">
        <h2>兩把鍵盤</h2>
        <div className="kb-pick">
          {BOARDS.map((b, i) => <button key={b.name} type="button" aria-pressed={i === board} onClick={() => setBoard(i)}>{b.name}</button>)}
        </div>
        <p><strong>{parts}</strong></p>
        <p>{text}</p>
        <p className="kb-hint">按按看，直接打字也可以。聲音是模擬的。</p>
      </div>
      <div className="kb-board" ref={root} style={{ background: base }} role="group" aria-label={`${name}，75% 配列的鍵盤`}>
        {ROWS.map((row, r) => (
          <div key={r}>
            {row.map(([label, width, code]) => (
              <button
                key={code} type="button" tabIndex={-1} aria-label={label || code}
                className={`${ACCENT.has(code) ? "accent" : ""} ${width > 1 && code !== "Space" ? "mod" : ""} ${code === "knob" ? "knob" : ""} ${down.has(code) ? "down" : ""}`}
                style={{ flexGrow: width, flexBasis: 0 }}
                onPointerDown={() => { press(code, true); click(code); }}
                onPointerUp={() => press(code, false)} onPointerLeave={() => press(code, false)} onPointerCancel={() => press(code, false)}
              >{label}</button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
