"""Reusable site-layout helpers for the detailed Xuzhou Port world."""
from __future__ import annotations

import math
import random
from pathlib import Path

import bpy
from mathutils import Euler, Matrix, Vector

from assetlib import (
    add_text,
    beam,
    box,
    cyl,
    half_sphere,
    mat,
    mat_tile,
    sphere,
    TEXTURED,
)

# shared vertical datum (metres)
GROUND_TOP = 0.0
ROAD_TOP = 0.035
MARK_TOP = 0.047
GRASS_TOP = 0.028
PAVING_TOP = 0.045
RAIL_TOP = 0.44


def P(u, v, z=0.0):
    return (u, -v, z)


def sbox(name, uc, vc, zc, du, dv, dh, mat_name, bevel=0.0, uv_tile=None, rotz=0.0):
    return box(name, (du, dv, dh), (uc, -vc, zc), mat_name, rot=(0, 0, -rotz), bevel=bevel, uv_tile=uv_tile)


def slab(name, u0, u1, v0, v1, top, thick, mat_name, uv_tile=None):
    return box(
        name,
        (u1 - u0, v1 - v0, thick),
        ((u0 + u1) / 2, -(v0 + v1) / 2, top - thick / 2),
        mat_name,
        uv_tile=uv_tile,
    )


def mesh_site(name, verts, faces, materials, face_mats, recalc=True, smooth=False, double_sided=None):
    """Create a mesh from site-coordinate vertices (u, v, z)."""
    bm = None
    mesh = bpy.data.meshes.new(name)
    bverts = [(u, -v, z) for (u, v, z) in verts]
    mesh.from_pydata(bverts, [], faces)
    mesh.update()
    import bmesh

    if recalc:
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bm.to_mesh(mesh)
        bm.free()
    for mn in materials:
        mesh.materials.append(mat(mn))
    for poly, mi in zip(mesh.polygons, face_mats):
        poly.material_index = mi
        poly.use_smooth = smooth
    uv = mesh.uv_layers.new(name="UVMap")
    for poly in mesh.polygons:
        tile = mat_tile(materials[poly.material_index]) if materials[poly.material_index] in TEXTURED else 5.0
        for li in poly.loop_indices:
            co = mesh.vertices[mesh.loops[li].vertex_index].co
            n = poly.normal
            ax, ay, az = abs(n.x), abs(n.y), abs(n.z)
            if az >= ax and az >= ay:
                uu, vv = co.x, co.y
            elif ax >= ay:
                uu, vv = co.y, co.z
            else:
                uu, vv = co.x, co.z
            uv.data[li].uv = (uu / tile, vv / tile)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj


# ---------------------------------------------------------------------------
# roads
# ---------------------------------------------------------------------------
class RoadNetwork:
    def __init__(self):
        self.h: list[dict] = []
        self.v: list[dict] = []
        self.slabs: list[bpy.types.Object] = []
        self.marks: list[bpy.types.Object] = []

    def add_h(self, name, x0, x1, vc, width, lane_dash=True, edge=True):
        self.h.append(dict(name=name, x0=x0, x1=x1, vc=vc, width=width, lane_dash=lane_dash, edge=edge))

    def add_v(self, name, xc, v0, v1, width, lane_dash=True, edge=True):
        self.v.append(dict(name=name, xc=xc, v0=v0, v1=v1, width=width, lane_dash=lane_dash, edge=edge))

    def _crossing_v(self, h) -> list[dict]:
        out = []
        for vr in self.v:
            if vr["v0"] - 0.01 <= h["vc"] <= vr["v1"] + 0.01 and h["x0"] + 0.01 < vr["xc"] < h["x1"] - 0.01:
                out.append(vr)
        return out

    @staticmethod
    def _dash_line_x(marks, name, x0, x1, vc, width=0.15, dash=3.2, gap=4.5, mat_name="Ground_Line_White", top=MARK_TOP):
        x = x0 + 1.2
        while x + dash <= x1 - 1.0:
            marks.append(sbox(name + "_dash", x + dash / 2, vc, top - 0.007, dash, width, 0.014, mat_name))
            x += dash + gap

    @staticmethod
    def _dash_line_v(marks, name, v0, v1, xc, width=0.15, dash=3.2, gap=4.5, mat_name="Ground_Line_White", top=MARK_TOP):
        v = v0 + 1.2
        while v + dash <= v1 - 1.0:
            marks.append(sbox(name + "_dash", xc, v + dash / 2, top - 0.007, width, dash, 0.014, mat_name))
            v += dash + gap

    def build(self, thickness=0.10):
        # vertical roads are continuous through intersections
        for vr in self.v:
            self.slabs.append(
                slab(f"road_{vr['name']}", vr["xc"] - vr["width"] / 2, vr["xc"] + vr["width"] / 2, vr["v0"], vr["v1"], ROAD_TOP, thickness, "Ground_Asphalt")
            )
            if vr["lane_dash"]:
                self._dash_line_v(self.marks, "road_" + vr["name"], vr["v0"], vr["v1"], vr["xc"])
            if vr["edge"] and vr["width"] >= 8:
                for s in (-1, 1):
                    x = vr["xc"] + s * (vr["width"] / 2 - 0.38)
                    self.marks.append(sbox("road_" + vr["name"] + "_edge", x, (vr["v0"] + vr["v1"]) / 2, MARK_TOP - 0.007, 0.12, vr["v1"] - vr["v0"], 0.014, "Ground_Line_White"))
        # horizontal roads are cut at intermediate vertical crossings
        for hr in self.h:
            cuts = sorted([(vr["xc"] - vr["width"] / 2, vr["xc"] + vr["width"] / 2) for vr in self._crossing_v(hr)])
            x = hr["x0"]
            segs = []
            for c0, c1 in cuts:
                if c0 > x + 0.05:
                    segs.append((x, c0))
                x = max(x, c1)
            if hr["x1"] > x + 0.05:
                segs.append((x, hr["x1"]))
            for i, (a, b) in enumerate(segs):
                self.slabs.append(slab(f"road_{hr['name']}_{i}", a, b, hr["vc"] - hr["width"] / 2, hr["vc"] + hr["width"] / 2, ROAD_TOP, thickness, "Ground_Asphalt"))
                if hr["lane_dash"]:
                    self._dash_line_x(self.marks, f"road_{hr['name']}_{i}", a, b, hr["vc"])
                if hr["edge"] and hr["width"] >= 8:
                    for s in (-1, 1):
                        vv = hr["vc"] + s * (hr["width"] / 2 - 0.38)
                        self.marks.append(sbox("road_" + hr["name"] + "_edge", (a + b) / 2, vv, MARK_TOP - 0.007, b - a, 0.12, 0.014, "Ground_Line_White"))
        return self.slabs, self.marks


# ---------------------------------------------------------------------------
# geometry helpers for buildings
# ---------------------------------------------------------------------------
def sface_rot(face: str):
    """Euler rotation so text on a vertical site face reads left-to-right."""
    return {
        "S": (math.pi / 2, 0, 0),
        "N": (math.pi / 2, 0, math.pi),
        "E": (math.pi / 2, 0, math.pi / 2),
        "W": (math.pi / 2, 0, -math.pi / 2),
    }[face]


