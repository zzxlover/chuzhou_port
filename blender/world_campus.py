"""Campus buildings, landscape, parking and campus street furniture."""
from __future__ import annotations

import math
import random

from assetlib import add_text, beam, box, cyl, merge_by_material, sphere
from world_base import (
    GROUND_TOP,
    GRASS_TOP,
    MARK_TOP,
    PAVING_TOP,
    ROAD_TOP,
    add_car,
    add_fence_line,
    add_pond,
    add_shrub_row,
    add_streetlight,
    add_tree,
    make_building,
    sbox,
    slab,
)


def building_specs():
    """All static buildings in the campus / forecourt / station."""
    specs = [
        dict(
            name="bld_hq", label="XZPORT HQ", u0=627.0, v0=855.0, w=102.0, d=33.0,
            floors=5, floor_h=4.2, plinth=1.0, style="curtain", wall="Wall_ConcreteTex",
            trim="Trim_Alu", accent="Frame_Dark", solar=True, antenna=6.0, fins=True,
            fin_mat="Wall_White", sign_size=1.0, canopy_w=10.5, canopy_d=3.2,
            door_width=4.2, roof_mat="Roof_Grey", seed=101,
        ),
        dict(
            name="bld_office_b", label="PORT OPERATIONS", u0=742.5, v0=855.0, w=67.5, d=33.0,
            floors=4, floor_h=4.0, plinth=0.9, style="office", wall="Wall_ConcreteTex",
            trim="Trim_Alu", accent="Frame_Dark", solar=True, antenna=4.0,
            sign_size=0.72, canopy_w=8.2, roof_mat="Roof_Grey", seed=102,
        ),
        dict(
            name="bld_wh1", label="LOGISTICS HALL 01", u0=832.5, v0=852.0, w=60.0, d=39.0,
            style="warehouse", eave=10.0, roof_mat="Roof_Blue", wall="Cladding_Light",
            trim="Trim_Alu", accent="Frame_Dark", doors=3, door_mat="Cladding_Grey",
            sign_size=0.95, seed=103,
        ),
        dict(
            name="bld_wh2", label="LOGISTICS HALL 02", u0=900.0, v0=852.0, w=67.5, d=39.0,
            style="warehouse", eave=10.0, roof_mat="Roof_Blue", wall="Cladding_Light",
            trim="Trim_Alu", accent="Frame_Dark", doors=3, door_mat="Cladding_Grey",
            sign_size=0.95, seed=104,
        ),
        dict(
            name="bld_apartment", label="STAFF APARTMENT", u0=615.0, v0=948.0, w=82.5, d=39.0,
            floors=6, floor_h=3.3, plinth=0.9, style="apartment", wall="Wall_WarmTex",
            trim="Trim_Alu", accent="Frame_Dark", accent2="Wall_Cream", balconies=True,
            ac=False, antenna=3.0, sign_size=0.75, canopy_w=7.0, roof_mat="Roof_Grey",
            seed=105,
        ),
        dict(
            name="bld_canteen", label="HARBOUR CANTEEN", u0=712.5, v0=951.0, w=48.0, d=36.0,
            floors=2, floor_h=4.2, plinth=0.8, style="canteen", wall="Wall_WarmTex",
            trim="Trim_Alu", accent="Frame_Dark", antenna=0.0, sign_size=0.68,
            canopy_w=9.0, roof_mat="Roof_Grey", seed=106,
        ),
        dict(
            name="bld_control", label="XZPORT CONTROL", u0=978.0, v0=851.0, w=49.0, d=48.0,
            floors=6, floor_h=4.0, plinth=1.0, style="curtain", wall="Wall_ConcreteTex",
            trim="Trim_Alu", accent="Frame_Dark", penthouse=True, antenna=10.0,
            fins=True, fin_mat="Wall_White", sign_size=0.68, canopy_w=9.0,
            canopy_d=3.0, roof_mat="Roof_Grey", seed=107,
        ),
        dict(
            name="bld_trade", label="XZPORT TRADE CENTER", u0=938.0, v0=945.0, w=86.0, d=57.0,
            floors=3, floor_h=4.5, plinth=1.0, style="curtain", wall="Wall_ConcreteTex",
            trim="Trim_Dark", accent="Frame_Dark", antenna=5.0, sign_size=0.80,
            canopy_w=11.0, roof_mat="Roof_Grey", seed=108,
        ),
        dict(
            name="bld_office_c", label="HARBOUR OFFICE C", u0=615.0, v0=1023.0, w=72.0, d=54.0,
            floors=4, floor_h=4.0, plinth=0.9, style="office", wall="Wall_ConcreteTex",
            trim="Trim_Alu", accent="Frame_Dark", antenna=3.0, sign_size=0.72,
            canopy_w=8.2, roof_mat="Roof_Grey", seed=109,
        ),
        dict(
            name="bld_complex", label="INTEGRATED SERVICES", u0=702.0, v0=1023.0, w=63.0, d=54.0,
            floors=3, floor_h=4.2, plinth=0.9, style="office", wall="Wall_WarmTex",
            trim="Trim_Alu", accent="Frame_Dark", antenna=2.5, sign_size=0.65,
            canopy_w=8.2, roof_mat="Roof_Grey", seed=110,
        ),
        dict(
            name="bld_office_d", label="PORT AUTHORITY D", u0=957.0, v0=1023.0, w=63.0, d=48.0,
            floors=4, floor_h=4.0, plinth=0.9, style="office", wall="Wall_ConcreteTex",
            trim="Trim_Alu", accent="Frame_Dark", antenna=3.0, sign_size=0.7,
            canopy_w=8.2, roof_mat="Roof_Grey", seed=111,
        ),
        dict(
            name="bld_substation", label="110kV SUBSTATION", u0=954.0, v0=1108.0, w=33.0, d=22.0,
            floors=1, floor_h=5.0, plinth=0.8, style="special", wall="Wall_ConcreteTex",
            trim="Trim_Alu", accent="Frame_Dark", antenna=0.0, sign_size=0.45,
            canopy_w=7.0, roof_mat="Roof_Grey", seed=112,
        ),
        dict(
            name="bld_visitor", label="VISITOR CENTER", u0=796.0, v0=1108.0, w=20.0, d=22.0,
            floors=1, floor_h=4.2, plinth=0.8, style="curtain", wall="Wall_ConcreteTex",
            trim="Trim_Alu", accent="Frame_Dark", antenna=2.0, sign_size=0.42,
            canopy_w=6.0, canopy_d=2.2, roof_mat="Roof_Grey", seed=113,
        ),
        dict(
            name="bld_station", label="SUNDIHE STATION", u0=15.0, v0=818.0, w=60.0, d=14.0,
            floors=2, floor_h=4.0, plinth=0.8, style="office", wall="Wall_WarmTex",
            trim="Trim_Alu", accent="Frame_Dark", antenna=2.2, sign_size=0.6,
            canopy_w=8.5, canopy_d=2.4, roof_mat="Roof_BlueLight", seed=114,
        ),
    ]
    return specs


