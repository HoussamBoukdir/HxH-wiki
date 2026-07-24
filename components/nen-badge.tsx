import { cn, nenColorHex } from "@/lib/utils";
import type { NenType } from "@/types";

export function NenBadge({ type, className }: { type: NenType; className?: string }) {
  const color = nenColorHex(type);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-mono uppercase tracking-wider",
        className
      )}
      style={{
        color,
        borderColor: `${color}73`,
        backgroundColor: `${color}1F`,
      }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
      {type}
    </span>
  );
}
