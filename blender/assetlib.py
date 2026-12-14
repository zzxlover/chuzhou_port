"""Shared Blender helpers for the Xuzhou Port asset rebuild.

Asset convention:
  * Vehicle / equipment local forward (travel direction) = Blender +X
    (becomes glTF +X, Three.js +X).
  * Equipment booms reach toward Blender -Y, which becomes glTF +Z.
  * Ground / waterline contact is at local Z = 0, except ships whose
    origin is the design waterline.
  * World coordinates use site metres: site (u, v) -> Blender (u, -v, z).

Run with Blender 4.2:  D:\\blender.exe -b --factory-startup --python <script>
"""
from __future__ import annotations

import math
import os
from pathlib import Path

import bmesh
import bpy
from mathutils import Euler, Matrix, Quaternion, Vector

ROOT = Path(__file__).resolve().parents[1]
TEX = ROOT / "assets" / "textures"
MODELS = ROOT / "assets" / "models"
MODELS.mkdir(parents=True, exist_ok=True)


# ---------------------------------------------------------------------------
# colour / material registry
# ---------------------------------------------------------------------------
def srgb_to_linear(c: float) -> float:
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_to_linear(value: str) -> tuple[float, float, float]:
    value = value.lstrip("#")
    r, g, b = (int(value[i : i + 2], 16) / 255.0 for i in (0, 2, 4))
    return (srgb_to_linear(r), srgb_to_linear(g), srgb_to_linear(b))