def build_buildings():
    import time
    all_parts = []
    for spec in building_specs():
        t0 = time.time()
        print(f"[campus] building {spec['name']} ...", flush=True)
        parts = []
        make_building(parts, spec)
        merged = merge_by_material(parts, "B_" + spec["name"])
        all_parts.extend(merged)
        print(f"[campus] building {spec['name']} done in {time.time()-t0:.1f}s ({len(parts)} parts -> {len(merged)} meshes)", flush=True)
    # ---- substation outdoor transformers ----
    p = []
    rng = random.Random(321)
    for i, (u, v) in enumerate(((962.0, 1100.5), (978.0, 1100.5))):
        p.append(slab("xfmr_pad", u - 5, u + 5, v - 4.2, v + 4.2, 0.22, 0.22, "Ground_Concrete", uv_tile=4.0))
        p.append(sbox("xfmr_tank", u, v, 1.55, 3.8, 2.8, 2.6, "Steel_Grey", bevel=0.15))
        p.append(sbox("xfmr_radiator", u - 2.15, v, 1.50, 0.35, 2.3, 2.1, "Steel_Dark"))
        p.append(sbox("xfmr_radiator", u + 2.15, v, 1.50, 0.35, 2.3, 2.1, "Steel_Dark"))
        p.append(sbox("xfmr_top", u, v, 2.92, 2.8, 2.0, 0.20, "Steel_Dark"))
        for du in (-1.0, 0.0, 1.0):
            p.append(cyl("xfmr_bushing", 0.17, 1.35, (u + du, -v, 3.55), "Paint_White", axis="Z", verts=14))
            for k in range(4):
                p.append(cyl("xfmr_bushing_skirt", 0.24, 0.10, (u + du, -v, 3.05 + k * 0.30), "Paint_White", axis="Z", verts=14))
        # fin rows
        for k in range(8):
            p.append(sbox("xfmr_fin", u - 1.55 + k * 0.44, v, 1.40, 0.06, 2.96, 1.9, "Steel_Grey"))
        # protective fence
        for (ua, va, ub, vb) in ((u - 5.1, v - 4.4, u + 5.1, v - 4.4), (u + 5.1, v - 4.4, u + 5.1, v + 4.4), (u + 5.1, v + 4.4, u - 5.1, v + 4.4), (u - 5.1, v + 4.4, u - 5.1, v - 4.4)):
            add_fence_line(p, [(ua, va), (ub, vb)], height=2.3, post_every=1.8, mat_post="Steel_Galv", mat_panel="Steel_Dark")
    # ---- fire water tank near substation ----
    p.append(cyl("fire_water_tank", 2.4, 1.0, (1015.0, -1116.0, 0.5), "Wall_Concrete", axis="Z", verts=28))
    p.append(cyl("fire_water_tank_wall", 2.4, 3.6, (1015.0, -1116.0, 2.3), "Paint_White", axis="Z", verts=28))
    for k in range(3):
        p.append(cyl("fire_tank_band", 2.45, 0.18, (1015.0, -1116.0, 1.0 + k * 1.25), "Paint_Blue"))
    p.append(cyl("fire_tank_roof", 2.5, 0.3, (1015.0, -1116.0, 4.25), "Paint_White", axis="Z", verts=28, radius2=1.2))
    p.append(cyl("fire_tank_ladder", 0.07, 4.0, (1017.35, -1116.0, 2.2), "Steel_Galv", axis="Z", verts=8))
    all_parts.extend(merge_by_material(p, "B_substation_extras"))
    return all_parts


