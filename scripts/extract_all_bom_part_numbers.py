from __future__ import annotations

import json
import re
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET


NS = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"

HEADER_KEYWORDS = (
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

NAME_PATTERNS = (
    re.compile(r"\(Bom\s*Data\s*Run\s*Auto\)-(.+?)(?:\s*\(|\.xlsx$)", re.IGNORECASE),
    re.compile(r"All\s*BOM\s+(.+?)\.xlsx$", re.IGNORECASE),
)

PART_PATTERN = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._/#()\-]{2,}$")
STOP_WORDS = {
    "all",
    "bom",
    "bomdata",
    "data",
    "format",
    "leaf",
    "month",
    "packaging",
    "pc",
    "pcs",
    "roll",
    "rotary",
    "sheet",
    "update",
}
STOP_SUBSTRINGS = (
    "bom",
    "format",
    "month",
    "temporary",
    "rows(",
    "update",
)


def normalize_text(value: str) -> str:
    return re.sub(r"\s+", " ", value.strip().lower())


def is_header(value: str) -> bool:
    text = normalize_text(value)
    return any(keyword in text for keyword in HEADER_KEYWORDS)


def clean_part(value: str) -> str:
    value = value.replace("（", "(").replace("）", ")")
    return re.sub(r"\s+", "", value.strip())


def is_date_token(value: str) -> bool:
    if not re.fullmatch(r"\d{8}", value):
        return False
    day = int(value[:2])
    month = int(value[2:4])
    year = int(value[4:])
    return 1 <= day <= 31 and 1 <= month <= 12 and 2010 <= year <= 2035


def looks_like_part(value: str) -> bool:
    if not value or len(value) > 80:
        return False
    lower = value.lower().replace(".", "").replace(" ", "")
    if lower in {"partno", "partnumber", "materialno", "itemno"}:
        return False
    if lower in STOP_WORDS or is_date_token(value):
        return False
    if any(stop in lower for stop in STOP_SUBSTRINGS):
        return False
    if re.fullmatch(r"r\d{2}", lower) or re.fullmatch(r"rev\.?\d*", lower):
        return False
    if re.search(r"\d+(?:\.\d+)?mm", lower):
        return False
    return bool(PART_PATTERN.match(value)) and any(char.isdigit() for char in value)


def split_name_candidates(text: str) -> list[str]:
    text = text.replace("\xa0", " ").replace("（", "(").replace("）", ")")
    chunks = re.split(r"[,\s]+", text)
    candidates: list[str] = []
    for chunk in chunks:
        value = clean_part(chunk.strip(" -_#"))
        lower = value.lower()
        if lower in STOP_WORDS or any(stop in lower for stop in STOP_SUBSTRINGS) or "pcs" in lower or lower.endswith("pc"):
            continue
        if value.endswith(")") and "(" not in value:
            continue
        if looks_like_part(value):
            candidates.append(value)
    return candidates


def extract_from_name(path: Path) -> set[str]:
    name = path.name.replace("\xa0", " ")
    candidates: set[str] = set()
    for pattern in NAME_PATTERNS:
        match = pattern.search(name)
        if match:
            candidates.update(split_name_candidates(match.group(1)))
    if not candidates:
        candidates.update(split_name_candidates(path.stem))
    return candidates


def col_to_index(ref: str) -> int:
    letters = re.sub(r"[^A-Z]", "", ref.upper())
    total = 0
    for char in letters:
        total = total * 26 + (ord(char) - ord("A") + 1)
    return total


def read_shared_strings(zf: zipfile.ZipFile) -> list[str]:
    try:
        with zf.open("xl/sharedStrings.xml") as fh:
            root = ET.parse(fh).getroot()
    except KeyError:
        return []
    strings: list[str] = []
    for si in root.findall(f"{NS}si"):
        strings.append("".join(node.text or "" for node in si.iter(f"{NS}t")))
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
    header_cols: set[int] = set()
    try:
        context = ET.iterparse(zf.open(sheet_name), events=("end",))
    except KeyError:
        return found

    for _, elem in context:
        if elem.tag != f"{NS}row":
            continue
        row_ref = int(elem.attrib.get("r", "0") or 0)
        if row_ref > 50 and not header_cols:
            elem.clear()
            break
        if row_ref > 4000 and header_cols:
            elem.clear()
            break

        row_values: dict[int, str] = {}
        for cell in elem.findall(f"{NS}c"):
            ref = cell.attrib.get("r", "")
            value = cell_text(cell, shared)
            if value:
                row_values[col_to_index(ref)] = value

        if row_ref <= 50:
            for col, value in row_values.items():
                if is_header(value):
                    header_cols.add(col)

        for col in header_cols:
            value = clean_part(row_values.get(col, ""))
            if looks_like_part(value):
                found.add(value)

        elem.clear()
    return found


def extract_from_workbook(path: Path) -> set[str]:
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
        print("Usage: extract_all_bom_part_numbers.py <all-bom-dir> <output-js>", file=sys.stderr)
        return 2

    root = Path(sys.argv[1]).expanduser()
    output = Path(sys.argv[2]).expanduser()
    parts: set[str] = set()
    scanned = 0
    workbook_matches = 0

    for path in root.rglob("*.xlsx"):
        if path.name.startswith("~$"):
            continue
        scanned += 1
        parts.update(extract_from_name(path))
        workbook_parts = extract_from_workbook(path)
        if workbook_parts:
            workbook_matches += 1
            parts.update(workbook_parts)

    sorted_parts = sorted(parts, key=lambda value: (value.lower(), value))
    output.write_text(
        "window.BOM_PART_NUMBERS = "
        + json.dumps(sorted_parts, ensure_ascii=False, indent=2)
        + ";\n",
        encoding="utf-8",
    )
    print(json.dumps({
        "scanned_xlsx": scanned,
        "workbooks_with_part_columns": workbook_matches,
        "part_numbers": len(sorted_parts),
        "output": str(output),
    }, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
