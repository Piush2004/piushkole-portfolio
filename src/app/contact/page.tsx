import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Email Piush Kole about a freelance project, internship or role.",
};

export default function ContactPage() {
  const [email] = profile.contact.emails;
  const mailto = `mailto:${email}?subject=${encodeURIComponent("Project enquiry")}`;

  return (
    <>
      <PageHeader title="Get in touch">
        I’m open to freelance projects, internships and full-time roles in AI and machine learning.
      </PageHeader>
      <div className="grid items-start gap-x-14 gap-y-12 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <h2 className="text-2xl">Email me</h2>
          <p className="mt-5"><a className="button button-primary" href={mailto}>{email}</a></p>
          <h2 className="mt-12 text-2xl">Or find me here</h2>
          <p className="mt-5 flex flex-wrap gap-3">
            <a className="button" href={profile.socials.linkedin}>LinkedIn</a>
            <a className="button" href={profile.socials.github}>GitHub</a>
            <a className="button" href={profile.socials.resume}>Résumé</a>
          </p>
        </div>
        <div className="drop graph-paper rotate-[1.2deg] rounded-lg p-7 font-hand text-xl leading-snug sm:p-9">
          <h2 className="font-hand text-xl font-normal tracking-normal text-accent">Helpful to include</h2>
          <ul className="mt-4 list-disc space-y-3 pl-5">
            <li>What you want to happen that doesn’t happen today</li>
            <li>What data you have, and roughly how much</li>
            <li>When you need it</li>
          </ul>
        </div>
      </div>
    </>
  );
}
