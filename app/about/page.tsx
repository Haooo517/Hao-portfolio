import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { site } from "@/lib/site";
import { timeline } from "@/lib/timeline";

export const metadata = { title: "關於我" };

export default function AboutPage() {
  // 把履歷放到 public/resume.pdf，下載連結就會自己出現
  const hasResume = existsSync(join(process.cwd(), "public", "resume.pdf"));
  return (
    <div className="page">
      <div className="about-top">
        <Image src="/avatar.svg" alt="張訓豪的 Minecraft 角色" width={240} height={240} unoptimized />
        <div>
          <h1>關於我</h1>
          <p className="lead">我是張訓豪，朋友叫我 Hao，學生叫我訓豪老師。</p>
        </div>
      </div>
      <div className="prose">
        <p>
          我做東西的起點不是程式，是 Minecraft。2019 年開始在巴哈姆特發表整人地圖，最開心的時刻是看實況主掉進我挖的洞裡。後來念了資工，才發現那些指令方塊拼出來的東西，其實就是程式。
        </p>
        <p>
          現在我做研究、寫 app、教小朋友寫程式，也幫學校的新生營翻譯。看起來很雜，但大多是同一件事：想到一個東西，做出來，拿給別人用用看。
        </p>
      </div>
      <h2>一路上</h2>
      <ol className="time">
        {timeline.map((t) => (
          <li key={t.title}>
            <span>{t.period}</span>
            <div><strong>{t.title}</strong><p>{t.description}</p></div>
          </li>
        ))}
      </ol>
      <h2>會用的東西</h2>
      <dl className="skills">
        {site.skills.map((s) => (
          <div key={s.group}><dt>{s.group}</dt><dd>{s.items.join("、")}</dd></div>
        ))}
      </dl>
      {hasResume && <div className="links"><a href="/resume.pdf" download className="solid">下載履歷 PDF</a></div>}
    </div>
  );
}
