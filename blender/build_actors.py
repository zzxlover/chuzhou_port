"""Build detailed dynamic actors: coal truck, river bulk carrier, freight train and worker."""
from __future__ import annotations

import math
import random
import sys
from pathlib import Path

import bmesh
import bpy
from mathutils import Euler, Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
from assetlib import (  # noqa: E402
    MODELS,
    add_railing,
    add_text,
    beam,
    bm_from_verts_faces,
    box,
    cyl,
    empty,
    export_glb,
    half_sphere,
    join_objects,
    mat,
    reset,
    sphere,
    tube,
)


def bake_group(objs, name):
    """Join parts (already positioned in the local frame) into one mesh at origin."""
    return join_objects(objs, name, apply_transform=True)


def parent_keep(obj, parent, loc=None, rot=None):
    if loc is not None:
        obj.location = loc
    if rot is not None:
        obj.rotation_euler = Euler(rot, "XYZ")
    obj.parent = parent
    obj.matrix_parent_inverse = Matrix.Identity(4)


def mesh_object(name, verts, faces, materials, face_mats, smooth=False, recalc=True):
    """Create a mesh with per-face material indices, origin at (0,0,0)."""
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    if recalc:
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        bm.to_mesh(mesh)
        bm.free()
    for m in materials:
        mesh.materials.append(mat(m))
    for poly, mi in zip(mesh.polygons, face_mats):
        poly.material_index = mi
        poly.use_smooth = smooth
    if any(m in ("Coal", "Coal_Fine") for m in materials):
        uv = mesh.uv_layers.new(name="UVMap")
        for poly in mesh.polygons:
            for li in poly.loop_indices:
                v = mesh.vertices[mesh.loops[li].vertex_index].co
                uv.data[li].uv = (v.x / 6.0, v.y / 6.0)
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(obj)
    return obj


def coal_heap_verts(name, cx, cy, cz, length, width, height, seed=1, nx=9, ny=5):
    """Irregular coal heap mesh. Base at z=cz."""
    rng = random.Random(seed)
    verts = []
    faces = []
    for ix in range(nx + 1):
        tx = ix / nx
        x = cx + (tx - 0.5) * length
        for iy in range(ny + 1):
            ty = iy / ny
            y = cy + (ty - 0.5) * width
            edge_x = math.sin(min(tx, 1 - tx) * math.pi) ** 0.35
            edge_y = math.sin(min(ty, 1 - ty) * math.pi) ** 0.45
            h = height * (0.72 + 0.28 * edge_x * edge_y) + rng.uniform(-0.11, 0.11) * height
            h = max(0.03, h * edge_x * edge_y + rng.uniform(-0.03, 0.03))
            verts.append((x, y, cz + h))
    for ix in range(nx):
        for iy in range(ny):
            a = ix * (ny + 1) + iy
            b = a + 1
            c = a + (ny + 1) + 1
            d = a + (ny + 1)
            faces.append((a, d, c, b))
    obj = mesh_object(name, verts, faces, ["Coal"], [0] * len(faces), smooth=True, recalc=False)
    # add sides via solidifying manually: bottom skirt
    skirt_objs = []
    # simple dark side skirt around base
    skirt = box(name + "_skirt", (length, width, height * 0.3), (cx, cy, cz + height * 0.15), "Coal")
    skirt_objs.append(skirt)
    return obj, skirt_objs


