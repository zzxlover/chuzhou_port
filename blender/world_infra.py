"""Static infrastructure of the port: ground, roads, railway, coal yard, conveyors,
containers, quay furniture, gate/weighbridge area."""
from __future__ import annotations

import math
import random

import bpy

from assetlib import add_text, beam, box, cyl, half_sphere, sphere
from world_base import (
    GROUND_TOP,
    GRASS_TOP,
    MARK_TOP,
    PAVING_TOP,
    RAIL_TOP,
    ROAD_TOP,
    RoadNetwork,
    add_coal_pile,
    add_conveyor_gallery,
    add_high_mast,
    add_hopper_station,
    add_site_sign,
    add_streetlight,
    add_transfer_tower,
    mesh_site,
    sbox,
    slab,
)

# ---------------------------------------------------------------------------
# shared layout constants (also exported to src/config/world.json)
# ---------------------------------------------------------------------------
QUAY_X0, QUAY_X1 = 0.0, 1050.0
YARD_V0, YARD_V1 = 186.0, 742.5
YARD_STRIPS = 10
STRIP_W = (YARD_V1 - YARD_V0) / YARD_STRIPS
STRIP_BOUNDS = [YARD_V0 + i * STRIP_W for i in range(YARD_STRIPS + 1)]
PILE_U_BLOCKS = [(25.0, 165.0), (250.0, 430.0), (500.0, 685.0), (750.0, 925.0)]
PILE_V_MARGIN = 6.3
LINE_X = [210.0, 465.0, 720.0, 960.0]
HOPPER_V = 58.0
LOADER_HOME_X = [160.0, 360.0, 560.0, 760.0]
STACKER_BOUNDS = [STRIP_BOUNDS[i] for i in (1, 3, 5, 7, 9)]
STACKER_HOME_X = [300.0, 520.0, 760.0, 480.0, 820.0]
STACKER_Y = 0.16
LOADER_Y = 0.12
GANTRY_Y = 0.16
GANTRY_X = [800.0, 880.0]
GANTRY_V = 120.0
GANTRY_RAIL_V = [99.5, 140.5]
TRACKS = [752.0, 770.0, 788.0, 806.0]
TRAIN_TRACK_V = 770.0
DUMPER_X = 528.0
TRAIN_STOP_X = 516.5
BERTH_X = [80.0 + 80.0 * i for i in range(9)]
LAYBERTH_X = [800.0, 880.0, 960.0]
SHIP_V = -11.0
GATE_V = 1164.0
WEIGH_V = 1150.0
ENTRY_LANE_IN = 647.5
ENTRY_LANE_OUT = 657.5
CONTAINER_BLOCK = (735.0, 932.0, 62.0, 168.5)


# ---------------------------------------------------------------------------
def build_ground():
    p = []
    # ---- base slabs (visible where features do not cover) ----
    p.append(slab("base_harbor", -20, 1070, 0, 832.5, -0.06, 0.55, "Ground_Concrete"))
    p.append(slab("base_forecourt", -20, 600, 832.5, 870, -0.06, 0.55, "Ground_Concrete"))
    p.append(slab("base_campus", 600, 1050, 832.5, 1147.5, -0.06, 0.55, "Ground_Concrete"))
    p.append(slab("base_access", 630, 678, 1147.5, 1450, -0.06, 0.55, "Ground_Concrete"))
    # ---- extensive farmland around the port ----
    p.append(slab("far_field_near", -2500, 3500, 0, 2500, -0.35, 0.4, "Ground_Farmland", uv_tile=95.0))
    p.append(slab("far_field_across", -2500, 3500, -2500, -175, -0.35, 0.4, "Ground_Farmland", uv_tile=95.0))
    patches = [
        (-1800, -800, 120, 780, "Ground_Grass"),
        (-1800, -800, 880, 1520, "Ground_Farmland"),
        (-720, -260, 1200, 1880, "Ground_Grass"),
        (-1500, -900, 1600, 2280, "Ground_Grass"),
        (1250, 1950, 120, 780, "Ground_Grass"),
        (1250, 1950, 880, 1420, "Ground_Farmland"),
        (820, 1200, 1260, 1680, "Ground_Farmland"),
        (780, 1180, 1780, 2260, "Ground_Grass"),
        (1480, 2100, 1560, 2140, "Ground_Grass"),
        (1500, 2180, 820, 1400, "Ground_Farmland"),
        (-500, -100, 2000, 2400, "Ground_Grass"),
        (1250, 1950, 2300, 2500, "Ground_Grass"),
        (2200, 2700, 200, 900, "Ground_Grass"),
        (2200, 2700, 1100, 1700, "Ground_Farmland"),
    ]
    for i, (ua, ub, va, vb, m) in enumerate(patches):
        p.append(slab(f"field_patch_{i}", ua, ub, va, vb, -0.27, 0.14, m, uv_tile=50.0 if m == "Ground_Grass" else 40.0))
    # opposite-bank embankment
    p.append(slab("far_bank_grass", -2500, 3500, -270, -175, -0.28, 0.16, "Ground_Grass", uv_tile=30.0))
    p.append(slab("far_bank_stone", -2500, 3500, -186, -175, -0.10, 0.30, "Ground_Concrete", uv_tile=8.0))
    p.append(slab("far_bank_toe", -2500, 3500, -190, -175, -0.70, 0.35, "Wall_Concrete", uv_tile=7.0))
    # ---- operational surfaces (top = GROUND_TOP) ----
    p.append(slab("ground_quay", QUAY_X0, QUAY_X1, 0, 40, GROUND_TOP, 0.12, "Ground_ConcreteLight"))
    p.append(slab("ground_t_west", 0, 735, 39, 168.5, GROUND_TOP, 0.12, "Ground_Concrete"))
    p.append(slab("ground_t_east", 932, 1050, 39, 168.5, GROUND_TOP, 0.12, "Ground_Concrete"))
    p.append(slab("ground_t_north", 735, 932, 39, 62, GROUND_TOP, 0.12, "Ground_Concrete"))
    p.append(slab("ground_container", CONTAINER_BLOCK[0], CONTAINER_BLOCK[1], CONTAINER_BLOCK[2], CONTAINER_BLOCK[3], GROUND_TOP, 0.12, "Ground_Yard"))
    p.append(slab("ground_yard", 0, 1050, 182.5, 742.5, GROUND_TOP, 0.12, "Ground_Yard", uv_tile=8.0))
    p.append(slab("ground_rail", 0, 1050, 742.5, 832.5, GROUND_TOP, 0.12, "Ground_Yard"))
    p.append(slab("ground_forecourt", 0, 600, 832.5, 870, GROUND_TOP, 0.12, "Ground_Paving"))
    p.append(slab("ground_campus", 600, 1050, 832.5, 1147.5, GROUND_TOP, 0.12, "Ground_Paving"))
    p.append(slab("ground_access", 630, 678, 1147.5, 1450, GROUND_TOP, 0.12, "Ground_ConcreteLight"))
    # ---- perimeter retaining walls ----
    wall_mat = "Wall_Concrete"
    def edge_wall(name, u_c, v_c, du, dv):
        p.append(sbox(name, u_c, v_c, -0.20, du, dv, 0.48, wall_mat, uv_tile=6.0))
    edge_wall("wall_west_harbor", 0.0, 416.25, 0.55, 832.5)
    edge_wall("wall_east_harbor", 1050.0, 416.25, 0.55, 832.5)
    edge_wall("wall_west_forecourt", 0.0, 851.25, 0.55, 37.5)
    edge_wall("wall_south_forecourt", 300.0, 870.0, 600.55, 0.55)
    edge_wall("wall_campus_west", 599.72, 1008.75, 0.55, 315.0)
    edge_wall("wall_campus_south", 825.0, 1147.5, 450.55, 0.55)
    edge_wall("wall_campus_east", 1050.0, 990.0, 0.55, 315.0)
    edge_wall("wall_access_w", 629.7, 1298.75, 0.55, 302.5)
    edge_wall("wall_access_e", 678.3, 1298.75, 0.55, 302.5)
    # top caps
    for (uc, vc, du, dv) in ((0.0, 416.25, 0.65, 832.5), (1050.0, 416.25, 0.65, 832.5), (0.0, 851.25, 0.65, 37.5), (300.0, 870.0, 600.65, 0.65), (599.72, 1008.75, 0.65, 315.0), (825.0, 1147.5, 450.65, 0.65), (1050.0, 990.0, 0.65, 315.0), (629.7, 1298.75, 0.65, 302.5), (678.3, 1298.75, 0.65, 302.5)):
        p.append(sbox("wall_cap", uc, vc, 0.055, du, dv, 0.10, "Wall_ConcreteLight" if False else "Ground_ConcreteLight", uv_tile=5.0))
    # concrete hardstand around the west weigh lane (forecourt base already paved)
    return p


