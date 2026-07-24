import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { organizations, getOrganizationBySlug } from "@/data/organizations";
import { characters } from "@/data/characters";
import { CharacterCard } from "@/components/character-card";
import { ScrollReveal } from "@/components/scroll-reveal";

export function generateStaticParams() {
  return organizations.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const org = getOrganizationBySlug(slug);
  if (!org) return {};
  return { title: org.name, description: org.description };
}

export default async function OrganizationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const org = getOrganizationBySlug(slug);
  if (!org) notFound();

  const memberCharacters = characters.filter((c) =>
    c.affiliations.some((a) => a.slug === org.slug)
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-8 flex items-center gap-1.5 text-xs text-ink-faint">
        <Link href="/organizations" className="hover:text-ink-muted">
          Organizations
        </Link>
        <ChevronRight size={12} />
        <span className="text-ink-muted">{org.name}</span>
      </nav>

      <ScrollReveal>
        {org.japaneseName && (
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-hunter-light">
            {org.japaneseName}
          </p>
        )}
        <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">{org.name}</h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-muted">{org.description}</p>
      </ScrollReveal>

      {memberCharacters.length > 0 && (
        <ScrollReveal delay={0.1} className="mt-12">
          <h2 className="font-display text-xl text-ink">Known Members</h2>
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {memberCharacters.map((c, i) => (
              <CharacterCard key={c.slug} character={c} index={i} />
            ))}
          </div>
        </ScrollReveal>
      )}
    </div>
  );
}
