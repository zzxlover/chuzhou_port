// Three.js presentation layer: loads the Blender-built assets, animates all
// actors from the PortSim state, handles picking/camera/lighting and HTML labels.
import { Terminal, addEquipmentLOD } from "./Terminal.js";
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
    elevation: 39,
    azimuth: 215,
    turbidity: 1.8,
    rayleigh: 1.05,
    mieCoefficient: 0.0022,
    mieDirectionalG: 0.82,
    sunColor: 0xfff2dd,
    sunIntensity: 3.4,
    hemiSky: 0xbcdcff,
    hemiGround: 0x4a3e32,
    hemiIntensity: 1.02,
    fillColor: 0x8fb7ff,
    fillIntensity: 0.48,
    exposure: 0.82,
    fogColor: 0xa9c3d6,
    fogNear: 820,
    fogFar: 3900,
    waterColor: 0x2e6362,
    waterRough: 0.41,
    envIntensity: 0.54,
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
    exposure: 0.7,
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
      antialias: true,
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
      normalScale: new THREE.Vector2(0.32, 0.32),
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
        if (["shiploader","stacker","gantry"].includes(key)) addEquipmentLOD(gltf.scene);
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
    this.showFlow = true;
    this.terminal = new Terminal(scene, this.world, this.worldScene);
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
          if (m.name === "Coal_Pile") {
            m.side = THREE.DoubleSide;
            m.color.setRGB(2.5,2.7,3.1);
            m.roughness = 0.72;
          }
          if (m.name === "Ground_Farmland") m.color.setRGB(0.83,0.72,0.88);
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
    this.focusedYard = null;
    const preset = (this.world.cameras && this.world.cameras[name]) || null;
    if (!preset) return;
    this.flyTo(new THREE.Vector3(...preset.pos), new THREE.Vector3(...preset.target), duration);
  }

  focusBerth(id) {
    const b = this.world.berths.find(b => b.id === id);
    if (b) this.flyTo(new THREE.Vector3(b.x+58,55,-105), new THREE.Vector3(b.x,4,5));
  }

  focusYard(id) {
    const row = this.world.yard.strips.find(s => s.id === id);
    if (!row) return;
    this.focusedYard = id;
    this.flyTo(new THREE.Vector3(765,100,row.v_mid-145), new THREE.Vector3(575,5,row.v_mid));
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
    const hits = ray.intersectObjects(roots, true).filter(hit => {
      for (let node=hit.object; node; node=node.parent) if (!node.visible) return false;
      return true;
    });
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
    // Fixed equipment is always present. Unlike vehicles it has no spawn event.
    root.visible = true;
    const levels = [];
    root.traverse(o => {
      if (o.name === "distant" || o.name === "detailed") levels.push(o);
    });
    const wrap = { key, kind, id, root, nodes, levels };
    this.actors.set(key, wrap);
    return wrap;
  }

  resetActors(engine) {
    for (const wrap of this.actors.values()) {
      this.scene.remove(wrap.root);
    }
    this.actors.clear();
    for (const el of this.labels.values()) el.remove();
    this.labels.clear();
    this.gantryPhases = {};
    this.selection = null;
    this.selectionRing.visible = false;
    this._equipmentInit = false;
    this.terminal.nextUpdate = -Infinity;
    this.focusedYard = null;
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
      return { position: new THREE.Vector3(s.u, (this.world.coordinate_system.water_y || -1.4) + 0.07, s.v), radius: 10, ellipse: 4.1, target: new THREE.Vector3(s.u, 4, s.v), distance: 190 };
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
    if (id.startsWith("loader:")) dir.set(0.82,0.48,-1).normalize();
    if (id.startsWith("ship:")) dir.set(0.5,0.47,-1).normalize();
    const pos = info.target.clone().addScaledVector(dir, info.distance);
    pos.y = Math.max(pos.y, info.target.y + info.distance * 0.35);
    this.flyTo(pos, info.target.clone(), 0.95);
  }

  // ----------------------------------------------------------------- update
  update(engine, dtSim, dtReal) {
    if (!this._ready) return;
    if (dtSim > 0) this.realTime += dtReal;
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
    for (const actor of this.actors.values()) {
      if (!actor.levels) continue;
      const near = this.camera.position.distanceToSquared(actor.root.position) < 300*300;
      for (const level of actor.levels) level.visible = near === (level.name === "detailed");
    }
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
      let yaw = Math.PI + (l.manualYaw || 0);
      if (l.shipId) {
        const ship = engine.shipById.get(l.shipId);
        if (ship) {
          yaw = Math.atan2(ship.u - l.x, ship.v - l.railV) + (l.manualYaw || 0);
        }
      }
      const pitch = (l.state === "loading" ? 0.295 : l.state === "to_ship" ? 0.19 : -0.025) + (l.manualBoom || 0);
      if (wrap.nodes.slew) wrap.nodes.slew.rotation.y = wrap.posed ? dampAngle(wrap.nodes.slew.rotation.y, yaw, 2.8, dtReal) : yaw;
      if (wrap.nodes.boom) wrap.nodes.boom.rotation.x = wrap.posed ? damp(wrap.nodes.boom.rotation.x, pitch, 2.4, dtReal) : pitch;
      wrap.posed = true;
    }
    // ---- stackers ----
    for (const s of engine.stackerStates) {
      const wrap = this.actors.get(`stacker:${s.id}`);
      if (!wrap) continue;
      wrap.root.position.set(s.x, s.y ?? 0.16, s.v);
      const yaw = (s.manualYaw || 0) + (s.activeYard === s.yards[0] ? Math.PI : 0);
      const pitch = (s.active ? 0.08 : -0.13) + (s.manualBoom || 0);
      if (wrap.nodes.slew && !s.paused) wrap.nodes.slew.rotation.y = wrap.posed ? dampAngle(wrap.nodes.slew.rotation.y, yaw, 1.6, dtReal) : yaw;
      if (wrap.nodes.boom && !s.paused) wrap.nodes.boom.rotation.x = wrap.posed ? damp(wrap.nodes.boom.rotation.x, pitch, 1.8, dtReal) : pitch;
      wrap.posed = true;
      if (dtSim > 0 && s.active && wrap.nodes.wheel) wrap.nodes.wheel.rotation.x += dtReal * 2.2;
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
    this.terminal.update(engine, this.showFlow, this.camera);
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

  _updateLabels(engine) {
    if (!this.labelLayer || this.labelLayer.hidden) return;
    const width = this.container.clientWidth, height = this.container.clientHeight;
    const aerial = this.camera.position.y > 490;
    const candidates = [];
    const add = (id, type, label, x, y, z, rank, action) => {
      const point = new THREE.Vector3(x,y,z);
      const d = this.camera.position.distanceTo(point);
      if (d > 2350 || (type === "worker" && d > 170)) return;
      point.project(this.camera);
      if (Math.abs(point.z)>1 || Math.abs(point.x)>1 || Math.abs(point.y)>1) return;
      const selected = id === this.selection;
      candidates.push({id,type,label,x:(point.x+1)*width/2,y:(1-point.y)*height/2,
        rank:selected ? 999 : rank, action, selected});
    };
    const shipFlow = new Map();
    for (const l of engine.loaders) {
      const f = engine.transferFor(l);
      if (f.shipId) shipFlow.set(f.shipId,f);
      if (aerial && f.running && this.showFlow) {
        const m = engine.stackerStates.find(m => m.id === f.stacker);
        const row = this.world.yard.strips.find(row => row.id === f.yard);
        add("source:"+l.id,"flow",f.yard+" → "+f.line+" → "+l.id,
          m.x,14,row.v_mid,88,()=>this.onSelect("loader:"+l.id));
      }
      if (!aerial || this.selection === "loader:"+l.id) {
        add("loader:"+l.id,"equipment",l.id+" 装船机 · "+f.label,l.x,26,l.railV,72);
      }
    }
    for (const s of engine.ships) {
      if (!s.visible) continue;
      const f = shipFlow.get(s.id);
      const pct = Math.round(s.loadedTons/Math.max(1,s.demand)*100);
      const status = f?.stopped || s.paused ? "暂停" : s.waitingMaterial ? "待料" :
        s.status === "loading" ? pct+"%" : s.status === "berthed" ? "靠泊" :
        s.status === "loaded" ? "完船" : s.status === "departing" ? "离港" :
        s.status === "inbound_berth" ? "进港" : "待泊";
      if (!aerial || s.berth || this.selection === "ship:"+s.id)
        add("ship:"+s.id,"vessel",(s.berth || s.alias)+" · "+status,s.u,6,s.v,s.berth ? 94 : 78);
    }
    if (aerial) {
      for (const [id,name,x,z] of [["rail","铁路卸车站",528,770],["yard","煤炭堆场",810,545],
        ["containers","集装箱区",840,120],["campus","办公区",912,995],["quay","装船码头",160,15]]) {
        add("zone:"+id,"zone",name,x,12,z,60,()=>document.querySelector('[data-camera="'+id+'"]').click());
      }
    } else {
      for (const m of engine.stackerStates) {
        add("stacker:"+m.id,"equipment",m.id+" · "+m.operation,m.x,20,m.v,m.active ? 81 : 50);
      }
      if (this.camera.position.y > 70) {
        for (const row of this.world.yard.strips) {
          const yard = engine.yardById.get(row.id);
          const focus = this.focusedYard === row.id;
          add("yard:"+row.id,focus ? "flow" : "yard",row.id+" · "+Math.round(yard.stock)+" t",
            590,14,row.v_mid,focus ? 98 : 30,()=>this.focusYard(row.id));
        }
      }
      for (const g of engine.gantries) add("gantry:"+g.id,"equipment",g.id+" 轨道吊",g.x,29,g.v,48);
      for (const w of engine.workers) if (w.visible) add("worker:"+w.id,"worker",w.role,w.u,2.5,w.v,20);
      for (const t of engine.trains) if (t.visible) add("train:"+t.id,"equipment",t.id+" · "+
        (t.status==="unloading" ? "翻卸 "+Math.round(t.unloadProgress*100)+"%" : t.status==="exiting" ? "出场" : "进港"),t.u,9,t.v,82);
    }
    const used = new Set(), rects = [];
    for (const c of candidates.sort((a,b) => b.rank-a.rank)) {
      const w = Math.min(176,21+Array.from(c.label).reduce((n,ch)=>n+(ch.charCodeAt(0)>255?13:7.6),0));
      const below = c.type === "vessel";
      const top = c.y + (below ? 18 : -44);
      const rect = {l:c.x-w/2,r:c.x+w/2,t:below ? c.y : top,b:below ? top+28 : c.y};
      if (rect.l<5 || rect.r>width-5 || rect.t<56 || rect.b>height-10) continue;
      const overlaps = (r) => rects.some(o => r.l<o.r+3 && r.r+3>o.l && r.t<o.b+2 && r.b+2>o.t);
      let shift = 0;
      if (overlaps(rect)) {
        if (!below) continue;
        // Stagger neighbouring berth readouts with a continuous anchor line.
        shift = 33;
        rect.t = top+shift;
        rect.b += shift;
        if (rect.b>height-10 || overlaps(rect)) continue;
      }
      rects.push(rect);
      let el = this.labels.get(c.id);
      if (!el) {
        el = document.createElement("button");
        this.labelLayer.appendChild(el);
        this.labels.set(c.id,el);
      }
      el.onclick = c.action || (()=>this.onSelect(c.id));
      el.className = "world-label "+c.type+(c.selected?" selected":"");
      // Bill identifiers, vessel aliases and names are user data.
      if (el.textContent !== c.label) el.textContent = c.label;
      el.style.transform = "translate3d("+Math.round(c.x)+"px,"+Math.round(top+shift)+"px,0) translateX(-50%)";
      el.style.setProperty("--stem", (15+shift)+"px");
      el.hidden = false;
      used.add(c.id);
    }
    for (const [id,el] of this.labels) if (!used.has(id)) el.hidden = true;
  }

  dispose() {
    for (const wrap of this.actors.values()) this.scene.remove(wrap.root);
    this.actors.clear();
    this.terminal.dispose();
    this.renderer.dispose();
  }
}
