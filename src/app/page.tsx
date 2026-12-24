import Link from "next/link";
import ResultFigure from "@/components/ResultFigure";
import Tags from "@/components/Tags";
import { profile } from "@/data/profile";

const card = "rounded-2xl border border-line p-6 sm:p-9";

export default function Home() {
  return (
    <>
      <section className="flex flex-col items-center py-20 text-center sm:py-28">
        <h1 className="text-6xl leading-none tracking-[-0.02em] sm:text-8xl">{profile.name}</h1>
        <p className="mt-7 max-w-[30ch] font-serif text-2xl leading-snug text-accent sm:text-3xl">
          {profile.headline}
        </p>
        <p className="mt-6 max-w-[60ch] text-lg text-muted">{profile.summary}</p>
        <p className="mt-10 flex w-full flex-col justify-center gap-3 sm:flex-row">
          <a className="button button-primary" href="#projects">View projects</a>
          <a className="button" href={profile.socials.resume}>Download résumé</a>
          <a className="button" href="#contact">Get in touch</a>
        </p>
        <p className="mt-8 flex gap-7">
          <a className="link" href={profile.socials.github}>GitHub</a>
          <a className="link" href={profile.socials.linkedin}>LinkedIn</a>
        </p>
      </section>

      <section id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title" className="text-4xl">Projects</h2>
        <p className="mt-2 text-muted">Five projects, each shown with its main measured result.</p>

        <div className="mt-9 space-y-8">
          {profile.projects.map((project) => (
            <article key={project.id} className="grid overflow-hidden rounded-2xl border border-line lg:grid-cols-2">
              <div className="p-6 sm:p-10">
                <h3 className="text-3xl leading-tight">
                  <Link href={`/projects/${project.id}`} className="hover:text-accent">{project.title}</Link>
                </h3>
                <p className="mt-1 text-accent">{project.area}</p>
                <p className="mt-5">{project.description}</p>
                <p className="mt-3 text-muted">{project.finding}</p>
                <div className="mt-6"><Tags items={project.techStack} /></div>
                <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <Link
                    className="button button-primary"
                    href={`/projects/${project.id}`}
                    aria-label={`View case study: ${project.title}`}
                  >
                    View case study
                  </Link>
                  <a className="link" href={project.githubUrl}>Code</a>
                  {project.demoUrl && <a className="link" href={project.demoUrl}>Live results</a>}
                </p>
              </div>
              <div className="flex flex-col justify-center border-t border-line p-6 sm:p-10 lg:border-t-0 lg:border-l">
                <ResultFigure figure={project.figure} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" aria-labelledby="skills-title" className="pt-24">
        <h2 id="skills-title" className="text-4xl">Skills</h2>
        <dl className="mt-9 grid gap-x-10 gap-y-7 md:grid-cols-[13rem_1fr]">
          {profile.skills.map((group) => (
            <div key={group.category} className="space-y-3 md:col-span-2 md:grid md:grid-cols-subgrid md:space-y-0">
              <dt className="font-semibold">{group.category}</dt>
              <dd><Tags items={group.items} /></dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="background" aria-labelledby="background-title" className="pt-24">
        <h2 id="background-title" className="text-4xl">Background</h2>
        <div className="mt-9 grid gap-8 lg:grid-cols-2">
          <div className={card}>
            <h3 className="text-2xl">Experience</h3>
            <ul className="mt-6 space-y-7">
              {profile.experience.map((job) => (
                <li key={job.company}>
                  <p className="font-semibold">{job.title}</p>
                  <p>{job.company}</p>
                  <p className="text-sm text-muted">{job.duration}</p>
                  <p className="mt-2 text-muted">{job.description}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className={card}>
            <h3 className="text-2xl">Education</h3>
            <ul className="mt-6 space-y-7">
              {profile.education.map((item) => (
                <li key={item.degree}>
                  <p className="font-semibold">{item.degree}</p>
                  <p>{item.university}</p>
                  <p className="text-sm text-muted">{item.duration}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className={`${card} lg:col-span-2`}>
            <h3 className="text-2xl">Certifications</h3>
            <ul className="mt-6 grid gap-x-10 gap-y-5 md:grid-cols-2">
              {profile.certifications.map((cert) => (
                <li key={cert.title}>
                  <p className="font-semibold">{cert.title}</p>
                  <p className="text-sm text-muted">{cert.issuer}, {cert.date}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
