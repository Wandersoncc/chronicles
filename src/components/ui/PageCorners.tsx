/**
 * Delicate illustrated corner flourishes for pages (filigree vine scrolls).
 * Pure SVG line-art — crisp at any size, no raster texture. Placed at the four
 * corners of a page; decorative only.
 */
export function PageCorners({
  color = "#b08a3e",
  inset = "10px",
  size = 46,
  opacity = 0.85,
}: {
  color?: string;
  inset?: string;
  size?: number;
  opacity?: number;
}) {
  const corner = (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden>
      <path
        d="M2 2 L18 2 M2 2 L2 18 M2 2 C14 4 20 10 22 22 M10 2 C10 8 7 11 2 11"
        stroke={color}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M22 22 C22 15 26 12 31 13 C28 15 28 19 31 20 C34 17 33 12 29 11"
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="22" cy="22" r="1.4" fill={color} />
    </svg>
  );
  return (
    <div className="pointer-events-none absolute inset-0" style={{ opacity }} aria-hidden>
      <span className="absolute" style={{ top: inset, left: inset }}>{corner}</span>
      <span className="absolute" style={{ top: inset, right: inset, transform: "scaleX(-1)" }}>{corner}</span>
      <span className="absolute" style={{ bottom: inset, left: inset, transform: "scaleY(-1)" }}>{corner}</span>
      <span className="absolute" style={{ bottom: inset, right: inset, transform: "scale(-1,-1)" }}>{corner}</span>
    </div>
  );
}
