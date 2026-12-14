"""Generate seamless PBR-ish textures for the port scene.

Run: python tools/make_textures.py
All outputs are 512x512 PNGs under assets/textures/.
"""
from __future__ import annotations

import math
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "textures"
OUT.mkdir(parents=True, exist_ok=True)
RNG = np.random.default_rng(20261214)


def periodic_noise(size: int, sigma: float, seed: int | None = None) -> np.ndarray:
    """Tileable gaussian-filtered noise, normalized to 0..1."""
    rng = np.random.default_rng(seed) if seed is not None else RNG
    noise = rng.normal(0, 1, (size, size))
    fy = np.fft.fftfreq(size)[:, None]
    fx = np.fft.fftfreq(size)[None, :]
    filt = np.exp(-2 * (math.pi * sigma) ** 2 * (fx**2 + fy**2))
    out = np.fft.ifft2(np.fft.fft2(noise) * filt).real
    out -= out.min()
    out /= max(out.max(), 1e-9)
    return out


def fbm(size: int, sigmas: list[float], weights: list[float], seed: int) -> np.ndarray:
    acc = np.zeros((size, size))
    for i, (s, w) in enumerate(zip(sigmas, weights)):
        acc += periodic_noise(size, s, seed + i * 37) * w
    acc -= acc.min()
    acc /= max(acc.max(), 1e-9)
    return acc


def save_rgb(name: str, arr: np.ndarray) -> None:
    arr = np.clip(arr, 0, 255).astype(np.uint8)
    Image.fromarray(arr, "RGB").save(OUT / name, optimize=True)


def save_gray(name: str, arr: np.ndarray) -> None:
    arr = np.clip(arr, 0, 255).astype(np.uint8)
    Image.fromarray(arr, "L").save(OUT / name, optimize=True)


def normal_from_height(height: np.ndarray, strength: float) -> np.ndarray:
    h = height.astype(np.float64) / 255.0
    dx = (np.roll(h, -1, axis=1) - np.roll(h, 1, axis=1)) * strength
    dy = (np.roll(h, -1, axis=0) - np.roll(h, 1, axis=0)) * strength
    nx, ny, nz = -dx, dy, np.ones_like(dx)
    ln = np.sqrt(nx * nx + ny * ny + nz * nz)
    n = np.stack([(nx / ln) * 0.5 + 0.5, (ny / ln) * 0.5 + 0.5, (nz / ln) * 0.5 + 0.5], axis=-1) * 255
    return n


def grain(size: int, amount: float, seed: int) -> np.ndarray:
    rng = np.random.default_rng(seed)
    return rng.normal(0, amount, (size, size))


def make_asphalt() -> None:
    s = 512
    base = fbm(s, [40, 12, 3], [0.55, 0.3, 0.15], 11) * 34 + 19
    fine = grain(s, 7, 12) + grain(s, 3, 13)
    agg = (periodic_noise(s, 2.2, 14) > 0.71).astype(float) * 28
    arr = np.stack([base + fine + agg * 0.85, base + fine + agg * 0.9, base + fine + agg], -1)
    save_rgb("asphalt.png", arr)
    height = 120 + base * 0.8 + grain(s, 20, 15) * 0.5 + agg * 2
    save_rgb("asphalt_normal.png", normal_from_height(height, 1.8))


def make_concrete() -> None:
    s = 512
    base = 118 + (fbm(s, [60, 18, 5], [0.55, 0.3, 0.15], 21) - 0.5) * 48
    streak = np.zeros((s, s))
    rng = np.random.default_rng(22)
    for _ in range(18):
        x = rng.integers(0, s)
        w = rng.integers(2, 12)
        a = rng.uniform(4, 16)
        streak[:, max(0, x - w): min(s, x + w)] -= a
    base += streak + grain(s, 4.5, 23)
    joints = np.ones((s, s))
    joints[::128, :] = 0.72
    joints[:, ::128] = 0.72
    base *= joints
    arr = np.stack([base * 0.97, base * 1.0, base * 0.98], -1)
    save_rgb("concrete.png", arr)
    height = 140 + (fbm(s, [20, 6, 2], [0.5, 0.3, 0.2], 24) - 0.5) * 60 + grain(s, 12, 25)
    save_rgb("concrete_normal.png", normal_from_height(height, 1.6))