# name: (hex, metallic, roughness)
PALETTE: dict[str, tuple[str, float, float]] = {
    # structural steel
    "Steel_Dark": ("#30363c", 0.75, 0.42),
    "Steel_Grey": ("#69737c", 0.65, 0.40),
    "Steel_Light": ("#aeb7be", 0.55, 0.34),
    "Steel_Black": ("#171b1f", 0.55, 0.48),
    "Steel_Galv": ("#9ea7ad", 0.80, 0.32),
    "Steel_Rust": ("#7a4b32", 0.35, 0.72),
    "Steel_White": ("#dfe3e4", 0.30, 0.40),
    # paint
    "Paint_Orange": ("#dd6320", 0.20, 0.42),
    "Paint_OrangeDark": ("#a84313", 0.20, 0.48),
    "Paint_Yellow": ("#d8ad22", 0.20, 0.45),
    "Paint_Blue": ("#20588f", 0.25, 0.40),
    "Paint_BlueDark": ("#153c61", 0.22, 0.44),
    "Paint_BlueLight": ("#3b85b8", 0.25, 0.38),
    "Paint_White": ("#e2e5e2", 0.20, 0.44),
    "Paint_Red": ("#9d2b25", 0.22, 0.44),
    "Paint_RedDark": ("#6e1b18", 0.20, 0.48),
    "Paint_Green": ("#2e6b56", 0.25, 0.42),
    "Paint_Cream": ("#d7d1bd", 0.12, 0.58),
    "Paint_Tan": ("#b39a7c", 0.10, 0.62),
    # glass / lights
    "Glass_Blue": ("#1c3448", 0.88, 0.08),
    "Glass_Dark": ("#0d1820", 0.85, 0.10),
    "Glass_Lit": ("#ffd58a", 0.20, 0.25),
    "Glass_Teal": ("#225266", 0.85, 0.10),
    "Light_White": ("#fff4db", 0.0, 0.3),
    "Light_Cool": ("#bfefff", 0.0, 0.3),
    "Light_Red": ("#ff3826", 0.0, 0.3),
    "Light_Green": ("#3dff7c", 0.0, 0.3),
    "Light_Amber": ("#ffb02e", 0.0, 0.3),
    # vehicle / ship
    "Rubber": ("#111314", 0.0, 0.92),
    "Rubber_Grey": ("#363a3d", 0.0, 0.86),
    "Hull_Black": ("#1b242b", 0.35, 0.50),
    "Hull_Red": ("#7b2d25", 0.28, 0.58),
    "Hull_RedDark": ("#451b17", 0.28, 0.62),
    "Deck_Green": ("#3b5a48", 0.24, 0.62),
    "Deck_Grey": ("#57636b", 0.35, 0.55),
    "Chrome": ("#cfd5d8", 0.95, 0.12),
    "Copper": ("#b3683b", 0.85, 0.32),
    "Brass": ("#b99a4a", 0.80, 0.30),
    "Skin": ("#c99472", 0.0, 0.65),
    "Hivis_Orange": ("#f06a1c", 0.0, 0.62),
    "Hivis_Yellow": ("#e8cc21", 0.0, 0.62),
    "Reflective": ("#e9ecdf", 0.55, 0.32),
    "Cloth_Navy": ("#1b2a3a", 0.0, 0.82),
    "Cloth_Grey": ("#4d555c", 0.0, 0.82),
    "Helmet_White": ("#f0f1eb", 0.05, 0.38),
    "Helmet_Yellow": ("#e6b81e", 0.05, 0.38),
    "Helmet_Red": ("#b83428", 0.05, 0.40),
    # building
    "Wall_Concrete": ("#a8aaa6", 0.02, 0.80),
    "Wall_White": ("#e1e3df", 0.02, 0.66),
    "Wall_Cream": ("#cfc6b0", 0.02, 0.72),
    "Wall_Dark": ("#4a545b", 0.05, 0.68),
    "Wall_Charcoal": ("#343c42", 0.05, 0.66),
    "Trim_Alu": ("#aeb5ba", 0.65, 0.38),
    "Trim_Dark": ("#2d353b", 0.40, 0.48),
    "Frame_Dark": ("#20262b", 0.35, 0.46),
    "Roof_Membrane": ("#8c9296", 0.05, 0.78),
    "Solar_Panel": ("#10233f", 0.65, 0.18),
    "Solar_Frame": ("#a9b2b8", 0.80, 0.30),
    "Wood": ("#8b6a46", 0.0, 0.82),
    "Sign_Blue": ("#123c69", 0.3, 0.4),
    "Sign_White": ("#f2f3ef", 0.2, 0.4),
    "Sign_Orange": ("#e16b1f", 0.25, 0.42),
    # ground colours
    "Ground_Sidewalk": ("#9a9b95", 0.0, 0.9),
    "Ground_Line_White": ("#e4e6e1", 0.0, 0.8),
    "Ground_Line_Yellow": ("#d8b223", 0.0, 0.8),
    "Ground_Line_Red": ("#b53a2b", 0.0, 0.8),
    "Ground_Safety": ("#d88721", 0.05, 0.75),
    # foliage
    "Tree_Trunk": ("#5d4630", 0.0, 0.9),
    "Tree_Leaf": ("#3e6a37", 0.0, 0.86),
    "Tree_Leaf_Dark": ("#2a4c30", 0.0, 0.86),
    "Tree_Leaf_Light": ("#5e8548", 0.0, 0.84),
    # misc
    "Tarp_Green": ("#395945", 0.0, 0.86),
    "Tarp_Black": ("#1b1e1f", 0.0, 0.86),
    "Hazard_Yellow": ("#e1ae16", 0.15, 0.55),
    "Hazard_Black": ("#17191b", 0.15, 0.55),
    "Plastic_Blue": ("#2d6b9b", 0.0, 0.6),
    "Plastic_Red": ("#a6372a", 0.0, 0.6),
    "Powder_White": ("#f1f1ec", 0.0, 0.85),
}

