import { cn } from "@/lib/utils";

interface HunterBadgeProps {
  className?: string;
  size?: number;
  style?: React.CSSProperties;
}

/**
 * The recurring hexagonal "Hunter License" motif used as a signature
 * accent across cards, section markers, and loading states.
 */
export function HunterBadge({ className, size = 40, style }: HunterBadgeProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={cn("shrink-0", className)}
      style={style}
      aria-hidden="true"
    >
      <polygon
        points="50,4 93,27 93,73 50,96 7,73 7,27"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
      />
      <polygon
        points="50,22 78,37 78,63 50,78 22,63 22,37"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        opacity="0.5"
      />
      <circle cx="50" cy="50" r="6" fill="currentColor" />
    </svg>
  );
}
