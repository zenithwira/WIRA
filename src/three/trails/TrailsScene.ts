import * as THREE from "three";

/**
 * CHAOS → CLARITY — a generative light installation.
 *
 * One continuous world: ~600 fine silver threads, each a camera-facing ribbon
 * generated entirely in the vertex shader. Every thread owns a seed. Its
 * position is a blend between
 *   • a tangled, wandering flow          (chaos)
 *   • a coherent current                 (coherence)
 *   • a twisted ribbon of parallel lines (order)
 * and scroll progress only moves the blend, the camera and the light — so
 * chapters are never "swapped", the same threads simply find direction.
 */

export interface TrailsOptions {
  canvas: HTMLCanvasElement;
  mobile: boolean;
  reduced: boolean;
}

const KEYS = [0, 0.27, 0.53, 0.78, 1];
const P = {
  chaos: [1, 0.66, 0.3, 0.1, 0],
  coh: [0, 0.4, 0.85, 1, 1],
  order: [0, 0.05, 0.5, 0.9, 1],
  twist: [0.5, 0.65, 1.0, 0.7, 0.6],
  blue: [0.04, 0.14, 0.7, 0.95, 1],
  base: [0.09, 0.14, 0.2, 0.235, 0.25],
  beam: [1, 0.75, 0.32, 0.14, 0.05],
  glow: [0.03, 0.12, 0.42, 0.8, 1],
  speed: [0.7, 0.8, 0.9, 0.8, 0.65],
  camX: [-1.6, -0.6, 0.9, 0.3, 0],
  camY: [1.1, 0.7, 0.35, 0.25, 0.15],
  camZ: [19, 17.2, 14.6, 16, 17.4],
  look: [0.4, 0.3, 0.1, 0.0, 0.0],
  fov: [42, 41, 38, 38, 36],
} satisfies Record<string, number[]>;

const sstep = (t: number) => t * t * (3 - 2 * t);
function at(a: number[], p: number) {
  if (p <= KEYS[0]) return a[0];
  for (let i = 1; i < KEYS.length; i++) {
    if (p <= KEYS[i]) {
      const t = (p - KEYS[i - 1]) / (KEYS[i] - KEYS[i - 1]);
      return a[i - 1] + (a[i] - a[i - 1]) * sstep(t);
    }
  }
  return a[a.length - 1];
}
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const damp = (c: number, t: number, r: number, dt: number) => c + (t - c) * (1 - Math.exp(-r * dt));