def make_paving() -> None:
    s = 512
    base = 138 + (fbm(s, [30, 10], [0.7, 0.3], 31) - 0.5) * 28
    joints = np.ones((s, s))
    joints[::64, :] *= 0.78
    joints[:, ::64] *= 0.78
    base *= joints
    arr = np.stack([base * 1.01, base * 1.01, base * 0.98], -1) + grain(s, 3, 32)[..., None]
    save_rgb("paving.png", arr)


def make_yard() -> None:
    s = 512
    base = 50 + (fbm(s, [35, 8, 2.5], [0.5, 0.3, 0.2], 41) - 0.5) * 34
    fine = grain(s, 5, 42)
    arr = np.stack([base + fine + 4, base + fine + 2, base + fine], -1)
    save_rgb("yard_ground.png", arr)


def make_coal() -> None:
    s = 512
    base = 23 + (fbm(s, [18, 5, 1.6], [0.45, 0.32, 0.23], 51) - 0.5) * 22
    fine = grain(s, 5.5, 52)
    chunks = (periodic_noise(s, 1.5, 53) > 0.68).astype(float)
    glint = chunks * (periodic_noise(s, 0.8, 54) > 0.45) * 26
    arr = np.stack([base + fine - chunks * 5 + glint * 0.75, base + fine - chunks * 5 + glint * 0.82, base + fine - chunks * 4 + glint], -1)
    save_rgb("coal.png", arr)


def make_corrugated() -> None:
    s = 512
    x = np.arange(s)[None, :]
    rib = 0.5 + 0.5 * np.sin(x / s * math.pi * 2 * 16)
    fine = grain(s, 3.3, 61)
    v = 158 + 80 * rib + fine
    v = np.broadcast_to(v, (s, s))
    save_gray("corrugated.png", v)
    height = 80 + rib * 100 + grain(s, 8, 62)
    save_rgb("corrugated_normal.png", normal_from_height(np.broadcast_to(height, (s, s)), 2.8))


def make_roof() -> None:
    s = 512
    x = np.arange(s)[None, :]
    seam = np.where(x % 64 < 3, 0.55, 1.0)
    v = (150 + (fbm(s, [40, 7], [0.6, 0.4], 71) - 0.5) * 30) * seam
    v = np.broadcast_to(v, (s, s)) + grain(s, 2.5, 72)
    save_gray("roof_metal.png", v)


def make_ballast() -> None:
    s = 512
    base = 72 + (fbm(s, [24, 8, 2], [0.4, 0.3, 0.3], 81) - 0.5) * 40
    rng = np.random.default_rng(82)
    stones = rng.normal(0, 1, (s, s))
    stones = (stones > 0.3) * 25
    arr = np.stack([base + grain(s, 6, 83) + stones * 1.05, base * 0.92 + grain(s, 5, 84) + stones, base * 0.82 + grain(s, 5, 85) + stones * 0.9], -1)
    save_rgb("ballast.png", arr)
    height = 120 + (periodic_noise(s, 2.2, 86) - 0.5) * 110 + grain(s, 15, 87)
    save_rgb("ballast_normal.png", normal_from_height(height, 3.0))


def make_grass() -> None:
    s = 512
    base = fbm(s, [50, 14, 4, 1.5], [0.35, 0.3, 0.2, 0.15], 91)
    arr = np.stack([46 + base * 38, 83 + base * 55, 36 + base * 26], -1) + grain(s, 5, 92)[..., None]
    save_rgb("grass.png", arr)


def make_farmland() -> None:
    s = 512
    rows = (np.sin(np.arange(s)[:, None] / s * math.pi * 2 * 22) * 0.5 + 0.5)
    base = fbm(s, [60, 20, 6], [0.5, 0.3, 0.2], 101)
    row_v = rows * 26
    arr = np.stack([62 + base * 34 + row_v, 88 + base * 46 + row_v * 1.1, 42 + base * 26 + row_v * 0.6], -1)
    save_rgb("farmland.png", arr)


