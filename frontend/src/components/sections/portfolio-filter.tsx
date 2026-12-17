"use client";

import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/types/content";
import { ProjectArt } from "@/components/sections/project-card";
import { queryKeys } from "@/lib/query-keys";
import { Reveal } from "@/components/motion/reveal";

export function PortfolioFilter({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState("All work");
  const categories = ["All work", ...new Set(projects.map((project) => project.category))];
  const { data: visibleProjects = [], isPending } = useQuery({
    queryKey: queryKeys.projectList(category),
    queryFn: () =>
      category === "All work"
        ? projects
        : projects.filter((project) => project.category === category),
    initialData: category === "All work" ? projects : undefined,
    staleTime: Infinity,
  });

  return (
    <>
      <div className="filter-list" aria-label="Filter projects by category">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={`filter-chip ${category === item ? "filter-chip-active" : ""}`}
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      {isPending ? (
        <div className="portfolio-grid" role="status" aria-label="Loading projects">
          {[0, 1, 2, 3].map((item) => (
            <div className="project-card-skeleton" key={item}>
              <span className="skeleton-block skeleton-art" />
              <span className="skeleton-block skeleton-meta" />
              <span className="skeleton-block skeleton-title" />
              <span className="skeleton-block skeleton-copy" />
            </div>
          ))}
        </div>
      ) : visibleProjects.length ? (
        <div className="portfolio-grid">
          {visibleProjects.map((project) => {
            const projectLink = project.websiteUrl || "#";
            const isExternalLink = project.websiteUrl && project.websiteUrl.startsWith("http");

            return (
              <Reveal key={project.id}>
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
                    <h2>
                      <a
                        href={projectLink}
                        target={isExternalLink ? "_blank" : undefined}
                        rel={isExternalLink ? "noopener noreferrer" : undefined}
                      >
                        {project.title}
                      </a>
                    </h2>
                    <span className="project-arrow" aria-hidden="true">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                  <p>{project.summary}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      ) : (
        <p className="empty-state">No projects in this category yet. Try another filter.</p>
      )}
    </>
  );
}
