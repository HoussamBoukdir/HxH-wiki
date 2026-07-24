import type { Metadata } from "next";
import Link from "next/link";
import { organizations } from "@/data/organizations";
import { ScrollReveal } from "@/components/scroll-reveal";

export const metadata: Metadata = {
  title: "Organizations",
  description: "Guilds, families, and factions of Hunter x Hunter, from the Hunter Association to the Phantom Troupe.",
};

export default function OrganizationsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-hunter-light">
        Factions
      </p>
      <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Organizations</h1>
      <p className="mt-3 max-w-2xl text-ink-muted">
        The guilds, families, and factions whose rivalries and alliances shape
        the world of Hunter x Hunter.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {organizations.map((o, i) => (
          <ScrollReveal key={o.slug} delay={i * 0.05}>
            <Link
              href={`/organizations/${o.slug}`}
              className="group flex h-full flex-col rounded-xl2 border border-base-border bg-base-surface p-6 transition-all hover:-translate-y-1 hover:border-hunter/40"
            >
              <h2 className="font-display text-xl text-ink group-hover:text-hunter-light transition-colors">
                {o.name}
              </h2>
              {o.japaneseName && (
                <p className="mt-0.5 text-xs text-ink-faint">{o.japaneseName}</p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{o.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {o.members.slice(0, 4).map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-base-border px-2.5 py-1 text-xs text-ink-faint"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
