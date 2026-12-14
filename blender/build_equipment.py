"""Build interactive port equipment: ship loader, stacker-reclaimer, RTG gantry crane."""
from __future__ import annotations

import math
import sys
from pathlib import Path

import bpy
from mathutils import Euler, Matrix, Vector

sys.path.insert(0, str(Path(__file__).resolve().parent))
from assetlib import (  # noqa: E402
    MODELS,
    add_railing,
    add_stairs,
    add_text,
    beam,
    box,
    cyl,
    empty,
    export_glb,
    join_objects,
    reset,
    sphere,
    truss,
    tube,
)


def bake(objs, name):
    return join_objects(objs, name, apply_transform=True)


def parent_keep(obj, parent, loc=None, rot=None):
    if loc is not None:
        obj.location = loc
    if rot is not None:
        obj.rotation_euler = Euler(rot, "XYZ")
    obj.parent = parent
    obj.matrix_parent_inverse = Matrix.Identity(4)


def hazard_strip(parts, x0, x1, y, z, sy=0.14, sz=0.16, segment=0.7, axis="x"):
    n = int(abs(x1 - x0) / segment)
    for i in range(n):
        t0 = i / max(n, 1)
        t1 = (i + 1) / max(n, 1)
        xa = x0 + (x1 - x0) * t0
        xb = x0 + (x1 - x0) * t1
        if axis == "x":
            parts.append(box("hazard", (xb - xa, sy, sz), ((xa + xb) / 2, y, z), "Hazard_Yellow" if i % 2 == 0 else "Hazard_Black"))
        else:
            parts.append(box("hazard", (sy, xb - xa, sz), (y, (xa + xb) / 2, z), "Hazard_Yellow" if i % 2 == 0 else "Hazard_Black"))


def portal_bogies(parts, xs, ys, rail_gauge_y=3.5, wheel_r=0.48, bogie_len=2.0):
    for x in xs:
        for sy in (-1, 1):
            y = sy * rail_gauge_y
            parts.append(box("bogie_frame", (bogie_len, 0.65, 0.62), (x, y, 0.72), "Steel_Dark", bevel=0.06))
            for dx in (-0.58, 0.58):
                parts.append(cyl("rail_wheel", wheel_r, 0.34, (x + dx, y, wheel_r), "Steel_Dark", axis="Y", verts=22, bevel=0.05))
                parts.append(cyl("rail_wheel_face", wheel_r * 0.55, 0.36, (x + dx, y, wheel_r), "Steel_Grey", axis="Y", verts=18))
            parts.append(box("bogie_side", (bogie_len - 0.25, 0.12, 0.36), (x, y, 0.95), "Steel_Black"))
            # spring packs
            for dx in (-0.5, 0.5):
                parts.append(cyl("spring", 0.17, 0.32, (x + dx, y, 1.20), "Paint_Orange", axis="Z", verts=12))
    # sill beams between bogies
    for sy in (-1, 1):
        y = sy * rail_gauge_y
        parts.append(box("sill_beam", (max(xs) - min(xs) + 4.0, 0.62, 0.70), (0, y, 1.55), "Steel_Dark"))


