import type { Metadata } from "next";
import Link from "next/link";
import HireBand from "@/components/HireBand";
import PageHeader from "@/components/PageHeader";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Services",
  description: "Freelance AI and machine learning work: document search, models and AI-powered APIs.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="What I can do for you">
        I take on freelance projects alongside my degree. Each service below links to something similar I’ve already built.
      </PageHeader>
      <ul>
        {profile.services.map((service) => {
          const example = profile.projects.find((project) => project.id === service.example);
          return (
            <li key={service.title} className="grid gap-x-14 gap-y-4 border-t border-line py-10 lg:grid-cols-2">
              <h2 className="max-w-[18ch] text-3xl leading-tight">{service.title}</h2>
              <div>
                <p className="text-lg">{service.description}</p>
                {example && (
                  <p className="mt-5 text-muted">
                    I built something like this:{" "}
                    <Link className="link" href={`/projects/${example.id}/how-it-works`}>see how {example.title} works</Link>
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <HireBand />
    </>
  );
}
