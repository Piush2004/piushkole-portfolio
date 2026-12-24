import type { Metadata } from "next";
import Link from "next/link";
import HireBand from "@/components/HireBand";
import PageHeader from "@/components/PageHeader";
import ResultFigure from "@/components/ResultFigure";
import Tags from "@/components/Tags";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Projects",
  description: "Five AI and machine learning projects, each with measured results and an explanation of how it works.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects">
        Five things I’ve built and tested. Each has a page for its results and a page that explains, step by step, how it works.
      </PageHeader>
        <div className="space-y-20 lg:space-y-28">
        {profile.projects.map((project, index) => (
          <article key={project.id} className="grid items-center gap-x-14 gap-y-9 lg:grid-cols-2">
            <div className={index % 2 ? "lg:order-last" : ""}>
              <h2 className="text-3xl leading-tight">
                <Link href={`/projects/${project.id}`} className="hover:text-accent">{project.title}</Link>
              </h2>
              <p className="mt-4 text-lg">{project.description}</p>
              <p className="mt-3 text-muted">{project.finding}</p>
              <div className="mt-6"><Tags items={project.techStack.slice(0, 5)} /></div>
              <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link
                  className="button"
                  href={`/projects/${project.id}`}
                  aria-label={`See the results: ${project.title}`}
                >
                  See the results
                </Link>
                <Link className="link" href={`/projects/${project.id}/how-it-works`} aria-label={`How ${project.title} works`}>How it works</Link>
                <a className="link" href={project.githubUrl}>Code</a>
                {project.demoUrl && <a className="link" href={project.demoUrl}>Live results</a>}
              </p>
            </div>
            <ResultFigure figure={project.figure} />
          </article>
        ))}
      </div>

      <section aria-labelledby="other-title" className="pt-28">
        <h2 id="other-title" className="text-4xl">Other things I’ve built</h2>
        <ul className="mt-9 grid gap-x-14 gap-y-8 md:grid-cols-2">
          {profile.otherWork.map((item) => (
            <li key={item.title} className="border-t border-line pt-5">
              <h3 className="text-xl"><a className="link" href={item.href}>{item.title}</a></h3>
              <p className="mt-2 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <HireBand />
    </>
  );
}
