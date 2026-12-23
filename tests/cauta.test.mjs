import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { cauta } from "../src/cauta.mjs";

const { erori } = JSON.parse(readFileSync(new URL("../data/erori.json", import.meta.url)));
const coduri = (m) => cauta(m, erori).map((r) => r.cod);

test("găsește codul și câmpul din mesaj", () => {
  const [r] = cauta("eroare: [BR-RO-080]-Adresa Cumparatorului - Linia 1 (BT-50) trebuie furnizata.", erori);
  assert.equal(r.cod, "BR-RO-080");
  assert.deepEqual(r.campuri, ["BT-50"]);
});
test("acceptă formele lipite de alte litere", () => {
  assert.deepEqual(coduri("eroare regula: R_BR-RO-210a: BR-RO-210a Adresa de livrare"), ["BR-RO-210"]);
  assert.deepEqual(coduri("[BR-CO-17]-VAT category tax amount"), ["BR-CO-17"]);
  assert.deepEqual(coduri("BR-CO-17-VAT category"), ["BR-CO-17"]);
});
test("nu amestecă nota de creditare cu factura", () => {
  assert.deepEqual(coduri("[BR-RO-DT003-CN]-Un element (BT-9)"), ["BR-RO-DT003-CN"]);
});
test("mai multe erori, fără dubluri, fiecare cu câmpul ei", () => {
  const r = cauta("[BR-RO-L050]-(BT-52) este 50. [BR-RO-L050]-(BT-37) [BR-RO-110]-(BT-54)", erori);
  assert.deepEqual(r.map((x) => [x.cod, x.campuri]), [["BR-RO-L050", ["BT-52", "BT-37"]], ["BR-RO-110", ["BT-54"]]]);
});
test("codul necunoscut este semnalat, nu ghicit", () => {
  const [r] = cauta("[BR-XX-99]-ceva", erori);
  assert.equal(r.cod, "BR-XX-99");
  assert.equal(r.eroare, null);
});
test("fiecare intrare este completă", () => {
  assert.equal(new Set(erori.map((e) => e.cod)).size, erori.length);
  for (const e of erori) {
    for (const k of ["cod", "set", "titlu", "cauza", "rezolvare"]) assert.ok(e[k], `${e.cod}: lipsește ${k}`);
    assert.deepEqual(coduri(`[${e.cod}]-text`), [e.cod]);
  }
});
