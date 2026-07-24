import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { characters, getCharacterBySlug } from "@/data/characters";
import { CharacterAvatar } from "@/components/character-avatar";
import { NenBadge } from "@/components/nen-badge";
import { ScrollReveal } from "@/components/scroll-reveal";
import { nenColorHex } from "@/lib/utils";

export function generateStaticParams() {
  return characters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const character = getCharacterBySlug(slug);
  if (!character) return {};
  return {
    title: character.name,
    description: character.tagline,
  };
}

export default async function CharacterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const character = getCharacterBySlug(slug);
  if (!character) notFound();

  const color = nenColorHex(character.nenType);

  const stats: [string, string | undefined][] = [
    ["Status", character.status],
    ["Age", character.age],
    ["Height", character.height],
    ["Weight", character.weight],
    ["Birthday", character.birthday],
    ["Blood Type", character.bloodType],
    ["Manga Debut", character.mangaDebut],
    ["Anime Debut", character.animeDebut],
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-8 flex items-center gap-1.5 text-xs text-ink-faint">
        <Link href="/characters" className="hover:text-ink-muted">
          Characters
        </Link>
        <ChevronRight size={12} />
        <span className="text-ink-muted">{character.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
        <div>
          <div className="sticky top-24">
            <div
              className="overflow-hidden rounded-xl2 border"
              style={{ borderColor: `${color}40` }}
            >
              <CharacterAvatar name={character.name} nenType={character.nenType} className="w-full" />
            </div>

            <div className="mt-6 rounded-xl2 border border-base-border bg-base-surface p-5">
              <h3 className="font-display text-sm uppercase tracking-wider text-ink-muted">
                Profile
              </h3>
              <dl className="mt-4 space-y-3">
                {stats
                  .filter(([, v]) => v)
                  .map(([label, value]) => (
                    <div key={label} className="flex items-center justify-between gap-4 text-sm">
                      <dt className="text-ink-faint">{label}</dt>
                      <dd className="text-right font-mono text-ink">{value}</dd>
                    </div>
                  ))}
              </dl>
            </div>

            {character.voiceActors.length > 0 && (
              <div className="mt-4 rounded-xl2 border border-base-border bg-base-surface p-5">
                <h3 className="font-display text-sm uppercase tracking-wider text-ink-muted">
                  Voice Actors
                </h3>
                <dl className="mt-4 space-y-3">
                  {character.voiceActors.map((va) => (
                    <div key={va.language} className="flex items-center justify-between gap-4 text-sm">
                      <dt className="text-ink-faint">{va.language}</dt>
                      <dd className="text-right text-ink">{va.name}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        </div>

        <div>
          <ScrollReveal>
            <p className="font-mono text-xs" style={{ color }}>
              {character.japaneseName} {character.romaji && `· ${character.romaji}`}
            </p>
            <h1 className="mt-1 font-display text-4xl text-ink sm:text-5xl">
              {character.name}
            </h1>
            <p className="mt-3 text-lg text-ink-muted">{character.tagline}</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <NenBadge type={character.nenType} />
              {character.occupation.map((o) => (
                <span
                  key={o}
                  className="rounded-full border border-base-border px-2.5 py-1 text-xs text-ink-muted"
                >
                  {o}
                </span>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.05} className="mt-8">
            <h2 className="font-display text-xl text-ink">Overview</h2>
            <p className="mt-3 leading-relaxed text-ink-muted">{character.description}</p>
          </ScrollReveal>

          {character.abilities.length > 0 && (
            <ScrollReveal delay={0.1} className="mt-8">
              <h2 className="font-display text-xl text-ink">Abilities</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {character.abilities.map((a) => (
                  <li
                    key={a}
                    className="flex items-start gap-2 rounded-lg border border-base-border bg-base-surface px-3.5 py-2.5 text-sm text-ink-muted"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: color }}
                    />
                    {a}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          )}

          {character.techniques.length > 0 && (
            <ScrollReveal delay={0.15} className="mt-8">
              <h2 className="font-display text-xl text-ink">Techniques</h2>
              <div className="mt-3 space-y-3">
                {character.techniques.map((t) => (
                  <div
                    key={t.name}
                    className="rounded-xl2 border border-base-border bg-base-surface p-5"
                  >
                    <h3 className="font-display text-base" style={{ color }}>
                      {t.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {t.description}
                    </p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          )}

          {character.relationships.length > 0 && (
            <ScrollReveal delay={0.2} className="mt-8">
              <h2 className="font-display text-xl text-ink">Relationships</h2>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {character.relationships.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/characters/${r.slug}`}
                    className="flex items-center justify-between rounded-lg border border-base-border bg-base-surface px-3.5 py-2.5 text-sm transition-colors hover:border-hunter/40"
                  >
                    <span className="text-ink">{r.name}</span>
                    <span className="text-xs text-ink-faint">{r.relation}</span>
                  </Link>
                ))}
              </div>
            </ScrollReveal>
          )}

          {character.trivia.length > 0 && (
            <ScrollReveal delay={0.25} className="mt-8">
              <h2 className="font-display text-xl text-ink">Trivia</h2>
              <ul className="mt-3 space-y-2">
                {character.trivia.map((t) => (
                  <li key={t} className="flex gap-2 text-sm text-ink-muted">
                    <span className="text-ink-faint">—</span>
                    {t}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          )}
        </div>
      </div>
    </div>
  );
}