def add_site_sign(parts, text, face, plane, along, z, size, mat_name="Sign_White", extrude=0.03, font=None, board=True, board_mat="Sign_Blue", max_width=None):
    """A sign with optional backing board on a site facade."""
    length_est = len(text) * size * 0.62
    if max_width and length_est > max_width:
        size = size * max_width / length_est
        length_est = max_width
    rot = sface_rot(face)
    if face in ("S", "N"):
        out = 1 if face == "S" else -1
        loc = (along, -(plane + out * 0.10), z)
        if board:
            bw = length_est + 1.4
            bh = size * 1.85
            b = sbox("sign_board", along, plane + out * 0.07, z, bw, 0.14, bh, board_mat, bevel=0.04)
            parts.append(b)
        lx, ly, lz = along, -(plane + out * 0.17), z
    else:
        out = 1 if face == "E" else -1
        loc = (plane + out * 0.10, -along, z)
        if board:
            bw = length_est + 1.4
            bh = size * 1.85
            b = sbox("sign_board", plane + out * 0.07, along, z, 0.14, bw, bh, board_mat, bevel=0.04)
            parts.append(b)
        lx, ly, lz = plane + out * 0.17, -along, z
    kwargs = {}
    if font:
        kwargs["font_path"] = font
    parts.append(add_text("sign_" + text[:18].replace(" ", "_"), text, (lx, ly, lz), rot=rot, size=size, mat_name=mat_name, extrude=extrude, **kwargs))


def _window(parts, face, plane, along, zc, ww, wh, glass_mat, frame_mat, out=1):
    # glass
    if face in ("S", "N"):
        parts.append(sbox("win_glass", along, plane + out * 0.05, zc, ww, 0.07, wh, glass_mat))
        v = plane + out * 0.075
        parts.append(sbox("win_ft", along, v, zc + wh / 2 + 0.035, ww + 0.20, 0.12, 0.07, frame_mat))
        parts.append(sbox("win_fb", along, v, zc - wh / 2 - 0.035, ww + 0.20, 0.12, 0.07, frame_mat))
        parts.append(sbox("win_fl", along - ww / 2 - 0.035, v, zc, 0.07, 0.12, wh + 0.14, frame_mat))
        parts.append(sbox("win_fr", along + ww / 2 + 0.035, v, zc, 0.07, 0.12, wh + 0.14, frame_mat))
        if ww > 1.25:
            parts.append(sbox("win_fm", along, v, zc, 0.05, 0.11, wh, frame_mat))
    else:
        parts.append(sbox("win_glass", plane + out * 0.05, along, zc, 0.07, ww, wh, glass_mat))
        u = plane + out * 0.075
        parts.append(sbox("win_ft", u, along, zc + wh / 2 + 0.035, 0.12, ww + 0.20, 0.07, frame_mat))
        parts.append(sbox("win_fb", u, along, zc - wh / 2 - 0.035, 0.12, ww + 0.20, 0.07, frame_mat))
        parts.append(sbox("win_fl", u, along - ww / 2 - 0.035, zc, 0.12, 0.07, wh + 0.14, frame_mat))
        parts.append(sbox("win_fr", u, along + ww / 2 + 0.035, zc, 0.12, 0.07, wh + 0.14, frame_mat))
        if ww > 1.25:
            parts.append(sbox("win_fm", u, along, zc, 0.11, 0.05, wh, frame_mat))


def facade_grid(parts, face, plane, a0, a1, z_base, floors, fh, bay, ratio, win_h, frame_mat, rng, lit=0.18, skip_ground_center=None, first_floor=0, floor_start_offset=0.0, margin=0.0):
    a0 += margin
    a1 -= margin
    n = max(1, int(round((a1 - a0) / bay)))
    bay_w = (a1 - a0) / n
    count = 0
    for fl in range(first_floor, floors):
        zc = z_base + fl * fh + fh * 0.56 + floor_start_offset
        for k in range(n):
            c = a0 + (k + 0.5) * bay_w
            if fl == 0 and skip_ground_center is not None:
                cc, half = skip_ground_center
                if abs(c - cc) < half:
                    continue
            r = rng.random()
            glass = "Glass_Warm" if r < lit else ("Glass_WarmDim" if r < lit * 1.8 else ("Glass_Teal" if r < lit * 2.4 else "Glass_Blue"))
            ww = min(bay_w * ratio, bay_w - 0.35)
            _window(parts, face, plane, c, zc, ww, win_h, glass, frame_mat, out=1 if face in ("S", "E") else -1)
            count += 1
    return count


def floor_bands(parts, u0, u1, v0, v1, z_start, floors, fh, band_mat, depth=0.14, height=0.16, top_extra=True):
    for fl in range(0, floors + (1 if top_extra else 0)):
        z = z_start + fl * fh
        parts.append(sbox("floor_band_s", (u0 + u1) / 2, v1 + depth / 2, z, u1 - u0 + 2 * depth, depth, height, band_mat))
        parts.append(sbox("floor_band_n", (u0 + u1) / 2, v0 - depth / 2, z, u1 - u0 + 2 * depth, depth, height, band_mat))
        parts.append(sbox("floor_band_e", u1 + depth / 2, (v0 + v1) / 2, z, depth, v1 - v0, height, band_mat))
        parts.append(sbox("floor_band_w", u0 - depth / 2, (v0 + v1) / 2, z, depth, v1 - v0, height, band_mat))


def corner_trim(parts, u0, u1, v0, v1, z0, z1, trim_mat, size=0.45):
    for u in (u0, u1):
        for v in (v0, v1):
            parts.append(sbox("corner_trim", u, v, (z0 + z1) / 2, size, size, z1 - z0, trim_mat, bevel=0.04))


def gable_roof(parts, u0, u1, v0, v1, z_eave, z_ridge, roof_mat, gable_mat, trim_mat="Trim_Alu"):
    midv = (v0 + v1) / 2
    verts = [
        (u0, v0, z_eave),
        (u1, v0, z_eave),
        (u1, v1, z_eave),
        (u0, v1, z_eave),
        (u0, midv, z_ridge),
        (u1, midv, z_ridge),
    ]
    faces = [
        (0, 1, 2, 3),  # bottom
        (0, 1, 5, 4),  # north slope
        (3, 2, 5, 4),  # south slope
        (0, 3, 4),  # west gable
        (1, 2, 5),  # east gable
    ]
    # material index [roof, gable]
    obj = mesh_site("gable_roof", verts, faces, [roof_mat, gable_mat], [0, 0, 0, 1, 1], smooth=False)
    parts.append(obj)
    # eaves fascia
    parts.append(sbox("eave_s", (u0 + u1) / 2, v1, z_eave, u1 - u0 + 0.12, 0.18, 0.22, trim_mat, bevel=0.03))
    parts.append(sbox("eave_n", (u0 + u1) / 2, v0, z_eave, u1 - u0 + 0.12, 0.18, 0.22, trim_mat, bevel=0.03))
    # ridge cap
    parts.append(cyl("ridge_cap", 0.16, u1 - u0 + 0.15, ((u0 + u1) / 2, -midv, z_ridge + 0.03), trim_mat, axis="X", verts=10))
    # ridge ventilators
    n = max(2, int((u1 - u0) / 18))
    for i in range(n):
        u = u0 + (i + 0.5) * (u1 - u0) / n
        parts.append(sbox("ridge_vent", u, midv, z_ridge + 0.45, 1.6, 2.4, 0.55, "Steel_Galv", bevel=0.08))
        parts.append(sbox("ridge_vent_cap", u, midv, z_ridge + 0.78, 1.95, 2.75, 0.12, "Steel_Light", bevel=0.04))
    return obj


