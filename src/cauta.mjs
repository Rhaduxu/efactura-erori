// Găsește codurile de eroare dintr-un mesaj ANAF și întoarce explicațiile.
const COD = /BR-[A-Z0-9]+(?:-[A-Z0-9]+)*/g;
const CAMP = /\bB[TG]-\d+(?:-\d+)?/g;

export function cauta(mesaj, erori) {
  const dupaCod = new Map(erori.map((e) => [e.cod, e]));
  const gasite = new Map();
  const text = String(mesaj);
  const potriviri = [...text.matchAll(COD)];
  potriviri.forEach((m, i) => {
    let cod = m[0];
    // Mesajele lipesc uneori litere sau cuvinte de cod: BR-RO-210a, BR-CO-17-VAT.
    while (!dupaCod.has(cod) && /-[^-]*$/.test(cod) && cod.split("-").length > 2) {
      const scurt = cod.replace(/-[^-]*$/, "");
      if (!dupaCod.has(scurt)) break;
      cod = scurt;
    }
    // Câmpurile BT/BG dintre acest cod și următorul spun despre ce câmp este vorba.
    const urmator = potriviri.slice(i + 1).find((x) => x[0] !== m[0]);
    const bucata = text.slice(m.index, urmator ? urmator.index : undefined);
    const e = dupaCod.get(cod);
    const r = gasite.get(cod) ?? { cod, eroare: e ?? null, campuri: [] };
    for (const [c] of bucata.matchAll(CAMP)) {
      if (e?.campuri[c] && !r.campuri.includes(c)) r.campuri.push(c);
    }
    gasite.set(cod, r);
  });
  return [...gasite.values()];
}
