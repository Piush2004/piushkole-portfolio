export default function PageHeader({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <header className="rise pt-16 pb-12 sm:pt-24 sm:pb-16">
      <h1 className="max-w-[20ch] text-5xl leading-[1.04] tracking-[-0.03em] sm:text-6xl">{title}</h1>
      <p className="mt-5 max-w-[58ch] text-lg text-muted">{children}</p>
    </header>
  );
}
