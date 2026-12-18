import * as THREE from "three";

/* ------------------------------------------------------------------ *
 *  Procedural machining helpers for the WIRA aperture.
 *  Everything here is generated – no external model or texture files.
 * ------------------------------------------------------------------ */

/** Seeded RNG so the machined textures are identical on every load. */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Linear brushed-metal map (streaks along +U). Used as roughness + bump. */
export function brushedTexture(size = 512, seed = 7) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const r = rng(seed);
  g.fillStyle = "rgb(84,84,84)";
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < size * 5; i++) {
    const y = r() * size;
    const x = r() * size;
    const len = 40 + r() * size * 0.6;
    const v = 40 + Math.floor(r() * 120);
    g.strokeStyle = `rgba(${v},${v},${v},${0.05 + r() * 0.16})`;
    g.lineWidth = 0.5 + r() * 0.9;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + len, y + (r() - 0.5) * 0.8);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

/** Concentric (turned-on-a-lathe) finish for ring faces. Planar UVs. */
export function turnedTexture(size = 1024, seed = 11) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const r = rng(seed);
  g.fillStyle = "rgb(84,84,84)";
  g.fillRect(0, 0, size, size);
  const m = size / 2;
  for (let i = 0; i < 2600; i++) {
    const rad = r() * m;
    const v = 40 + Math.floor(r() * 130);
    g.strokeStyle = `rgba(${v},${v},${v},${0.05 + r() * 0.14})`;
    g.lineWidth = 0.4 + r() * 1.1;
    g.beginPath();
    g.arc(m, m, rad, 0, Math.PI * 2);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 4;
  return t;
}

/** f-stop numerals, drawn radially, as an alpha map for a ring plane. */
export function numeralTexture(inner: number, outer: number, font: string) {
  const size = 1024;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, size, size);
  const m = size / 2;
  const scale = m / outer;
  const labels = ["1.4", "2", "2.8", "4", "5.6", "8", "11", "16", "22", "32"];
  g.fillStyle = "#fff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `500 ${Math.round(((outer - inner) * 0.42) * scale)}px ${font}`;
  const rr = ((inner + outer) / 2) * scale;
  labels.forEach((l, i) => {
    const a = (i / labels.length) * Math.PI * 2;
    g.save();
    g.translate(m + Math.cos(a) * rr, m - Math.sin(a) * rr);
    g.rotate(-a + Math.PI / 2);
    g.fillText(l, 0, 0);
    g.restore();
  });
  const t = new THREE.CanvasTexture(c);
  t.anisotropy = 4;
  return t;
}

/**
 * Surface of revolution about +Z with crisp profile edges and smooth
 * circumferential shading (every profile segment owns its normals).
 * profile: [radius, z] points, travelling so the outward normal is to the left.
 */
