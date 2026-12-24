import type { Metadata } from "next";
import Link from "next/link";
import HireBand from "@/components/HireBand";
import Tags from "@/components/Tags";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: "Piush Kole: MSc Data Science student at CHRIST University, Bengaluru, and freelance AI developer.",
};

export default function AboutPage() {
  return (
    <>
      <section className="grid items-start gap-x-14 gap-y-12 pt-16 sm:pt-24 lg:grid-cols-[1.5fr_1fr]">
        <div className="rise">
          <h1 className="text-5xl leading-[1.04] tracking-[-0.03em] sm:text-6xl">About me</h1>
          <div className="mt-8 max-w-[62ch] space-y-5 text-lg">
            {profile.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <p className="mt-9 flex flex-wrap gap-3">
            <a className="button button-primary" href={profile.socials.resume}>Download résumé</a>
            <Link className="button" href="/projects">See my projects</Link>
          </p>
        </div>
        <dl className="drop graph-paper rotate-[1.2deg] space-y-5 rounded-lg p-7 font-hand text-xl leading-snug sm:p-9">
          {profile.facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-accent">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="work-title" className="pt-28">
        <h2 id="work-title" className="text-4xl">How I work</h2>
        <ul className="mt-9 grid gap-x-12 gap-y-9 md:grid-cols-3">
          {profile.principles.map((item) => (
            <li key={item.title} className="border-t-2 border-accent pt-5">
              <h3 className="text-xl leading-snug">{item.title}</h3>
              <p className="mt-3 text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-x-14 gap-y-16 pt-28 lg:grid-cols-2">
        <section aria-labelledby="experience-title">
          <h2 id="experience-title" className="text-4xl">Experience</h2>
          <ul className="mt-8 space-y-10">
            {profile.experience.map((job) => (
              <li key={job.company}>
                <h3 className="text-xl">{job.title}</h3>
                <p>{job.company}</p>
                <p className="text-sm text-muted">{job.duration}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-muted marker:text-mark">
                  {job.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="education-title">
          <h2 id="education-title" className="text-4xl">Education</h2>
          <ul className="mt-8 space-y-8">
            {profile.education.map((item, index) => (
              <li key={item.degree}>
                <h3 className="text-xl">{item.degree}</h3>
                <p>{item.university}</p>
                <p className="text-sm text-muted">{item.duration}</p>
                {index === 0 && <div className="mt-4"><Tags items={profile.coursework} /></div>}
              </li>
            ))}
          </ul>
          <h2 className="mt-14 text-3xl">On campus</h2>
          <p className="mt-4 max-w-[52ch] text-muted">{profile.campus}</p>
        </section>
      </div>
      <HireBand />
    </>
  );
}
