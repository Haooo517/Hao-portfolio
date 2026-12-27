"use client";

import { ArrowLeft, KeyRound, Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { UploadZone } from "@/components/upload-zone";

const STORAGE_KEY = "hao_friend_code";

export default function SendPage() {
  const [code, setCode] = useState("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  // Restore previously verified code so returning friends skip the prompt.
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setCode(stored);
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
        body: JSON.stringify({ friendCode: value }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setVerified(false);
        setError(json.error ?? "暗號不對");
        localStorage.removeItem(STORAGE_KEY);
        return;
      }
      setVerified(true);
      localStorage.setItem(STORAGE_KEY, value);
    } catch (err) {
      setError(err instanceof Error ? err.message : "驗證失敗");
    } finally {
      setBusy(false);
    }
  }

  function reset() {
    setVerified(false);
    setCode("");
    localStorage.removeItem(STORAGE_KEY);
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <Link
        href="/files"
        className="inline-flex items-center gap-1.5 text-sm text-soft transition hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" /> 回到檔案
      </Link>

      <h1 className="mt-6">
        傳檔案給我
      </h1>
      <p className="mt-3 text-lg text-soft">
        傳檔案給我。檔案會直接進我的私密收件夾，只有我看得到。
      </p>

      {!verified ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (code.trim()) verify(code.trim());
          }}
          className="mt-10 rounded-none border border-line bg-white p-6"
        >
          <label className="flex items-center gap-2 text-sm font-medium text-ink">
            <KeyRound className="h-4 w-4" /> 暗號
          </label>
          <input
            type="password"
            autoFocus
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="跟 Hao 拿到的那串字"
            className="mt-2 w-full rounded-none border border-line bg-white px-3 py-2 text-ink outline-none transition focus:border-ink focus:ring-2 focus:ring-brand"
          />
          {error && (
            <p className="mt-2 text-sm text-red-700">{error}</p>
          )}
          <button
            type="submit"
            disabled={busy || !code.trim()}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-none bg-brand px-4 py-2 text-sm font-medium text-ink transition hover:bg-brand disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> 驗證中
              </>
            ) : (
              "進入上傳"
            )}
          </button>
          <p className="mt-3 text-xs text-ink0">
            沒有暗號？私訊我或寄信到{" "}
            <a
              href="mailto:howard940517@gmail.com"
              className="text-ink underline-offset-4 hover:underline"
            >
              howard940517@gmail.com
            </a>
            。
          </p>
        </form>
      ) : (
        <div className="mt-10 space-y-4">
          <UploadZone
            target="inbox"
            credentials={{ friendCode: code }}
            onUploaded={() => {}}
          />
          <button
            type="button"
            onClick={reset}
            className="text-xs text-ink0 underline-offset-4 hover:text-ink hover:underline"
          >
            登出 / 換暗號
          </button>
        </div>
      )}
    </div>
  );
}
