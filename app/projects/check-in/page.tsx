import { CheckInDemo } from "@/components/check-in-demo";
import { ProjectBody, ProjectHead } from "@/components/project-head";
import { projects } from "@/lib/projects";

const project = projects.find((p) => p.slug === "check-in")!;
export const metadata = { title: project.name, description: project.summary };

export default function CheckInPage() {
  return (
    <article className="page">
      <ProjectHead project={project} hideDemo />
      <div className="stage stage-ci"><CheckInDemo /></div>
      <ProjectBody project={project} />
    </article>
  );
}
