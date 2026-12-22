#!/usr/bin/env python3
"""scripts/build.py - Asset Verification & Hash Checker for niranjanpotter.github.io.

Validates minified hub & diagram bundles, computes SHA-256 hashes, and verifies
that all topic pages reference diagrams.min.css cleanly.
"""
from __future__ import annotations

import hashlib
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
REQUIRED_ASSETS = [
    ROOT_DIR / "assets" / "css" / "hub.min.css",
    ROOT_DIR / "assets" / "js" / "hub.min.js",
    ROOT_DIR / "assets" / "css" / "diagrams.min.css",
    ROOT_DIR / "assets" / "js" / "diagrams.min.js",
]


def sha256_short(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()[:10]


def main() -> int:
    missing = [p for p in REQUIRED_ASSETS if not p.exists()]
    if missing:
        for p in missing:
            print(f"ERROR: Missing required minified asset: {p.relative_to(ROOT_DIR)}")
        return 1

    for p in REQUIRED_ASSETS:
        print(f"{p.name:18s}: {p.stat().st_size:,} bytes (sha256: {sha256_short(p)})")

    unmin_topics = []
    for tf in sorted((ROOT_DIR / "topics").glob("*.html")):
        txt = tf.read_text(encoding="utf-8", errors="ignore")
        if "../assets/css/diagrams.css" in txt:
            unmin_topics.append(tf.name)

    if unmin_topics:
        print(f"WARNING: {len(unmin_topics)} topic pages still use unminified diagrams.css")
        return 1

    print(f"Check passed across {len(list((ROOT_DIR / 'topics').glob('*.html')))} topic pages.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
