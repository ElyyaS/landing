#!/usr/bin/env python3
"""Generate mashhad-roads.json for the existing BranchMap roads.ts format.
Requires Python 3.9+; no third-party packages.
Usage: python generate_mashhad_roads.py --output mashhad-roads.json
"""
import argparse
import json
import math
import random
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

LAYERS = ("minor", "tertiary", "secondary", "primary", "highway", "water", "rail")
ENDPOINTS = (
    "https://overpass.private.coffee/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass-api.de/api/interpreter",
)
HIGHWAYS = {"motorway", "motorway_link", "trunk", "trunk_link"}
PRIMARY = {"primary", "primary_link"}
SECONDARY = {"secondary", "secondary_link"}
TERTIARY = {"tertiary", "tertiary_link"}
MINOR = {"residential", "living_street", "unclassified", "service", "pedestrian", "road",
         "track", "path", "footway", "cycleway", "steps"}

def category(tags):
    hw = tags.get("highway")
    if hw in HIGHWAYS: return "highway"
    if hw in PRIMARY: return "primary"
    if hw in SECONDARY: return "secondary"
    if hw in TERTIARY: return "tertiary"
    if hw in MINOR: return "minor"
    if tags.get("railway") in {"rail", "light_rail", "tram", "subway", "narrow_gauge"}: return "rail"
    if tags.get("waterway") in {"river", "stream", "canal", "drain", "ditch"}: return "water"
    return None

def request_tile(bbox, retries=2, timeout=35):
    south, west, north, east = bbox
    query = (
        '[out:json][timeout:150];('
        f'way["highway"]({south},{west},{north},{east});'
        f'way["railway"]({south},{west},{north},{east});'
        f'way["waterway"]({south},{west},{north},{east});'
        ');out geom;'
    )
    payload = urllib.parse.urlencode({"data": query}).encode()
    for attempt in range(retries):
        for endpoint in ENDPOINTS:
            try:
                req = urllib.request.Request(
                    endpoint, data=payload,
                    headers={"User-Agent": "MashhadBranchMapDataGenerator/1.0 (OSM attribution required)",
                             "Accept": "application/json"},
                )
                with urllib.request.urlopen(req, timeout=timeout) as resp:
                    data = json.load(resp)
                if not isinstance(data.get("elements"), list):
                    raise ValueError("Invalid Overpass response")
                return data["elements"]
            except (urllib.error.URLError, TimeoutError, ValueError, OSError) as exc:
                print(f"  {endpoint}: {type(exc).__name__}: {exc}", flush=True)
        delay = min(50, 5 * (2 ** attempt)) + random.random() * 2
        print(f"  Retrying in {delay:.1f}s...", flush=True)
        time.sleep(delay)
    raise RuntimeError("All Overpass endpoints failed. Retry later or reduce --tile-size.")

def clip_segment(x0, y0, x1, y1, xmax, ymax):
    dx, dy = x1-x0, y1-y0
    p = (-dx, dx, -dy, dy)
    q = (x0, xmax-x0, y0, ymax-y0)
    t0, t1 = 0.0, 1.0
    for pi, qi in zip(p, q):
        if pi == 0:
            if qi < 0: return None
        else:
            r = qi / pi
            if pi < 0: t0 = max(t0, r)
            else: t1 = min(t1, r)
            if t0 > t1: return None
    return ((x0+t0*dx, y0+t0*dy), (x0+t1*dx, y0+t1*dy))

def clipped_lines(points, xmax, ymax):
    current = []
    for a, b in zip(points, points[1:]):
        segment = clip_segment(*a, *b, xmax, ymax)
        if segment is None:
            if len(current) >= 2: yield current
            current = []
            continue
        start, end = segment
        if current and math.dist(current[-1], start) > 1e-5:
            if len(current) >= 2: yield current
            current = []
        if not current: current.append(start)
        current.append(end)
    if len(current) >= 2: yield current

