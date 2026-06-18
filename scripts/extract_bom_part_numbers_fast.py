from __future__ import annotations

import json
import re
import sys
from pathlib import Path


PATTERNS = (
    re.compile(r"\(Bom\s*Data\s*Run\s*Auto\)-(.+?)(?:\s*\(|\.xlsx$)", re.IGNORECASE),
    re.compile(r"All\s*BOM\s+(.+?)\.xlsx$", re.IGNORECASE),
)

TOKEN_PATTERN = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._/#()\-]{2,}$")
STOP_WORDS = {"bom", "bomdata", "all", "month", "format", "update", "rotary", "sheet", "roll", "packaging", "pcs", "pc"}
STOP_SUBSTRINGS = ("bom", "format", "month", "temporary", "rows(", "update")


def is_date_token(value: str) -> bool:
    if not re.fullmatch(r"\d{8}", value):
        return False
    day = int(value[:2])
    month = int(value[2:4])
    year = int(value[4:])
    return 1 <= day <= 31 and 1 <= month <= 12 and 2010 <= year <= 2035


def split_candidates(text: str) -> list[str]:
    text = text.replace("（", "(").replace("）", ")")
    chunks = re.split(r"[,\s]+", text)
    candidates: list[str] = []
    for chunk in chunks:
        value = chunk.strip(" -_#")
        if not value or value.lower() in STOP_WORDS:
            continue
        lower = value.lower()
        if any(stop in lower for stop in STOP_SUBSTRINGS):
            continue
        if "pcs" in lower or lower.endswith("pc"):
            continue
        if re.search(r"\d+(?:\.\d+)?mm", lower):
            continue
        if value.endswith(")") and "(" not in value:
            continue
        if is_date_token(value):
            continue
        if TOKEN_PATTERN.match(value) and any(char.isdigit() for char in value):
            candidates.append(value)
    return candidates


def extract_from_name(path: Path) -> list[str]:
    name = path.name.replace("\xa0", " ")
    candidates: list[str] = []
    for pattern in PATTERNS:
        match = pattern.search(name)
        if match:
            candidates.extend(split_candidates(match.group(1)))
    if not candidates:
        stem = path.stem.replace("\xa0", " ")
        candidates.extend(split_candidates(stem))
    return candidates


def main() -> int:
    if len(sys.argv) != 3:
        print("Usage: extract_bom_part_numbers_fast.py <all-bom-dir> <output-js>", file=sys.stderr)
        return 2

    root = Path(sys.argv[1]).expanduser()
    output = Path(sys.argv[2])
    part_numbers: set[str] = set()
    scanned = 0

    for path in root.rglob("*.xlsx"):
        if path.name.startswith("~$"):
            continue
        scanned += 1
        part_numbers.update(extract_from_name(path))

    sorted_parts = sorted(part_numbers, key=lambda value: (value.lower(), value))
    output.write_text(
        "window.BOM_PART_NUMBERS = "
        + json.dumps(sorted_parts, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print(json.dumps({"scanned": scanned, "part_numbers": len(sorted_parts)}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
