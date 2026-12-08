import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects | Assadavoot Anukool",
  description: "Selected CRM, loyalty and back-office projects, with front-end contributions, platform technologies and a REST API / SQL case study."
};

export default function ProjectsPage() {
  return (
    <PageShell
      kicker="// Projects"
      title="Selected Projects"
      description="CRM, loyalty and business operations applications, with my contributions, technologies and case studies across front-end and Full Stack development."
    >
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </PageShell>
  );
}
