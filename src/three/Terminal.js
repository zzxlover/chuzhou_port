import * as THREE from "three";

// Collapse the material primitives within each articulated assembly at long
// range. The pivots remain separate, so the same animation drives both LODs.
export function addEquipmentLOD(root) {
  const groups = [];
  root.traverse(node => {
    if (node.children.length > 1 && node.children.every(c => c.isMesh && !c.isSkinnedMesh)) groups.push(node);
  });
  const paint = new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.72,side:THREE.DoubleSide});
  for (const group of groups) {
    const positions = [], normals = [], colors = [], indices = [];
    for (const mesh of group.children) {
      const {geometry:g, material:m} = mesh;
      const {position,normal} = g.attributes;
      const offset = positions.length/3;
      mesh.updateMatrix();
      const nMatrix = new THREE.Matrix3().getNormalMatrix(mesh.matrix);
      const v = new THREE.Vector3();
      for (let i=0; i<position.count; i++) {
        v.fromBufferAttribute(position,i).applyMatrix4(mesh.matrix).toArray(positions,positions.length);
        v.fromBufferAttribute(normal,i).applyNormalMatrix(nMatrix).toArray(normals,normals.length);
        m.color.toArray(colors,colors.length);
      }
      for (let i=0; i<(g.index?.count ?? position.count); i++) indices.push(offset+(g.index ? g.index.getX(i) : i));
    }
    const geo = new THREE.BufferGeometry();
    for (const [key,values] of [["position",positions],["normal",normals],["color",colors]]) {
      geo.setAttribute(key,new THREE.Float32BufferAttribute(values,3));
    }
    geo.setIndex(indices);
    const distant = new THREE.Mesh(geo,paint);
    distant.name = "distant";
    const detailed = new THREE.Group();
    detailed.name = "detailed";
    detailed.add(...group.children);
    group.add(detailed,distant);
  }
}

// The exported world batches the 40 stockpiles by material. Index vertices
// once in site coordinates and keep the GLB's original footprint and UVs.
export function bindStockpiles(mesh, strips) {
  if (!mesh) return () => {};
  const geo = mesh.geometry;
  const pos = geo.attributes.position;
  const normal = geo.attributes.normal;
  const base = 0.08;
  // Vary the ridges and reclaim cuts within the existing pads. The survey
  // imagery is a visual reference only, not a measured elevation field.
  const tints = new Float32Array(pos.count*3);
  for (let i=0;i<pos.count;i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const k = strips.findIndex(s => z >= s.v0 && z < s.v1);
    const phase = 0.11*x + 5.4*k + 0.08*z;
    const ridge = Math.pow(Math.abs(Math.sin(phase + Math.sin(x*0.05+k)*0.54)),1.25);
    const cut = 0.62 + 0.38*Math.sin(0.029*x + k*1.33);
    const scale = 0.91 + 0.13*Math.cos(x*0.044+k) - (1-ridge)*cut*0.77;
    pos.setY(i, base + (pos.getY(i)-base)*scale);
    const shade = 0.62 + 0.65*ridge + 0.28*Math.cos(x*0.16-z*0.37);
    const cover = Math.max(0,Math.sin(phase*0.44+k)-0.48);
    tints.set([shade,shade+cover*0.86,shade+cover*0.42],3*i);
  }
  geo.setAttribute("color",new THREE.BufferAttribute(tints,3));
  mesh.material.vertexColors = true;
  mesh.material.needsUpdate = true;
  geo.computeVertexNormals();
  const rows = strips.map(strip => ({ id:strip.id, points:[], scale:NaN }));
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i);
    const k = strips.findIndex(s => z >= s.v0 && z < s.v1);
    if (k < 0) continue;
    rows[k].points.push([i, pos.getY(i) - base, normal.getX(i), normal.getY(i), normal.getZ(i)]);
  }
  const n = new THREE.Vector3();
  pos.setUsage(THREE.DynamicDrawUsage);
  normal.setUsage(THREE.DynamicDrawUsage);
  // Allow a headroom of 40% over initial stock without frustum clipping.
  geo.computeBoundingSphere();
  geo.boundingSphere.radius += 8;
  return (engine) => {
    let changed = false;
    for (const row of rows) {
      const yard = engine.yardById.get(row.id);
      if (!yard) continue;
      const scale = Math.min(1.4, Math.max(0, yard.stock / Math.max(1, yard.initial)));
      if (row.scale === scale) continue;
      changed = true;
      row.scale = scale;
      for (const [i,h,x,y,z] of row.points) {
        pos.setY(i, scale > 0 ? base + h * scale : -0.1);
        n.set(x * scale, y, z * scale).normalize();
        normal.setXYZ(i,n.x,n.y,n.z);
      }
    }
    if (changed) pos.needsUpdate = normal.needsUpdate = true;
  };
}

