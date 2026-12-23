// Three.js presentation layer: loads the Blender-built assets, animates all
// actors from the PortSim state, handles picking/camera/lighting and HTML labels.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { Sky } from "three/addons/objects/Sky.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const MODEL_FILES = [
  ["world", "world.glb"],
  ["ship", "ship.glb"],
  ["truck", "truck.glb"],
  ["train", "train.glb"],
  ["worker", "worker.glb"],
  ["shiploader", "shiploader.glb"],
  ["stacker", "stacker.glb"],
  ["gantry", "gantry.glb"],
];

const CAMPUS_CENTER = new THREE.Vector3(820, 25, 980);

function deviceDpr() {
  return (typeof window !== "undefined" && window.devicePixelRatio) || 1;
}
// "高" draws at native CSS resolution (capped at 1x to keep high-DPI screens fast).
function highPixelRatio() {
  return Math.min(deviceDpr(), 1.0);
}
// "自动" starts slightly below native on high-DPI monitors (1.5x Windows scaling
// is the common case) and scales down further only when FPS actually drops.
function autoBasePixelRatio() {
  const dpr = deviceDpr();
  const hi = highPixelRatio();
  return dpr > 1.15 ? Math.max(0.72, hi * 0.85) : hi;
}
// "性能": shadows off + 0.72x render scale, 55-60 FPS on integrated GPUs.
function lowPixelRatio() {
  return Math.max(0.6, Math.min(0.72, highPixelRatio() * 0.72));
}

const LIGHT_PRESETS = {
  day: {
    label: "白昼",
    elevation: 30,
    azimuth: 215,
    turbidity: 1.8,
    rayleigh: 1.05,
    mieCoefficient: 0.0022,
    mieDirectionalG: 0.82,
    sunColor: 0xfff2dd,
    sunIntensity: 3.0,
    hemiSky: 0xbcdcff,
    hemiGround: 0x4a3e32,
    hemiIntensity: 0.5,
    fillColor: 0x8fb7ff,
    fillIntensity: 0.25,
    exposure: 0.5,
    fogColor: 0xa9c3d6,
    fogNear: 2500,
    fogFar: 15000,
    waterColor: 0x16506a,
    waterRough: 0.12,
    envIntensity: 0.38,
  },
  dusk: {
    label: "黄昏",
    elevation: 4.6,
    azimuth: 238,
    turbidity: 7.8,
    rayleigh: 2.5,
    mieCoefficient: 0.0075,
    mieDirectionalG: 0.86,
    sunColor: 0xff9450,
    sunIntensity: 3.1,
    hemiSky: 0x9388b8,
    hemiGround: 0x3c2a20,
    hemiIntensity: 0.36,
    fillColor: 0x6d7cc8,
    fillIntensity: 0.24,
    exposure: 0.5,
    fogColor: 0xcaa085,
    fogNear: 1500,
    fogFar: 7800,
    waterColor: 0x2b3d4c,
    waterRough: 0.12,
    envIntensity: 0.28,
  },
  night: {
    label: "夜间",
    elevation: -8.5,
    azimuth: 215,
    turbidity: 1.6,
    rayleigh: 0.25,
    mieCoefficient: 0.002,
    mieDirectionalG: 0.55,
    sunColor: 0x8aa6ff,
    sunIntensity: 0.2,
    hemiSky: 0x203258,
    hemiGround: 0x070b12,
    hemiIntensity: 0.26,
    fillColor: 0x4260a4,
    fillIntensity: 0.12,
    exposure: 0.46,
    fogColor: 0x070d18,
    fogNear: 1400,
    fogFar: 6500,
    waterColor: 0x071a26,
    waterRough: 0.08,
    envIntensity: 0.16,
  },
};

