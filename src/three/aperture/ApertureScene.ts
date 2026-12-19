import * as THREE from "three";
import {
  D_MAX,
  Iris,
  bladeGeometry,
  brushedTexture,
  deltaFor,
  numeralTexture,
  pegAngle,
  revolve,
  screwGeometries,
  studioEnvironment,
  turnedTexture,
} from "./parts";

/**
 * THE APERTURE — a precision-engineered mechanical iris.
 *
 * Real geometry (extruded + bevelled leaves, lathe-turned housings), a
 * procedural studio environment for reflections, soft shadows, and a
 * kinematic model in which the leaf rotation, cam-ring and tick-ring are
 * driven from a single scalar (the hole inradius).
 */

export type Mode = -1 | 0 | 1 | 2; // none, presence, experiences, catalogues

export interface ApertureOptions {
  canvas: HTMLCanvasElement;
  mobile: boolean;
  reduced: boolean;
  onOpened?: () => void;
}

const COBALT_BRIGHT = new THREE.Color(0x5a84ff);
const ICE = new THREE.Color(0xbfd2ff);

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const damp = (cur: number, target: number, rate: number, dt: number) => cur + (target - cur) * (1 - Math.exp(-rate * dt));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Radial cobalt glow, additive. Used for the core and the light spill. */
function glowMaterial(power: number, intensity: number) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    // premultiplied-additive: keeps the canvas transparent where nothing glows
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor,
    blendSrcAlpha: THREE.OneFactor,
    blendDstAlpha: THREE.OneFactor,
    uniforms: {
      uI: { value: intensity },
      uT: { value: 0 },
      uPow: { value: power },
      uA: { value: COBALT_BRIGHT.clone() },
      uB: { value: ICE.clone() },
    },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: `
      varying vec2 vUv; uniform float uI, uT, uPow; uniform vec3 uA, uB;
      void main(){
        vec2 p = vUv - .5; float r = length(p) * 2.;
        float g = pow(clamp(1. - r, 0., 1.), uPow);
        float core = pow(clamp(1. - r * 1.7, 0., 1.), 2.2);
        float a = atan(p.y, p.x);
        float rays = .88 + .12 * sin(a * 9. + uT * .35) * sin(a * 5. - uT * .22);
        vec3 col = mix(uA, uB, core) * (g * rays + core * .9);
        vec3 o = col * uI; gl_FragColor = vec4(o, clamp(max(o.r, max(o.g, o.b)), 0., 1.));
      }`,
  });
}

export class ApertureScene {
  private o: ApertureOptions;
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera = new THREE.PerspectiveCamera(27, 1, 0.1, 60);
  private root = new THREE.Group();
  private tilt = new THREE.Group();
  private iris!: Iris;
  private mini!: Iris;
  private ringGroup = new THREE.Group();
  private camRing!: THREE.Mesh;
  private key!: THREE.SpotLight;
  private core!: THREE.PointLight;
  private coreGlow!: THREE.Mesh;
  private halo!: THREE.Mesh;
  private hairline!: THREE.Mesh;
  private focusGroup = new THREE.Group();
  private focusMat!: THREE.MeshStandardMaterial;
  private miniGroup = new THREE.Group();
  private stackGroup = new THREE.Group();
  private stackDiscs: THREE.Mesh[] = [];
  private stackMat!: THREE.MeshBasicMaterial;
  private disposables: { dispose(): void }[] = [];
  private anchors: THREE.Object3D[] = [];
  private hotspotEls: HTMLElement[] = [];

  // animation state
  private raf = 0;
  private running = false;
  private visible = true;
  private ready = false;
  private t0 = -1; // opening start (ms); <0 = waiting
  private last = 0;
  private time = 0;
  private opened = false;
  private mode: Mode = -1;
  private d = 0.075;
  private layer = [0, 0, 0];
  private px = 0;
  private py = 0;
  private tx = 0;
  private ty = 0;
  private dist = 11;
  private frameTimes: number[] = [];
  private dpr = 1;
  private lastOpacity = 1;
  private size = { w: 0, h: 0 };
  private ro?: ResizeObserver;
  private io?: IntersectionObserver;
  private fallbackTimer = 0;
  private cleanups: (() => void)[] = [];
  private contextLost = false;
  onContextLost?: () => void;

