import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectNav from "@/components/ProjectNav";
import { howItWorks } from "@/data/how";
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
    title: `How ${project.title} works`,
    description: `A step-by-step explanation of the problem ${project.title} solves and how it solves it.`,
  };
}

export default async function HowItWorksPage({ params }: Props) {
  const { id } = await params;
  const index = profile.projects.findIndex((p) => p.id === id);
  const how = howItWorks[id];
  if (index === -1 || !how) notFound();

  const project = profile.projects[index];
  const next = profile.projects[(index + 1) % profile.projects.length];

  return (
    <article className="pt-14 sm:pt-20">
      <h1 className="max-w-[20ch] text-4xl leading-[1.06] sm:text-6xl">How {project.title} works</h1>
      <ProjectNav id={id} current="how" />

      <div className="grid gap-x-14 gap-y-10 pt-12 lg:grid-cols-2">
        <section>
          <h2 className="text-2xl">The problem</h2>
          <p className="mt-4 text-lg">{project.problem}</p>
        </section>
        <section>
          <h2 className="text-2xl">The idea</h2>
          <p className="mt-4 text-lg">{how.idea}</p>
        </section>
      </div>

      <section className="pt-20">
        <h2 className="text-4xl">Step by step</h2>
        <ol data-animate="" className="mt-10 max-w-[46rem]">
          {how.steps.map((step, i) => (
            <li key={step.title} className="relative grid grid-cols-[2.75rem_1fr] gap-x-5 pb-10 last:pb-0">
              {i < how.steps.length - 1 && (
                <span aria-hidden className="absolute top-11 bottom-0 left-[1.375rem] w-px bg-line" />
              )}
              <span aria-hidden className="grid size-11 place-items-center rounded-full border border-accent font-semibold text-accent">
                {i + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="text-xl leading-snug">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section data-animate="" className="graph-paper mt-20 rounded-lg p-6 sm:p-10">
        <h2 className="text-2xl">{how.example.title}</h2>
        <dl className="mt-7 space-y-5">
          {how.example.lines.map((line) => (
            <div key={line.label} className="grid gap-x-8 gap-y-1 sm:grid-cols-[9rem_1fr]">
              <dt className="font-semibold text-muted">{line.label}</dt>
              <dd className="text-lg">{line.text}</dd>
            </div>
          ))}
        </dl>
        <p className="chart-remark mt-7 -rotate-1 text-right font-hand text-2xl leading-tight text-accent">{how.example.remark}</p>
      </section>

      <section className="pt-20">
        <h2 className="text-4xl">Why I built it this way</h2>
        <dl className="mt-9">
          {how.decisions.map((item) => (
            <div key={item.question} className="grid gap-x-14 gap-y-2 border-t border-line py-7 lg:grid-cols-[1fr_1.5fr]">
              <dt className="text-lg font-semibold">{item.question}</dt>
              <dd className="text-muted">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      <p className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-9">
        <Link className="button button-primary" href={`/projects/${id}`}>See the results</Link>
        <a className="link" href={project.githubUrl}>Read the code</a>
        <Link className="link" href={`/projects/${next.id}/how-it-works`}>Next: how {next.title} works</Link>
      </p>
    </article>
  );
}
