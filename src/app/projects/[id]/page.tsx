import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectNav from "@/components/ProjectNav";
import ResultFigure from "@/components/ResultFigure";
import Tags from "@/components/Tags";
import { profile } from "@/data/profile";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return profile.projects.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = profile.projects.find((p) => p.id === id);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
    openGraph: { title: project.title, description: project.description },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-3 border-t border-line py-9 md:grid-cols-[12rem_1fr]">
      <h2 className="text-xl">{title}</h2>
      <div className="max-w-[65ch]">{children}</div>
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-3 pl-5 marker:text-mark">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const index = profile.projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const project = profile.projects[index];
  const next = profile.projects[(index + 1) % profile.projects.length];

  return (
    <article className="pt-14 sm:pt-20">
      <h1 className="text-4xl leading-[1.1] sm:text-6xl">{project.title}</h1>
      <p className="mt-2 text-muted">{project.area}</p>
      <p className="mt-6 max-w-[58ch] text-lg">{project.description}</p>
      {project.credit && <p className="mt-3 text-muted">{project.credit}</p>}
      <p className="mt-7 flex flex-wrap gap-3">
        <Link className="button button-primary" href={`/projects/${id}/how-it-works`}>How it works</Link>
        <a className="button" href={project.githubUrl}>Code on GitHub</a>
        {project.demoUrl && <a className="button" href={project.demoUrl}>Live results</a>}
      </p>

      <ProjectNav id={id} current="overview" />

      <div className="my-12">
        <ResultFigure figure={project.figure} />
      </div>
      {project.screenshot && (
        <Image
          {...project.screenshot}
          alt={project.screenshot.alt}
          sizes="(max-width: 70rem) 100vw, 70rem"
          className="mb-12 h-auto w-full rounded-lg border border-line"
        />
      )}

      <Section title="Problem"><p>{project.problem}</p></Section>
      <Section title="What I built"><List items={project.approach} /></Section>
      <Section title="What I found"><List items={project.results} /></Section>
      <Section title="Limits"><p>{project.limits}</p></Section>
      <Section title="Tools"><Tags items={project.techStack} /></Section>

      <p className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line pt-8">
        <Link className="link" href="/projects">All projects</Link>
        <Link className="link" href={`/projects/${next.id}`}>Next: {next.title}</Link>
      </p>
    </article>
  );
}