# ---------------------------------------------------------------------------
def build_roads():
    net = RoadNetwork()
    net.add_v("entry", 652.5, 1132.0, 1450.0, 16.0)
    net.add_v("east_ring", 1038.0, -5.0, 1144.0, 10.0)
    net.add_v("west_ring", 15.0, -5.0, 742.5, 10.0)
    net.add_v("campus_axis", 825.0, 837.5, 1144.0, 9.0)
    net.add_h("quay_road", 20.0, 1033.0, 34.0, 10.0)
    net.add_h("main_road", 20.0, 1033.0, 175.5, 14.0)
    net.add_h("campus_r1", 20.0, 1033.0, 842.0, 9.0)
    net.add_h("campus_r2", 604.0, 1033.0, 935.0, 9.0)
    net.add_h("campus_r3", 604.0, 1033.0, 1015.0, 9.0)
    net.add_h("campus_r4", 604.0, 1033.0, 1090.0, 9.0)
    net.add_h("campus_r5", 604.0, 1033.0, 1140.0, 8.0)
    slabs, marks = net.build()
    # extra road markings: entry zebra crossing, stop lines and lane arrows
    extra = []
    # zebra crossing south of the gate (v = 1182..1187)
    for i in range(9):
        u = 645.5 + i * 1.65
        extra.append(sbox("zebra", u, 1184.5, MARK_TOP - 0.007, 0.85, 3.6, 0.014, "Ground_Line_White"))
    # stop lines at weighbridge
    for lane in (ENTRY_LANE_IN, ENTRY_LANE_OUT):
        extra.append(sbox("stopline", lane, 1158.3, MARK_TOP - 0.007, 4.6, 0.28, 0.014, "Ground_Line_White"))
        extra.append(sbox("stopline2", lane, 1141.2, MARK_TOP - 0.007, 4.6, 0.28, 0.014, "Ground_Line_White"))
    # straight lane arrows painted on the entry road
    for lane, direction in ((ENTRY_LANE_IN, -1), (ENTRY_LANE_OUT, 1)):
        for vv in (1202.0, 1240.0, 1280.0, 1330.0):
            extra.append(sbox("arrow_shaft", lane, vv, MARK_TOP - 0.007, 0.30, 3.6, 0.014, "Ground_Line_White"))
            # arrow head made from two rotated bars
            extra.append(box("arrow_head_a", (0.28, 1.25, 0.014), (lane + 0.38, -vv - direction * 2.0, MARK_TOP - 0.007), "Ground_Line_White", rot=(0, 0, math.radians(-direction * 35))))
            extra.append(box("arrow_head_b", (0.28, 1.25, 0.014), (lane - 0.38, -vv - direction * 2.0, MARK_TOP - 0.007), "Ground_Line_White", rot=(0, 0, math.radians(direction * 35))))
    # lane diamonds at the gate
    for lane in (ENTRY_LANE_IN, ENTRY_LANE_OUT):
        for vv in (1192.5, 1197.5):
            extra.append(box("diamond", (0.22, 1.3, 0.014), (lane, -vv, MARK_TOP - 0.007), "Ground_Line_White", rot=(0, 0, math.radians(42))))
            extra.append(box("diamond", (0.22, 1.3, 0.014), (lane, -vv, MARK_TOP - 0.007), "Ground_Line_White", rot=(0, 0, math.radians(-42))))
    return slabs + marks + extra


