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
          <header className="sticky top-4 z-10 mt-4 flex items-center justify-center rounded-full border border-line bg-white px-2 py-2 shadow-[0_6px_24px_-12px_rgb(20_35_59/0.25)] sm:justify-between sm:pl-7">
            <Link href="/" className="hidden font-serif text-xl font-medium sm:block">{profile.name}</Link>
            <nav aria-label="Main" className="flex text-[0.9375rem]">
              {["Projects", "Skills", "Background", "Contact"].map((label) => (
                <Link
                  key={label}
                  href={`/#${label.toLowerCase()}`}
                  className="rounded-full px-3 py-2 hover:bg-soft hover:text-accent sm:px-4"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </header>

          <main>{children}</main>

          <footer id="contact" className="my-20 rounded-2xl border border-line px-6 py-14 text-center sm:py-20">
            <h2 className="text-4xl">Get in touch</h2>
            <p className="mx-auto mt-4 max-w-[48ch] text-muted">
              I’m based in {profile.contact.location} and open to internships and full-time roles in AI and machine learning.
            </p>
            <p className="mt-8 flex flex-wrap justify-center gap-3">
              <a className="button button-primary" href={`mailto:${profile.contact.emails[0]}`}>{profile.contact.emails[0]}</a>
              <a className="button" href={profile.socials.linkedin}>LinkedIn</a>
              <a className="button" href={profile.socials.github}>GitHub</a>
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
