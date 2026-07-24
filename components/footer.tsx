import Link from "next/link";
import { HunterBadge } from "@/components/hunter-badge";

export function Footer() {
  return (
    <footer className="border-t border-base-border bg-base-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="flex items-center gap-2">
            <HunterBadge size={24} className="text-hunter-light" />
            <span className="font-display text-base text-ink">
              HUNTER<span className="text-hunter-light">WIKI</span>
            </span>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            <FooterCol
              title="Explore"
              links={[
                { href: "/characters", label: "Characters" },
                { href: "/arcs", label: "Story Arcs" },
                { href: "/nen", label: "Nen System" },
                { href: "/organizations", label: "Organizations" },
              ]}
            />
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-base-border pt-6 text-xs text-ink-faint md:flex-row md:items-center md:justify-between">
          <p>
            Hunter Wiki is an unofficial, fan-made encyclopedia. Hunter × Hunter is
            created by Yoshihiro Togashi.
          </p>
          <p>Built with Next.js, TypeScript &amp; Framer Motion.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <h4 className="font-display text-xs uppercase tracking-wider text-ink-muted">
        {title}
      </h4>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-sm text-ink-faint hover:text-hunter-light transition-colors">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
