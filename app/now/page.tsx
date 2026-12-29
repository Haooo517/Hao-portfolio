import Link from "next/link";
import { PageHead } from "@/components/page-head";

export const metadata = { title: "近況" };

// 每次有新進度就改這裡
const updated = "2026 年 12 月 27 日";
const now: { title: string; text: string; href?: string }[] = [
  { title: "在做", text: "C-Lock In 做到 0.5.0，下一步是準備上架。Variety 是新的 Minecraft 地圖，還在蓋。", href: "/projects/c-lock-in" },
  { title: "在研究", text: "音訊語言模型回答音樂問題時，到底有沒有在聽。", href: "/about" },
  { title: "在念", text: "高等演算法和排隊理論，期末考季。" },
  { title: "在教", text: "每週的線上程式課。", href: "/about" },
];

export default function NowPage() {
  return (
    <>
      <PageHead title="近況" lead={`我現在在忙的事，${updated}更新。`} />
      <div className="page">
      <dl className="now">
        {now.map((n) => (
          <div key={n.title}><dt>{n.title}</dt><dd>{n.text} {n.href && <Link href={n.href}>{n.href === "/about" ? "看經歷" : "看作品"}</Link>}</dd></div>
        ))}
      </dl>
      </div>
    </>
  );
}
