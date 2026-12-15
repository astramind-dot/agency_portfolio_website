import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectArt } from "@/components/sections/project-card";
import { getProjects, getPublished } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getPublished(await getProjects()).find((item) => item.slug === slug);
  return project ? { title: `${project.title} — Case study`, description: project.summary } : {};
}

export default function ProjectDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<ProjectDetailFallback />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}

function ProjectDetailFallback() {
  return (
    <main className="page-loading" role="status" aria-label="Loading project">
      <span className="loading-orbit" aria-hidden="true">
        <i />
        <i />
      </span>
      <span className="loading-brand">ASTRAMIND</span>
      <span className="loading-caption">Loading project details</span>
    </main>
  );
}

async function ProjectDetailContent({ params }: Props) {
  const { slug } = await params;
  const project = getPublished(await getProjects()).find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <main className="page-main">
      <section className="project-detail-hero container-shell">
        <Link className="back-link" href="/portfolio">
          <ArrowLeft size={15} /> All work
        </Link>
        <p className="eyebrow">
          <span className="eyebrow-dot" /> {project.category}{" "}
          {project.isConcept && <span className="demo-label">Concept preview</span>}
        </p>
        <h1>
          {project.title}
          <br />
          <span>made with purpose.</span>
        </h1>
        <p className="detail-lede">{project.summary}</p>
        <ProjectArt project={project} />
      </section>
      <section className="section-pad detail-content-section">
        <div className="container-shell detail-two-col">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" /> The brief
            </p>
            <h2>
              Start with
              <br />
              <span>the real need.</span>
            </h2>
          </div>
          <div className="detail-copy">
            <h3>Challenge</h3>
            <p>{project.challenge}</p>
            <h3>Solution</h3>
            <p>{project.solution}</p>
          </div>
        </div>
      </section>
      <section className="project-outcome-section section-pad">
        <div className="container-shell outcome-grid">
          <div>
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-dot" /> What changed
            </p>
            <h2>
              Made for
              <br />
              <span>what’s next.</span>
            </h2>
          </div>
          <div>
            <p>{project.outcome}</p>
            <div className="tag-list">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <p className="outcome-note">
              Concept preview: confirm approved project details and measured outcomes before
              publication.
            </p>
          </div>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell project-cta">
          <p className="eyebrow">
            <span className="eyebrow-dot" /> Have a similar challenge?
          </p>
          <h2>
            Let’s work out
            <br />
            <span>your next move.</span>
          </h2>
          <Button asChild size="lg">
            <Link href="/contact">
              Start a conversation <ArrowUpRight size={17} />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