# ---------------------------------------------------------------------------
def build_rail():
    p = []
    # ballast bed (continuous across the crossing road)
    p.append(slab("rail_ballast", -700, 1500, 744, 816, 0.16, 0.16, "Ground_Ballast", uv_tile=6.0))
    # rails
    for tv in TRACKS:
        # full-length rails
        for s in (-0.7175, 0.7175):
            p.append(sbox("rail_steel", 400.0, tv + s, 0.36, 2200.0, 0.14, 0.16, "Steel_Galv"))
            p.append(sbox("rail_web", 400.0, tv + s, 0.29, 2200.0, 0.07, 0.10, "Steel_Rust"))
        # detailed sleepers inside the terminal
        x = 20.0
        while x <= 1062.0:
            p.append(sbox("sleeper", x, tv, 0.23, 0.26, 2.70, 0.14, "Wall_Concrete"))
            x += 1.10
        # outside the terminal: continuous sleeper beam (cheap and neat at distance)
        p.append(sbox("sleeper_west", -340.0, tv, 0.24, 720.0, 2.70, 0.12, "Wall_Concrete"))
        p.append(sbox("sleeper_east", 1280.0, tv, 0.24, 440.0, 2.70, 0.12, "Wall_Concrete"))
        # inner guard rails near the dumper
        for s in (-0.7175, 0.7175):
            for k in range(8):
                p.append(sbox("rail_clip", 500.0 + k * 8.0, tv + s, 0.305, 0.28, 0.26, 0.035, "Steel_Dark"))
    # catholic catenary portals (skip inside the dumper hall)
    wire_z, beam_z = 7.15, 9.40
    for px in range(-150, 1401, 50):
        if 480 <= px <= 576:
            continue
        for mv in (743.2, 816.8):
            p.append(cyl("cat_mast", 0.17, 9.8, (px, -mv, 4.9), "Steel_Galv", axis="Z", verts=14, radius2=0.11))
            p.append(sbox("cat_base", px, mv, 0.22, 0.65, 0.65, 0.44, "Wall_Concrete"))
            p.append(sbox("cat_foot", px, mv, 0.90, 0.32, 0.32, 0.26, "Steel_Dark"))
            # insulator on top
            p.append(cyl("cat_insulator", 0.11, 0.30, (px, -mv, 9.95), "Paint_White", axis="Z", verts=10))
        p.append(sbox("cat_portal", px, 780.0, beam_z, 0.20, 74.2, 0.32, "Steel_Galv"))
        p.append(beam("cat_brace", (px, -743.2, 8.9), (px, -752.0, beam_z), 0.12, "Steel_Galv"))
        p.append(beam("cat_brace", (px, -816.8, 8.9), (px, -806.0, beam_z), 0.12, "Steel_Galv"))
        for tv in TRACKS:
            p.append(sbox("cat_dropper", px, tv, (wire_z + beam_z) / 2 + 0.1, 0.055, 0.055, beam_z - wire_z - 0.35, "Steel_Galv"))
            p.append(sbox("cat_clamp", px, tv, wire_z + 0.12, 0.20, 0.24, 0.12, "Steel_Dark"))
    # contact wires
    for tv in TRACKS:
        p.append(sbox("contact_wire", 400.0, tv, wire_z, 2200.0, 0.045, 0.045, "Copper"))
    # level crossing deck on the east ring road
    p.append(sbox("crossing_deck", 1038.0, 780.0, 0.345, 20.0, 72.0, 0.12, "Ground_Concrete", uv_tile=6.0))
    # ramps
    p.append(box("crossing_ramp_s", (19.4, 8.4, 0.12), (1038.0, -(736.0 + 4.2), 0.16), "Ground_Asphalt", rot=(-math.atan2(0.37, 8.4), 0, 0)))
    p.append(box("crossing_ramp_n", (19.4, 8.4, 0.12), (1038.0, -(816.0 + 4.2), 0.16), "Ground_Asphalt", rot=(math.atan2(0.37, 8.4), 0, 0)))
    # stop lines at crossing
    for lane in (1034.5, 1041.5):
        p.append(sbox("crossing_stop", lane, 831.0, MARK_TOP - 0.007, 6.6, 0.30, 0.014, "Ground_Line_White"))
    # railway crossing warning posts
    for u in (1027.8, 1048.2):
        for v in (739.0, 821.0):
            p.append(cyl("rx_post", 0.10, 3.2, (u, -v, 1.6), "Hazard_Yellow", axis="Z", verts=10))
            p.append(sbox("rx_crossbuck", u, v - 0.09, 2.92, 1.05, 0.08, 0.20, "Sign_White", rotz=45))
            p.append(sbox("rx_crossbuck", u, v - 0.09, 2.92, 1.05, 0.08, 0.20, "Sign_White", rotz=-45))
            for dz in (-0.30, 0.30):
                p.append(sbox("rx_light", u, v - 0.10, 3.30 + dz, 0.24, 0.10, 0.24, "Emissive_Red"))
    # platform
    p.append(slab("platform", 95.0, 470.0, 810.6, 816.0, 0.56, 0.56, "Ground_Concrete", uv_tile=6.0))
    p.append(sbox("platform_yellow", 282.5, 811.35, 0.572, 369.0, 0.20, 0.016, "Ground_Line_Yellow"))
    # platform edge soft strip (tactile)
    p.append(sbox("platform_tactile", 282.5, 810.90, 0.572, 369.0, 0.28, 0.018, "Ground_Safety"))
    # canopy
    p.append(sbox("platform_canopy", 282.5, 813.45, 4.86, 345.0, 4.5, 0.16, "Roof_BlueLight", uv_tile=5.0))
    p.append(sbox("platform_canopy_fascia", 282.5, 811.18, 4.82, 345.0, 0.16, 0.42, "Paint_White"))
    p.append(sbox("platform_canopy_fascia2", 282.5, 815.72, 4.82, 345.0, 0.16, 0.42, "Paint_Blue"))
    for i in range(13):
        u = 120.0 + i * 27.0
        p.append(sbox("platform_col", u, 814.7, 2.73, 0.28, 0.28, 4.34, "Steel_Galv", bevel=0.03))
        p.append(sbox("platform_col_base", u, 814.7, 0.70, 0.50, 0.50, 0.28, "Wall_Concrete"))
        p.append(beam("platform_brace", (u, -814.7, 3.9), (u, -811.5, 4.65), 0.09, "Steel_Galv"))
        p.append(sbox("platform_light", u + 13.5, 813.4, 4.74, 1.4, 0.28, 0.06, "Emissive_Cool"))
    # benches and bins
    for i in range(6):
        u = 150.0 + i * 56.0
        p.append(sbox("bench_seat", u, 813.6, 1.02, 2.4, 0.55, 0.10, "Wood", bevel=0.025))
        p.append(sbox("bench_back", u, 813.88, 1.34, 2.4, 0.08, 0.46, "Wood", bevel=0.02))
        for s in (-1, 1):
            p.append(sbox("bench_leg", u + s * 0.95, 813.6, 0.78, 0.08, 0.48, 0.46, "Steel_Dark"))
        p.append(cyl("bin", 0.26, 0.72, (u + 2.2, -814.6, 0.92), "Plastic_Blue", axis="Z", verts=12))
    # platform sign
    add_site_sign(p, "SUNDIHE", "S", 811.10, 282.5, 5.12, 0.82, "Sign_White", board=True, board_mat="Sign_Blue", max_width=10.0)
    # steps from the forecourt up to the platform at the east end
    for k in range(4):
        p.append(sbox("platform_step", 472.0 + k * 0.55, 816.6 + k * 0.45, 0.50 - k * 0.12, 7.5, 0.55, 0.14, "Wall_Concrete"))
    p.append(sbox("platform_ramp_wall", 472.0, 816.2, 0.38, 7.8, 0.25, 0.76, "Wall_Concrete"))
    # small ticket machine on the platform (clear of masts and roof columns)
    p.append(sbox("ticket_machine", 118.0, 814.9, 1.15, 0.65, 0.55, 1.25, "Steel_Light", bevel=0.06))
    p.append(sbox("ticket_machine_screen", 118.0, 814.60, 1.32, 0.42, 0.04, 0.40, "Glass_Dark"))

    # ---- wagon dumper hall (open tunnel for track 2) ----
    hall = []
    hx0, hx1 = 492.0, 564.0
    hv0, hv1 = 758.0, 782.0
    hc_u, hc_v = (hx0 + hx1) / 2, (hv0 + hv1) / 2
    # side walls (north/south of track 2)
    for vv in (hv0 + 0.30, hv1 - 0.30):
        hall.append(sbox("dumper_wall", hc_u, vv, 11.35, hx1 - hx0, 0.60, 21.7, "Cladding_Light", bevel=0.08, uv_tile=4.0))
        hall.append(sbox("dumper_wall_band", hc_u, vv - (0.34 if vv < hc_v else -0.34), 2.4, hx1 - hx0, 0.18, 1.5, "Wall_Concrete", uv_tile=5.0))
        hall.append(sbox("dumper_wall_band2", hc_u, vv - (0.34 if vv < hc_v else -0.34), 8.0, hx1 - hx0, 0.18, 0.55, "Paint_Orange"))
        # vertical ribs
        for k in range(10):
            uu = hx0 + 2.5 + k * 7.3
            hall.append(sbox("dumper_rib", uu, vv - (0.42 if vv < hc_v else -0.42), 11.2, 0.28, 0.26, 21.2, "Steel_Galv"))
    # end walls above the train opening (opening height 9.5 m)
    for uu in (hx0 + 0.3, hx1 - 0.3):
        hall.append(sbox("dumper_endwall", uu, hc_v, (9.5 + 22.2) / 2, 0.60, hv1 - hv0, 22.2 - 9.5, "Cladding_White", bevel=0.08, uv_tile=4.0))
        hall.append(sbox("dumper_lintel", uu, hc_v, 9.55, 0.75, 22.5, 0.55, "Paint_Orange", bevel=0.04))
        for vv in (hv0 + 1.2, hv1 - 1.2):
            hall.append(sbox("dumper_jamb", uu, vv, 4.9, 0.75, 0.60, 9.6, "Paint_Orange", bevel=0.05))
        # hazard stripes on lintel
        for k in range(8):
            hall.append(sbox("dumper_hazard", uu + (0.40 if uu > hc_u else -0.40), hv0 + 2.0 + k * 2.35, 9.25, 0.06, 1.1, 0.35, "Hazard_Yellow" if k % 2 == 0 else "Hazard_Black"))
    # roof and monitor roof
    hall.append(sbox("dumper_roof", hc_u, hc_v, 22.40, hx1 - hx0 + 7.0, hv1 - hv0 + 5.0, 0.36, "Roof_Grey", bevel=0.06, uv_tile=5.0))
    hall.append(sbox("dumper_fascia_s", hc_u, hv1 + 2.55, 22.40, hx1 - hx0 + 7.0, 0.20, 0.62, "Paint_Orange"))
    hall.append(sbox("dumper_fascia_n", hc_u, hv0 - 2.55, 22.40, hx1 - hx0 + 7.0, 0.20, 0.62, "Paint_Orange"))
    hall.append(sbox("dumper_monitor", hc_u, hc_v, 23.65, 46.0, 10.0, 2.3, "Cladding_White", bevel=0.10, uv_tile=4.0))
    hall.append(sbox("dumper_monitor_roof", hc_u, hc_v, 24.95, 48.0, 12.0, 0.22, "Roof_Blue", bevel=0.05))
    for k in range(6):
        hall.append(sbox("monitor_window", hx0 + 7 + k * 8.0, hv0 + 5.0, 23.65, 4.2, 0.08, 0.9, "Glass_Blue"))
        hall.append(sbox("monitor_window", hx0 + 7 + k * 8.0, hv1 - 5.0, 23.65, 4.2, 0.08, 0.9, "Glass_Blue"))
    # dust stacks
    for su in (hx0 + 12.0, hx1 - 12.0):
        hall.append(cyl("dust_stack", 1.0, 17.0, (su, -(hv0 - 1.6), 30.5), "Cladding_Light", axis="Z", verts=22, radius2=0.85, uv_tile=4.0))
        hall.append(cyl("dust_stack_band", 1.04, 1.0, (su, -(hv0 - 1.6), 34.0), "Paint_Orange", axis="Z", verts=22))
        hall.append(cyl("dust_stack_cap", 1.08, 0.45, (su, -(hv0 - 1.6), 39.15), "Steel_Dark", axis="Z", verts=22))
        for k in range(4):
            hall.append(sbox("stack_ladder", su + 1.1, hv0 - 1.6, 25.0 + k * 3.0, 0.08, 0.45, 2.6, "Steel_Galv"))
    # exterior stair tower on east end
    hall.append(sbox("dumper_stair_tower", hx1 + 5.0, hv0 + 1.0, 11.0, 4.0, 4.2, 22.0, "Cladding_Light", bevel=0.08, uv_tile=4.0))
    hall.append(sbox("dumper_stair_roof", hx1 + 5.0, hv0 + 1.0, 22.15, 4.5, 4.7, 0.20, "Roof_Grey"))
    for i in range(9):
        hall.append(sbox("dumper_tower_window", hx1 + 7.04, hv0 + 1.0, 2.4 + i * 2.3, 0.08, 1.4, 0.9, "Glass_Blue"))
    # control room glazing at east side
    hall.append(sbox("dumper_control_glazing", hx1 + 0.34, hv1 - 3.0, 17.0, 0.14, 5.0, 2.4, "Glass_Blue"))
    hall.append(sbox("dumper_control_frame", hx1 + 0.28, hv1 - 3.0, 17.0, 0.18, 5.4, 2.8, "Frame_Dark"))
    # signage
    add_site_sign(hall, "WAGON DUMPER", "S", hv1, hc_u, 19.4, 1.05, "Sign_White", board=True, board_mat="Sign_Blue", max_width=32.0)
    add_site_sign(hall, "XZPORT", "S", hv1, hc_u, 14.2, 0.85, "Sign_Orange", board=False, max_width=20.0)
    # silo / dust suppression cabinet
    hall.append(sbox("dumper_tank", hx0 - 3.0, hv1 - 4.0, 2.2, 3.0, 3.0, 4.4, "Paint_White", bevel=0.15))
    hall.append(cyl("dumper_tank_cap", 1.35, 0.6, (hx0 - 3.0, -(hv1 - 4.0), 4.8), "Paint_Orange", axis="Z", verts=20))
    p.extend(hall)

    # station clock / sign post at the forecourt edge
    p.append(sbox("station_sign_tower", 465.0, 835.5, 2.7, 0.45, 0.45, 5.4, "Steel_Galv"))
    p.append(sbox("station_sign_board", 465.0, 835.2, 5.0, 5.2, 0.16, 1.4, "Sign_Blue", bevel=0.05))
    add_site_sign(p, "SUNDIHE RAIL", "S", 835.08, 465.0, 5.0, 0.62, "Sign_White", board=False, max_width=4.6)
    return p


