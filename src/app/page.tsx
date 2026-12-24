import type { CSSProperties } from "react";
import Link from "next/link";
import HireBand from "@/components/HireBand";
import ResultFigure from "@/components/ResultFigure";
import SkillBar from "@/components/SkillBar";
import { profile } from "@/data/profile";

export default function Home() {
  const [featured, ...others] = profile.projects;

  return (
    <>
      <section className="grid items-center gap-x-14 gap-y-14 py-16 sm:py-24 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <h1 className="rise text-5xl leading-[1.02] tracking-[-0.035em] sm:text-7xl">Hi, I’m Piush.</h1>
          <p style={{ "--i": 1 } as CSSProperties} className="rise mt-6 max-w-[34ch] text-xl leading-snug sm:text-2xl">{profile.headline}</p>
          <p style={{ "--i": 2 } as CSSProperties} className="rise mt-9 flex flex-col gap-3 sm:flex-row">
            <Link className="button button-primary" href="/contact">Hire me for a project</Link>
            <Link className="button" href="/projects">See my projects</Link>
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

      <section aria-labelledby="about-title" className="grid gap-x-14 gap-y-6 border-t border-line py-20 lg:grid-cols-[1fr_1.6fr]">
        <h2 id="about-title" className="text-4xl">A bit about me</h2>
        <div>
          <p className="max-w-[62ch] text-lg">{profile.bio[0]}</p>
          <p className="mt-6"><Link className="link" href="/about">More about me</Link></p>
        </div>
      </section>

      <section aria-labelledby="skills-title">
        <h2 id="skills-title" className="text-4xl">Skills</h2>
        <p className="mt-3 mb-9 max-w-[56ch] text-lg text-muted">
          The fuller the ring, the more of my projects I’ve used it in.
        </p>
        <SkillBar />
      </section>

      <section aria-labelledby="projects-title" className="pt-28">
        <h2 id="projects-title" className="text-4xl">Projects</h2>
        <div className="mt-10 grid items-center gap-x-14 gap-y-9 lg:grid-cols-2">
          <div>
            <h3 className="text-3xl">{featured.title}</h3>
            <p className="mt-4 text-lg">{featured.description}</p>
            <p className="mt-3 text-muted">{featured.finding}</p>
            <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link className="button" href={`/projects/${featured.id}/how-it-works`}>How it works</Link>
              <Link className="link" href={`/projects/${featured.id}`}>Results</Link>
            </p>
          </div>
          <ResultFigure figure={featured.figure} />
        </div>
        <ul className="mt-16 grid gap-x-14 gap-y-9 md:grid-cols-2">
          {others.map((project) => (
            <li key={project.id} className="border-t border-line pt-6">
              <h3 className="text-2xl">
                <Link className="hover:text-accent" href={`/projects/${project.id}`}>{project.title}</Link>
              </h3>
              <p className="mt-2 text-muted">{project.description}</p>
              <p className="mt-4">
                <Link className="link" href={`/projects/${project.id}/how-it-works`} aria-label={`How ${project.title} works`}>
                  How it works
                </Link>
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-12"><Link className="button" href="/projects">All projects</Link></p>
      </section>
      <HireBand />
    </>
  );
}
