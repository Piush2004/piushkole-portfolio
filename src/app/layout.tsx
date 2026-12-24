import type { Metadata } from "next";
import localFont from "next/font/local";
import Animator from "@/components/Animator";
import SiteNav from "@/components/SiteNav";
import { profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const archivo = localFont({
  src: "./fonts/archivo.woff2",
  weight: "400 800",
  variable: "--font-archivo",
});

const kalam = localFont({
  src: "./fonts/kalam.woff2",
  weight: "400",
  variable: "--font-kalam",
});

const siteUrl = getSiteUrl();
const title = `${profile.name} | Freelance AI developer and data science student`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.summary,
  authors: [{ name: profile.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title,
    description: profile.headline,
    siteName: profile.name,
  },
  twitter: { card: "summary", title, description: profile.headline },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Freelance AI developer",
    url: siteUrl,
    sameAs: [profile.socials.linkedin, profile.socials.github],
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${archivo.variable} ${kalam.variable} antialiased`}
    >
      <body>
        <Animator />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="mx-auto max-w-[70rem] px-5 sm:px-8">
          <SiteNav name={profile.name} />

          <main>{children}</main>

          <footer className="mt-24 flex flex-wrap justify-between gap-x-10 gap-y-4 border-t border-line py-10 text-muted">
            <p>{profile.name}, {profile.contact.location}</p>
            <p className="flex flex-wrap gap-x-6 gap-y-2">
              <a className="link" href={`mailto:${profile.contact.emails[0]}`}>Email</a>
              <a className="link" href={profile.socials.linkedin}>LinkedIn</a>
              <a className="link" href={profile.socials.github}>GitHub</a>
              <a className="link" href={profile.socials.resume}>Résumé</a>
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
