// IDs match the original sample sheets. A and B predate the numbered styles.
export const heroHair = {
  14: { label: "Poni perak", role: "Utama" },
  11: { label: "Belah hitam", role: "Alternatif" },
} as const;

export const casual = {
  B11: { label: "Hoodie abu-abu", role: "Kasual" },
  B12: { label: "Bomber hitam", role: "Kasual" },
} as const;

export const optional = {
  B05: { label: "Mantel syal merah", role: "Opsional", topics: ["Aksi", "Petualangan"] },
  B08: { label: "Jaket biru emas", role: "Opsional", topics: ["Kerajaan", "Acara resmi"] },
} as const;

export const npcHair = {
  A: "Poni berlapis",
  B: "Jambul tebal",
  1: "Spike tembaga",
  2: "Belah tengah",
  3: "Ikal pendek",
  4: "Faux hawk biru",
  5: "Poni koma",
  6: "Spike perak",
  7: "Kepang cepol",
  8: "Ombak karamel",
  9: "French crop",
  10: "Merah hitam",
  12: "Koma cokelat",
  13: "Sisir balik",
  15: "Ombak merah",
  16: "Ikat tinggi",
  17: "Biru badai",
  18: "Abu berlapis",
  19: "Jambul emas",
  20: "Ungu gelap",
} as const;

export const npcOutfits = {
  B01: "Hoodie komet",
  B02: "Varsity 14",
  B03: "Jaket kobalt",
  B04: "Rompi ungu",
  B06: "Jaket hijau",
  B07: "Kargo jingga",
  B09: "Kaus orbit",
  B10: "Denim madu",
  B13: "Zip biru",
  B14: "Kaus gading",
  B15: "Hoodie marun",
  B16: "Kemeja sage",
  B17: "Varsity navy",
  B18: "Rajut pasir",
  B19: "Jaket denim",
  B20: "Kerah hitam",
} as const;

export type HeroHair = keyof typeof heroHair;
export type HeroOutfit = keyof typeof casual | keyof typeof optional;
export type NpcHair = keyof typeof npcHair;
export type NpcOutfit = keyof typeof npcOutfits;
export const heroDefault = { hair: 14, outfit: "B11" } as const satisfies {
  hair: HeroHair;
  outfit: keyof typeof casual;
};
