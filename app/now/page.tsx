import Link from "next/link";
import { PageHead } from "@/components/page-head";

export const metadata = { title: "近況" };

// 每次有新進度就改這裡
const updated = "2026 年 12 月 31 日";
const now: { title: string; text: string; href?: string }[] = [
  { title: "在做", text: "George 整個重做，正在調手感和難度。C-Lock In 做到 0.6.0，先在自己手機上用。", href: "/projects/george" },
  { title: "剛開始", text: "歌詞本，給自己記歌詞用的 iPhone app。每一句旁邊都能錄一段旋律，接下來要做不用連網的韻腳引擎。" },
  { title: "在蓋", text: "Variety，新的 Minecraft 地圖。躲貓貓模組也做到可以找朋友來玩了。", href: "/projects/seekers-map" },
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