# ---------------------------------------------------------------------------
def build_yard():
    p = []
    # ---- equipment rails ----
    for bv in STACKER_BOUNDS:
        for s in (-3.2, 3.2):
            p.append(sbox("stacker_rail_bed", 524.0, bv + s, 0.025, 1000.0, 1.05, 0.08, "Ground_Concrete", uv_tile=4.0))
            p.append(sbox("stacker_rail", 524.0, bv + s, 0.10, 1000.0, 0.16, 0.14, "Steel_Galv"))
        for u in (24.5, 1023.5):
            p.append(sbox("rail_stop", u, bv, 0.42, 0.60, 8.0, 0.75, "Hazard_Yellow", bevel=0.05))
            p.append(sbox("rail_stop_black", u, bv, 0.42, 0.66, 8.0, 0.25, "Hazard_Black"))
    for s in (-3.6, 3.6):
        vv = 15.0 + s
        p.append(sbox("loader_rail_bed", 526.0, vv, 0.025, 1000.0, 1.05, 0.08, "Ground_Concrete", uv_tile=4.0))
        p.append(sbox("loader_rail", 526.0, vv, 0.085, 1000.0, 0.16, 0.12, "Steel_Galv"))
        for u in (24.0, 1028.0):
            p.append(sbox("loader_stop", u, vv, 0.42, 0.60, 1.2, 0.80, "Hazard_Yellow", bevel=0.05))
            p.append(sbox("loader_stop_black", u, vv, 0.42, 0.67, 1.1, 0.28, "Hazard_Black"))
    for vv in GANTRY_RAIL_V:
        p.append(sbox("gantry_rail_bed", 837.0, vv, 0.03, 180.0, 1.15, 0.06, "Ground_Concrete", uv_tile=4.0))
        p.append(sbox("gantry_rail", 837.0, vv, 0.10, 180.0, 0.18, 0.15, "Steel_Galv"))
        for u in (747.0, 927.0):
            p.append(sbox("gantry_stop", u, vv, 0.48, 0.55, 1.15, 0.80, "Hazard_Yellow", bevel=0.05))
    # container yard lane markings
    for vv in (88.0, 92.0, 152.0, 157.0):
        p.append(sbox("ct_yard_line", 833.5, vv, MARK_TOP - 0.007, 172.0, 0.16, 0.014, "Ground_Line_Yellow"))
    # ---- coal stockpiles ----
    heights = [13.2, 11.8, 12.6, 14.0, 11.5, 12.8, 13.5, 12.0, 13.8, 12.4]
    for i in range(YARD_STRIPS):
        pv0 = STRIP_BOUNDS[i] + PILE_V_MARGIN
        pv1 = STRIP_BOUNDS[i + 1] - PILE_V_MARGIN
        for j, (ub0, ub1) in enumerate(PILE_U_BLOCKS):
            hh = heights[i] * (0.93 + 0.12 * ((i * 7 + j * 3) % 5) / 4.0)
            add_coal_pile(p, ub0, ub1, pv0, pv1, hh, seed=1000 + i * 17 + j * 5, base_z=0.08, peaks=2.3 + 0.35 * (j % 3), nx=44, ny=10)
        # painted strip marker line on the east service lane
        p.append(sbox("yard_strip_marker", 1046.5, (STRIP_BOUNDS[i] + STRIP_BOUNDS[i + 1]) / 2, MARK_TOP - 0.007, 0.16, 2.0, 0.014, "Ground_Line_White"))
    # ---- hopper stations, transfer towers, belt galleries ----
    for i, lx in enumerate(LINE_X):
        lane_x = lx - 16.0
        add_hopper_station(p, lx, lane_x, v_pit=HOPPER_V, seed=i)
        add_transfer_tower(p, lx, 26.0, height=22.0, w=5.4, d=5.4)
        add_transfer_tower(p, lx, HOPPER_V, height=18.6, w=5.4, d=5.4)
        # identification sign on the receiving bay
        p.append(sbox("hopper_sign", lane_x, 51.5, 8.3, 5.2, 0.16, 0.95, "Sign_Blue", bevel=0.04))
        add_site_sign(p, f"RECEIVING BAY {i + 1}", "S", 51.42, lane_x, 8.3, 0.48, "Sign_White", board=False, max_width=4.8)
    # receiving lane barrier posts
    for lx in LINE_X:
        lane_x = lx - 16.0
        for s in (-1, 1):
            for vv in (42.0, 69.0):
                p.append(cyl("lane_bollard", 0.11, 0.9, (lane_x + s * 4.0, -vv, 0.45), "Hazard_Yellow", axis="Z", verts=10))
                p.append(cyl("lane_bollard_band", 0.115, 0.22, (lane_x + s * 4.0, -vv, 0.65), "Hazard_Black", axis="Z", verts=10))
    main_skips = [(x, 26.0) for x in LINE_X] + [(15.0, 26.0), (1038.0, 26.0)]
    add_conveyor_gallery(
        p, "main_belt", 21.0, 26.0, 1032.0, 26.0, 10.5,
        support_start=0.02, support_end=0.98, support_every=29.0, width=2.7, gallery_h=2.3,
        skip_centers=main_skips, skip_radius=7.5,
    )
    for i, lx in enumerate(LINE_X):
        skips = [(lx, 26.0), (lx, HOPPER_V), (lx, 175.5), (lx, 742.5)]
        add_conveyor_gallery(
            p, f"line_belt_{i}", lx, 29.0, lx, 741.0, 13.0,
            support_start=0.02, support_end=0.985, support_every=29.0, width=2.7, gallery_h=2.3,
            skip_centers=skips, skip_radius=7.2,
        )
    # ---- quay furniture ----
    # quay coping and safety line
    p.append(sbox("quay_coping", 525.0, 0.70, 0.05, 1052.0, 1.4, 0.10, "Ground_ConcreteLight", uv_tile=4.0))
    p.append(sbox("quay_safety_line", 525.0, 2.55, 0.022, 1046.0, 0.22, 0.012, "Ground_Line_Yellow"))
    # bollards
    x = 16.0
    while x < 1046.0:
        p.append(cyl("bollard_base", 0.36, 0.14, (x, -1.15, 0.07), "Steel_Dark", axis="Z", verts=16))
        p.append(cyl("bollard", 0.20, 0.62, (x, -1.15, 0.44), "Steel_Black", axis="Z", verts=16, radius2=0.17))
        p.append(cyl("bollard_cap", 0.27, 0.12, (x, -1.15, 0.79), "Steel_Black", axis="Z", verts=16))
        p.append(cyl("bollard_horn", 0.08, 0.55, (x, -1.15, 0.55), "Steel_Black", axis="X", verts=10))
        # hanging rubber fender on the face below
        p.append(cyl("quay_fender", 0.34, 2.35, (x + 5.0, 0.44, -1.85), "Rubber", axis="Z", verts=14, bevel=0.09))
        p.append(sbox("fender_chain_top", x + 5.0, 0.26, -0.55, 0.10, 0.35, 0.55, "Steel_Dark"))
        p.append(sbox("fender_chain_bot", x + 5.0, 0.26, -3.15, 0.10, 0.35, 0.45, "Steel_Dark"))
        x += 16.0
    # quay ladders
    for lx in range(52, 1040, 88):
        for s in (-0.28, 0.28):
            p.append(sbox("quay_ladder_side", lx + s, 0.34, -1.65, 0.06, 0.12, 3.4, "Steel_Galv"))
        for k in range(8):
            p.append(sbox("quay_ladder_rung", lx, 0.34, -3.2 + k * 0.40, 0.56, 0.08, 0.05, "Steel_Galv"))
    # painted berth divisions (loading berths B1-B9)
    for bx in [40.0 + 80.0 * i for i in range(10)]:
        p.append(sbox("berth_line", bx, 10.5, 0.021, 0.16, 13.0, 0.012, "Ground_Line_White"))
    # berth numbers painted on quay (flat text facing up)
    for i, bx in enumerate(BERTH_X):
        p.append(add_text(f"berth_no_{i + 1}", f"B{i + 1}", (bx, -6.0, 0.026), rot=(0, 0, 0), size=2.0, mat_name="Ground_Line_White", extrude=0.005))
    # ---- high masts ----
    for (u, v, h) in [(90, 184.4, 24.0), (350, 184.4, 24.0), (610, 184.4, 24.0), (860, 184.4, 22.0), (150, 741.0, 22.0), (410, 741.0, 22.0), (670, 741.0, 22.0), (920, 741.0, 22.0), (80, 22.3, 22.0), (280, 22.3, 22.0), (500, 22.3, 22.0), (720, 22.3, 22.0), (970, 22.3, 22.0)]:
        add_high_mast(p, u, v, height=h)
    return p


