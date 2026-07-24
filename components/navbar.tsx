"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search } from "lucide-react";
import { HunterBadge } from "@/components/hunter-badge";
import { SearchOverlay } from "@/components/search-overlay";
import { cn } from "@/lib/utils";

const links = [
  { href: "/characters", label: "Characters" },
  { href: "/arcs", label: "Arcs" },
  { href: "/nen", label: "Nen" },
  { href: "/organizations", label: "Organizations" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-colors duration-300",
          scrolled
            ? "bg-base/85 backdrop-blur-md border-b border-base-border"
            : "bg-transparent border-b border-transparent"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 group">
            <HunterBadge
              size={28}
              className="text-hunter-light transition-transform duration-300 group-hover:rotate-90"
            />
            <span className="font-display text-lg tracking-wide text-ink">
              HUNTER<span className="text-hunter-light">WIKI</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink group"
              >
                {link.label}
                <span className="absolute inset-x-4 -bottom-px h-px scale-x-0 bg-hunter-light transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 rounded-full border border-base-border bg-base-surface px-3.5 py-2 text-sm text-ink-muted transition-colors hover:border-hunter/50 hover:text-ink"
              aria-label="Search the wiki"
            >
              <Search size={15} />
              <span className="hidden sm:inline">Search…</span>
            </button>
            <button
              className="md:hidden rounded-lg p-2 text-ink-muted hover:text-ink"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden border-t border-base-border bg-base-surface"
            >
              <div className="flex flex-col px-4 py-3">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md px-3 py-3 text-sm font-medium text-ink-muted hover:bg-base-elevated hover:text-ink"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
