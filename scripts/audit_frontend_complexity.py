#!/usr/bin/env python3
"""Prevent frontend complexity from growing on the three legacy-heavy AstroVip pages.

This is a ratchet, not the end-state target. The current ceilings are the audited
post-cleanup baseline. Future work must consolidate existing rules before adding
new style/script layers.
"""
from pathlib import Path
import re
import sys

BASELINES = {
    "index.html": {"styles": 104, "important": 2998, "css": 35, "scripts": 28},
    "oferte/index.html": {"styles": 83, "important": 2854, "css": 33, "scripts": 31},
    "puncte-mijlocii/index.html": {"styles": 54, "important": 1889, "css": 30, "scripts": 17},
}

IDEAL = {
    "styles": 10,
    "important": 300,
    "css": 12,
    "scripts": 15,
}

def metrics(text: str):
    return {
        "styles": len(re.findall(r"<style\b", text, re.I)),
        "important": len(re.findall(r"!important", text, re.I)),
        "css": len(re.findall(r"<link[^>]+rel=[\"']stylesheet[\"']", text, re.I)),
        "scripts": len(re.findall(r"<script\b", text, re.I)),
    }

errors = []
for name, ceiling in BASELINES.items():
    text = Path(name).read_text(encoding="utf-8", errors="ignore")
    found = metrics(text)
    print(f"{name}: " + ", ".join(f"{k}={v}" for k, v in found.items()))
    for key, limit in ceiling.items():
        if found[key] > limit:
            errors.append(
                f"{name}: {key} increased to {found[key]} (audited ceiling {limit}). "
                "Consolidate an existing layer before adding another."
            )
    debt = [f"{k} {found[k]}/{IDEAL[k]}" for k in IDEAL if found[k] > IDEAL[k]]
    if debt:
        print("  technical-debt target: " + "; ".join(debt))

if errors:
    print("\nFRONTEND COMPLEXITY RATC HET FAILED:")
    for error in errors:
        print(" - " + error)
    sys.exit(43)

print("Frontend complexity ratchet OK.")
