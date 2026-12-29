#!/usr/bin/env python3
"""
AHARVANA — Python Multi-Device Dimension, WebGL Budget & Animation Auditor (4-Tier Edition).
Sweeps 14 real-world devices across ALL tiers (micro budget Android -> lite iPhone XR ->
mid-range Snapdragon -> 120 Hz flagships -> iPad -> Desktop) OR accepts custom `--dims WxH[@DPR]`.
"""
from __future__ import annotations

import argparse
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent

PRESETS = [
    ("Redmi A3 (2GB Go)",  360, 800, 2.0, False, "micro"),
    ("Galaxy A14 (3GB)",   360, 800, 2.25, False, "lite"),
    ("iPhone SE",          375, 667, 2.0, True,  "lite"),
    ("iPhone XR / 11",     414, 896, 2.0, True,  "lite"),
    ("iPhone X / 13 mini", 375, 812, 3.0, True,  "lite"),
    ("Pixel 7a / Nord CE", 412, 915, 2.6, False, "balanced"),
    ("iPhone 13 / 14",     390, 844, 3.0, True,  "balanced"),
    ("iPhone 15 / 16 Pro", 393, 852, 3.0, True,  "balanced"),
    ("iPhone 16 Pro Max",  430, 932, 3.0, True,  "balanced"),
    ("Galaxy S24",         360, 780, 3.0, False, "balanced"),
    ("Galaxy S24 Ultra",   412, 915, 3.5, False, "balanced"),
    ("iPad Mini",          768, 1024, 2.0, True, "balanced"),
    ("MacBook Air 13",    1440, 900, 2.0, False, "ultra"),
    ("Desktop 1080p",     1920, 1080, 1.0, False, "ultra"),
]

TIER_BUDGET = {
    "micro":    {"dpr_cap": 1.00, "shadow": 0,    "tex": 192, "blur": 0,  "max_vram": 14.0, "max_mp": 0.45},
    "lite":     {"dpr_cap": 1.25, "shadow": 512,  "tex": 256, "blur": 8,  "max_vram": 28.0, "max_mp": 0.90},
    "balanced": {"dpr_cap": 1.55, "shadow": 1024, "tex": 384, "blur": 12, "max_vram": 56.0, "max_mp": 2.20},
    "ultra":    {"dpr_cap": 1.50, "shadow": 2048, "tex": 512, "blur": 18, "max_vram": 110.0, "max_mp": 3.50},
}


def classify_tier(w: int, h: int, dpr: float, is_ios: bool, ram: float, cores: int) -> str:
    short_s, long_s = min(w, h), max(w, h)
    if ram and ram <= 2.1 or (cores and cores <= 2):
        return "micro"
    if is_ios and short_s <= 480:
        if (short_s == 414 and long_s == 896 and dpr <= 2.1) or long_s <= 812:
            return "lite"
        return "balanced"
    if short_s <= 480:
        if (ram and ram <= 4.1) or (cores and cores <= 4) or dpr <= 2.1:
            return "lite"
        return "balanced"
    if short_s <= 960:
        return "lite" if (ram and ram <= 3.0) else "balanced"
    return "ultra"


def parse_dim(spec: str, force_ios: bool, ram: float, cores: int):
    m = re.fullmatch(r"(\d+)x(\d+)(?:@([0-9.]+))?", spec.strip())
    if not m:
        raise ValueError(f"Invalid spec {spec!r} (use WxH or WxH@DPR)")
    w, h = int(m.group(1)), int(m.group(2))
    dpr = float(m.group(3)) if m.group(3) else 2.0
    is_ios = force_ios or (min(w, h) in (375, 390, 393, 414, 428, 430))
    return (f"Custom {w}x{h}@{dpr:g}", w, h, dpr, is_ios, classify_tier(w, h, dpr, is_ios, ram, cores))


def main() -> int:
    ap = argparse.ArgumentParser(description="AHARVANA 4-tier device auditor")
    ap.add_argument("--dims", action="append", help="Custom WxH[@DPR]")
    ap.add_argument("--ios", action="store_true")
    ap.add_argument("--ram", type=float, default=0.0, help="Device RAM in GB")
    ap.add_argument("--cores", type=int, default=0, help="CPU cores")
    args = ap.parse_args()

    devices = [parse_dim(d, args.ios, args.ram, args.cores) for d in args.dims] if args.dims else PRESETS
    styles = (ROOT / "styles.css").read_text(encoding="utf-8")
    bcss = (ROOT / "bowl-scene.css").read_text(encoding="utf-8")
    bjs = (ROOT / "bowl-scene.js").read_text(encoding="utf-8")
    dp = (ROOT / "device-profile.js").read_text(encoding="utf-8")
    html = (ROOT / "index.html").read_text(encoding="utf-8")

    print("AHARVANA — 4-Tier All-Device Audit (Budget -> Mid -> Flagship -> Desktop)")
    print("=" * 102)
    print(f"{'Device':22s} {'CSS WxH':10s} {'Tier':9s} {'WebGL Buffer':13s} {'MP/fr':6s} {'Shdw':5s} {'Tex':4s} {'VRAM*':7s} {'Blur':5s} {'Status'}")
    print("-" * 102)
    all_ok = True
    for name, w, h, dpr, is_ios, tier in devices:
        b = TIER_BUDGET[tier]
        cap = 1.25 if (is_ios and tier == "lite") else (1.50 if (is_ios and tier == "balanced") else b["dpr_cap"])
        eff_dpr = min(dpr, cap)
        cw, ch = round(w * eff_dpr), round(h * eff_dpr)
        mp = (cw * ch) / 1_000_000.0
        vram = (
            2 * ((cw * ch * 4) / 1_048_576.0)
            + 2 * ((b["shadow"] * b["shadow"] * 4) / 1_048_576.0)
            + 14 * ((b["tex"] * b["tex"] * 4) / 1_048_576.0)
        )
        ok = vram <= b["max_vram"] and mp <= b["max_mp"]
        all_ok = all_ok and ok
        print(f"{name:22s} {w}x{h:<5d} {tier:9s} {cw}x{ch:<8d} {mp:5.2f}  {b['shadow']:<5d} {b['tex']:<4d} {vram:5.1f}MB {b['blur']:>2d}px  {'PASS' if ok else 'WARN'}")

    print("-" * 102)
    checks = [
        ("4 tiers (micro/lite/balanced/ultra)", all(t in dp for t in ("micro", "lite", "balanced", "ultra"))),
        ("WEBGL_debug_renderer_info GPU detect", "WEBGL_debug_renderer_info" in dp),
        ("Network Save-Data / 2G detection", "saveData" in dp),
        ("Live FPS thermal downshift governor", "downshift" in bjs and "avgMs > 29" in bjs),
        ("micro zero-blur CSS fallback", 'data-tier="micro"' in styles and "backdrop-filter: none" in styles),
        ("lite iPhone XR CSS tuning", 'data-tier="lite"' in styles),
        ("device-profile.js in <head>", "device-profile.js" in html),
        ("CSS braces balanced", styles.count("{") == styles.count("}") and bcss.count("{") == bcss.count("}")),
    ]
    print("\nCodebase Checks:")
    for label, passed in checks:
        print(f"  [{'PASS' if passed else 'FAIL'}] {label}")
        all_ok = all_ok and passed
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
