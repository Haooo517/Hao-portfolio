import Image from "next/image";
import Link from "next/link";
import { ClockRing } from "@/components/clock-ring";
import { GeorgeGame } from "@/components/george-game";
import { SkinFigure } from "@/components/skin-figure";
import { ThemePhones } from "@/components/theme-phones";
import { projects } from "@/lib/projects";

const get = (slug: string) => projects.find((p) => p.slug === slug)!;
const MORE = ["check-in", "gsat-paper", "graduation-card", "hao-portfolio"];
const GAMES = ["one-night-werewolf", "snake-game-3d", "pong-game", "catan-online"];

/** 主打作品都用同一個版面：左邊文字，右邊一塊天空，東西放在裡面。 */
function Feature({ slug, stage, children }: { slug: string; stage: React.ReactNode; children?: React.ReactNode }) {
  const p = get(slug);
  return (
    <article className="feature">
      <div>
        <h3>{p.name}</h3>
        <p>{p.summary}</p>
        <div className="links">
          {children}
          <Link href={`/projects/${slug}`}>怎麼做的</Link>
        </div>
      </div>
      <div className="stage">{stage}</div>
    </article>
  );
}

export default function HomePage() {
  const maps = get("minecraft-maps").items ?? [];
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>張訓豪</h1>
          <p>
            我從 Minecraft 的指令方塊開始做東西給人玩，後來學會寫程式，就一直做到現在。這裡有遊戲、app、地圖，還有一些說不上來是什麼的東西。
          </p>
          <div className="links">
            <Link href="/projects" className="solid">看全部 {projects.length} 件作品</Link>
            <Link href="/about">我是誰</Link>
          </div>
        </div>
        <SkinFigure />
      </section>

      <section className="section features">
        <h2>先看這幾個</h2>
        <Feature slug="c-lock-in" stage={<ClockRing />} />
        <Feature slug="george" stage={<GeorgeGame />} />
        <Feature slug="haomap" stage={
          <Image className="shot" src="/work/haomap.webp" alt="Haomap 的畫面：大安森林公園一帶的地圖" width={1600} height={1000} sizes="(min-width: 860px) 60vw, 90vw" />
        }>
          <a href={get("haomap").demo} target="_blank" rel="noopener noreferrer" className="solid">打開地圖</a>
        </Feature>
        <Feature slug="allcu" stage={<ThemePhones />} />
        <Feature slug="mc-server-tool" stage={
          <Image className="shot" src="/work/mc-server-tool.webp" alt="麥服的主控台畫面，左邊是伺服器清單，右邊是執行中的紀錄" width={1860} height={1185} sizes="(min-width: 860px) 60vw, 90vw" />
        }>
          <a href={get("mc-server-tool").download!.href} className="solid">下載 Windows 版</a>
        </Feature>
        <Feature slug="seekers-map" stage={
          <Image className="shot" src="/work/seekers-questions.webp" alt="躲貓貓的地圖和問題選單，暗掉的部分是已經排除的區域" width={1280} height={720} sizes="(min-width: 860px) 60vw, 90vw" />
        }>
          <Link href="/projects/seekers-map" className="solid">抽幾張牌看看</Link>
        </Feature>
      </section>

      <section className="section cards">
        <h2>這些現在就能玩</h2>
        <ul>
          {GAMES.map(get).map((p) => (
            <li key={p.slug}>
              <a href={p.demo} {...(p.demo?.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                <Image src={p.cover!} alt="" width={640} height={400} />
                <strong>{p.name}</strong>
              </a>
              <p>{p.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section cards">
        <h2>還不會寫程式的時候</h2>
        <p className="lead">
          2019 到 2022 年，我用指令方塊做了 {maps.length} 張整人、解謎和密室地圖。《整人手法記事簿》後來被收錄進阿神的書裡。
        </p>
        <div className="links"><Link href="/projects/minecraft-maps">看實況主受苦</Link></div>
        <ul className="cards-tight">
          {maps.map((m) => (
            <li key={m.url}>
              <a href={m.url} target="_blank" rel="noopener noreferrer">
                <Image src={m.cover!} alt="" width={640} height={400} />
                <strong>{m.title.replace(/[【】]/g, "")}</strong>
              </a>
              <p>{m.year}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section cards">
        <h2>還有這些網頁</h2>
        <p className="lead">研究、課堂專題、翻譯和教學沒有東西可以點，寫在<Link href="/about" className="inline">經歷</Link>裡。</p>
        <ul>
          {MORE.map(get).map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`}>
                <Image src={(p.thumb ?? p.cover)!} alt="" width={640} height={400} />
                <strong>{p.name}</strong>
              </Link>
              <p>{p.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