# ---------------------------------------------------------------------------
def build_containers():
    p = []
    rng = random.Random(4242)
    mats = ["Container_Blue", "Container_Red", "Container_Orange", "Container_Green", "Container_Grey", "Container_White", "Container_Brown"]
    # container stacks between the gantry rails
    rows_v = [102.7 + i * 2.66 for i in range(13)]
    cols_u = [749.8 + i * 13.05 for i in range(14)]
    base = 0.06
    c_len, c_w, c_h = 12.19, 2.44, 2.59
    for ri, vv in enumerate(rows_v):
        for ci, uu in enumerate(cols_u):
            # deliberate gaps and varied heights
            if (ri, ci) in {(0, 0), (0, 13), (12, 0), (12, 13), (6, 6), (3, 9), (9, 4), (11, 11)}:
                continue
            if rng.random() < 0.08:
                continue
            tiers = rng.choices([1, 2, 3, 4], weights=[0.17, 0.30, 0.33, 0.20])[0]
            for t in range(tiers):
                m = mats[rng.randrange(len(mats))]
                # small random lengthwise offset (20ft vs 40ft impression at ends)
                jitter = rng.uniform(-0.05, 0.05)
                p.append(sbox("container", uu + jitter, vv, base + c_h * (t + 0.5), c_len, c_w, c_h, m, bevel=0.025))
                p.append(sbox("container_door_rod", uu + c_len / 2 - 0.05, vv, base + c_h * (t + 0.5), 0.10, c_w - 0.2, c_h + 0.02, "Steel_Galv"))
                p.append(sbox("container_roof_rail", uu, vv - c_w / 2, base + c_h * (t + 0.5) + c_h / 2 + 0.01, c_len + 0.08, 0.08, 0.06, "Steel_Dark"))
    # container yard ground stripe grid
    for ri in range(len(rows_v) + 1):
        vv = rows_v[0] - 1.5 + ri * 2.66 if ri < len(rows_v) else rows_v[-1] + 1.5
        # don't draw lines through occupied rows; just row-end blocks
    # spare empty chassis parked in the maintenance lane (clear of stacks)
    for i, u in enumerate((760.0, 774.0)):
        p.append(sbox("spare_chassis", u, 94.5, 1.15, 12.2, 2.35, 0.32, "Steel_Dark"))
        p.append(sbox("spare_chassis_gooseneck", u - 5.0, 94.5, 1.55, 2.0, 2.0, 0.55, "Steel_Dark"))
        for du in (-4.3, -2.0, 3.2, 4.8):
            for s in (-1.0, 1.0):
                p.append(cyl("spare_chassis_wheel", 0.42, 0.26, (u + du, -(94.5 + s), 0.44), "Rubber", axis="Y", verts=16))
    return p


