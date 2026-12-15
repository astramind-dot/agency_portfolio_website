import type { Metadata } from "next";
import Link from "next/link";
import { Compass, HeartHandshake, Lightbulb, MoveUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/sections/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { getProcessSteps, getPublished } from "@/lib/content";

export const metadata: Metadata = {
  title: "The studio",
  description:
    "Meet Astramind: a curious digital studio bringing strategy, design and technology together.",
};

const values = [
  {
    icon: Compass,
    title: "Start with the why",
    copy: "We get close to the real challenge before recommending a solution.",
  },
  {
    icon: Lightbulb,
    title: "Make it make sense",
    copy: "We turn complex decisions into clear, useful experiences.",
  },
  {
    icon: HeartHandshake,
    title: "Work like partners",
    copy: "We share progress, explain trade-offs and keep people in the loop.",
  },
];

export default async function AboutPage() {
  const steps = getPublished(await getProcessSteps());
  return (
    <main className="page-main">
      <section className="page-hero container-shell">
        <p className="eyebrow">
          <span className="eyebrow-dot" /> A little about us
        </p>
        <h1>
          Curious minds.
          <br />
          <span>Considered work.</span>
        </h1>
        <div className="page-hero-bottom">
          <p>
            Astramind is a small digital studio helping good businesses make their next move with
            confidence.
          </p>
          <span>
            Independent
            <br />
            by design
          </span>
        </div>
      </section>
      <section className="about-statement section-pad">
        <div className="container-shell about-statement-grid">
          <p className="eyebrow eyebrow-light">
            <span className="eyebrow-dot" /> What we believe
          </p>
          <h2>
            Technology should feel <span>human.</span> Design should have <span>purpose.</span> And
            good work should make life a little easier.
          </h2>
          <p className="about-note">
            This introduction is working copy. Confirm the agency story, mission and team details
            before publication.
          </p>
        </div>
      </section>
      <section className="section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="How we show up"
            title={
              <>
                A few things we
                <br />
                <span>hold on to.</span>
              </>
            }
            body="The principles behind how we think, make and work with the people who trust us."
          />
          <div className="values-grid">
            {values.map(({ icon: Icon, title, copy }, index) => (
              <Reveal key={title}>
                <article className="value-card">
                  <div className="value-icon">
                    <Icon size={20} strokeWidth={1.7} />
                  </div>
                  <span className="value-index">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad about-process">
        <div className="container-shell">
          <SectionHeading
            eyebrow="The way forward"
            title={
              <>
                Good work is a<br />
                <span>shared process.</span>
              </>
            }
            body="A practical rhythm keeps the work focused and the decisions understandable."
          />
          <div className="about-steps">
            {steps.map((step) => (
              <Reveal key={step.number}>
                <div className="about-step">
                  <b>{step.number}</b>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                  <span>{step.note}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="page-cta section-pad">
        <div className="container-shell page-cta-inner">
          <div>
            <p className="eyebrow eyebrow-light">
              <span className="eyebrow-dot" /> The next chapter starts here
            </p>
            <h2>
              Come with a<br />
              <span>good question.</span>
            </h2>
          </div>
          <Button asChild variant="light" size="lg">
            <Link href="/contact">
              Say hello <MoveUpRight size={17} />
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
