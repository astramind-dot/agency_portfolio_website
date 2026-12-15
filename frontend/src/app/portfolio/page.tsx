import type { Metadata } from "next";
import { PortfolioFilter } from "@/components/sections/portfolio-filter";
import { getProjects, getPublished } from "@/lib/content";

export const metadata: Metadata = {
  title: "Selected work",
  description:
    "Explore selected digital projects, thoughtful websites and useful experiences by Astramind.",
};

export default async function PortfolioPage() {
  const projects = getPublished(await getProjects());
  return (
    <main className="page-main">
      <section className="page-hero container-shell">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> Selected work
        </p>
        <h1>
          Good ideas,
          <br />
          <span>made real.</span>
        </h1>
        <div className="page-hero-bottom">
          <p>
            A selection of digital experiences shaped around real people, practical goals and a
            little curiosity.
          </p>
          <span>
            {String(projects.length).padStart(2, "0")} projects
            <br />
            and counting
          </span>
        </div>
      </section>
      <section className="section-pad portfolio-page-section">
        <div className="container-shell">
          <PortfolioFilter projects={projects} />
          <p className="content-note">
            Concept previews are for layout demonstration. Confirm client permission, details and
            outcomes before launch.
          </p>
        </div>
      </section>
    </main>
  );
}