# name: texture, normal, roughness, metallic, default tile, emission strength
TEXTURED: dict[str, tuple[str, str | None, float, float, float, float]] = {
    "Ground_Asphalt": ("asphalt.png", "asphalt_normal.png", 0.92, 0.0, 7.0, 0.0),
    "Ground_Concrete": ("concrete.png", "concrete_normal.png", 0.88, 0.0, 7.0, 0.0),
    "Ground_ConcreteLight": ("concrete_light.png", "concrete_normal.png", 0.88, 0.0, 8.0, 0.0),
    "Ground_Paving": ("paving.png", None, 0.86, 0.0, 3.2, 0.0),
    "Ground_Yard": ("yard_ground.png", "concrete_normal.png", 0.90, 0.0, 8.0, 0.0),
    "Ground_Ballast": ("ballast.png", "ballast_normal.png", 0.94, 0.0, 5.0, 0.0),
    "Ground_Grass": ("grass.png", None, 0.92, 0.0, 14.0, 0.0),
    "Ground_Farmland": ("farmland.png", None, 0.92, 0.0, 38.0, 0.0),
    "Coal": ("coal.png", None, 0.82, 0.0, 6.0, 0.0),
    "Coal_Fine": ("coal.png", None, 0.86, 0.0, 3.2, 0.0),
    "Coal_Pile": ("coal.png", None, 0.84, 0.0, 6.0, 0.0),
    "Cladding_White": ("cladding_white.png", "corrugated_normal.png", 0.58, 0.28, 4.0, 0.0),
    "Cladding_Light": ("cladding_light.png", "corrugated_normal.png", 0.58, 0.28, 4.0, 0.0),
    "Cladding_Grey": ("cladding_grey.png", "corrugated_normal.png", 0.60, 0.28, 4.0, 0.0),
    "Cladding_Dark": ("cladding_dark.png", "corrugated_normal.png", 0.58, 0.28, 4.0, 0.0),
    "Cladding_Blue": ("cladding_blue.png", "corrugated_normal.png", 0.55, 0.28, 4.0, 0.0),
    "Cladding_Orange": ("cladding_orange.png", "corrugated_normal.png", 0.55, 0.28, 4.0, 0.0),
    "Roof_Blue": ("roof_blue.png", None, 0.52, 0.35, 5.0, 0.0),
    "Roof_BlueLight": ("roof_blue_light.png", None, 0.52, 0.35, 5.0, 0.0),
    "Roof_Grey": ("roof_grey.png", None, 0.55, 0.35, 5.0, 0.0),
    "Roof_White": ("roof_white.png", None, 0.50, 0.35, 5.0, 0.0),
    "Roof_Green": ("roof_green.png", None, 0.55, 0.35, 5.0, 0.0),
    "Container_Blue": ("container_blue.png", None, 0.55, 0.3, 2.6, 0.0),
    "Container_Red": ("container_red.png", None, 0.55, 0.3, 2.6, 0.0),
    "Container_Orange": ("container_orange.png", None, 0.55, 0.3, 2.6, 0.0),
    "Container_Green": ("container_green.png", None, 0.55, 0.3, 2.6, 0.0),
    "Container_Grey": ("container_grey.png", None, 0.55, 0.3, 2.6, 0.0),
    "Container_White": ("container_white.png", None, 0.55, 0.3, 2.6, 0.0),
    "Container_Brown": ("container_brown.png", None, 0.55, 0.3, 2.6, 0.0),
    "Wall_ConcreteTex": ("concrete_light.png", "concrete_normal.png", 0.82, 0.0, 6.0, 0.0),
    "Wall_WarmTex": ("concrete_warm.png", "concrete_normal.png", 0.80, 0.0, 6.0, 0.0),
}

EMISSIVE: dict[str, tuple[str, float]] = {
    "Emissive_White": ("#ffe9c4", 8.0),
    "Emissive_Cool": ("#c8f3ff", 8.0),
    "Emissive_Warm": ("#ffcb7a", 6.0),
    "Emissive_Red": ("#ff3a2a", 7.0),
    "Emissive_Green": ("#43ff87", 7.0),
    "Emissive_Amber": ("#ffb02e", 7.0),
    "Glass_Warm": ("#ffd08a", 2.2),
    "Glass_WarmDim": ("#e8c18a", 1.1),
}

_materials: dict[str, bpy.types.Material] = {}
_mat_tiles: dict[str, float] = {}


def _image(name: str, non_color: bool = False) -> bpy.types.Image:
    img = bpy.data.images.load(str(TEX / name), check_existing=True)
    img.colorspace_settings.name = "Non-Color" if non_color else "sRGB"
    return img


