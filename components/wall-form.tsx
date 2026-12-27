"use client";

import { useState } from "react";
import { BLOCKS, texture } from "@/lib/wall-blocks";

export function WallForm() {
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [website, setWebsite] = useState("");
  const [block, setBlock] = useState("orange");
  const [state, setState] = useState<"write" | "sending" | "done">("write");
  const [error, setError] = useState("");

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("sending");
    setError("");
    try {
      const res = await fetch("/api/wall", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text, name, block, website }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "沒有送出，再試一次");
      setState("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "沒有送出，再試一次");
      setState("write");
    }
  };

  if (state === "done")
    return (
      <div className="wall-done" role="status">
        <div className="wall-brick" style={texture(block)}><p>{text}</p><span>{name || "路過的人"}</span></div>
        <p><strong>收到了。</strong>我看過之後就會放到牆上。</p>
        <button type="button" onClick={() => { setText(""); setState("write"); }}>再寫一塊</button>
      </div>
    );

  return (
    <form className="wall-form" onSubmit={send}>
      <label className="wall-brick" style={texture(block)}>
        <textarea
          value={text} onChange={(e) => setText(e.target.value.replace(/\n/g, " "))}
          maxLength={60} rows={2} required placeholder="想說什麼寫在這塊上面" aria-label="留言"
        />
        <span>{[...text].length} / 60</span>
      </label>
      <div className="wall-pick" role="radiogroup" aria-label="選一種方塊">
        {BLOCKS.map((b) => (
          <button
            key={b.id} type="button" role="radio" aria-checked={b.id === block} aria-label={b.name} title={b.name}
            style={texture(b.id)} onClick={() => setBlock(b.id)}
          />
        ))}
      </div>
      <div className="wall-send">
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={16} placeholder="名字，不寫也可以" aria-label="名字" autoComplete="nickname" />
        <button type="submit" disabled={state === "sending" || !text.trim()}>{state === "sending" ? "送出中" : "放上去"}</button>
      </div>
      <input className="wall-trap" value={website} onChange={(e) => setWebsite(e.target.value)} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p role="alert">{error}</p>
    </form>
  );
}
