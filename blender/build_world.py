"""Build the complete detailed static Xuzhou Port world and export world.glb + world.json."""
from __future__ import annotations

import json
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import assetlib as A
from assetlib import MODELS, ROOT, empty, export_glb, reset
import world_infra as I
import world_campus as C
import world_base as B


def merge_stage(parts, prefix):
    objs = A.merge_by_material(parts, prefix)
    print(f"[world] {prefix}: {len(objs)} material-merged meshes")
    return objs


def progress(msg):
    line = f"[{time.strftime('%H:%M:%S')}] {msg}"
    print(line, flush=True)
    with open(ROOT / "test-output_world_progress.log", "a", encoding="utf-8") as f:
        f.write(line + "\n")


def main():
    reset()
    # Using an empty root avoids orphan transforms during export.
    root = empty("World")
    stages = {}
    stage_defs = [
        ("ground", lambda: I.build_ground()),
        ("roads", lambda: I.build_roads()),
        ("rail", lambda: I.build_rail()),
        ("yard", lambda: I.build_yard()),
        ("containers", lambda: I.build_containers()),
        ("gate", lambda: I.build_gate()),
        ("entry_landscape", lambda: I.build_entry_landscaping()),
        ("fields", lambda: I.build_field_details()),
        ("campus_grounds", lambda: C.build_campus_grounds()),
        ("buildings", lambda: C.build_buildings()),
    ]
    merged_all = []
    for name, fn in stage_defs:
        progress(f"building stage: {name}")
        t0 = time.time()
        parts = fn()
        progress(f"stage {name}: {len(parts)} raw objects in {time.time()-t0:.1f}s")
        objs = merge_stage(parts, "W_" + name)
        progress(f"stage {name}: merged in {time.time()-t0:.1f}s total")
        stages[name] = objs
        merged_all.extend(objs)
    # Final global merge by material (keeps total draw-call count low for WebGL).
    print(f"[world] final merge of {len(merged_all)} stage meshes")
    final_meshes = merge_stage(merged_all, "W")
    # count triangles
    tris = 0
    for ob in final_meshes:
        if ob.type == "MESH":
            ob.data.calc_loop_triangles()
            tris += len(ob.data.loop_triangles)
    print(f"[world] final meshes={len(final_meshes)} triangles={tris}")
    export_glb(MODELS / "world.glb", final_meshes)

    # ------------------------------------------------------------------ metadata
    meta = {
        "project": "寰愬窞娓『鍫ゆ渤浣滀笟鍖轰竴鏈?路 鏁板瓧杩愯惀涓灑",
        "coordinate_system": {
            "unit": "m",
            "x": "east along quay (site u)",
            "z": "three.js z = site v (inland positive, water at negative z)",
            "ground_y": 0.0,
            "road_y": B.ROAD_TOP,
            "rail_y": I.RAIL_TOP,
            "water_y": -1.40,
            "site_v_to_z": 1,
        },
        "quay": {"x0": I.QUAY_X0, "x1": I.QUAY_X1, "front_v": 0, "width_v": 40},
        "berths": [{"id": f"B{i+1}", "x": x, "v": 0, "ship_v": I.SHIP_V} for i, x in enumerate(I.BERTH_X)],
        "layberths": [{"id": f"L{i+1}", "x": x, "v": 0} for i, x in enumerate(I.LAYBERTH_X)],
        "ship": {"center_v": I.SHIP_V, "length": 72.0, "beam": 13.2, "water_y": -1.40, "model": "ship.glb"},
        "loaders": [
            {"id": f"L{i+1}", "home_x": I.LOADER_HOME_X[i], "rail_v": 15.0, "y": 0.145, "zones": zones, "model": "shiploader.glb"}
            for i, zones in enumerate((["B1", "B2", "B3"], ["B4", "B5"], ["B6", "B7"], ["B8", "B9"]))
        ],
        "loader_travel_x": [50.0, 1000.0],
        "stackers": [
            {"id": f"D{i+1}", "home_x": I.STACKER_HOME_X[i], "v": I.STACKER_BOUNDS[i], "y": I.STACKER_Y, "yards": [f"Y{2*i+1}", f"Y{2*i+2}"], "model": "stacker.glb"}
            for i in range(5)
        ],
        "stacker_travel_x": [50.0, 1000.0],
        "gantries": [
            {"id": f"G{i+1}", "home_x": x, "v": I.GANTRY_V, "y": I.GANTRY_Y, "model": "gantry.glb"}
            for i, x in enumerate(I.GANTRY_X)
        ],
        "gantry_travel_x": [760.0, 915.0],
        "container_yard": {"u0": I.CONTAINER_BLOCK[0], "u1": I.CONTAINER_BLOCK[1], "v0": I.CONTAINER_BLOCK[2], "v1": I.CONTAINER_BLOCK[3]},
        "yard": {
            "v0": I.YARD_V0,
            "v1": I.YARD_V1,
            "strip_width": I.STRIP_W,
            "strips": [
                {"id": f"Y{i+1}", "v0": I.STRIP_BOUNDS[i], "v1": I.STRIP_BOUNDS[i + 1], "v_mid": (I.STRIP_BOUNDS[i] + I.STRIP_BOUNDS[i + 1]) / 2}
                for i in range(I.YARD_STRIPS)
            ],
            "pile_blocks_u": I.PILE_U_BLOCKS,
        },
        "hoppers": [
            {"id": f"H{i+1}", "line_x": x, "lane_x": x - 16.0, "v": I.HOPPER_V, "line": f"P{i+1}"}
            for i, x in enumerate(I.LINE_X)
        ],
        "lines": [{"id": f"P{i+1}", "x": x, "conveyor_height": 13.0} for i, x in enumerate(I.LINE_X)],
        "rail": {
            "tracks_v": I.TRACKS,
            "use_track_v": I.TRAIN_TRACK_V,
            "dumper_x": I.DUMPER_X,
            "train_stop_center_x": I.TRAIN_STOP_X,
            "rail_y": I.RAIL_TOP,
            "train_model": "train.glb",
            "train_length": 90.1,
            "entry_west_x": -700.0,
            "exit_east_x": 1500.0,
        },
        "gate": {
            "v": I.GATE_V,
            "weigh_v": I.WEIGH_V,
            "lane_in_x": I.ENTRY_LANE_IN,
            "lane_out_x": I.ENTRY_LANE_OUT,
            "island_x": 652.5,
            "entry_road_v0": 1132.0,
            "entry_road_v1": 1450.0,
        },
        "workers": {
            "home": {"quay_office": [392.0, 49.0], "control_center": [1002.5, 900.5], "gate": [690.0, 1155.0], "station": [528.0, 786.0]},
        },
        "cameras": {
            "overview": {"pos": [1050, 470, -980], "target": [470, 0, 320]},
            "quay": {"pos": [350, 80, -205], "target": [440, 6, 28]},
            "yard": {"pos": [280, 250, -320], "target": [500, 0, 460]},
            "rail": {"pos": [80, 58, 745], "target": [520, 10, 774]},
            "gate": {"pos": [800, 48, 1310], "target": [650, 6, 1165]},
            "campus": {"pos": [1280, 210, 1390], "target": [820, 10, 970]},
            "containers": {"pos": [905, 120, 245], "target": [840, 5, 122]},
        },
    }
    out = ROOT / "src" / "config" / "world.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"[world] metadata written: {out}")

    # simple maintenance copy for quick inspection
    info = {
        "meshes": len(final_meshes),
        "triangles": tris,
        "materials": sorted({m.name for ob in final_meshes if ob.type == "MESH" for m in ob.data.materials if m}),
    }
    (ROOT / "assets" / "models" / "world_stats.json").write_text(json.dumps(info, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
    print("world done")



