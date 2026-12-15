import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/sections/project-card";
import { getProjects, getPublished, getServices } from "@/lib/content";
import { siteConfig } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getServices()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getPublished(await getServices()).find((item) => item.slug === slug);
  return service
    ? {
        title: service.seoTitle ?? service.title,
        description: service.seoDescription ?? service.summary,
      }
    : {};
}

export default function ServiceDetailPage({ params }: Props) {
  return (
    <Suspense fallback={<ServiceDetailFallback />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

function ServiceDetailFallback() {
  return (
    <main className="page-loading" role="status" aria-label="Loading service">
      <span className="loading-orbit" aria-hidden="true">
        <i />
        <i />
      </span>
      <span className="loading-brand">ASTRAMIND</span>
      <span className="loading-caption">Loading service details</span>
    </main>
  );
}

async function ServiceDetailContent({ params }: Props) {
  const { slug } = await params;
  const service = getPublished(await getServices()).find((item) => item.slug === slug);
  if (!service) notFound();
  const relatedProjects = getPublished(await getProjects())
    .filter((project) =>
      project.services.some(
        (item) =>
          service.title.toLowerCase().includes(item.toLowerCase()) ||
          item.toLowerCase().includes(service.title.toLowerCase().split(" ")[0]),
      ),
    )
    .slice(0, 2);
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: new URL(`/services/${service.slug}`, siteConfig.url).toString(),
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <main className="page-main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="detail-hero container-shell">
        <Link className="back-link" href="/services">
          <ArrowLeft size={15} /> All services
        </Link>
        <p className="eyebrow">
          <span className="eyebrow-dot" /> {service.category}
        </p>
        <h1>
          {service.title}
          <br />
          <span>with intention.</span>
        </h1>
        <p className="detail-lede">{service.description}</p>
        <Button asChild size="lg">
          <Link href="/contact">
            Let’s talk about it <ArrowUpRight size={17} />
          </Link>
        </Button>
      </section>
      <section className="section-pad detail-content-section">
        <div className="container-shell detail-two-col">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" /> What it makes possible
            </p>
            <h2>
              Less friction.
              <br />
              <span>More forward.</span>
            </h2>
          </div>
          <div className="detail-copy">
            <p>
              {service.summary} We focus on the decisions that make the biggest difference for your
              customers and your team.
            </p>
            <ul className="check-list">
              {service.benefits.map((benefit) => (
                <li key={benefit}>
                  <span>
                    <Check size={14} />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="detail-process section-pad">
        <div className="container-shell detail-two-col">
          <div>
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-dot" /> The approach
            </p>
            <h2>
              A clear plan,
              <br />
              <span>then good work.</span>
            </h2>
          </div>
          <div className="detail-copy detail-copy-light">
            <p>
              We start by understanding the people and the problem, shape a practical direction,
              then make and test the experience together.
            </p>
            <ol className="approach-list">
              <li>
                <b>01</b>
                <span>Listen and map the opportunity</span>
              </li>
              <li>
                <b>02</b>
                <span>Design the simplest useful answer</span>
              </li>
              <li>
                <b>03</b>
                <span>Build, refine and hand over well</span>
              </li>
            </ol>
          </div>
        </div>
      </section>
      {relatedProjects.length > 0 && (
        <section className="section-pad">
          <div className="container-shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-dot" /> In practice
                </p>
                <h2>
                  Related <span>work.</span>
                </h2>
              </div>
            </div>
            <div className="home-work-grid">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