def mat(name: str) -> bpy.types.Material:
    """Get (or create) one of the shared materials by registry name."""
    if name in _materials:
        return _materials[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    if name in TEXTURED:
        tex, normal, rough, metal, tile, emission = TEXTURED[name]
        im = nt.nodes.new("ShaderNodeTexImage")
        im.image = _image(tex)
        im.interpolation = "Linear"
        im.extension = "REPEAT"
        nt.links.new(im.outputs["Color"], bsdf.inputs["Base Color"])
        if normal:
            nm = nt.nodes.new("ShaderNodeNormalMap")
            nm.inputs["Strength"].default_value = 0.85
            nimg = nt.nodes.new("ShaderNodeTexImage")
            nimg.image = _image(normal, True)
            nimg.extension = "REPEAT"
            nt.links.new(nimg.outputs["Color"], nm.inputs["Color"])
            nt.links.new(nm.outputs["Normal"], bsdf.inputs["Normal"])
        bsdf.inputs["Roughness"].default_value = rough
        bsdf.inputs["Metallic"].default_value = metal
        if emission:
            bsdf.inputs["Emission Strength"].default_value = emission
    elif name in EMISSIVE:
        hexv, strength = EMISSIVE[name]
        col = hex_to_linear(hexv)
        bsdf.inputs["Base Color"].default_value = (*col, 1.0)
        bsdf.inputs["Roughness"].default_value = 0.4
        bsdf.inputs["Emission Color"].default_value = (*col, 1.0)
        bsdf.inputs["Emission Strength"].default_value = strength
    else:
        hexv, metal, rough = PALETTE[name]
        col = hex_to_linear(hexv)
        bsdf.inputs["Base Color"].default_value = (*col, 1.0)
        bsdf.inputs["Metallic"].default_value = metal
        bsdf.inputs["Roughness"].default_value = rough
        if name.startswith("Light_") or name == "Glass_Lit":
            bsdf.inputs["Emission Color"].default_value = (*col, 1.0)
            bsdf.inputs["Emission Strength"].default_value = 5.0
    m.use_backface_culling = name != "Coal_Pile"
    _materials[name] = m
    _mat_tiles[name] = TEXTURED.get(name, (None, None, 0, 0, 5.0, 0))[4]
    return m


def mat_tile(name: str) -> float:
    if name not in _mat_tiles:
        mat(name)
    return _mat_tiles[name]


def reset() -> None:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _materials.clear()
    _mat_tiles.clear()


# ---------------------------------------------------------------------------
# geometry helpers
# ---------------------------------------------------------------------------
def _link(obj: bpy.types.Object) -> bpy.types.Object:
    bpy.context.scene.collection.objects.link(obj)
    return obj


def apply_box_uv(mesh: bpy.types.Mesh, tile: float, offset: Vector | None = None, recalc_normals: bool = True) -> None:
    if recalc_normals:
        mesh.update()
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bm.to_mesh(mesh)
        bm.free()
    uv = mesh.uv_layers.active or mesh.uv_layers.new(name="UVMap")
    ox, oy, oz = offset if offset else (0.0, 0.0, 0.0)
    for poly in mesh.polygons:
        n = poly.normal
        ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
        for li in poly.loop_indices:
            v = mesh.vertices[mesh.loops[li].vertex_index].co
            if az >= ax and az >= ay:
                uu, vv = v.x + ox, v.y + oy
            elif ax >= ay:
                uu, vv = v.y + oy, v.z + oz
            else:
                uu, vv = v.x + ox, v.z + oz
            uv.data[li].uv = (uu / tile, vv / tile)


def _finish(
    name: str,
    bm: bmesh.types.BMesh,
    mat_name: str,
    loc=(0, 0, 0),
    rot=(0, 0, 0),
    smooth: bool = False,
    uv_tile: float | None = None,
    bevel: float = 0.0,
) -> bpy.types.Object:
    if bevel > 0:
        bmesh.ops.bevel(bm, geom=list(bm.edges), offset=bevel, segments=1, affect="EDGES", profile=0.5, clamp_overlap=True)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    mesh.materials.append(mat(mat_name))
    if smooth:
        for p in mesh.polygons:
            p.use_smooth = True
    tile = uv_tile if uv_tile is not None else mat_tile(mat_name)
    # UVs exist only for textured materials. The ground / corrugated / coal
    # materials need them; plain-colour materials stay UV-free (smaller GLB).
    if mat_name in TEXTURED:
        apply_box_uv(mesh, tile, Vector(loc))
    obj = bpy.data.objects.new(name, mesh)
    _link(obj)
    obj.location = loc
    obj.rotation_euler = Euler(rot, "XYZ")
    return obj


def box(name, size, loc, mat_name, rot=(0, 0, 0), bevel=0.0, uv_tile=None) -> bpy.types.Object:
    sx, sy, sz = size
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co.x *= sx
        v.co.y *= sy
        v.co.z *= sz
    return _finish(name, bm, mat_name, loc, rot, uv_tile=uv_tile, bevel=bevel)


def cyl(
    name,
    radius,
    depth,
    loc,
    mat_name,
    axis="Z",
    verts=16,
    radius2=None,
    rot=(0, 0, 0),
    smooth=True,
    bevel=0.0,
    uv_tile=None,
) -> bpy.types.Object:
    bm = bmesh.new()
    bmesh.ops.create_cone(
        bm,
        cap_ends=True,
        cap_tris=False,
        segments=verts,
        radius1=radius,
        radius2=radius if radius2 is None else radius2,
        depth=depth,
    )
    base_rot = {"Z": (0, 0, 0), "X": (0, math.pi / 2, 0), "Y": (math.pi / 2, 0, 0)}[axis]
    total_rot = Euler(rot, "XYZ").to_matrix() @ Euler(base_rot, "XYZ").to_matrix()
    return _finish(name, bm, mat_name, loc, total_rot.to_euler(), smooth=smooth, uv_tile=uv_tile, bevel=bevel)


def sphere(name, radius, loc, mat_name, segments=16, rings=10, scale=(1, 1, 1), rot=(0, 0, 0), smooth=True) -> bpy.types.Object:
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segments, v_segments=rings, radius=radius)
    if scale != (1, 1, 1):
        for v in bm.verts:
            v.co.x *= scale[0]
            v.co.y *= scale[1]
            v.co.z *= scale[2]
    return _finish(name, bm, mat_name, loc, rot, smooth=smooth)


