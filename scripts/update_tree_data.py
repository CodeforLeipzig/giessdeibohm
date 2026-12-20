#!/usr/bin/env python3
"""Download current tree data from Leipzig's OGC Features API and update
docs/geojsons/trees/ with alle.geojson (all trees) plus one file per district.

Usage:
    python3 scripts/update_tree_data.py
"""

import json
import re
import struct
import subprocess
import sys
from datetime import date
from pathlib import Path

API_URL = "https://geoserver.leipzig.de/geoserver/ogc/features/v1/collections/OpenData:Baeume/items"
OUTPUT_DIR = Path(__file__).resolve().parent.parent / "docs" / "geojsons" / "trees"
PAGE_LIMIT = 10000

UMLAUT_MAP = str.maketrans({"ä": "ae", "ö": "oe", "ü": "ue", "ß": "ss", "Ä": "Ae", "Ö": "Oe", "Ü": "Ue"})


def slugify(name: str) -> str:
    s = name.translate(UMLAUT_MAP).lower()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


def fetch_page(start_index: int) -> dict:
    url = f"{API_URL}?limit={PAGE_LIMIT}&startIndex={start_index}"
    result = subprocess.run(
        ["curl", "-sL", "--max-time", "300", "-H", "Accept: application/geo+json", url],
        capture_output=True, text=True, check=True,
    )
    return json.loads(result.stdout)


def fetch_all_features() -> list[dict]:
    all_features: list[dict] = []
    start = 0
    while True:
        page = fetch_page(start)
        features = page.get("features", [])
        if not features:
            break
        all_features.extend(features)
        returned = page.get("numberReturned", len(features))
        matched = page.get("numberMatched", 0)
        print(f"  fetched {len(all_features)} / {matched} features", flush=True)
        if len(all_features) >= matched or returned < PAGE_LIMIT:
            break
        start += returned
    return all_features


def transform_feature(f: dict) -> dict | None:
    props = f.get("properties", {})
    geom = f.get("geometry") or {}
    coords = geom.get("coordinates") or []
    if len(coords) < 2:
        return None
    ortsteil = props.get("ot")
    if not ortsteil:
        return None
    return {
        "type": "Feature",
        "properties": {
            "standortnr": props.get("baumnummer"),
            "strasse": props.get("strasse"),
            "ortsteil": ortsteil,
            "baumart_wi": props.get("ga_lang_wiss"),
            "baumart_de": props.get("ga_lang_deutsch"),
            "gattung": props.get("gattung"),
            "pflanzjahr": props.get("pflanzjahr"),
            "dat_abgabe": props.get("fme_tstamp"),
            "gebiet": props.get("gebiet"),
            "status_patenbaum": props.get("status_patenbaum"),
            "objectid": str(props.get("objectid", "")),
            "patenschaftsnummer": props.get("patenschaftsnummer") or "",
            "baumhoehe": props.get("baumhoehe"),
            "kr_durchm": props.get("kr_durchm"),
            "st_durchm": props.get("st_durchm"),
            "st_umfang": props.get("st_umfang"),
            "xcoord": coords[0],
            "ycoord": coords[1],
        },
        "geometry": {"type": "Point", "coordinates": [coords[0], coords[1]]},
    }


STRING_COLUMNS = ["standortnr", "strasse", "ortsteil", "baumart_wi", "baumart_de", "gattung", "dat_abgabe", "gebiet", "status_patenbaum", "objectid", "patenschaftsnummer"]
INT_COLUMNS = ["pflanzjahr", "baumhoehe", "kr_durchm", "st_durchm", "st_umfang"]


def write_binary(path: Path, features: list[dict]) -> None:
    """Write a columnar binary format with string interning.

    Layout (all little-endian):
      magic "TRB2" (4 bytes)
      count uint32
      per string column: table_size uint32, table entries (uint16 len + utf8), count * uint32 indices
      per int column: count * int32 (-1 = null)
      xcoord: count * float64
      ycoord: count * float64
    """
    count = len(features)
    buf = bytearray()
    buf += b"TRB2"
    buf += struct.pack("<I", count)

    for col in STRING_COLUMNS:
        table: list[str] = []
        index_map: dict[str, int] = {}
        indices = bytearray()
        for f in features:
            val = f["properties"].get(col)
            s = "" if val is None else str(val)
            idx = index_map.get(s)
            if idx is None:
                idx = len(table)
                index_map[s] = idx
                table.append(s)
            indices += struct.pack("<I", idx)
        buf += struct.pack("<I", len(table))
        for s in table:
            encoded = s.encode("utf-8")
            buf += struct.pack("<H", len(encoded))
            buf += encoded
        buf += indices

    for col in INT_COLUMNS:
        col_buf = bytearray()
        for f in features:
            v = f["properties"].get(col)
            col_buf += struct.pack("<i", int(v) if v is not None else -1)
        buf += col_buf

    for coord_col in ("xcoord", "ycoord"):
        coord_buf = bytearray()
        for f in features:
            coord_buf += struct.pack("<d", float(f["properties"][coord_col]))
        buf += coord_buf

    path.write_bytes(buf)
    print(f"  wrote {path.name}: {count} features, {len(buf) / 1024 / 1024:.1f} MB")


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    today = date.today().strftime("%Y%m%d")

    print(f"Downloading tree data from {API_URL} ...", flush=True)
    raw = fetch_all_features()
    print(f"Downloaded {len(raw)} features, transforming ...", flush=True)

    features = [t for f in raw if (t := transform_feature(f)) is not None]
    print(f"{len(features)} features after transform", flush=True)

    by_district: dict[str, list[dict]] = {}
    for f in features:
        slug = slugify(f["properties"]["ortsteil"])
        by_district.setdefault(slug, []).append(f)

    print(f"Writing alle.bin ({len(features)} features) ...")
    write_binary(OUTPUT_DIR / "alle.bin", features)

    print(f"Writing {len(by_district)} district files ...")
    for slug in sorted(by_district):
        write_binary(OUTPUT_DIR / f"{slug}.bin", by_district[slug])

    print("Done.")


if __name__ == "__main__":
    sys.exit(main())