def roof_flat(parts, u0, u1, v0, v1, z_top, roof_mat, trim_mat, parapet_h=0.85):
    parts.append(sbox("roof_slab", (u0 + u1) / 2, (v0 + v1) / 2, z_top + 0.10, u1 - u0 + 0.30, v1 - v0 + 0.30, 0.20, roof_mat, uv_tile=5.0))
    h = parapet_h
    t = 0.30
    parts.append(sbox("parapet_s", (u0 + u1) / 2, v1, z_top + h / 2, u1 - u0 + 0.5, t, h, trim_mat, bevel=0.03))
    parts.append(sbox("parapet_n", (u0 + u1) / 2, v0, z_top + h / 2, u1 - u0 + 0.5, t, h, trim_mat, bevel=0.03))
    parts.append(sbox("parapet_e", u1, (v0 + v1) / 2, z_top + h / 2, t, v1 - v0 + 0.4, h, trim_mat, bevel=0.03))
    parts.append(sbox("parapet_w", u0, (v0 + v1) / 2, z_top + h / 2, t, v1 - v0 + 0.4, h, trim_mat, bevel=0.03))


def roof_equipment(parts, u0, u1, v0, v1, z, rng, ac=True, solar=False, penthouse=False, antenna_h=0.0, roof_mat="Roof_Grey"):
    w, d = u1 - u0, v1 - v0
    # reserve the northern shoulder for AC / penthouse / antenna, the southern
    # half for solar arrays.  This keeps rooftop kit from intersecting itself.
    north_depth = min(d * 0.42, 12.0)
    if penthouse:
        pw, pd = min(w * 0.42, 17.0), min(north_depth - 2.4, 8.0)
        pv = v0 + 1.4 + pd / 2
        parts.append(sbox("penthouse", (u0 + u1) / 2, pv, z + 1.55, pw, pd, 3.0, "Cladding_Light", bevel=0.10, uv_tile=4.0))
        parts.append(sbox("penthouse_roof", (u0 + u1) / 2, pv, z + 3.10, pw + 0.5, pd + 0.5, 0.16, "Roof_Grey"))
        parts.append(sbox("penthouse_door", (u0 + u1) / 2, pv + pd / 2 + 0.04, z + 1.2, 1.1, 0.08, 2.1, "Steel_Dark"))
    if ac:
        if penthouse:
            ac_specs = [(u0 + 2.4, v0 + 2.6), (u1 - 2.4, v0 + 2.6)]
        else:
            n = max(1, int(w / 18))
            ac_specs = [(u0 + (i + 0.5) * w / n, v0 + 2.7) for i in range(n)]
        for u, v in ac_specs:
            if u - 1.5 < u0 or u + 1.5 > u1 or v + 1.0 > v0 + north_depth:
                continue
            parts.append(sbox("ac_body", u, v, z + 0.55, 2.8, 2.0, 1.10, "Steel_Light", bevel=0.08))
            for du in (-0.65, 0.65):
                parts.append(cyl("ac_fan", 0.48, 0.10, (u + du, -v, z + 1.14), "Steel_Dark", axis="Z", verts=18))
            parts.append(sbox("ac_roof", u, v, z + 1.14, 3.0, 2.2, 0.08, "Steel_Grey"))
    if solar:
        sv0 = v0 + north_depth + 1.0
        sv1 = v1 - 1.6
        avail = max(0.0, sv1 - sv0)
        rows = max(1, int(avail / 2.75)) if avail > 1.9 else 0
        cols = max(1, int((w - 3.0) / 3.55))
        for r in range(rows):
            v = sv0 + (r + 0.5) * avail / max(rows, 1)
            for c in range(cols):
                u = u0 + 1.5 + (c + 0.5) * (w - 3.0) / cols
                parts.append(cyl("solar_post", 0.05, 0.45, (u, -v, z + 0.42), "Steel_Galv", axis="Z", verts=8))
                parts.append(box("solar_panel", (3.1, 1.75, 0.07), (u, -v, z + 0.78), "Solar_Panel", rot=(math.radians(22), 0, 0), bevel=0.02))
                parts.append(box("solar_frame", (3.2, 1.85, 0.035), (u, -v, z + 0.72), "Solar_Frame", rot=(math.radians(22), 0, 0)))
    if antenna_h > 0:
        u = u0 + w * 0.88
        v = v0 + 1.4
        parts.append(cyl("roof_mast", 0.11, antenna_h, (u, -v, z + antenna_h / 2), "Paint_White", axis="Z", verts=12, radius2=0.05))
        parts.append(cyl("roof_mast_base", 0.35, 0.35, (u, -v, z + 0.18), "Steel_Dark", axis="Z", verts=14))
        parts.append(sphere("roof_mast_light", 0.11, (u, -v, z + antenna_h + 0.1), "Emissive_Red", segments=12, rings=8))
        for k in range(3):
            parts.append(sbox("mast_cross", u, v, z + antenna_h * (0.55 + k * 0.12), 1.0 - k * 0.18, 0.05, 0.05, "Steel_Galv"))


def entrance_block(parts, uc, v_face, z_ground, width, door_h, canopy_w, canopy_d, mat_door="Glass_Dark", trim="Trim_Alu", canopy_mat="Trim_Alu", side_sign=True):
    # step platform
    for i, (ww, dd, hh) in enumerate(((width + 2.6, 3.3, 0.22), (width + 1.8, 2.7, 0.42), (width + 1.0, 2.1, 0.62))):
        parts.append(sbox("entry_step", uc, v_face + dd / 2, hh / 2 + 0.01, ww, dd, hh, "Wall_Concrete" if i == 0 else "Ground_Paving", uv_tile=4.0))
    # floor-to-door threshold
    base = 0.62
    # door glass and frame
    parts.append(sbox("entry_door_frame", uc, v_face + 0.06, base + door_h / 2 + 0.15, width + 0.32, 0.14, door_h + 0.30, trim))
    parts.append(sbox("entry_door_glass", uc, v_face + 0.10, base + door_h / 2 + 0.15, width, 0.10, door_h, mat_door))
    for dx in (-width / 4, 0, width / 4):
        parts.append(sbox("entry_door_mullion", uc + dx, v_face + 0.15, base + door_h / 2 + 0.15, 0.08, 0.10, door_h, trim))
    # canopy
    zc = base + door_h + 1.0
    parts.append(sbox("entry_canopy", uc, v_face + (canopy_d - 0.2) / 2, zc, canopy_w, canopy_d + 0.2, 0.30, canopy_mat, bevel=0.05))
    parts.append(sbox("entry_canopy_fascia", uc, v_face + canopy_d - 0.1, zc, canopy_w, 0.12, 0.46, "Frame_Dark"))
    for s in (-1, 1):
        parts.append(sbox("entry_column", uc + s * (canopy_w / 2 - 0.45), v_face + canopy_d - 0.5, (zc - 0.15) / 2 + 0.04, 0.30, 0.30, zc - 0.2, trim, bevel=0.03))
    # planters beside entrance
    for s in (-1, 1):
        parts.append(sbox("entry_planter", uc + s * (width / 2 + 1.4), v_face + 1.25, 0.36, 1.0, 1.4, 0.72, "Wall_Concrete", uv_tile=3.0))
        parts.append(sbox("entry_shrub", uc + s * (width / 2 + 1.4), v_face + 1.25, 0.95, 0.75, 1.1, 0.5, "Tree_Leaf"))


