// @ts-nocheck

export const $s = (1 + Math.sqrt(5)) / 2;

export const Yt = (u, f) => [u[0] + f[0], u[1] + f[1], u[2] + f[2]];

export const Gt = (u, f) => [u[0] - f[0], u[1] - f[1], u[2] - f[2]];

export const Rt = (u, f) => [u[0] * f, u[1] * f, u[2] * f];

export const jt = (u, f) => u[0] * f[0] + u[1] * f[1] + u[2] * f[2];

export const ha = (u, f) => [
  u[1] * f[2] - u[2] * f[1],
  u[2] * f[0] - u[0] * f[2],
  u[0] * f[1] - u[1] * f[0],
];

export const pl = (u) => {
  const f = Math.hypot(u[0], u[1], u[2]) || 1;
  return [u[0] / f, u[1] / f, u[2] / f];
};

export const Sx = (u, f, d) => Yt(Rt(u, 1 - d), Rt(f, d));

export function jx() {
  const u = [];
  for (const x of [1, -1])
    for (const g of [1, -1])
      u.push([0, x, g * $s], [x, g * $s, 0], [g * $s, 0, x]);
  const f = (x, g) => Math.hypot(...Gt(x, g)),
    d = 2,
    o = (x, g) => Math.abs(f(u[x], u[g]) - d) < 1e-6,
    h = u.map((x, g) => u.map((C, z) => z).filter((C) => C !== g && o(g, C))),
    v = [],
    M = 6,
    T = (x) => {
      const g = [];
      for (let C = 0; C < x.length; C++) {
        const z = x[C],
          Q = x[(C + 1) % x.length];
        for (let Z = 0; Z < M; Z++) g.push(pl(Sx(z, Q, Z / M)));
      }
      return g;
    };
  u.forEach((x, g) => {
    const C = pl(x),
      z = Math.abs(C[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0],
      Q = pl(ha(C, z)),
      Z = ha(C, Q),
      ee = h[g]
        .map((F) => {
          const ae = Gt(u[F], x);
          return {
            j: F,
            ang: Math.atan2(jt(ae, Z), jt(ae, Q)),
          };
        })
        .sort((F, ae) => F.ang - ae.ang)
        .map((F) => Yt(x, Rt(Gt(u[F.j], x), 1 / 3)));
    v.push({
      kind: "pent",
      index: v.length,
      center: C,
      outline: T(ee),
    });
  });
  for (let x = 0; x < u.length; x++)
    for (const g of h[x])
      if (!(g <= x))
        for (const C of h[g]) {
          if (C <= g || !o(x, C)) continue;
          const z = u[x],
            Q = u[g],
            Z = u[C],
            ee = [
              Yt(z, Rt(Gt(Q, z), 1 / 3)),
              Yt(Q, Rt(Gt(z, Q), 1 / 3)),
              Yt(Q, Rt(Gt(Z, Q), 1 / 3)),
              Yt(Z, Rt(Gt(Q, Z), 1 / 3)),
              Yt(Z, Rt(Gt(z, Z), 1 / 3)),
              Yt(z, Rt(Gt(Z, z), 1 / 3)),
            ],
            F = pl(Rt(Yt(Yt(z, Q), Z), 1 / 3));
          v.push({
            kind: "hex",
            index: v.length,
            center: F,
            outline: T(ee),
          });
        }
  return v;
}

export const Su = jx();

export const ma = (u, f) => [jt(u[0], f), jt(u[1], f), jt(u[2], f)];

export const Tm = (u, f) => {
  const d = (h) => [f[0][h], f[1][h], f[2][h]],
    o = (h) => [jt(u[h], d(0)), jt(u[h], d(1)), jt(u[h], d(2))];
  return [o(0), o(1), o(2)];
};

export const Nx = (u) => [
  [1, 0, 0],
  [0, Math.cos(u), -Math.sin(u)],
  [0, Math.sin(u), Math.cos(u)],
];

export const zx = (u) => [
  [Math.cos(u), 0, Math.sin(u)],
  [0, 1, 0],
  [-Math.sin(u), 0, Math.cos(u)],
];

export const Ex = (u) => {
  const f = pl(u[0]),
    d = pl(ha(f, u[1])),
    o = ha(d, f);
  return [f, o, d];
};

export function ei(u) {
  const d = pl(ha([0, 1, 0], u)),
    o = ha(u, d);
  return [d, o, pl(u)];
}

export function Dm(u) {
  const [f, d, o] = u[0],
    [h, v, M] = u[1],
    [T, x, g] = u[2],
    C = f + v + g;
  let z;
  if (C > 0) {
    const Z = Math.sqrt(C + 1) * 2;
    z = [(x - M) / Z, (o - T) / Z, (h - d) / Z, 0.25 * Z];
  } else if (f > v && f > g) {
    const Z = Math.sqrt(1 + f - v - g) * 2;
    z = [0.25 * Z, (d + h) / Z, (o + T) / Z, (x - M) / Z];
  } else if (v > g) {
    const Z = Math.sqrt(1 + v - f - g) * 2;
    z = [(d + h) / Z, 0.25 * Z, (M + x) / Z, (o - T) / Z];
  } else {
    const Z = Math.sqrt(1 + g - f - v) * 2;
    z = [(o + T) / Z, (M + x) / Z, 0.25 * Z, (h - d) / Z];
  }
  const Q = Math.hypot(...z) || 1;
  return [z[0] / Q, z[1] / Q, z[2] / Q, z[3] / Q];
}

export function Mx(u) {
  const [f, d, o, h] = u;
  return [
    [1 - 2 * (d * d + o * o), 2 * (f * d - o * h), 2 * (f * o + d * h)],
    [2 * (f * d + o * h), 1 - 2 * (f * f + o * o), 2 * (d * o - f * h)],
    [2 * (f * o - d * h), 2 * (d * o + f * h), 1 - 2 * (f * f + d * d)],
  ];
}

export function Cx(u, f, d) {
  let o = u[0] * f[0] + u[1] * f[1] + u[2] * f[2] + u[3] * f[3],
    h = f;
  if ((o < 0 && ((h = [-f[0], -f[1], -f[2], -f[3]]), (o = -o)), o > 0.9995)) {
    const g = [0, 1, 2, 3].map((z) => u[z] + (h[z] - u[z]) * d),
      C = Math.hypot(...g);
    return g.map((z) => z / C);
  }
  const v = Math.acos(o),
    M = Math.sin(v),
    T = Math.sin((1 - d) * v) / M,
    x = Math.sin(d * v) / M;
  return [0, 1, 2, 3].map((g) => u[g] * T + h[g] * x);
}

export const viewLabels = {
  front: "Front",
  left: "Left",
  right: "Right",
  back: "Back",
  top: "Top",
};

export function wx() {
  const u = Su.filter((z) => z.kind === "hex"),
    f = u.reduce((z, Q) => (Q.center[2] > z.center[2] ? Q : z)),
    d = f.center,
    o = u.reduce((z, Q) => (jt(Q.center, d) < jt(z.center, d) ? Q : z)),
    h = ei(d),
    v = new Set([f.index, o.index]),
    M = (z, Q = () => true) => {
      const ee = u
        .filter((F) => !v.has(F.index) && Q(F))
        .reduce((F, ae) => (z(ae.center) > z(F.center) ? ae : F));
      return (v.add(ee.index), ee.center);
    },
    T = (z) => Math.abs(jt(z.center, d)) < 0.5,
    x = M((z) => ma(h, z)[0], T),
    g = M((z) => -ma(h, z)[0], T),
    C = M((z) => z[1]);
  return {
    front: d,
    back: o.center,
    left: g,
    right: x,
    top: C,
  };
}

export const ballModel = wx();

export function Tx(u) {
  const f = Math.abs(u[1]) > 0.9 ? [0, 0, 1] : [0, 1, 0],
    d = pl(Gt(f, Rt(u, jt(f, u))));
  return {
    u: ha(d, u),
    v: d,
  };
}

export const colourPalette = [
  {
    name: "Arctic White",
    hex: "#F4F7FB",
  },
  {
    name: "Navy",
    hex: "#0B1930",
  },
  {
    name: "Electric Blue",
    hex: "#1479E8",
  },
  {
    name: "Sky",
    hex: "#5AB1F5",
  },
  {
    name: "Signal Yellow",
    hex: "#F5C400",
  },
  {
    name: "Orange",
    hex: "#F26B1D",
  },
  {
    name: "Crimson",
    hex: "#C8283A",
  },
  {
    name: "Pitch Green",
    hex: "#1FA463",
  },
  {
    name: "Graphite",
    hex: "#2A3342",
  },
  {
    name: "Silver",
    hex: "#A9B3C1",
  },
];

export const printColours = [
  {
    name: "Auto (best contrast)",
    hex: "auto",
  },
  {
    name: "White",
    hex: "#FFFFFF",
  },
  {
    name: "Navy",
    hex: "#0B1930",
  },
  {
    name: "Electric Blue",
    hex: "#1479E8",
  },
  {
    name: "Black",
    hex: "#0A0A0A",
  },
  {
    name: "Gold",
    hex: "#D4A62A",
  },
];

export const panelDesigns = [
  {
    id: "classic",
    name: "Classic 32",
    note: "Accent pentagons, main hexagons",
  },
  {
    id: "inverse",
    name: "Inverse 32",
    note: "Main pentagons, accent hexagons",
  },
  {
    id: "band",
    name: "Equator Band",
    note: "Accent belt of hexagons",
  },
  {
    id: "tonal",
    name: "Tonal",
    note: "One colour, darker pentagons",
  },
];

export const ballSizes = ["Size 5", "Size 4", "Size 3", "Mini"];

export const defaultDesign = {
  main: "#F4F7FB",
  accent: "#1479E8",
  design: "classic",
  printColour: "auto",
  size: "Size 5",
  logo: {
    zone: "front",
    src: null,
    fileName: null,
  },
  brand: {
    zone: "front",
    text: "",
  },
  custom: {
    zone: "back",
    text: "",
  },
};

export function uo(u, f) {
  const d = parseInt(u.slice(1), 16),
    o = (d >> 16) & 255,
    h = (d >> 8) & 255,
    v = d & 255,
    M = f < 0 ? 0 : 255,
    T = Math.abs(f),
    x = (g) => Math.round((M - g) * T + g);
  return `#${[x(o), x(h), x(v)].map((g) => g.toString(16).padStart(2, "0")).join("")}`;
}

export function Bx(u) {
  const f = parseInt(u.slice(1), 16);
  return (
    (0.299 * ((f >> 16) & 255) + 0.587 * ((f >> 8) & 255) + 0.114 * (f & 255)) /
      255 >
    0.62
  );
}

export function eo(u, f = colourPalette) {
  return f.find((d) => d.hex.toLowerCase() === u.toLowerCase())?.name ?? u;
}

export function Um(u, f, d, o, h) {
  switch (u) {
    case "classic":
      return f === "pent" ? h : o;
    case "inverse":
      return f === "pent" ? o : h;
    case "band":
      return f === "pent" ? uo(o, -0.28) : Math.abs(d) < 0.52 ? h : o;
    case "tonal":
      return f === "pent" ? uo(o, -0.22) : o;
  }
}

export function oh(u) {
  const f = (d) =>
    d ? d[0].toUpperCase() + d.slice(1) + " panel" : "Not applied";
  return [
    {
      label: "Size",
      value: u.size,
    },
    {
      label: "Panel design",
      value: panelDesigns.find((d) => d.id === u.design).name,
    },
    {
      label: "Main colour",
      value: eo(u.main),
    },
    {
      label: "Accent colour",
      value: eo(u.accent),
    },
    {
      label: "Print colour",
      value: eo(u.printColour, printColours),
    },
    {
      label: "Logo",
      value: u.logo.zone
        ? `${u.logo.fileName ?? "Placeholder mark"} — ${f(u.logo.zone)}`
        : "Not applied",
    },
    {
      label: "Brand name",
      value:
        u.brand.zone && u.brand.text.trim()
          ? `"${u.brand.text.trim()}" — ${f(u.brand.zone)}`
          : "Not applied",
    },
    {
      label: "Custom text",
      value:
        u.custom.zone && u.custom.text.trim()
          ? `"${u.custom.text.trim()}" — ${f(u.custom.zone)}`
          : "Not applied",
    },
  ];
}

export function qm(u) {
  return (
    `Custom football design brief
` +
    oh(u).map((f) => `- ${f.label}: ${f.value}`).join(`
`)
  );
}
