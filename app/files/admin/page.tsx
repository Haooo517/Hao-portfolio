"use client";

import { KeyRound, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { FileBrowser } from "@/components/file-browser";
import { PageHead } from "@/components/page-head";
import { UploadZone, buildAuthHeaders } from "@/components/upload-zone";

const STORAGE_KEY = "hao_admin_password";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [tab, setTab] = useState<"public" | "inbox">("inbox");
  const [path, setPath] = useState("");
  const [refresh, setRefresh] = useState(0);

  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      setPassword(stored);
      verify(stored);
    }
  }, []);

  async function verify(value: string) {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/files/verify", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ adminPassword: value }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok || json.role !== "admin") {
        setVerified(false);
        setError(json.error ?? "密碼不對");
        sessionStorage.removeItem(STORAGE_KEY);
        return;
      }
      setVerified(true);
      sessionStorage.setItem(STORAGE_KEY, value);
    } catch (err) {
      setError(err instanceof Error ? err.message : "驗證失敗");
    } finally {
      setBusy(false);
    }
  }

  function logout() {
    setVerified(false);
    setPassword("");
    sessionStorage.removeItem(STORAGE_KEY);
  }

  if (!verified) {
    return (
      <>
      <PageHead title="檔案管理" lead="這頁只有我自己會用。" back={{ href: "/files", label: "回到檔案" }} />
      <div className="page">

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (password.trim()) verify(password.trim());
          }}
          className="max-w-3xl rounded-none border border-line bg-white p-6"
        >
          <label className="flex items-center gap-2 text-sm font-medium text-ink">
            <KeyRound className="h-4 w-4" /> 管理員密碼
          </label>
          <input
            type="password"
            autoFocus
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-none border border-line bg-white px-3 py-2 text-ink outline-none transition focus:border-ink focus:ring-2 focus:ring-brand"
          />
          {error && <p className="mt-2 text-sm text-red-700">{error}</p>}
          <button
            type="submit"
            disabled={busy || !password.trim()}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-none bg-brand px-4 py-2 text-sm font-medium text-ink transition hover:bg-brand disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> 驗證中
              </>
            ) : (
              "進入管理"
            )}
          </button>
        </form>
      </div>
      </>
    );
  }

  const authHeaders = buildAuthHeaders({ adminPassword: password });

  return (
    <>
      <PageHead title="檔案管理" lead="Inbox 是朋友傳給你的，Public 是公開下載。" back={{ href: "/files", label: "回到檔案" }}>
        <div className="links"><button type="button" onClick={logout}>登出</button></div>
      </PageHead>
      <div className="page">

      <div className="inline-flex gap-1 rounded-none border border-line bg-white p-1">
        {(["inbox", "public"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => {
              setTab(t);
              setPath("");
            }}
            className={`rounded-none px-3 py-1.5 text-sm font-medium transition ${
              tab === t
                ? "bg-fog text-ink"
                : "text-soft hover:text-ink"
            }`}
          >
            {t === "inbox" ? "收件夾" : "公開"}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <FileBrowser
          area={tab}
          path={path}
          onNavigate={setPath}
          authHeaders={authHeaders}
          adminControls
          refreshKey={refresh}
          onDeleted={() => setRefresh((n) => n + 1)}
          onPromoted={() => setRefresh((n) => n + 1)}
        />
      </div>

      <h2>
        上傳到{tab === "public" ? "公開" : "收件夾"}
      </h2>
      <p className="mt-2 text-sm text-ink0">
        {tab === "public"
          ? `會上傳到 public/${path ? path + "/" : ""}<檔名>。`
          : "會上傳到 inbox/<時間戳>__<檔名>。"}
      </p>
      <div className="mt-4">
        <UploadZone
          key={tab + path}
          target={tab}
          publicFolder={tab === "public" ? path : ""}
          credentials={{ adminPassword: password }}
          onUploaded={() => setRefresh((n) => n + 1)}
        />
      </div>
      </div>
    </>
  );
}