# ---------------------------------------------------------------------------
# TRUCK
# ---------------------------------------------------------------------------
def build_truck():
    reset()
    root = empty("Truck")
    body = []
    root_objs = []
    WHEEL_R = 0.55
    WHEEL_Z = WHEEL_R
    AXLES = [3.30, 1.85, -2.25, -3.58]

    # ---- chassis / frame ----
    for y in (-0.46, 0.46):
        body.append(box("frame_rail", (8.95, 0.16, 0.30), (0.05, y, 1.03), "Steel_Dark"))
    for x in [-4.05, -3.0, -1.8, -0.6, 0.6, 1.75, 2.9, 3.95]:
        body.append(box("frame_cross", (0.14, 1.05, 0.18), (x, 0, 1.05), "Steel_Dark"))
    for x in AXLES:
        body.append(cyl("axle", 0.085, 2.10, (x, 0, WHEEL_Z), "Steel_Dark", axis="Y", verts=12))
        # differential / suspension block
        body.append(box("axle_block", (0.46, 0.46, 0.34), (x, 0, WHEEL_Z + 0.26), "Steel_Dark", bevel=0.05))
        for y in (-0.72, 0.72):
            body.append(box("leaf_spring", (1.05, 0.08, 0.10), (x, y, 0.86), "Steel_Black"))
            body.append(cyl("shock", 0.055, 0.45, (x + 0.25, y, 1.05), "Steel_Grey", axis="Z", verts=8))
    # rear mudguards and flaps
    for y in (-0.92, 0.92):
        body.append(box("mudguard", (2.7, 0.55, 0.05), (-2.9, y, 1.23), "Steel_Black", bevel=0.02))
        body.append(box("mudflap", (0.04, 0.55, 0.55), (-4.28, y, 0.92), "Rubber"))
    for y in (-0.92, 0.92):
        body.append(box("mudguard_front", (0.95, 0.38, 0.05), (3.30, y, 1.17), "Steel_Black"))
        body.append(box("mudfront2", (0.95, 0.38, 0.05), (1.85, y, 1.17), "Steel_Black"))
        body.append(box("flap_front", (0.04, 0.36, 0.42), (2.78, y, 0.92), "Rubber"))

    # fuel tank (left) / battery + air tanks (right)
    ftank = cyl("fuel_tank", 0.34, 1.35, (0.25, 0.98, 0.94), "Steel_Light", axis="X", verts=20)
    body.append(ftank)
    for x in (-0.15, 0.65):
        body.append(box("tank_strap", (0.07, 0.74, 0.07), (x, 0.98, 1.08), "Steel_Dark"))
    body.append(cyl("fuel_cap", 0.09, 0.10, (0.25, 0.98, 1.28), "Steel_Dark", axis="Z", verts=12))
    body.append(box("battery_box", (0.72, 0.42, 0.46), (0.15, -0.93, 0.92), "Steel_Dark", bevel=0.03))
    for x in (-0.2, 0.4):
        body.append(cyl("air_tank", 0.17, 0.72, (x + 0.15, -0.92, 1.28), "Steel_Grey", axis="X", verts=14))

    # ---- cab ----
    cab_blue = "Paint_Blue"
    body.append(box("cab_lower", (2.12, 2.42, 1.25), (3.55, 0, 1.98), cab_blue, bevel=0.10))
    body.append(box("cab_upper", (1.98, 2.36, 1.12), (3.48, 0, 3.04), cab_blue, bevel=0.12))
    body.append(box("cab_roof", (2.04, 2.30, 0.16), (3.44, 0, 3.62), "Paint_White", bevel=0.07))
    # white roof visor
    body.append(box("sun_visor", (0.50, 2.28, 0.08), (4.55, 0, 3.66), "Paint_White", rot=(0, math.radians(-7), 0), bevel=0.02))
    # front windscreen + frame
    body.append(box("windscreen_frame", (0.06, 2.16, 0.96), (4.47, 0, 3.06), "Frame_Dark"))
    for y in (-0.53, 0.53):
        body.append(box("windscreen", (0.045, 1.00, 0.80), (4.505, y, 3.06), "Glass_Blue"))
    for y in (-1.02, 0, 1.02):
        body.append(box("windscreen_mullion", (0.06, 0.045, 0.84), (4.525, y, 3.06), "Frame_Dark"))
    body.append(box("wiper", (0.03, 0.68, 0.025), (4.54, 0.22, 3.25), "Steel_Black", rot=(0.5, 0, 0)))
    body.append(box("wiper2", (0.03, 0.68, 0.025), (4.54, -0.22, 3.25), "Steel_Black", rot=(-0.5, 0, 0)))
    # side windows & doors
    for sy in (-1, 1):
        y = sy * 1.215
        body.append(box("side_glass_frame", (1.06, 0.045, 0.80), (3.72, y, 3.03), "Frame_Dark"))
        body.append(box("side_glass", (0.92, 0.04, 0.68), (3.72, y + sy * 0.012, 3.03), "Glass_Blue"))
        body.append(box("door_seam_v", (0.035, 0.035, 1.55), (3.08, y + sy * 0.006, 2.45), "Frame_Dark"))
        body.append(box("door_seam_h", (1.02, 0.04, 0.035), (3.60, y + sy * 0.006, 2.22), "Frame_Dark"))
        body.append(box("door_handle", (0.22, 0.055, 0.055), (3.22, y + sy * 0.035, 2.58), "Chrome", bevel=0.015))
        # white/orange livery bands
        body.append(box("livery_white", (1.92, 0.035, 0.20), (3.57, y + sy * 0.007, 2.38), "Paint_White"))
        body.append(box("livery_orange", (1.92, 0.040, 0.08), (3.57, y + sy * 0.009, 2.22), "Paint_Orange"))
        # steps
        for i, zz in enumerate((1.16, 1.58)):
            body.append(box("step", (0.62, 0.28, 0.055), (3.64, sy * 1.32, zz), "Steel_Galv", bevel=0.01))
        # mirror arm + mirror
        body.append(beam("mirror_arm", (4.34, sy * 1.20, 3.25), (4.38, sy * 1.62, 3.25), 0.055, "Steel_Black"))
        body.append(box("mirror", (0.07, 0.25, 0.44), (4.38, sy * 1.65, 3.22), "Steel_Black", bevel=0.03))
        body.append(box("mirror_glass", (0.025, 0.19, 0.34), (4.425, sy * 1.65, 3.22), "Chrome"))
        # cab side marker
        body.append(box("marker", (0.10, 0.035, 0.12), (4.46, sy * 0.86, 2.80), "Light_Amber"))
    # grille & bumper
    body.append(box("grille", (0.07, 1.20, 0.58), (4.622, 0, 1.86), "Frame_Dark"))
    for i in range(6):
        body.append(box("grille_slat", (0.045, 1.10, 0.035), (4.665, 0, 1.62 + i * 0.09), "Chrome"))
    body.append(box("bumper", (0.40, 2.52, 0.46), (4.67, 0, 1.20), "Steel_Black", bevel=0.09))
    body.append(box("bumper_strip", (0.03, 2.20, 0.16), (4.885, 0, 1.20), "Paint_Orange"))
    for y in (-0.92, 0.92):
        body.append(box("headlight", (0.07, 0.36, 0.22), (4.83, y, 1.48), "Light_White", bevel=0.035))
        body.append(box("indicator", (0.07, 0.14, 0.12), (4.84, y * 1.24, 1.48), "Light_Amber"))
        body.append(box("foglight", (0.07, 0.18, 0.12), (4.89, y * 0.76, 1.24), "Light_White"))
    body.append(box("plate", (0.035, 0.48, 0.16), (4.895, 0, 1.03), "Sign_Blue"))
    body.append(add_text("plate_text", "XZ·A668", (4.918, 0, 1.03), rot=(math.pi / 2, 0, math.pi / 2), size=0.13, mat_name="Sign_White", extrude=0.008))
    # exhaust stack behind cab
    body.append(cyl("exhaust", 0.075, 1.85, (2.37, -1.02, 2.34), "Steel_Dark", axis="Z", verts=12))
    body.append(box("exhaust_shield", (0.34, 0.34, 1.15), (2.37, -1.02, 2.25), "Steel_Galv", bevel=0.05))
    body.append(cyl("exhaust_cap", 0.10, 0.22, (2.37, -1.02, 3.31), "Steel_Dark", axis="Z", verts=12, radius2=0.065))
    body.append(cyl("air_snorkel", 0.09, 1.35, (2.55, 0.95, 3.0), "Steel_Black", axis="Z", verts=12))
    # roof beacon & antennas
    body.append(cyl("beacon_base", 0.10, 0.08, (3.55, 0, 3.73), "Steel_Dark", axis="Z", verts=14))
    body.append(sphere("beacon", 0.10, (3.55, 0, 3.82), "Glass_Lit", segments=12, rings=8))
    body.append(tube("antenna", (3.0, -0.9, 3.7), (3.02, -0.9, 5.0), 0.012, "Steel_Black"))
    body.append(tube("antenna2", (3.0, 0.9, 3.7), (2.99, 0.9, 4.55), 0.012, "Steel_Black"))
    # front cab lower details
    body.append(box("front_white_panel", (0.05, 2.10, 0.42), (4.625, 0, 2.47), "Paint_White"))
    for y in (-0.75, 0.75):
        body.append(box("grille_side", (0.06, 0.24, 0.30), (4.635, y, 2.14), "Paint_Orange"))

    # ---- tipper pivot group ----
    PIVOT = (-4.28, 0.0, 1.30)
    bed = []
    L = 6.35
    W = 2.42
    BED_H = 1.18
    # floor
    bed.append(box("bed_floor", (L, W, 0.14), (L / 2 + 0.05, 0, 0.07), "Steel_Dark", bevel=0.03))
    # under-floor ribs
    for i in range(8):
        x = 0.35 + i * 0.78
        bed.append(box("bed_under_rib", (0.14, W - 0.15, 0.24), (x, 0, -0.10), "Steel_Dark"))
    # side walls
    for sy in (-1, 1):
        y = sy * (W / 2 - 0.06)
        bed.append(box("bed_side", (L, 0.12, BED_H), (L / 2 + 0.05, y, BED_H / 2 + 0.12), "Steel_Dark", bevel=0.025))
        # top rail
        bed.append(box("bed_toprail", (L + 0.05, 0.20, 0.14), (L / 2 + 0.05, y, BED_H + 0.15), "Steel_Black", bevel=0.04))
        # vertical ribs
        for i in range(9):
            x = 0.32 + i * 0.72
            bed.append(box("bed_rib", (0.12, 0.12, BED_H - 0.12), (x, sy * (W / 2 + 0.025), 0.72), "Steel_Black"))
        # side marker lights
        for x in (1.0, 5.3):
            bed.append(box("bed_marker", (0.16, 0.05, 0.08), (x, sy * (W / 2 + 0.095), 1.32), "Light_Amber"))
    # front wall (over cab)
    bed.append(box("bed_front", (0.13, W, BED_H + 0.34), (L - 0.01, 0, (BED_H + 0.34) / 2 + 0.10), "Steel_Dark", bevel=0.03))
    bed.append(box("bed_front_cap", (0.22, W + 0.04, 0.12), (L - 0.01, 0, BED_H + 0.50), "Steel_Black", bevel=0.035))
    # tailgate
    bed.append(box("tailgate", (0.10, W - 0.16, BED_H - 0.05), (0.045, 0, BED_H / 2 + 0.10), "Steel_Dark"))
    for y in (-0.75, 0, 0.75):
        bed.append(box("tailgate_rib", (0.12, 0.10, BED_H - 0.15), (-0.025, y, BED_H / 2 + 0.08), "Steel_Black"))
    for y in (-0.95, 0.95):
        bed.append(cyl("tailgate_hinge", 0.065, 0.20, (0.0, y, 0.12), "Steel_Black", axis="Y", verts=10))
        bed.append(box("tailgate_latch", (0.10, 0.10, 0.34), (0.0, y * 0.86, BED_H * 0.82), "Chrome"))
    # tarp bows
    for i in range(4):
        x = 0.6 + i * 1.75
        bed.append(tube("tarp_bow", (x, -W / 2 + 0.05, BED_H + 0.18), (x, W / 2 - 0.05, BED_H + 0.18), 0.025, "Steel_Galv", verts=8))
    # hydraulic ram on the chassis (stays with bed, visually plausible)
    bed.append(cyl("ram", 0.10, 1.9, (2.7, 0, -0.55), "Chrome", axis="X", verts=12))
    bed_obj = bake_group(bed, "Tipper")
    parent_keep(bed_obj, root, PIVOT)

    # coal load node (local to tipper pivot)
    coal, skirts = coal_heap_verts("coal_load", L / 2 + 0.15, 0, BED_H + 0.20, L - 0.7, W - 0.45, 0.62, seed=7, nx=11, ny=5)
    coal_objs = [coal] + skirts
    coal_obj = bake_group(coal_objs, "CoalLoad")
    parent_keep(coal_obj, bed_obj, (0, 0, 0))

    # ---- wheels ----
    wheel_nodes = []
    for i, x in enumerate(AXLES):
        for sy in (-1, 1):
            y = sy * 1.02
            wide = 0.46 if i < 2 else 0.66
            r = WHEEL_R if i < 2 else WHEEL_R
            parts = []
            parts.append(cyl("tire", r, wide, (0, 0, 0), "Rubber", axis="Y", verts=28, bevel=0.09))
            parts.append(cyl("tire_inner", r * 0.60, wide + 0.015, (0, 0, 0), "Rubber_Grey", axis="Y", verts=24))
            parts.append(cyl("rim", r * 0.58, wide + 0.06, (0, 0, 0), "Steel_Light", axis="Y", verts=24))
            parts.append(cyl("hub", r * 0.22, wide + 0.15, (0, 0, 0), "Steel_Dark", axis="Y", verts=16))
            # 8 lug bolts
            for k in range(8):
                a = k * math.tau / 8
                parts.append(cyl("bolt", 0.035, wide + 0.11, (math.cos(a) * r * 0.34, 0, math.sin(a) * r * 0.34), "Chrome", axis="Y", verts=8))
            # tread blocks
            for k in range(18):
                a = k * math.tau / 18
                ob = box("tread", (0.13, wide * 0.80, 0.045), (math.cos(a) * (r + 0.005), 0, math.sin(a) * (r + 0.005)), "Rubber", rot=(0, -a + math.pi / 2, 0))
                parts.append(ob)
            wobj = bake_group(parts, f"Wheel_{'L' if sy > 0 else 'R'}{i + 1}")
            parent_keep(wobj, root, (x, y, WHEEL_Z))
            wheel_nodes.append(wobj)

    # body group
    body_obj = bake_group(body, "Body")
    parent_keep(body_obj, root, (0, 0, 0))

    export_glb(MODELS / "truck.glb", [root])
    print(f"[truck] children: {[c.name for c in root.children]}")
    return root