const THREAD_VS = /* glsl */ `
  attribute vec4 aD;   // u (thread index 0..1), r1, r2, r3
  attribute vec2 aV;   // s along thread, side (-1|1)
  uniform float uTime, uChaos, uCoh, uOrder, uTwist, uBlue, uBase, uSpeed, uScale, uMirror, uFloor, uPx;
  uniform vec2 uRes;
  varying float vA;
  varying float vSide;
  varying vec3 vCol;

  const float TAU = 6.2831853;

  vec3 flow(float s, vec4 d, float t) {
    float u = d.x;
    // frequencies / phases: random when chaotic, shared when coherent
    float f1 = mix(1.6 + d.y * 3.4, 2.6, uCoh);
    float f2 = mix(2.4 + d.z * 4.6, 4.2, uCoh);
    float f3 = mix(1.2 + d.w * 3.0, 1.9, uCoh);
    float p1 = mix(d.z * TAU * 3.0, u * 2.4 + d.y * .25, uCoh);
    float p2 = mix(d.w * TAU * 3.0, u * 1.7 + d.z * .25, uCoh);
    float p3 = mix(d.y * TAU * 3.0, u * 2.9 + d.w * .25, uCoh);
    vec3 home = vec3(0.0,
      mix((d.y - .5) * 9.0, (u - .5) * 3.6, uCoh),
      mix((d.w - .5) * 10.0, (d.z - .5) * 1.2, uCoh));
    float amp = mix(0.28, 1.0, uChaos);
    vec3 w = vec3(
      sin(s * f1 * TAU * .5 + p1 + t * .10),
      sin(s * f2 * TAU * .5 + p2 + t * .13) + .5 * sin(s * f2 * 2.1 + p3 - t * .09),
      sin(s * f3 * TAU * .5 + p3 + t * .08));
    float xx = (s - .5) * mix(21.0, 17.0, uCoh) + sin(s * 3.0 + d.y * 9.0 + t * .05) * 1.2 * uChaos;
    return vec3(xx, 0., 0.) + home + w * vec3(1.3, 2.9, 2.6) * amp;
  }

  vec3 centre(float s, float t) {
    return vec3((s - .5) * 10.6,
      1.15 * sin(s * TAU * .78 + .55) + .12 * sin(s * 11.0 - t * .45),
      1.5 * sin(s * TAU * .48 + 1.1) + .1 * sin(s * 9.0 - t * .38));
  }

  vec3 ribbon(float s, float u, float t) {
    float e = .004;
    vec3 c = centre(s, t);
    vec3 T = normalize(centre(s + e, t) - centre(s - e, t));
    vec3 N = normalize(cross(T, vec3(0., 0., 1.)));
    vec3 B = cross(T, N);
    float th = s * TAU * (.82 + .78 * uTwist) + .55 + .25 * sin(s * 5.0 + t * .12);
    float width = 2.9 * (.9 + .1 * sin(s * 7.0 + 1.0));
    float l = (u - .5) * width;
    return c + l * (cos(th) * N + sin(th) * B) + .015 * sin(vec3(u * 61., u * 47., u * 53.) + s * 8. + t * .6);
  }

  vec3 place(float s, vec4 d, float t) {
    float k = smoothstep(0., 1., clamp(uOrder * 1.45 - .45 * d.y, 0., 1.));
    return mix(flow(s, d, t), ribbon(s, d.x, t), k);
  }

  void main() {
    float s = aV.x;
    float t = uTime;
    vec4 d = aD;
    vec3 p = place(s, d, t) * uScale;
    vec3 pn = place(min(s + .012, 1.), d, t) * uScale;
    if (s > .99) pn = 2. * p - place(s - .012, d, t) * uScale;

    float yWorld = p.y;
    if (uMirror > .5) { p.y = 2. * uFloor - p.y; pn.y = 2. * uFloor - pn.y; }

    vec4 c0 = projectionMatrix * viewMatrix * vec4(p, 1.);
    vec4 c1 = projectionMatrix * viewMatrix * vec4(pn, 1.);
    vec2 dir = (c1.xy / c1.w - c0.xy / c0.w) * uRes;
    dir = length(dir) < 1e-5 ? vec2(1., 0.) : normalize(dir);
    vec2 nrm = vec2(-dir.y, dir.x);

    // thread character
    float blueSeed = step(.93, fract(d.y * 7.31 + d.z * 3.7));
    float hero = 1. - smoothstep(.0, .016, abs(d.x - .5));          // the cobalt line
    float accent = (1. - smoothstep(.0, .007, abs(d.x - .27))) + (1. - smoothstep(.0, .007, abs(d.x - .74)));
    float blueAmt = clamp(blueSeed * (.2 + .8 * uBlue) + hero * uBlue + accent * uBlue * .8, 0., 1.);

    float halfW = (.55 + .35 * d.z + hero * uBlue * .7) * uPx;
    vec4 viewP = viewMatrix * vec4(p, 1.);
    float dist = -viewP.z;
    float far = exp(-max(dist - 8., 0.) / 20.);
    halfW *= mix(.75, 1.05, far);

    vec2 off = nrm * aV.y * halfW / uRes * 2.;
    gl_Position = vec4(c0.xy + off * c0.w, c0.z, c0.w);

    // travelling light
    float head = fract(t * uSpeed * (.035 + .05 * d.w) + d.z * 7.13);
    float behind = mod(head - s + 1., 1.);
    float pulse = exp(-behind * mix(16., 9., uCoh)) * (.5 + .9 * step(.4, d.w));
    // slow glints along curvature – brushed-silver sheen
    float sheen = .65 + .35 * pow(abs(sin(s * 31. + d.y * 20. + t * .25)), 6.);
    float ends = smoothstep(0., .05, s) * (1. - smoothstep(.93, 1., s));
    float a = (uBase * sheen + pulse * (.85 - .35 * uCoh)) * ends * far;
    a *= 1. + hero * uBlue * 2.2;

    // floor: threads vanish into it; their reflection falls away with distance
    float above = smoothstep(uFloor - .02, uFloor + .25, yWorld);
    if (uMirror > .5) a *= .22 * above * exp(-(yWorld - uFloor) * .6);
    else a *= above;

    vec3 silver = vec3(.74, .79, .86);
    vec3 cobalt = vec3(.22, .42, 1.0);
    vCol = mix(silver * (1. - .22 * uBlue), cobalt * 1.15, blueAmt);
    vA = a;
    vSide = aV.y;
  }
`;

