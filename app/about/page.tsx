import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { Keyboard } from "@/components/keyboard";
import { Radar } from "@/components/radar";
import { abilities, certificates, likes } from "@/lib/about";
import { site } from "@/lib/site";
import { timeline } from "@/lib/timeline";

export const metadata = { title: "關於我" };

export default function AboutPage() {
  // 把履歷放到 public/resume.pdf，下載連結就會自己出現
  const hasResume = existsSync(join(process.cwd(), "public", "resume.pdf"));
  return (
    <>
    <div className="page about-intro">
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
    </div>

    <section className="about-band abilities">
      <h2>能力圖</h2>
      <p>滿分 10 分。點一下名稱，看我做過什麼。</p>
      <div>{abilities.map((a) => <Radar key={a.title} {...a} />)}</div>
    </section>

    <section className="about-band likes">
      <h2>喜歡的東西</h2>
      <dl>
        {likes.map((g) => (
          <div key={g.title}>
            <dt>{g.title}</dt>
            <dd>
              {g.items.map((i) => (
                <span key={i.name} className="brick" style={{ background: g.color, color: g.light ? "var(--ink)" : "#fff" }}>
                  <b>{i.name}</b>{i.note && <small>{i.note}</small>}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>

    <section className="about-band keys"><Keyboard /></section>

    <section className="about-band food">
      <p>什麼蛋料理都吃，什麼海鮮都吃。</p>
      <h2>此生最恨鳳梨。</h2>
    </section>

    <div className="page">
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
      <h2>檢定與證照</h2>
      <dl className="skills">
        {certificates.map((c) => <div key={c.name}><dt>{c.name}</dt><dd>{c.result}</dd></div>)}
      </dl>
      <h2>常用的工具</h2>
      <dl className="skills">
        {site.skills.map((s) => (
          <div key={s.group}><dt>{s.group}</dt><dd>{s.items.join("、")}</dd></div>
        ))}
      </dl>
      {hasResume && <div className="links"><a href="/resume.pdf" download className="solid">下載履歷 PDF</a></div>}
    </div>
    </>
  );
}
