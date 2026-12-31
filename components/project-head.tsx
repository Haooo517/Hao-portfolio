import { PageHead } from "@/components/page-head";
import type { Project } from "@/lib/projects";

export function ProjectHead({ project, hideDemo }: { project: Project; hideDemo?: boolean }) {
  return (
    <PageHead title={project.name} lead={project.summary} back={{ href: "/projects", label: "所有作品" }}>
      {((project.demo && !hideDemo) || project.github || project.download) && <div className="links">
        {project.demo && !hideDemo && (
          <a href={project.demo} target="_blank" rel="noopener noreferrer" className="solid">打開來用</a>
        )}
        {project.download && <a href={project.download.href} className="solid">{project.download.label}</a>}
        {project.github && (
          <a href={project.github} target="_blank" rel="noopener noreferrer">看原始碼</a>
        )}
      </div>}
    </PageHead>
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
