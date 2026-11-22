import type { Project } from "@/content/types";

/**
 * A small painted scene inset into a book cover, echoing the illustrated
 * bindings on the shelf (ruins, oak, ship, mountain, castle, bridge, moon,
 * windmill). Pure SVG, aged-canvas palette. Decorative.
 */
export function CoverArt({
  scene = "castle",
  className = "",
}: {
  scene?: NonNullable<Project["coverScene"]>;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 100 130" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d9c7a0" />
          <stop offset="60%" stopColor="#c7b184" />
          <stop offset="100%" stopColor="#a98f5f" />
        </linearGradient>
      </defs>
      <rect width="100" height="130" fill="url(#sky)" />
      <g stroke="#3a2c1a" strokeWidth="0.8" fill="#4a3a24" opacity="0.92">
        {scene === "mountain" && (
          <>
            <polygon points="10,95 40,45 60,95" fill="#6b5c40" />
            <polygon points="40,45 47,60 33,60" fill="#efe6d0" stroke="none" />
            <polygon points="45,95 72,55 92,95" fill="#5a4c34" />
            <polygon points="72,55 78,68 66,68" fill="#efe6d0" stroke="none" />
          </>
        )}
        {scene === "ship" && (
          <>
            <path d="M0 96 q25 -6 50 0 t50 0 v34 H0 Z" fill="#54606b" stroke="none" />
            <path d="M35 96 q15 8 30 0 Z" fill="#3a2c1a" />
            <line x1="50" y1="96" x2="50" y2="55" />
            <path d="M50 58 q16 8 0 20 Z" fill="#d9c7a0" />
            <path d="M50 58 q-14 7 0 16 Z" fill="#c7b184" />
          </>
        )}
        {scene === "oak" && (
          <>
            <rect x="46" y="70" width="8" height="40" fill="#5a4328" stroke="none" />
            <circle cx="50" cy="55" r="28" fill="#3f5a3b" stroke="#24381f" />
            <circle cx="33" cy="62" r="14" fill="#47643f" stroke="#24381f" />
            <circle cx="68" cy="62" r="14" fill="#47643f" stroke="#24381f" />
          </>
        )}
        {scene === "ruins" && (
          <>
            <rect x="18" y="50" width="10" height="60" />
            <rect x="44" y="40" width="10" height="70" />
            <rect x="70" y="56" width="10" height="54" />
            <rect x="14" y="44" width="44" height="7" />
          </>
        )}
        {scene === "castle" && (
          <>
            <rect x="30" y="55" width="40" height="55" fill="#6b5c40" />
            <rect x="24" y="45" width="12" height="65" fill="#5a4c34" />
            <rect x="64" y="45" width="12" height="65" fill="#5a4c34" />
            {[26, 32, 66, 72].map((x) => (
              <rect key={x} x={x} y="40" width="4" height="6" />
            ))}
            <polygon points="30,45 36,32 42,45" fill="#7a2f2f" stroke="none" />
          </>
        )}
        {scene === "bridge" && (
          <>
            <path d="M5 80 h90 M5 80 v30 M95 80 v30" />
            <path d="M15 80 a12 12 0 0 1 24 0 M39 80 a12 12 0 0 1 24 0 M63 80 a12 12 0 0 1 24 0"
              fill="none" />
          </>
        )}
        {scene === "moon" && (
          <>
            <circle cx="66" cy="38" r="15" fill="#e9e0c4" stroke="#b8a878" />
            <path d="M0 100 q25 -10 50 0 t50 0 v30 H0 Z" fill="#2b3550" stroke="none" />
          </>
        )}
        {scene === "windmill" && (
          <>
            <polygon points="40,110 60,110 55,60 45,60" fill="#7a6240" />
            <circle cx="50" cy="58" r="3" />
            <g stroke="#3a2c1a" strokeWidth="2">
              <line x1="50" y1="58" x2="50" y2="34" />
              <line x1="50" y1="58" x2="74" y2="58" />
              <line x1="50" y1="58" x2="50" y2="82" />
              <line x1="50" y1="58" x2="26" y2="58" />
            </g>
          </>
        )}
      </g>
      {/* aged varnish vignette */}
      <rect width="100" height="130" fill="none" />
      <rect width="100" height="130"
        style={{ fill: "url(#vig)" }} />
      <radialGradient id="vig" cx="50%" cy="45%" r="70%">
        <stop offset="55%" stopColor="rgba(0,0,0,0)" />
        <stop offset="100%" stopColor="rgba(40,26,10,0.5)" />
      </radialGradient>
    </svg>
  );
}
