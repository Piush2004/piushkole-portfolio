import type { Metadata } from "next";
import HireBand from "@/components/HireBand";
import PageHeader from "@/components/PageHeader";
import SkillBar from "@/components/SkillBar";
import Tags from "@/components/Tags";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Skills",
  description: "The tools and methods I use, and how many of my projects each one appears in.",
};

export default function SkillsPage() {
  return (
    <>
      <PageHeader title="Skills">
        The fuller the ring, the more of my projects I’ve used it in. I counted them from the code, so these aren’t guesses.
      </PageHeader>
      <SkillBar />
      <section className="grid gap-x-14 gap-y-14 pt-20 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl">Methods I work with</h2>
          <div className="mt-6"><Tags items={profile.methods} /></div>
        </div>
        <div>
          <h2 className="text-3xl">Courses and certificates</h2>
          <ul className="mt-6 space-y-4">
            {profile.certifications.map((cert) => (
              <li key={cert.title}>
                <p className="font-semibold">{cert.title}</p>
                <p className="text-sm text-muted">{cert.issuer}, {cert.date}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <HireBand />
    </>
  );
}
