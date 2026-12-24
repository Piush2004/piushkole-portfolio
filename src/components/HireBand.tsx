import Link from "next/link";

export default function HireBand() {
  return (
    <section className="graph-paper mt-28 rounded-lg px-6 py-12 sm:p-14">
      <h2 className="max-w-[18ch] text-4xl leading-tight sm:text-5xl">Have something you want built?</h2>
      <p className="mt-5 max-w-[52ch] text-lg text-muted">
        Tell me about the problem and the data you have. I’ll tell you honestly whether I can help.
      </p>
      <p className="mt-8"><Link className="button button-primary" href="/contact">Get in touch</Link></p>
    </section>
  );
}