def build_shiploader():
    reset()
    root = empty("ShipLoader")

    # ================= BASE =================
    base = []
    portal_bogies(base, [-5.2, 5.2], [-3.6, 3.6], rail_gauge_y=3.6, bogie_len=2.2)
    # portal columns
    for x in (-5.2, 5.2):
        for y in (-3.4, 3.4):
            base.append(box("portal_col", (0.78, 0.78, 9.4), (x, y, 6.0), "Paint_Orange", bevel=0.05))
            # dark protective base
            base.append(box("col_base", (0.92, 0.92, 1.4), (x, y, 2.2), "Paint_OrangeDark", bevel=0.04))
            base.append(box("col_cap", (0.95, 0.95, 0.30), (x, y, 10.65), "Steel_White", bevel=0.05))
    # portal beams
    for y in (-3.4, 3.4):
        base.append(box("portal_beam_x", (12.0, 0.80, 0.95), (0, y, 10.45), "Paint_Orange", bevel=0.06))
        hazard_strip(base, -5.9, -3.0, y - 0.43, 10.45, sy=0.04, sz=0.40, segment=0.55)
        hazard_strip(base, 3.0, 5.9, y - 0.43, 10.45, sy=0.04, sz=0.40, segment=0.55)
    for x in (-5.2, 5.2):
        base.append(box("portal_beam_y", (0.80, 8.2, 0.95), (x, 0, 10.45), "Paint_Orange", bevel=0.06))
    # cross bracing (both directions)
    for y in (-3.4, 3.4):
        base.append(beam("base_brace", (-5.2, y, 2.6), (5.2, y, 9.9), 0.28, "Steel_Dark"))
        base.append(beam("base_brace", (5.2, y, 2.6), (-5.2, y, 9.9), 0.28, "Steel_Dark"))
    for x in (-5.2, 5.2):
        base.append(beam("base_brace_y", (x, -3.4, 2.6), (x, 3.4, 9.9), 0.26, "Steel_Dark"))
        base.append(beam("base_brace_y", (x, 3.4, 2.6), (x, -3.4, 9.9), 0.26, "Steel_Dark"))
    # machinery deck
    base.append(box("deck", (13.4, 9.2, 0.26), (0, 0, 11.05), "Steel_Dark"))
    base.append(box("deck_edge_front", (13.4, 0.20, 0.50), (0, -4.52, 11.22), "Paint_Orange", bevel=0.05))
    base.append(box("deck_edge_rear", (13.4, 0.20, 0.50), (0, 4.52, 11.22), "Paint_Orange", bevel=0.05))
    # deck plate seams / checkered strips
    for x in (-5.8, -3.2, -0.6, 2.0, 4.6):
        base.append(box("deck_strip", (0.12, 9.0, 0.03), (x, 0, 11.19), "Steel_Grey"))
    # railings around upper deck (front and back, leaving stair gap)
    base.extend(add_railing("deck_rail", [(-6.6, -4.5, 11.2), (-6.6, 4.5, 11.2), (6.6, 4.5, 11.2), (6.6, -4.5, 11.2), (-6.6, -4.5, 11.2)], "Paint_White", height=1.05, post_every=2.2, rail_size=0.06))
    # access stairs on +X side
    base.extend(add_stairs("stair", (6.9, 4.1, 0.25), (6.9, -4.0, 5.6), 0.95, "Steel_Galv", steps=20, rail=True))
    base.append(box("stair_landing", (1.15, 1.5, 0.10), (6.9, -4.35, 5.6), "Steel_Galv"))
    base.extend(add_stairs("stair2", (6.9, -4.35, 5.65), (6.9, 3.4, 11.2), 0.95, "Steel_Galv", steps=22, rail=True))
    # hydraulic cabinet, cable reel, toolbox, air tank on deck rear corners
    base.append(box("hydraulic_cabinet", (2.2, 1.2, 2.0), (-4.8, 3.8, 12.15), "Paint_White", bevel=0.06))
    for z in (11.8, 12.5):
        base.append(box("cabinet_door", (1.7, 0.05, 0.55), (-4.8, 3.17, z), "Steel_Light"))
    base.append(cyl("cable_reel", 0.9, 1.0, (4.8, 3.7, 12.4), "Steel_Dark", axis="Y", verts=22))
    base.append(box("toolbox", (1.8, 0.7, 0.65), (4.7, 3.6, 11.5), "Paint_Orange"))
    # stairs safety gates and kick plates
    base.append(box("toe_board", (12.8, 0.06, 0.18), (0, -4.56, 11.42), "Paint_Yellow"))
    base.extend(add_stairs("rear_access", (-7.1, -2.0, 0.25), (-7.1, 2.4, 3.4), 0.9, "Steel_Galv", steps=12, rail=True))
    # load cell / buffer stops on rail end
    for y in (-3.6, 3.6):
        for x in (-7.2, 7.2):
            base.append(box("rail_clamp", (0.5, 0.8, 0.42), (x, y, 0.6), "Paint_Yellow", bevel=0.04))
    base_obj = bake(base, "Base")
    parent_keep(base_obj, root, (0, 0, 0))

    # ================= SLEWING UPPER =================
    slew = empty("Slew")
    parent_keep(slew, root, (0, 0.5, 11.25))
    upper = []
    upper.append(cyl("slew_bearing", 3.8, 0.55, (0, 0, 0.0), "Steel_Dark", axis="Z", verts=36))
    upper.append(cyl("slew_ring", 4.0, 0.18, (0, 0, 0.28), "Paint_Orange", axis="Z", verts=36))
    # front platform
    upper.append(box("upper_deck", (6.6, 4.0, 0.16), (0, -1.6, 0.42), "Steel_Dark"))
    # machinery house
    upper.append(box("machine_house", (6.3, 5.4, 5.0), (0, 2.9, 2.95), "Cladding_White", bevel=0.10))
    upper.append(box("house_lower_band", (6.38, 5.48, 1.2), (0, 2.9, 0.95), "Paint_Orange", bevel=0.07))
    upper.append(box("house_roof", (6.55, 5.65, 0.22), (0, 2.9, 5.55), "Roof_Grey", bevel=0.08))
    upper.append(box("house_window_band", (0.05, 4.2, 0.95), (3.18, 2.9, 3.65), "Frame_Dark"))
    for j in range(4):
        upper.append(box("house_window", (0.06, 0.88, 0.75), (3.20, 1.25 + j * 1.1, 3.65), "Glass_Blue"))
    upper.append(box("house_window_band", (0.05, 4.2, 0.95), (-3.18, 2.9, 3.65), "Frame_Dark"))
    for j in range(4):
        upper.append(box("house_window", (0.06, 0.88, 0.75), (-3.20, 1.25 + j * 1.1, 3.65), "Glass_Blue"))
    # house doors
    upper.append(box("house_door", (1.05, 0.08, 2.15), (-1.6, 0.16, 1.65), "Paint_White"))
    upper.append(box("house_door_window", (0.55, 0.09, 0.55), (-1.6, 0.155, 2.25), "Glass_Blue"))
    upper.append(box("house_door2", (1.0, 0.08, 2.1), (2.0, 5.66, 1.65), "Paint_OrangeDark"))
    # rear doors & vents
    for j in range(3):
        upper.append(box("rear_vent", (1.0, 0.08, 0.6), (-2.0 + j * 2.0, 5.66, 3.8), "Frame_Dark"))
        for k in range(4):
            upper.append(box("rear_vent_slat", (0.86, 0.05, 0.045), (-2.0 + j * 2.0, 5.72, 3.57 + k * 0.14), "Steel_Light"))
    # roof AC / exhaust / vents
    upper.append(box("ac_unit", (1.8, 1.4, 0.72), (-1.8, 2.3, 6.02), "Steel_Light", bevel=0.07))
    upper.append(cyl("ac_fan", 0.45, 0.08, (-1.8, 2.3, 6.42), "Steel_Dark", axis="Z", verts=20))
    upper.append(cyl("exhaust_stack", 0.22, 2.0, (2.2, 3.8, 6.55), "Steel_Dark", axis="Z", verts=18))
    upper.append(cyl("exhaust_tip", 0.28, 0.35, (2.2, 3.8, 7.65), "Steel_Dark", axis="Z", verts=18))
    upper.append(box("roof_hatch", (1.2, 1.2, 0.25), (1.8, 1.6, 5.80), "Steel_Grey", bevel=0.04))
    upper.append(cyl("roof_vent", 0.32, 0.45, (0.0, 2.0, 5.95), "Steel_Light", axis="Z", verts=16))
    # railings around machine house roof
    upper.extend(add_railing("roof_rail", [(-3.25, 0.25, 5.68), (-3.25, 5.55, 5.68), (3.25, 5.55, 5.68), (3.25, 0.25, 5.68), (-3.25, 0.25, 5.68)], "Paint_White", height=1.0, post_every=2.2, rail_size=0.05))
    # A-frame mast
    for sx in (-1, 1):
        upper.append(beam("aframe_leg", (sx * 2.7, 1.1, 5.6), (sx * 0.75, 2.3, 13.8), 0.34, "Paint_Orange"))
        upper.append(beam("aframe_back", (sx * 2.7, 4.9, 5.6), (sx * 0.75, 2.3, 13.8), 0.22, "Paint_Orange"))
    upper.append(box("aframe_top", (2.2, 0.75, 0.55), (0, 2.3, 13.85), "Paint_OrangeDark", bevel=0.08))
    upper.append(cyl("sheave", 0.55, 0.45, (0, 2.25, 14.35), "Steel_Grey", axis="X", verts=24))
    for z in (7.2, 9.5, 11.8):
        upper.append(beam("aframe_cross", (-2.1, 1.7, z), (2.1, 1.7, z), 0.18, "Paint_Orange"))
        upper.append(beam("aframe_cross_x", (-2.1, 2.2, z), (2.1, 2.6, z), 0.10, "Steel_Dark"))
    # luffing winch & cables (static portions)
    upper.append(cyl("luff_winch", 0.52, 1.5, (-1.8, 4.6, 6.4), "Steel_Dark", axis="X", verts=20))
    upper.append(box("winch_frame", (2.0, 1.0, 0.25), (-1.8, 4.6, 5.95), "Steel_Dark"))
    # rear platform and counterweight
    upper.append(box("rear_platform", (5.6, 2.2, 0.14), (0, 6.2, 1.0), "Steel_Dark"))
    upper.append(box("counterweight", (5.0, 1.25, 2.6), (0, 6.05, 2.35), "Paint_OrangeDark", bevel=0.08))
    for x in (-1.8, 0, 1.8):
        upper.append(box("counterweight_rib", (0.22, 1.35, 2.4), (x, 6.05, 2.35), "Steel_Dark"))
    upper.extend(add_railing("rear_rail", [(-2.9, 7.15, 1.1), (2.9, 7.15, 1.1)], "Paint_Yellow", height=1.0, post_every=1.5, rail_size=0.05))
    # operator cab, hanging at the front-left corner
    upper.append(box("cab_hanger", (0.2, 0.2, 2.1), (2.35, -2.55, 3.5), "Steel_Dark"))
    upper.append(box("cab_hanger2", (0.2, 0.2, 2.1), (0.85, -2.55, 3.5), "Steel_Dark"))
    upper.append(box("operator_cab", (1.9, 2.2, 2.2), (1.6, -2.65, 2.15), "Paint_Orange", bevel=0.10))
    upper.append(box("cab_window_front", (1.55, 0.08, 1.15), (1.6, -3.78, 2.55), "Glass_Blue"))
    upper.append(box("cab_window_front_frame", (1.72, 0.10, 1.3), (1.6, -3.74, 2.55), "Frame_Dark"))
    upper.append(box("cab_window_side", (0.08, 1.5, 1.1), (2.58, -2.65, 2.55), "Glass_Blue"))
    upper.append(box("cab_window_side_frame", (0.10, 1.68, 1.28), (2.54, -2.65, 2.55), "Frame_Dark"))
    upper.append(box("cab_window_side2", (0.08, 1.5, 1.1), (0.62, -2.65, 2.55), "Glass_Blue"))
    upper.append(box("cab_roof", (2.05, 2.35, 0.16), (1.6, -2.65, 3.32), "Steel_White", bevel=0.05))
    upper.append(box("cab_door", (0.08, 0.92, 1.75), (2.62, -1.9, 1.95), "Paint_OrangeDark"))
    upper.append(box("cab_step", (0.7, 0.3, 0.06), (2.55, -2.5, 0.75), "Steel_Galv"))
    # searchlight, beacon, horn
    upper.append(box("searchlight", (0.45, 0.3, 0.35), (2.9, -3.6, 3.45), "Steel_Light"))
    upper.append(sphere("beacon", 0.14, (0.0, 2.2, 14.55), "Glass_Lit", segments=12, rings=8))
    # slew transfer chute/hopper housing (connecting to boom conveyor)
    upper.append(box("transfer_box", (2.4, 2.2, 1.8), (0, -0.5, 1.3), "Cladding_Orange", bevel=0.05))
    upper.append(cyl("ladder_back", 0.05, 5.4, (-3.35, 3.0, 3.0), "Steel_Galv", axis="Z", verts=8))
    slew_obj = bake(upper, "SlewHouse")
    parent_keep(slew_obj, slew, (0, 0, 0))

    # ================= BOOM =================
    boom = empty("Boom")
    parent_keep(boom, slew, (0, -1.1, 5.8))
    bparts = []
    L = 28.0
    # lattice truss
    bparts.extend(truss("boom", (0, -0.5, 0.4), (0, -L, 0.4), 3.0, 2.0, "Paint_Orange", step=2.8, chord=0.24, braces=True))
    # conveyor housing inside
    bparts.append(box("boom_conveyor", (1.6, L - 0.6, 0.62), (0, -L / 2 - 0.2, 0.40), "Cladding_Dark"))
    bparts.append(box("boom_belt_cover", (1.2, L - 0.6, 0.10), (0, -L / 2 - 0.2, 0.78), "Steel_Dark"))
    # partial lower side cladding
    for sx in (-1, 1):
        bparts.append(box("boom_side_cover", (0.06, L - 3.0, 0.72), (sx * 1.58, -L / 2 - 0.3, 0.05), "Cladding_Orange"))
        # handrail on top outer edge
        bparts.extend(add_railing("boom_rail", [(sx * 1.54, -2.5, 1.45), (sx * 1.54, -L + 2.0, 1.45)], "Paint_Yellow", height=0.95, post_every=2.8, rail_size=0.05))
    # walkway along one side
    bparts.append(box("boom_walkway", (0.65, L - 3.5, 0.07), (2.02, -L / 2 - 0.2, 1.42), "Steel_Galv"))
    bparts.extend(add_railing("walk_rail", [(2.30, -2.0, 1.46), (2.30, -L + 1.2, 1.46)], "Paint_Yellow", height=0.95, post_every=2.6, rail_size=0.05))
    # boom tip head pulley & chute
    bparts.append(cyl("head_pulley", 0.62, 2.5, (0, -L + 0.15, 0.35), "Steel_Grey", axis="X", verts=28))
    bparts.append(box("boom_tip_frame", (3.2, 0.65, 2.2), (0, -L - 0.25, 0.45), "Paint_OrangeDark", bevel=0.05))
    bparts.append(cyl("chute_upper", 0.64, 3.0, (0, -L + 0.15, -1.15), "Paint_Yellow", axis="Z", verts=22))
    bparts.append(cyl("chute_lower", 0.47, 3.2, (0, -L + 0.15, -4.15), "Paint_Orange", axis="Z", verts=22))
    bparts.append(cyl("chute_skirt", 0.82, 0.55, (0, -L + 0.15, -5.95), "Steel_Dark", axis="Z", verts=22, radius2=1.0))
    # pulley motor and gearbox
    bparts.append(box("pulley_gearbox", (0.55, 0.65, 0.65), (1.45, -L + 0.2, 0.4), "Steel_Dark", bevel=0.06))
    bparts.append(cyl("pulley_motor", 0.28, 0.65, (1.85, -L + 0.2, 0.4), "Steel_Grey", axis="Y", verts=18))
    # navigation lights and cameras
    bparts.append(box("boom_beacon", (0.22, 0.22, 0.15), (0, -L - 0.35, 1.62), "Emissive_Red"))
    bparts.append(box("boom_camera", (0.25, 0.45, 0.25), (-1.4, -L + 2.5, -0.8), "Steel_Light"))
    bparts.append(box("boom_fall_arrest", (0.16, 0.3, 0.9), (-1.35, -8.0, 1.1), "Steel_Dark"))
    boom_obj = bake(bparts, "BoomAssembly")
    parent_keep(boom_obj, boom, (0, 0, 0))

    export_glb(MODELS / "shiploader.glb", [root])
    print("[shiploader] nodes:", [c.name for c in root.children])
    return root


