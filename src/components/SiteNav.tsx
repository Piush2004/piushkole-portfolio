"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const pages = [
  ["Home", "/"],
  ["About", "/about"],
  ["Skills", "/skills"],
  ["Projects", "/projects"],
  ["Services", "/services"],
];

export default function SiteNav({ name }: { name: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-3 z-10 mt-3 rounded-xl border border-line bg-panel p-1.5 md:flex md:items-center md:justify-between md:pl-5">
      <div className="flex items-center justify-between pl-3 md:pl-0">
        <Link href="/" onClick={close} className="text-lg font-bold tracking-[-0.02em]">{name}</Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
          className="min-h-11 rounded-lg px-4 font-semibold hover:bg-raised md:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="site-menu" aria-label="Main" className={`${open ? "grid" : "hidden"} gap-1 pt-2 md:flex md:items-center md:pt-0`}>
        {pages.map(([label, href]) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={close}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center rounded-lg px-3.5 transition-colors ${active ? "bg-raised font-semibold text-accent" : "hover:bg-raised"}`}
            >
              {label}
            </Link>
          );
        })}
        <Link
          href="/contact"
          onClick={close}
          aria-current={pathname === "/contact" ? "page" : undefined}
          className="flex min-h-11 items-center justify-center rounded-lg bg-accent px-4 font-semibold text-page transition-colors hover:bg-[#ffe0a3] md:ml-1"
        >
          Hire me
        </Link>
      </nav>
    </header>
  );
}
