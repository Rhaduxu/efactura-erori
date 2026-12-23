"""Construiește docs/index.html din data/erori.json, src/cauta.mjs și src/pagina.html."""
import json
from pathlib import Path

R = Path(__file__).resolve().parents[1]
date = json.loads((R / "data/erori.json").read_text(encoding="utf-8"))
js = (R / "src/cauta.mjs").read_text(encoding="utf-8").replace("export function", "function")
compact = json.dumps(date, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
html = (R / "src/pagina.html").read_text(encoding="utf-8").replace("/*DATE*/", compact).replace("/*CAUTA*/", js)
(R / "docs").mkdir(exist_ok=True)
(R / "docs/index.html").write_text(html, encoding="utf-8")
print("docs/index.html:", len(date["erori"]), "coduri")
