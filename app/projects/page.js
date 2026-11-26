import PageHeader from "@/components/PageHeader";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/data/portfolio";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="container section">
      <PageHeader title="Projects" subtitle="Things I've built, with code and live demos." />
      <div className="grid grid-2 fade-in">
        {projects.map((p) => (
          <ProjectCard key={p.title} project={p} />
        ))}
      </div>
    </div>
  );
}