def build_campus_grounds():
    p = []
    # ------------------------------------------------------------------ lawns
    p.append(slab("lawn_a", 612.0, 816.0, 892.5, 926.5, GRASS_TOP, 0.06, "Ground_Grass", uv_tile=13.0))
    p.append(slab("lawn_b", 610.0, 770.0, 992.0, 1007.5, GRASS_TOP, 0.06, "Ground_Grass", uv_tile=13.0))
    p.append(slab("lawn_pond", 833.0, 931.0, 942.5, 1005.5, GRASS_TOP, 0.06, "Ground_Grass", uv_tile=13.0))
    # flag plaza
    p.append(slab("flag_plaza", 704.0, 750.0, 899.5, 922.5, PAVING_TOP, 0.08, "Ground_Paving", uv_tile=6.0))
    p.append(sbox("flag_plaza_edge", 727.0, 899.6, 0.032, 46.4, 0.22, 0.10, "Wall_Concrete"))
    p.append(sbox("flag_plaza_edge2", 727.0, 922.4, 0.032, 46.4, 0.22, 0.10, "Wall_Concrete"))
    # flags (China / port blue / safety orange)
    for i, (u, cloth) in enumerate(((714.0, "Paint_Red"), (727.0, "Paint_Blue"), (740.0, "Paint_Orange"))):
        p.append(slab("flag_base", u - 0.55, u + 0.55, 911.45, 912.55, 0.52, 0.28, "Wall_Concrete", uv_tile=2.0))
        p.append(cyl("flag_pole", 0.075, 10.2, (u, -912.0, 5.6), "Paint_White", axis="Z", verts=12, radius2=0.045))
        p.append(cyl("flag_pole_top", 0.11, 0.20, (u, -912.0, 10.78), "Paint_Orange", axis="Z", verts=12))
        p.append(sbox("flag_cloth", u + 1.35, 912.0, 9.85, 2.65, 0.10, 1.55, cloth, bevel=0.02))
        if i == 0:
            p.append(sbox("flag_star", u + 0.62, 911.93, 10.24, 0.28, 0.02, 0.28, "Paint_Yellow", rotz=0))
            for k, (du, dv) in enumerate(((0.92, 10.44), (1.02, 10.23), (0.92, 10.02), (0.72, 9.86))):
                p.append(sbox("flag_star_small", u + du, 911.93, dv, 0.12, 0.02, 0.12, "Paint_Yellow"))
    # ------------------------------------------------------------------ pond
    add_pond(p, 882.0, 971.0, 23.0, 12.5)
    # ------------------------------------------------------------------ parking lots
    lots = [
        ("parking_a", 838.0, 925.0, 1024.0, 1075.0, [1029.6, 1045.4, 1066.4]),
        ("parking_b", 667.5, 787.5, 1102.5, 1132.0, [1108.6, 1124.4]),
        ("parking_c", 95.0, 240.0, 850.0, 867.0, [858.5]),
    ]
    rng = random.Random(9876)
    car_colors = ["Paint_White", "Steel_Grey", "Paint_Blue", "Paint_Red", "Steel_Light", "Paint_Cream", "Paint_Green", "Steel_Dark", "Paint_BlueDark", "Paint_Tan"]
    for name, x0, x1, v0, v1, rows in lots:
        p.append(slab(name + "_asphalt", x0, x1, v0, v1, 0.03, 0.06, "Ground_Asphalt", uv_tile=7.0))
        n = int((x1 - x0 - 2.0) / 2.9)
        u_start = x0 + (x1 - x0 - n * 2.9) / 2
        for ri, rv in enumerate(rows):
            # stall divider lines
            for k in range(n + 1):
                uu = u_start + k * 2.9
                p.append(sbox("park_stall_line", uu, rv, 0.039, 0.10, 5.7, 0.012, "Ground_Line_White"))
            p.append(sbox("park_row_line", (x0 + x1) / 2, rv - 2.85, 0.039, x1 - x0 - 1.2, 0.10, 0.012, "Ground_Line_White"))
            p.append(sbox("park_row_line", (x0 + x1) / 2, rv + 2.85, 0.039, x1 - x0 - 1.2, 0.10, 0.012, "Ground_Line_White"))
            for k in range(n):
                if rng.random() > 0.32:
                    continue
                uu = u_start + (k + 0.5) * 2.9
                add_car(p, uu, rv, 90.0, car_colors[rng.randrange(len(car_colors))], z=0.03)
        # wheel stops for every stall
        for ri, rv in enumerate(rows):
            for k in range(n):
                uu = u_start + (k + 0.5) * 2.9
                p.append(sbox("park_wheel_stop", uu, rv - 2.15, 0.12, 1.55, 0.20, 0.14, "Hazard_Yellow"))
    # ------------------------------------------------------------------ fences
    fargs = dict(height=2.2, post_every=4.2, mat_post="Steel_Galv")
    add_fence_line(p, [(1.5, 40.0), (1.5, 869.2)], **fargs)
    add_fence_line(p, [(1.5, 869.2), (598.0, 869.2)], **fargs)
    add_fence_line(p, [(602.0, 1146.8), (630.0, 1146.8)], **fargs)
    add_fence_line(p, [(678.0, 1146.8), (1048.0, 1146.8)], **fargs)
    add_fence_line(p, [(1049.2, 40.0), (1049.2, 1146.8)], **fargs)
    # fence gates at forecourt/service corners are left open; add crash bollards
    for (u, v) in ((628.0, 1145.5), (680.0, 1145.5), (628.0, 1148.0), (680.0, 1148.0)):
        p.append(cyl("gate_bollard", 0.16, 1.0, (u, -v, 0.5), "Hazard_Yellow", axis="Z", verts=12))
        p.append(cyl("gate_bollard_band", 0.165, 0.25, (u, -v, 0.7), "Hazard_Black", axis="Z", verts=12))
    # ------------------------------------------------------------------ trees
    trng = random.Random(555)
    campus_trees = [
        (620.0, 912.0, 1.05), (642.0, 914.0, 0.95), (665.0, 906.0, 0.85), (696.0, 921.5, 0.8),
        (767.0, 908.0, 0.85), (796.0, 919.0, 0.9), (811.0, 902.0, 0.8), (758.0, 921.0, 0.8),
        (626.0, 1000.0, 1.0), (648.0, 1002.0, 0.9), (700.0, 1000.0, 0.95), (750.0, 1001.0, 0.9),
        (765.0, 995.0, 0.8),
        (841.0, 949.0, 0.95), (922.0, 949.0, 0.9), (841.0, 999.0, 0.9), (922.0, 999.0, 0.9),
        (848.0, 974.0, 0.8), (916.0, 974.0, 0.8),
        (831.0, 899.0, 0.8),
    ]
    for (u, v, s) in campus_trees:
        add_tree(p, u, v, s, trng, z=GROUND_TOP)
    # east boundary tree strip
    for vv in (866, 894, 922, 950, 978, 1006, 1034, 1062, 1090, 1118):
        add_tree(p, 1046.3, vv, 0.82, trng, z=GROUND_TOP)
    # trees outside the west and south boundary (fields)
    for vv in (858, 886, 914, 942, 970, 998, 1026, 1054, 1082, 1110):
        add_tree(p, 591.0, vv, 0.95, trng, z=-0.35)
    for uu in (760, 794, 828, 862, 896, 930, 964, 998):
        add_tree(p, uu, 1158.0, 0.95, trng, z=-0.35)
    # forecourt trees
    for uu in (275, 315, 355, 395, 435, 475, 515, 555, 588):
        add_tree(p, uu, 852.0, 0.9, trng, z=GROUND_TOP)
    for uu in (295, 335, 375, 415, 455, 495, 535, 575):
        add_tree(p, uu, 861.8, 0.85, trng, z=GROUND_TOP)
    add_tree(p, 84.0, 851.0, 0.8, trng, z=GROUND_TOP)
    # small shrubs around entrances / parking edges
    add_shrub_row(p, 845.0, 920.0, 1021.8, 8, trng, z=0.02, scale=0.45)
    add_shrub_row(p, 610.0, 770.0, 1008.9, 12, trng, z=0.02, scale=0.4)
    # ------------------------------------------------------------------ street lights
    lights = []
    for uu in (105, 180, 255, 330, 405, 480, 555, 620, 690, 760, 840, 910, 980, 1020):
        lights.append((uu, 835.4, +1, "v"))
    for uu in (632, 700, 762, 795, 862, 912, 972, 1012):
        lights.append((uu, 929.0, +1, "v"))
    for uu in (622, 690, 752, 876, 932, 992, 1014):
        lights.append((uu, 1009.0, +1, "v"))
    for uu in (622, 690, 760, 792, 878, 930, 1012):
        lights.append((uu, 1083.5, +1, "v"))
    for vv in (868, 902, 968, 1035, 1110):
        lights.append((818.7, vv, +1, "u"))
    for uu in (80, 180, 280, 380, 480, 580, 680, 780, 880, 980):
        lights.append((uu, 167.0, +1, "v"))
    for (u, v, side, axis) in lights:
        add_streetlight(p, u, v, side, z0=0.02, height=8.8, arm=2.2, axis=axis)
    # landscape bollard lights along flag plaza and pond edge
    for u in range(708, 748, 8):
        for v in (901.0, 921.0):
            p.append(cyl("garden_bollard", 0.10, 0.65, (u, -v, 0.35), "Steel_Dark", axis="Z", verts=10))
            p.append(cyl("garden_bollard_light", 0.09, 0.12, (u, -v, 0.72), "Emissive_Warm", axis="Z", verts=10))
    # benches on the pond lawn
    for (u, v, ang) in ((871.0, 953.0, 0), (893.0, 989.0, 180)):
        p.append(sbox("garden_bench_seat", u, v, 0.37, 2.1, 0.5, 0.10, "Wood", bevel=0.025, rotz=ang))
        p.append(sbox("garden_bench_back", u, v + (0.22 if ang == 0 else -0.22), 0.66, 2.1, 0.08, 0.42, "Wood", bevel=0.02))
        for s in (-1, 1):
            p.append(sbox("garden_bench_leg", u + s * 0.85, v, 0.18, 0.08, 0.42, 0.34, "Steel_Dark"))
    # plaza planters
    for (u, v) in ((707.0, 902.0), (747.0, 902.0), (707.0, 920.0), (747.0, 920.0)):
        p.append(sbox("plaza_planter", u, v, 0.27, 1.5, 1.5, 0.5, "Wall_Concrete", bevel=0.05, uv_tile=3.0))
        p.append(sphere("plaza_shrub", 0.62, (u, -v, 0.72), "Tree_Leaf", segments=10, rings=6, scale=(1.15, 1.15, 0.85)))
    return p


def build_campus_all():
    return build_campus_grounds() + build_buildings()