def half_sphere(name, radius, loc, mat_name, segments=20, rings=8, scale=(1, 1, 1), rot=(0, 0, 0)) -> bpy.types.Object:
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segments, v_segments=rings, radius=radius)
    for v in bm.verts:
        if v.co.z < -0.001:
            v.co.z = 0.0
    if scale != (1, 1, 1):
        for v in bm.verts:
            v.co.x *= scale[0]
            v.co.y *= scale[1]
            v.co.z *= scale[2]
    return _finish(name, bm, mat_name, loc, rot, smooth=True)


def bm_from_verts_faces(verts, faces):
    bm = bmesh.new()
    vs = [bm.verts.new(v) for v in verts]
    bm.verts.ensure_lookup_table()
    for f in faces:
        try:
            bm.faces.new([vs[i] for i in f])
        except ValueError:
            pass
    return bm


def beam(name, p1, p2, width, mat_name, depth=None, bevel=0.0) -> bpy.types.Object:
    """A rectangular bar between two world points with square-ish section."""
    a, b = Vector(p1), Vector(p2)
    d = b - a
    length = d.length
    if length < 1e-5:
        return None
    mid = (a + b) * 0.5
    rot = d.to_track_quat("Z", "Y").to_euler()
    return box(name, (width, depth if depth is not None else width, length), mid, mat_name, rot=rot, bevel=bevel)


def tube(name, p1, p2, radius, mat_name, verts=8) -> bpy.types.Object:
    a, b = Vector(p1), Vector(p2)
    d = b - a
    length = d.length
    if length < 1e-5:
        return None
    mid = (a + b) * 0.5
    rot = d.to_track_quat("Z", "Y").to_euler()
    return cyl(name, radius, length, mid, mat_name, verts=verts, rot=rot)


