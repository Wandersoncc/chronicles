/**
 * Hand-drawn-style fantasy map art. All original SVG — coastlines, a forest,
 * mountains, a river and winding roads linking the five regions. Decorative
 * (aria-hidden); the interactive markers live in a separate layer.
 */
export function MapArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 700"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="mapParchment" cx="50%" cy="45%" r="75%">
          <stop offset="0%" stopColor="#efe2c2" />
          <stop offset="70%" stopColor="#e3d2ab" />
          <stop offset="100%" stopColor="#cdb98c" />
        </radialGradient>
        <filter id="mapRough">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="2" seed="7" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="6" />
        </filter>
        <pattern id="sea" width="36" height="18" patternUnits="userSpaceOnUse">
          <path d="M0 9 Q9 2 18 9 T36 9" fill="none" stroke="#9fae7d" strokeWidth="0.8" opacity="0.5" />
        </pattern>
      </defs>

      {/* Parchment base */}
      <rect width="1000" height="700" fill="url(#mapParchment)" />
      <rect width="1000" height="700" fill="url(#sea)" opacity="0.25" />

      {/* Landmass */}
      <g filter="url(#mapRough)">
        <path
          d="M120 140 C200 90 340 100 430 130 C520 90 640 95 720 140 C820 120 900 180 900 280
             C930 360 880 470 820 520 C760 600 640 630 540 600 C440 640 300 620 220 560
             C120 520 80 420 110 330 C80 250 90 180 120 140 Z"
          fill="#d8c79c"
          stroke="#7a6a44"
          strokeWidth="3"
        />
        {/* Coastline inner shading */}
        <path
          d="M120 140 C200 90 340 100 430 130 C520 90 640 95 720 140 C820 120 900 180 900 280
             C930 360 880 470 820 520 C760 600 640 630 540 600 C440 640 300 620 220 560
             C120 520 80 420 110 330 C80 250 90 180 120 140 Z"
          fill="none"
          stroke="#b8a578"
          strokeWidth="8"
          opacity="0.4"
        />
      </g>

      {/* Forest (near Origins, lower-left) */}
      <g fill="#5c7350" opacity="0.8">
        {Array.from({ length: 22 }).map((_, i) => {
          const cx = 170 + (i % 6) * 34 + (i % 2) * 10;
          const cy = 430 + Math.floor(i / 6) * 30;
          return (
            <g key={`t${i}`}>
              <polygon points={`${cx},${cy - 20} ${cx + 12},${cy + 6} ${cx - 12},${cy + 6}`} />
              <rect x={cx - 2} y={cy + 4} width="4" height="8" fill="#6b5a3f" />
            </g>
          );
        })}
      </g>

      {/* Mountains (toward Academy, upper-mid) */}
      <g stroke="#6a5a3c" strokeWidth="2" fill="#c3b488">
        {[
          [520, 150],
          [575, 175],
          [630, 150],
        ].map(([mx, my], i) => (
          <g key={`m${i}`}>
            <polygon points={`${mx},${my} ${mx + 48},${my + 70} ${mx - 48},${my + 70}`} />
            <polygon
              points={`${mx},${my} ${mx + 18},${my + 26} ${mx - 18},${my + 26}`}
              fill="#f4ebd7"
              stroke="none"
            />
          </g>
        ))}
      </g>

      {/* River */}
      <path
        d="M470 160 C500 240 430 300 470 380 C510 450 440 520 480 600"
        fill="none"
        stroke="#8fb0c3"
        strokeWidth="6"
        opacity="0.7"
        strokeLinecap="round"
      />

      {/* Winding roads between regions (dotted) */}
      <path
        d="M240 450 C340 420 380 320 460 300 C560 280 620 380 680 410 C740 300 780 240 820 230"
        fill="none"
        stroke="#7a6a44"
        strokeWidth="2.5"
        strokeDasharray="2 9"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M460 300 C500 240 540 180 580 160"
        fill="none"
        stroke="#7a6a44"
        strokeWidth="2.5"
        strokeDasharray="2 9"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Compass rose */}
      <g transform="translate(860 560)" opacity="0.85">
        <circle r="34" fill="none" stroke="#7a6a44" strokeWidth="1.5" />
        <circle r="26" fill="none" stroke="#7a6a44" strokeWidth="0.8" />
        <polygon points="0,-34 6,0 0,34 -6,0" fill="#9c8149" />
        <polygon points="-34,0 0,6 34,0 0,-6" fill="#b8a578" />
        <text x="0" y="-38" textAnchor="middle" fontSize="12" fill="#6a5a3c" fontFamily="serif">
          N
        </text>
      </g>

      {/* Sea monster flourish */}
      <path
        d="M120 620 q10 -16 24 0 q10 -16 24 0 q10 -16 24 0"
        fill="none"
        stroke="#7a6a44"
        strokeWidth="1.5"
        opacity="0.5"
      />
    </svg>
  );
}
