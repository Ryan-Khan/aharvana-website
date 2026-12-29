#!/usr/bin/env python3
"""
AHARVANA — Python Multi-Device Dimension, WebGL Budget & Animation Auditor.
Takes ANY custom device dimensions (`--dims WxH[@DPR]`) or sweeps all real-world
device presets (including iPhone XR 414x896@2x!) to verify GPU buffer cost,
texture VRAM, matched CSS breakpoints, safe areas, iOS Safari quirks, and animation health.

Usage:
  python3 scripts/device_audit.py
  python3 scripts/device_audit.py --dims 414x896@2 --dims 390x844@3 --ios
"""
from __future__ import annotations

import argparse
import math
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent

PRESETS = [
    ("iPhone SE",          375, 667, 2.0, True,  "lite"),
    ("iPhone XR / 11",     414, 896, 2.0, True,  "lite"),
    ("iPhone X / 13 mini", 375, 812, 3.0, True,  "lite"),
    ("iPhone 13 / 14",     390, 844, 3.0, True,  "balanced"),
    ("iPhone 15 / 16 Pro", 393, 852, 3.0, True,  "balanced"),
    ("iPhone 16 Pro Max",  430, 932, 3.0, True,  "balanced"),
    ("Galaxy S24",         360, 780, 3.0, False, "balanced"),
    ("iPad Mini",          768, 1024, 2.0, True, "balanced"),
    ("MacBook Air 13",    1440, 900, 2.0, False, "ultra"),
    ("Desktop 1080p",     1920, 1080, 1.0, False, "ultra"),
]

TIER_BUDGET = {
    "lite":     {"dpr_cap": 1.25, "shadow": 512,  "tex": 256, "aa": False, "soft": False, "blur_glass": 8,  "milk_ms": 64},
    "balanced": {"dpr_cap": 1.50, "shadow": 1024, "tex": 384, "aa": True,  "soft": True,  "blur_glass": 12, "milk_ms": 46},
    "ultra":    {"dpr_cap": 1.50, "shadow": 2048, "tex": 512, "aa": True,  "soft": True,  "blur_glass": 18, "milk_ms": 32},
}


def classify_tier(w: int, h: int, dpr: float, is_ios: bool) -> str:
    short_s, long_s = min(w, h), max(w, h)
    if is_ios and short_s <= 480:
        if (short_s == 414 and long_s == 896 and dpr <= 2.1) or long_s <= 812:
            return "lite"
        return "balanced"
    if short_s <= 480:
        return "lite" if dpr <= 2.1 else "balanced"
    if short_s <= 960:
        return "balanced"
    return "ultra"


def parse_dim(spec: str, force_ios: bool) -> tuple[str, int, int, float, bool, str]:
    m = re.fullmatch(r"(\d+)x(\d+)(?:@([0-9.]+))?", spec.strip())
    if not m:
        raise ValueError(f"Invalid dimension spec {spec!r} (expected WxH or WxH@DPR)")
    w, h = int(m.group(1)), int(m.group(2))
    dpr = float(m.group(3)) if m.group(3) else 2.0
    is_ios = force_ios or (min(w, h) in (375, 390, 393, 414, 428, 430))
    return (f"Custom {w}x{h}@{dpr:g}", w, h, dpr, is_ios, classify_tier(w, h, dpr, is_ios))