function assetUrl(file) {
  const base = (typeof window !== "undefined" && window.__XZPORT_ASSET_BASE__) || "/assets/models/";
  return base + file;
}
function textureUrl(file) {
  const base = (typeof window !== "undefined" && window.__XZPORT_TEX_BASE__) || "/assets/textures/";
  return base + file;
}
function dampAngle(current, target, lambda, dt) {
  let d = target - current;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return current + d * (1 - Math.exp(-lambda * dt));
}
function damp(current, target, lambda, dt) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export class PortScene {
  constructor({ container, labelLayer, world, onSelect, onProgress }) {
    this.container = container;
    this.labelLayer = labelLayer;
    this.world = world;
    this.onSelect = onSelect || (() => {});
    this.onProgress = onProgress || (() => {});
    this.loader = new GLTFLoader();
    this.templates = {};
    this.actors = new Map();
    this.labels = new Map();
    this.labelTimer = 0;
    this.selection = null;
    this.selectionInfo = null;
    this.timePreset = "day";
    this.quality = "high";
    this.autoLowScale = 1;
    this.pointerDown = null;
    this.cameraTween = null;
    this.clock = new THREE.Clock();
    this.realTime = 0;
    this.autoRotate = false;
    this.pickables = [];
    this.materials = new Set();
    this.maxAniso = 8;
    this.gantryPhases = {};
    this._ready = false;
  }

  async init() {
    const { container } = this;
    const renderer = new THREE.WebGLRenderer({
      antialias: false,
      powerPreference: "high-performance",
      // Standard depth is noticeably faster than logarithmicDepthBuffer on
      // integrated GPUs (early-Z stays available). A near plane of 2 m keeps
      // enough precision for road markings at the port's ~1.5 km scale.
      logarithmicDepthBuffer: false,
      stencil: false,
    });
    renderer.setPixelRatio(autoBasePixelRatio());
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.5;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.domElement.id = "port-canvas";
    container.appendChild(renderer.domElement);
    this.renderer = renderer;
    this.maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const scene = new THREE.Scene();
    this.scene = scene;
    const aspect = (container.clientWidth || window.innerWidth) / (container.clientHeight || window.innerHeight);
    this.camera = new THREE.PerspectiveCamera(40, aspect, 2.0, 16000);
    this.camera.position.set(1390, 610, -920);
    const controls = new OrbitControls(this.camera, renderer.domElement);
    controls.target.set(520, 12, 360);
    controls.enableDamping = true;
    controls.dampingFactor = 0.065;
    controls.minDistance = 30;
    controls.maxDistance = 2500;
    controls.maxPolarAngle = 1.495;
    controls.autoRotateSpeed = 0.32;
    controls.screenSpacePanning = false;
    controls.update();
    this.controls = controls;

    // ---- environment / sky ----
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    this.pmrem = pmrem;
    const sky = new Sky();
    sky.scale.setScalar(45000);
    scene.add(sky);
    this.sky = sky;
    this.sunDir = new THREE.Vector3();
    this.sun = new THREE.DirectionalLight(0xfff0d8, 2.8);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    this.sun.shadow.camera.near = 20;
    this.sun.shadow.camera.far = 2600;
    this.sun.shadow.camera.left = -700;
    this.sun.shadow.camera.right = 700;
    this.sun.shadow.camera.top = 620;
    this.sun.shadow.camera.bottom = -620;
    this.sun.shadow.bias = -0.00035;
    this.sun.shadow.normalBias = 1.1;
    this.sun.target.position.set(520, 0, 360);
    scene.add(this.sun);
    scene.add(this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xcfe5ff, 0x4d4238, 0.62);
    scene.add(this.hemi);
    this.fill = new THREE.DirectionalLight(0x8fb7ff, 0.55);
    this.fill.position.set(-600, 300, 600);
    scene.add(this.fill);
    this.ambient = new THREE.AmbientLight(0x20304f, 0.0);
    scene.add(this.ambient);
    scene.fog = new THREE.Fog(0xbccedb, 1300, 7600);

    // ---- water ----
    const texLoader = new THREE.TextureLoader();
    let waterNormal = null;
    try {
      const embeddedTextures = (typeof window !== "undefined" && window.__XZPORT_EMBEDDED_TEXTURES__) || null;
      const texSrc = embeddedTextures && embeddedTextures["water_normal.png"] ? embeddedTextures["water_normal.png"] : textureUrl("water_normal.png");
      waterNormal = await texLoader.loadAsync(texSrc);
      waterNormal.wrapS = waterNormal.wrapT = THREE.RepeatWrapping;
      waterNormal.repeat.set(34, 3.2);
      waterNormal.anisotropy = this.maxAniso;
    } catch (err) {
      console.warn("water normal texture failed", err);
    }
    this.waterNormal = waterNormal;
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x1e5263,
      roughness: 0.14,
      metalness: 0.28,
      normalMap: waterNormal || null,
      normalScale: new THREE.Vector2(0.62, 0.62),
      envMapIntensity: 0.8,
    });
    this.waterMat = waterMat;
    const water = new THREE.Mesh(new THREE.PlaneGeometry(9400, 194, 1, 1), waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.set(600, this.world.coordinate_system.water_y, -86);
    water.name = "water";
    scene.add(water);
    this.water = water;
    this.wakeTexture = this._makeWakeTexture();

    // ---- selected object ring ----
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x58e8ff, transparent: true, opacity: 0.86, side: THREE.DoubleSide, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.0, 72), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.visible = false;
    ring.renderOrder = 5;
    scene.add(ring);
    this.selectionRing = ring;

    // ---- load models ----
    const totalSteps = MODEL_FILES.length;
    for (let i = 0; i < MODEL_FILES.length; i++) {
      const [key, file] = MODEL_FILES[i];
      this.onProgress({ step: i, total: totalSteps, key, label: key === "world" ? "加载港区实景模型" : `加载 ${key} 资产` });
      // let the browser paint the progress text
      await new Promise((r) => setTimeout(r, 0));
      const gltf = await this._loadGltf(file);
      this._collectMaterials(gltf.scene);
      if (key === "world") {
        this._prepWorld(gltf.scene);
        this.worldScene = gltf.scene;
        scene.add(gltf.scene);
      } else {
        this._prepTemplate(gltf.scene);
        this.templates[key] = gltf.scene;
      }
      this.onProgress({ step: i + 1, total: totalSteps, key, label: key === "world" ? "港区模型就绪" : `${key} 资产就绪` });
    }
    // post-processing material setup for actors (shared material instances)
    for (const kind of ["ship", "truck", "train", "worker", "shiploader", "stacker", "gantry"]) {
      this.templates[kind].traverse((o) => {
        if (o.isMesh && o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          for (const m of mats) {
            if (m.map) m.map.anisotropy = this.maxAniso;
          }
        }
      });
    }
    this.applyLightPreset("day");
    this._bindPointer();
    window.addEventListener("resize", () => this.resize());
    if (typeof ResizeObserver !== "undefined") {
      this._ro = new ResizeObserver(() => this.resize());
      this._ro.observe(container);
    }
    this._ready = true;
  }

  async _loadGltf(file) {
    const embedded = (typeof window !== "undefined" && window.__XZPORT_EMBEDDED_ASSETS__) || null;
    if (embedded && embedded[file]) {
      const dataUrl = `data:application/octet-stream;base64,${embedded[file]}`;
      const buf = await fetch(dataUrl).then((r) => r.arrayBuffer());
      return await this.loader.parseAsync(buf, "");
    }
    return await this.loader.loadAsync(assetUrl(file));
  }

  _collectMaterials(root) {
    root.traverse((o) => {
      if (o.isMesh && o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) this.materials.add(m);
      }
    });
  }

  _prepWorld(root) {
    const detail = { frames: [], signs: [], trees: [], micro: [] };
    const MICRO = new Set(["W_Rubber", "W_Hazard_Yellow", "W_Hazard_Black", "W_Solar_Panel", "W_Trim_Alu", "W_Steel_Black", "W_Steel_Galv"]);
    root.traverse((o) => {
      if (!o.isMesh) return;
      // Aerial detail LOD: window frames, 3D lettering and tree canopies are
      // several hundred thousand triangles that are sub-pixel from overview
      // cameras. They are restored automatically in close-up / campus views.
      if (o.name === "W_Frame_Dark") detail.frames.push(o);
      else if (o.name === "W_Sign_White" || o.name === "W_Sign_Orange") detail.signs.push(o);
      else if (/^W_Tree_/.test(o.name)) detail.trees.push(o);
      else if (MICRO.has(o.name)) detail.micro.push(o);
      const matName = (Array.isArray(o.material) ? o.material[0]?.name : o.material?.name) || "";
      const isGround = /Ground_|Farm|Field/.test(matName) || /^W_Ground/.test(o.name);
      o.receiveShadow = true;
      // Only large opaque masses cast shadows. Thin trim, frames, signs, steel
      // and glass make up most of the world's draw calls in the shadow pass but
      // contribute almost nothing visible at port scale.
      o.castShadow = !isGround && /^(Wall_|Cladding_|Roof_|Coal_Pile|Container_|Steel_Dark|Wood$)/.test(matName);
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          if (m.map) m.map.anisotropy = this.maxAniso;
          m.envMapIntensity = 0.6;
          if (m.name === "Coal_Pile") m.side = THREE.DoubleSide;
        }
        o.material.needsUpdate = true;
      }
    });
    this.worldDetail = detail;
    this._detailState = { frames: null, signs: null, trees: null, micro: null };
  }

  _updateWorldDetail() {
    const d = this.worldDetail;
    if (!d || !this.controls) return;
    const st = this._detailState || (this._detailState = { frames: null, signs: null, trees: null, micro: null });
    const cam = this.camera.position;
    // Campus window frames: only when the camera is close to the campus.
    const frames = cam.y < 260 && cam.distanceTo(CAMPUS_CENTER) < 480;
    // 3D lettering is only readable from low / close camera positions.
    const signs = cam.y < 150;
    // Tree canopies are merged into 3 meshes; hide them from high aerial views.
    const trees = cam.y < 320;
    // Small props (railings, hazard stripes, tires, solar panels, poles, ...)
    // vanish into sub-pixel noise from the overview; restore them close-up.
    const micro = cam.y < 320;
    if (st.frames !== frames) {
      for (const m of d.frames) m.visible = frames;
      st.frames = frames;
    }
    if (st.signs !== signs) {
      for (const m of d.signs) m.visible = signs;
      st.signs = signs;
    }
    if (st.trees !== trees) {
      for (const m of d.trees) m.visible = trees;
      st.trees = trees;
    }
    if (st.micro !== micro) {
      for (const m of d.micro) m.visible = micro;
      st.micro = micro;
    }
  }

  _prepTemplate(root) {
    root.traverse((o) => {
      if (!o.isMesh) return;
      o.castShadow = true;
      o.receiveShadow = true;
      if (o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) m.envMapIntensity = 0.72;
      }
    });
  }

  _makeWakeTexture() {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 128;
    const g = c.getContext("2d");
    g.clearRect(0, 0, 256, 128);
    const grad = g.createLinearGradient(0, 0, 256, 0);
    grad.addColorStop(0, "rgba(255,255,255,0)");
    grad.addColorStop(0.35, "rgba(235,250,255,0.42)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    for (let i = 0; i < 26; i++) {
      const w = 240 - i * 7;
      const h = 7 + i * 1.2;
      g.globalAlpha = 0.2 + (i % 5) * 0.05;
      g.beginPath();
      g.ellipse(28 + i * 8, 64, w * 0.12, h * 0.5, 0, 0, Math.PI * 2);
      g.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  applyLightPreset(name) {
    const p = LIGHT_PRESETS[name] || LIGHT_PRESETS.day;
    this.timePreset = name;
    const u = this.sky.material.uniforms;
    const phi = THREE.MathUtils.degToRad(90 - p.elevation);
    const theta = THREE.MathUtils.degToRad(p.azimuth);
    this.sunDir.setFromSphericalCoords(1, phi, theta);
    u.sunPosition.value.copy(this.sunDir);
    u.turbidity.value = p.turbidity;
    u.rayleigh.value = p.rayleigh;
    u.mieCoefficient.value = p.mieCoefficient;
    u.mieDirectionalG.value = p.mieDirectionalG;
    this.sun.color.setHex(p.sunColor);
    this.sun.intensity = p.sunIntensity;
    const target = new THREE.Vector3(520, 0, 360);
    this.sun.target.position.copy(target);
    this.sun.position.copy(target).addScaledVector(this.sunDir, 900);
    this.hemi.color.setHex(p.hemiSky);
    this.hemi.groundColor.setHex(p.hemiGround);
    this.hemi.intensity = p.hemiIntensity;
    this.fill.color.setHex(p.fillColor);
    this.fill.intensity = p.fillIntensity;
    this.ambient.intensity = name === "night" ? 0.36 : 0.0;
    this.renderer.toneMappingExposure = p.exposure;
    this.scene.fog.color.setHex(p.fogColor);
    this.scene.fog.near = p.fogNear;
    this.scene.fog.far = p.fogFar;
    this.waterMat.color.setHex(p.waterColor);
    this.waterMat.roughness = p.waterRough;
    this.waterMat.envMapIntensity = Math.max(0.45, p.envIntensity + 0.2);
    for (const m of this.materials) {
      if ("envMapIntensity" in m) m.envMapIntensity = p.envIntensity;
    }
    // night: dim the sun shadow and lift ambient/hemisphere
    if (name === "night") {
      this.sun.shadow.intensity = 0.45;
    } else {
      this.sun.shadow.intensity = 1.0;
    }
    this.lightPreset = p;
  }

  setQuality(q, opts = {}) {
    const auto = Boolean(opts.auto);
    this.quality = q;
    this.autoScale = 1;
    this.autoLowScale = 1;
    let ratio;
    if (q === "low") {
      ratio = lowPixelRatio();
      this.renderer.shadowMap.enabled = false;
      this.sun.castShadow = false;
    } else {
      ratio = auto ? autoBasePixelRatio() : highPixelRatio();
      this.renderer.shadowMap.enabled = true;
      this.sun.castShadow = true;
      this.sun.shadow.mapSize.set(1024, 1024);
      this.renderer.shadowMap.needsUpdate = true;
      if (this.sun.shadow.map) {
        this.sun.shadow.map.dispose();
        this.sun.shadow.map = null;
      }
    }
    this.renderer.setPixelRatio(ratio);
    for (const m of this.materials) m.needsUpdate = true;
    this.resize();
    this.renderer.shadowMap.needsUpdate = true;
  }

  // Used by the auto-quality controller: keep shadows on, trade render scale.
  setAutoRenderScale(scale) {
    if (!this.renderer || this.quality === "low") return;
    this.autoScale = Math.max(0.7, Math.min(1.1, Number(scale) || 1));
    this.renderer.setPixelRatio(autoBasePixelRatio() * this.autoScale);
    this.resize();
  }

  // Used by the auto-quality controller after it has fallen back to "性能":
  // under sustained external GPU load, trade additional resolution for FPS.
  setLowRenderScale(scale) {
    if (!this.renderer || this.quality !== "low") return;
    this.autoLowScale = Math.max(0.72, Math.min(1, Number(scale) || 1));
    this.renderer.setPixelRatio(lowPixelRatio() * this.autoLowScale);
    this.resize();
  }

  resize() {
    if (!this.renderer) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = this.container.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  setAutoRotate(on) {
    this.autoRotate = Boolean(on);
    this.controls.autoRotate = this.autoRotate;
  }

  setCameraPreset(name, duration = 1.1) {
    const preset = (this.world.cameras && this.world.cameras[name]) || null;
    if (!preset) return;
    this.flyTo(new THREE.Vector3(...preset.pos), new THREE.Vector3(...preset.target), duration);
  }

  flyTo(position, target, duration = 1.0) {
    this.cameraTween = {
      fromPos: this.camera.position.clone(),
      toPos: position.clone(),
      fromTarget: this.controls.target.clone(),
      toTarget: target.clone(),
      t: 0,
      dur: Math.max(0.05, duration),
    };
  }

  setSelection(id) {
    this.selection = id || null;
  }

  _bindPointer() {
    const el = this.renderer.domElement;
    el.addEventListener("pointerdown", (e) => {
      this.pointerDown = { x: e.clientX, y: e.clientY, t: performance.now() };
    });
    el.addEventListener("pointerup", (e) => {
      const d = this.pointerDown;
      this.pointerDown = null;
      if (!d) return;
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 5) return;
      if (e.button !== 0) return;
      this._pick(e.clientX, e.clientY);
    });
  }

  _pick(clientX, clientY) {
    if (!this.actors.size) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ndc = new THREE.Vector2(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    const ray = new THREE.Raycaster();
    ray.setFromCamera(ndc, this.camera);
    const roots = [];
    for (const wrap of this.actors.values()) if (wrap.root.visible) roots.push(wrap.root);
    const hits = ray.intersectObjects(roots, true);
    if (!hits.length) {
      this.onSelect(null);
      return;
    }
    let o = hits[0].object;
    while (o && !o.userData.actorId) o = o.parent;
    this.onSelect(o?.userData.actorId || null);
  }

  // ------------------------------------------------------------- actor clones
  _cloneTemplate(templateKey, actorKey, scale = 1) {
    const tmpl = this.templates[templateKey];
    if (!tmpl) throw new Error(`missing template ${templateKey}`);
    const root = tmpl.clone(true);
    root.userData.actorId = actorKey;
    root.traverse((o) => {
      o.userData.actorId = actorKey;
      if (o.isMesh) {
        o.castShadow = true;
        o.receiveShadow = true;
        o.frustumCulled = true;
      }
    });
    root.visible = false;
    this.scene.add(root);
    return root;
  }

  _createShipActor(id) {
    const key = `ship:${id}`;
    if (this.actors.has(key)) return this.actors.get(key);
    const root = this._cloneTemplate("ship", key);
    root.name = "actor_" + key;
    const nodes = {
      hatch: root.getObjectByName("HatchCovers"),
      cargo: root.getObjectByName("Cargo"),
    };
    // foam wake plane (behind the stern, local -X)
    const wakeMat = new THREE.MeshBasicMaterial({
      map: this.wakeTexture,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      side: THREE.DoubleSide,
      fog: false,
      toneMapped: false,
    });
    const wake = new THREE.Mesh(new THREE.PlaneGeometry(64, 18), wakeMat);
    wake.rotation.x = -Math.PI / 2;
    wake.position.set(-44, 0.04, 0);
    wake.visible = false;
    wake.renderOrder = 2;
    root.add(wake);
    const wrap = { key, kind: "ship", id, root, nodes, wake, lastU: null, lastV: null };
    this.actors.set(key, wrap);
    return wrap;
  }

  _createTruckActor(id) {
    const key = `truck:${id}`;
    if (this.actors.has(key)) return this.actors.get(key);
    const root = this._cloneTemplate("truck", key);
    root.name = "actor_" + key;
    const tipper = root.getObjectByName("Tipper");
    const coal = root.getObjectByName("CoalLoad");
    const wheels = [];
    root.traverse((o) => {
      if (/^Wheel_[LR]\d$/.test(o.name)) wheels.push(o);
    });
    const wrap = { key, kind: "truck", id, root, nodes: { tipper, coal, wheels }, lastU: null, lastV: null };
    this.actors.set(key, wrap);
    return wrap;
  }

  _createTrainActor(id) {
    const key = `train:${id}`;
    if (this.actors.has(key)) return this.actors.get(key);
    const root = this._cloneTemplate("train", key);
    root.name = "actor_" + key;
    const wrap = { key, kind: "train", id, root, nodes: {} };
    this.actors.set(key, wrap);
    return wrap;
  }

  _createWorkerActor(id) {
    const key = `worker:${id}`;
    if (this.actors.has(key)) return this.actors.get(key);
    const root = this._cloneTemplate("worker", key);
    root.name = "actor_" + key;
    const nodes = {
      armL: root.getObjectByName("ArmL"),
      armR: root.getObjectByName("ArmR"),
      legL: root.getObjectByName("LegL"),
      legR: root.getObjectByName("LegR"),
    };
    const wrap = { key, kind: "worker", id, root, nodes, phase: Math.random() * 6.28, lastU: null, lastV: null };
    this.actors.set(key, wrap);
    return wrap;
  }

  _createEquipmentActor(kind, id) {
    const key = `${kind}:${id}`;
    if (this.actors.has(key)) return this.actors.get(key);
    const templateMap = { loader: "shiploader", stacker: "stacker", gantry: "gantry" };
    const root = this._cloneTemplate(templateMap[kind], key);
    root.name = "actor_" + key;
    const nodes = {};
    if (kind === "loader") {
      nodes.slew = root.getObjectByName("Slew");
      nodes.boom = root.getObjectByName("Boom");
    } else if (kind === "stacker") {
      nodes.slew = root.getObjectByName("Slew");
      nodes.boom = root.getObjectByName("Boom");
      nodes.wheel = root.getObjectByName("BucketWheel");
    } else if (kind === "gantry") {
      nodes.trolley = root.getObjectByName("Trolley");
      nodes.spreader = root.getObjectByName("Spreader");
    }
    const wrap = { key, kind, id, root, nodes };
    this.actors.set(key, wrap);
    return wrap;
  }

  resetActors(engine) {
    for (const wrap of this.actors.values()) {
      this.scene.remove(wrap.root);
    }
    this.actors.clear();
    for (const el of this.labels.values()) el.el.remove();
    this.labels.clear();
    this.gantryPhases = {};
    this.selection = null;
    this.selectionRing.visible = false;
    this._equipmentInit = false;
    this.ensureActors(engine, true);
  }

  ensureActors(engine, forceEquipment = false) {
    if (forceEquipment || !this._equipmentInit) {
      for (const l of engine.loaders) {
        const w = this._createEquipmentActor("loader", l.id);
        w.root.position.set(l.x, l.y ?? 0.145, l.railV);
      }
      for (const s of engine.stackerStates) {
        const w = this._createEquipmentActor("stacker", s.id);
        w.root.position.set(s.x, s.y ?? 0.16, s.v);
      }
      for (let i = 0; i < engine.gantries.length; i++) {
        const g = engine.gantries[i];
        const w = this._createEquipmentActor("gantry", g.id);
        w.root.position.set(g.x, g.y ?? 0.175, g.v);
        this.gantryPhases[g.id] = i * 1.9 + 0.3;
      }
      this._equipmentInit = true;
    }
    for (const ship of engine.ships) {
      if (ship.visible) this._createShipActor(ship.id);
    }
    for (const truck of engine.trucks) {
      if (truck.visible) this._createTruckActor(truck.id);
    }
    for (const train of engine.trains) {
      if (train.visible) this._createTrainActor(train.id);
    }
    for (const w of engine.workers) {
      this._createWorkerActor(w.id);
    }
  }

  // -------------------------------------------------------------- selection
  _selectionInfo(engine, id) {
    if (!id) return null;
    const [kind, ...rest] = id.split(":");
    const key = rest.join(":");
    if (kind === "ship") {
      const s = engine.shipById.get(key);
      if (!s || !s.visible) return null;
      return { position: new THREE.Vector3(s.u, (this.world.coordinate_system.water_y || -1.4) + 0.07, s.v), radius: 42, ellipse: 1.0, target: new THREE.Vector3(s.u, 4, s.v), distance: 190 };
    }
    if (kind === "truck") {
      const t = engine.truckById.get(key);
      if (!t || !t.visible) return null;
      return { position: new THREE.Vector3(t.u, 0.10, t.v), radius: 6.5, ellipse: 1.0, target: new THREE.Vector3(t.u, 2.0, t.v), distance: 52 };
    }
    if (kind === "train") {
      const t = engine.trainById.get(key);
      if (!t || !t.visible) return null;
      return { position: new THREE.Vector3(t.u, 0.5, t.v), radius: 42, ellipse: 1.0, target: new THREE.Vector3(t.u, 4, t.v), distance: 240 };
    }
    if (kind === "worker") {
      const w = engine.workers.find((x) => x.id === key);
      if (!w || !w.visible) return null;
      return { position: new THREE.Vector3(w.u, 0.10, w.v), radius: 1.7, ellipse: 1.0, target: new THREE.Vector3(w.u, 1.2, w.v), distance: 22 };
    }
    if (kind === "loader") {
      const l = engine.loaders.find((x) => x.id === key);
      if (!l) return null;
      return { position: new THREE.Vector3(l.x, 0.11, l.railV), radius: 12.5, ellipse: 1.1, target: new THREE.Vector3(l.x, 6, l.railV), distance: 95 };
    }
    if (kind === "stacker") {
      const s = engine.stackerStates.find((x) => x.id === key);
      if (!s) return null;
      return { position: new THREE.Vector3(s.x, 0.12, s.v), radius: 12, ellipse: 1.0, target: new THREE.Vector3(s.x, 4, s.v), distance: 95 };
    }
    if (kind === "gantry") {
      const g = engine.gantries.find((x) => x.id === key);
      if (!g) return null;
      return { position: new THREE.Vector3(g.x, 0.12, g.v), radius: 23, ellipse: 1.0, target: new THREE.Vector3(g.x, 8, g.v), distance: 150 };
    }
    return null;
  }

  focusActor(engine, id) {
    const info = this._selectionInfo(engine, id);
    if (!info) return;
    const dir = this.camera.position.clone().sub(info.target).normalize();
    if (!Number.isFinite(dir.x)) dir.set(1, 0.6, 1).normalize();
    // bias toward the water/camera side for a nice framing
    const pos = info.target.clone().addScaledVector(dir, info.distance);
    pos.y = Math.max(pos.y, info.target.y + info.distance * 0.35);
    this.flyTo(pos, info.target.clone(), 0.95);
  }

  // ----------------------------------------------------------------- update
  update(engine, dtSim, dtReal) {
    if (!this._ready) return;
    this.realTime += dtReal;
    this.ensureActors(engine);
    // camera fly-to tween
    if (this.cameraTween) {
      const tw = this.cameraTween;
      tw.t += dtReal;
      const k = easeInOutCubic(Math.min(1, tw.t / tw.dur));
      this.camera.position.lerpVectors(tw.fromPos, tw.toPos, k);
      this.controls.target.lerpVectors(tw.fromTarget, tw.toTarget, k);
      if (tw.t >= tw.dur) this.cameraTween = null;
    }
    this.controls.update();
    this._updateWorldDetail();
    if (this.waterNormal) {
      this.waterNormal.offset.x = (this.waterNormal.offset.x + dtReal * 0.008) % 1;
      this.waterNormal.offset.y = (this.waterNormal.offset.y + dtReal * 0.003) % 1;
    }
    const waterY = this.world.coordinate_system.water_y ?? -1.4;
    const roadY = this.world.coordinate_system.road_y ?? 0.035;
    const railY = this.world.rail?.rail_y ?? 0.44;

    // ---- ships ----
    for (const s of engine.ships) {
      const wrap = this.actors.get(`ship:${s.id}`);
      if (!wrap) continue;
      wrap.root.visible = s.visible;
      if (!s.visible) continue;
      wrap.root.position.set(s.u, waterY, s.v);
      wrap.root.rotation.y = -(s.heading || 0);
      const open = s.status === "loading" || (s.status === "berthed" && Boolean(s.loaderId));
      if (wrap.nodes.hatch) wrap.nodes.hatch.visible = !open;
      if (wrap.nodes.cargo) {
        wrap.nodes.cargo.visible = open && s.status !== "loaded";
        if (open) {
          const progress = Math.max(0.02, Math.min(1, s.loadedTons / Math.max(1, s.demand)));
          const ty = 0.22 + 0.78 * progress;
          wrap.nodes.cargo.scale.y = damp(wrap.nodes.cargo.scale.y, ty, 4, dtReal);
        }
      }
      if (wrap.wake) {
        const moving = Boolean(s.path) && ["inbound_berth", "to_anchor", "departing"].includes(s.status);
        wrap.wake.visible = moving;
        if (moving) wrap.wake.material.opacity = 0.42 + 0.1 * Math.sin(this.realTime * 2 + (wrap.phase || 0));
      }
    }
    // ---- trucks ----
    for (const t of engine.trucks) {
      const wrap = this.actors.get(`truck:${t.id}`);
      if (!wrap) continue;
      wrap.root.position.set(t.u, roadY + 0.008, t.v);
      // LOD: 17 coal trucks are heavy; hide their meshes when far from the camera
      // (labels/planning/state remain live, and zooming/focusing brings them back).
      const nearCamera = t.visible && this.camera.position.distanceTo(wrap.root.position) < 620;
      wrap.root.visible = nearCamera;
      if (!nearCamera) continue;
      wrap.root.rotation.y = -(t.heading || 0);
      if (wrap.lastU != null) {
        const d = Math.hypot(t.u - wrap.lastU, t.v - wrap.lastV);
        if (d > 0.0001 && d < 50 && wrap.nodes.wheels) {
          const rot = d / 0.55;
          for (const w of wrap.nodes.wheels) if (w) w.rotation.z -= rot;
        }
      }
      wrap.lastU = t.u;
      wrap.lastV = t.v;
      if (wrap.nodes.tipper) {
        wrap.nodes.tipper.rotation.z = damp(wrap.nodes.tipper.rotation.z, t.tipperAngle || 0, 9, dtReal);
      }
      if (wrap.nodes.coal) {
        wrap.nodes.coal.visible = t.loaded && !(t.status === "unloading" && t.unloadProgress > 0.8);
      }
    }
    // ---- trains ----
    for (const t of engine.trains) {
      const wrap = this.actors.get(`train:${t.id}`);
      if (!wrap) continue;
      wrap.root.visible = t.visible;
      if (!t.visible) continue;
      wrap.root.position.set(t.u, railY, t.v);
      wrap.root.rotation.y = -(t.heading || 0);
    }
    // ---- workers ----
    for (const w of engine.workers) {
      const wrap = this.actors.get(`worker:${w.id}`);
      if (!wrap) continue;
      wrap.root.position.set(w.u, roadY + 0.016, w.v);
      const nearCamera = w.visible && this.camera.position.distanceTo(wrap.root.position) < 290;
      wrap.root.visible = nearCamera;
      if (!nearCamera) continue;
      wrap.root.rotation.y = -(w.heading || 0);
      const moving = wrap.lastU != null && Math.hypot(w.u - wrap.lastU, w.v - wrap.lastV) > 0.002;
      wrap.lastU = w.u;
      wrap.lastV = w.v;
      if (moving) wrap.phase += dtReal * 9.2;
      const amp = moving ? 0.58 : 0;
      const swing = Math.sin(wrap.phase) * amp;
      if (wrap.nodes.armL) wrap.nodes.armL.rotation.z = damp(wrap.nodes.armL.rotation.z, swing, 10, dtReal);
      if (wrap.nodes.armR) wrap.nodes.armR.rotation.z = damp(wrap.nodes.armR.rotation.z, -swing, 10, dtReal);
      if (wrap.nodes.legL) wrap.nodes.legL.rotation.z = damp(wrap.nodes.legL.rotation.z, -swing * 0.9, 10, dtReal);
      if (wrap.nodes.legR) wrap.nodes.legR.rotation.z = damp(wrap.nodes.legR.rotation.z, swing * 0.9, 10, dtReal);
      // subtle body bob
      wrap.root.position.y += moving ? Math.abs(Math.sin(wrap.phase)) * 0.035 : 0;
    }
    // ---- loaders ----
    for (const l of engine.loaders) {
      const wrap = this.actors.get(`loader:${l.id}`);
      if (!wrap) continue;
      wrap.root.position.set(l.x, l.y ?? 0.145, l.railV);
      let yaw = l.manualYaw || 0;
      if (l.shipId) {
        const ship = engine.shipById.get(l.shipId);
        if (ship) {
          const bx = engine.berthX[ship.plannedBerth] ?? ship.u;
          yaw += Math.atan2(bx - l.x, -26.0);
        }
      }
      const pitch = (l.state === "loading" ? 0.295 : l.state === "to_ship" ? 0.19 : -0.025) + (l.manualBoom || 0);
      if (wrap.nodes.slew) wrap.nodes.slew.rotation.y = dampAngle(wrap.nodes.slew.rotation.y, yaw, 2.8, dtReal);
      if (wrap.nodes.boom) wrap.nodes.boom.rotation.x = damp(wrap.nodes.boom.rotation.x, pitch, 2.4, dtReal);
    }
    // ---- stackers ----
    for (const s of engine.stackerStates) {
      const wrap = this.actors.get(`stacker:${s.id}`);
      if (!wrap) continue;
      wrap.root.position.set(s.x, s.y ?? 0.16, s.v);
      let activeYard = null;
      for (const ship of engine.ships) {
        if (!["berthed", "loading"].includes(ship.status)) continue;
        for (const lot of ship.cargoStack) if (s.yards.includes(lot.yardId)) { activeYard = lot.yardId; break; }
        if (activeYard) break;
      }
      if (!activeYard) {
        for (const t of engine.trucks) {
          if (["to_hopper", "queued", "to_bay", "unloading"].includes(t.status) && s.yards.includes(t.plannedYard)) { activeYard = t.plannedYard; break; }
        }
      }
      let yaw = (s.manualYaw || 0);
      if (s.active) yaw += activeYard === s.yards[0] ? Math.PI : 0;
      const pitch = (s.active ? 0.17 : 0.02) + (s.manualBoom || 0);
      if (wrap.nodes.slew) wrap.nodes.slew.rotation.y = dampAngle(wrap.nodes.slew.rotation.y, yaw, 1.6, dtReal);
      if (wrap.nodes.boom) wrap.nodes.boom.rotation.x = damp(wrap.nodes.boom.rotation.x, pitch, 1.8, dtReal);
      if (wrap.nodes.wheel) wrap.nodes.wheel.rotation.x += dtReal * (s.active && !s.paused ? 2.2 : 0.10);
    }
    // ---- gantries (ambient container handling) ----
    for (const g of engine.gantries) {
      const wrap = this.actors.get(`gantry:${g.id}`);
      if (!wrap) continue;
      const ph = this.gantryPhases[g.id] || 0;
      const tt = this.realTime;
      if (wrap.nodes.trolley) wrap.nodes.trolley.position.z = Math.sin(tt * 0.34 + ph) * 12.4;
      if (wrap.nodes.spreader) wrap.nodes.spreader.position.y = -5.7 + Math.sin(tt * 0.58 + ph * 1.7) * 1.15;
    }
    // ---- selection ring ----
    const info = this._selectionInfo(engine, this.selection);
    if (info) {
      this.selectionRing.visible = true;
      this.selectionRing.position.copy(info.position);
      const pulse = 1 + Math.sin(this.realTime * 4.2) * 0.025;
      this.selectionRing.scale.set(info.radius * (info.ellipse || 1) * pulse, info.radius * pulse, 1);
      this.selectionRing.material.opacity = 0.66 + 0.24 * Math.sin(this.realTime * 4.2);
    } else {
      this.selectionRing.visible = false;
    }
    // ---- labels ----
    this.labelTimer -= dtReal;
    if (this.labelTimer <= 0) {
      this.labelTimer = 0.10;
      this._updateLabels(engine);
    }
    // Update shadows at half rate: keeps contact shadows while roughly halving
    // the cost of the second scene pass on integrated GPUs.
    if (this.quality !== "low") {
      this.shadowTick = (this.shadowTick || 0) + 1;
      this.renderer.shadowMap.autoUpdate = false;
      if (this.shadowTick === 1 || this.shadowTick % 2 === 0) this.renderer.shadowMap.needsUpdate = true;
    } else {
      this.renderer.shadowMap.autoUpdate = true;
    }
    this.renderer.render(this.scene, this.camera);
  }

  _labelHtmlShip(s) {
    const pct = Math.round(Math.min(1, s.loadedTons / Math.max(1, s.demand)) * 100);
    const st = s.status === "loading" ? `${pct}%` : s.status === "berthed" ? "靠泊" : s.status === "inbound_berth" ? "进港" : s.status === "waiting" || s.status === "to_anchor" ? "待泊" : s.status === "loaded" ? "完船" : s.status === "departing" ? "离港" : s.status === "scheduled" ? "计划" : s.status;
    return `<span class="lbl-title">${s.alias} · ${s.name}</span><span class="lbl-sub">${st}${s.status === "loading" ? ` · ${Math.round(s.loadedTons)}/${Math.round(s.demand)}t` : ""}</span><span class="lbl-bar"><i style="width:${pct}%"></i></span>`;
  }

  _updateLabels(engine) {
    if (!this.labelLayer) return;
    const candidates = [];
    const waterY = this.world.coordinate_system.water_y ?? -1.4;
    for (const s of engine.ships) {
      if (!s.visible) continue;
      const prio = s.status === "loading" ? 900 : s.status === "berthed" ? 880 : s.status === "inbound_berth" ? 860 : s.status === "waiting" || s.status === "to_anchor" ? 820 : 700;
      candidates.push({ id: `sel:ship:${s.id}`, cls: "label-ship", html: this._labelHtmlShip(s), x: s.u, y: waterY + 17.4, z: s.v, maxDist: 5200, always: true, w: 170, h: 60, prio });
    }
    for (const t of engine.trains) {
      if (!t.visible) continue;
      const st = t.status === "unloading" ? `翻卸 ${Math.round(t.unloadProgress * 100)}%` : t.status === "inbound" ? "进港" : "出场";
      candidates.push({ id: `sel:train:${t.id}`, cls: "label-train", html: `<span class="lbl-title">${t.id}</span><span class="lbl-sub">${st}</span>`, x: t.u, y: (this.world.rail?.rail_y ?? 0.44) + 9.2, z: t.v, maxDist: 3200, w: 86, h: 38, prio: 800 });
    }
    for (const l of engine.loaders) {
      const ship = l.shipId ? engine.shipById.get(l.shipId) : null;
      const st = l.state === "loading" ? `装船 ${ship ? ship.alias : ""}` : l.state === "to_ship" ? "移动对位" : "待命";
      candidates.push({ id: `sel:loader:${l.id}`, cls: "label-equip", html: `<span class="lbl-title">${l.id} 装船机</span><span class="lbl-sub">${st}</span>`, x: l.x, y: 28.2, z: l.railV, maxDist: 2300, w: 122, h: 38, prio: 640 });
    }
    for (const s of engine.stackerStates) {
      candidates.push({ id: `sel:stacker:${s.id}`, cls: "label-equip", html: `<span class="lbl-title">${s.id} 斗轮堆取料机</span><span class="lbl-sub">${s.active ? "取料中" : "待命"}</span>`, x: s.x, y: 23.4, z: s.v, maxDist: 2300, w: 138, h: 38, prio: s.active ? 460 : 400 });
    }
    for (const g of engine.gantries) {
      candidates.push({ id: `sel:gantry:${g.id}`, cls: "label-equip", html: `<span class="lbl-title">${g.id} 轨道吊</span><span class="lbl-sub">自动作业</span>`, x: g.x, y: 29.4, z: g.v, maxDist: 1700, w: 100, h: 38, prio: 340 });
    }
    for (const w of engine.workers) {
      if (!w.visible) continue;
      const st = w.status === "walking" ? "行进" : w.assigned ? "值守" : "待命";
      candidates.push({ id: `sel:worker:${w.id}`, cls: "label-worker", html: `<span class="lbl-title">${w.role} · ${w.name.split(" ")[0]}</span><span class="lbl-sub">${st}</span>`, x: w.u, y: 2.25, z: w.v, maxDist: 280, w: 96, h: 30, prio: 300 });
    }
    for (const b of this.world.berths) {
      candidates.push({ id: `berth:${b.id}`, cls: "label-berth", html: `<span class="lbl-title">${b.id}</span>`, x: b.x, y: 3.4, z: 2.6, maxDist: 720, w: 38, h: 22, prio: 120 });
    }
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    const camPos = this.camera.position;
    const v = new THREE.Vector3();
    const used = new Set();
    // Reserve the HUD-free central area so labels do not disappear behind panels.
    const safe = { l: 336, r: width - 404, t: 78, b: height - 68 };
    const lp = document.getElementById("left-panel");
    const rp = document.getElementById("right-panel");
    const tb = document.getElementById("topbar");
    const bb = document.getElementById("bottombar");
    if (lp && lp.offsetParent !== null) safe.l = Math.max(safe.l, lp.getBoundingClientRect().right + 6);
    if (rp && rp.offsetParent !== null) safe.r = Math.min(safe.r, rp.getBoundingClientRect().left - 6);
    if (tb && tb.offsetParent !== null) safe.t = tb.getBoundingClientRect().bottom + 8;
    if (bb && bb.offsetParent !== null) safe.b = bb.getBoundingClientRect().top - 8;
    if (safe.r - safe.l < 260) { safe.l = 8; safe.r = width - 8; }
    if (safe.b - safe.t < 200) { safe.t = 8; safe.b = height - 8; }
    if (this.selection) {
      for (const c of candidates) if (c.id === "sel:" + this.selection) c.prio = 10000;
    }
    candidates.sort((a, b) => b.prio - a.prio);
    const placed = [];
    for (const c of candidates) {
      v.set(c.x, c.y, c.z);
      const dist = camPos.distanceTo(v);
      let show = c.always || dist < c.maxDist;
      let px = 0, py = 0;
      if (show) {
        v.project(this.camera);
        px = (v.x * 0.5 + 0.5) * width;
        py = (-v.y * 0.5 + 0.5) * height;
        if (v.z > 1 || v.z < -1 || px < -100 || px > width + 100 || py < -60 || py > height + 80) show = false;
      }
      let dy = 0;
      if (show) {
        let ok = false;
        for (const shift of [0, -34, 34, -68, 68, -102, 102, -136, 136]) {
          const yAnchor = py + shift;
          const rect = { x1: px - c.w / 2, x2: px + c.w / 2, y1: yAnchor - c.h, y2: yAnchor };
          if (rect.x1 < safe.l || rect.x2 > safe.r || rect.y1 < safe.t || rect.y2 > safe.b) continue;
          let hit = false;
          for (const o of placed) {
            if (rect.x1 < o.x2 + 5 && rect.x2 + 5 > o.x1 && rect.y1 < o.y2 + 4 && rect.y2 + 4 > o.y1) { hit = true; break; }
          }
          if (!hit) { placed.push(rect); dy = shift; ok = true; break; }
        }
        if (!ok) show = false;
      }
      let rec = this.labels.get(c.id);
      if (!rec) {
        const el = document.createElement("div");
        el.className = "world-label " + c.cls;
        this.labelLayer.appendChild(el);
        rec = { el, html: null, cls: null };
        this.labels.set(c.id, rec);
      }
      if (rec.cls !== c.cls) { rec.el.className = "world-label " + c.cls; rec.cls = c.cls; }
      if (rec.html !== c.html) { rec.el.innerHTML = c.html; rec.html = c.html; }
      rec.el.style.display = show ? "block" : "none";
      if (show) {
        rec.el.style.transform = `translate(-50%,-100%) translate3d(${px.toFixed(1)}px,${(py + dy).toFixed(1)}px,0)`;
        used.add(c.id);
      }
    }
    for (const [id, rec] of this.labels) {
      if (!used.has(id)) rec.el.style.display = "none";
    }
  }

  dispose() {
    for (const wrap of this.actors.values()) this.scene.remove(wrap.root);
    this.actors.clear();
    this.renderer.dispose();
  }
}