def encode(points, scale):
    encoded = []
    last_x = last_y = 0
    for x, y in points:
        xi, yi = round(x * scale), round(y * scale)
        if encoded and xi == last_x and yi == last_y:
            continue
        encoded.extend((xi-last_x, yi-last_y))
        last_x, last_y = xi, yi
    return encoded if len(encoded) >= 4 else None

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--west", type=float, default=59.35)
    parser.add_argument("--south", type=float, default=36.15)
    parser.add_argument("--east", type=float, default=59.78)
    parser.add_argument("--north", type=float, default=36.46)
    parser.add_argument("--width", type=int, default=1000)
    parser.add_argument("--scale", type=int, default=10)
    parser.add_argument("--tile-size", type=float, default=0.10, help="Tile width/height in degrees")
    parser.add_argument("--output", default="mashhad-roads.json")
    parser.add_argument("--request-timeout", type=int, default=35)
    parser.add_argument("--retries", type=int, default=2)
    parser.add_argument("--cache-dir", default=".mashhad-tile-cache")
    args = parser.parse_args()
    if not (args.west < args.east and args.south < args.north):
        parser.error("Invalid bbox")
    if args.tile_size <= 0 or args.width <= 0 or args.scale <= 0 or args.request_timeout <= 0 or args.retries <= 0:
        parser.error("tile-size, width and scale must be positive")
    mid_lat = math.radians((args.south + args.north) / 2)
    height = round(args.width * (args.north - args.south) /
                   ((args.east - args.west) * math.cos(mid_lat)))
    nx = math.ceil((args.east-args.west) / args.tile_size)
    ny = math.ceil((args.north-args.south) / args.tile_size)
    ways = {}
    cache_dir = Path(args.cache_dir)
    cache_dir.mkdir(parents=True, exist_ok=True)
    print(f"Fetching {nx*ny} tiles; output world: {args.width}x{height}", flush=True)
    for iy in range(ny):
        for ix in range(nx):
            west = args.west + ix * args.tile_size
            east = min(args.east, west + args.tile_size)
            south = args.south + iy * args.tile_size
            north = min(args.north, south + args.tile_size)
            print(f"Tile {iy*nx+ix+1}/{nx*ny}: {west:.4f},{south:.4f} to {east:.4f},{north:.4f}", flush=True)
            tile_path = cache_dir / f"{args.west}_{args.south}_{args.east}_{args.north}_{args.tile_size}_{iy}_{ix}.json"
            if tile_path.exists():
                print("  Using cached tile", flush=True)
                elements = json.loads(tile_path.read_text(encoding="utf-8"))
            else:
                elements = request_tile((south, west, north, east), retries=args.retries, timeout=args.request_timeout)
                tile_path.write_text(json.dumps(elements, separators=(",", ":")), encoding="utf-8")
            for item in elements:
                if item.get("type") == "way" and item.get("geometry"):
                    ways[item["id"]] = item
            print(f"  Unique ways: {len(ways)}", flush=True)
            if not tile_path.exists(): time.sleep(0.4)
    layers = {name: [] for name in LAYERS}
    for way in ways.values():
        kind = category(way.get("tags", {}))
        if not kind: continue
        points = [
            ((node["lon"]-args.west)/(args.east-args.west)*args.width,
             (args.north-node["lat"])/(args.north-args.south)*height)
            for node in way["geometry"]
        ]
        for line in clipped_lines(points, args.width, height):
            encoded = encode(line, args.scale)
            if encoded: layers[kind].append(encoded)
    output = {
        "source": "© OpenStreetMap contributors (ODbL)",
        "bbox": [args.west, args.south, args.east, args.north],
        "width": args.width,
        "height": height,
        "scale": args.scale,
        "layers": layers,
    }
    dest = Path(args.output)
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(output, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(f"Saved {dest.resolve()} ({dest.stat().st_size:,} bytes)")
    for name in LAYERS: print(f"  {name}: {len(layers[name]):,} paths")
    print("Update data.ts BBOX to exactly match JSON bbox before using this file.")

if __name__ == "__main__":
    main()
