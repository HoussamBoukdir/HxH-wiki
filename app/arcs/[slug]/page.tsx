import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { arcs, getArcBySlug } from "@/data/arcs";
import { ScrollReveal } from "@/components/scroll-reveal";

export function generateStaticParams() {
  return arcs.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const arc = getArcBySlug(slug);
  if (!arc) return {};
  return { title: arc.title, description: arc.summary };
}

export default async function ArcPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const arc = getArcBySlug(slug);
  if (!arc) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-8 flex items-center gap-1.5 text-xs text-ink-faint">
        <Link href="/arcs" className="hover:text-ink-muted">
          Arcs
        </Link>
        <ChevronRight size={12} />
        <span className="text-ink-muted">{arc.title}</span>
      </nav>

      <ScrollReveal>
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-hunter-light">
          Arc {String(arc.order).padStart(2, "0")} · {arc.japaneseTitle}
        </p>
        <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">{arc.title}</h1>
        <div className="mt-4 flex flex-wrap gap-4 text-xs font-mono text-ink-faint">
          <span>Chapters {arc.chapters}</span>
          <span>Episodes {arc.episodes}</span>
        </div>
        <p className="mt-6 leading-relaxed text-ink-muted">{arc.summary}</p>
      </ScrollReveal>

      <ScrollReveal delay={0.1} className="mt-10">
        <h2 className="font-display text-xl text-ink">Key Events</h2>
        <ul className="mt-4 space-y-3">
          {arc.keyEvents.map((e, i) => (
            <li key={e} className="flex gap-3 rounded-lg border border-base-border bg-base-surface p-4 text-sm text-ink-muted">
              <span className="font-mono text-hunter-light">{String(i + 1).padStart(2, "0")}</span>
              {e}
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </div>
  );
}