def truss(
    name_prefix,
    p1,
    p2,
    width,
    height,
    mat_name,
    step=3.0,
    chord=0.18,
    braces=True,
    side_offset: Vector | None = None,
) -> list[bpy.types.Object]:
    """Lattice girder between two points, with 4 chords, posts and diagonals."""
    a, b = Vector(p1), Vector(p2)
    d = b - a
    length = d.length
    if length < 0.01:
        return []
    axis = d.normalized()
    up_ref = Vector((0, 0, 1)) if abs(axis.z) < 0.95 else Vector((1, 0, 0))
    side = axis.cross(up_ref).normalized()
    up = side.cross(axis).normalized()
    mid = (a + b) * 0.5
    objs = []
    # chords
    for hs in (-1, 1):
        for hu in (-1, 1):
            off = side * (hs * width * 0.5) + up * (hu * height * 0.5)
            objs.append(beam(f"{name_prefix}_chord", a + off, b + off, chord, mat_name))
    n = max(1, int(math.ceil(length / step)))
    for i in range(n + 1):
        t = i / n
        c = a.lerp(b, t)
        for hs in (-1, 1):
            off = side * (hs * width * 0.5)
            objs.append(beam(f"{name_prefix}_post", c + off - up * height * 0.5, c + off + up * height * 0.5, chord * 0.72, mat_name))
        if braces and i < n:
            t2 = (i + 1) / n
            c2 = a.lerp(b, t2)
            for hs in (-1, 1):
                off = side * (hs * width * 0.5)
                if i % 2 == 0:
                    objs.append(beam(f"{name_prefix}_diag", c + off - up * height * 0.5, c2 + off + up * height * 0.5, chord * 0.62, mat_name))
                else:
                    objs.append(beam(f"{name_prefix}_diag", c + off + up * height * 0.5, c2 + off - up * height * 0.5, chord * 0.62, mat_name))
        if braces:
            # top plan bracing every other bay
            if i < n and i % 2 == 0:
                c2 = a.lerp(b, (i + 1) / n)
                off1 = side * (width * 0.5) + up * height * 0.5
                off2 = -side * (width * 0.5) + up * height * 0.5
                objs.append(beam(f"{name_prefix}_topdiag", c + off1, c2 + off2, chord * 0.55, mat_name))
    return [o for o in objs if o is not None]


def add_railing(name_prefix, points, mat_name="Steel_Light", height=1.05, post_every=2.4, rail_size=0.07):
    """Simple railing along a polyline (list of (x,y,z) ground points)."""
    objs = []
    for a, b in zip(points[:-1], points[1:]):
        a, b = Vector(a), Vector(b)
        d = b - a
        length = d.length
        if length < 0.01:
            continue
        n = max(1, int(round(length / post_every)))
        for i in range(n + 1):
            p = a.lerp(b, i / n)
            objs.append(beam(f"{name_prefix}_post", p, p + Vector((0, 0, height)), rail_size * 1.4, mat_name))
        for h in (height * 0.52, height):
            objs.append(beam(f"{name_prefix}_rail", a + Vector((0, 0, h)), b + Vector((0, 0, h)), rail_size, mat_name))
    return [o for o in objs if o is not None]


def add_stairs(name_prefix, a, b, width, mat_name="Steel_Grey", steps=12, rail=True):
    """Straight stair flight from ground point a to elevated point b."""
    a, b = Vector(a), Vector(b)
    d = b - a
    objs = []
    for i in range(steps):
        t = (i + 0.5) / steps
        p = a.lerp(b, t)
        objs.append(box(f"{name_prefix}_step", (width, 0.3, 0.06), p, mat_name))
    # stringers
    side = d.cross(Vector((0, 0, 1)))
    if side.length > 1e-5:
        side = side.normalized() * (width * 0.5)
        for s in (-1, 1):
            objs.append(beam(f"{name_prefix}_stringer", a + side * s, b + side * s, 0.12, mat_name))
            if rail:
                objs.append(beam(f"{name_prefix}_handrail", a + side * s + Vector((0, 0, 1.0)), b + side * s + Vector((0, 0, 1.0)), 0.06, mat_name))
                for k in range(4):
                    pp = a.lerp(b, k / 3) + side * s
                    objs.append(beam(f"{name_prefix}_rpost", pp, pp + Vector((0, 0, 1.0)), 0.06, mat_name))
    return objs


def add_text(
    name,
    text,
    loc,
    rot=(0, 0, 0),
    size=1.0,
    mat_name="Paint_White",
    extrude=0.04,
    font_path="C:/Windows/Fonts/arialbd.ttf",
    align_x="CENTER",
    align_y="CENTER",
) -> bpy.types.Object:
    curve = bpy.data.curves.new(name, type="FONT")
    curve.body = text
    curve.size = size
    curve.extrude = extrude
    curve.align_x = align_x
    curve.align_y = align_y
    try:
        curve.font = bpy.data.fonts.load(font_path, check_existing=True)
    except Exception:
        pass
    obj = bpy.data.objects.new(name, curve)
    _link(obj)
    obj.location = loc
    obj.rotation_euler = Euler(rot, "XYZ")
    curve.materials.append(mat(mat_name))
    # convert to mesh so it survives merge and export cleanly
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.convert(target="MESH")
    obj = bpy.context.view_layer.objects.active
    obj.select_set(False)
    return obj


