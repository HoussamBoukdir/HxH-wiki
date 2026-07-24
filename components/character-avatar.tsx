import { nenColorHex } from "@/lib/utils";
import type { NenType } from "@/types";

interface CharacterAvatarProps {
  name: string;
  nenType: NenType;
  className?: string;
}

function initials(name: string) {
  return name
    .split(" ")
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/**
 * A generated hexagonal portrait placeholder, color-coded by Nen type.
 * Used in place of licensed character artwork.
 */
export function CharacterAvatar({ name, nenType, className }: CharacterAvatarProps) {
  const color = nenColorHex(nenType);
  const id = name.replace(/\s+/g, "-").toLowerCase();

  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={name}>
      <defs>
        <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor="#090B0D" stopOpacity="0.95" />
        </linearGradient>
        <clipPath id={`clip-${id}`}>
          <polygon points="100,4 190,52 190,148 100,196 10,148 10,52" />
        </clipPath>
      </defs>
      <g clipPath={`url(#clip-${id})`}>
        <rect width="200" height="200" fill="url(#grad-${id})" />
        <rect width="200" height="200" fill={`url(#grad-${id})`} />
        <circle cx="100" cy="100" r="90" fill="none" stroke={color} strokeOpacity="0.15" strokeWidth="40" />
        <text
          x="100"
          y="112"
          textAnchor="middle"
          fontSize="52"
          fontFamily="var(--font-display)"
          fill={color}
          opacity="0.9"
        >
          {initials(name)}
        </text>
      </g>
      <polygon
        points="100,4 190,52 190,148 100,196 10,148 10,52"
        fill="none"
        stroke={color}
        strokeOpacity="0.5"
        strokeWidth="2"
      />
    </svg>
  );
}
