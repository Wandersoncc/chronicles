import * as si from "simple-icons";
import type { SimpleIcon } from "simple-icons";

/**
 * Renders a brand logo from simple-icons by slug (brand icons are allowed for
 * iconography). Falls back to a rune mark if a slug is unknown. `tone` chooses
 * the brand colour or a monochrome gold for a more unified, engraved look.
 */
export function TechGlyph({
  slug,
  className = "h-8 w-8",
  tone = "brand",
}: {
  slug: string;
  className?: string;
  tone?: "brand" | "gold";
}) {
  const key = "si" + slug.charAt(0).toUpperCase() + slug.slice(1);
  const icon = (si as unknown as Record<string, SimpleIcon>)[key];

  if (!icon) {
    return (
      <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
        <path d="M12 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />
      </svg>
    );
  }

  const color = tone === "gold" ? "var(--color-gold-aged)" : `#${icon.hex}`;
  return (
    <svg
      role="img"
      aria-label={icon.title}
      viewBox="0 0 24 24"
      className={className}
      fill={color}
    >
      <path d={icon.path} />
    </svg>
  );
}
