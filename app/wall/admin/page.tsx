"use client";

import { useState } from "react";
import { PageHead } from "@/components/page-head";
import { texture, type Note } from "@/lib/wall-blocks";

type Data = { pending: Note[]; approved: Note[] };

/** 審核留言，密碼和檔案管理同一組。 */
export default function WallAdmin() {
  const [password, setPassword] = useState("");
  const [data, setData] = useState<Data | null>(null);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const call = async (path: string, body?: object) => {
    setBusy(true);
    setMessage("");
    try {
      const res = await fetch(path, {
        method: body ? "POST" : "GET",
        headers: { "x-admin-password": password, "content-type": "application/json" },
        body: body && JSON.stringify(body),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      return json;
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "沒有成功，再試一次");
      return null;
    } finally {
      setBusy(false);
    }
  };
  const load = async () => {
    const next = await call("/api/wall/pending");
    if (next) setData(next);
  };
  const act = async (id: string, action: string) => {
    if (await call("/api/wall/moderate", { id, action })) await load();
  };

  const row = (n: Note, actions: [string, string][]) => (
    <li key={n.id}>
      <div className="wall-brick" style={texture(n.block)}><p>{n.text}</p><span>{n.name}</span></div>
      {actions.map(([label, action]) => (
        <button key={action} type="button" disabled={busy} onClick={() => act(n.id, action)}>{label}</button>
      ))}
    </li>
  );

  return (
    <>
    <PageHead title="審核留言" />
    <div className="page wall-admin">
      {!data ? (
        <form onSubmit={(e) => { e.preventDefault(); load(); }}>
          <label>管理員密碼（和檔案管理同一組）
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
          </label>
          <button type="submit" disabled={busy || !password}>進入</button>
        </form>
      ) : (
        <>
          <h2>等審核（{data.pending.length}）</h2>
          <ul>{data.pending.map((n) => row(n, [["放上牆", "approve"], ["刪掉", "reject"]]))}</ul>
          <h2>牆上的（{data.approved.length}）</h2>
          <ul>{data.approved.map((n) => row(n, [["拿下來", "remove"]]))}</ul>
        </>
      )}
      <p role="alert">{message}</p>
    </div>
    </>
  );
}