// One instanced mesh for the five longitudinal yard belts, guide edges,
// maintenance markings, berth marker posts and quayside edge protection.
function structures(world) {
  const parts = [];
  const box = (x,y,z,w,h,d,color) => parts.push({x,y,z,w,h,d,color});
  for (const {v} of world.stackers) {
    const [a,b] = world.stacker_travel_x;
    box((a+b)/2,0.42,v,b-a,0.54,1.65,0x263541);
    for (const side of [-1,1]) {
      box((a+b)/2,0.61,v+side*0.94,b-a,0.37,0.18,0xe29a35);
      for (let x=a; x<=b; x+=12) box(x,0.31,v+side*0.94,0.28,0.62,0.25,0x8f9fa6);
    }
  }
  // Receiving apron. Leave the simulated drive-through paths at v=34
  // and v=175.5 clear. The bays and sheds are illustrative additions.
  for (const {line_x:x,lane_x:lane} of world.hoppers) {
    if (x > world.container_yard.u0) continue;
    for (const edge of [-5,5]) box(lane+edge,0.055,117,0.32,0.025,91,0xf3b42a);
    for (let v=77;v<165;v+=8) box(lane,0.055,v,0.24,0.025,4,0xf1f3eb);
    const center = x-93;
    for (const z of [88,144]) {
      box(center,0.029,z,117,0.05,21,0x59636a);
      for (let j=-9;j<=9;j++) box(center+6*j,0.061,z,0.22,0.018,19,0xd6dccf);
      box(center,0.061,z+(z===88?-9.5:9.5),109,0.018,0.26,0xefbc4d);
    }
    // Covered service bay with a ventilated ridge, translucent strips,
    // roll-up doors and a clear apron between the parked rows.
    const u = center+15;
    box(u,4.1,88,64,8.2,20,0xbccad3);
    box(u,1,88,64.3,2,20.2,0x667784);
    for (const side of [-1,1]) {
      box(u,9.15,88+side*5.3,66,0.32,11,0x407ca6);
      parts.at(-1).tilt=side*0.175;
      for(let j=-2;j<=2;j++) {
        box(u+j*12,9.35,88+side*5.3,2,0.08,10.5,0xadcada);
        parts.at(-1).tilt=side*0.175;
      }
    }
    box(u,10.25,88,57,0.65,1.55,0x637f91);
    for(let j=-2;j<=2;j++) {
      for(const side of [-1,1]) {
        box(u+j*12,3.1,88+side*10.18,7,6.2,0.16,0x485a68);
        box(u+j*12,6.4,88+side*10.21,7.5,0.3,0.55,0xf4a72a);
        box(u+j*12,7.3,88+side*10.15,6.7,0.9,0.1,0x345064);
      }
    }
  }
  // Parallel strips of planting, drainage and an opposite-bank towpath.
  for (const [z,w,color] of [[-201,5,0x968f7b],[-212,7,0x415b41],[-233,3,0x425e54]]) {
    box(520,-0.245,z,4200,0.04,w,color);
  }
  for (let x=-1300;x<2200;x+=155) {
    if (x>0 && x<1100) continue;
    box(x,-0.21,395,4,0.08,815,0x405e47);
    box(x-5,-0.21,395,3,0.08,815,0x968d72);
  }
  for (const {x} of world.berths) {
    for (const dx of [-2,2]) box(x+34+dx,1.5,4,0.15,3,0.15,0x495a66);
    box(x+34,3.2,4,5.1,2.35,0.22,0x253548);
    for (let i=-39;i<40;i+=2) {
      box(x+i,0.19,0.45,1.98,0.24,0.58,(i+39)%4===0 ? 0xffbb23 : 0x18222c);
    }
    for (const v of [9,21]) {
      for (let dx=-38;dx<40;dx+=4) box(x+dx,0.044,v,2.4,0.018,0.24,0xfbc844);
    }
  }
  const batch = new THREE.InstancedMesh(new THREE.BoxGeometry(),new THREE.MeshStandardMaterial({roughness:0.8}),parts.length);
  const matrix = new THREE.Matrix4();
  parts.forEach(({x,y,z,w,h,d,color,tilt=0},i) => {
    batch.setMatrixAt(i,matrix.makeRotationX(tilt).scale(new THREE.Vector3(w,h,d)).setPosition(x,y,z));
    batch.setColorAt(i,new THREE.Color(color));
  });
  batch.name = "Terminal_Equipment";
  batch.receiveShadow = true;
  return batch;
}

