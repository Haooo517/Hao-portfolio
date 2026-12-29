import Link from "next/link";
import { FileBrowserStandalone } from "@/components/file-browser";
import { PageHead } from "@/components/page-head";

export const metadata = { title: "檔案" };

export default function FilesPage() {
  return (
    <>
      <PageHead title="檔案" lead="公開下載區。我放上來給大家拿的東西都在這裡，順手點一下就能下載。" />
      <div className="page">
        <FileBrowserStandalone area="public" />
        <h2>想傳檔案給我？</h2>
        <p className="lead">有暗號就能丟檔案進我的收件夾。</p>
        <div className="links"><Link href="/files/send" className="solid">傳給我</Link></div>
      </div>
    </>
  );
}
