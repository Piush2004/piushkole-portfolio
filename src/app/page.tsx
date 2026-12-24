import Link from "next/link";
import ResultFigure from "@/components/ResultFigure";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <section className="pt-14 pb-20 sm:pt-24 sm:pb-28">
        <h1 className="max-w-[18ch] text-[2.5rem] leading-[1.1] tracking-[-0.015em] sm:text-6xl">
          {profile.headline}
        </h1>
        <p className="mt-7 max-w-[58ch] text-lg text-muted">{profile.summary}</p>
        <p className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
          <a className="link" href={profile.socials.resume}>Download résumé</a>
          <a className="link" href={profile.socials.github}>GitHub</a>
          <a className="link" href={profile.socials.linkedin}>LinkedIn</a>
          <a className="link" href={`mailto:${profile.contact.emails[0]}`}>Email</a>
        </p>
      </section>

      <section id="work" aria-labelledby="work-title">
        <h2 id="work-title" className="text-3xl">Selected work</h2>
        <p className="mt-2 max-w-[60ch] text-muted">
          Five projects, each shown with its main measured result.
        </p>

        <div className="mt-10">
          {profile.projects.map((project) => (
            <article
              key={project.id}
              className="grid gap-x-16 gap-y-10 border-t border-line py-12 lg:grid-cols-2 lg:py-16"
            >
              <div>
                <h3 className="text-[1.75rem] leading-tight">
                  <Link href={`/projects/${project.id}`} className="hover:text-accent">
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1 text-sm text-muted">{project.area}</p>
                <p className="mt-5 max-w-[52ch]">{project.description}</p>
                <p className="mt-4 max-w-[52ch] text-muted">{project.finding}</p>
                <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                  <Link className="link" href={`/projects/${project.id}`}>
                    Read about {project.title}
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

      <section id="background" aria-labelledby="background-title" className="border-t border-line pt-14">
        <h2 id="background-title" className="text-3xl">Background</h2>

        <dl className="mt-10 grid gap-y-5 sm:grid-cols-[12rem_1fr] sm:gap-x-10">
          {profile.skills.map((group) => (
            <div key={group.category} className="sm:col-span-2 sm:grid sm:grid-cols-subgrid">
              <dt className="font-semibold">{group.category}</dt>
              <dd className="text-muted">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-x-16 gap-y-14 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl">Experience</h3>
            <ul className="mt-5 space-y-7">
              {profile.experience.map((job) => (
                <li key={job.company}>
                  <p className="font-semibold">{job.title}</p>
                  <p>{job.company}</p>
                  <p className="text-sm text-muted">{job.duration}</p>
                  <p className="mt-2 max-w-[52ch] text-muted">{job.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl">Education</h3>
            <ul className="mt-5 space-y-5">
              {profile.education.map((item) => (
                <li key={item.degree}>
                  <p className="font-semibold">{item.degree}</p>
                  <p>{item.university}</p>
                  <p className="text-sm text-muted">{item.duration}</p>
                </li>
              ))}
            </ul>

            <h3 className="mt-12 text-2xl">Certifications</h3>
            <ul className="mt-5 space-y-3">
              {profile.certifications.map((cert) => (
                <li key={cert.title}>
                  {cert.title}
                  <span className="block text-sm text-muted">{cert.issuer}, {cert.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
