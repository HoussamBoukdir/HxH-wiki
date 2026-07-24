import type { Metadata } from "next";
import { CharacterGrid } from "@/components/character-grid";
import { characters } from "@/data/characters";

export const metadata: Metadata = {
  title: "Characters",
  description: "Browse every cataloged character from Hunter x Hunter, filterable by Nen type and status.",
};

export default function CharactersPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-hunter-light">
          Archive
        </p>
        <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">Characters</h1>
        <p className="mt-3 max-w-2xl text-ink-muted">
          Every Hunter, assassin, magician, and monster cataloged with occupation,
          Nen affinity, and known techniques.
        </p>
      </div>
      <CharacterGrid characters={characters} />
    </div>
  );
}
