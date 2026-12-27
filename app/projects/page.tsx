import { ProjectIndex } from "@/components/project-index";
import { kinds, projects } from "@/lib/projects";

export const metadata = { title: "作品" };

export default function ProjectsPage() {
  return (
    <div className="page">
      <h1>作品</h1>
      <p className="lead">做過的、還在做的，都在這裡。能玩的可以直接玩，不能公開的會寫清楚在做什麼。</p>
      <ProjectIndex
        kinds={kinds}
        rows={projects.map(({ slug, name, summary, year, kind, cover, thumb, gallery }) => ({
          slug, name, summary, year, kind, cover: thumb ?? cover ?? gallery?.[0]?.src,
        }))}
      />
    </div>
  );
}