# ---------------------------------------------------------------------------
def build_gate():
    p = []
    # island
    p.append(sbox("gate_island", 652.5, 1163.5, 0.10, 4.0, 17.0, 0.24, "Wall_Concrete", bevel=0.04, uv_tile=4.0))
    p.append(sbox("gate_island_yellow", 652.5, 1155.15, 0.225, 4.05, 0.25, 0.03, "Hazard_Yellow"))
    p.append(sbox("gate_island_yellow2", 652.5, 1171.85, 0.225, 4.05, 0.25, 0.03, "Hazard_Yellow"))
    for vv in (1157.6, 1169.4):
        for s in (-1, 1):
            p.append(cyl("island_bollard", 0.11, 0.95, (652.5 + s * 1.75, -vv, 0.68), "Hazard_Yellow", axis="Z", verts=10))
            p.append(cyl("island_bollard_band", 0.115, 0.25, (652.5 + s * 1.75, -vv, 0.90), "Hazard_Black", axis="Z", verts=10))
    # gate booth
    p.append(sbox("booth_body", 652.5, 1162.5, 1.70, 2.25, 5.4, 2.70, "Cladding_White", bevel=0.08, uv_tile=3.5))
    p.append(sbox("booth_roof", 652.5, 1162.5, 3.16, 2.7, 5.9, 0.22, "Roof_Blue", bevel=0.06))
    p.append(sbox("booth_band", 652.5, 1162.5, 0.55, 2.31, 5.46, 0.32, "Paint_Orange"))
    for s in (-1, 1):
        p.append(sbox("booth_window", 652.5 + s * 1.135, 1161.8, 2.10, 0.08, 4.3, 1.15, "Glass_Blue"))
        p.append(sbox("booth_window_frame", 652.5 + s * 1.10, 1161.8, 2.10, 0.12, 4.6, 1.42, "Frame_Dark"))
        # horizontal mullions
        for vv in (1159.9, 1161.8, 1163.7):
            p.append(sbox("booth_mullion", 652.5 + s * 1.19, vv, 2.10, 0.06, 0.07, 1.12, "Frame_Dark"))
    p.append(sbox("booth_door_n", 652.5, 1159.78, 1.80, 0.95, 0.06, 2.1, "Glass_Dark"))
    p.append(sbox("booth_door_s", 652.5, 1165.22, 1.80, 0.95, 0.06, 2.1, "Glass_Dark"))
    p.append(cyl("booth_antenna", 0.05, 2.3, (651.8, -1164.4, 4.35), "Steel_Galv", axis="Z", verts=8))
    p.append(sphere("booth_beacon", 0.10, (651.8, -1164.4, 5.55), "Light_Amber", segments=10, rings=6))
    # canopy roof and columns
    p.append(sbox("gate_canopy", 652.5, 1164.0, 7.35, 33.0, 18.0, 0.40, "Roof_BlueLight", bevel=0.08, uv_tile=5.0))
    p.append(sbox("gate_canopy_fascia_s", 652.5, 1173.05, 7.20, 33.0, 0.20, 0.82, "Paint_White", bevel=0.04))
    p.append(sbox("gate_canopy_fascia_n", 652.5, 1154.95, 7.20, 33.0, 0.20, 0.82, "Paint_White", bevel=0.04))
    p.append(sbox("gate_canopy_stripe_s", 652.5, 1173.13, 7.65, 33.0, 0.05, 0.22, "Paint_Orange"))
    p.append(sbox("gate_canopy_stripe_n", 652.5, 1154.87, 7.65, 33.0, 0.05, 0.22, "Paint_Orange"))
    for su in (639.0, 666.0):
        for sv in (1156.8, 1171.2):
            p.append(sbox("gate_col", su, sv, 3.75, 0.55, 0.55, 7.2, "Cladding_White", bevel=0.04, uv_tile=3.5))
            p.append(sbox("gate_col_base", su, sv, 0.65, 0.85, 0.85, 1.2, "Wall_Concrete", uv_tile=4.0))
            p.append(sbox("gate_col_band", su, sv, 5.9, 0.60, 0.60, 0.45, "Paint_Orange"))
    # canopy roof equipment
    for i in range(4):
        p.append(sbox("gate_roof_light", 641.5 + i * 7.3, 1164.0, 7.09, 3.6, 0.28, 0.08, "Emissive_Cool"))
    p.append(sbox("gate_roof_ac", 661.0, 1169.0, 7.85, 2.4, 1.8, 0.65, "Steel_Light", bevel=0.06))
    p.append(cyl("gate_roof_ac_fan", 0.42, 0.10, (661.0, -1169.0, 8.23), "Steel_Dark", axis="Z", verts=18))
    # big fascia sign
    p.append(sbox("gate_sign_back", 652.5, 1173.22, 8.25, 25.0, 0.22, 1.55, "Sign_Blue", bevel=0.05))
    add_site_sign(p, "徐州港 · 顺堤河作业区", "S", 1173.35, 652.5, 8.25, 0.86, "Sign_White", board=False, max_width=23.5, font="C:/Windows/Fonts/msyhbd.ttc")
    add_site_sign(p, "XZPORT  SMART  GATE", "S", 1166.0, 652.5, 10.8, 0.0, "Sign_White", board=False) if False else None
    # lane screens
    for lane, text, mat_name in ((ENTRY_LANE_IN, "ACCESS  OK", "Light_Green"), (ENTRY_LANE_OUT, "ACCESS  OK", "Light_Green")):
        p.append(sbox("gate_screen", lane, 1159.2, 5.95, 3.6, 0.22, 1.15, "Steel_Black", bevel=0.05))
        p.append(sbox("gate_screen_face", lane, 1159.07, 5.95, 3.3, 0.06, 0.86, "Glass_Dark"))
        add_site_sign(p, text, "S", 1159.0, lane, 5.95, 0.34, mat_name, board=False, extrude=0.015)
        p.append(sbox("gate_lane_arrow", lane, 1156.1, 5.85, 1.4, 0.10, 1.2, "Sign_Blue"))
        p.append(add_text("gate_lane_label", "IN" if lane == ENTRY_LANE_IN else "OUT", (lane, -1156.02, 5.85), rot=(math.pi / 2, 0, 0), size=0.55, mat_name="Light_Green", extrude=0.015))
    # barrier arms raised (red/white) on the island
    for lane_s, lane_u in ((-1, ENTRY_LANE_IN), (1, ENTRY_LANE_OUT)):
        base_u = 652.5 + lane_s * 1.15
        p.append(sbox("barrier_cabinet", base_u, 1166.6, 0.85, 0.45, 0.6, 1.1, "Steel_Light", bevel=0.04))
        p.append(cyl("barrier_pivot", 0.15, 0.45, (base_u, -1166.6, 1.35), "Steel_Dark", axis="X", verts=12))
        for k in range(6):
            p.append(sbox("barrier_arm", base_u + lane_s * (0.3 + k * 0.02), 1166.6, 1.72 + k * 0.62, 5.2 - k * 0.15, 0.12, 0.58, "Paint_Red" if k % 2 == 0 else "Paint_White"))
    # ANPR camera pods and overhead sensors
    for su in (642.2, 662.8):
        for sv in (1159.2, 1168.8):
            p.append(sbox("gate_camera_arm", su, sv, 6.62, 0.85, 0.12, 0.12, "Steel_Galv"))
            p.append(sbox("gate_camera", su - (0.5 if su > 652.5 else -0.5), sv, 6.48, 0.38, 0.45, 0.30, "Steel_Light", bevel=0.05))
            p.append(sbox("gate_camera_lens", su - (0.5 if su > 652.5 else -0.5), sv - 0.24, 6.48, 0.20, 0.06, 0.18, "Glass_Dark"))
    # weighbridges (two lanes)
    for lane_u, label in ((ENTRY_LANE_IN, "W1"), (ENTRY_LANE_OUT, "W2")):
        p.append(sbox("scale_deck", lane_u, WEIGH_V, 0.045, 4.15, 5.6, 0.09, "Steel_Grey", bevel=0.03))
        p.append(sbox("scale_plate", lane_u, WEIGH_V, 0.092, 3.85, 5.25, 0.02, "Steel_Dark"))
        for s in (-1, 1):
            p.append(sbox("scale_edge", lane_u + s * 2.0, WEIGH_V, 0.09, 0.16, 5.7, 0.10, "Hazard_Yellow"))
            p.append(sbox("scale_ramp", lane_u, WEIGH_V + s * 3.15, 0.045, 4.3, 0.9, 0.08, "Steel_Galv", bevel=0.02))
            p.append(sbox("scale_loadcell", lane_u + s * 1.7, WEIGH_V - 2.0, -0.08, 0.42, 0.50, 0.22, "Steel_Dark"))
            p.append(sbox("scale_loadcell", lane_u + s * 1.7, WEIGH_V + 2.0, -0.08, 0.42, 0.50, 0.22, "Steel_Dark"))
        # indicator post just outside the carriageway
        post_u = 643.3 if lane_u == ENTRY_LANE_IN else 661.7
        p.append(cyl("scale_post", 0.08, 2.9, (post_u, -(WEIGH_V - 2.8), 1.45), "Steel_Galv", axis="Z", verts=10))
        p.append(sbox("scale_display", post_u + (0.55 if lane_u == ENTRY_LANE_IN else -0.55), WEIGH_V - 2.8, 2.75, 1.25, 0.18, 0.70, "Steel_Black", bevel=0.04))
        p.append(sbox("scale_display_face", post_u + (0.55 if lane_u == ENTRY_LANE_IN else -0.55), WEIGH_V - 2.89, 2.75, 1.0, 0.04, 0.45, "Glass_Dark"))
    # speed bumps across the entry road
    for vv in (1141.5, 1179.0, 1208.0):
        for k in range(10):
            uu = 645.0 + k * 1.65
            p.append(sbox("speed_bump", uu, vv, 0.075, 1.55, 0.55, 0.08, "Hazard_Yellow" if k % 2 == 0 else "Hazard_Black", bevel=0.025))
    # port entrance sign on forecourt side
    p.append(sbox("entry_sign_base", 691.0, 1151.0, 2.5, 1.4, 1.0, 5.0, "Wall_Concrete", uv_tile=4.0))
    p.append(sbox("entry_sign_panel", 691.0, 1151.0, 5.6, 12.0, 0.35, 2.4, "Sign_Blue", bevel=0.06))
    add_site_sign(p, "XUZHOU PORT", "S", 1151.2, 691.0, 6.0, 0.88, "Sign_White", board=False, max_width=11.0)
    add_site_sign(p, "SUNDI RIVER TERMINAL", "S", 1151.2, 691.0, 5.1, 0.36, "Sign_Orange", board=False, max_width=11.0)
    # external entry road lighting
    for vv in (1196.0, 1246.0, 1296.0, 1346.0, 1396.0, 1440.0):
        add_streetlight(p, 632.2, vv, +1, z0=0.02, height=10.0, arm=2.4, axis="u")
        add_streetlight(p, 672.8, vv, -1, z0=0.02, height=10.0, arm=2.4, axis="u")
    return p


