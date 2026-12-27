import Link from "next/link";
import { ProjectIndex } from "@/components/project-index";
import { kinds, projects } from "@/lib/projects";

export const metadata = { title: "作品" };

export default function ProjectsPage() {
  return (
    <div className="page">
      <h1>作品</h1>
      <p className="lead">點得開、玩得到，或至少看得到長相的都在這裡。研究、專題和教學寫在<Link href="/about" className="inline">經歷</Link>。</p>
      <ProjectIndex
        kinds={kinds}
        rows={projects.map(({ slug, name, summary, year, kind, cover, thumb, gallery }) => ({
          slug, name, summary, year, kind, cover: thumb ?? cover ?? gallery?.[0]?.src,
        }))}
      />
    </div>
  );
}
