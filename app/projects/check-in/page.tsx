import { CheckInApp } from "@/components/check-in-app";
import { ProjectBody, ProjectHead } from "@/components/project-head";
import { projects } from "@/lib/projects";

const project = projects.find((p) => p.slug === "check-in")!;
export const metadata = { title: project.name, description: project.summary };

export default function CheckInPage() {
  return (
    <article className="page page-wide">
      <ProjectHead project={project} hideDemo />
      <div className="stage stage-ci"><CheckInApp /></div>
      <ProjectBody project={project} />
    </article>
  );
}
