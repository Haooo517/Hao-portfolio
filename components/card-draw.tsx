"use client";

import { useState } from "react";
import { CARDS, CHALLENGE_TEXT, KINDS, TIERS } from "@/lib/seekers";

// 和模組裡一樣：先看種類的比例，再看稀有度的權重
const totals = KINDS.map((_, k) => CARDS.filter((c) => c[1] === k).reduce((n, c) => n + TIERS[c[2]].weight, 0));
const odds = CARDS.map((c) => (KINDS[c[1]].weight / 100) * (TIERS[c[2]].weight / totals[c[1]]));

function draw() {
  const hand: number[] = [];
  while (hand.length < 3) {
    let r = Math.random();
    const i = odds.findIndex((o) => (r -= o) < 0);
    if (i >= 0 && !hand.includes(i)) hand.push(i);
  }
  return hand;
}

export function CardDraw() {
  const [round, setRound] = useState(0);
  const [hand, setHand] = useState([1, 23 + 14, 13]);
  return (
    <div className="deal">
      <ul key={round} aria-live="polite">
        {hand.map((i, n) => {
          const [name, kind, tier, text] = CARDS[i];
          return (
            <li key={i} style={{ "--tier": TIERS[tier].color, "--n": n, "--on": tier === 5 ? "#fff" : "var(--ink)" } as React.CSSProperties}>
              <span>{KINDS[kind].name}</span>
              <strong>{name}</strong>
              <p>{text ?? CHALLENGE_TEXT}</p>
              <em>{TIERS[tier].name}　{(odds[i] * 100).toFixed(1)}%</em>
            </li>
          );
        })}
      </ul>
      <button type="button" onClick={() => { setHand(draw()); setRound(round + 1); }}>再抽三張</button>
      <p>機率和模組裡一樣，越稀有越難抽到。</p>
    </div>
  );
}
