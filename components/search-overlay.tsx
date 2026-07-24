"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { characters } from "@/data/characters";
import { arcs } from "@/data/arcs";
import { organizations } from "@/data/organizations";
import { nenCategories } from "@/data/nen";
import { NenBadge } from "@/components/nen-badge";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

type Result = {
  slug: string;
  href: string;
  title: string;
  subtitle: string;
  kind: "Character" | "Arc" | "Organization" | "Nen";
  nenType?: string;
};

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const results: Result[] = useMemo(() => {
    const all: Result[] = [
      ...characters.map((c) => ({
        slug: c.slug,
        href: `/characters/${c.slug}`,
        title: c.name,
        subtitle: c.tagline,
        kind: "Character" as const,
        nenType: c.nenType,
      })),
      ...arcs.map((a) => ({
        slug: a.slug,
        href: `/arcs/${a.slug}`,
        title: a.title,
        subtitle: a.summary,
        kind: "Arc" as const,
      })),
      ...organizations.map((o) => ({
        slug: o.slug,
        href: `/organizations/${o.slug}`,
        title: o.name,
        subtitle: o.description,
        kind: "Organization" as const,
      })),
      ...nenCategories.map((n) => ({
        slug: n.type.toLowerCase(),
        href: `/nen#${n.type.toLowerCase()}`,
        title: n.title,
        subtitle: n.description,
        kind: "Nen" as const,
      })),
    ];
    if (!query.trim()) return all.slice(0, 8);
    const q = query.toLowerCase();
    return all.filter(
      (r) => r.title.toLowerCase().includes(q) || r.subtitle.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 backdrop-blur-sm px-4 pt-[10vh]"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-base-border bg-base-surface shadow-card"
          >
            <div className="flex items-center gap-3 border-b border-base-border px-4 py-3.5">
              <Search size={18} className="text-ink-muted shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search characters, arcs, Nen abilities, organizations…"
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-faint outline-none"
              />
              <button onClick={onClose} aria-label="Close search" className="text-ink-muted hover:text-ink">
                <X size={18} />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto scrollbar-thin py-2">
              {results.length === 0 && (
                <p className="px-4 py-8 text-center text-sm text-ink-faint">
                  No results for &ldquo;{query}&rdquo;.
                </p>
              )}
              {results.map((r) => (
                <Link
                  key={`${r.kind}-${r.slug}`}
                  href={r.href}
                  onClick={onClose}
                  className="flex items-start justify-between gap-3 px-4 py-3 transition-colors hover:bg-base-elevated"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-display text-sm text-ink">{r.title}</span>
                      <span className="text-[10px] uppercase tracking-wider text-ink-faint font-mono">
                        {r.kind}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-ink-muted">{r.subtitle}</p>
                  </div>
                  {r.nenType && <NenBadge type={r.nenType as never} className="shrink-0" />}
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
