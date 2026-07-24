import type { Metadata } from "next";
import Link from "next/link";
import { arcs } from "@/data/arcs";
import { ScrollReveal } from "@/components/scroll-reveal";

export const metadata: Metadata = {
  title: "Story Arcs",
  description: "A chronological guide to every major story arc in Hunter x Hunter.",
};

export default function ArcsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-hunter-light">
        Timeline
      </p>
      <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Story Arcs</h1>
      <p className="mt-3 max-w-2xl text-ink-muted">
        Follow the chronological path of the series, from the Hunter Exam to the
        political maneuvering of the Chairman Election.
      </p>

      <div className="relative mt-12 space-y-8 border-l border-base-border pl-8">
        {arcs.map((arc, i) => (
          <ScrollReveal key={arc.slug} delay={i * 0.05}>
            <div className="relative">
              <span className="absolute -left-[38px] top-1.5 h-3 w-3 rounded-full border-2 border-hunter bg-base" />
              <Link
                href={`/arcs/${arc.slug}`}
                className="group block rounded-xl2 border border-base-border bg-base-surface p-6 transition-all hover:-translate-y-0.5 hover:border-hunter/40"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs text-ink-faint">
                    Arc {String(arc.order).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-xs text-ink-faint">Ch. {arc.chapters}</span>
                </div>
                <h2 className="mt-2 font-display text-xl text-ink group-hover:text-hunter-light transition-colors">
                  {arc.title}
                </h2>
                <p className="mt-1 text-xs text-ink-faint">{arc.japaneseTitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{arc.summary}</p>
              </Link>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