# ---------------------------------------------------------------------------
def build_entry_landscaping():
    """Trees and shrubs along the access causeway and around the forecourt (outside platform)."""
    from world_base import add_tree, add_shrub_row
    p = []
    rng = random.Random(808)
    # avenue trees along the access causeway (fields at z=-0.35)
    for vv in range(1188, 1445, 34):
        add_tree(p, 614.0, vv, rng.uniform(1.0, 1.3), rng, z=-0.35)
        add_tree(p, 693.0, vv + 6.0, rng.uniform(1.0, 1.3), rng, z=-0.35)
    # field-edge windbreak rows near the south-west and south-east
    for u in range(760, 1160, 34):
        add_tree(p, u, 1162.0, rng.uniform(0.95, 1.25), rng, z=-0.35)
    for u in range(-380, -40, 26):
        add_tree(p, u, 60.0, rng.uniform(1.0, 1.35), rng, z=-0.35)
    for u in range(1084, 1420, 30):
        add_tree(p, u, 1110.0, rng.uniform(1.0, 1.3), rng, z=-0.35)
    # far bank poplar belt
    for u in range(-520, 1620, 44):
        add_tree(p, u, -202.0 - rng.uniform(0, 6), rng.uniform(1.25, 1.75), rng, z=-0.28)
    for u in range(-400, 1500, 96):
        add_tree(p, u + 18.0, -238.0 - rng.uniform(0, 12), rng.uniform(1.2, 1.6), rng, z=-0.28)
    return p


