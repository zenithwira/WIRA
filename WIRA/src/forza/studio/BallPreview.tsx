// @ts-nocheck
import { useId, useMemo } from "react";
import { Bx, Su, Tx, Um, ballModel, jt, ma, uo } from "./ballModel";

export const qx = (u) => {
  if (u[2] >= 0) return [u[0], -u[1]];
  const f = Math.hypot(u[0], u[1]) || 1;
  return [u[0] / f, -u[1] / f];
};

export const Qm = 0.05;

export const vu = 0.3;

export const Om = 0.1;

export const Rm = 0.085;

export const km = 0.54;

export function Qx(u, f) {
  return u.length * f * 0.72 > km ? km / (u.length * 0.72) : f;
}

export function BallPreview({ config, rotation, simple, className, label }) {
  const v = useId().replace(/:/g, ""),
    M = useMemo(
      () =>
        Su.map((C) => {
          const z = ma(rotation, C.center);
          return {
            f: C,
            cz: z[2],
          };
        })
          .filter((C) => C.cz > -0.32)
          .sort((C, z) => C.cz - z.cz)
          .map(({ f, cz }) => {
            const Q = f.outline.map((te) => qx(ma(rotation, te))),
              Z = Q.reduce((te, O) => te + O[0], 0) / Q.length,
              ee = Q.reduce((te, O) => te + O[1], 0) / Q.length,
              F =
                "M" +
                Q.map((te) => `${te[0].toFixed(4)} ${te[1].toFixed(4)}`).join(
                  "L",
                ) +
                "Z",
              ae =
                "M" +
                Q.map(
                  (te) =>
                    `${(Z + (te[0] - Z) * 0.9).toFixed(4)} ${(ee + (te[1] - ee) * 0.9).toFixed(4)}`,
                ).join("L") +
                "Z";
            return {
              f: f,
              cz: cz,
              d: F,
              inner: ae,
            };
          }),
      [rotation],
    ),
    T = useMemo(() => {
      if (simple) return [];
      const g = new Map(),
        C = (z, Q) => {
          z &&
            g.set(z, [
              ...(g.get(z) ?? []),
              {
                kind: Q,
              },
            ]);
        };
      return (
        C(config.logo.zone, "logo"),
        config.brand.text.trim() && C(config.brand.zone, "brand"),
        config.custom.text.trim() && C(config.custom.zone, "custom"),
        [...g.entries()].flatMap(([z, Q]) => {
          const Z = ma(rotation, ballModel[z]);
          if (Z[2] < 0.02) return [];
          const { u: ee, v: F } = Tx(ballModel[z]),
            ae = ma(rotation, ee),
            te = ma(rotation, F),
            O = `matrix(${ae[0]} ${-ae[1]} ${-te[0]} ${te[1]} ${Z[0]} ${-Z[1]})`,
            le = Q.map((L) =>
              L.kind === "logo" ? vu : L.kind === "brand" ? Om : Rm,
            );
          let Qe = -(le.reduce((L, Ae) => L + Ae, 0) + Qm * (Q.length - 1)) / 2;
          const we = Q.map((L, Ae) => {
            const H = Qe;
            return (
              (Qe += le[Ae] + Qm),
              {
                ...L,
                top: H,
                h: le[Ae],
              }
            );
          });
          let P = config.printColour;
          if (P === "auto") {
            const L =
                Su.find((H) => H.kind === "hex" && H.center === ballModel[z]) ??
                Su.find(
                  (H) => H.kind === "hex" && jt(H.center, ballModel[z]) > 0.999,
                ),
              Ae = L
                ? Um(
                    config.design,
                    "hex",
                    L.center[1],
                    config.main,
                    config.accent,
                  )
                : config.main;
            P = Bx(Ae) ? "#0B1930" : "#FFFFFF";
          }
          return [
            {
              zone: z,
              matrix: O,
              opacity: Math.min(1, Z[2] * 2.4),
              placed: we,
              print: P,
            },
          ];
        })
      );
    }, [
      config.logo.zone,
      config.brand,
      config.custom,
      config.printColour,
      config.design,
      config.main,
      config.accent,
      rotation,
      simple,
    ]),
    x = "rgba(7,18,37,0.6)";
  return (
    <svg
      viewBox={simple ? "-1.04 -1.04 2.08 2.08" : "-1.12 -1.1 2.24 2.34"}
      className={className}
      role="img"
      aria-label={label ?? "Football design preview"}
    >
      <defs>
        <clipPath id={`${v}-clip`}>
          <circle r="1" />
        </clipPath>
        <radialGradient id={`${v}-hi`} cx="0.34" cy="0.28" r="0.75">
          <stop offset="0" stopColor="#fff" stopOpacity="0.4" />
          <stop offset="0.35" stopColor="#fff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${v}-sh`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.5" stopColor="#071225" stopOpacity="0" />
          <stop offset="0.85" stopColor="#071225" stopOpacity="0.14" />
          <stop offset="1" stopColor="#071225" stopOpacity="0.4" />
        </radialGradient>
        <filter id={`${v}-blur`} x="-20%" y="-200%" width="140%" height="500%">
          <feGaussianBlur stdDeviation="0.05" />
        </filter>
      </defs>
      {!simple && (
        <ellipse
          cx="0"
          cy="1.13"
          rx="0.72"
          ry="0.055"
          fill="#0B1930"
          opacity="0.28"
          filter={`url(#${v}-blur)`}
        />
      )}
      <g clipPath={`url(#${v}-clip)`}>
        <circle r="1" fill={uo(config.main, -0.1)} />
        {M.map(({ f, d, inner }) => {
          const Q = Um(
            config.design,
            f.kind,
            f.center[1],
            config.main,
            config.accent,
          );
          return (
            <g key={f.index}>
              <path
                d={d}
                fill={Q}
                stroke={x}
                strokeWidth="0.014"
                strokeLinejoin="round"
              />
              <path
                d={inner}
                fill="none"
                stroke="#fff"
                strokeOpacity="0.16"
                strokeWidth="0.008"
                strokeLinejoin="round"
              />
            </g>
          );
        })}
        {T.map((g) => (
          <g
            transform={g.matrix}
            opacity={g.opacity}
            style={{
              pointerEvents: "none",
            }}
            key={g.zone}
          >
            {g.placed.map((C) => {
              if (C.kind === "logo") {
                const ee = C.top + C.h / 2;
                return config.logo.src ? (
                  <image
                    href={config.logo.src}
                    x={-vu / 2}
                    y={C.top}
                    width={vu}
                    height={vu}
                    preserveAspectRatio="xMidYMid meet"
                    key={"logo"}
                  />
                ) : (
                  <g transform={`translate(0 ${ee})`} key={"logo"}>
                    <circle
                      r="0.125"
                      fill="none"
                      stroke={g.print}
                      strokeWidth="0.028"
                    />
                    <path
                      d="M-0.07 0.06 L0.02 -0.09 H0.075 L-0.015 0.06 Z"
                      fill={g.print}
                    />
                    <path
                      d="M-0.015 0.075 L0.045 -0.025 H0.085 L0.025 0.075 Z"
                      fill={g.print}
                      opacity="0.7"
                    />
                  </g>
                );
              }
              const z =
                  C.kind === "brand"
                    ? config.brand.text.trim().toUpperCase()
                    : config.custom.text.trim(),
                Q = C.kind === "brand" ? Om : Rm,
                Z = Qx(z, Q);
              return (
                <text
                  x="0"
                  y={C.top + C.h / 2}
                  dominantBaseline="central"
                  textAnchor="middle"
                  fontSize={Z}
                  fontWeight={C.kind === "brand" ? 800 : 600}
                  letterSpacing={C.kind === "brand" ? 0.01 : 0}
                  fill={g.print}
                  style={{
                    fontFamily: "var(--font-sans)",
                  }}
                  key={C.kind}
                >
                  {z}
                </text>
              );
            })}
          </g>
        ))}
        <circle
          r="1"
          fill={`url(#${v}-sh)`}
          style={{
            pointerEvents: "none",
          }}
        />
        <circle
          r="1"
          fill={`url(#${v}-hi)`}
          style={{
            pointerEvents: "none",
          }}
        />
      </g>
    </svg>
  );
}
