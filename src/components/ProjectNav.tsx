import Link from "next/link";

export default function ProjectNav({ id, current }: { id: string; current: "overview" | "how" }) {
  const items = [
    ["overview", "Overview and results", `/projects/${id}`],
    ["how", "How it works", `/projects/${id}/how-it-works`],
  ];
  return (
    <nav aria-label="Project pages" className="mt-9 flex gap-6 border-b border-line">
      {items.map(([key, label, href]) => (
        <Link
          key={key}
          href={href}
          aria-current={key === current ? "page" : undefined}
          className={`-mb-px flex min-h-11 items-center border-b-2 ${key === current ? "border-accent font-semibold text-accent" : "border-transparent text-muted hover:text-ink"}`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