# ---------------------------------------------------------------------------
# WORKER
# ---------------------------------------------------------------------------
def build_worker():
    reset()
    root = empty("Worker")
    # ---- body (relative root) ----
    body = []
    # legs pivot (handled separately), pelvis
    body.append(box("pelvis", (0.26, 0.36, 0.22), (0, 0, 0.95), "Cloth_Navy", bevel=0.05))
    body.append(box("belt", (0.29, 0.39, 0.075), (0, 0, 1.075), "Steel_Black"))
    body.append(box("belt_buckle", (0.04, 0.09, 0.07), (0.148, 0, 1.075), "Chrome"))
    # torso with hi-vis vest
    body.append(box("shirt", (0.26, 0.40, 0.50), (0, 0, 1.34), "Cloth_Grey", bevel=0.05))
    body.append(box("vest", (0.29, 0.43, 0.43), (0, 0, 1.33), "Hivis_Orange", bevel=0.045))
    for z in (1.24, 1.39):
        body.append(box("reflective_band", (0.30, 0.445, 0.045), (0, 0, z), "Reflective"))
    for y in (-0.115, 0.115):
        body.append(box("reflective_v", (0.302, 0.045, 0.38), (0, y, 1.34), "Reflective"))
    body.append(box("vest_collar", (0.23, 0.28, 0.08), (0, 0, 1.56), "Cloth_Navy", bevel=0.02))
    body.append(box("radio", (0.06, 0.10, 0.16), (0.10, -0.21, 1.40), "Steel_Black", bevel=0.015))
    body.append(tube("radio_antenna", (0.10, -0.21, 1.48), (0.10, -0.21, 1.70), 0.009, "Steel_Black"))
    # neck + head + face
    body.append(cyl("neck", 0.072, 0.12, (0, 0, 1.61), "Skin", axis="Z", verts=14))
    body.append(sphere("head", 0.128, (0.01, 0, 1.73), "Skin", segments=20, rings=12, scale=(0.96, 0.90, 1.06)))
    body.append(sphere("nose", 0.035, (0.125, 0, 1.73), "Skin", segments=10, rings=6))
    body.append(box("goggles", (0.055, 0.20, 0.055), (0.115, 0, 1.78), "Frame_Dark", bevel=0.02))
    body.append(box("goggles_lens", (0.03, 0.17, 0.036), (0.145, 0, 1.78), "Glass_Teal"))
    body.append(box("chin_strap", (0.04, 0.22, 0.025), (0.01, 0, 1.66), "Steel_Black"))
    # hard hat
    body.append(half_sphere("helmet", 0.15, (0.01, 0, 1.81), "Helmet_White", segments=22, rings=10, scale=(1.0, 0.95, 0.86)))
    body.append(box("helmet_brim", (0.20, 0.29, 0.035), (0.07, 0, 1.805), "Helmet_White", bevel=0.035))
    body.append(box("helmet_ridge", (0.25, 0.05, 0.04), (0.00, 0, 1.92), "Helmet_White", bevel=0.02))
    body.append(box("helmet_logo", (0.04, 0.10, 0.06), (0.145, 0, 1.845), "Paint_Orange"))
    # shoulder patches
    body.append(box("shoulder_patch", (0.26, 0.44, 0.035), (0, 0, 1.535), "Cloth_Navy"))
    # not part of geometry nodes:
    body_obj = bake_group(body, "Body")
    parent_keep(body_obj, root)

    # ---- arms ----
    for side, sy in (("L", 1), ("R", -1)):
        parts = []
        parts.append(box("upper_arm", (0.16, 0.16, 0.32), (0, 0, -0.16), "Hivis_Orange", bevel=0.04))
        parts.append(box("sleeve_band", (0.17, 0.17, 0.05), (0, 0, -0.31), "Reflective"))
        parts.append(box("forearm", (0.14, 0.14, 0.30), (0, 0, -0.45), "Cloth_Grey", bevel=0.035))
        parts.append(box("glove", (0.16, 0.15, 0.15), (0.01, 0, -0.66), "Steel_Black", bevel=0.04))
        obj = bake_group(parts, f"Arm{side}")
        parent_keep(obj, root, (0, sy * 0.275, 1.50))

    # ---- legs ----
    for side, sy in (("L", 1), ("R", -1)):
        parts = []
        parts.append(box("thigh", (0.19, 0.18, 0.45), (0, 0, -0.225), "Cloth_Navy", bevel=0.045))
        parts.append(box("knee_pad", (0.20, 0.19, 0.12), (0.055, 0, -0.46), "Steel_Dark", bevel=0.035))
        parts.append(box("shin", (0.16, 0.16, 0.40), (0, 0, -0.67), "Cloth_Navy", bevel=0.04))
        parts.append(box("reflective_leg_band", (0.17, 0.17, 0.045), (0, 0, -0.55), "Reflective"))
        parts.append(box("boot", (0.30, 0.17, 0.15), (0.055, 0, -0.86), "Steel_Black", bevel=0.045))
        obj = bake_group(parts, f"Leg{side}")
        parent_keep(obj, root, (0, sy * 0.105, 0.93))

    export_glb(MODELS / "worker.glb", [root])
    print(f"[worker] children: {[c.name for c in root.children]}")
    return root