def make_water_normal() -> None:
    s = 512
    h = fbm(s, [20, 8, 3, 1.2], [0.55, 0.25, 0.13, 0.07], 111)
    fine = grain(s, 8, 112)
    # periodic FFT noise is seamless; the grain is small enough that wrap edges are invisible.
    height = (h * 255 + fine)
    n = normal_from_height(height, 6.0)
    save_rgb("water_normal.png", n)


def make_container_side() -> None:
    s = 512
    x = np.arange(s)[None, :]
    rib = 0.5 + 0.5 * np.sin(x / s * math.pi * 2 * 24)
    v = 188 + 38 * rib
    v = np.broadcast_to(v, (s, s))
    img = Image.fromarray(np.clip(v, 0, 255).astype(np.uint8), "L").convert("RGB")
    # add simple welded panel rails
    d = ImageDraw.Draw(img)
    d.rectangle([0, 0, s - 1, s - 1], outline=(120, 120, 120), width=10)
    d.line([0, 52, s, 52], fill=(130, 130, 130), width=5)
    d.line([0, s - 52, s, s - 52], fill=(130, 130, 130), width=5)
    img.save(OUT / "container_side.png", optimize=True)


def make_fence_alpha() -> None:
    s = 256
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    for x in range(0, s, 16):
        d.rectangle([x, 0, x + 3, s], fill=(185, 190, 196, 255))
    for y in range(0, s, 32):
        d.rectangle([0, y, s, y + 3], fill=(185, 190, 196, 255))
    img.save(OUT / "fence_alpha.png", optimize=True)


def tint_from_gray(src_name: str, dst_name: str, color: tuple[int, int, int], gain: float = 1.0) -> None:
    img = Image.open(OUT / src_name).convert("L")
    arr = np.asarray(img, dtype=np.float32) / 255.0
    rgb = np.stack([np.clip(arr * gain * color[0], 0, 255), np.clip(arr * gain * color[1], 0, 255), np.clip(arr * gain * color[2], 0, 255)], -1)
    Image.fromarray(rgb.astype(np.uint8), "RGB").save(OUT / dst_name, optimize=True)


def make_tinted_variants() -> None:
    cladding = {
        "white": (226, 230, 231),
        "light": (186, 194, 199),
        "grey": (115, 127, 135),
        "dark": (47, 56, 63),
        "blue": (44, 101, 147),
        "orange": (213, 103, 36),
    }
    for name, color in cladding.items():
        tint_from_gray("corrugated.png", f"cladding_{name}.png", color, 1.08)
    roofs = {
        "blue": (39, 82, 122),
        "blue_light": (57, 110, 153),
        "grey": (108, 122, 132),
        "white": (203, 210, 214),
        "green": (47, 100, 89),
    }
    for name, color in roofs.items():
        tint_from_gray("roof_metal.png", f"roof_{name}.png", color, 1.08)
    containers = {
        "blue": (30, 87, 137),
        "red": (151, 44, 36),
        "orange": (209, 100, 24),
        "green": (36, 104, 77),
        "grey": (128, 137, 143),
        "white": (216, 216, 208),
        "brown": (121, 84, 57),
    }
    for name, color in containers.items():
        tint_from_gray("container_side.png", f"container_{name}.png", color, 1.0)
    tint_from_gray("concrete.png", "concrete_light.png", (214, 216, 212), 1.0)
    tint_from_gray("concrete.png", "concrete_warm.png", (208, 197, 173), 1.0)


def main() -> None:
    make_asphalt()
    make_concrete()
    make_paving()
    make_yard()
    make_coal()
    make_corrugated()
    make_roof()
    make_ballast()
    make_grass()
    make_farmland()
    make_water_normal()
    make_container_side()
    make_fence_alpha()
    make_tinted_variants()
    print("textures written to", OUT)


if __name__ == "__main__":
    main()