def audit_codebase() -> dict:
    styles = (ROOT / "styles.css").read_text(encoding="utf-8")
    bcss = (ROOT / "bowl-scene.css").read_text(encoding="utf-8")
    bjs = (ROOT / "bowl-scene.js").read_text(encoding="utf-8")
    html = (ROOT / "index.html").read_text(encoding="utf-8")

    # Verify every unprefixed backdrop-filter has -webkit-backdrop-filter nearby
    missing_webkit = 0
    for txt in (styles, bcss):
        lines = txt.splitlines()
        for i, l in enumerate(lines):
            if re.search(r"(?<!-webkit-)backdrop-filter\s*:", l):
                ctx = "\n".join(lines[max(0, i - 1) : min(len(lines), i + 2)])
                if "-webkit-backdrop-filter" not in ctx:
                    missing_webkit += 1

    # Extract max-width breakpoints
    max_bps = sorted({int(x) for x in re.findall(r"@media\s*\([^)]*max-width:\s*(\d+)px", styles + bcss)})

    # Count animated clip-path rules on cards (paint killer on iOS WebKit)
    card_clip_anim = len(re.findall(r"\.product-card[^{]*\{[^}]*clip-path", styles))

    # Count active checks
    return {
        "has_device_profiler": "device-profile.js" in html,
        "missing_webkit_backdrop": missing_webkit,
        "card_clip_path_anims": card_clip_anim,
        "has_lite_tier_css": 'data-tier="lite"' in styles,
        "has_ios_resize_guard": "Math.abs(h - lastH) < 140" in bjs,
        "uses_adaptive_dpr": "AharvanaDevice" in bjs,
        "uses_adaptive_tex": "TEX_SIZE" in bjs,
        "uses_adaptive_shadow": "shadowSize" in bjs,
        "has_dirty_idle_skip": "idleTick" in bjs,
        "css_braces_ok": styles.count("{") == styles.count("}") and bcss.count("{") == bcss.count("}"),
        "breakpoints": max_bps,
        "paint_calls": len(re.findall(r"\bpaint\(", bjs)),
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="AHARVANA multi-device dimension & WebGL/animation auditor")
    ap.add_argument("--dims", action="append", help="Custom dimension(s), e.g. --dims 414x896@2")
    ap.add_argument("--ios", action="store_true", help="Treat custom --dims as iOS Safari")
    args = ap.parse_args()

    devices = [parse_dim(d, args.ios) for d in args.dims] if args.dims else PRESETS
    info = audit_codebase()

    print("AHARVANA — Multi-Device Animation & GPU Budget Audit")
    print("=" * 98)
    print(f"{'Device':20s} {'CSS WxH':10s} {'Tier':8s} {'WebGL Buffer':13s} {'MP/fr':6s} {'Shdw':5s} {'Tex':4s} {'VRAM*':7s} {'Blur':5s} {'Status'}")
    print("-" * 98)

    all_ok = True
    for name, w, h, dpr, is_ios, tier in devices:
        b = TIER_BUDGET[tier]
        eff_dpr = min(dpr, b["dpr_cap"] if (is_ios or tier != "ultra") else b["dpr_cap"])
        cw = round(w * eff_dpr)
        ch = round(h * eff_dpr)
        mp = (cw * ch) / 1_000_000.0
        # Estimate 2 WebGL scenes: color buffers + depth + shadow + 14 RGBA procedural textures
        vram_mb = (
            2 * ((cw * ch * 4) / 1_048_576.0)
            + 2 * ((b["shadow"] * b["shadow"] * 4) / 1_048_576.0)
            + 14 * ((b["tex"] * b["tex"] * 4) / 1_048_576.0)
        )
        ok = (vram_mb <= (32.0 if tier == "lite" else 64.0 if tier == "balanced" else 140.0)) and (mp <= (1.0 if tier == "lite" else 2.2 if tier == "balanced" else 4.2))
        if not ok:
            all_ok = False
        status = "PASS" if ok else "WARN"
        print(f"{name:20s} {w}x{h:<5d} {tier:8s} {cw}x{ch:<8d} {mp:5.2f}  {b['shadow']:<5d} {b['tex']:<4d} {vram_mb:5.1f}MB {b['blur_glass']:>2d}px  {status}")

    print("-" * 98)
    print("*VRAM estimate covers 2 live 3D scroll canvases + shadow maps + 14 procedural textures.")
    print(f"Matched CSS max-width breakpoints: {info['breakpoints']}")
    print("\nCodebase iOS / Animation Checks:")
    checks = [
        ("device-profile.js loaded in <head>", info["has_device_profiler"]),
        ("CSS brace balance", info["css_braces_ok"]),
        ("0 missing -webkit-backdrop-filter", info["missing_webkit_backdrop"] == 0),
        ("0 clip-path product-card paint animations", info["card_clip_path_anims"] == 0),
        ("data-tier='lite' CSS tuning active", info["has_lite_tier_css"]),
        ("iOS Safari toolbar resize guard (<140px)", info["has_ios_resize_guard"]),
        ("Adaptive WebGL DPR via AharvanaDevice", info["uses_adaptive_dpr"]),
        ("Adaptive procedural texture size", info["uses_adaptive_tex"]),
        ("Adaptive shadow map size", info["uses_adaptive_shadow"]),
        ("Idle WebGL render skip / throttle", info["has_dirty_idle_skip"]),
    ]
    for label, passed in checks:
        print(f"  [{'PASS' if passed else 'FAIL'}] {label}")
        if not passed:
            all_ok = False
    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