def make_building(parts, cfg, sidewalk_margin=1.0):
    """Detailed parametric building. All geometry in site coordinates."""
    name = cfg["name"]
    u0, v0, w, d = cfg["u0"], cfg["v0"], cfg["w"], cfg["d"]
    u1, v1 = u0 + w, v0 + d
    uc, vc = (u0 + u1) / 2, (v0 + v1) / 2
    style = cfg.get("style", "office")
    plinth = cfg.get("plinth", 0.9) if style != "warehouse" else cfg.get("plinth", 0.8)
    fh = cfg.get("floor_h", 4.0)
    floors = cfg.get("floors", 1)
    wall = cfg.get("wall", "Wall_ConcreteTex")
    trim = cfg.get("trim", "Trim_Alu")
    accent = cfg.get("accent", "Frame_Dark")
    roof_type = cfg.get("roof", "flat")
    roof_mat = cfg.get("roof_mat", "Roof_Grey")
    rng = random.Random(cfg.get("seed", (sum(ord(c) for c in name) * 31) & 0xFFFF))
    wall_h = plinth + floors * fh
    eave = cfg.get("eave", 10.0)
    if style == "warehouse":
        wall_h = eave
    # surrounding pedestrian pavement (slightly above the site surface)
    parts.append(slab(name + "_sidewalk", u0 - 1.5, u1 + 1.5, v0 - 1.5, v1 + 1.5, PAVING_TOP, 0.08, "Ground_Paving"))
    # plinth and main body
    parts.append(sbox(name + "_plinth", uc, vc, plinth / 2, w + 1.0, d + 1.0, plinth, "Wall_Concrete", bevel=0.05, uv_tile=5.0))
    body_bottom = 0.15
    body_h = wall_h - body_bottom
    parts.append(box(name + "_body", (w, d, body_h), (uc, -vc, body_bottom + body_h / 2), wall, bevel=0.10, uv_tile=6.0 if "Tex" in wall else None))
    # corner trims
    corner_trim(parts, u0, u1, v0, v1, 0.2, wall_h, trim, size=0.50)
    # ------------------------------------------------------------ warehouse
    if style == "warehouse":
        # girts / horizontal bands
        for z in (plinth + 0.08, wall_h * 0.52, wall_h - 0.12):
            parts.append(sbox("ware_band_s", uc, v1 + 0.07, z, w + 0.24, 0.14, 0.18, trim))
            parts.append(sbox("ware_band_n", uc, v0 - 0.07, z, w + 0.24, 0.14, 0.18, trim))
            parts.append(sbox("ware_band_e", u1 + 0.07, vc, z, 0.14, d + 0.24, 0.18, trim))
            parts.append(sbox("ware_band_w", u0 - 0.07, vc, z, 0.14, d + 0.24, 0.18, trim))
        # gable roof
        z_ridge = wall_h + cfg.get("ridge", d * 0.10 + 1.2)
        gable_roof(parts, u0 - 0.15, u1 + 0.15, v0 - 0.35, v1 + 0.35, wall_h, z_ridge, roof_mat, wall)
        # doors and canopies on south face
        doors = cfg.get("doors", 3)
        door_w, door_h = 5.4, 5.8
        door_centers = []
        for i in range(doors):
            c = u0 + (i + 0.5) * w / doors
            c = min(max(c, u0 + door_w / 2 + 2.4), u1 - door_w / 2 - 2.4)
            door_centers.append(c)
            parts.append(sbox("ware_door_frame", c, v1 + 0.07, 0.62 + door_h / 2, door_w + 0.35, 0.18, door_h + 0.3, accent))
            parts.append(sbox("ware_door", c, v1 + 0.12, 0.62 + door_h / 2, door_w, 0.12, door_h, cfg.get("door_mat", "Cladding_Light"), uv_tile=3.2))
            for k in range(1, 8):
                parts.append(sbox("ware_door_slat", c, v1 + 0.19, 0.62 + k * door_h / 8, door_w - 0.12, 0.04, 0.055, "Steel_Grey"))
            # canopy
            parts.append(sbox("ware_canopy", c, v1 + 1.55, 0.62 + door_h + 0.75, door_w + 1.4, 3.0, 0.22, roof_mat, bevel=0.04))
            parts.append(sbox("ware_canopy_fascia", c, v1 + 3.02, 0.62 + door_h + 0.75, door_w + 1.4, 0.08, 0.38, accent))
            for s in (-1, 1):
                parts.append(sbox("ware_canopy_post", c + s * (door_w / 2 + 0.45), v1 + 2.8, (0.62 + door_h + 0.65) / 2, 0.20, 0.20, 0.62 + door_h + 0.6, "Steel_Galv", bevel=0.02))
            # loading apron (concrete)
            parts.append(sbox("ware_apron", c, v1 + 3.4, 0.07, door_w + 3.0, 4.2, 0.14, "Ground_Concrete", uv_tile=5.0))
        # pilasters along south/north walls (avoid doors)
        n_p = max(2, int(w / 8))
        for i in range(n_p + 1):
            u = u0 + i * w / n_p
            if all(abs(u - c) > door_w / 2 + 0.6 for c in door_centers):
                parts.append(sbox("ware_pilaster_s", u, v1 + 0.10, wall_h / 2 + 0.2, 0.36, 0.30, wall_h - 0.4, trim, bevel=0.04))
            parts.append(sbox("ware_pilaster_n", u, v0 - 0.10, wall_h / 2 + 0.2, 0.36, 0.30, wall_h - 0.4, trim, bevel=0.04))
        # high strip windows
        row_z = wall_h * 0.72
        for face, plane, a0, a1 in (("N", v0, u0 + 2.5, u1 - 2.5), ("E", u1, v0 + 2.5, v1 - 2.5), ("W", u0, v0 + 2.5, v1 - 2.5)):
            nwin = max(1, int((a1 - a0) / 12))
            for i in range(nwin):
                c = a0 + (i + 0.5) * (a1 - a0) / nwin
                _window(parts, face, plane, c, row_z, min(4.8, (a1 - a0) / nwin - 1.3), 1.4, "Glass_Blue" if rng.random() > 0.2 else "Glass_Warm", accent)
        # personnel doors on north gable
        parts.append(sbox("ware_personnel_door", u1 + 0.08, vc - d * 0.22, 1.55, 0.10, 1.1, 2.3, "Steel_Dark"))
        # roof skylight strips (translucent panels)
        for i in range(3):
            u = u0 + (i + 0.5) * w / 3
            parts.append(sbox("roof_skylight", u, vc, z_ridge + 0.10, 7.0, 2.0, 0.12, "Glass_Blue", rotz=0))
        # exterior ladder
        u_lad = u1 - 2.2
        parts.append(sbox("roof_ladder", u_lad, v0 - 0.22, wall_h * 0.52, 0.06, 0.06, wall_h, "Steel_Galv"))
        parts.append(sbox("roof_ladder2", u_lad + 0.55, v0 - 0.22, wall_h * 0.52, 0.06, 0.06, wall_h, "Steel_Galv"))
        for k in range(int(wall_h / 0.4)):
            parts.append(sbox("roof_rung", u_lad + 0.275, v0 - 0.22, 0.6 + k * 0.4, 0.5, 0.05, 0.04, "Steel_Galv"))
        # sign board above doors
        label = cfg.get("label", "XZPORT LOGISTICS")
        add_site_sign(parts, label, "S", v1, uc, wall_h - 1.35, cfg.get("sign_size", 1.05), "Sign_White", board=True, board_mat=cfg.get("sign_bg", "Sign_Blue"), max_width=w * 0.68)
        return

    # ------------------------------------------------------------ flat-roof buildings
    # floor bands
    floor_bands(parts, u0, u1, v0, v1, plinth, floors, fh, accent, depth=0.12, height=0.18, top_extra=True)
    # window grid style parameters
    st = {
        "curtain": dict(bay=2.45, ratio=0.82, win_h=fh * 0.60, lit=0.24, skip_half=4.2),
        "office": dict(bay=3.15, ratio=0.62, win_h=fh * 0.52, lit=0.18, skip_half=4.0),
        "apartment": dict(bay=3.4, ratio=0.56, win_h=min(2.0, fh * 0.55), lit=0.22, skip_half=3.0),
        "canteen": dict(bay=3.2, ratio=0.72, win_h=fh * 0.58, lit=0.30, skip_half=4.5),
        "special": dict(bay=2.6, ratio=0.74, win_h=fh * 0.56, lit=0.22, skip_half=4.0),
    }.get(style, dict(bay=3.2, ratio=0.6, win_h=fh * 0.5, lit=0.2, skip_half=4.0))
    # ground-floor entrance shopfront glass for some styles
    skip = (uc, st["skip_half"]) if cfg.get("entrance", True) else None
    facade_grid(parts, "S", v1, u0, u1, plinth, floors, fh, st["bay"], st["ratio"], st["win_h"], accent, rng, lit=st["lit"], skip_ground_center=skip)
    facade_grid(parts, "N", v0, u0, u1, plinth, floors, fh, st["bay"], st["ratio"], st["win_h"], accent, rng, lit=st["lit"])
    facade_grid(parts, "E", u1, v0, v1, plinth, floors, fh, st["bay"], st["ratio"], st["win_h"], accent, rng, lit=st["lit"])
    facade_grid(parts, "W", u0, v0, v1, plinth, floors, fh, st["bay"], st["ratio"], st["win_h"], accent, rng, lit=st["lit"])

    # balconies on apartment / mixed use
    if cfg.get("balconies", False):
        n = max(1, int(round((w - 2.0) / st["bay"])))
        bay_w = (w - 2.0) / n
        for fl in range(1, floors):
            for k in range(n):
                if (k + fl) % 3 == 1:
                    continue
                cc = u0 + 1.0 + (k + 0.5) * bay_w
                z = plinth + fl * fh
                parts.append(sbox("balcony_slab", cc, v1 + 0.85, z + 0.06, 2.9, 1.65, 0.16, trim, bevel=0.03))
                parts.append(sbox("balcony_glass", cc, v1 + 1.65, z + 0.62, 2.8, 0.06, 0.95, "Glass_Teal"))
                parts.append(sbox("balcony_handrail", cc, v1 + 1.65, z + 1.12, 2.9, 0.09, 0.07, trim))
                for s in (-1, 1):
                    parts.append(sbox("balcony_side", cc + s * 1.42, v1 + 0.85, z + 0.62, 0.06, 1.6, 0.95, "Glass_Teal"))
            # vertical accent fins for apartment
        if style == "apartment":
            for k in range(n + 1):
                u = u0 + 1.0 + k * bay_w
                if abs(u - uc) < 3.5:
                    continue
                parts.append(sbox("apartment_fin", u, v1 + 0.16, plinth + floors * fh / 2, 0.28, 0.28, floors * fh, cfg.get("accent2", "Wall_Cream"), bevel=0.03))

    # entrance
    if cfg.get("entrance", True):
        entrance_block(
            parts,
            uc,
            v1,
            0.0,
            cfg.get("door_width", 3.6),
            2.75,
            cfg.get("canopy_w", 8.2),
            cfg.get("canopy_d", 2.8),
            mat_door="Glass_Dark",
            trim=trim,
            canopy_mat=cfg.get("canopy_mat", accent),
        )

    # roof
    if roof_type == "gable":
        gable_roof(parts, u0 - 0.15, u1 + 0.15, v0 - 0.35, v1 + 0.35, wall_h, wall_h + cfg.get("ridge", d * 0.10 + 1.1), roof_mat, wall)
    else:
        roof_flat(parts, u0, u1, v0, v1, wall_h, roof_mat, trim, parapet_h=cfg.get("parapet_h", 0.9))
        roof_equipment(
            parts,
            u0 + 1.2,
            u1 - 1.2,
            v0 + 1.2,
            v1 - 1.2,
            wall_h + 0.20,
            rng,
            ac=cfg.get("ac", True),
            solar=cfg.get("solar", False),
            penthouse=cfg.get("penthouse", False),
            antenna_h=cfg.get("antenna", 0.0),
            roof_mat=roof_mat,
        )
        # vertical accent fins for curtain-wall landmark
        if cfg.get("fins", False):
            for face, plane, a0, a1 in (("S", v1, u0, u1), ("N", v0, u0, u1)):
                nf = max(2, int((a1 - a0) / 6.0))
                for i in range(nf + 1):
                    c = a0 + i * (a1 - a0) / nf
                    off = 0.28 if face == "S" else -0.28
                    parts.append(sbox("facade_fin", c, plane + off, wall_h / 2 + 0.3, 0.34, 0.4, wall_h - 0.4, cfg.get("fin_mat", "Trim_Alu"), bevel=0.04))

    # sign band
    if cfg.get("sign", True):
        label = cfg.get("label", "XZPORT")
        sign_face = cfg.get("sign_face", "S")
        plane = {"S": v1, "N": v0, "E": u1, "W": u0}[sign_face]
        along = uc if sign_face in ("S", "N") else vc
        default_sign_z = (wall_h + 0.30) if roof_type == "flat" else (wall_h - 1.15)
        add_site_sign(parts, label, sign_face, plane, along, cfg.get("sign_z", default_sign_z), cfg.get("sign_size", 0.85), "Sign_White", board=True, board_mat=cfg.get("sign_bg", "Sign_Blue"), max_width=(w if sign_face in ("S", "N") else d) * 0.56)
    # rooftop feature for control center style
    if cfg.get("dome", False):
        parts.append(cyl("roof_dome_base", 2.0, 1.2, (uc, -vc, wall_h + 1.5), "Steel_Light", axis="Z", verts=24))
        parts.append(half_sphere("roof_dome", 1.9, (uc, -vc, wall_h + 2.1), "Glass_Teal", segments=24, rings=10))


