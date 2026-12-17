"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/types/content";
import { Reveal } from "@/components/motion/reveal";

function getSafeImageUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export function ProjectArt({ project, compact = false }: { project: Project; compact?: boolean }) {
  const [imageFailed, setImageFailed] = useState(false);
  const safeImageUrl = getSafeImageUrl(project.imageUrl);

  return (
    <div
      className={`project-art ${project.coverStyle || "cover-geco"} ${compact ? "project-art-compact" : ""}`}
      role={safeImageUrl && !imageFailed ? undefined : "img"}
      aria-label={
        safeImageUrl && !imageFailed ? undefined : `Abstract preview artwork for ${project.title}`
      }
    >
      <span className="project-art-kicker">{project.category}</span>
      {safeImageUrl && !imageFailed ? (
        <Image
          src={safeImageUrl}
          alt={project.title}
          fill
          sizes="(max-width: 760px) 100vw, 48vw"
          className="project-art-image"
          onError={() => setImageFailed(true)}
        />
      ) : (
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
      )}
      <span className="project-art-index">A / {String(project.sortOrder).padStart(2, "0")}</span>
    </div>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  const projectLink = project.websiteUrl || "#";
  const isExternalLink = project.websiteUrl && project.websiteUrl.startsWith("http");

  return (
    <Reveal>
      <article className="project-card">
        <a
          href={projectLink}
          className="project-card-art-link"
          aria-label={`Visit ${project.title} website`}
          target={isExternalLink ? "_blank" : undefined}
          rel={isExternalLink ? "noopener noreferrer" : undefined}
        >
          <ProjectArt project={project} />
          <span className="project-open-icon">
            <ArrowUpRight size={20} />
          </span>
        </a>
        <div className="project-card-meta">
          <span>{project.category}</span>
          {project.isConcept && <span className="demo-label">Concept preview</span>}
        </div>
        <div className="project-card-title-row">
          <h3>
            <a
              href={projectLink}
              target={isExternalLink ? "_blank" : undefined}
              rel={isExternalLink ? "noopener noreferrer" : undefined}
            >
              {project.title}
            </a>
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