const THREAD_FS = /* glsl */ `
  varying float vA; varying float vSide; varying vec3 vCol;
  void main() {
    float e = 1. - smoothstep(.2, 1., abs(vSide));
    gl_FragColor = vec4(vCol * vA * e, clamp(vA * e, 0., 1.));
  }
`;

const BG_VS = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }";
const BG_FS = /* glsl */ `
  varying vec2 vUv;
  uniform float uBeam, uGlow, uTime, uAspect, uBlue;
  uniform vec2 uCentre;
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
    return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
  void main(){
    vec2 uv = vUv; vec2 q = (uv - .5) * vec2(uAspect, 1.);
    vec3 col = mix(vec3(.036, .042, .056), vec3(.026, .03, .04), smoothstep(-.2, .9, uv.y));
    // restrained volumetric beam from the upper right
    vec2 o = vec2(.9 * uAspect, 1.25) - vec2(.5 * uAspect, .5);
    vec2 v = q - o; float L = length(v);
    vec2 dir = normalize(vec2(-.55, -1.));
    float c = dot(v / L, dir);
    float cone = smoothstep(.935, .995, c);
    float streak = .75 + .25 * n(vec2(atan(v.y, v.x) * 38., uTime * .04));
    float beam = cone * streak * exp(-L * .55) * uBeam;
    col += vec3(.55, .62, .74) * beam * .17;
    // cobalt atmosphere that builds with the story
    vec2 g = (uv - uCentre) * vec2(uAspect, 1.);
    float glow = exp(-dot(g, g) * 2.4) * uGlow;
    col += vec3(.1, .2, .62) * glow * .26 + vec3(.2, .3, .7) * exp(-dot(g, g) * 11.) * uGlow * .1;
    // soft horizon where the floor takes the reflections
    col += vec3(.1, .13, .2) * exp(-abs(uv.y - .27) * 18.) * .05 * (.4 + uBlue);
    float vig = 1. - smoothstep(.25, 1.25, length(q * vec2(.9, 1.1)));
    col *= mix(.55, 1., vig);
    col += (h(uv * 1400.) - .5) / 255. * 3.;
    gl_FragColor = vec4(col, 1.);
  }
`;

export class TrailsScene {
  private o: TrailsOptions;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(40, 1, 0.1, 80);
  private bgScene = new THREE.Scene();
  private bgCam = new THREE.Camera();
  private bg: THREE.ShaderMaterial;
  private mat: THREE.ShaderMaterial;
  private matMirror: THREE.ShaderMaterial;
  private geo: THREE.BufferGeometry;
  private indexPerThread: number;
  private threads: number;
  private target = 0;
  private prog = 0;
  private time = 3.2;
  private last = 0;
  private raf = 0;
  private running = false;
  private visible = false;
  private px = 0;
  private py = 0;
  private tx = 0;
  private ty = 0;
  private w = 1;
  private h = 1;
  private dpr = 1;
  private frames: number[] = [];
  private shown = 1;
  private zMul = 1;
  private ro: ResizeObserver;
  private io: IntersectionObserver;
  private cleanups: (() => void)[] = [];
  private lost = false;
  onContextLost?: () => void;

