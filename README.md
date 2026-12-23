# efactura-erori

Erorile de validare RO e-Factura, explicate în română. Pentru fiecare cod: ce înseamnă, ce câmp este greșit și cum se corectează.

> **Doar informativ.** Nu este consultanță fiscală sau contabilă. Vezi [DISCLAIMER.md](DISCLAIMER.md).

- **Pentru contabili și firme:** [pagina de căutare](https://rhaduxu.github.io/efactura-erori/). Lipești mesajul de respingere și primești explicația. Textul nu pleacă din browser.
- **Pentru programatori:** `data/erori.json`, pe care îl poți folosi în orice limbaj.

## Ce acoperă

Versiunea 0.1.0 are 67 de coduri: toate cele 37 de coduri `BR-RO-*` din regulile RO_CIUS 1.0.1 (pachetul `ro16931-ubl-1.0.9`) și 30 de coduri uzuale din EN 16931.

Nu validează facturi și nu acoperă erorile de autentificare SPV.

## Folosire în JavaScript

```js
import { cauta } from "efactura-erori";
import date from "efactura-erori/erori.json" with { type: "json" };

cauta("[BR-RO-080]-Adresa Cumparatorului - Linia 1 (BT-50) trebuie furnizata.", date.erori);
// [{ cod: "BR-RO-080", campuri: ["BT-50"], eroare: { titlu, cauza, rezolvare, ... } }]
```

## Contribuie

Ai primit un cod care lipsește sau o explicație nu te-a ajutat? Deschide un issue cu textul mesajului, **fără date din factură** (nume, CUI, sume). Pentru o corectură, modifică `data/erori.json`, apoi rulează `npm test` și `npm run build`.

## Proiecte înrudite

[ro-efactura](https://github.com/StBogdan/ro-efactura-rust) validează facturi complete și are propriul catalog de reguli.

## Limite

Proiect independent, fără legătură cu ANAF sau Ministerul Finanțelor. Nu este consultanță fiscală.

## Licență

MIT
