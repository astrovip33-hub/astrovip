#!/usr/bin/env python3
"""Remove legacy hero preloads that compete with the actual responsive hero."""
from pathlib import Path
import re

path = Path("index.html")
html = path.read_text(encoding="utf-8")
pattern = re.compile(r'<link rel="preload" as="image" imagesrcset="/assets/astrovip-hero-(?:mobile-clean-cards|lux-clean-20260922)[^>]*\/>')
updated, count = pattern.subn("", html)
if count:
    path.write_text(updated, encoding="utf-8")
print(f"Removed {count} obsolete hero preloads")

# Keep the current observatory portrait as the only Hero image preload.
# Leave other Hero variants untouched instead of guessing their LCP resource.
hero = re.search(r'<section\b[^>]*\bid="astrovip-hero"[^>]*>.*?</section>', updated, re.S)
if hero:
    portrait = re.search(r'<img\b[^>]*\bsrc="(/assets/1000043152\.png)"[^>]*>', hero.group())
    if portrait:
        legacy = re.compile(r'<link rel="preload" as="image" href="/assets/(?:astrovip-hero-mobile-aprobat-20261112\.webp|astrovip-hero-no-baked-buttons-20261111-optimized\.webp)[^"]*"[^>]*>')
        updated = legacy.sub("", updated)
        preload = '<link rel="preload" as="image" href="/assets/1000043152.png" fetchpriority="high">'
        if preload not in updated:
            updated = updated.replace("</head>", preload + "\n</head>", 1)
        if updated != html:
            path.write_text(updated, encoding="utf-8")