def build_field_details():
    """Small farm structures and hay stacks in the distance to give the plain farmland scale."""
    from world_base import gable_roof, add_tree
    p = []
    rng = random.Random(909)
    # a few farm compounds: [u0, v0, w, d, floors/h, wall/roof]
    farms = [(-900, 560, 36, 22, "Cladding_White", "Roof_Grey"), (-520, 1420, 42, 24, "Wall_WarmTex", "Roof_Red" if False else "Roof_Grey"), (1420, 320, 40, 24, "Cladding_Light", "Roof_Green"), (1580, 1750, 43, 25, "Cladding_White", "Roof_Grey"), (-1120, 1880, 38, 24, "Cladding_Light", "Roof_Grey"), (1180, 1980, 44, 25, "Wall_WarmTex", "Roof_Grey")]
    for i, (u0, v0, w, d, wall, roof) in enumerate(farms):
        base_z = -0.15
        p.append(slab(f"farm_yard_{i}", u0 - 6, u0 + w + 6, v0 - 6, v0 + d + 6, base_z, 0.20, "Ground_Concrete", uv_tile=6.0))
        p.append(sbox(f"farm_house_{i}", u0 + w / 2, v0 + d / 2, base_z + 2.2, w, d, 4.4, wall, uv_tile=6.0))
        gable_roof(p, u0, u0 + w, v0, v0 + d, base_z + 4.4, base_z + 6.5, roof, wall)
        p.append(sbox("farm_shed", u0 + w + 16, v0 + 8, base_z + 1.1, 18, 12, 2.2, "Cladding_Grey", uv_tile=4.0))
        p.append(sbox("farm_shed_roof", u0 + w + 16, v0 + 8, base_z + 2.3, 20, 14, 0.15, "Roof_Grey"))
        add_tree(p, u0 - 4, v0 + 2, 1.3, rng, z=-0.27)
        add_tree(p, u0 + w + 4, v0 + d + 1, 1.2, rng, z=-0.27)
    # irrigation/field sheds and hay bales as small accents
    for i in range(14):
        u = rng.uniform(-1500, 2200)
        v = rng.uniform(150, 2300)
        if (600 < u < 1080 and v < 1500) or (600 < u < 750 and v < 1500):
            continue
        if abs(u - 653) < 60 and v < 1500:
            continue
        p.append(cyl("hay_bale", 1.0, 1.5, (u, -v, -0.27 + 0.9), "Wall_Cream", axis="X", verts=14))
    return p
