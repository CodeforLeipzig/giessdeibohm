#!/usr/bin/env python3
"""Download current tree data from Leipzig's OGC Features API and update
docs/geojsons/trees/ with alle.geojson (all trees) plus one file per district.

Usage:
    python3 scripts/update_tree_data.py
"""

import json
import re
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
            "xcoord": coords[0],
            "ycoord": coords[1],
        },
        "geometry": {"type": "Point", "coordinates": [coords[0], coords[1]]},
    }


def write_geojson(path: Path, features: list[dict], name: str) -> None:
    collection = {
        "type": "FeatureCollection",
        "name": name,
        "crs": {"type": "name", "properties": {"name": "urn:ogc:def:crs:OGC:1.3:CRS84"}},
        "features": features,
    }
    path.write_text(json.dumps(collection, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"  wrote {path.name}: {len(features)} features")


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

    print(f"Writing alle.geojson ({len(features)} features) ...")
    write_geojson(OUTPUT_DIR / "alle.geojson", features, today)

    print(f"Writing {len(by_district)} district files ...")
    for slug in sorted(by_district):
        write_geojson(OUTPUT_DIR / f"{slug}.geojson", by_district[slug], today)

    print("Done.")


if __name__ == "__main__":
    sys.exit(main())