  constructor(opts: TrailsOptions) {
    this.o = opts;
    const { canvas, mobile } = opts;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: false, powerPreference: "high-performance" });
    this.dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75);
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.autoClear = false;
    const lost = (e: Event) => {
      e.preventDefault();
      this.lost = true;
      this.stop();
      this.onContextLost?.();
    };
    canvas.addEventListener("webglcontextlost", lost);
    this.cleanups.push(() => canvas.removeEventListener("webglcontextlost", lost));

    /* --- thread geometry --- */
    const M = mobile ? 300 : 620;
    const L = mobile ? 56 : 84;
    this.threads = M;
    const verts = M * L * 2;
    const aD = new Float32Array(verts * 4);
    const aV = new Float32Array(verts * 2);
    const idx = new Uint32Array(M * (L - 1) * 6);
    let r = 1337;
    const rnd = () => {
      r = (Math.imul(r, 1664525) + 1013904223) >>> 0;
      return r / 4294967296;
    };
    let vi = 0;
    let ii = 0;
    for (let m = 0; m < M; m++) {
      const u = (m + 0.5) / M;
      const r1 = rnd();
      const r2 = rnd();
      const r3 = rnd();
      for (let j = 0; j < L; j++) {
        const s = j / (L - 1);
        for (const side of [-1, 1]) {
          aD.set([u, r1, r2, r3], vi * 4);
          aV.set([s, side], vi * 2);
          vi++;
        }
        if (j < L - 1) {
          const a = m * L * 2 + j * 2;
          idx.set([a, a + 1, a + 2, a + 1, a + 3, a + 2], ii);
          ii += 6;
        }
      }
    }
    this.indexPerThread = (L - 1) * 6;
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(verts * 3), 3));
    this.geo.setAttribute("aD", new THREE.BufferAttribute(aD, 4));
    this.geo.setAttribute("aV", new THREE.BufferAttribute(aV, 2));
    this.geo.setIndex(new THREE.BufferAttribute(idx, 1));
    this.geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e3);

    const uniforms = () => ({
      uTime: { value: 0 },
      uChaos: { value: 1 },
      uCoh: { value: 0 },
      uOrder: { value: 0 },
      uTwist: { value: 0.5 },
      uBlue: { value: 0 },
      uBase: { value: 0.1 },
      uSpeed: { value: 1 },
      uScale: { value: mobile ? 0.62 : 1 },
      uMirror: { value: 0 },
      uFloor: { value: -3.3 * (mobile ? 0.62 : 1) },
      uPx: { value: this.dpr },
      uRes: { value: new THREE.Vector2(1, 1) },
    });
    const common = {
      vertexShader: THREAD_VS,
      fragmentShader: THREAD_FS,
      transparent: true,
      side: THREE.DoubleSide, // ribbons are screen-space quads: winding is arbitrary
      depthWrite: false,
      depthTest: false,
      blending: THREE.CustomBlending,
      blendEquation: THREE.AddEquation,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneFactor,
      blendSrcAlpha: THREE.OneFactor,
      blendDstAlpha: THREE.OneFactor,
    };
    this.mat = new THREE.ShaderMaterial({ ...common, uniforms: uniforms() });
    const mu = uniforms();
    mu.uMirror.value = 1;
    this.matMirror = new THREE.ShaderMaterial({ ...common, uniforms: mu });
    // share the live-updating uniform objects between the two passes
    for (const k of Object.keys(this.mat.uniforms)) if (k !== "uMirror") this.matMirror.uniforms[k] = this.mat.uniforms[k];

    const a = new THREE.Mesh(this.geo, this.mat);
    const b = new THREE.Mesh(this.geo, this.matMirror);
    a.frustumCulled = b.frustumCulled = false;
    this.scene.add(a, b);

    /* --- backdrop --- */
    this.bg = new THREE.ShaderMaterial({
      vertexShader: BG_VS,
      fragmentShader: BG_FS,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uBeam: { value: 1 },
        uGlow: { value: 0 },
        uTime: { value: 0 },
        uAspect: { value: 1 },
        uBlue: { value: 0 },
        uCentre: { value: new THREE.Vector2(0.5, 0.5) },
      },
    });
    this.bgScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.bg));

    /* --- events --- */
    const host = canvas.parentElement ?? canvas;
    this.ro = new ResizeObserver(() => {
      this.resize();
      if (!this.running) this.renderOnce();
    });
    this.ro.observe(host);
    this.io = new IntersectionObserver(
      (es) => {
        this.visible = es.some((e) => e.isIntersecting);
        this.sync();
      },
      { rootMargin: "100px 0px" },
    );
    this.io.observe(canvas);
    const onVis = () => this.sync();
    document.addEventListener("visibilitychange", onVis);
    this.cleanups.push(() => document.removeEventListener("visibilitychange", onVis));
    if (!opts.reduced && !mobile) {
      const onMove = (e: PointerEvent) => {
        this.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        this.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      this.cleanups.push(() => window.removeEventListener("pointermove", onMove));
    }
    this.resize();
  }

  private resize() {
    const host = this.o.canvas.parentElement ?? this.o.canvas;
    this.w = Math.max(1, host.clientWidth);
    this.h = Math.max(1, host.clientHeight);
    this.renderer.setSize(this.w, this.h, false);
    this.camera.aspect = this.w / this.h;
    // Desktop: the composition lives on the right (copy is on the left).
    // Mobile/portrait: it lives in the upper half (copy sits below).
    const portrait = this.w / this.h < 0.85;
    this.zMul = portrait ? Math.min(1.7, 0.78 / (this.w / this.h)) : 1;
    const ox = portrait ? 0 : -0.15 * this.w;
    const oy = portrait ? 0.12 * this.h : 0;
    this.camera.setViewOffset(this.w, this.h, ox, oy, this.w, this.h);
    const u = this.mat.uniforms;
    u.uRes.value.set(this.w * this.dpr, this.h * this.dpr);
    u.uPx.value = this.dpr;
    this.bg.uniforms.uAspect.value = this.w / this.h;
    this.bg.uniforms.uCentre.value.set(portrait ? 0.5 : 0.62, portrait ? 0.62 : 0.5);
  }

  setProgress(p: number) {
    this.target = clamp(p);
    if (this.o.reduced) {
      this.prog = this.target;
      this.renderOnce();
    }
  }

  private sync() {
    const should = this.visible && !document.hidden && !this.o.reduced && !this.lost;
    if (should && !this.running) {
      this.running = true;
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    } else if (!should && this.running) this.stop();
  }
  private stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }
  private tick = (now: number) => {
    if (!this.running) return;
    const dt = Math.min(0.1, (now - this.last) / 1000);
    this.last = now;
    this.time += dt;
    this.prog = damp(this.prog, this.target, 5, dt);
    this.frame(dt);
    this.adapt(dt);
    this.raf = requestAnimationFrame(this.tick);
  };

  renderOnce() {
    if (this.lost) return;
    this.frame(0);
  }

  private adapt(dt: number) {
    this.frames.push(dt);
    if (this.frames.length < 80) return;
    const avg = this.frames.reduce((a, b) => a + b, 0) / this.frames.length;
    this.frames = [];
    if (avg > 0.034) {
      if (this.dpr > 1) {
        this.dpr = Math.max(1, this.dpr * 0.78);
        this.renderer.setPixelRatio(this.dpr);
        this.resize();
      } else if (this.shown > 0.5) {
        this.shown = Math.max(0.45, this.shown - 0.2);
      }
    }
  }

  private frame(dt: number) {
    const p = this.prog;
    const u = this.mat.uniforms;
    u.uTime.value = this.time;
    u.uChaos.value = at(P.chaos, p);
    u.uCoh.value = at(P.coh, p);
    u.uOrder.value = at(P.order, p);
    u.uTwist.value = at(P.twist, p);
    u.uBlue.value = at(P.blue, p);
    u.uBase.value = at(P.base, p);
    u.uSpeed.value = at(P.speed, p);
    const bu = this.bg.uniforms;
    bu.uBeam.value = at(P.beam, p);
    bu.uGlow.value = at(P.glow, p);
    bu.uBlue.value = at(P.blue, p);
    bu.uTime.value = this.time;

    if (!this.o.reduced) {
      this.px = damp(this.px, this.tx, 2.2, dt || 0.016);
      this.py = damp(this.py, this.ty, 2.2, dt || 0.016);
    }
    const orbit = this.time * 0.018 + p * 0.55;
    const z = at(P.camZ, p);
    this.camera.fov = at(P.fov, p);
    this.camera.position.set(
      at(P.camX, p) + Math.sin(orbit) * 1.6 + this.px * 0.6,
      at(P.camY, p) + Math.cos(orbit * 0.7) * 0.25 - this.py * 0.35,
      z * this.zMul + Math.cos(orbit) * 0.5,
    );
    this.camera.lookAt(at(P.look, p), -0.2, 0);
    this.camera.updateProjectionMatrix();

    // fewer threads on weak hardware: threads are contiguous in the index buffer
    const count = Math.floor(this.threads * this.shown) * this.indexPerThread;
    this.geo.setDrawRange(0, count);

    this.renderer.clear();
    this.renderer.render(this.bgScene, this.bgCam);
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.stop();
    this.ro.disconnect();
    this.io.disconnect();
    this.cleanups.forEach((f) => f());
    this.geo.dispose();
    this.mat.dispose();
    this.matMirror.dispose();
    this.bg.dispose();
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}