# ---------------------------------------------------------------------------
# furniture / landscape
# ---------------------------------------------------------------------------
def add_tree(parts, u, v, scale, rng, z=GROUND_TOP, kind="broad"):
    th = rng.uniform(2.2, 3.4) * scale
    parts.append(cyl("tree_trunk", 0.22 * scale, th, (u, -v, z + th / 2), "Tree_Trunk", axis="Z", verts=9, radius2=0.13 * scale))
    colors = ["Tree_Leaf", "Tree_Leaf_Dark", "Tree_Leaf_Light"]
    n = rng.randint(3, 4)
    for i in range(n):
        r = rng.uniform(1.4, 2.2) * scale
        du = rng.uniform(-0.7, 0.7) * scale
        dv = rng.uniform(-0.7, 0.7) * scale
        hh = th + rng.uniform(0.8, 2.4) * scale
        parts.append(sphere("tree_leaf", r, (u + du, -(v + dv), z + hh), colors[rng.randrange(len(colors))], segments=10, rings=6, scale=(1.0, 1.0, 0.82)))
    # small summit
    parts.append(sphere("tree_leaf_top", 1.0 * scale, (u, -v, z + th + 2.7 * scale), "Tree_Leaf", segments=9, rings=6, scale=(0.9, 0.9, 0.8)))


def add_shrub_row(parts, u0, u1, v, n, rng, z=GROUND_TOP, scale=0.55):
    for i in range(n):
        u = u0 + (i + 0.5) * (u1 - u0) / n
        parts.append(sphere("shrub", scale * rng.uniform(0.7, 1.05), (u + rng.uniform(-0.2, 0.2), -(v + rng.uniform(-0.15, 0.15)), z + 0.35), "Tree_Leaf" if i % 3 else "Tree_Leaf_Dark", segments=8, rings=5, scale=(1.2, 1.0, 0.75)))