  constructor(opts: ApertureOptions) {
    this.o = opts;
    const { canvas, mobile } = opts;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobile, alpha: true, powerPreference: "high-performance" });
    this.dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
    this.renderer.setPixelRatio(this.dpr);
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const lost = (e: Event) => {
      e.preventDefault();
      this.contextLost = true;
      this.stop();
      this.onContextLost?.();
    };
    canvas.addEventListener("webglcontextlost", lost);
    this.cleanups.push(() => canvas.removeEventListener("webglcontextlost", lost));

    this.build();
    this.bindEvents();
    this.resize();
    // park in the "almost closed" pose so the first painted frame is correct
    this.applyPose(0);
    this.ready = true;
  }

  /* ----------------------------- build ----------------------------- */
  private track<T extends { dispose(): void }>(x: T) {
    this.disposables.push(x);
    return x;
  }

  private build() {
    const { mobile } = this.o;
    const scene = this.scene;
    scene.environment = this.track(studioEnvironment(this.renderer));
    scene.environmentIntensity = 1.0;
    scene.add(this.root);
    this.root.add(this.tilt);

    /* --- materials --- */
    const brushed = this.track(brushedTexture(512, 7));
    const turned = this.track(turnedTexture(1024, 11));
    const bladeMat = this.track(
      new THREE.MeshPhysicalMaterial({
        color: 0x3a424f,
        metalness: 1,
        roughness: 1,
        roughnessMap: brushed,
        bumpMap: brushed,
        bumpScale: 0.35,
        clearcoat: mobile ? 0 : 0.55,
        clearcoatRoughness: 0.22,
        anisotropy: mobile ? 0 : 0.55,
        envMapIntensity: 1.25,
      }),
    );
    const silverMat = this.track(
      new THREE.MeshPhysicalMaterial({
        color: 0x8893a1,
        metalness: 1,
        roughness: 1,
        roughnessMap: turned,
        bumpMap: turned,
        bumpScale: 0.25,
        envMapIntensity: 0.66,
      }),
    );
    const darkMat = this.track(
      new THREE.MeshPhysicalMaterial({
        color: 0x1a1e26,
        metalness: 1,
        roughness: 1,
        roughnessMap: turned,
        bumpMap: turned,
        bumpScale: 0.2,
        clearcoat: mobile ? 0 : 0.35,
        clearcoatRoughness: 0.3,
        envMapIntensity: 1.1,
      }),
    );
    const pinMat = this.track(new THREE.MeshStandardMaterial({ color: 0x9aa6b4, metalness: 1, roughness: 0.28, envMapIntensity: 1.2 }));
    const voidMat = this.track(new THREE.MeshStandardMaterial({ color: 0x07090d, metalness: 0.6, roughness: 0.65 }));
    const tunnelMat = this.track(
      new THREE.MeshStandardMaterial({ color: 0x1b212b, metalness: 1, roughness: 0.42, side: THREE.DoubleSide, envMapIntensity: 0.7 }),
    );

    /* --- fixed back plate + tunnel + core --- */
    const back = new THREE.Mesh(
      this.track(
        revolve(
          [
            [0.86, -0.1],
            [1.9, -0.1],
            [2.55, -0.1],
            [2.55, -0.16],
            [0.86, -0.16],
          ] as [number, number][],
          128,
        ),
      ),
      voidMat,
    );
    back.receiveShadow = true;
    this.tilt.add(back);

    const tunnel = new THREE.Mesh(
      this.track(
        revolve(
          [
            [0.86, -0.1],
            [0.86, -0.42],
            [0.74, -0.42],
            [0.74, -0.74],
            [0.6, -0.74],
            [0.6, -1.04],
            [0.45, -1.04],
            [0.45, -1.3],
            [0.0, -1.3],
          ],
          96,
        ),
      ),
      tunnelMat,
    );
    tunnel.receiveShadow = true;
    this.tilt.add(tunnel);

    this.coreGlow = new THREE.Mesh(this.track(new THREE.PlaneGeometry(2.2, 2.2)), this.track(glowMaterial(1.7, 2.6)));
    this.coreGlow.position.z = -1.24;
    this.tilt.add(this.coreGlow);

    this.halo = new THREE.Mesh(this.track(new THREE.PlaneGeometry(7.4, 7.4)), this.track(glowMaterial(2.6, 0.16)));
    this.halo.position.z = 0.2;
    this.tilt.add(this.halo);

    /* --- cam ring (rotating, slotted) --- */
    const camMat = this.track(
      new THREE.MeshPhysicalMaterial({
        color: 0x4a5461,
        metalness: 1,
        roughness: 1,
        roughnessMap: turned,
        bumpMap: turned,
        bumpScale: 0.3,
        envMapIntensity: 0.9,
      }),
    );
    this.camRing = new THREE.Mesh(
      this.track(
        revolve(
          [
            [0.9, -0.08],
            [0.9, -0.056],
            [0.916, -0.046],
            [1.644, -0.046],
            [1.66, -0.056],
            [1.66, -0.08],
          ],
          192,
          1.7,
        ),
      ),
      camMat,
    );
    this.camRing.receiveShadow = true;
    this.ringGroup.add(this.camRing);

    // radial slots (inlays): the pegs on each leaf travel along these
    let rMin = Infinity;
    let rMax = 0;
    const dLo = deltaFor(0.0);
    const dHi = deltaFor(D_MAX);
    for (let k = 0; k <= 40; k++) {
      const p = pegAngle(dHi + ((dLo - dHi) * k) / 40);
      rMin = Math.min(rMin, p.radius);
      rMax = Math.max(rMax, p.radius);
    }
    const slotAngle = pegAngle(dHi).angle;
    const nBlades = 9;
    const slotShapes: THREE.Shape[] = [];
    for (let i = 0; i < nBlades; i++) {
      const a = (i / nBlades) * Math.PI * 2 + slotAngle;
      const r0 = rMin - 0.05;
      const r1 = rMax + 0.05;
      const w = 0.04;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const pt = (r: number, o: number): [number, number] => [ca * r - sa * o, sa * r + ca * o];
      const slot = new THREE.Shape();
      slot.moveTo(...pt(r0, -w));
      slot.lineTo(...pt(r1, -w));
      slot.absarc(ca * r1, sa * r1, w, a - Math.PI / 2, a + Math.PI / 2, false);
      slot.lineTo(...pt(r0, w));
      slot.absarc(ca * r0, sa * r0, w, a + Math.PI / 2, a + (Math.PI * 3) / 2, false);
      slotShapes.push(slot);
    }
    const slots = new THREE.Mesh(this.track(new THREE.ShapeGeometry(slotShapes, 20)), voidMat);
    slots.position.z = -0.0455;
    this.ringGroup.add(slots);
    this.tilt.add(this.ringGroup);

    /* --- the iris --- */
    const blade = this.track(bladeGeometry());
    this.iris = new Iris(nBlades, blade, bladeMat, pinMat, true);
    this.tilt.add(this.iris.group);

    /* --- fixed bezel --- */
    const bezelProfile: [number, number][] = [
      [1.68, -0.12],
      [1.68, 0.11],
      [1.7, 0.145],
      [1.72, 0.16],
      [1.9, 0.16],
      [1.925, 0.145],
      [1.935, 0.12],
      [1.935, -0.12],
    ] as [number, number][];
    const bezel = new THREE.Mesh(this.track(revolve(bezelProfile, 192)), darkMat);
    bezel.castShadow = true;
    bezel.receiveShadow = true;
    this.tilt.add(bezel);

    // thin cobalt light line set into the bezel – first thing to wake up
    const lineGeo = this.track(new THREE.RingGeometry(1.745, 1.756, 192));
    this.hairline = new THREE.Mesh(lineGeo, this.track(new THREE.MeshBasicMaterial({ color: COBALT_BRIGHT.clone(), toneMapped: false })));
    this.hairline.position.z = 0.1635;
    this.tilt.add(this.hairline);

    // screws
    const { head, socket } = screwGeometries();
    this.track(head);
    this.track(socket);
    const screws = new THREE.InstancedMesh(head, pinMat, 6);
    const sockets = new THREE.InstancedMesh(socket, voidMat, 6);
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < 6; i++) {
      const a = ((i + 0.5) / 6) * Math.PI * 2;
      m4.makeRotationZ(a + 0.4);
      m4.setPosition(Math.cos(a) * 1.835, Math.sin(a) * 1.835, 0.172);
      screws.setMatrixAt(i, m4);
      m4.setPosition(Math.cos(a) * 1.835, Math.sin(a) * 1.835, 0.184);
      sockets.setMatrixAt(i, m4);
    }
    screws.castShadow = true;
    this.tilt.add(screws, sockets);

    /* --- rotating tick ring (follows the cam ring) --- */
    const tickRingProfile: [number, number][] = [
      [1.97, -0.12],
      [1.97, 0.11],
      [1.995, 0.14],
      [2.02, 0.15],
      [2.32, 0.15],
      [2.355, 0.135],
      [2.37, 0.1],
      [2.37, -0.12],
    ] as [number, number][];
    const tickRing = new THREE.Mesh(this.track(revolve(tickRingProfile, 192)), silverMat);
    tickRing.castShadow = true;
    tickRing.receiveShadow = true;
    this.ringGroup.add(tickRing);

    // engraved ticks
    const tickMinor = this.track(new THREE.BoxGeometry(0.009, 0.06, 0.006));
    const tickMajor = this.track(new THREE.BoxGeometry(0.014, 0.115, 0.006));
    const ticksA = new THREE.InstancedMesh(tickMinor, voidMat, 72);
    const ticksB = new THREE.InstancedMesh(tickMajor, voidMat, 12);
    let ia = 0;
    let ib = 0;
    for (let i = 0; i < 84; i++) {
      const a = (i / 84) * Math.PI * 2;
      const major = i % 7 === 0;
      const r = major ? 2.235 : 2.265;
      m4.makeRotationZ(a - Math.PI / 2);
      m4.setPosition(Math.cos(a) * r, Math.sin(a) * r, 0.151);
      (major ? ticksB : ticksA).setMatrixAt(major ? ib++ : ia++, m4);
    }
    ticksA.count = ia;
    ticksB.count = ib;
    this.ringGroup.add(ticksA, ticksB);

    // numerals (IBM Plex Mono, loaded by the page)
    const numTex = this.track(numeralTexture(2.04, 2.2, '"IBM Plex Mono", monospace'));
    const num = new THREE.Mesh(
      this.track(new THREE.PlaneGeometry(4.4, 4.4)),
      this.track(
        new THREE.MeshBasicMaterial({ color: 0x8e9bab, map: numTex, transparent: true, depthWrite: false, toneMapped: false }),
      ),
    );
    // plane spans -2.2..2.2; texture was authored for radius 2.2 → matches
    num.position.z = 0.1525;
    this.ringGroup.add(num);

    // knurled outer wall
    const knurlGeo = this.track(new THREE.BoxGeometry(0.03, 0.03, 0.2));
    const knurl = new THREE.InstancedMesh(knurlGeo, silverMat, 150);
    for (let i = 0; i < 150; i++) {
      const a = (i / 150) * Math.PI * 2;
      m4.makeRotationZ(a);
      m4.setPosition(Math.cos(a) * 2.375, Math.sin(a) * 2.375, 0.0);
      knurl.setMatrixAt(i, m4);
    }
    this.ringGroup.add(knurl);

    /* --- fixed outer shell --- */
    const shellProfile: [number, number][] = [
      [2.41, -0.2],
      [2.41, 0.13],
      [2.435, 0.16],
      [2.5, 0.16],
      [2.535, 0.13],
      [2.55, 0.08],
      [2.55, -0.2],
    ] as [number, number][];
    const shell = new THREE.Mesh(this.track(revolve(shellProfile, 192)), darkMat);
    shell.castShadow = true;
    shell.receiveShadow = true;
    this.tilt.add(shell);

    /* --- inner layers (revealed by the hotspots) --- */
    // 01 Digital presence: a precisely machined focus ring, deep in the barrel
    this.focusMat = this.track(
      new THREE.MeshStandardMaterial({ color: 0x20262f, metalness: 1, roughness: 0.3, emissive: COBALT_BRIGHT.clone(), emissiveIntensity: 0.1 }),
    );
    const focusRing = new THREE.Mesh(
      this.track(
        revolve(
          [
            [0.5, -0.585],
            [0.5, -0.55],
            [0.512, -0.538],
            [0.548, -0.538],
            [0.56, -0.55],
            [0.56, -0.585],
            [0.5, -0.585],
          ] as [number, number][],
          128,
        ),
      ),
      this.focusMat,
    );
    this.focusGroup.add(focusRing);
    const focusLine = new THREE.Mesh(
      this.track(new THREE.RingGeometry(0.52, 0.536, 128)),
      this.track(new THREE.MeshBasicMaterial({ color: ICE.clone(), toneMapped: false })),
    );
    focusLine.position.z = -0.536;
    this.focusGroup.add(focusLine);
    this.focusLine = focusLine;
    this.tilt.add(this.focusGroup);

    // 02 Interactive experiences: a second, smaller mechanism that wakes up
    this.mini = new Iris(7, blade, bladeMat, pinMat, false);
    this.miniGroup.add(this.mini.group);
    this.miniGroup.position.z = -0.66;
    this.miniGroup.scale.setScalar(0.34);
    this.tilt.add(this.miniGroup);

    // 03 Digital catalogues: a stack of fine leaves that fans open in depth
    this.stackMat = this.track(new THREE.MeshBasicMaterial({ color: COBALT_BRIGHT.clone(), toneMapped: false }));
    const discMat = this.track(new THREE.MeshStandardMaterial({ color: 0x252b35, metalness: 1, roughness: 0.34, envMapIntensity: 0.9 }));
    const radii = [0.74, 0.68, 0.62, 0.56, 0.5, 0.44];
    radii.forEach((r) => {
      const disc = new THREE.Mesh(this.track(new THREE.CylinderGeometry(r, r, 0.012, 96, 1)), discMat);
      disc.rotation.x = Math.PI / 2;
      const rim = new THREE.Mesh(this.track(new THREE.TorusGeometry(r, 0.0035, 6, 128)), this.stackMat);
      rim.position.z = 0.0065;
      disc.add(new THREE.Group()); // keeps disc local axes simple
      const g = new THREE.Group();
      g.add(disc, rim);
      this.stackGroup.add(g);
      this.stackDiscs.push(g as unknown as THREE.Mesh);
    });
    this.tilt.add(this.stackGroup);

    /* --- lights --- */
    const key = new THREE.SpotLight(0xdfe8f5, 420, 40, 0.5, 0.9, 2);
    key.position.set(-5, 6, 10);
    key.target.position.set(0, 0, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(mobile ? 512 : 1536, mobile ? 512 : 1536);
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.012;
    key.shadow.radius = 4;
    key.shadow.camera.near = 6;
    key.shadow.camera.far = 24;
    this.key = key;
    scene.add(key, key.target);

    const rim = new THREE.DirectionalLight(0x8aa4e8, 0.5);
    rim.position.set(6, -3, 6);
    scene.add(rim);

    this.core = new THREE.PointLight(COBALT_BRIGHT, 0, 6, 2);
    this.core.position.set(0, 0, -0.5);
    this.tilt.add(this.core);

    /* --- hotspot anchors on the outer shell --- */
    [34, 0, -34].forEach((deg) => {
      const a = (deg * Math.PI) / 180;
      const o = new THREE.Object3D();
      o.position.set(Math.cos(a) * 2.475, Math.sin(a) * 2.475, 0.17);
      this.tilt.add(o);
      this.anchors.push(o);
    });
  }
  private focusLine!: THREE.Mesh;

  /* ---------------------------- events ----------------------------- */
  private bindEvents() {
    const { canvas, mobile, reduced } = this.o;
    const host = canvas.parentElement ?? canvas;
    this.ro = new ResizeObserver(() => {
      this.resize();
      if (!this.running) this.renderOnce();
    });
    this.ro.observe(host);
    this.io = new IntersectionObserver(
      (es) => {
        this.visible = es.some((e) => e.isIntersecting);
        this.syncLoop();
      },
      { threshold: 0 },
    );
    this.io.observe(canvas);

    const onVis = () => this.syncLoop();
    document.addEventListener("visibilitychange", onVis);
    this.cleanups.push(() => document.removeEventListener("visibilitychange", onVis));

    if (!reduced) {
      const onMove = (e: PointerEvent) => {
        if (e.pointerType === "touch" && e.buttons === 0 && e.pressure === 0) return;
        const r = canvas.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const span = mobile ? r.width : Math.max(window.innerWidth * 0.5, 500);
        this.tx = clamp((e.clientX - cx) / span, -1, 1);
        this.ty = clamp((e.clientY - cy) / span, -1, 1);
      };
      const onLeave = () => {
        this.tx = 0;
        this.ty = 0;
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerup", onLeave, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
      this.cleanups.push(() => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onLeave);
        document.documentElement.removeEventListener("pointerleave", onLeave);
      });
    }
  }

  private resize() {
    const host = this.o.canvas.parentElement ?? this.o.canvas;
    const w = Math.max(1, host.clientWidth);
    const h = Math.max(1, host.clientHeight);
    this.size = { w, h };
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    const aspect = w / h;
    // frame the 5.1-unit-wide object with breathing room, whatever the shape
    const fitH = this.o.mobile ? 6.3 : 6.95;
    const visibleH = Math.max(fitH, fitH / aspect);
    this.dist = visibleH / (2 * Math.tan((this.camera.fov * Math.PI) / 360));
    this.camera.updateProjectionMatrix();
  }

  /* --------------------------- public API -------------------------- */
  setHotspots(els: HTMLElement[]) {
    this.hotspotEls = els;
  }
  setMode(m: Mode) {
    this.mode = m;
    if (this.o.reduced) {
      this.snapToTargets();
      this.renderOnce();
    }
  }
  /** Begin the opening choreography (call once the site intro has cleared). */
  start() {
    if (this.t0 >= 0) return;
    this.t0 = performance.now();
    if (this.o.reduced) {
      this.finishOpening();
      return;
    }
    // Safety net: the sequence can never be left half-open.
    this.fallbackTimer = window.setTimeout(() => this.finishOpening(), 6500);
    this.syncLoop();
  }
  /** Draw the closed, waiting pose (used before the intro completes). */
  renderOnce() {
    if (this.contextLost) return;
    this.updateFrame(0, true);
    this.renderer.render(this.scene, this.camera);
  }

  private finishOpening() {
    window.clearTimeout(this.fallbackTimer);
    if (!this.opened) {
      this.opened = true;
      this.o.onOpened?.();
    }
    if (this.o.reduced) {
      this.snapToTargets();
      this.renderOnce();
    }
  }

  private snapToTargets() {
    const t = this.targets();
    this.d = t.d;
    this.layer = [t.layer[0], t.layer[1], t.layer[2]];
    this.opened = true;
  }

  private targets() {
    const m = this.mode;
    const d = m === 0 ? 0.8 : m === 1 ? 0.6 : m === 2 ? 0.72 : 0.7;
    return { d, layer: [m === 0 ? 1 : 0, m === 1 ? 1 : 0, m === 2 ? 1 : 0] };
  }

  /* ----------------------------- loop ------------------------------ */
  private syncLoop() {
    const should = this.ready && this.visible && !document.hidden && this.t0 >= 0 && !this.o.reduced && !this.contextLost;
    if (should && !this.running) {
      this.running = true;
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    } else if (!should && this.running) {
      this.stop();
    }
  }
  private stop() {
    this.running = false;
    cancelAnimationFrame(this.raf);
  }

  private tick = (now: number) => {
    if (!this.running) return;
    const dt = Math.min(0.12, (now - this.last) / 1000);
    this.last = now;
    this.updateFrame(dt, false, now);
    this.renderer.render(this.scene, this.camera);
    this.adapt(dt);
    this.raf = requestAnimationFrame(this.tick);
  };

  /** Graceful degradation on weak GPUs. */
  private adapt(dt: number) {
    if (!this.opened) return;
    this.frameTimes.push(dt);
    if (this.frameTimes.length < 90) return;
    const avg = this.frameTimes.reduce((a, b) => a + b, 0) / this.frameTimes.length;
    this.frameTimes = [];
    if (avg > 0.03 && this.dpr > 1) {
      this.dpr = Math.max(1, this.dpr * 0.75);
      this.renderer.setPixelRatio(this.dpr);
      this.renderer.setSize(this.size.w, this.size.h, false);
    } else if (avg > 0.034 && this.renderer.shadowMap.enabled) {
      this.renderer.shadowMap.enabled = false;
      this.key.castShadow = false;
      this.scene.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.material) (m.material as THREE.Material).needsUpdate = true;
      });
    }
  }

  private openingProgress(now: number) {
    if (this.t0 < 0) return 0;
    const t = (now - this.t0) / 1000;
    return t;
  }

  private applyPose(openAmt: number) {
    this.d = 0.075 + (this.targets().d - 0.075) * openAmt;
  }

  private updateFrame(dt: number, still: boolean, now = performance.now()) {
    const reduced = this.o.reduced;
    this.time += dt;
    const t = this.openingProgress(now);

    /* --- scroll: the aperture "stops down" as the hero leaves --- */
    const leave = clamp(window.scrollY / (window.innerHeight * 0.95));

    /* --- opening choreography ---
       0.0–1.0  closed, hairline of cobalt wakes, edges catch the light
       1.0–4.2  leaves open (eased, mechanical), light floods the barrel
       4.2→     alive: breathing, pointer-reactive                        */
    let open = 0;
    let wake = 0;
    if (reduced) {
      open = 1;
      wake = 1;
    } else if (this.t0 >= 0) {
      wake = clamp(t / 1.1);
      open = easeInOut(clamp((t - 1.0) / 3.2));
      if (t > 4.4) this.finishOpening();
    }
    if (still && this.t0 < 0) {
      open = 0;
      wake = 0.35;
    }

    /* --- targets --- */
    const tg = this.targets();
    const settle = open >= 1;
    const baseD = 0.075 + (tg.d - 0.075) * open;
    // while opening, the clock is the single source of truth (never lags on slow GPUs)
    if (reduced || still || !settle) this.d = baseD;
    else this.d = damp(this.d, baseD, 3.2, dt);
    let d = this.d;
    if (settle && !reduced) {
      d += Math.sin(this.time * 0.7) * 0.012; // breathing
    }
    d *= 1 - 0.5 * leave;
    d = clamp(d, 0.05, D_MAX - 0.02);

    for (let i = 0; i < 3; i++) {
      this.layer[i] = reduced || still ? tg.layer[i] : damp(this.layer[i], tg.layer[i], 3.2, dt);
    }

    /* --- kinematics --- */
    const delta = this.iris.set(d);
    const rho = pegAngle(delta).angle - pegAngle(deltaFor(D_MAX)).angle;
    this.ringGroup.rotation.z = rho; // cam ring + tick ring share one drive

    /* --- inner layers --- */
    const [lp, le, lc] = this.layer;
    this.focusMat.emissiveIntensity = 0.12 + lp * 3.2;
    this.focusLine.visible = lp > 0.02;
    (this.focusLine.material as THREE.MeshBasicMaterial).color.copy(ICE).multiplyScalar(0.25 + lp * 0.85);
    this.focusGroup.scale.setScalar(1 + lp * 0.0);

    this.miniGroup.visible = le > 0.01;
    this.miniGroup.scale.setScalar(0.12 + le * 0.24);
    this.miniGroup.rotation.z = this.time * 0.18 * le;
    this.mini.set(0.1 + 0.34 * (0.5 + 0.5 * Math.sin(this.time * 0.9 - 1.2)) * le + 0.06);

    this.stackGroup.visible = lc > 0.01;
    this.stackDiscs.forEach((g, i) => {
      g.position.z = -0.2 - i * (0.02 + lc * 0.125);
      g.scale.setScalar(0.55 + lc * 0.45);
    });
    this.stackMat.color.copy(COBALT_BRIGHT).multiplyScalar(0.3 + lc * 1.3);

    /* --- light --- */
    const openness = clamp(d / D_MAX);
    const spark = wake * (0.35 + 0.65 * openness);
    const pulse = 1 + (reduced ? 0 : Math.sin(this.time * 0.9) * 0.05);
    this.core.intensity = (1.5 + 14 * openness + lp * 4 + le * 5 + lc * 4) * wake * pulse * (1 + leave * 0.5);
    const gm = this.coreGlow.material as THREE.ShaderMaterial;
    gm.uniforms.uI.value = (0.25 + 2.3 * openness + lp * 0.35) * wake * pulse;
    gm.uniforms.uT.value = this.time;
    const hm = this.halo.material as THREE.ShaderMaterial;
    hm.uniforms.uI.value = (0.035 + 0.13 * openness + 0.12 * leave) * wake;
    (this.hairline.material as THREE.MeshBasicMaterial).color.copy(COBALT_BRIGHT).multiplyScalar(0.15 + wake * 1.9 * (1 - 0.35 * openness));
    void spark;

    /* --- pointer: orientation + lighting + reflections --- */
    if (reduced || still) {
      this.px = 0;
      this.py = 0;
    } else {
      this.px = damp(this.px, this.tx, 3.2, dt);
      this.py = damp(this.py, this.ty, 3.2, dt);
    }
    const idleX = reduced ? 0 : Math.sin(this.time * 0.31) * 0.025;
    const idleY = reduced ? 0 : Math.cos(this.time * 0.27) * 0.03;
    this.tilt.rotation.y = this.px * 0.32 + idleY;
    this.tilt.rotation.x = this.py * 0.26 + idleX;
    this.scene.environmentRotation.set(this.py * 0.35, this.px * 0.7 + 0.35, 0);
    this.key.position.set(-5 + this.px * 3.5, 6 - this.py * 3, 10);
    this.core.position.x = this.px * 0.18;
    this.core.position.y = -this.py * 0.18;

    /* --- camera: slow push-in while opening, scroll pulls focus --- */
    const push = 1 - 0.1 * easeInOut(clamp(t / 4.4)) * (reduced ? 0 : 1);
    this.camera.position.set(0, 0, this.dist * push * (1 - 0.14 * leave));
    this.camera.lookAt(0, 0, 0);
    this.root.rotation.z = leave * -0.35;

    // fade out as it leaves the viewport
    const op = reduced ? 1 : clamp(1 - Math.max(0, leave - 0.45) * 1.9);
    if (Math.abs(op - this.lastOpacity) > 0.004) {
      this.o.canvas.style.opacity = String(op);
      this.lastOpacity = op;
    }

    this.placeHotspots();
  }

  private v = new THREE.Vector3();
  private placeHotspots() {
    if (!this.hotspotEls.length) return;
    const { w, h } = this.size;
    this.root.updateMatrixWorld(true);
    this.camera.updateMatrixWorld(true);
    this.anchors.forEach((a, i) => {
      const el = this.hotspotEls[i];
      if (!el) return;
      a.getWorldPosition(this.v);
      this.v.project(this.camera);
      el.style.transform = `translate3d(${((this.v.x + 1) / 2) * w}px, ${((1 - this.v.y) / 2) * h}px, 0) translate(-50%, -50%)`;
    });
  }

  /* ---------------------------- teardown --------------------------- */
  dispose() {
    this.stop();
    window.clearTimeout(this.fallbackTimer);
    this.ro?.disconnect();
    this.io?.disconnect();
    this.cleanups.forEach((f) => f());
    this.cleanups = [];
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      if (m.geometry) m.geometry.dispose();
    });
    this.disposables.forEach((d) => d.dispose());
    this.renderer.dispose();
    this.renderer.forceContextLoss();
  }
}
