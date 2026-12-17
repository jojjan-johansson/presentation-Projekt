"""Enkel kontroll av länkar och bilder. Körs från roten: python3 tests/check.py"""
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
errors = []

for path in sorted([*root.glob("*.html"), *root.glob("*.js")]):
    text = path.read_text(encoding="utf-8")
    # Lokala länkar, bilder, skript och stilmallar ska finnas
    for ref in re.findall(r'(?:href|src)="([^"]+)"', text):
        if ref.startswith(("http", "#", "mailto:", "tel:", "data:")):
            continue
        if not (root / ref.split("?")[0].split("#")[0]).is_file():
            errors.append(f"{path.name}: filen saknas: {ref}")
    # Alla bilder ska ha alt-text
    for img in re.findall(r"<img\b[^>]*>", text):
        if "alt=" not in img:
            errors.append(f"{path.name}: bild utan alt-text")

print("\n".join(errors) or "OK: inga saknade filer eller alt-texter")
sys.exit(bool(errors))
