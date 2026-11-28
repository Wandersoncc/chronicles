import * as si from "simple-icons";
import type { SimpleIcon } from "simple-icons";

/**
 * Renders a technology's own brand symbol (simple-icons, vector, high
 * definition) with no background support behind it. The silhouette itself is
 * finished: it keeps the brand colour, but a soft top-down specular gradient
 * and a faint inner light are applied directly to the glyph to give a subtle
 * metallic, ambient-lit quality. A drop-shadow adds depth so the mark reads as
 * an inlaid emblem rather than a flat icon. Distinctive colours are preserved —
 * nothing is flattened to monochrome gold.
 */
export function TechGlyph({
  slug,
  className = "h-10 w-10",
  lit = false,
}: {
  slug: string;
  className?: string;
  /** Brighten the specular finish while hovered/selected. */
  lit?: boolean;
}) {
  const key = "si" + slug.charAt(0).toUpperCase() + slug.slice(1);
  const icon = (si as unknown as Record<string, SimpleIcon>)[key];
  const id = `tg-${slug}`;

  const path =
    icon?.path ?? "M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"; // rune fallback
  const title = icon?.title ?? slug;

  // Near-black brand marks (Next.js, Express) vanish on the dark forge, so
  // lift them to a legible ivory/silver — their usual on-dark treatment —
  // while every other brand keeps its true colour.
  const brand = (() => {
    const hex = icon ? icon.hex : "c3a46a";
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    return lum < 40 ? "#e8e2d4" : `#${hex}`;
  })();

  return (
    <svg
      role="img"
      aria-label={title}
      viewBox="0 0 24 24"
      className={className}
      style={{
        filter: lit
          ? "drop-shadow(0 1px 1px rgba(0,0,0,0.5)) drop-shadow(0 0 7px rgba(255,235,190,0.55))"
          : "drop-shadow(0 1px 2px rgba(0,0,0,0.55))",
        transition: "filter 0.3s ease",
      }}
    >
      <defs>
        {/* specular sheen applied to the silhouette */}
        <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={lit ? 0.6 : 0.4} />
          <stop offset="38%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="62%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
        </linearGradient>
        <clipPath id={`${id}-clip`}>
          <path d={path} />
        </clipPath>
      </defs>

      {/* brand-colour base (preserves identity) */}
      <path d={path} fill={brand} />
      {/* metallic/ambient finish clipped to the exact silhouette */}
      <rect
        width="24"
        height="24"
        fill={`url(#${id}-sheen)`}
        clipPath={`url(#${id}-clip)`}
      />
    </svg>
  );
}