# ---------------------------------------------------------------------------
# SHIP — 2000 DWT river bulk carrier, 72 m
# ---------------------------------------------------------------------------
def build_ship():
    reset()
    root = empty("Ship")
    L = 72.0
    # (x, half-beam, bottom-z, deck-z)
    stations = [
        (-36.0, 4.70, -1.70, 3.35),
        (-34.0, 5.65, -2.35, 3.30),
        (-30.0, 6.30, -2.72, 3.24),
        (-22.0, 6.58, -2.85, 3.20),
        (-8.0, 6.60, -2.85, 3.20),
        (8.0, 6.60, -2.85, 3.20),
        (18.0, 6.58, -2.85, 3.20),
        (24.0, 6.48, -2.82, 3.22),
        (28.0, 6.20, -2.78, 3.27),
        (31.0, 5.72, -2.66, 3.34),
        (33.2, 4.95, -2.40, 3.44),
        (34.8, 3.70, -1.90, 3.56),
        (35.7, 2.10, -1.15, 3.72),
        (36.1, 0.45, -0.10, 3.90),
    ]
    # Section outline points, port -> keel -> starboard
    def section(b, kb, deck):
        return [
            (b * 0.985, deck),
            (b, 2.35),
            (b, 0.45),
            (b, 0.0),
            (b * 0.93, -1.15),
            (b * 0.64, -2.15),
            (b * 0.25, kb + 0.20),
            (0.0, kb),
            (-b * 0.25, kb + 0.20),
            (-b * 0.64, -2.15),
            (-b * 0.93, -1.15),
            (-b, 0.0),
            (-b, 0.45),
            (-b, 2.35),
            (-b * 0.985, deck),
        ]

    verts = []
    rings = []
    for (x, b, kb, deck) in stations:
        ring = []
        for (yy, zz) in section(b, kb, deck):
            ring.append(len(verts))
            verts.append((x, yy, zz))
        rings.append(ring)
    ns = len(section(6.6, -2.85, 3.2))
    faces = []
    face_mats = []
    # hull side faces
    for i in range(len(stations) - 1):
        for j in range(ns - 1):
            # skip deck closing edge? section goes deck-port down to keel and up to deck-starboard
            a, b_ = rings[i][j], rings[i + 1][j]
            c, d = rings[i + 1][j + 1], rings[i][j + 1]
            zmid = (verts[a][2] + verts[b_][2] + verts[c][2] + verts[d][2]) / 4
            faces.append((a, b_, c, d))
            # black hull above, red antifouling below, with a narrow white boot stripe
            face_mats.append(0 if zmid > 0.12 else (2 if zmid > -0.35 else 1))
    # stern transom (close)
    stern = rings[0]
    faces.append(tuple(reversed(stern)))
    face_mats.append(0)
    # bow cap
    bow = rings[-1]
    faces.append(tuple(bow))
    face_mats.append(0)
    # deck surface between port deck edge and starboard deck edge
    for i in range(len(stations) - 1):
        a, b_ = rings[i][0], rings[i + 1][0]
        c, d = rings[i + 1][-1], rings[i][-1]
        faces.append((a, b_, c, d))
        face_mats.append(3)
    hull = mesh_object("Hull", verts, faces, ["Hull_Black", "Hull_Red", "Paint_White", "Deck_Grey"], face_mats, smooth=True)
    # origin is already at root; set smooth per side but flat deck: we re-flag polygons after creation
    # (mesh_object applies smooth to all; acceptable for hull, deck too)
    parent_keep(hull, root)

    # hull side stripes and protruding guards
    detail = []
    for sy in (-1, 1):
        y = sy * 6.63
        detail.append(box("hull_bootstripe", (45.0, 0.05, 0.14), (-1.0, y, 0.46), "Paint_White"))
        detail.append(box("hull_accent", (28.0, 0.055, 0.18), (-10.0, y, 2.86), "Paint_Orange"))
        # fenders along the side
        for x in (-25, -16, -7, 2, 11, 20, 28):
            if x > 29:
                continue
            yy = sy * (6.63 if -28 <= x <= 24 else 6.2)
            detail.append(box("fender_chain", (0.35, 0.06, 0.30), (x, yy, 3.0), "Steel_Black"))
            detail.append(cyl("fender", 0.23, 1.65, (x, yy + sy * 0.18, 2.14), "Rubber", axis="Z", verts=14, bevel=0.08))
        # draft mark plates (generic white ticks near the bow)
        for k in range(4):
            detail.append(box("draft_tick", (0.6, 0.04, 0.06), (33.0 - k * 0.0, sy * 5.6, -0.85 + k * 0.32), "Paint_White"))
            detail.append(box("draft_tick", (0.12, 0.05, 0.35), (32.2, sy * 5.75, -1.0 + k * 0.36), "Paint_White"))
    # rub rail
    for sy in (-1, 1):
        detail.append(box("rub_rail", (48.0, 0.10, 0.12), (-0.5, sy * 6.64, 0.62), "Steel_Black"))

    # main deck coamings and holds
    hold_centers = [-19.0, -6.0, 7.0, 20.0]
    hold_len = 11.6
    hold_w = 8.3
    coaming_h = 0.78
    coaming_top = 3.20 + coaming_h
    for idx, hx in enumerate(hold_centers):
        # open-top interior walls (dark)
        for sy in (-1, 1):
            detail.append(box("hold_wall", (hold_len, 0.18, coaming_h + 0.15), (hx, sy * hold_w / 2, 3.20 + coaming_h / 2), "Steel_Dark"))
        for sx in (-1, 1):
            detail.append(box("hold_end", (0.18, hold_w, coaming_h + 0.15), (hx + sx * hold_len / 2, 0, 3.20 + coaming_h / 2), "Steel_Dark"))
        detail.append(box("hold_floor", (hold_len, hold_w, 0.06), (hx, 0, 3.215), "Steel_Black"))
        # outer coaming top flange
        for sy in (-1, 1):
            detail.append(box("coaming_flange", (hold_len + 0.3, 0.30, 0.10), (hx, sy * (hold_w / 2 + 0.03), coaming_top + 0.02), "Steel_Black"))
        for sx in (-1, 1):
            detail.append(box("coaming_flange_end", (0.30, hold_w + 0.3, 0.10), (hx + sx * (hold_len / 2 + 0.03), 0, coaming_top + 0.02), "Steel_Black"))
    # cross deck beams / lashing bridges between holds
    for x in (-25.4, -12.5, 0.5, 13.5, 26.4):
        detail.append(box("deck_beam", (0.26, 9.4, 0.20), (x, 0, 3.38), "Steel_Dark"))
    # deck plating seams (thin)
    for y in (-5.8, 5.8):
        detail.append(box("deck_edge_plate", (64.0, 0.7, 0.045), (0, y, 3.24), "Steel_Grey"))
    # deck piping
    for sy in (-1, 1):
        detail.append(tube("deck_pipe", (-24, sy * 5.35, 3.31), (28, sy * 5.35, 3.31), 0.055, "Paint_White", verts=8))

    # bulwark at the bow
    for side_pts in [
        [(24, 6.24), (28, 5.96), (31, 5.5), (33.2, 4.75), (34.8, 3.5), (35.7, 1.95)],
        [(24, -6.24), (28, -5.96), (31, -5.5), (33.2, -4.75), (34.8, -3.5), (35.7, -1.95)],
    ]:
        for (x1, y1), (x2, y2) in zip(side_pts[:-1], side_pts[1:]):
            detail.append(beam("bow_bulwark", (x1, y1, 3.25 + 0.55), (x2, y2, 3.35 + 0.55), 0.10, "Paint_White", depth=1.0))
    # bow deck fitting
    detail.append(box("forecastle_deck", (6.0, 2.5, 0.08), (32.6, 0, 3.62), "Deck_Grey"))
    # fore mast
    detail.append(cyl("foremast", 0.16, 5.2, (31.6, 0, 6.2), "Paint_White", axis="Z", verts=12, radius2=0.08))
    detail.append(box("foremast_cross", (0.12, 3.0, 0.12), (31.6, 0, 7.55), "Paint_White"))
    detail.append(box("foremast_cross2", (0.10, 2.1, 0.10), (31.6, 0, 8.15), "Paint_White"))
    detail.append(sphere("foremast_light", 0.12, (31.6, 0, 8.85), "Light_White", segments=12, rings=8))
    detail.append(tube("foremast_stay", (31.6, 0, 8.7), (35.8, 0, 3.95), 0.025, "Steel_Galv"))
    # windlass and anchor gear
    detail.append(box("windlass_base", (1.8, 2.6, 0.35), (33.2, 0, 3.86), "Steel_Dark", bevel=0.06))
    for sy in (-1, 1):
        detail.append(cyl("windlass_drum", 0.30, 0.9, (33.2, sy * 0.62, 4.22), "Steel_Grey", axis="Y", verts=18))
        detail.append(box("chain_pipe", (0.5, 0.48, 0.5), (34.3, sy * 0.62, 3.95), "Steel_Dark"))
        detail.append(box("anchor_stock", (0.26, 0.64, 1.0), (35.0, sy * 1.7, 2.45), "Steel_Black", rot=(0, 0, sy * -0.22)))
    # deck winches along side
    for x in (24.8, -23.5):
        for sy in (-1, 1):
            detail.append(box("winch_base", (1.3, 0.9, 0.25), (x, sy * 3.3, 3.40), "Steel_Dark"))
            detail.append(cyl("winch_drum", 0.32, 0.8, (x, sy * 3.3, 3.75), "Paint_Orange", axis="Y", verts=14))
    # bollards
    for x in [-23, -9.5, 4.5, 17.5, 29.5]:
        for sy in (-1, 1):
            for dx in (-0.28, 0.28):
                detail.append(cyl("bollard", 0.11, 0.52, (x + dx, sy * 5.55, 3.52), "Steel_Black", axis="Z", verts=10))
            detail.append(box("bollard_base", (0.95, 0.45, 0.10), (x, sy * 5.55, 3.29), "Steel_Dark"))
    # small deck crane for provisions (port side)
    detail.append(cyl("prov_crane_post", 0.14, 2.4, (-23.0, 4.9, 4.5), "Paint_Yellow", axis="Z", verts=12))
    detail.append(beam("prov_crane_boom", (-23.0, 4.9, 5.65), (-19.0, 4.2, 5.0), 0.16, "Paint_Yellow"))
    # white railing (selective) along deck edges
    for sy in (-1, 1):
        detail.extend(
            add_railing(
                "deck_rail",
                [(-25.2, sy * 5.65, 3.28), (25.5, sy * 5.65, 3.28)],
                mat_name="Paint_White",
                height=0.92,
                post_every=2.4,
                rail_size=0.05,
            )
        )
    # ---- aft superstructure ----
    SS_X0, SS_X1 = -34.2, -25.7
    # main deck house
    detail.append(box("house_l1", (8.1, 9.2, 2.55), (-30.1, 0, 4.50), "Paint_White", bevel=0.10))
    detail.append(box("house_l2", (7.5, 8.6, 2.35), (-30.35, 0, 6.94), "Paint_White", bevel=0.10))
    detail.append(box("house_l3", (7.2, 8.5, 2.30), (-30.5, 0, 9.26), "Paint_White", bevel=0.10))
    # floor bands
    for z in (5.77, 8.12, 10.41):
        detail.append(box("house_deck_edge", (8.2, 9.35, 0.12), (-30.2, 0, z), "Steel_Grey"))
    # bridge wings
    detail.append(box("bridge_wing", (3.2, 12.4, 0.16), (-27.1, 0, 8.18), "Paint_White"))
    detail.extend(add_railing("wing_rail", [(-25.7, -6.05, 8.25), (-25.7, 6.05, 8.25)], "Paint_White", height=1.0, post_every=2.0, rail_size=0.05))
    detail.extend(add_railing("wing_rail2", [(-22.3, -6.05, 8.25), (-22.3, 6.05, 8.25)], "Paint_White", height=1.0, post_every=2.0, rail_size=0.05))
    # bridge windows, facing forward (x = -25.7 side? front of wheelhouse is +X)
    detail.append(box("bridge_window_back", (0.06, 8.1, 1.55), (-25.83, 0, 9.62), "Frame_Dark"))
    for y in (-3.2, -1.6, 0.0, 1.6, 3.2):
        detail.append(box("bridge_glass", (0.06, 1.42, 1.28), (-25.80, y, 9.62), "Glass_Blue"))
        detail.append(box("bridge_mullion", (0.10, 0.10, 1.6), (-25.78, y + 0.78, 9.62), "Frame_Dark"))
    for sy in (-1, 1):
        detail.append(box("bridge_side_window", (2.5, 0.06, 1.28), (-28.35, sy * 4.23, 9.62), "Glass_Blue"))
        for x in (-29.6, -27.1):
            detail.append(box("bridge_side_mullion", (0.08, 0.08, 1.55), (x, sy * 4.25, 9.62), "Frame_Dark"))
        # portholes on decks 1 and 2
        for x in (-32.4, -30.7, -29.1, -27.3):
            for z in (4.85, 6.95):
                detail.append(cyl("porthole_ring", 0.29, 0.05, (x, sy * 4.615, z), "Frame_Dark", axis="Y", verts=18))
                detail.append(cyl("porthole_glass", 0.22, 0.06, (x, sy * 4.64, z), "Glass_Blue", axis="Y", verts=18))
        # lifeboat on each side
        detail.append(box("lifeboat_cradle", (4.4, 0.45, 0.25), (-29.0, sy * 4.65, 6.65), "Steel_Dark"))
        detail.append(cyl("lifeboat", 0.52, 4.3, (-29.0, sy * 4.85, 7.30), "Paint_Orange", axis="X", verts=18, smooth=True))
        detail.append(box("lifeboat_cabin", (1.4, 0.55, 0.50), (-29.0, sy * 4.85, 7.92), "Paint_Orange", bevel=0.08))
        detail.append(box("lifeboat_window", (0.7, 0.56, 0.16), (-29.0, sy * 4.85, 8.02), "Glass_Dark"))
    # external stairs on aft face
    for z in (4.1, 6.6, 9.0):
        detail.append(box("stair_landing", (1.6, 2.2, 0.10), (-34.25, 1.6, z), "Steel_Grey"))
    detail.extend([box("stair_flight", (2.6, 0.95, 0.10), (-33.0, 2.2, 4.95), "Steel_Grey", rot=(0, 0.55, 0)), box("stair_flight2", (2.6, 0.95, 0.10), (-33.0, 2.2, 7.40), "Steel_Grey", rot=(0, 0.55, 0))])
    # doors on aft house
    for sy in (-1, 1):
        detail.append(box("house_door", (0.08, 1.05, 2.0), (-32.2, sy * 4.64, 4.60), "Steel_Dark"))
        detail.append(box("house_door_window", (0.09, 0.6, 0.55), (-32.2, sy * 4.66, 5.15), "Glass_Blue"))
    # roof and funnel
    detail.append(box("wheelhouse_roof", (7.6, 8.8, 0.14), (-30.4, 0, 10.52), "Paint_White"))
    detail.append(box("funnel_base", (2.6, 2.5, 1.2), (-32.0, 0, 10.95), "Paint_White", bevel=0.06))
    detail.append(cyl("funnel", 0.82, 3.1, (-32.2, 0, 12.55), "Paint_Blue", axis="Z", verts=22, radius2=0.72))
    detail.append(cyl("funnel_band", 0.75, 0.55, (-32.2, 0, 13.55), "Paint_Orange", axis="Z", verts=22))
    detail.append(cyl("funnel_top", 0.72, 0.34, (-32.2, 0, 14.35), "Steel_Black", axis="Z", verts=22))
    # radar mast
    detail.append(cyl("radar_mast", 0.11, 4.4, (-29.3, 0, 12.75), "Paint_White", axis="Z", verts=12, radius2=0.06))
    detail.append(box("radar_platform", (0.6, 2.4, 0.10), (-29.3, 0, 13.30), "Paint_White"))
    detail.append(box("radar_scanner", (0.35, 2.8, 0.18), (-29.3, 0, 13.95), "Paint_White", bevel=0.06))
    detail.append(box("radar_drive", (0.50, 0.50, 0.45), (-29.3, 0, 13.55), "Steel_Dark"))
    for y in (-0.9, 0.9):
        detail.append(tube("vhf_antenna", (-29.3, y, 13.30), (-29.3, y, 16.4), 0.025, "Paint_White"))
    detail.append(sphere("mast_light", 0.11, (-29.3, 0, 15.05), "Light_White", segments=10, rings=6))
    # navigation lights (port red / starboard green)
    detail.append(box("nav_light_port", (0.20, 0.16, 0.24), (-25.55, 6.0, 8.95), "Light_Red"))
    detail.append(box("nav_light_stbd", (0.20, 0.16, 0.24), (-25.55, -6.0, 8.95), "Light_Green"))
    # AC units on house roof
    for x in (-33.3, -27.7):
        detail.append(box("ac_unit", (1.4, 1.1, 0.65), (x, -2.7, 10.90), "Steel_Light", bevel=0.06))
        detail.append(cyl("ac_fan", 0.36, 0.10, (x, -2.7, 11.24), "Steel_Dark", axis="Z", verts=18))
    # railings on top deck
    detail.extend(add_railing("house_roof_rail", [(-34.2, -4.35, 10.58), (-34.2, 4.35, 10.58), (-26.6, 4.35, 10.58), (-26.6, -4.35, 10.58), (-34.2, -4.35, 10.58)], "Paint_White", height=0.95, post_every=2.2, rail_size=0.045))
    # gangway / accommodation ladder
    detail.append(box("ladder_stringer", (5.2, 0.5, 0.12), (-30.0, -5.20, 4.55), "Steel_Grey", rot=(0, 0, 0.45)))
    detail.append(box("ladder_tread", (4.2, 0.45, 0.06), (-30.2, -5.4, 4.05), "Steel_Grey", rot=(0, -0.3, 0.4)))
    # stern flag pole and national colour block
    detail.append(cyl("flag_pole", 0.05, 2.1, (-35.5, 0, 4.3), "Paint_White", axis="Z", verts=8))
    detail.append(box("flag", (0.05, 1.25, 0.80), (-35.5, -0.62, 4.95), "Paint_Red"))
    # name board on stern
    detail.append(box("name_board", (0.05, 5.0, 0.95), (-36.08, 0, 2.60), "Sign_Blue"))
    detail.append(add_text("stern_name", "XZ PORT", (-36.12, 0, 2.60), rot=(math.pi / 2, 0, -math.pi / 2), size=0.62, mat_name="Paint_White", extrude=0.015))
    # bow name / port on hull side (flat middle section)
    for sy, rotz in ((1, math.pi), (-1, 0.0)):
        detail.append(add_text("hull_name", "XUZHOU PORT", (12.0, sy * 6.68, 2.28), rot=(math.pi / 2, 0, rotz), size=0.62, mat_name="Paint_White", extrude=0.012))
    body_obj = bake_group(detail, "Details")
    parent_keep(body_obj, root)

    # hatch covers (one node, hidden while loading/open)
    covers = []
    for hx in hold_centers:
        # two panels per hold
        for sx in (-1, 1):
            covers.append(box("hatch_panel", (hold_len / 2 - 0.12, hold_w + 0.20, 0.14), (hx + sx * (hold_len / 4), 0, coaming_top + 0.16), "Paint_Green", bevel=0.03))
            for k in range(4):
                covers.append(box("hatch_rib", (hold_len / 2 - 0.24, 0.10, 0.10), (hx + sx * (hold_len / 4), -hold_w / 2 + 0.9 + k * 1.65, coaming_top + 0.28), "Paint_BlueDark"))
            covers.append(box("hatch_lock", (0.18, 0.32, 0.20), (hx + sx * 0.22, 0, coaming_top + 0.28), "Steel_Dark"))
        covers.append(box("hatch_center_seam", (0.16, hold_w, 0.06), (hx, 0, coaming_top + 0.42), "Steel_Dark"))
    hatch_obj = bake_group(covers, "HatchCovers")
    parent_keep(hatch_obj, root)

    # cargo node; base at hold floor + 0.03
    cargo_base_z = 3.245
    cargo_parts = []
    for idx, hx in enumerate(hold_centers):
        heap, skirts = coal_heap_verts(f"cargo_{idx}", hx, 0, 0.0, hold_len - 0.4, hold_w - 0.35, 1.33 + (idx % 2) * 0.06, seed=30 + idx, nx=11, ny=5)
        cargo_parts.extend([heap] + skirts)
    cargo_obj = bake_group(cargo_parts, "Cargo")
    parent_keep(cargo_obj, root, (0, 0, cargo_base_z))

    export_glb(MODELS / "ship.glb", [root])
    print(f"[ship] children: {[c.name for c in root.children]}")
    return root


