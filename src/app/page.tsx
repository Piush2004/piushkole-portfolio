import type { CSSProperties } from "react";
import Link from "next/link";
import ResultFigure from "@/components/ResultFigure";
import SkillBar from "@/components/SkillBar";
import Tags from "@/components/Tags";
import { profile } from "@/data/profile";

export default function Home() {
  const [degree] = profile.education;

  return (
    <>
      <section className="grid items-center gap-x-14 gap-y-14 py-16 sm:py-24 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <h1 className="rise text-5xl leading-[1.02] tracking-[-0.035em] sm:text-7xl">Hi, I’m Piush.</h1>
          <p style={{ "--i": 1 } as CSSProperties} className="rise mt-6 max-w-[34ch] text-xl leading-snug sm:text-2xl">{profile.headline}</p>
          <p style={{ "--i": 2 } as CSSProperties} className="rise mt-9 flex flex-col gap-3 sm:flex-row">
            <a className="button button-primary" href="#contact">Hire me for a project</a>
            <a className="button" href="#projects">See my projects</a>
          </p>
          <p style={{ "--i": 3 } as CSSProperties} className="rise mt-7 flex flex-wrap gap-x-7 gap-y-2">
            <a className="link" href={profile.socials.resume}>Résumé</a>
            <a className="link" href={profile.socials.github}>GitHub</a>
            <a className="link" href={profile.socials.linkedin}>LinkedIn</a>
          </p>
        </div>

        <dl className="drop graph-paper rotate-[1.2deg] space-y-5 rounded-lg p-7 font-hand text-xl leading-snug sm:p-9">
          <div style={{ "--i": 0 } as CSSProperties} className="write">
            <dt className="text-accent">Studying</dt>
            <dd>MSc Data Science at CHRIST University, till May 2027</dd>
          </div>
          <div style={{ "--i": 1 } as CSSProperties} className="write">
            <dt className="text-accent">Working on</dt>
            <dd>Retrieval, language models, small fast neural networks</dd>
          </div>
          <div style={{ "--i": 2 } as CSSProperties} className="write">
            <dt className="text-accent">Based in</dt>
            <dd>{profile.contact.location}</dd>
          </div>
          <div style={{ "--i": 3 } as CSSProperties} className="write">
            <dt className="text-accent">Right now</dt>
            <dd>{profile.availability}</dd>
          </div>
        </dl>
      </section>

      <section id="skills" aria-labelledby="skills-title" className="pt-4">
        <h2 id="skills-title" className="text-4xl sm:text-5xl">Skills</h2>
        <p className="mt-3 mb-9 max-w-[56ch] text-lg text-muted">
          The fuller the ring, the more of my projects I’ve used it in.
        </p>
        <SkillBar />
        <div className="mt-7"><Tags items={profile.methods} /></div>
      </section>

      <section id="projects" aria-labelledby="projects-title" className="pt-28">
        <h2 id="projects-title" className="text-4xl sm:text-5xl">Projects</h2>
        <p className="mt-3 max-w-[56ch] text-lg text-muted">
          Things I’ve built and tested, with the result that mattered most in each.
        </p>

        <div className="mt-14 space-y-20 lg:space-y-28">
          {profile.projects.map((project, index) => (
            <article key={project.id} className="grid items-center gap-x-14 gap-y-9 lg:grid-cols-2">
              <div className={index % 2 ? "lg:order-last" : ""}>
                <h3 className="text-3xl leading-tight">
                  <Link href={`/projects/${project.id}`} className="hover:text-accent">{project.title}</Link>
                </h3>
                <p className="mt-4 text-lg">{project.description}</p>
                <p className="mt-3 text-muted">{project.finding}</p>
                <div className="mt-6"><Tags items={project.techStack.slice(0, 5)} /></div>
                <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    className="button"
                    href={`/projects/${project.id}`}
                    aria-label={`How I built ${project.title}`}
                  >
                    How I built it
                  </Link>
                  <a className="link" href={project.githubUrl}>Code</a>
                  {project.demoUrl && <a className="link" href={project.demoUrl}>Live results</a>}
                </p>
              </div>
              <ResultFigure figure={project.figure} />
            </article>
          ))}
        </div>
      </section>

      <section id="services" aria-labelledby="services-title" className="pt-28">
        <h2 id="services-title" className="text-4xl sm:text-5xl">What I can do for you</h2>
        <ul className="mt-11 grid gap-x-12 gap-y-11 md:grid-cols-3">
          {profile.services.map((service) => {
            const example = profile.projects.find((p) => p.id === service.example);
            return (
              <li key={service.title} className="border-t-2 border-ink pt-5">
                <h3 className="text-xl leading-snug">{service.title}</h3>
                <p className="mt-3 text-muted">{service.description}</p>
                {example && (
                  <p className="mt-4">
                    Example: <Link className="link" href={`/projects/${example.id}`}>{example.title}</Link>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section id="about" aria-labelledby="about-title" className="pt-28">
        <h2 id="about-title" className="text-4xl sm:text-5xl">About me</h2>

        <div className="mt-11 grid gap-x-14 gap-y-14 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl">College</h3>
            <p className="mt-5 text-lg font-semibold">{degree.degree}</p>
            <p>{degree.university}</p>
            <p className="text-sm text-muted">{degree.duration}</p>
            <div className="mt-4"><Tags items={profile.student.coursework} /></div>
            <p className="mt-5 text-muted">{profile.student.activity}</p>
            {profile.education.slice(1).map((item) => (
              <div key={item.degree} className="mt-7">
                <p className="text-lg font-semibold">{item.degree}</p>
                <p>{item.university}</p>
                <p className="text-sm text-muted">{item.duration}</p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-2xl">Work so far</h3>
            <ul className="mt-5 space-y-7">
              {profile.experience.map((job) => (
                <li key={job.company}>
                  <p className="text-lg font-semibold">{job.title}</p>
                  <p>{job.company}</p>
                  <p className="text-sm text-muted">{job.duration}</p>
                  <p className="mt-2 text-muted">{job.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl">Courses and certificates</h3>
            <ul className="mt-5 space-y-4">
              {profile.certifications.map((cert) => (
                <li key={cert.title}>
                  <p className="font-semibold">{cert.title}</p>
                  <p className="text-sm text-muted">{cert.issuer}, {cert.date}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl">Languages</h3>
            <p className="mt-4">{profile.student.languages}</p>
          </div>
        </div>
      </section>
    </>
  );
}