function boards(world) {
  const n = world.berths.length;
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 112*n;
  const ctx = canvas.getContext("2d");
  ctx.textAlign = "center";
  ctx.font = "bold 90px Arial";
  const geometry = new THREE.BufferGeometry(), vertices = [], uv = [];
  world.berths.forEach(({x,id},i) => {
    ctx.fillStyle = "#0c5387";
    ctx.fillRect(0,112*i,256,112);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(id,128,i*112+88);
    const u = x+34;
    for (const [a,b] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]) {
      vertices.push(u+(0.5-a)*4.86,2.14+b*2.12,3.875);
      uv.push(a,1-(i+1-b)/n);
    }
  });
  geometry.setAttribute("position",new THREE.Float32BufferAttribute(vertices,3));
  geometry.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({map,toneMapped:false}));
}

// This is a schematic overlay. Gallery axes match blender/world_infra.py.
// A single batch draws every segment and another draws all moving markers.
export class Terminal {
  constructor(scene, world, model) {
    this.world = world;
    // Compatibility with v1.2 GLBs: paired diagonal braces were exported
    // at -v instead of +v. Only translate the four legacy canopy footprints.
    const steel = model.getObjectByName("W_Steel_Dark")?.geometry;
    if (steel) {
      const pos = steel.attributes.position;
      for (let i=0;i<pos.count;i++) {
        const z = pos.getZ(i);
        if (z >= 0) continue;
        const bay = world.hoppers.find(h => Math.abs(z+h.v)<6 && Math.abs(pos.getX(i)-h.lane_x)<5);
        if (bay) pos.setZ(i,z+2*bay.v);
      }
      pos.needsUpdate = true;
      steel.computeBoundingSphere();
      steel.computeBoundingBox();
    }
    this.updatePiles = bindStockpiles(model.getObjectByName("W_Coal_Pile"),world.yard.strips);
    const mat = color => new THREE.MeshBasicMaterial({color, toneMapped:false, depthWrite:false, depthTest:false, transparent:true});
    this.links = new THREE.InstancedMesh(new THREE.BoxGeometry(),mat(0x13dbc4),world.loaders.length*6);
    this.links.material.opacity = 0.76;
    this.dots = new THREE.InstancedMesh(new THREE.OctahedronGeometry(1),mat(0xf5ffff),world.loaders.length*32);
    this.group = new THREE.Group();
    this.group.add(structures(world),boards(world),this.links,this.dots);
    this.links.renderOrder = 2;
    this.dots.renderOrder = 3;
    this.links.frustumCulled = this.dots.frustumCulled = false;
    scene.add(this.group);
    this.obj = new THREE.Object3D();
    this.nextUpdate = -Infinity;
  }

  update(engine, visible, camera) {
    if (engine.now >= this.nextUpdate || this.nextUpdate - engine.now > 0.45) {
      this.updatePiles(engine);
      this.nextUpdate = engine.now + 0.45;
    }
    const {links,dots,obj,world} = this;
    links.visible = dots.visible = visible;
    if (!visible) return;
    links.count = dots.count = 0;
    for (const loader of engine.loaders) {
      const f = engine.transferFor(loader);
      if (!f.running) continue;
      const line = world.lines.find(l => l.id === f.line);
      const machine = engine.stackerStates.find(s => s.id === f.stacker);

      const row = world.yard.strips.find(s => s.id === f.yard);
      if (!line || !row || !machine) continue;
      const v = THREE.Vector3;
      const points = [
        new v(machine.x,14,row.v_mid),new v(machine.x,3,machine.v),
        new v(line.x,3,machine.v),new v(line.x,line.conveyor_height+2,machine.v),
        new v(line.x,15,26),new v(loader.x,13,26),new v(loader.x,13,loader.railV),
      ];
      let offset = 0;
      for (let i=1;i<points.length;i++) {
        const a = points[i-1], b = points[i], len = a.distanceTo(b);
        if (len < 0.001) continue;
        const w = THREE.MathUtils.clamp(camera.position.distanceTo(a)*0.0017,0.28,4);
        obj.position.lerpVectors(a,b,0.5);
        obj.lookAt(b);
        obj.scale.set(w,w,len);
        obj.updateMatrix();
        links.setMatrixAt(links.count++,obj.matrix);
        obj.scale.setScalar(w*1.95);
        for (let d=(engine.now*10%75-offset%75+75)%75; d<len; d+=75) {
          obj.position.lerpVectors(a,b,d/len);
          obj.updateMatrix();
          dots.setMatrixAt(dots.count++,obj.matrix);
        }
        offset += len;
      }
    }
    links.instanceMatrix.needsUpdate = dots.instanceMatrix.needsUpdate = true;
  }

  dispose() {
    for (const mesh of this.group.children) {
      mesh.dispose?.();
      mesh.geometry.dispose();
      mesh.material.map?.dispose();
      mesh.material.dispose();
    }
    this.group.removeFromParent();
  }
}
