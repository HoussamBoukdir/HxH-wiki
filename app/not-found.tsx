import Link from "next/link";
import { HunterBadge } from "@/components/hunter-badge";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <HunterBadge size={56} className="text-ink-faint animate-pulse-slow" />
      <h1 className="mt-6 font-display text-3xl text-ink">Page Not Found</h1>
      <p className="mt-2 max-w-sm text-ink-muted">
        This page wandered off the map — maybe into the Dark Continent.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-full bg-hunter px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-hunter-light"
      >
        Back to Home
      </Link>
    </div>
  );
}
