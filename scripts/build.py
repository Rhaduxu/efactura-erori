"""Construiește docs/index.html din data/erori.json, src/cauta.mjs și src/pagina.html."""
import base64
import hashlib
import json
import re
from pathlib import Path


def cu_csp(pagina: str) -> str:
    """Permite doar scripturile paginii, după amprentă, și interzice orice trimitere de date din script."""
    amprente = " ".join(
        "'sha256-" + base64.b64encode(hashlib.sha256(s.encode("utf-8")).digest()).decode() + "'"
        for s in re.findall(r'<script type="module">(.*?)</script>', pagina, re.S))
    csp = f"default-src 'none'; script-src {amprente}; style-src 'unsafe-inline'; font-src 'self'; base-uri 'none'; form-action 'none'"
    assert pagina.count("<!--CSP-->") == 1
    return pagina.replace("<!--CSP-->", f'<meta http-equiv="Content-Security-Policy" content="{csp}">')


R = Path(__file__).resolve().parents[1]
date = json.loads((R / "data/erori.json").read_text(encoding="utf-8"))
js = (R / "src/cauta.mjs").read_text(encoding="utf-8").replace("export function", "function")
compact = json.dumps(date, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
html = (R / "src/pagina.html").read_text(encoding="utf-8").replace("/*DATE*/", compact).replace("/*CAUTA*/", js)
(R / "docs").mkdir(exist_ok=True)
(R / "docs/index.html").write_text(cu_csp(html), encoding="utf-8")
print("docs/index.html:", len(date["erori"]), "coduri")
