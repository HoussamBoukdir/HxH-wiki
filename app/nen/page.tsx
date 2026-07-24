import type { Metadata } from "next";
import { nenCategories } from "@/data/nen";
import { HunterBadge } from "@/components/hunter-badge";
import { ScrollReveal } from "@/components/scroll-reveal";

export const metadata: Metadata = {
  title: "The Nen System",
  description: "An overview of Nen, the aura-based power system of Hunter x Hunter, and its six core categories.",
};

export default function NenPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-hunter-light">
        Power System
      </p>
      <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Nen</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-ink-muted">
        Nen is the ability to sense and manipulate one&apos;s own life energy, or
        aura. Practitioners fall along a spectrum of six categories based on
        their natural aptitude, determined through the Water Divination test.
        Every character&apos;s abilities are shaped, and often restricted, by
        which category they lean toward.
      </p>

      <div className="mt-12 space-y-6">
        {nenCategories.map((n, i) => (
          <ScrollReveal key={n.type} delay={i * 0.05}>
            <div
              id={n.type.toLowerCase()}
              className="scroll-mt-24 rounded-xl2 border border-base-border bg-base-surface p-6 sm:p-8"
            >
              <div className="flex items-center gap-3">
                <HunterBadge size={32} style={{ color: colorFor(n.color) }} />
                <h2 className="font-display text-2xl" style={{ color: colorFor(n.color) }}>
                  {n.title}
                </h2>
              </div>
              <p className="mt-4 leading-relaxed text-ink-muted">{n.description}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {n.traits.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-base-border px-3 py-1 text-xs text-ink-muted"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}

function colorFor(token: string) {
  const map: Record<string, string> = {
    "nen-enhancer": "#E0473A",
    "nen-transmuter": "#B14FE0",
    "nen-conjurer": "#3C8FD0",
    "nen-manipulator": "#35B37E",
    "nen-emitter": "#E0972C",
    "nen-specialist": "#D63C8C",
  };
  return map[token] ?? "#2FBE84";
}
