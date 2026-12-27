import Link from "next/link";
import type { Project } from "@/lib/projects";

export function ProjectHead({ project, hideDemo }: { project: Project; hideDemo?: boolean }) {
  return (
    <>
      <Link href="/projects" className="back">所有作品</Link>
      <h1>{project.name}</h1>
      <p className="lead">{project.summary}</p>
      <div className="links">
        {project.demo && !hideDemo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="solid">打開來用</a>
        )}
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer">看原始碼</a>
        )}
      </div>
    </>
  );
}

export function ProjectBody({ project }: { project: Project }) {
  return (
    <div className="body">
      <div className="prose">
        {project.description?.map((t) => <p key={t}>{t}</p>)}
        {project.note && <p className="note">{project.note}</p>}
      </div>
      <dl className="facts">
        <div><dt>年份</dt><dd>{project.year}</dd></div>
        <div><dt>用到的東西</dt><dd>{project.tech.join("、")}</dd></div>
      </dl>
    </div>
  );
}