def add_car(parts, u, v, heading, color_mat, z=0.03):
    """Simple but detailed parked passenger car. heading in degrees (site coordinates)."""
    ang = math.radians(heading)
    # We build in site-local orientation: use explicit rotated boxes for body along heading
    def rbox(name, lu, lv, zc, du, dv, dh, mn, bevel=0.05):
        # local coordinates (lu along world u if heading 0, lv along v) — rotate around (u, v)
        cu = u + lu * math.cos(ang) - lv * math.sin(ang)
        cv = v + lu * math.sin(ang) + lv * math.cos(ang)
        parts.append(sbox(name, cu, cv, zc, du, dv, dh, mn, bevel=bevel, rotz=ang))

    rbox("car_lower", 0, 0, z + 0.58, 4.5, 1.84, 0.72, color_mat, 0.14)
    rbox("car_upper", -0.15, 0, z + 1.15, 2.45, 1.62, 0.62, GLASS("Glass_Blue"), 0.14)
    rbox("car_roof", -0.15, 0, z + 1.47, 2.15, 1.52, 0.10, color_mat, 0.06)
    rbox("car_hood", 1.65, 0, z + 0.93, 1.15, 1.72, 0.10, color_mat, 0.05)
    rbox("car_trunk", -1.75, 0, z + 0.93, 0.95, 1.72, 0.10, color_mat, 0.05)
    rbox("car_bump_f", 2.28, 0, z + 0.55, 0.14, 1.78, 0.28, "Steel_Black", 0.05)
    rbox("car_bump_r", -2.28, 0, z + 0.55, 0.14, 1.78, 0.28, "Steel_Black", 0.05)
    for lu in (-1.45, 1.45):
        for lv in (-0.92, 0.92):
            cu = u + lu * math.cos(ang) - lv * math.sin(ang)
            cv = v + lu * math.sin(ang) + lv * math.cos(ang)
            parts.append(cyl("car_wheel", 0.34, 0.24, (cu, -cv, z + 0.34), "Rubber", axis="Y", verts=16, rot=(0, 0, -ang)))
    # lights (use rotated small boxes)
    for lv in (-0.62, 0.62):
        rbox("car_headlight", 2.31, lv, z + 0.74, 0.07, 0.36, 0.18, "Light_White", 0.02)
        rbox("car_taillight", -2.31, lv, z + 0.74, 0.07, 0.34, 0.16, "Light_Red", 0.02)


def GLASS(m):
    return m


def add_streetlight(parts, u, v, side, z0=0.0, height=8.5, arm=2.0, mat_pole="Steel_Galv", axis="u"):
    """Street light. axis='u' arm points along +/-u; axis='v' arm points along +/-v."""
    parts.append(cyl("lamp_pole", 0.10, height, (u, -v, z0 + height / 2), mat_pole, axis="Z", verts=10, radius2=0.06))
    parts.append(cyl("lamp_base", 0.21, 0.45, (u, -v, z0 + 0.23), "Steel_Dark", axis="Z", verts=12))
    if axis == "u":
        eu, ev = u + side * arm, v
        head_size = (0.85, 0.30, 0.14)
        lens_size = (0.72, 0.22, 0.05)
    else:
        eu, ev = u, v + side * arm
        head_size = (0.30, 0.85, 0.14)
        lens_size = (0.22, 0.72, 0.05)
    parts.append(beam("lamp_arm", (u, -v, z0 + height), (eu, -ev, z0 + height + 0.3), 0.075, mat_pole))
    parts.append(sbox("lamp_head", eu, ev, z0 + height + 0.26, head_size[0], head_size[1], head_size[2], "Steel_Dark", bevel=0.04))
    parts.append(sbox("lamp_lens", eu, ev, z0 + height + 0.17, lens_size[0], lens_size[1], lens_size[2], "Emissive_Cool"))


def add_high_mast(parts, u, v, height=22.0, z0=0.0):
    parts.append(cyl("mast_base", 0.55, 0.6, (u, -v, z0 + 0.3), "Steel_Dark", axis="Z", verts=16))
    parts.append(cyl("mast_pole", 0.30, height, (u, -v, z0 + height / 2), "Steel_Galv", axis="Z", verts=14, radius2=0.14))
    parts.append(cyl("mast_crown", 1.1, 0.25, (u, -v, z0 + height - 0.2), "Steel_Dark", axis="Z", verts=18))
    for k in range(4):
        a = math.radians(k * 90 + 45)
        ou, ov = math.cos(a) * 1.15, math.sin(a) * 1.15
        parts.append(sbox("mast_light", u + ou, v + ov, z0 + height - 0.55, 0.9, 0.55, 0.30, "Steel_Dark", rotz=math.degrees(a)))
        parts.append(sbox("mast_lens", u + ou, v + ov, z0 + height - 0.74, 0.75, 0.42, 0.06, "Emissive_Cool", rotz=math.degrees(a)))
    # maintenance ladder (simplified)
    for k in range(3):
        parts.append(sbox("mast_ladder", u + 0.27, v, z0 + height * (0.25 + k * 0.25), 0.06, 0.45, height * 0.24, "Steel_Galv"))
    # warning beacon
    parts.append(sphere("mast_beacon", 0.16, (u, -v, z0 + height + 0.3), "Emissive_Red", segments=12, rings=8))
    # ground control cabinet
    parts.append(sbox("mast_cabinet", u + 1.3, v + 0.6, z0 + 0.8, 1.3, 0.9, 1.6, "Steel_Light", bevel=0.06))


def add_fence_line(parts, points, height=2.2, post_every=4.0, mat_post="Steel_Galv", mat_panel=None, double_rail=True, gap_ranges=None):
    """Fence along a site-coordinate polyline; optional gaps as [(start_distance,end_distance)]? Simpler: list of (u,v) points, gaps by point segment skipping pre-split."""
    for (u1, v1), (u2, v2) in zip(points[:-1], points[1:]):
        du, dv = u2 - u1, v2 - v1
        L = math.hypot(du, dv)
        if L < 0.01:
            continue
        n = max(1, int(L / post_every))
        ang = math.degrees(math.atan2(dv, du))
        for i in range(n + 1):
            t = i / n
            u, v = u1 + du * t, v1 + dv * t
            parts.append(sbox("fence_post", u, v, GROUND_TOP + height / 2, 0.10, 0.10, height, mat_post))
        for h in (height * 0.33, height * 0.66, height):
            uc, vc = (u1 + u2) / 2, (v1 + v2) / 2
            parts.append(box("fence_rail", (L, 0.06, 0.07), (uc, -vc, GROUND_TOP + h), mat_post, rot=(0, 0, -math.radians(ang))))
        if mat_panel:
            uc, vc = (u1 + u2) / 2, (v1 + v2) / 2
            parts.append(box("fence_panel", (L, 0.025, height * 0.82), (uc, -vc, GROUND_TOP + height * 0.52), mat_panel, rot=(0, 0, -math.radians(ang))))


