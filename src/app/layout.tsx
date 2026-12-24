import type { Metadata } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import Animator from "@/components/Animator";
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

const mailto = `mailto:${profile.contact.emails[0]}?subject=${encodeURIComponent("Project enquiry")}`;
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
          <header className="sticky top-3 z-10 mt-3 flex items-center justify-between rounded-xl border border-line bg-white p-1.5 sm:pl-5">
            <Link href="/" className="hidden text-lg font-bold tracking-[-0.02em] sm:block">{profile.name}</Link>
            <nav aria-label="Main" className="flex w-full items-center justify-between text-[0.9375rem] sm:w-auto sm:gap-1">
              {["Skills", "Projects", "Services", "About"].map((label) => (
                <Link
                  key={label}
                  href={`/#${label.toLowerCase()}`}
                  className="flex min-h-11 items-center rounded-lg px-1.5 hover:bg-soft sm:px-4"
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/#contact"
                className="flex min-h-11 items-center whitespace-nowrap rounded-lg bg-ink px-3 font-semibold sm:px-4 text-white transition-colors hover:bg-accent"
              >
                Hire me
              </Link>
            </nav>
          </header>

          <main>{children}</main>

          <footer id="contact" className="mt-24 mb-8 rounded-lg bg-ink px-6 py-12 text-white sm:p-14">
            <h2 className="max-w-[18ch] text-4xl leading-tight sm:text-5xl">Have something you want built?</h2>
            <p className="mt-5 max-w-[52ch] text-lg text-white/85">
              Send me a short description of the problem and the data you have. I’ll tell you honestly whether I can help.
            </p>
            <p className="mt-8">
              <a
                className="inline-flex min-h-12 items-center rounded-lg bg-white px-6 font-semibold text-ink transition-colors hover:bg-grid focus-visible:outline-white"
                href={mailto}
              >
                {profile.contact.emails[0]}
              </a>
            </p>
            <p className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
              {[
                ["LinkedIn", profile.socials.linkedin],
                ["GitHub", profile.socials.github],
                ["Résumé", profile.socials.resume],
              ].map(([label, href]) => (
                <a key={label} href={href} className="underline underline-offset-4 hover:no-underline focus-visible:outline-white">{label}</a>
              ))}
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
