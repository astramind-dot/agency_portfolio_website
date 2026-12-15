import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/sections/service-card";
import { getPublished, getServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Thoughtful digital strategy, design, development and ongoing care for ambitious businesses.",
};

export default async function ServicesPage() {
  const services = getPublished(await getServices());
  return (
    <main className="page-main">
      <section className="page-hero container-shell">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> What we do
        </p>
        <h1>
          Useful by design.
          <br />
          <span>Built to last.</span>
        </h1>
        <div className="page-hero-bottom">
          <p>
            We bring strategy, design and technology together to solve the right problem — and make
            the result feel effortless.
          </p>
          <span>
            01 — 06
            <br />
            Our capabilities
          </span>
        </div>
      </section>
      <section className="section-pad services-page-section">
        <div className="container-shell">
          <div className="services-grid">
            {services.map((service, index) => (
              <ServiceCard service={service} index={index} key={service.id} />
            ))}
          </div>
        </div>
      </section>
      <section className="page-cta section-pad">
        <div className="container-shell page-cta-inner">
          <div>
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-dot" /> Not sure where to start?
            </p>
            <h2>
              Tell us what
              <br />
              <span>needs to change.</span>
            </h2>
          </div>
          <Button asChild variant="light" size="lg">
            <Link href="/contact">
              Let’s figure it out <ArrowUpRight size={18} />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
