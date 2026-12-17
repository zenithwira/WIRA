// @ts-nocheck

export function Logo({ tone = "dark", className = "h-9", compact = false }) {
  const o = tone === "light" ? "#FFFFFF" : "#0B1930",
    h = "#1479E8";
  return (
    <svg
      viewBox={compact ? "0 0 470 112" : "0 0 470 150"}
      className={className}
      role="img"
      aria-label="FORZA Athletic Manufacturing"
    >
      <g transform="translate(26 6) skewX(-14)">
        <rect x="0" y="0" width="62" height="20" fill={h} />
        <path d="M0 28 H56 V48 H22 V62 H50 V80 H22 V100 H0 Z" fill={o} />
        <path
          fillRule="evenodd"
          fill={o}
          d="M96 0 H122 A26 26 0 0 1 148 26 V74 A26 26 0 0 1 122 100 H96 A26 26 0 0 1 70 74 V26 A26 26 0 0 1 96 0 Z M96 20 A8 8 0 0 0 88 28 V72 A8 8 0 0 0 96 80 H122 A8 8 0 0 0 130 72 V28 A8 8 0 0 0 122 20 Z"
        />
        <path
          fillRule="evenodd"
          fill={o}
          d="M160 0 H206 Q230 0 230 24 V34 Q230 54 210 58 L232 100 H208 L188 62 H182 V100 H160 Z M182 18 V44 H204 Q208 44 208 38 V24 Q208 18 204 18 Z"
        />
        <path
          fill={o}
          d="M242 0 H312 V20 L270 80 H312 V100 H242 V80 L284 20 H242 Z"
        />
        <path
          fill={o}
          d="M324 100 L352 0 H372 L400 100 H378 L362 36 L346 100 Z"
        />
        <path
          fill={h}
          d="M334 100 C 360 56 410 24 470 10 C 412 34 372 62 352 100 Z"
        />
      </g>
      {!compact && (
        <>
          <rect x="6" y="127" width="108" height="3" fill={h} />
          <rect x="356" y="127" width="108" height="3" fill={h} />
          <text
            x="235"
            y="136"
            textAnchor="middle"
            fontFamily="Manrope Variable, Manrope, sans-serif"
            fontWeight="800"
            fontSize="17"
            letterSpacing="5.2"
            fill={o}
            opacity="0.92"
            transform="skewX(-14) translate(32 0)"
          >
            ATHLETIC MANUFACTURING
          </text>
        </>
      )}
    </svg>
  );
}