def add_coal_pile(parts, u0, u1, v0, v1, height, seed, base_z=0.08, peaks=3.0, nx=42, ny=10):
    rng = random.Random(seed)
    phase = rng.uniform(0, math.pi * 2)
    bump = rng.uniform(0.22, 0.32)
    vmid = (v0 + v1) / 2
    vhalf = (v1 - v0) / 2
    du = (u1 - u0) / nx
    dv = (v1 - v0) / ny
    verts = []
    for i in range(nx + 1):
        tx = i / nx
        for j in range(ny + 1):
            ty = j / ny
            u = u0 + i * du
            v = v0 + j * dv
            # taper ends and sides
            end_fac = min(1.0, tx / 0.075, (1 - tx) / 0.075)
            end_fac = max(0.0, end_fac) ** 0.55
            side_fac = max(0.0, 1.0 - abs(2 * ty - 1) ** 1.38) ** 0.72
            ridge = 0.80 + 0.20 * abs(math.sin(math.pi * (tx * peaks) + phase))
            lumps = 1.0 + 0.08 * math.sin(tx * 29 + ty * 5 + phase) + 0.05 * math.sin(tx * 77 + seed * 0.13)
            n = rng.uniform(-0.035, 0.035)
            h = height * end_fac * side_fac * ridge * lumps * (1.0 + n) + 0.0
            if i in (0, nx) or j in (0, ny):
                h = 0.0
            verts.append((u, v, base_z + max(0.0, h)))
    faces = []
    for i in range(nx):
        for j in range(ny):
            a = i * (ny + 1) + j
            b = (i + 1) * (ny + 1) + j
            c = (i + 1) * (ny + 1) + j + 1
            d = i * (ny + 1) + j + 1
            faces.append((a, b, c, d))
    # Coal_Pile is double-sided so the sheet is safe from any viewing direction
    obj = mesh_site("coal_pile", verts, faces, ["Coal_Pile"], [0] * len(faces), recalc=False, smooth=True)
    parts.append(obj)
    # base pad and corner height stakes
    parts.append(slab("pile_pad", u0 - 1.5, u1 + 1.5, v0 - 1.5, v1 + 1.5, 0.07, 0.12, "Ground_Concrete", uv_tile=6.0))
    for u in (u0 - 0.7, u1 + 0.7):
        for v in (v0 - 0.7, v1 + 0.7):
            for k in range(4):
                parts.append(cyl("pile_stake", 0.10, 0.5, (u, -v, 0.35 + k * 0.5), "Hazard_Yellow" if k % 2 == 0 else "Hazard_Black", axis="Z", verts=8))


def add_hopper_station(parts, line_u, lane_u, v_pit=58.0, seed=0):
    """Truck receiving pit + canopy + inclined feed to the production line."""
    # lane slab
    parts.append(slab("hopper_lane", lane_u - 3.8, lane_u + 3.8, 39.0, 70.0, ROAD_TOP, 0.10, "Ground_Asphalt"))
    # lane markings
    for v in (42.0, 47.0, 52.0, 63.0, 68.0):
        parts.append(sbox("hopper_lane_mark", lane_u - 3.4, v, MARK_TOP - 0.007, 0.14, 2.0, 0.014, "Ground_Line_Yellow"))
        parts.append(sbox("hopper_lane_mark", lane_u + 3.4, v, MARK_TOP - 0.007, 0.14, 2.0, 0.014, "Ground_Line_Yellow"))
    # recessed steel grate (raised low platform to avoid z-fighting with road)
    parts.append(slab("grate_base", lane_u - 3.3, lane_u + 3.3, v_pit - 4.6, v_pit + 4.6, ROAD_TOP + 0.02, 0.05, "Steel_Dark"))
    for k in range(13):
        v = v_pit - 4.2 + k * 0.7
        parts.append(sbox("grate_bar", lane_u, v, ROAD_TOP + 0.055, 6.2, 0.12, 0.06, "Steel_Grey"))
    for k in range(7):
        u = lane_u - 2.7 + k * 0.9
        parts.append(sbox("grate_bar2", u, v_pit, ROAD_TOP + 0.075, 0.10, 8.8, 0.05, "Steel_Light"))
    # hazard chevrons along both sides of the pit
    for s in (-1, 1):
        for k in range(10):
            vv = v_pit - 4.5 + k * 1.0
            parts.append(sbox("pit_curb", lane_u + s * 3.6, vv, ROAD_TOP + 0.25, 0.4, 0.9, 0.5, "Hazard_Yellow" if k % 2 == 0 else "Hazard_Black", bevel=0.03))
    # canopy
    canopy_z = 11.2
    for su in (-1, 0, 1):
        for sv in (-1, 1):
            if su == 0:
                continue
            cu = lane_u + su * 4.45
            cv = v_pit + sv * 5.6
            parts.append(sbox("hopper_col", cu, cv, canopy_z / 2, 0.45, 0.45, canopy_z, "Paint_Orange", bevel=0.05))
            parts.append(sbox("hopper_colbase", cu, cv, 0.7, 0.7, 0.7, 1.0, "Steel_Dark", bevel=0.05))
            parts.append(beam("hopper_brace", (cu, -cv, 1.0), (cu, -cv + sv * 2.8, canopy_z - 0.6), 0.14, "Steel_Dark"))
    parts.append(sbox("hopper_canopy", lane_u, v_pit, canopy_z + 0.35, 11.4, 14.6, 0.35, "Roof_BlueLight", bevel=0.06, uv_tile=5.0))
    parts.append(sbox("hopper_canopy_fascia", lane_u, v_pit - 7.35, canopy_z + 0.35, 11.4, 0.22, 0.65, "Paint_Orange", bevel=0.04))
    parts.append(sbox("hopper_canopy_fascia2", lane_u, v_pit + 7.35, canopy_z + 0.35, 11.4, 0.22, 0.65, "Paint_Orange", bevel=0.04))
    # dust hood
    parts.append(sbox("dust_hood", lane_u, v_pit, canopy_z - 0.25, 3.2, 4.0, 0.5, "Steel_Galv", bevel=0.08))
    parts.append(cyl("dust_duct", 0.35, 3.0, (lane_u + 3.5, -v_pit, canopy_z - 0.2), "Steel_Light", axis="Y", verts=16))
    # LED strip lights under canopy
    for sv in (-2.6, 2.6):
        parts.append(sbox("canopy_light", lane_u, v_pit + sv, canopy_z + 0.13, 7.0, 0.15, 0.06, "Emissive_Cool"))
    # inclined feed conveyor from pit to line transfer tower
    p1 = (lane_u + 3.0, v_pit, 1.3)
    p2 = (line_u - 2.6, v_pit, 11.8)
    ang = math.atan2(p2[2] - p1[2], p2[0] - p1[0])
    L = math.hypot(p2[0] - p1[0], p2[2] - p1[2])
    parts.append(box("feed_conveyor", (L, 2.3, 1.25), ((p1[0] + p2[0]) / 2, -p1[1], (p1[2] + p2[2]) / 2), "Cladding_Light", rot=(0, -ang, 0), bevel=0.05, uv_tile=3.5))
    # supports for feed conveyor
    parts.append(sbox("feed_support", (p1[0] + p2[0]) / 2, v_pit, (p1[2] + p2[2]) / 2 - 1.9, 0.30, 0.30, (p1[2] + p2[2]) - 3.0, "Steel_Dark"))


