#!/usr/bin/env python3
"""
PDF verifier for dsa_youtube_watch_plan.pdf using PyMuPDF (pymupdf).
Checks:
  - PDF opens cleanly and has > 0 pages
  - Readable text exists without replacement/garbled characters
  - Clickable URI annotations exist and match URLs in data/videos_data.js
"""

import json
import re
import subprocess
import sys
from pathlib import Path
import pymupdf

ROOT = Path(__file__).resolve().parent.parent
PDF_PATH = ROOT / "dsa_youtube_watch_plan.pdf"
VIDEOS_JS = ROOT / "data" / "videos_data.js"


def load_videos_data():
    if not VIDEOS_JS.exists():
        raise FileNotFoundError("Missing data/videos_data.js")
    script = (
        "const window = {}; const fs = require('fs');"
        f"eval(fs.readFileSync({json.dumps(str(VIDEOS_JS))}, 'utf8'));"
        "console.log(JSON.stringify(window.DSA_VIDEOS));"
    )
    proc = subprocess.run(
        ["node", "-e", script],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        encoding="utf-8",
    )
    if proc.returncode != 0:
        raise RuntimeError(f"Failed to load data/videos_data.js: {proc.stderr}")
    return json.loads(proc.stdout)


def main():
    errors = []
    if not PDF_PATH.exists():
        print(f"[FAIL] Missing PDF: {PDF_PATH}")
        sys.exit(1)

    try:
        videos = load_videos_data()
    except Exception as exc:
        print(f"[FAIL] {exc}")
        sys.exit(1)

    if not isinstance(videos, dict):
        print("[FAIL] data/videos_data.js: window.DSA_VIDEOS is missing or invalid")
        sys.exit(1)

    expected_urls = set()
    must_sec = 0
    if_sec = 0
    for pl in videos.get("playlists") or []:
        url = (pl.get("url") or "").strip()
        if url:
            expected_urls.add(url)
    for unit in videos.get("units") or []:
        for bucket in ("mustWatch", "ifTime"):
            for item in unit.get(bucket) or []:
                url = (item.get("url") or "").strip()
                if not re.match(r"^https://(www\.)?(youtube\.com|youtu\.be)/", url):
                    errors.append(f"data/videos_data.js: invalid YouTube URL {url!r} for {item.get('title')!r}")
                else:
                    expected_urls.add(url)
                sec = item.get("durationSec")
                if not isinstance(sec, (int, float)) or sec <= 0:
                    errors.append(f"data/videos_data.js: invalid durationSec {sec!r} for {item.get('title')!r}")
                else:
                    if bucket == "mustWatch":
                        must_sec += sec
                    else:
                        if_sec += sec

    if must_sec == 0:
        errors.append("data/videos_data.js: no mustWatch videos found")

    if videos.get("mustTotalSec") is not None and abs(videos["mustTotalSec"] - must_sec) > 1:
        errors.append(f"data/videos_data.js: mustTotalSec={videos['mustTotalSec']} != sum {must_sec}")
    if videos.get("ifTimeTotalSec") is not None and abs(videos["ifTimeTotalSec"] - if_sec) > 1:
        errors.append(f"data/videos_data.js: ifTimeTotalSec={videos['ifTimeTotalSec']} != sum {if_sec}")

    doc = pymupdf.open(str(PDF_PATH))
    if doc.page_count <= 0:
        errors.append("dsa_youtube_watch_plan.pdf has 0 pages")

    all_text = []
    pdf_uris = set()
    for pno in range(doc.page_count):
        page = doc[pno]
        txt = page.get_text("text") or ""
        all_text.append(txt)
        if "\ufffd" in txt:
            errors.append(f"dsa_youtube_watch_plan.pdf page {pno + 1}: contains replacement character U+FFFD")
        for link in page.get_links():
            uri = (link.get("uri") or "").strip()
            if uri:
                pdf_uris.add(uri)

    full_text = "\n".join(all_text)
    if len(full_text.strip()) < 200:
        errors.append("dsa_youtube_watch_plan.pdf has suspiciously little extracted text")

    for required_tok in ("21CSC201J", "57.80", "61", "1.0x", "1.5x"):
        if required_tok not in full_text:
            errors.append(f"dsa_youtube_watch_plan.pdf: missing expected header token {required_tok!r}")

    if not pdf_uris:
        errors.append("dsa_youtube_watch_plan.pdf: no clickable URI annotations found")

    missing_urls = sorted(u for u in expected_urls if u not in pdf_uris)
    if missing_urls:
        errors.append(
            f"dsa_youtube_watch_plan.pdf: {len(missing_urls)} URL(s) from data/videos_data.js missing as clickable PDF links (e.g. {missing_urls[:3]})"
        )

    if errors:
        print(f"[FAIL] verify_pdf.py found {len(errors)} error(s):")
        for e in errors:
            print(f"  - {e}")
        sys.exit(1)

    print(
        f"[PASS] verify_pdf.py: {doc.page_count} page(s), {len(pdf_uris)} clickable URI link(s), "
        f"all {len(expected_urls)} expected video/playlist URLs verified."
    )


if __name__ == "__main__":
    main()
