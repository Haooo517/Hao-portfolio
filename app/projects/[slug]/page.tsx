import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CardDraw } from "@/components/card-draw";
import { ClockRing } from "@/components/clock-ring";
import { GeorgeGame } from "@/components/george-game";
import { ProjectBody, ProjectHead } from "@/components/project-head";
import { projects } from "@/lib/projects";

type Params = Promise<{ slug: string }>;

// 這兩個有自己的頁面
const OWN_PAGE = ["catan-online", "check-in"];

export function generateStaticParams() {
  return projects.filter((p) => !OWN_PAGE.includes(p.slug)).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.summary,
    openGraph: { title: project.name, description: project.summary },
  };
}

function embedUrl(input: string): string | null {
  const url = new URL(input);
  const list = url.searchParams.get("list");
  const id = url.hostname.includes("youtu.be") ? url.pathname.slice(1) : url.searchParams.get("v");
  if (id) return `https://www.youtube.com/embed/${id}${list ? `?list=${list}` : ""}`;
  return list ? `https://www.youtube.com/embed/videoseries?list=${list}` : null;
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <article>
      <ProjectHead project={project} hideDemo={slug === "george"} />
      <div className="page">

      {slug === "c-lock-in" && <div className="stage"><ClockRing /></div>}
      {slug === "george" && <div className="stage"><GeorgeGame /></div>}
      {slug === "seekers-map" && <div className="stage"><CardDraw /></div>}

      {project.cover && slug !== "george" && (
        <div className="stage"><Image
          src={project.cover} alt={`${project.name}的畫面`} priority className="shot"
          width={1200} height={Math.round(1200 / ratio(project.coverAspect))}
          unoptimized={project.cover.endsWith(".gif")} sizes="(min-width: 1100px) 1040px, 100vw"
        /></div>
      )}

      {project.film && (
        <div className="stage"><video
          className="shot" controls playsInline preload="none" width={1920} height={1080}
          poster={project.film.replace(".mp4", ".jpg")} aria-label={`${project.name}的介紹影片，20 秒`}
        >
          <source src={project.film} type="video/mp4" />
        </video></div>
      )}

      {project.gallery && (
        <div className="stage gallery" data-wide={project.gallery[0].width > project.gallery[0].height || undefined}>
          {project.gallery.map((g) => (
            <Image key={g.src} src={g.src} alt={g.alt} width={g.width} height={g.height} sizes="(min-width: 900px) 25vw, 50vw" />
          ))}
        </div>
      )}

      <ProjectBody project={project} />

      {project.items && (
        <section className="cards">
          <h2>{project.items.length} 張地圖</h2>
          <ul>
            {project.items.map((m) => (
              <li key={m.url}>
                <a href={m.url} target="_blank" rel="noopener noreferrer">
                  {m.cover && <Image src={m.cover} alt="" width={480} height={270} />}
                  <strong>{m.title.replace(/[【】]/g, "")}</strong>
                </a>
                <p>{m.year}，{m.note}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.videos && (
        <section className="videos">
          <h2>實況主玩給你看</h2>
          <div>
            {project.videos.map((v) => {
              const src = embedUrl(v.url);
              const title = v.title.replace(/[【】]/g, "");
              return (
                <article key={v.url}>
                  {src && <iframe src={src} title={title} loading="lazy" allowFullScreen allow="encrypted-media; picture-in-picture" />}
                  <h3><a href={v.url} target="_blank" rel="noopener noreferrer">{title}</a></h3>
                  <p>{v.description}</p>
                </article>
              );
            })}
          </div>
        </section>
      )}
      </div>
    </article>
  );
}

function ratio(aspect = "1200/630") {
  const [w, h] = aspect.split("/").map(Number);
  return w / h;
}
