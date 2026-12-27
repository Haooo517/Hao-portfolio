import { Send } from "lucide-react";
import Link from "next/link";
import { FileBrowserStandalone } from "@/components/file-browser";

export const metadata = { title: "檔案" };

export default function FilesPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-16">
      <h1 className="mt-6">
        檔案
      </h1>
      <p
        className=" mt-3 text-lg text-soft"
      >
        公開下載區。我放上來給大家拿的東西都在這裡，順手點一下就能下載。
      </p>

      <div
        className=" mt-10"
      >
        <FileBrowserStandalone area="public" />
      </div>

      <div
        className=" mt-10 flex flex-col items-center gap-3 rounded-none border border-line bg-white px-6 py-8 text-center sm:flex-row sm:justify-between sm:text-left"
      >
        <div>
          <p className="text-lg font-bold text-ink">
            想傳檔案給我？
          </p>
          <p className="mt-1 text-sm text-soft">
            有暗號就能丟檔案進我的收件夾。
          </p>
        </div>
        <Link
          href="/files/send"
          className="inline-flex items-center gap-1.5 rounded-none bg-brand px-4 py-2 text-sm font-medium text-ink transition hover:bg-brand"
        >
          <Send className="h-4 w-4" /> 傳給我
        </Link>
      </div>
    </div>
  );
}
