#!/usr/bin/env python3
"""Embed the cafe photos into the published single-file site.

The site is published from the repository root (Settings > Pages > Deploy from
a branch > main > /(root)), so the root index.html has to render correctly at
any URL depth: https://user.github.io/tytcafe/, https://tytcafe.com/ and even
when opened straight from disk.

Historically the compiled index.html asked the browser for absolute paths such
as "/images/hero-drinks.jpg". On a GitHub Pages *project* site that resolves to
https://user.github.io/images/hero-drinks.jpg, which does not exist, so every
photo on the live site 404'd.

This script replaces every photo reference inside the published index.html with
an inline data URI, so the page no longer depends on where it is hosted.

The compiled bundle resolves every photo through asset(), which already checks
`globalThis.__TYT_EMBEDDED_ASSETS__` before it builds a URL. So the fix is to
inject that lookup table (one copy per photo) into the page. The script is
idempotent: running it again replaces the table it wrote last time.

Usage (from the repository root):
    python3 scripts/embed-images.py                 # rewrite ./index.html in place
    python3 scripts/embed-images.py --check         # verify only, exit 1 if any photo is external
    python3 scripts/embed-images.py --source public/images --target index.html

Originals in public/images/ are never modified. Photos are re-encoded into
display-sized copies before embedding to keep the page weight down.
"""

from __future__ import annotations

import argparse
import base64
import io
import re
import sys
from pathlib import Path

# Longest edge (px) for the embedded copy of each photo.
# Photos shown large get more pixels; menu cards and the gallery strip are small.
SIZE_HINTS = {
    "hero-drinks.jpg": 1100,   # hero + gallery + tray thumbnails
    "cafe-interior.jpg": 1100, # "our story" feature image
}
DEFAULT_EDGE = 800

REF_RE = re.compile(r'"/images/([A-Za-z0-9._-]+\.(?:jpe?g|png|webp))"')


def encode(path: Path, edge: int, quality: int) -> str:
    """Return a base64 data URI for `path`, downscaled to `edge` px (longest side)."""
    raw = path.read_bytes()
    try:
        from PIL import Image  # Pillow is optional; fall back to the original bytes
    except ImportError:
        return "data:image/jpeg;base64," + base64.b64encode(raw).decode("ascii")

    with Image.open(io.BytesIO(raw)) as img:
        img.load()
        out = img.convert("RGB")
        scale = edge / max(out.size)
        if scale < 1:
            out = out.resize(
                (round(out.width * scale), round(out.height * scale)),
                Image.LANCZOS,
            )
        buf = io.BytesIO()
        out.save(buf, "JPEG", quality=quality, optimize=True, progressive=True)
        data = buf.getvalue()

    # Keep whichever is smaller, the re-encode or the untouched original.
    if len(data) >= len(raw):
        data = raw
    return "data:image/jpeg;base64," + base64.b64encode(data).decode("ascii")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--source", default="public/images", help="folder holding the original photos")
    ap.add_argument("--target", default="index.html", help="compiled site to rewrite")
    ap.add_argument("--quality", type=int, default=80, help="JPEG quality for embedded copies")
    ap.add_argument("--check", action="store_true", help="only report external photo references")
    args = ap.parse_args()

    source = Path(args.source)
    target = Path(args.target)
    if not target.is_file():
        print(f"error: {target} not found", file=sys.stderr)
        return 2

    html = target.read_text(encoding="utf-8")
    names = sorted(set(REF_RE.findall(html)))
    missing = [n for n in names if not (source / n).is_file()]

    if args.check:
        embedded = set(re.findall(r'"(/images/[A-Za-z0-9._-]+)"\s*:', html))
        print(f"{target}: {len(names)} photo reference(s), {len(embedded)} embedded, {len(missing)} unresolved source file(s)")
        bad = 0
        for name in names:
            key = f"/images/{name}"
            if key in embedded:
                state = "embedded"
            elif name in missing:
                state, bad = f"BROKEN (no file in {source})", bad + 1
            else:
                state, bad = "external URL (will 404 on a project site)", bad + 1
            print(f"  {key:34s} {state}")
        return 1 if bad else 0

    if missing:
        print("error: no source photo for:", ", ".join(missing), file=sys.stderr)
        return 1

    entries = []
    total = 0
    for name in names:
        uri = encode(source / name, SIZE_HINTS.get(name, DEFAULT_EDGE), args.quality)
        payload_kb = (len(uri) - len("data:image/jpeg;base64,")) * 3 / 4 / 1024
        total += len(uri)
        refs = html.count(f'"/images/{name}"')
        entries.append(f'"/images/{name}":"{uri}"')
        print(f"  embedded {name:20s} {payload_kb:6.0f} KB -> {refs} reference(s) resolve through it")

    table = (
        '<script id="tyt-embedded-assets">'
        "globalThis.__TYT_EMBEDDED_ASSETS__=Object.assign("
        "globalThis.__TYT_EMBEDDED_ASSETS__||{},{" + ",".join(entries) + "});"
        "</script>"
    )

    # Drop the table this script injected on an earlier run, then insert the fresh one
    # before the first <script> tag so it is defined before the app bundle runs.
    html = re.sub(r'<script id="tyt-embedded-assets">.*?</script>', "", html, flags=re.S)
    anchor = html.find("<script")
    if anchor == -1:
        print("error: no <script> tag found in", target, file=sys.stderr)
        return 1
    html = html[:anchor] + table + html[anchor:]

    target.write_text(html, encoding="utf-8")
    print(f"rewrote {target} ({total / 1024 / 1024:.2f} MB of embedded photos, shared by all references)")

    # The "/images/..." strings stay in the bundle on purpose: they are the lookup
    # keys. What matters is that every one of them has a data URI behind it.
    table_keys = set(re.findall(r'"(/images/[A-Za-z0-9._-]+)"\s*:', html))
    unresolved = sorted({f"/images/{n}" for n in REF_RE.findall(html)} - table_keys)
    if unresolved:
        print("error: no embedded copy for:", ", ".join(unresolved), file=sys.stderr)
        return 1
    print(f"all {len(table_keys)} photos resolve from inside {target}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
