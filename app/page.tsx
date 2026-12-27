import Image from "next/image";
import Link from "next/link";
import { ClockRing } from "@/components/clock-ring";
import { SkinFigure } from "@/components/skin-figure";
import { ThemePhones } from "@/components/theme-phones";
import { projects } from "@/lib/projects";

const get = (slug: string) => projects.find((p) => p.slug === slug)!;
const MORE = ["gsat-paper", "graduation-card", "hao-portfolio"];
const GAMES = ["one-night-werewolf", "snake-game-3d", "pong-game", "catan-online"];

function Intro({ slug, children }: { slug: string; children?: React.ReactNode }) {
  const p = get(slug);
  return (
    <div className="band-text">
      <h2>{p.name}</h2>
      <p>{p.summary}</p>
      <div className="links">
        {children}
        {slug !== "check-in" && <Link href={`/projects/${slug}`}>怎麼做的</Link>}
      </div>
    </div>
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

      <section className="band band-clock">
        <ClockRing />
        <Intro slug="c-lock-in" />
      </section>

      <section className="band band-map">
        <Image src="/work/haomap.webp" alt="Haomap 的畫面：大安森林公園一帶的地圖" fill sizes="100vw" />
        <Intro slug="haomap">
          <a href={get("haomap").demo} target="_blank" rel="noopener noreferrer" className="solid">打開地圖</a>
        </Intro>
      </section>

      <section className="band band-allcu">
        <Intro slug="allcu" />
        <ThemePhones />
      </section>

      <section className="band band-mc">
        <Intro slug="mc-server-tool" />
        <Image
          src="/work/mc-server-tool.webp" alt="MC 開服工具的主控台畫面，左邊是伺服器清單，右邊是執行中的紀錄"
          width={1800} height={1140} sizes="(min-width: 900px) 68vw, 100vw"
        />
      </section>

      <section className="band band-ci">
        <div className="ci-shots">
          <Image src="/work/check-in-admin.webp" alt="簽到系統的後台，列出各學系的到場人數" width={1440} height={900} sizes="(min-width: 860px) 52vw, 90vw" />
          <Image src="/work/check-in-front.webp" alt="新生用手機簽到的畫面" width={390} height={760} sizes="16vw" />
        </div>
        <Intro slug="check-in"><Link href="/projects/check-in" className="solid">自己簽到看看</Link></Intro>
      </section>

      <section className="games">
        <h2>這些現在就能玩</h2>
        <div className="games-grid">
          {GAMES.map((slug) => {
            const p = get(slug);
            const inside = p.demo?.startsWith("/");
            return (
              <article key={slug}>
                <a href={p.demo} {...(inside ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                  <span className="shot">
                    <Image src={p.cover!} alt="" fill sizes="(min-width: 900px) 50vw, 100vw" />
                  </span>
                  <h3>{p.name}</h3>
                </a>
                <p>{p.summary}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="maps">
        <div className="maps-text">
          <h2>還不會寫程式的時候</h2>
          <p>
            2019 到 2022 年，我用指令方塊做了 {maps.length} 張整人、解謎和密室地圖。《整人手法記事簿》後來被收錄進阿神的書裡。
          </p>
          <div className="links"><Link href="/projects/minecraft-maps">看實況主受苦</Link></div>
        </div>
        <ul>
          {maps.map((m) => (
            <li key={m.url}>
              <a href={m.url} target="_blank" rel="noopener noreferrer">
                <Image src={m.cover!} alt="" width={480} height={270} />
                <span>{m.title.replace(/[【】]/g, "")}</span>
                <span>{m.year}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="rest">
        <h2>還有這些網頁</h2>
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
        <p className="rest-more">
          研究、課堂專題、翻譯和教學沒有東西可以點，寫在<Link href="/about">經歷</Link>裡。
        </p>
      </section>
    </>
  );
}
