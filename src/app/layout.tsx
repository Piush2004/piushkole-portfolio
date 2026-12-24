import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { profile } from "@/data/profile";
import { getSiteUrl } from "@/lib/utils";
import "./globals.css";

const stix = localFont({
  src: "./fonts/stix-two-text.woff2",
  weight: "400 700",
  variable: "--font-stix",
});

const publicSans = localFont({
  src: "./fonts/public-sans.woff2",
  weight: "400 700",
  variable: "--font-public",
});

const siteUrl = getSiteUrl();
const title = `${profile.name}, ${profile.role}`;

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
    jobTitle: profile.role,
    url: siteUrl,
    sameAs: [profile.socials.linkedin, profile.socials.github],
  };

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${stix.variable} ${publicSans.variable} antialiased`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="mx-auto max-w-[70rem] px-5 sm:px-8">
          <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 pt-7">
            <Link href="/" className="font-serif text-xl font-medium">{profile.name}</Link>
            <nav aria-label="Main" className="flex gap-6">
              <Link href="/#work" className="hover:text-accent">Work</Link>
              <Link href="/#background" className="hover:text-accent">Background</Link>
              <Link href="/#contact" className="hover:text-accent">Contact</Link>
            </nav>
          </header>

          <main>{children}</main>

          <footer id="contact" className="mt-24 border-t border-line pt-14 pb-16">
            <h2 className="text-3xl">Contact</h2>
            <p className="mt-3 max-w-[52ch] text-muted">
              I’m based in {profile.contact.location} and open to internships and full-time roles in AI and machine learning.
            </p>
            <p className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
              <a className="link" href={`mailto:${profile.contact.emails[0]}`}>{profile.contact.emails[0]}</a>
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
