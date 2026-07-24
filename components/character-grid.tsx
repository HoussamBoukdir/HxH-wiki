"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CharacterCard } from "@/components/character-card";
import type { Character, NenType } from "@/types";
import { cn, nenColorHex } from "@/lib/utils";

const nenFilters: (NenType | "All")[] = [
  "All",
  "Enhancer",
  "Transmuter",
  "Conjurer",
  "Manipulator",
  "Emitter",
  "Specialist",
];

export function CharacterGrid({ characters }: { characters: Character[] }) {
  const [query, setQuery] = useState("");
  const [nenFilter, setNenFilter] = useState<NenType | "All">("All");
  const [statusFilter, setStatusFilter] = useState<"All" | "Alive" | "Deceased">("All");

  const filtered = useMemo(() => {
    return characters.filter((c) => {
      const matchesQuery =
        !query.trim() ||
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.tagline.toLowerCase().includes(query.toLowerCase());
      const matchesNen = nenFilter === "All" || c.nenType === nenFilter;
      const matchesStatus = statusFilter === "All" || c.status === statusFilter;
      return matchesQuery && matchesNen && matchesStatus;
    });
  }, [characters, query, nenFilter, statusFilter]);

  return (
    <div>
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-faint" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name…"
            className="w-full rounded-full border border-base-border bg-base-surface py-3 pl-11 pr-4 text-sm text-ink placeholder:text-ink-faint outline-none transition-colors focus:border-hunter/50"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {nenFilters.map((f) => {
            const active = nenFilter === f;
            const color = f === "All" ? "#2FBE84" : nenColorHex(f);
            return (
              <button
                key={f}
                onClick={() => setNenFilter(f)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider transition-all",
                  active ? "text-base" : "text-ink-muted hover:text-ink"
                )}
                style={{
                  borderColor: active ? color : undefined,
                  backgroundColor: active ? color : "transparent",
                }}
              >
                {f}
              </button>
            );
          })}
          <div className="mx-1 my-auto h-4 w-px bg-base-border" />
          {(["All", "Alive", "Deceased"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider transition-all",
                statusFilter === s
                  ? "border-license/60 bg-license/15 text-license-light"
                  : "border-base-border text-ink-muted hover:text-ink"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-6 text-xs font-mono uppercase tracking-wider text-ink-faint">
        {filtered.length} {filtered.length === 1 ? "result" : "results"}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((c, i) => (
          <CharacterCard key={c.slug} character={c} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl2 border border-dashed border-base-border py-20 text-center">
          <p className="text-ink-muted">No Hunters match your search.</p>
        </div>
      )}
    </div>
  );
}
