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
  21: "Ombak samping",
  22: "Cepol kembar",
  23: "Pilin pendek",
  24: "Bob jepit madu",
  25: "Jambul acak",
  26: "Cepol lilit",
  27: "Pelipis perak",
  28: "Layer kupu-kupu",
  29: "Afro bulat",
  30: "Kuncir pita",
  31: "Poni gerigi",
  32: "Kepang dua",
  33: "Ombak pantai",
  34: "Bob ceri",
  35: "Sisir salju",
  36: "Puff tinggi",
  37: "Belah rapi",
  38: "Cepol setengah",
  39: "Ikal kenari",
  40: "Bob asimetris",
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
  B21: "Polo pinus",
  B22: "Kardigan stroberi",
  B23: "Raglan bata",
  B24: "Rompi rajut danau",
  B25: "Kaus saku jeruk",
  B26: "Blus pita laut",
  B27: "Kemeja linen",
  B28: "Jaket trek plum",
  B29: "Kaus garis ombak",
  B30: "Overall denim",
  B31: "Henley zaitun",
  B32: "Kaus ringer merah",
  B33: "Kemeja pantai",
  B34: "Pulover lavender",
  B35: "Kardigan kayu",
  B36: "Jaket anorak",
  B37: "Polo rugbi",
  B38: "Rompi kanvas",
  B39: "Sweater ladang",
  B40: "Blus kancing giok",
} as const;

export type HeroHair = keyof typeof heroHair;
export type HeroOutfit = keyof typeof casual | keyof typeof optional;
export type NpcHair = keyof typeof npcHair;
export type NpcOutfit = keyof typeof npcOutfits;
export const heroDefault = { hair: 14, outfit: "B11" } as const satisfies {
  hair: HeroHair;
  outfit: keyof typeof casual;
};