export function revolve(profile: [number, number][], segments = 160, uvRadius = 2.6) {
  const pos: number[] = [];
  const nor: number[] = [];
  const uv: number[] = [];
  const idx: number[] = [];
  let base = 0;
  for (let k = 0; k < profile.length - 1; k++) {
    const [r0, z0] = profile[k];
    const [r1, z1] = profile[k + 1];
    const dr = r1 - r0;
    const dz = z1 - z0;
    const len = Math.hypot(dr, dz);
    if (len < 1e-6) continue;
    const nr = -dz / len;
    const nz = dr / len;
    for (let j = 0; j <= segments; j++) {
      const a = (j / segments) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      for (const [r, z] of [[r0, z0], [r1, z1]]) {
        pos.push(r * ca, r * sa, z);
        nor.push(nr * ca, nr * sa, nz);
        uv.push(0.5 + (r * ca) / (2 * uvRadius), 0.5 + (r * sa) / (2 * uvRadius));
      }
    }
    for (let j = 0; j < segments; j++) {
      const a = base + j * 2;
      idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
    base += (segments + 1) * 2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  // Make sure triangle winding agrees with the authored normals.
  const p = g.attributes.position;
  const n = g.attributes.normal;
  const a = new THREE.Vector3().fromBufferAttribute(p, idx[0]);
  const b = new THREE.Vector3().fromBufferAttribute(p, idx[1]);
  const c = new THREE.Vector3().fromBufferAttribute(p, idx[2]);
  const face = new THREE.Vector3().subVectors(b, a).cross(new THREE.Vector3().subVectors(c, a));
  const nn = new THREE.Vector3().fromBufferAttribute(n, idx[0]);
  if (face.dot(nn) < 0) {
    for (let i = 0; i < idx.length; i += 3) {
      const t = idx[i + 1];
      idx[i + 1] = idx[i + 2];
      idx[i + 2] = t;
    }
    g.setIndex(idx);
  }
  return g;
}

/* ---------------------------- the blade ----------------------------- */

export const BLADE = {
  /** distance of the pivot pin from the aperture centre */
  pivotR: 0.92,
  /** offset of the pivot behind the leading edge */
  h: 0.045,
  /** peg location in blade-local coordinates (rides in the cam-ring slot) */
  peg: [0.1, -0.46] as [number, number],
};

/** Blade outline: pivot at the origin, leading edge on y = +h, body towards -y. */
function bladeShape() {
  const h = BLADE.h;
  const s = new THREE.Shape();
  s.moveTo(-0.3, h);
  s.quadraticCurveTo(0.46, h + 0.09, 1.22, h); // convex leading edge
  s.quadraticCurveTo(1.27, h - 0.02, 1.21, h - 0.06); // soft tip
  s.bezierCurveTo(1.05, -0.5, 0.5, -0.78, -0.12, -0.68); // trailing crescent
  s.quadraticCurveTo(-0.44, -0.58, -0.43, -0.2);
  s.quadraticCurveTo(-0.42, h + 0.01, -0.3, h);

  // pivot bore
  const bore = new THREE.Path();
  bore.absarc(0, 0, 0.052, 0, Math.PI * 2, true);
  s.holes.push(bore);

  // guide slot (a decorative lightening slot, like a real diaphragm leaf)
  const slot = new THREE.Path();
  const sx0 = 0.38, sx1 = 0.86, sy = -0.27, sr = 0.03;
  slot.moveTo(sx0, sy - sr);
  slot.lineTo(sx1, sy - sr - 0.04);
  slot.absarc(sx1, sy - 0.04, sr, -Math.PI / 2, Math.PI / 2, false);
  slot.lineTo(sx0, sy + sr);
  slot.absarc(sx0, sy, sr, Math.PI / 2, (Math.PI * 3) / 2, false);
  s.holes.push(slot);
  return s;
}

export function bladeGeometry(a = 0.055, b = 0.022, c = 0.085) {
  const g = new THREE.ExtrudeGeometry(bladeShape(), {
    depth: 0.016,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.007,
    bevelSegments: 2,
    curveSegments: 28,
  });
  // Dished, slightly twisted leaf. The tip sits proud of the base so
  // neighbouring leaves overlap in one consistent cyclic order (as in a
  // real iris diaphragm); the curvature gives every leaf its own sheen.
  const p = g.attributes.position;
  const n = g.attributes.normal;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i);
    const y = p.getY(i);
    p.setZ(i, p.getZ(i) + a * x + b * x * x + c * y * y);
    if (Math.abs(n.getZ(i)) > 0.99) {
      // cap faces: analytic normal of the warp surface, smoothly interpolated
      const fx = a + 2 * b * x;
      const fy = 2 * c * y;
      const s = Math.sign(n.getZ(i));
      const v = new THREE.Vector3(-fx * s, -fy * s, s).normalize();
      n.setXYZ(i, v.x, v.y, v.z);
    }
  }
  return g;
}

/** Hole inradius `d` -> blade rotation relative to its radial angle. */
export function deltaFor(d: number) {
  const { pivotR, h } = BLADE;
  const s = Math.min(1, Math.max(0.0, (d + h) / pivotR));
  return Math.PI - Math.asin(s);
}
export const D_MAX = BLADE.pivotR - BLADE.h;

/** Angle of the peg (blade 0) in world space for a given blade rotation. */
export function pegAngle(delta: number) {
  const { pivotR, peg } = BLADE;
  const c = Math.cos(delta);
  const s = Math.sin(delta);
  const x = pivotR + peg[0] * c - peg[1] * s;
  const y = peg[0] * s + peg[1] * c;
  return { angle: Math.atan2(y, x), radius: Math.hypot(x, y) };
}