# ---------------------------------------------------------------------------
# TRAIN
# ---------------------------------------------------------------------------
def build_wheelset(parts, x, y_half, r=0.46, wheel_w=0.14):
    for sy in (-1, 1):
        parts.append(cyl("wheel", r, wheel_w, (x, sy * 0.7175, r), "Steel_Dark", axis="Y", verts=24, bevel=0.05))
        parts.append(cyl("wheel_tread", r * 0.86, wheel_w + 0.02, (x, sy * 0.7175, r), "Steel_Grey", axis="Y", verts=24))
        parts.append(cyl("axlebox", 0.22, 0.30, (x, sy * 0.86, r), "Steel_Black", axis="Y", verts=14))
    parts.append(cyl("axle", 0.075, 1.55, (x, 0, r), "Steel_Dark", axis="Y", verts=12))


def build_train():
    reset()
    root = empty("Train")
    # overall offsets: front of train +X. Locomotive centre at +?; wagons behind.
    loco_len = 18.6
    wagon_len = 13.1
    gap = 1.2
    total = loco_len + 5 * (wagon_len + gap)
    loco_center = total / 2 - loco_len / 2
    node_loc = loco_center

    # ---------------- locomotive ----------------
    parts = []
    r = 0.52
    # bogies
    for bx in (-5.8, 5.8):
        for xw in (bx - 1.05, bx + 1.05):
            build_wheelset(parts, xw, 0.72, r=r, wheel_w=0.15)
        parts.append(box("bogie_frame", (2.9, 2.0, 0.38), (bx, 0, 0.98), "Steel_Black"))
        parts.append(box("bogie_side", (2.6, 0.14, 0.5), (bx, 0.92, 0.72), "Steel_Dark"))
        parts.append(box("bogie_side", (2.6, 0.14, 0.5), (bx, -0.92, 0.72), "Steel_Dark"))
        for sx in (-0.7, 0.7):
            parts.append(cyl("coil_spring", 0.18, 0.55, (bx + sx, 0.0, 0.68), "Steel_Grey", axis="Y", verts=12))
    # underframe
    parts.append(box("loco_underframe", (18.3, 2.7, 0.42), (0, 0, 1.18), "Steel_Dark", bevel=0.05))
    # main body, blue
    parts.append(box("loco_body", (18.0, 3.02, 2.75), (0, 0, 2.78), "Paint_Blue", bevel=0.20))
    parts.append(box("loco_roof", (18.2, 2.85, 0.30), (0, 0, 4.26), "Steel_Grey", bevel=0.10))
    # white livery band and orange accent on both sides
    for sy in (-1, 1):
        y = sy * 1.53
        parts.append(box("loco_band_white", (16.6, 0.045, 0.55), (0, y, 2.35), "Paint_White"))
        parts.append(box("loco_band_orange", (16.6, 0.05, 0.14), (0, y + sy * 0.004, 2.68), "Paint_Orange"))
        parts.append(box("loco_band_blue", (16.6, 0.05, 0.12), (0, y + sy * 0.004, 3.62), "Paint_BlueLight"))
        # side louvres / intake grilles
        for x in (-6.3, -3.9, -1.5, 1.5, 3.9, 6.3):
            parts.append(box("loco_louvre", (1.1, 0.045, 0.75), (x, y, 3.12), "Frame_Dark"))
            for k in range(4):
                parts.append(box("louvre_slat", (1.0, 0.03, 0.05), (x, y + sy * 0.020, 2.86 + k * 0.16), "Steel_Grey"))
        # access doors
        for x in (-4.8, 0.0, 4.8):
            parts.append(box("loco_door", (0.06, 0.08, 1.75), (x - 0.55, y + sy * 0.008, 2.75), "Frame_Dark"))
            parts.append(box("loco_handle", (0.18, 0.05, 0.06), (x - 0.42, y + sy * 0.022, 2.75), "Chrome"))
        # small marker lights at both ends
        for sx in (-1, 1):
            x = sx * 9.05
            parts.append(box("loco_headlight", (0.06, 0.32, 0.22), (x, sy * 0.92, 2.55), "Light_White"))
            parts.append(box("loco_taillight", (0.06, 0.20, 0.16), (x, sy * 1.10, 1.95), "Light_Red"))
    # cab front ends (slightly recessed white panels with windows)
    for sx in (-1, 1):
        x = sx * 9.06
        parts.append(box("loco_front_panel", (0.14, 2.55, 1.75), (x, 0, 2.95), "Paint_White", bevel=0.10))
        parts.append(box("loco_windshield", (0.07, 2.05, 0.78), (x + sx * 0.05, 0, 3.38), "Glass_Blue"))
        parts.append(box("loco_ws_mullion", (0.07, 0.07, 0.82), (x + sx * 0.09, 0, 3.38), "Frame_Dark"))
        parts.append(box("loco_headlight_big", (0.07, 0.48, 0.28), (x + sx * 0.09, 0, 2.42), "Light_White"))
        for sy in (-1, 1):
            parts.append(box("loco_indicator", (0.07, 0.16, 0.15), (x + sx * 0.09, sy * 1.0, 2.40), "Light_Amber"))
            parts.append(box("loco_handrail", (0.32, 0.06, 0.9), (x + sx * 0.07, sy * 1.24, 1.72), "Paint_Yellow"))
        # front stripe (orange chevron)
        parts.append(box("loco_chevron", (0.06, 1.2, 0.18), (x + sx * 0.10, 0, 2.03), "Paint_Orange"))
        # coupler/buffer
        parts.append(box("loco_coupler", (0.85, 0.48, 0.36), (x + sx * 0.40, 0, 1.15), "Steel_Black"))
        parts.append(cyl("loco_buffer", 0.22, 0.16, (x + sx * 0.75, 0.86, 1.32), "Steel_Dark", axis="X", verts=14))
        parts.append(cyl("loco_buffer", 0.22, 0.16, (x + sx * 0.75, -0.86, 1.32), "Steel_Dark", axis="X", verts=14))
    # roof equipment: pantographs, vents, air-con
    for px in (-3.2, 3.2):
        # insulator posts
        for sy in (-1, 1):
            for sx in (-0.9, 0.9):
                parts.append(cyl("panto_insulator", 0.11, 0.42, (px + sx, sy * 0.95, 4.61), "Paint_White", axis="Z", verts=12))
        parts.append(box("panto_base", (2.4, 2.0, 0.12), (px, 0, 4.88), "Steel_Dark"))
        # pantograph arms (raised slightly)
        parts.append(beam("panto_lower1", (px - 0.85, 0.55, 4.96), (px - 0.1, 0.30, 6.10), 0.06, "Steel_Grey"))
        parts.append(beam("panto_lower2", (px - 0.85, -0.55, 4.96), (px - 0.1, -0.30, 6.10), 0.06, "Steel_Grey"))
        parts.append(beam("panto_upper1", (px - 0.1, 0.30, 6.10), (px + 0.85, 0.10, 6.62), 0.055, "Steel_Grey"))
        parts.append(beam("panto_upper2", (px - 0.1, -0.30, 6.10), (px + 0.85, -0.10, 6.62), 0.055, "Steel_Grey"))
        parts.append(box("panto_bar", (0.16, 2.1, 0.08), (px + 0.85, 0, 6.68), "Copper"))
        parts.append(beam("panto_strut", (px - 0.8, 0, 4.96), (px - 0.1, 0, 6.10), 0.055, "Steel_Grey"))
    for x in (-1.0, 0.3, 1.3):
        parts.append(box("roof_vent", (1.0, 1.6, 0.20), (x, 0, 4.52), "Steel_Light", bevel=0.04))
        for y in (-0.4, 0.4):
            parts.append(cyl("roof_vent_fan", 0.30, 0.10, (x, y, 4.66), "Steel_Dark", axis="Z", verts=16))
    # horns and antennas on roof
    for sy in (-1, 1):
        parts.append(cyl("horn", 0.13, 0.65, (6.9, sy * 0.55, 4.62), "Steel_Galv", axis="X", verts=12, radius2=0.05))
    parts.append(tube("loco_antenna", (4.8, 0, 4.4), (4.8, 0, 5.8), 0.02, "Steel_Black"))
    # side number text
    for sy, rz in ((1, math.pi), (-1, 0.0)):
        parts.append(add_text("loco_number", "HXD 668", (0.0, sy * 1.556, 2.37), rot=(math.pi / 2, 0, rz), size=0.30, mat_name="Paint_BlueDark", extrude=0.012))
    loco_obj = bake_group(parts, "Locomotive")
    parent_keep(loco_obj, root, (loco_center, 0, 0))
    node_loc -= (loco_len + gap) / 2
    # ---------------- wagons ----------------
    for wi in range(5):
        parts = []
        wr = 0.44
        for bx in (-4.2, 4.2):
            for xw in (bx - 0.9, bx + 0.9):
                build_wheelset(parts, xw, 0.72, r=wr, wheel_w=0.13)
            parts.append(box("wagon_bogie", (2.3, 1.9, 0.32), (bx, 0, 0.84), "Steel_Black"))
            for sy in (-1, 1):
                parts.append(box("wagon_bogie_side", (2.0, 0.12, 0.42), (bx, sy * 0.88, 0.65), "Steel_Dark"))
        # underframe and body
        parts.append(box("wagon_frame", (12.6, 2.75, 0.30), (0, 0, 1.10), "Steel_Dark"))
        parts.append(box("wagon_floor", (12.4, 2.85, 0.16), (0, 0, 1.34), "Steel_Black"))
        BED_TOP = 2.90
        # side walls with slight outward lean approximated by straight plates
        for sy in (-1, 1):
            y = sy * 1.48
            parts.append(box("wagon_side", (12.3, 0.10, 1.52), (0, y, 2.13), "Steel_Dark", bevel=0.025))
            parts.append(box("wagon_toprail", (12.45, 0.18, 0.12), (0, y, BED_TOP), "Steel_Black", bevel=0.03))
            # vertical ribs (about every 1.4 m)
            for k in range(9):
                x = -5.4 + k * 1.35
                parts.append(box("wagon_rib", (0.12, 0.13, 1.42), (x, sy * 1.56, 2.14), "Steel_Black"))
            # diagonal ribs near ends
            for sx in (-1, 1):
                parts.append(beam("wagon_diag", (sx * 5.9, sy * 1.56, 1.45), (sx * 4.9, sy * 1.56, 2.75), 0.09, "Steel_Black"))
        # end walls
        for sx in (-1, 1):
            parts.append(box("wagon_end", (0.12, 2.95, 1.62), (sx * 6.16, 0, 2.13), "Steel_Dark"))
            parts.append(box("wagon_end_rib", (0.10, 2.8, 0.10), (sx * 6.22, 0, 2.94), "Steel_Black"))
        # ladders and brake wheel
        for sx in (-1, 1):
            parts.append(box("wagon_ladder_rail", (0.05, 0.05, 1.85), (sx * 5.92, 1.68, 2.15), "Steel_Galv"))
            parts.append(box("wagon_ladder_rail", (0.05, 0.05, 1.85), (sx * 5.72, 1.68, 2.15), "Steel_Galv"))
            for k in range(5):
                parts.append(box("wagon_rung", (0.24, 0.05, 0.04), (sx * 5.82, 1.68, 1.4 + k * 0.36), "Steel_Galv"))
        parts.append(cyl("brake_wheel", 0.24, 0.06, (5.95, -1.62, 2.3), "Paint_Red", axis="Y", verts=16))
        # couplers
        for sx in (-1, 1):
            parts.append(box("wagon_coupler", (0.8, 0.44, 0.32), (sx * 6.65, 0, 1.09), "Steel_Black"))
        # coal load
        coal, skirts = coal_heap_verts("wagon_coal", 0.0, 0.0, 2.96, 11.4, 2.62, 0.72 + (wi % 2) * 0.12, seed=50 + wi, nx=12, ny=5)
        parts.extend([coal] + skirts)
        obj = bake_group(parts, f"Wagon{wi + 1}")
        parent_keep(obj, root, (node_loc, 0, 0))
        node_loc -= (wagon_len + gap)

    export_glb(MODELS / "train.glb", [root])
    print(f"[train] children: {[c.name for c in root.children]}")
    return root


if __name__ == "__main__":
    build_truck()
    build_worker()
    build_ship()
    build_train()
    print("actors done")
