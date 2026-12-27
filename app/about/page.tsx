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
        <Image src="/avatar.webp" alt="張訓豪的 Minecraft 角色" width={600} height={600} priority sizes="240px" />
        <div>
          <h1>關於我</h1>
          <p className="lead">念資工，做遊戲、app、地圖和研究，也教小朋友寫程式。</p>
        </div>
      </div>
      <div className="prose">
        <p>
          我做東西的起點不是程式，是 Minecraft。2019 年開始在巴哈姆特發表整人地圖，最開心的時刻是看實況主掉進我挖的洞裡。後來念了資工，才發現那些指令方塊拼出來的東西，其實就是程式。
        </p>
        <p>
          現在我一邊念研究所，一邊寫 app、帶程式課，也幫學校的新生營翻譯。做的事很雜，不過大多都是想到一個東西，就把它做出來給別人用用看。
        </p>
      </div>
      <h2>經歷</h2>
      <ol className="time">
        {timeline.map((t) => (
          <li key={t.title}>
            <span>{t.period}</span>
            <div>
              <strong>{t.title}</strong>
              {t.description && <p>{t.description}</p>}
              {t.items && (
                <ul>
                  {t.items.map((i) => (
                    <li key={i.name}>
                      {i.url ? <a href={i.url} target="_blank" rel="noopener noreferrer">{i.name}</a> : <b>{i.name}</b>}
                      <span>{i.text}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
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