/**
 * A complete iris: N leaves, pivot pins and pegs. Call set(d) with the
 * hole inradius. Returns the group plus the radial peg range.
 */
export class Iris {
  group = new THREE.Group();
  blades: THREE.Mesh[] = [];
  pegs: THREE.Mesh[] = [];
  constructor(
    public n: number,
    geo: THREE.BufferGeometry,
    bladeMat: THREE.Material,
    pinMat: THREE.Material,
    shadows = true,
  ) {
    const pinGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.12, 20);
    pinGeo.rotateX(Math.PI / 2);
    const capGeo = new THREE.CylinderGeometry(0.066, 0.07, 0.022, 24);
    capGeo.rotateX(Math.PI / 2);
    const pegGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.09, 14);
    pegGeo.rotateX(Math.PI / 2);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const blade = new THREE.Mesh(geo, bladeMat);
      blade.position.set(Math.cos(a) * BLADE.pivotR, Math.sin(a) * BLADE.pivotR, 0);
      blade.castShadow = shadows;
      blade.receiveShadow = shadows;
      this.group.add(blade);
      this.blades.push(blade);

      const pin = new THREE.Mesh(pinGeo, pinMat);
      pin.position.copy(blade.position).setZ(-0.02);
      const cap = new THREE.Mesh(capGeo, pinMat);
      cap.position.copy(blade.position).setZ(0.07);
      cap.castShadow = shadows;
      this.group.add(pin, cap);

      const peg = new THREE.Mesh(pegGeo, pinMat);
      this.group.add(peg);
      this.pegs.push(peg);
    }
  }
  /** d = inradius of the open polygon (0 closed … D_MAX fully open). */
  set(d: number) {
    const delta = deltaFor(d);
    for (let i = 0; i < this.n; i++) {
      const a = (i / this.n) * Math.PI * 2;
      const b = a + delta;
      const blade = this.blades[i];
      blade.rotation.z = b;
      const [px, py] = BLADE.peg;
      const c = Math.cos(b);
      const s = Math.sin(b);
      this.pegs[i].position.set(blade.position.x + px * c - py * s, blade.position.y + px * s + py * c, -0.02);
    }
    return delta;
  }
}

/** Tiny hex-socket cap screw (head + socket) positions instanced by caller. */
export function screwGeometries() {
  const head = new THREE.CylinderGeometry(0.058, 0.062, 0.03, 28);
  head.rotateX(Math.PI / 2);
  const socket = new THREE.CylinderGeometry(0.03, 0.03, 0.02, 6);
  socket.rotateX(Math.PI / 2);
  return { head, socket };
}

/** Procedural studio lighting captured to a PMREM environment. */
export function studioEnvironment(renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(60, 32, 16),
    new THREE.MeshBasicMaterial({ color: 0x06080c, side: THREE.BackSide }),
  );
  scene.add(dome);
  const softbox = (w: number, h: number, hex: number, k: number, pos: [number, number, number]) => {
    const col = new THREE.Color(hex).multiplyScalar(k);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide }));
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    scene.add(m);
  };
  softbox(16, 10, 0xe8eef6, 6.5, [-16, 11, 14]); // key – large, upper left
  softbox(3.2, 22, 0xcfd8e4, 5, [20, 3, 7]); // strip – right
  softbox(26, 2.6, 0xdfe6ee, 5.5, [0, 18, -8]); // rim – overhead, behind
  softbox(18, 2.2, 0x3153ce, 5.5, [-6, -15, 10]); // cobalt kicker – below
  softbox(8, 8, 0x3153ce, 2.4, [-22, -2, -4]); // cobalt fill – left
  // soft frontal bounce so flat, camera-facing machined faces have a gradient to hold
  softbox(44, 30, 0xaab6c6, 0.5, [3, -4, 34]);
  softbox(26, 9, 0xdfe6ee, 1.4, [-10, 12, 30]);
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(scene, 0.035).texture;
  pm.dispose();
  scene.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m.geometry) m.geometry.dispose();
    if (m.material) (m.material as THREE.Material).dispose();
  });
  return env;
}