def empty(name, loc=(0, 0, 0), rot=(0, 0, 0)) -> bpy.types.Object:
    obj = bpy.data.objects.new(name, None)
    obj.empty_display_size = 1.0
    _link(obj)
    obj.location = loc
    obj.rotation_euler = Euler(rot, "XYZ")
    return obj


def set_parent(obj, parent) -> None:
    obj.parent = parent


def join_objects(objs, name: str, active=None, apply_transform: bool = False) -> bpy.types.Object | None:
    flat = []
    for o in objs:
        if isinstance(o, (list, tuple)):
            flat.extend(o)
        else:
            flat.append(o)
    objs = [o for o in flat if o is not None and o.type in {"MESH", "CURVE", "FONT"}]
    if not objs:
        return None
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs:
        o.select_set(True)
    target = active or objs[0]
    bpy.context.view_layer.objects.active = target
    if len(objs) > 1:
        bpy.ops.object.join()
    joined = bpy.context.view_layer.objects.active
    joined.name = name
    joined.data.name = name
    joined.select_set(False)
    if apply_transform:
        bpy.ops.object.select_all(action="DESELECT")
        joined.select_set(True)
        bpy.context.view_layer.objects.active = joined
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        joined.select_set(False)
    return joined


def place_and_parent_mesh(obj, parent, loc=None, rot=None) -> None:
    """Parent an object that was modelled around the origin."""
    if loc is not None:
        obj.location = loc
    if rot is not None:
        obj.rotation_euler = Euler(rot, "XYZ")
    obj.parent = parent
    obj.matrix_parent_inverse = Matrix.Identity(4)


def merge_by_material(objs, prefix: str = "W", keep_categories: bool = True) -> list[bpy.types.Object]:
    """Apply transforms and merge meshes that share the same material."""
    from collections import defaultdict

    groups: dict[str, list[bpy.types.Object]] = defaultdict(list)
    for o in objs:
        if o is None or o.type != "MESH":
            continue
        key = o.data.materials[0].name if o.data.materials else "NoMaterial"
        groups[key].append(o)
    merged = []
    bpy.ops.object.select_all(action="DESELECT")
    for key, parts in groups.items():
        for o in parts:
            o.select_set(True)
        bpy.context.view_layer.objects.active = parts[0]
        if len(parts) > 1:
            bpy.ops.object.join()
        obj = bpy.context.view_layer.objects.active
        obj.name = f"{prefix}_{key}"
        obj.data.name = obj.name
        # apply object transforms into the mesh so the merged node sits at world origin
        obj.select_set(True)
        bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
        obj.select_set(False)
        merged.append(obj)
    return merged


def export_glb(path: str | Path, objects: list[bpy.types.Object], animations: bool = False, extras: dict | None = None) -> None:
    """Export selected objects (including their unselected children)."""
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.object.select_all(action="DESELECT")

    def select_with_children(o):
        o.select_set(True)
        for c in o.children:
            select_with_children(c)

    for o in objects:
        select_with_children(o)
    bpy.context.view_layer.objects.active = objects[0]
    old_scene_extras = {}
    if extras:
        for k, v in extras.items():
            bpy.context.scene[k] = v
    bpy.ops.export_scene.gltf(
        filepath=str(path),
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_texcoords=True,
        export_normals=True,
        export_tangents=False,
        export_materials="EXPORT",
        export_image_format="AUTO",
        export_cameras=False,
        export_lights=False,
        export_extras=True,
        export_yup=True,
        export_animations=animations,
        export_skins=False,
        export_morph=False,
    )
    print(f"[glb] wrote {path} ({path.stat().st_size/1024/1024:.2f} MB)")


def site(u: float, v: float, z: float = 0.0) -> tuple[float, float, float]:
    """Site metres (u east, v inland) -> Blender world (x, y=-v, z)."""
    return (u, -v, z)


def build_ground_plane(name, x0, x1, y0, y1, z, mat_name, thickness=0.15, uv_tile=None) -> bpy.types.Object:
    """Textured slab in Blender world coords (x, y), top at z."""
    sx, sy = x1 - x0, y1 - y0
    ob = box(name, (sx, sy, thickness), ((x0 + x1) / 2, (y0 + y1) / 2, z - thickness / 2), mat_name, uv_tile=uv_tile)
    return ob
