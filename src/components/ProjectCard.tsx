import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/portfolio";

type ProjectCardProps = {
  project: Project;
  headingLevel?: "h2" | "h3";
};

export function ProjectCard({ project, headingLevel: Heading = "h2" }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-heading">
        <p>{project.type}</p>
        <Heading>{project.title}</Heading>
      </div>
      <p className="project-description">{project.description}</p>
      <div className="project-contribution">
        <p className="project-label">My contribution</p>
        <strong>{project.role}</strong>
        <ul>
          {project.contribution.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
      <div className="project-stack">
        <p className="project-label">My stack</p>
        <ul className="tag-list">
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
      {project.platformStack ? (
        <div className="project-platform-stack">
          <p className="project-label">Platform stack</p>
          <p>{project.platformStack.join(" · ")}</p>
        </div>
      ) : null}
      {project.caseStudyHref || project.url ? (
        <div className="project-actions">
          {project.caseStudyHref ? (
            <Link href={project.caseStudyHref} className="section-link project-case-study-link"
              aria-label={`Read ${project.title} case study`}>
              Read case study
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          ) : null}
          {project.url ? (
            <a href={project.url} className="project-website-link" target="_blank" rel="noopener noreferrer"
              aria-label={`Visit ${project.title} website (opens in a new tab)`}>
              Visit website
              <ExternalLink size={16} aria-hidden="true" />
            </a>
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
