"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CharacterAvatar } from "@/components/character-avatar";
import { NenBadge } from "@/components/nen-badge";
import type { Character } from "@/types";

export function CharacterCard({ character, index = 0 }: { character: Character; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.4), ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/characters/${character.slug}`}
        className="group relative flex flex-col overflow-hidden rounded-xl2 border border-base-border bg-base-surface transition-all duration-300 hover:-translate-y-1 hover:border-hunter/40 hover:shadow-card"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-base-elevated">
          <CharacterAvatar
            name={character.name}
            nenType={character.nenType}
            className="h-full w-full transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-base-surface via-transparent to-transparent" />
          {character.status === "Deceased" && (
            <span className="absolute right-3 top-3 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-ink-muted backdrop-blur">
              Deceased
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2 p-4">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-base leading-tight text-ink group-hover:text-hunter-light transition-colors">
              {character.name}
            </h3>
          </div>
          <p className="line-clamp-2 text-xs text-ink-muted">{character.tagline}</p>
          <div className="mt-auto pt-2">
            <NenBadge type={character.nenType} />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
