import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Hero } from "@/components/hero";
import { CharacterCard } from "@/components/character-card";
import { ScrollReveal } from "@/components/scroll-reveal";
import { HunterBadge } from "@/components/hunter-badge";
import { getFeaturedCharacters } from "@/data/characters";
import { arcs } from "@/data/arcs";
import { nenCategories } from "@/data/nen";
import { nenColorHex } from "@/lib/utils";

export default function HomePage() {
  const featured = getFeaturedCharacters();

  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal className="flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-hunter-light">
              Featured
            </p>
            <h2 className="mt-2 font-display text-2xl text-ink sm:text-3xl">
              Core Cast
            </h2>
          </div>
          <Link
            href="/characters"
            className="hidden items-center gap-1.5 text-sm text-ink-muted hover:text-hunter-light sm:flex"
          >
            View all <ArrowRight size={14} />
          </Link>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {featured.map((c, i) => (
            <CharacterCard key={c.slug} character={c} index={i} />
          ))}
        </div>
      </section>

      <section className="border-y border-base-border bg-base-surface">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-hunter-light">
              Story
            </p>
            <h2 className="mt-2 font-display text-2xl text-ink sm:text-3xl">
              Arcs of the Journey
            </h2>
          </ScrollReveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {arcs.map((arc, i) => (
              <ScrollReveal key={arc.slug} delay={i * 0.05}>
                <Link
                  href={`/arcs/${arc.slug}`}
                  className="group flex h-full flex-col rounded-xl2 border border-base-border bg-base p-6 transition-all hover:-translate-y-1 hover:border-hunter/40"
                >
                  <span className="font-mono text-xs text-ink-faint">
                    {String(arc.order).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-display text-lg text-ink group-hover:text-hunter-light transition-colors">
                    {arc.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-ink-muted">
                    {arc.summary}
                  </p>
                  <span className="mt-4 font-mono text-xs text-ink-faint">
                    Ch. {arc.chapters}
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-hunter-light">
            Power System
          </p>
          <h2 className="mt-2 font-display text-2xl text-ink sm:text-3xl">
            The Six Nen Categories
          </h2>
        </ScrollReveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {nenCategories.map((n, i) => {
            const color = nenColorHex(n.type);
            return (
              <ScrollReveal key={n.type} delay={i * 0.05}>
                <Link
                  href={`/nen#${n.type.toLowerCase()}`}
                  className="group flex h-full flex-col rounded-xl2 border border-base-border bg-base-surface p-6 transition-all hover:-translate-y-1"
                  style={{ borderColor: undefined }}
                >
                  <HunterBadge size={28} style={{ color }} />
                  <h3
                    className="mt-3 font-display text-lg transition-colors"
                    style={{ color }}
                  >
                    {n.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-ink-muted">
                    {n.description}
                  </p>
                </Link>
              </ScrollReveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
