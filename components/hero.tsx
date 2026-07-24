"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Search } from "lucide-react";
import { HunterBadge } from "@/components/hunter-badge";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-base-border">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-hunter/10 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-[400px] w-[400px] rounded-full bg-aura/10 blur-[100px]" />
        <div className="absolute inset-0 bg-hexes bg-[length:60px_104px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-20 text-center sm:px-6 sm:pt-28 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center"
        >
          <HunterBadge size={64} className="text-hunter-light animate-pulse-slow" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-mono text-xs uppercase tracking-[0.3em] text-hunter-light"
        >
          Hunter Association Archive
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-4 max-w-3xl text-balance font-display text-4xl font-semibold leading-tight text-ink sm:text-6xl"
        >
          Everything a Hunter needs to know about the world of{" "}
          <span className="text-hunter-light">Hunter × Hunter</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mx-auto mt-5 max-w-xl text-balance text-base text-ink-muted sm:text-lg"
        >
          Characters, Nen abilities, story arcs, and organizations — cataloged
          in one place, from Whale Island to the Dark Continent.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/characters"
            className="group inline-flex items-center gap-2 rounded-full bg-hunter px-6 py-3 text-sm font-medium text-white shadow-glow shadow-hunter/30 transition-all hover:bg-hunter-light"
          >
            Browse Characters
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="/nen"
            className="inline-flex items-center gap-2 rounded-full border border-base-border bg-base-surface px-6 py-3 text-sm font-medium text-ink-muted transition-colors hover:border-hunter/40 hover:text-ink"
          >
            <Search size={15} />
            Explore the Nen System
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
