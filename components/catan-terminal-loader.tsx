"use client";

import dynamic from "next/dynamic";

export const CatanTerminalLoader = dynamic(
  () => import("./catan-terminal").then((m) => m.CatanTerminal),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-none bg-[#0a0a0a] p-4 text-white">
        <div className="pb-3 text-sm">載入終端機元件中…</div>
        <div className="h-[640px] w-full rounded-none" />
      </div>
    ),
  }
);
