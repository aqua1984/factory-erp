from __future__ import annotations

import json
import re
import sys
from pathlib import Path

from openpyxl import load_workbook


KEYWORDS = (
    "零件编号",
    "零件号",
    "料号",
    "物料号",
    "部品番号",
    "part no",
    "part no.",
    "part number",
    "part code",
    "material no",
    "material no.",
    "item no",
    "item no.",
)

VALUE_PATTERN = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._/#()\-]{2,}$")


def normalize_header(value: object) -> str:
    return re.sub(r"\s+", " ", str(value or "").strip().lower())


def is_part_header(value: object) -> bool:
    text = normalize_header(value)
    return any(keyword in text for keyword in KEYWORDS)


def clean_value(value: object) -> str:
    text = str(value or "").strip()
    text = re.sub(r"\s+", "", text)
    return text


def looks_like_part_number(value: str) -> bool:
    if not value or len(value) > 80:
        return False
    if value.lower() in {"partno", "partnumber", "materialno", "itemno"}:
        return False
    return bool(VALUE_PATTERN.match(value))


def extract_from_workbook(path: Path) -> set[str]:
    found: set[str] = set()
    try:
        wb = load_workbook(path, read_only=True, data_only=True)
    except Exception:
        return found

    try:
        for sheet in wb.worksheets:
            header_cells: list[tuple[int, int]] = []
            for row_index, row in enumerate(sheet.iter_rows(min_row=1, max_row=40, values_only=True), start=1):
                for col_index, cell in enumerate(row[:120], start=1):
                    if is_part_header(cell):
                        header_cells.append((row_index, col_index))

            for header_row, col_index in header_cells[:5]:
                for row in sheet.iter_rows(
                    min_row=header_row + 1,
                    max_row=min(sheet.max_row or header_row + 1, header_row + 2500),
                    min_col=col_index,
                    max_col=col_index,
                    values_only=True,
                ):
                    value = clean_value(row[0])
                    if looks_like_part_number(value):
                        found.add(value)
    finally:
        wb.close()

    return found


def main() -> int:
    if len(sys.argv) != 3:
        print("Usage: extract_bom_part_numbers.py <all-bom-dir> <output-js>", file=sys.stderr)
        return 2

    root = Path(sys.argv[1]).expanduser()
    output = Path(sys.argv[2])
    all_parts: set[str] = set()
    scanned = 0
    matched_files = 0

    for path in root.rglob("*.xlsx"):
        if path.name.startswith("~$"):
            continue
        scanned += 1
        parts = extract_from_workbook(path)
        if parts:
            matched_files += 1
            all_parts.update(parts)

    sorted_parts = sorted(all_parts, key=lambda value: (value.lower(), value))
    output.write_text(
        "window.BOM_PART_NUMBERS = "
        + json.dumps(sorted_parts, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print(json.dumps({"scanned": scanned, "matched_files": matched_files, "part_numbers": len(sorted_parts)}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