def add_conveyor_gallery(parts, name, u0, v0, u1, v1, height, support_start=0.0, support_end=1.0, support_every=28.0, width=2.7, gallery_h=2.3, supports=True, supports_skip_ranges=None, mat_body="Cladding_Light", mat_roof="Roof_Grey", skip_centers=None, skip_radius=5.0):
    """Enclosed belt conveyor gallery between two site points, at centre height."""
    du, dv = u1 - u0, v1 - v0
    L = math.hypot(du, dv)
    if L < 0.01:
        return
    ang = math.atan2(dv, du)
    uc, vc = (u0 + u1) / 2, (v0 + v1) / 2
    # body (long box) and roof
    parts.append(box(name + "_body", (L, width, gallery_h), (uc, -vc, height), mat_body, rot=(0, 0, math.radians(math.degrees(ang))), bevel=0.06, uv_tile=4.0))
    parts.append(box(name + "_roof", (L + 0.3, width + 0.5, 0.22), (uc, -vc, height + gallery_h / 2 + 0.08), mat_roof, rot=(0, 0, math.radians(math.degrees(ang)))))
    # orange stripe along lower side and small windows
    for sv in (-1, 1):
        off_u = -math.sin(ang) * (width / 2 + 0.03) * sv
        off_v = math.cos(ang) * (width / 2 + 0.03) * sv
        parts.append(box(name + "_stripe", (L, 0.06, 0.22), (uc + off_u, -(vc + off_v), height - gallery_h / 2 + 0.55), "Paint_Orange", rot=(0, 0, math.radians(math.degrees(ang)))))
    if supports:
        checks = []
        for t in (0.04, 0.5):
            pass
        n = max(1, int(L / support_every))
        for i in range(n + 1):
            t = support_start + (support_end - support_start) * i / n
            u = u0 + du * t
            v = v0 + dv * t
            if supports_skip_ranges and any(a <= v <= b for (a, b) in supports_skip_ranges):
                continue
            if skip_centers and any(math.hypot(u - cu, v - cv) < skip_radius for (cu, cv) in skip_centers):
                continue
            # skip supports at path endpoints
            leg_h = height - gallery_h / 2
            for s in (-1, 1):
                # perpendicular offsets in site coords
                pu = -math.sin(ang) * (width / 2 - 0.25) * s
                pv = math.cos(ang) * (width / 2 - 0.25) * s
                parts.append(sbox(name + "_leg", u + pu, v + pv, leg_h / 2, 0.30, 0.30, leg_h, "Steel_Dark"))
                parts.append(sbox(name + "_legbase", u + pu, v + pv, 0.20, 0.7, 0.7, 0.4, "Ground_Concrete", uv_tile=4.0))
            parts.append(box(name + "_cross", (width + 0.3, 0.26, 0.26), (u, -v, leg_h - 0.20), "Steel_Dark", rot=(0, 0, math.radians(math.degrees(ang)))))
            if i % 2 == 0:
                # diagonal brace
                pu = -math.sin(ang) * (width / 2 - 0.25)
                pv = math.cos(ang) * (width / 2 - 0.25)
                parts.append(beam(name + "_brace", (u + pu, -(v + pv), 0.35), (u - pu, -(v - pv), leg_h - 0.15), 0.11, "Steel_Dark"))
    # expansion joints / flanges
    nseg = max(1, int(L / 18))
    for i in range(1, nseg):
        t = i / nseg
        u = u0 + du * t
        v = v0 + dv * t
        parts.append(box(name + "_flange", (0.18, width + 0.16, gallery_h + 0.26), (u, -v, height), "Steel_Galv", rot=(0, 0, math.radians(math.degrees(ang)))))


def add_transfer_tower(parts, u, v, height=19.0, w=5.4, d=5.4, mat_body="Cladding_White", mat_band="Paint_Orange", top_equipment=True):
    parts.append(sbox("tower_base", u, v, 0.55, w + 2.8, d + 2.8, 1.0, "Ground_Concrete", uv_tile=5.0))
    parts.append(sbox("tower_body", u, v, height / 2 + 0.5, w, d, height, mat_body, bevel=0.10, uv_tile=4.0))
    parts.append(sbox("tower_roof", u, v, height + 0.6, w + 1.0, d + 1.0, 0.28, "Roof_Grey", bevel=0.05))
    parts.append(sbox("tower_band", u, v, 3.4, w + 0.12, d + 0.12, 0.75, mat_band, bevel=0.04))
    parts.append(sbox("tower_band2", u, v, height - 2.6, w + 0.12, d + 0.12, 0.55, mat_band, bevel=0.04))
    # service platform and door
    parts.append(sbox("tower_platform", u, v, 7.2, w + 2.0, d + 2.0, 0.18, "Steel_Galv"))
    for s in (-1, 1):
        parts.append(sbox("tower_platform_rail", u, v + s * (d / 2 + 0.95), 7.75, w + 2.0, 0.07, 0.06, "Paint_Yellow"))
        parts.append(sbox("tower_platform_rail2", u + s * (w / 2 + 0.95), v, 7.75, 0.07, d + 2.0, 0.06, "Paint_Yellow"))
    parts.append(sbox("tower_door", u, v - d / 2 - 0.05, 2.15, 1.1, 0.10, 2.2, "Steel_Dark"))
    # external stair (simplified zig-zag flights)
    for k in range(3):
        zu = 1.0 + k * 5.2
        parts.append(sbox("tower_stair", u + w / 2 + 0.9, v, zu + 2.4, 0.9, d * 0.8, 0.10, "Steel_Galv", rotz=0))
        parts.append(box("tower_stair_rail", (d * 0.8, 0.06, 0.06), (u + w / 2 + 1.35, -v, zu + 3.9), "Paint_Yellow", rot=(0, math.radians(30), 0)))
    for sx in (-1, 1):
        for sy in (-1, 1):
            parts.append(sbox("platform_col", u + sx * (w / 2 + 0.85), v + sy * (d / 2 + 0.85), 3.6, 0.22, 0.22, 7.2, "Steel_Dark"))
    if top_equipment:
        parts.append(sbox("tower_ac", u, v, height + 1.35, 2.2, 1.6, 0.8, "Steel_Light", bevel=0.06))
        parts.append(cyl("tower_ac_fan", 0.50, 0.10, (u, -v, height + 1.80), "Steel_Dark", axis="Z", verts=18))
        parts.append(cyl("tower_stack", 0.25, 2.8, (u + 1.8, -(v - 1.5), height + 2.2), "Steel_Dark", axis="Z", verts=14))
        parts.append(sbox("tower_beacon", u - 1.7, v + 1.7, height + 1.05, 0.22, 0.22, 0.6, "Paint_Orange"))
        parts.append(sphere("tower_beacon_light", 0.14, (u - 1.7, -(v + 1.7), height + 1.45), "Emissive_Red", segments=10, rings=6))


def add_pond(parts, uc, vc, ru, rv, z=0.065):
    """Elliptical pond with stone rim. Water surface uses Glass_Teal."""
    n = 40
    verts = [(uc + math.cos(i * math.tau / n) * ru, vc + math.sin(i * math.tau / n) * rv, z) for i in range(n)]
    faces = [tuple(reversed(range(n)))]
    parts.append(mesh_site("pond_water", verts, faces, ["Glass_Teal"], [0], recalc=False, smooth=False))
    # rim (stone ring made of boxes tangent to ellipse)
    m = 24
    for i in range(m):
        a = i * math.tau / m
        u = uc + math.cos(a) * (ru + 0.35)
        v = vc + math.sin(a) * (rv + 0.35)
        parts.append(sbox("pond_rim", u, v, 0.24, (math.tau * ru / m) * 0.9 + 0.35, 1.1, 0.48, "Wall_Concrete", rotz=math.degrees(a), bevel=0.04, uv_tile=3.0))
    # stepping stones / small fountain
    parts.append(cyl("pond_fountain_base", 1.25, 0.35, (uc, -vc, 0.23), "Wall_Concrete", axis="Z", verts=24))
    parts.append(cyl("pond_fountain", 0.55, 0.60, (uc, -vc, 0.65), "Steel_Light", axis="Z", verts=20))
    parts.append(sphere("pond_fountain_water", 0.50, (uc, -vc, 0.97), "Glass_Light" if False else "Glass_Teal", segments=16, rings=8, scale=(1, 1, 0.25)))
