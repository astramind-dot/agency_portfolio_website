import Link from "next/link";
import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FaqList } from "@/components/sections/faq-list";
import { ProjectCard } from "@/components/sections/project-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { ServiceCard } from "@/components/sections/service-card";
import { VideoCard } from "@/components/sections/video-card";
import { Reveal } from "@/components/motion/reveal";
import {
  getFaqs,
  getProcessSteps,
  getProjects,
  getPublished,
  getServices,
  getTestimonials,
  getVideos,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Digital, with direction",
  description:
    "Astramind is an independent digital studio bringing strategy, design and technology together to help good businesses move forward.",
};

export default async function Home() {
  const [servicesData, projectsData, videosData, faqData, processData, testimonialData] =
    await Promise.all([
      getServices(),
      getProjects(),
      getVideos(),
      getFaqs(),
      getProcessSteps(),
      getTestimonials(),
    ]);
  const featuredProjects = getPublished(projectsData).slice(0, 3);
  const featuredVideos = getPublished(videosData).slice(0, 2);
  const shownServices = getPublished(servicesData).slice(0, 6);
  const questions = getPublished(faqData).slice(0, 5);
  const steps = getPublished(processData);
  const quotes = testimonialData.filter((item) => item.isSample);

  return (
    <main>
      <section className="hero-section">
        <div className="hero-grid container-shell">
          <div className="hero-copy">
            <Reveal hero delay={0}>
              <p className="eyebrow eyebrow-dark">
                <span className="eyebrow-dot" /> Independent digital studio · Est. for what’s next
              </p>
            </Reveal>
            <Reveal hero delay={0.1}>
              <h1>
                Good work
                <br />
                moves <span>you.</span>
              </h1>
            </Reveal>
            <Reveal hero delay={0.2}>
              <div className="hero-bottom">
                <p>
                  We build thoughtful websites and digital experiences for businesses ready to grow
                  into their next chapter.
                </p>
                <div className="hero-actions">
                  <Button asChild size="lg">
                    <Link href="/contact">
                      Let’s talk <ArrowUpRight size={18} />
                    </Link>
                  </Button>
                  <Link href="/portfolio" className="text-link text-link-dark">
                    See our work <MoveUpRight size={16} />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="hero-art" aria-label="Abstract orbit illustration">
            <div className="hero-art-star star-one">✳</div>
            <div className="hero-orbit orbit-one" />
            <div className="hero-orbit orbit-two" />
            <div className="hero-orbit orbit-three" />
            <div className="hero-core">
              <span>ASTRA</span>
              <b>∞</b>
              <small>DIGITAL STUDIO</small>
            </div>
            <div className="hero-art-note note-one">
              A clearer
              <br />
              way forward
            </div>
            <div className="hero-art-note note-two">
              Curiosity
              <br />
              in motion
            </div>
            <span className="hero-art-star star-two">✳</span>
          </div>
          <div className="hero-aside">
            <span>Strategy</span>
            <i />
            <span>Design</span>
            <i />
            <span>Technology</span>
          </div>
        </div>
        <div className="hero-bottomline container-shell">
          <span>Scroll to explore</span>
          <ArrowDown size={15} />
          <span className="hero-bottomline-right">Digital, with direction</span>
        </div>
      </section>

      <section className="intro-section section-pad">
        <Reveal>
          <div className="container-shell intro-grid">
            <p className="eyebrow">
              <span className="eyebrow-dot" /> Small studio. Big-picture thinking.
            </p>
            <div>
              <h2>
                We turn ambitious ideas into <span>useful things.</span>
              </h2>
              <p className="intro-copy">
                The best digital work feels simple on the surface and thoughtful underneath. We
                bring strategy, design and technology together to make experiences people enjoy
                using — and teams can grow with.
              </p>
              <Link href="/about" className="text-link">
                A little about us <MoveUpRight size={16} />
              </Link>
            </div>
            <div className="intro-stamp">
              <span>
                Curious
                <br />
                by nature
              </span>
              <i>✳</i>
              <small>Independent since day one</small>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="container-shell">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Good thinking.
                <br />
                <span>Good making.</span>
              </>
            }
            body="The right mix of strategy, craft and technology for where your business wants to go."
            action={
              <Button asChild variant="outline">
                <Link href="/services">
                  Explore all services <ArrowUpRight size={16} />
                </Link>
              </Button>
            }
          />
          <div className="services-grid">
            {shownServices.map((service, index) => (
              <ServiceCard service={service} index={index} key={service.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="process-section section-pad">
        <div className="container-shell">
          <SectionHeading
            eyebrow="How we work"
            title={
              <>
                Clear steps.
                <br />
                <span>Good momentum.</span>
              </>
            }
            body="No mystery process. Just thoughtful collaboration and steady progress from first conversation to launch."
          />
          <div className="process-grid">
            {steps.map((step, index) => (
              <Reveal key={step.number}>
                <article className="process-card">
                  <div className="process-card-top">
                    <span>{step.number}</span>
                    <span className="process-card-line" />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <span className="process-note">{step.note}</span>
                  {index < steps.length - 1 && (
                    <span className="process-arrow" aria-hidden="true">
                      ↗
                    </span>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="container-shell">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                A few good
                <br />
                <span>things we made.</span>
              </>
            }
            body="A work in progress, just like everything worth doing."
            action={
              <Button asChild variant="light">
                <Link href="/portfolio">
                  View all work <ArrowUpRight size={16} />
                </Link>
              </Button>
            }
            light
          />
          <div className="home-work-grid">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <p className="content-note">
            Project tiles are concept previews; confirm approved client stories and outcomes before
            launch.
          </p>
        </div>
      </section>

      <section className="testimonial-section section-pad">
        <div className="container-shell testimonial-grid">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" /> Better work, together
            </p>
            <h2>
              Good relationships
              <br />
              make <span>great work.</span>
            </h2>
            <p className="testimonial-intro">
              The best measure of a project is how it helps the people behind it move forward.
            </p>
          </div>
          {quotes.map((item) => (
            <Reveal key={item.id}>
              <blockquote className="quote-card">
                <span className="quote-mark">“</span>
                <p>{item.quote}</p>
                <footer>
                  <span className="quote-avatar">A</span>
                  <span>
                    <b>{item.personName}</b>
                    <small>
                      {item.role} · {item.company} · preview
                    </small>
                  </span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </section>

      {featuredVideos.length > 0 && (
        <section className="video-section section-pad">
          <div className="container-shell">
            <SectionHeading
              eyebrow="Moving pictures"
              title={
                <>
                  Stories worth
                  <br />
                  <span>watching.</span>
                </>
              }
              body="Studio notes, project films and little glimpses of what we care about."
              action={
                <Button asChild variant="outline">
                  <Link href="/videos">
                    Visit the video room <ArrowUpRight size={16} />
                  </Link>
                </Button>
              }
            />
            <div className="home-video-grid">
              {featuredVideos.map((video, index) => (
                <VideoCard video={video} featured={index === 0} key={video.id} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="faq-section section-pad">
        <div className="container-shell faq-grid">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" /> Useful to know
            </p>
            <h2>
              Good questions
              <br />
              are a <span>good start.</span>
            </h2>
            <p>Still wondering about something? Bring it to the first conversation.</p>
            <Button asChild variant="light">
              <Link href="/contact">
                Ask us anything <ArrowUpRight size={16} />
              </Link>
            </Button>
          </div>
          <FaqList items={questions} />
        </div>
      </section>

      <section className="home-cta-section section-pad">
        <Reveal>
          <div className="container-shell home-cta-panel">
            <div>
              <p className="eyebrow">
                <span className="eyebrow-dot" /> Make your next move
              </p>
              <h2>
                Let’s make the
                <br />
                <span>next thing count.</span>
              </h2>
            </div>
            <Button asChild size="lg" variant="light">
              <Link href="/contact">
                Start a conversation <ArrowUpRight size={18} />
              </Link>
            </Button>
            <span className="cta-spark" aria-hidden="true">
              ✳
            </span>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
