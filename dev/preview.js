import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const params = new URLSearchParams(location.search);
const modelName = params.get("model") || "truck";
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color("#18222c");
scene.fog = new THREE.Fog("#18222c", 80, 260);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 1000);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
const hemi = new THREE.HemisphereLight("#cfe7ff", "#2b2f2d", 1.1);
scene.add(hemi);
const sun = new THREE.DirectionalLight("#fff0d8", 3.4);
sun.position.set(24, 38, 18);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 160;
sun.shadow.camera.left = -50;
sun.shadow.camera.right = 50;
sun.shadow.camera.top = 50;
sun.shadow.camera.bottom = -50;
sun.shadow.bias = -0.0004;
scene.add(sun);
const fill = new THREE.DirectionalLight("#8dbdff", 1.0);
fill.position.set(-30, 18, -24);
scene.add(fill);

const groundY = modelName === "ship" ? -3.0 : 0;
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(600, 600),
  new THREE.MeshStandardMaterial({ color: "#353b3f", roughness: 0.94, metalness: 0.0 }),
);
ground.rotation.x = -Math.PI / 2;
ground.position.y = groundY;
ground.receiveShadow = true;
scene.add(ground);
if (modelName === "ship") {
  const water = new THREE.Mesh(
    new THREE.PlaneGeometry(600, 600),
    new THREE.MeshStandardMaterial({ color: "#1d4f63", roughness: 0.12, metalness: 0.35 }),
  );
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0;
  scene.add(water);
}

const views = {
  truck: { pos: [12, 6.5, 11], target: [0, 1.9, 0] },
  ship: { pos: [58, 28, 62], target: [0, 4.5, 0] },
  train: { pos: [78, 28, 92], target: [0, 3.6, 0] },
  worker: { pos: [3.4, 1.9, 4.2], target: [0, 1.0, 0] },
  shiploader: { pos: [44, 33, 42], target: [0, 12, 8] },
  stacker: { pos: [48, 31, 44], target: [0, 10, 12] },
  gantry: { pos: [58, 40, 54], target: [0, 12, 0] },
};
const v = views[modelName] || views.truck;
camera.position.set(...v.pos);
controls.target.set(...v.target);
controls.update();

const loader = new GLTFLoader();
const hud = document.getElementById("hud");
loader.load(`/assets/models/${modelName}.glb`, (gltf) => {
  const root = gltf.scene;
  let meshes = 0;
  let tris = 0;
  const nodes = [];
  root.traverse((o) => {
    if (o.isMesh) {
      meshes++;
      const g = o.geometry;
      tris += g.index ? g.index.count / 3 : g.attributes.position.count / 3;
      o.castShadow = true;
      o.receiveShadow = true;
      if (o.material) {
        o.material.envMapIntensity = 0.9;
        o.material.needsUpdate = true;
      }
    }
    if (o.name && o.name !== "Scene") nodes.push(o.name);
  });
  scene.add(root);
  hud.innerHTML = `<b>${modelName}.glb</b><br>meshes ${meshes} · tris ${Math.round(tris)} · nodes ${nodes.length}<br>${nodes.slice(0, 24).join(" / ")}`;
  window.__stats = { meshes, tris, nodes };
  window.__scene = scene;
  window.__three = THREE;
  window.__ready = true;
}, undefined, (e) => {
  hud.textContent = `load error: ${e.message}`;
  window.__error = String(e.message || e);
});

function tick() {
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}
tick();