def build_stacker():
    reset()
    root = empty("Stacker")

    # ---- base ----
    base = []
    portal_bogies(base, [-4.6, 4.6], [-3.2, 3.2], rail_gauge_y=3.2, bogie_len=2.0)
    for x in (-4.6, 4.6):
        for y in (-3.0, 3.0):
            base.append(box("portal_col", (0.72, 0.72, 8.0), (x, y, 5.05), "Paint_Orange", bevel=0.05))
            base.append(box("col_base", (0.86, 0.86, 1.25), (x, y, 2.0), "Paint_OrangeDark", bevel=0.04))
    for y in (-3.0, 3.0):
        base.append(box("portal_beam_x", (10.6, 0.74, 0.85), (0, y, 8.60), "Paint_Orange", bevel=0.06))
        hazard_strip(base, -5.2, -2.7, y - 0.40, 8.6, sy=0.04, sz=0.35, segment=0.5)
        hazard_strip(base, 2.7, 5.2, y - 0.40, 8.6, sy=0.04, sz=0.35, segment=0.5)
    for x in (-4.6, 4.6):
        base.append(box("portal_beam_y", (0.74, 7.4, 0.85), (x, 0, 8.60), "Paint_Orange", bevel=0.06))
    for y in (-3.0, 3.0):
        base.append(beam("brace", (-4.6, y, 2.3), (4.6, y, 8.1), 0.24, "Steel_Dark"))
        base.append(beam("brace", (4.6, y, 2.3), (-4.6, y, 8.1), 0.24, "Steel_Dark"))
    for x in (-4.6, 4.6):
        base.append(beam("brace_y", (x, -3.0, 2.3), (x, 3.0, 8.1), 0.24, "Steel_Dark"))
        base.append(beam("brace_y", (x, 3.0, 2.3), (x, -3.0, 8.1), 0.24, "Steel_Dark"))
    base.append(box("deck", (11.6, 8.0, 0.24), (0, 0, 9.18), "Steel_Dark"))
    base.append(box("deck_front_edge", (11.6, 0.18, 0.45), (0, -3.98, 9.33), "Paint_Orange", bevel=0.04))
    base.extend(add_railing("deck_rail", [(-5.8, -4.0, 9.3), (-5.8, 4.0, 9.3), (5.8, 4.0, 9.3), (5.8, -4.0, 9.3), (-5.8, -4.0, 9.3)], "Paint_White", height=1.0, post_every=2.2, rail_size=0.055))
    base.extend(add_stairs("stair", (6.0, 3.6, 0.25), (6.0, -3.4, 4.7), 0.9, "Steel_Galv", steps=17, rail=True))
    base.append(box("stair_landing", (1.1, 1.4, 0.10), (6.0, -3.6, 4.7), "Steel_Galv"))
    base.extend(add_stairs("stair2", (6.0, -3.6, 4.75), (6.0, 3.0, 9.3), 0.9, "Steel_Galv", steps=19, rail=True))
    base.append(box("cabinet", (1.6, 1.0, 1.7), (-4.4, 3.2, 10.1), "Paint_White", bevel=0.06))
    base.append(box("cabinet_door", (1.2, 0.05, 1.25), (-4.4, 2.67, 10.1), "Steel_Light"))
    # bucket-wheel ladder and boom rest
    base.append(box("boom_rest", (2.0, 0.5, 0.4), (0, -3.2, 9.55), "Paint_OrangeDark"))
    base_obj = bake(base, "Base")
    parent_keep(base_obj, root, (0, 0, 0))

    # ---- slew ----
    slew = empty("Slew")
    parent_keep(slew, root, (0, 0.4, 9.35))
    upper = []
    upper.append(cyl("slew_bearing", 3.0, 0.5, (0, 0, 0.0), "Steel_Dark", axis="Z", verts=32))
    upper.append(cyl("slew_ring", 3.2, 0.16, (0, 0, 0.26), "Paint_Orange", axis="Z", verts=32))
    upper.append(box("upper_deck", (5.4, 3.4, 0.14), (0, -1.4, 0.40), "Steel_Dark"))
    # machine house
    upper.append(box("machine_house", (5.0, 4.5, 4.3), (0, 2.4, 2.50), "Cladding_White", bevel=0.10))
    upper.append(box("house_band", (5.08, 4.58, 0.9), (0, 2.4, 0.8), "Paint_Orange", bevel=0.06))
    upper.append(box("house_roof", (5.2, 4.7, 0.20), (0, 2.4, 4.75), "Roof_Grey", bevel=0.07))
    for sx in (-1, 1):
        for j in range(3):
            upper.append(box("house_window", (0.05, 0.75, 0.65), (sx * 2.53, 0.95 + j * 1.15, 2.9), "Glass_Blue"))
            upper.append(box("house_window_frame", (0.08, 0.92, 0.82), (sx * 2.50, 0.95 + j * 1.15, 2.9), "Frame_Dark"))
    upper.append(box("house_door", (1.0, 0.08, 2.05), (-1.2, 4.64, 1.65), "Paint_White"))
    upper.append(box("house_door_window", (0.55, 0.09, 0.55), (-1.2, 4.67, 2.25), "Glass_Blue"))
    upper.append(box("ac_unit", (1.5, 1.15, 0.65), (-1.4, 2.2, 5.2), "Steel_Light", bevel=0.06))
    upper.append(cyl("ac_fan", 0.38, 0.08, (-1.4, 2.2, 5.55), "Steel_Dark", axis="Z", verts=18))
    upper.append(cyl("exhaust", 0.18, 1.5, (1.9, 3.0, 5.55), "Steel_Dark", axis="Z", verts=16))
    upper.extend(add_railing("roof_rail", [(-2.55, 0.15, 4.86), (-2.55, 4.65, 4.86), (2.55, 4.65, 4.86), (2.55, 0.15, 4.86), (-2.55, 0.15, 4.86)], "Paint_White", height=0.95, post_every=2.0, rail_size=0.05))
    # A-frame
    for sx in (-1, 1):
        upper.append(beam("aframe_leg", (sx * 2.1, 0.9, 4.8), (sx * 0.65, 1.9, 11.8), 0.30, "Paint_Orange"))
        upper.append(beam("aframe_back", (sx * 2.1, 4.1, 4.8), (sx * 0.65, 1.9, 11.8), 0.20, "Paint_Orange"))
    upper.append(box("aframe_top", (1.8, 0.65, 0.48), (0, 1.9, 11.85), "Paint_OrangeDark", bevel=0.07))
    upper.append(cyl("sheave", 0.45, 0.38, (0, 1.85, 12.30), "Steel_Grey", axis="X", verts=22))
    for z in (6.4, 8.4, 10.3):
        upper.append(beam("aframe_cross", (-1.7, 1.4, z), (1.7, 1.4, z), 0.16, "Paint_Orange"))
    # counterweight
    upper.append(box("rear_platform", (4.8, 2.0, 0.14), (0, 5.5, 0.9), "Steel_Dark"))
    upper.append(box("counterweight", (4.3, 1.15, 2.2), (0, 5.45, 2.1), "Paint_OrangeDark", bevel=0.08))
    for x in (-1.5, 0, 1.5):
        upper.append(box("counterweight_rib", (0.2, 1.25, 2.0), (x, 5.45, 2.1), "Steel_Dark"))
    upper.extend(add_railing("rear_rail", [(-2.5, 6.4, 1.0), (2.5, 6.4, 1.0)], "Paint_Yellow", height=0.95, post_every=1.5, rail_size=0.05))
    # operator cab
    upper.append(box("cab_hanger", (0.18, 0.18, 1.8), (1.9, -2.35, 3.2), "Steel_Dark"))
    upper.append(box("cab_hanger2", (0.18, 0.18, 1.8), (0.7, -2.35, 3.2), "Steel_Dark"))
    upper.append(box("operator_cab", (1.55, 1.85, 1.8), (1.3, -2.45, 2.0), "Paint_Orange", bevel=0.09))
    upper.append(box("cab_frame", (1.42, 0.10, 1.05), (1.3, -3.40, 2.32), "Frame_Dark"))
    upper.append(box("cab_window", (1.25, 0.08, 0.90), (1.3, -3.36, 2.32), "Glass_Blue"))
    upper.append(box("cab_side_window", (0.08, 1.25, 0.88), (2.10, -2.45, 2.32), "Glass_Blue"))
    upper.append(box("cab_side_window2", (0.08, 1.25, 0.88), (0.50, -2.45, 2.32), "Glass_Blue"))
    upper.append(box("cab_roof", (1.7, 2.0, 0.14), (1.3, -2.45, 2.96), "Steel_White", bevel=0.04))
    upper.append(box("cab_step", (0.6, 0.28, 0.06), (2.05, -2.3, 0.78), "Steel_Galv"))
    upper.append(box("transfer_box", (2.0, 1.8, 1.5), (0, -0.4, 1.1), "Cladding_Orange", bevel=0.05))
    upper.append(sphere("beacon", 0.13, (0, 1.85, 12.50), "Glass_Lit", segments=12, rings=8))
    slew_obj = bake(upper, "SlewHouse")
    parent_keep(slew_obj, slew, (0, 0, 0))

    # ---- boom ----
    boom = empty("Boom")
    parent_keep(boom, slew, (0, -1.0, 3.8))
    bparts = []
    L = 31.0
    bparts.extend(truss("boom", (0, -0.5, 0.35), (0, -L, 0.35), 2.7, 1.85, "Paint_Orange", step=2.8, chord=0.23, braces=True))
    bparts.append(box("boom_conveyor", (1.45, L - 0.6, 0.55), (0, -L / 2 - 0.2, 0.35), "Cladding_Dark"))
    bparts.append(box("boom_belt_cover", (1.1, L - 0.6, 0.09), (0, -L / 2 - 0.2, 0.70), "Steel_Dark"))
    for sx in (-1, 1):
        bparts.append(box("boom_side_cover", (0.06, L - 3.2, 0.62), (sx * 1.44, -L / 2 - 0.3, 0.0), "Cladding_Orange"))
        bparts.extend(add_railing("boom_rail", [(sx * 1.4, -2.6, 1.35), (sx * 1.4, -L + 2.5, 1.35)], "Paint_Yellow", height=0.90, post_every=2.8, rail_size=0.045))
    bparts.append(box("boom_walkway", (0.6, L - 4.0, 0.06), (1.86, -L / 2 - 0.2, 1.28), "Steel_Galv"))
    bparts.extend(add_railing("walk_rail", [(2.12, -2.2, 1.32), (2.12, -L + 1.6, 1.32)], "Paint_Yellow", height=0.9, post_every=2.6, rail_size=0.05))
    # end of boom frame
    bparts.append(box("boom_tip_frame", (2.7, 1.2, 2.4), (0, -L + 0.2, 0.55), "Paint_OrangeDark", bevel=0.06))
    bparts.append(cyl("tripper", 0.45, 2.0, (0, -L + 1.2, 0.25), "Steel_Grey", axis="X", verts=22))
    bparts.append(box("boom_beacon", (0.22, 0.22, 0.15), (0, -L + 0.2, 1.95), "Emissive_Red"))
    boom_obj = bake(bparts, "BoomAssembly")
    parent_keep(boom_obj, boom, (0, 0, 0))

    # ---- bucket wheel ----
    wheel = empty("BucketWheel")
    parent_keep(wheel, boom, (0, -L + 1.3, 0.2))
    wparts = []
    R = 3.05
    wparts.append(cyl("wheel_disc", R, 0.55, (0, 0, 0), "Paint_OrangeDark", axis="X", verts=36))
    wparts.append(cyl("wheel_rim", R * 0.92, 0.72, (0, 0, 0), "Paint_Orange", axis="X", verts=36))
    wparts.append(cyl("wheel_hub", 0.85, 1.30, (0, 0, 0), "Steel_Dark", axis="X", verts=24))
    wparts.append(cyl("wheel_axle", 0.32, 2.3, (0, 0, 0), "Steel_Grey", axis="X", verts=20))
    for i in range(8):
        a = i * math.tau / 8
        yy, zz = math.cos(a) * (R - 0.1), math.sin(a) * (R - 0.1)
        # bucket body
        wparts.append(box("bucket", (1.10, 0.95, 0.95), (0, yy, zz), "Steel_Dark", rot=(a, 0, 0), bevel=0.08))
        # bucket lip
        wparts.append(box("bucket_lip", (1.0, 0.24, 0.5), (0, yy * 1.05, zz * 1.05), "Paint_Yellow", rot=(a, 0, 0)))
        # spokes
        wparts.append(beam("spoke", (0.0, 0, 0), (0, yy * 0.85, zz * 0.85), 0.24, "Paint_Orange"))
    wobj = bake(wparts, "BucketWheelAssembly")
    parent_keep(wobj, wheel, (0, 0, 0))

    export_glb(MODELS / "stacker.glb", [root])
    print("[stacker] nodes:", [c.name for c in root.children])
    return root


