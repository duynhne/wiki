#!/usr/bin/env python3
"""Extract <svg> from wiki HTML line range, prefix ids, emit TSX inner (camelCase attrs)."""
from __future__ import annotations

import re
import sys
from pathlib import Path

# Common SVG/HTML attrs that need camelCase in JSX
_ATTR_MAP = {
    "clip-path": "clipPath",
    "clip-rule": "clipRule",
    "color-interpolation-filters": "colorInterpolationFilters",
    "fill-opacity": "fillOpacity",
    "fill-rule": "fillRule",
    "font-family": "fontFamily",
    "font-size": "fontSize",
    "font-weight": "fontWeight",
    "letter-spacing": "letterSpacing",
    "marker-end": "markerEnd",
    "marker-mid": "markerMid",
    "marker-start": "markerStart",
    "stroke-dasharray": "strokeDasharray",
    "stroke-dashoffset": "strokeDashoffset",
    "stroke-linecap": "strokeLinecap",
    "stroke-linejoin": "strokeLinejoin",
    "stroke-miterlimit": "strokeMiterlimit",
    "stroke-opacity": "strokeOpacity",
    "stroke-width": "strokeWidth",
    "text-anchor": "textAnchor",
    "text-decoration": "textDecoration",
    "alignment-baseline": "alignmentBaseline",
    "dominant-baseline": "dominantBaseline",
    "stop-color": "stopColor",
    "stop-opacity": "stopOpacity",
    "xlink:href": "xlinkHref",
    "xml:space": "xmlSpace",
    "shape-rendering": "shapeRendering",
    "stroke-width": "strokeWidth",
}


def extract_svg_block(html: str) -> str:
    m = re.search(r"<svg\b[^>]*>.*?</svg>", html, re.DOTALL | re.IGNORECASE)
    if not m:
        raise SystemExit("No <svg>...</svg> found in range")
    return m.group(0)


def prefix_ids(svg: str, prefix: str) -> str:
    """Prefix id= and url(#...) references."""

    def repl_id(m: re.Match) -> str:
        name = m.group(1)
        if name.startswith(prefix.rstrip("-")):
            return m.group(0)
        return f'id="{prefix}{name}"'

    svg = re.sub(r'id="([^"]+)"', repl_id, svg)

    def repl_url(m: re.Match) -> str:
        name = m.group(1)
        if name.startswith(prefix.rstrip("-")):
            return m.group(0)
        return f"url(#{prefix}{name})"

    svg = re.sub(r"url\(#([^)]+)\)", repl_url, svg)
    return svg


def html_attrs_to_jsx(svg: str) -> str:
    # Replace known kebab-case attrs on tags (heuristic: word-word before =)
    def fix_tag(tag: str) -> str:
        for k, v in _ATTR_MAP.items():
            tag = re.sub(rf"\b{k}=", f"{v}=", tag)
        return tag

    # Process each opening tag <...>
    parts = []
    pos = 0
    for m in re.finditer(r"<[^/!?][^>]*>", svg):
        parts.append(svg[pos : m.start()])
        tag = m.group(0)
        parts.append(fix_tag(tag))
        pos = m.end()
    parts.append(svg[pos:])
    return "".join(parts)


def strip_svg_wrapper(svg_block: str) -> tuple[str, str]:
    """Return (viewBox, inner content without outer <svg>)."""
    open_m = re.match(
        r"<svg\s+([^>]*?)>", svg_block[:2000], re.DOTALL | re.IGNORECASE
    )
    if not open_m:
        raise SystemExit("Malformed svg open tag")
    attrs = open_m.group(1)
    vb_m = re.search(r'viewBox="([^"]*)"', attrs)
    view_box = vb_m.group(1) if vb_m else "0 0 100 100"
    inner = re.sub(r"^<svg\s+[^>]*>", "", svg_block, count=1, flags=re.IGNORECASE)
    inner = re.sub(r"</svg>\s*$", "", inner, flags=re.IGNORECASE)
    return view_box, inner


def main() -> None:
    if len(sys.argv) < 5:
        print(
            "Usage: convert-wiki-svg-to-tsx.py <html-file> <start-line> <end-line> <id-prefix>",
            file=sys.stderr,
        )
        sys.exit(2)
    path = Path(sys.argv[1])
    start = int(sys.argv[2])
    end = int(sys.argv[3])
    prefix = sys.argv[4]
    lines = path.read_text(encoding="utf-8", errors="replace").splitlines()
    chunk = "\n".join(lines[start - 1 : end])
    svg_block = extract_svg_block(chunk)
    svg_block = prefix_ids(svg_block, prefix)
    view_box, inner = strip_svg_wrapper(svg_block)
    inner = html_attrs_to_jsx(inner)
    # Escape for TSX: lone } in text could break — rare in SVG
    print("VIEWBOX:", view_box)
    print("---INNER---")
    print(inner)


if __name__ == "__main__":
    main()
