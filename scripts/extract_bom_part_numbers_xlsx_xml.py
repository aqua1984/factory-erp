from __future__ import annotations

import json
import re
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET


NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
KEYWORDS = (
    "零件编号",
    "零件号",
    "料号",
    "物料号",
    "part no",
    "part no.",
    "part number",
    "part code",
    "material no",
    "material no.",
    "item no",
    "item no.",
)
PART_PATTERN = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._/#()\-]{2,}$")


def col_to_index(ref: str) -> int:
    letters = re.sub(r"[^A-Z]", "", ref.upper())
    total = 0
    for char in letters:
        total = total * 26 + (ord(char) - ord("A") + 1)
    return total


def row_index(ref: str) -> int:
    digits = re.sub(r"[^0-9]", "", ref)
    return int(digits or 0)


def normalize(value: str) -> str:
    return re.sub(r"\s+", " ", value.strip().lower())


def is_header(value: str) -> bool:
    text = normalize(value)
    return any(keyword in text for keyword in KEYWORDS)


def clean_part(value: str) -> str:
    return re.sub(r"\s+", "", value.strip())


def looks_like_part(value: str) -> bool:
    if not value or len(value) > 80:
        return False
    lower = value.lower().replace(".", "").replace(" ", "")
    if lower in {"partno", "partnumber", "materialno", "itemno"}:
        return False
    return bool(PART_PATTERN.match(value))


def read_shared_strings(zf: zipfile.ZipFile) -> list[str]:
    try:
        with zf.open("xl/sharedStrings.xml") as fh:
            root = ET.parse(fh).getroot()
    except KeyError:
        return []
    strings: list[str] = []
    for si in root.findall(f"{NS}si"):
        pieces = [node.text or "" for node in si.iter(f"{NS}t")]
        strings.append("".join(pieces))
    return strings


def cell_text(cell: ET.Element, shared: list[str]) -> str:
    cell_type = cell.attrib.get("t")
    value_node = cell.find(f"{NS}v")
    if cell_type == "s" and value_node is not None:
        try:
            return shared[int(value_node.text or "0")]
        except (ValueError, IndexError):
            return ""
    if cell_type == "inlineStr":
        return "".join(node.text or "" for node in cell.iter(f"{NS}t"))
    return value_node.text if value_node is not None and value_node.text is not None else ""


def extract_sheet(zf: zipfile.ZipFile, sheet_name: str, shared: list[str]) -> set[str]:
    found: set[str] = set()
    headers: set[int] = set()
    try:
        context = ET.iterparse(zf.open(sheet_name), events=("end",))
    except KeyError:
        return found

    for _, elem in context:
        if elem.tag != f"{NS}row":
            continue
        row_ref = int(elem.attrib.get("r", "0") or 0)
        if row_ref > 40 and not headers:
            elem.clear()
            break
        if row_ref > 2600 and headers:
            elem.clear()
            break
        row_values: dict[int, str] = {}
        for cell in elem.findall(f"{NS}c"):
            ref = cell.attrib.get("r", "")
            col = col_to_index(ref)
            value = cell_text(cell, shared)
            if value:
                row_values[col] = value

        if row_ref <= 40:
            for col, value in row_values.items():
                if is_header(value):
                    headers.add(col)
        if headers:
            for col in headers:
                value = clean_part(row_values.get(col, ""))
                if looks_like_part(value):
                    found.add(value)
        elem.clear()
    return found


def extract_workbook(path: Path) -> set[str]:
    found: set[str] = set()
    try:
        with zipfile.ZipFile(path) as zf:
            shared = read_shared_strings(zf)
            sheet_names = sorted(
                name for name in zf.namelist() if name.startswith("xl/worksheets/sheet") and name.endswith(".xml")
            )
            for sheet_name in sheet_names:
                found.update(extract_sheet(zf, sheet_name, shared))
    except Exception:
        return found
    return found


def main() -> int:
    if len(sys.argv) != 3:
        print("Usage: extract_bom_part_numbers_xlsx_xml.py <all-bom-dir> <output-js>", file=sys.stderr)
        return 2
    root = Path(sys.argv[1]).expanduser()
    output = Path(sys.argv[2])
    all_parts: set[str] = set()
    scanned = 0
    matched = 0
    for path in root.rglob("*.xlsx"):
        if path.name.startswith("~$"):
            continue
        scanned += 1
        parts = extract_workbook(path)
        if parts:
            matched += 1
            all_parts.update(parts)

    sorted_parts = sorted(all_parts, key=lambda value: (value.lower(), value))
    output.write_text(
        "window.BOM_PART_NUMBERS = " + json.dumps(sorted_parts, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(json.dumps({"scanned": scanned, "matched_files": matched, "part_numbers": len(sorted_parts)}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