def build_gantry():
    reset()
    root = empty("Gantry")
    parts = []
    SPAN = 20.5  # half span, legs at y = +/- SPAN
    H = 23.0
    # bogies
    for x in (-6.2, 6.2):
        for sy in (-1, 1):
            y = sy * SPAN
            parts.append(box("bogie_frame", (3.0, 0.8, 0.82), (x, y, 0.9), "Steel_Dark", bevel=0.07))
            for dx in (-1.0, 1.0):
                parts.append(cyl("rail_wheel", 0.55, 0.40, (x + dx, y, 0.55), "Steel_Dark", axis="Y", verts=24, bevel=0.06))
                parts.append(cyl("rail_wheel_face", 0.30, 0.42, (x + dx, y, 0.55), "Steel_Grey", axis="Y", verts=18))
            parts.append(box("bogie_cap", (2.6, 0.75, 0.25), (x, y, 1.42), "Paint_BlueDark", bevel=0.04))
    # legs
    for x in (-6.2, 6.2):
        for sy in (-1, 1):
            y = sy * SPAN
            parts.append(box("leg", (1.0, 1.0, H - 1.4), (x, y, 1.4 + (H - 1.4) / 2 - 0.4), "Paint_BlueLight", bevel=0.07))
            parts.append(box("leg_shoe", (1.25, 1.25, 1.1), (x, y, 1.9), "Paint_Blue", bevel=0.06))
            parts.append(box("leg_cap", (1.20, 1.20, 0.35), (x, y, H - 0.35), "Steel_White", bevel=0.05))
            # hazard bands near bottom
            for k in range(3):
                parts.append(box("leg_hazard", (1.05, 1.05, 0.28), (x, y, 2.8 + k * 0.55), "Hazard_Black" if k % 2 == 0 else "Hazard_Yellow"))
    # end bracing (in x= +/-6.2 planes, between legs along y)
    for x in (-6.2, 6.2):
        for z1, z2 in ((3.6, 11.0), (11.0, 18.2)):
            parts.append(beam("end_brace", (x, -SPAN, z1), (x, SPAN, z2), 0.34, "Paint_BlueLight"))
            parts.append(beam("end_brace", (x, SPAN, z1), (x, -SPAN, z2), 0.34, "Paint_BlueLight"))
    # side bracing at rail planes (y = +/-SPAN) between legs x
    for sy in (-1, 1):
        y = sy * SPAN
        for z1, z2 in ((3.6, 11.0), (11.0, 18.2)):
            parts.append(beam("side_brace", (-6.2, y, z1), (6.2, y, z2), 0.30, "Paint_Blue"))
            parts.append(beam("side_brace", (6.2, y, z1), (-6.2, y, z2), 0.30, "Paint_Blue"))
        parts.append(box("sill_tie", (13.0, 0.5, 0.5), (0, y, 3.0), "Paint_BlueDark"))
    # top girders along y
    for x in (-6.2, 6.2):
        parts.append(box("top_girder", (1.15, 2 * SPAN + 2.0, 1.6), (x, 0, H), "Paint_BlueLight", bevel=0.08))
        parts.append(box("girder_rail", (0.22, 2 * SPAN + 2.0, 0.16), (x, 0, H + 0.88), "Steel_Galv"))
        # orange warning band
        parts.append(box("girder_band", (1.18, 2 * SPAN + 2.0, 0.18), (x, 0, H - 0.72), "Paint_Orange"))
    # cross beams at ends
    for y in (-SPAN - 0.5, SPAN + 0.5):
        parts.append(box("end_beam", (13.4, 0.75, 1.25), (0, y, H), "Paint_Blue", bevel=0.06))
    # maintenance walkway along one girder, outside x=+6.2
    parts.append(box("walkway", (1.0, 2 * SPAN, 0.08), (7.35, 0, H - 1.15), "Steel_Galv"))
    parts.extend(add_railing("walk_rail", [(7.75, -SPAN, H - 1.1), (7.75, SPAN, H - 1.1)], "Paint_Yellow", height=1.0, post_every=2.6, rail_size=0.05))
    parts.extend(add_railing("walk_rail2", [(6.95, -SPAN, H - 1.1), (6.95, SPAN, H - 1.1)], "Paint_White", height=1.0, post_every=2.6, rail_size=0.045))
    # access stair tower at +x end, two flights
    parts.extend(add_stairs("stair", (8.0, SPAN + 0.5, 0.25), (8.0, 8.0, 11.6), 1.0, "Steel_Galv", steps=34, rail=True))
    parts.append(box("stair_landing", (1.3, 1.8, 0.10), (8.0, 7.4, 11.6), "Steel_Galv"))
    parts.extend(add_stairs("stair2", (8.0, 7.4, 11.65), (8.0, -3.0, 21.4), 1.0, "Steel_Galv", steps=30, rail=True))
    parts.append(box("stair_landing2", (1.3, 1.8, 0.10), (8.0, -3.4, 21.4), "Steel_Galv"))
    parts.extend(add_stairs("stair3", (8.0, -3.4, 21.45), (8.0, -12.0, 25.8), 1.0, "Steel_Galv", steps=20, rail=True))
    parts.append(box("stair_roof_landing", (1.3, 1.8, 0.10), (8.0, -12.6, 25.8), "Steel_Galv"))
    # light mast / cameras
    parts.append(cyl("light_mast", 0.12, 4.5, (6.8, -SPAN + 1.0, H + 3.0), "Steel_Galv", axis="Z", verts=10))
    parts.append(box("light_bar", (0.5, 2.6, 0.28), (6.8, -SPAN + 1.0, H + 5.2), "Steel_Dark"))
    for j in range(4):
        parts.append(box("flood", (0.4, 0.42, 0.16), (6.55, -SPAN + 0.2 + j * 0.55, H + 5.0), "Emissive_White"))
    # hanging operator cab
    parts.append(box("cab_hanger", (0.16, 0.16, 2.4), (4.4, -6.2, 20.7), "Steel_Dark"))
    parts.append(box("cab_hanger2", (0.16, 0.16, 2.4), (5.6, -6.2, 20.7), "Steel_Dark"))
    parts.append(box("operator_cab", (2.4, 2.6, 2.4), (5.0, -6.2, 18.0), "Paint_Orange", bevel=0.12))
    parts.append(box("cab_front_frame", (2.1, 0.10, 1.5), (5.0, -7.52, 18.45), "Frame_Dark"))
    parts.append(box("cab_front_glass", (1.85, 0.08, 1.25), (5.0, -7.48, 18.45), "Glass_Blue"))
    parts.append(box("cab_side_glass", (0.08, 1.9, 1.25), (6.22, -6.2, 18.45), "Glass_Blue"))
    parts.append(box("cab_side_glass2", (0.08, 1.9, 1.25), (3.78, -6.2, 18.45), "Glass_Blue"))
    parts.append(box("cab_roof", (2.6, 2.8, 0.16), (5.0, -6.2, 19.28), "Steel_White", bevel=0.05))
    parts.append(box("cab_ladder", (0.08, 0.08, 2.8), (3.62, -6.9, 17.0), "Steel_Galv"))
    # laser / positioning sensors
    for sx in (-6.2, 6.2):
        for sy in (-SPAN, SPAN):
            parts.append(box("sensor_box", (0.28, 0.4, 0.25), (sx + (0.6 if sx > 0 else -0.6), sy + (0.2 if sy > 0 else -0.2), 4.8), "Steel_Light"))
    # signage on top beam
    parts.append(box("sign_plate", (0.08, 6.5, 1.0), (6.62, -13.0, H + 0.2), "Sign_Blue"))
    parts.append(add_text("gantry_label", "RMG-02  45t", (6.68, -13.0, H + 0.2), rot=(math.pi / 2, 0, math.pi / 2), size=0.62, mat_name="Sign_White", extrude=0.02))
    parts_obj = bake(parts, "Structure")
    parent_keep(parts_obj, root, (0, 0, 0))

    # ---- trolley ----
    trolley = empty("Trolley")
    parent_keep(trolley, root, (0, 0, H + 1.1))
    tparts = []
    tparts.append(box("trolley_frame", (13.8, 3.2, 0.45), (0, 0, 0.1), "Paint_OrangeDark", bevel=0.06))
    for sx in (-6.0, 6.0):
        for sy in (-1.25, 1.25):
            tparts.append(cyl("trolley_wheel", 0.38, 0.24, (sx, sy, 0.38), "Steel_Dark", axis="Y", verts=18))
    tparts.append(box("trolley_house", (5.6, 3.0, 1.6), (0.0, 0, 1.1), "Paint_White", bevel=0.08))
    tparts.append(box("trolley_roof", (5.9, 3.15, 0.14), (0, 0, 1.98), "Roof_Grey", bevel=0.05))
    tparts.append(box("trolley_band", (5.68, 3.08, 0.22), (0, 0, 0.62), "Paint_Orange"))
    tparts.append(cyl("hoist_drum", 0.55, 2.5, (-2.0, 0, 0.65), "Steel_Dark", axis="X", verts=22))
    tparts.append(cyl("hoist_drum2", 0.45, 2.2, (2.1, 0, 0.65), "Steel_Dark", axis="X", verts=22))
    tparts.append(box("motor_box", (1.0, 0.8, 0.7), (3.6, 0, 0.62), "Paint_Blue"))
    tparts.append(box("trolley_walkway", (1.0, 3.4, 0.06), (6.4, 0, -0.15), "Steel_Galv"))
    tparts.extend(add_railing("trolley_rail", [(6.85, -1.7, -0.1), (6.85, 1.7, -0.1)], "Paint_Yellow", height=0.95, post_every=1.6, rail_size=0.045))
    tparts.append(sphere("trolley_beacon", 0.12, (0, 1.4, 2.1), "Glass_Lit", segments=10, rings=6))
    tparts.append(box("laser_scanner", (0.3, 0.3, 0.25), (-6.9, 0, -0.3), "Steel_Light"))
    trolley_obj = bake(tparts, "TrolleyBody")
    parent_keep(trolley_obj, trolley, (0, 0, 0))

    # ---- spreader with a container ----
    spreader = empty("Spreader")
    parent_keep(spreader, trolley, (0, 0, -6.5))
    sp = []
    sp.append(box("spreader_frame", (13.0, 2.7, 0.42), (0, 0, -0.35), "Paint_Orange", bevel=0.06))
    sp.append(box("spreader_beam", (12.2, 0.45, 0.6), (0, 0, -0.15), "Steel_Dark"))
    for sx in (-6.0, 6.0):
        for sy in (-1.1, 1.1):
            sp.append(box("twist_lock", (0.32, 0.32, 0.42), (sx, sy, -0.72), "Steel_Galv", bevel=0.04))
    # headblock cables (short visible)
    for sx in (-4.8, 0.0, 4.8):
        for sy in (-0.75, 0.75):
            sp.append(box("hoist_cable", (0.045, 0.045, 5.0), (sx, sy, 2.2), "Steel_Black"))
    # hanging container
    sp.append(box("container", (12.19, 2.44, 2.59), (0, 0, -2.25), "Container_Orange", bevel=0.04))
    sp.append(box("container_top_rail", (12.2, 0.12, 0.15), (0, 1.18, -0.96), "Steel_Dark"))
    sp.append(box("container_top_rail", (12.2, 0.12, 0.15), (0, -1.18, -0.96), "Steel_Dark"))
    for sx in (-6.0, 6.0):
        for sy in (-1.15, 1.15):
            sp.append(box("corner_casting", (0.35, 0.34, 0.35), (sx, sy, -1.0), "Steel_Dark"))
            sp.append(box("corner_casting", (0.35, 0.34, 0.35), (sx, sy, -3.5), "Steel_Dark"))
    # doors/ribs indication
    for sx in (-4.0, -1.35, 1.35, 4.0):
        sp.append(box("container_rib", (0.14, 2.48, 2.45), (sx, 0, -2.25), "Container_OrangeDark" if False else "Paint_OrangeDark"))
    sp.append(box("container_door_seam", (0.06, 0.08, 2.5), (5.8, 0, -2.25), "Steel_Dark"))
    spreader_obj = bake(sp, "SpreaderAssembly")
    parent_keep(spreader_obj, spreader, (0, 0, 0))

    export_glb(MODELS / "gantry.glb", [root])
    print("[gantry] nodes:", [c.name for c in root.children])
    return root


if __name__ == "__main__":
    build_shiploader()
    build_stacker()
    build_gantry()
    print("equipment done")
