// API tarihi "GG-AA-YYYY" ("15-10-2026"), input type="date" ise "YYYY-AA-GG" ("2026-10-15") ister

// API → kutu: "15-10-2026" → "2026-10-15"
export function toInputDate(apiDate: string): string {
  const [gun, ay, yil] = apiDate.split("-");
  if (!gun || !ay || !yil) return "";
  return [yil, ay, gun].join("-");
}

// Kutu → API: "2026-10-15" → "15-10-2026"
export function toApiDate(inputDate: string): string {
  const [yil, ay, gun] = inputDate.split("-");
  if (!gun || !ay || !yil) return "";
  return [gun, ay, yil].join("-");
}

// Ekranda gösterim: "15-10-2026" → "15 Ekim 2026"
export function formatDate(apiDate: string) {
  const [gun, ay, yil] = apiDate.split("-").map(Number);
  if (!gun || !ay || !yil) return apiDate;
  return new Date(yil, ay - 1, gun).toLocaleDateString("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
