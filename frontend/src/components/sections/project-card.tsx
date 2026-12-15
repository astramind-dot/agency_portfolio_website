import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types/content";
import { Reveal } from "@/components/motion/reveal";

export function ProjectArt({ project, compact = false }: { project: Project; compact?: boolean }) {
  return (
    <div
      className={`project-art ${project.coverStyle} ${compact ? "project-art-compact" : ""}`}
      role="img"
      aria-label={`Abstract preview artwork for ${project.title}`}
    >
      <span className="project-art-kicker">{project.category}</span>
      <div className="project-mockup" aria-hidden="true">
        <span className="mock-window-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="mock-brand">
          {project.title.split(" ")[0]}
          <b>.</b>
        </span>
        <span className="mock-line mock-line-wide" />
        <span className="mock-line" />
        <span className="mock-shape" />
      </div>
      <span className="project-art-index">A / {String(project.sortOrder).padStart(2, "0")}</span>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Reveal>
      <article className="project-card">
        <Link
          href={`/portfolio/${project.slug}`}
          className="project-card-art-link"
          aria-label={`View ${project.title} case study`}
        >
          <ProjectArt project={project} />
          <span className="project-open-icon">
            <ArrowUpRight size={20} />
          </span>
        </Link>
        <div className="project-card-meta">
          <span>{project.category}</span>
          {project.isConcept && <span className="demo-label">Concept preview</span>}
        </div>
        <div className="project-card-title-row">
          <h3>
            <Link href={`/portfolio/${project.slug}`}>{project.title}</Link>
          </h3>
          <span className="project-arrow" aria-hidden="true">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <p>{project.summary}</p>
      </article>
    </Reveal>
  );
}
