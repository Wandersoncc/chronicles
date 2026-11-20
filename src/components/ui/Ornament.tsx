/**
 * Ornamental SVG flourishes — hand-drawn-feeling medieval corners and
 * dividers. Pure SVG, scalable, and decorative (aria-hidden).
 */

export function CornerFlourish({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={className}
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path
        d="M4 76 C4 40 4 20 24 8 C30 4 44 4 48 10 C52 16 44 24 36 22 C28 20 28 10 36 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M4 76 C20 76 40 70 52 52"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="36" cy="14" r="2" fill="currentColor" />
    </svg>
  );
}

export function Divider({
  className = "",
  label,
}: {
  className?: string;
  label?: string;
}) {
  return (
    <div className={`divider-ornament ${className}`} role="separator">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path
          d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z"
          fill="currentColor"
          opacity="0.9"
        />
      </svg>
      {label ? (
        <span className="font-[family-name:var(--font-display)] text-sm tracking-[0.3em] uppercase">
          {label}
        </span>
      ) : null}
      {label ? (
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
          <path
            d="M12 2 L14 10 L22 12 L14 14 L12 22 L10 14 L2 12 L10 10 Z"
            fill="currentColor"
            opacity="0.9"
          />
        </svg>
      ) : null}
    </div>
  );
}

/** A framed container with ornamental corners. */
export function OrnateFrame({
  children,
  className = "",
  tone = "gold",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "gold" | "parchment";
}) {
  const color = tone === "gold" ? "text-[var(--color-gold-aged)]" : "text-[var(--color-wood)]";
  return (
    <div className={`relative ${className}`}>
      <span className={`pointer-events-none absolute -top-2 -left-2 h-10 w-10 ${color}`}>
        <CornerFlourish className="h-full w-full" />
      </span>
      <span className={`pointer-events-none absolute -top-2 -right-2 h-10 w-10 ${color}`}>
        <CornerFlourish className="h-full w-full" flip />
      </span>
      <span
        className={`pointer-events-none absolute -bottom-2 -left-2 h-10 w-10 ${color}`}
        style={{ transform: "scaleY(-1)" }}
      >
        <CornerFlourish className="h-full w-full" />
      </span>
      <span
        className={`pointer-events-none absolute -bottom-2 -right-2 h-10 w-10 ${color}`}
        style={{ transform: "scale(-1,-1)" }}
      >
        <CornerFlourish className="h-full w-full" />
      </span>
      {children}
    </div>
  );
}
