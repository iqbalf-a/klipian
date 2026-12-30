/* B120 (ian 2026-12-06): a person's look comes from their role. Each cast member says who they are (`role: "satpam"`), and the role decides
   the garment, the hat, the hair and the job items they may have; uniqueness (B61, B70) is then found INSIDE the role: colours, hair, build,
   headAspect, glasses or a scarf, never an off-role hat or garment. makeCast refuses a person whose look does not fit their role. */
import { FEM_HAIR, type Garment, type Hat, type Person } from "./draw.ts";

type Hair = Person["hair"];
/** the things that say a job; scarf, hem, grime, glasses and the face are free in every role */
type Item = "rag" | "backpack" | "badge" | "patch" | "idcard" | "tie";
type Rule = { what: string; men?: true; garment: Garment[]; hat: (Hat | "none")[]; hair?: Hair[]; items: Item[]; must?: [string, (p: Person) => boolean][]; colour?: [string, (p: Person) => boolean][] };

const NEAT: Hair[] = ["short", "cepak", "belah", "sapuan", "bald", "klimis", "rata"];
const lum = (hex: string) => { const n = parseInt(hex.replace("#", "").slice(0, 6), 16); return (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255; };
const light = (hex: string) => lum(hex) >= 0.82;
const dark = (hex: string) => lum(hex) <= 0.32;
const any = (...k: (keyof Person)[]) => (p: Person) => k.some((x) => !!p[x]);
const tradeCloth = (p: Person) => p.garment === "apron" || !!p.rag;

export const ROLES = {
  penjual: { what: "a stall or street seller", garment: ["apron", "vest", "tee", "buttons", "koko"], hat: ["none", "cap", "bandana", "peci"], items: ["rag", "patch"], must: [["an apron or a rag", tradeCloth]] },
  juru_masak: { what: "a cook at a stall or a home kitchen", garment: ["apron"], hat: ["none", "bandana", "cap", "chef"], items: ["rag"] },
  koki: { what: "a restaurant chef", garment: ["apron"], hat: ["chef"], items: ["rag", "patch"], colour: [["a white chef's shirt", (p) => light(p.shirt)]] },
  petani: { what: "a farmer in the field", garment: ["buttons", "tee"], hat: ["caping"], items: ["rag"] },
  nelayan: { what: "a fisherman", garment: ["tee", "vest"], hat: ["caping", "bandana", "beanie", "cap"], items: ["rag"] },
  tukang: { what: "a builder or a labourer", garment: ["tee", "vest"], hat: ["hardhat", "bandana"], items: ["rag"] },
  montir: { what: "a mechanic", garment: ["overall"], hat: ["none", "cap", "bandana"], items: ["rag", "patch"] },
  ojek: { what: "a motorbike taxi rider", garment: ["jacket"], hat: ["helmet"], items: ["backpack", "patch"] },
  sopir: { what: "a driver (angkot, truck, car)", garment: ["buttons", "tee", "jacket"], hat: ["none", "cap", "peci"], items: ["rag"] },
  kurir: { what: "a delivery courier", garment: ["jacket"], hat: ["cap", "helmet"], items: ["backpack", "patch", "idcard"], must: [["a backpack (the parcel)", any("backpack")]] },
  satpam: { what: "a security guard", garment: ["service"], hat: ["police"], hair: ["cepak", "short", "bald", "belah"], items: ["badge", "patch", "idcard"], must: [["a badge", any("badge")]] },
  polisi: { what: "a police officer", garment: ["service"], hat: ["police"], hair: ["cepak", "short", "bald"], items: ["badge", "patch"], must: [["a badge", any("badge")]] },
  petugas: { what: "an official on duty (dishub, PLN, petugas SPBU, ticket clerk)", garment: ["service", "vest"], hat: ["none", "cap"], hair: NEAT, items: ["badge", "patch", "idcard"], must: [["a badge, a patch or an ID card", any("badge", "patch", "idcard")]] },
  tukang_parkir: { what: "a parking attendant", garment: ["vest"], hat: ["none", "cap"], items: ["patch", "rag", "badge"] },
  pelajar: { what: "a school pupil", garment: ["school"], hat: ["none", "cap"], hair: [...NEAT, "fringe"], items: ["backpack"], colour: [["a white school shirt", (p) => light(p.shirt)]] },
  mahasiswa: { what: "a university student", garment: ["jacket", "tee", "buttons"], hat: ["none", "cap", "beanie"], items: ["backpack", "idcard"] },
  pegawai: { what: "an office worker", garment: ["buttons"], hat: ["none"], hair: NEAT, items: ["tie", "idcard"], must: [["a tie or an ID card", any("tie", "idcard")]] },
  guru: { what: "a teacher", garment: ["buttons", "koko", "service"], hat: ["none", "peci"], hair: NEAT, items: ["idcard", "tie", "badge"] },
  operator: { what: "a call or radio operator, a DJ, a pilot on the radio: the only role with a headset", garment: ["buttons", "service", "tee", "jacket"], hat: ["headset"], items: ["idcard", "patch", "badge"] },
  warga: { what: "a passer-by, a neighbour, a buyer, a customer, a father at home", garment: ["tee", "buttons", "jacket", "koko", "vest"], hat: ["none", "cap", "peci", "beanie"], items: [] },
  anak: { what: "a child at play (not in school clothes)", garment: ["tee", "buttons"], hat: ["none", "cap", "beanie"], items: ["backpack"] },
  kakek: { what: "an old man at home or at the mosque (B82: at most 1 person in 5 is older)", men: true, garment: ["koko", "buttons"], hat: ["none", "peci"], items: [] },
} satisfies Record<string, Rule>;
export type Role = keyof typeof ROLES;

/** long hair reads as a drifter, a fisherman or a student; the old bun is the rejected female design (a woman's bun is cepol, B123) */
const LONG_OK: Role[] = ["warga", "mahasiswa", "nelayan"];
const NO_ROLE_HATS: Hat[] = ["tophat", "bowler", "ranger"];
const NO_ROLE_GARMENTS: Garment[] = ["dress", "uniform"];
const ITEMS: Item[] = ["rag", "backpack", "badge", "patch", "idcard", "tie"];
/** B123: a woman (lashes) wears her own hair, in a role with a neat-hair list a neat one, or a hijab; a blus where the role has a shirt, a gamis where it has a koko */
const NEAT_F: Hair[] = ["bob", "cepol", "kuncir", "kepang"];
const hers = (p: Person) => [p.hijab && "a hijab", p.skirt && "a skirt", (p.garment === "blus" || p.garment === "gamis") && `a ${p.garment}`, (FEM_HAIR as Hair[]).includes(p.hair) && `hair "${p.hair}"`].filter(Boolean);

/** what is wrong with this person's look for their role: [] when it fits; a person with no role gets one line asking for it */
export function roleProblems(p: Person): string[] {
  if (!p.role) return ["no role: give every person a role from src/ricks3/roles.ts (B120)"];
  const r: Rule | undefined = (ROLES as Record<string, Rule>)[p.role];
  if (!r) return [`unknown role "${p.role}": one of ${Object.keys(ROLES).join(", ")}`];
  const out: string[] = [], hat = p.hat ?? "none", woman = !!p.lashes;
  const garments: Garment[] = [...r.garment, ...(woman && r.garment.includes("buttons") ? ["blus" as const] : []), ...(woman && r.garment.includes("koko") ? ["gamis" as const] : [])];
  if (NO_ROLE_GARMENTS.includes(p.garment) || !garments.includes(p.garment)) out.push(`garment "${p.garment}" is not a ${p.role}'s (${garments.join(", ")})`);
  if ((hat !== "none" && NO_ROLE_HATS.includes(hat)) || !r.hat.includes(hat)) out.push(`hat "${hat}" is not a ${p.role}'s (${r.hat.join(", ")})`);
  if (woman) { const ok = r.hair ? NEAT_F : (FEM_HAIR as Hair[]); if (r.men) out.push(`a ${p.role} is a man (B123)`); if (p.hijab && hat !== "none") out.push(`a hijab hides the hat (B123: hat none)`); if (!p.hijab && !ok.includes(p.hair)) out.push(`a woman's hair is a hijab or ${ok.join(", ")} (B123), not "${p.hair}"`); }
  else if (hers(p).length) out.push(`${hers(p).join(", ")}: a woman's (B123), and a woman has lashes`);
  if (p.hair === "bun") out.push(`hair "bun" is the old female design (a woman wears cepol, B123)`);
  else if (!woman && p.hair === "long" && !LONG_OK.includes(p.role as Role)) out.push(`long hair only for ${LONG_OK.join(", ")}`);
  else if (!woman && r.hair && !r.hair.includes(p.hair)) out.push(`hair "${p.hair}" is not a ${p.role}'s (${r.hair.join(", ")})`);
  for (const it of ITEMS) if (p[it] && !r.items.includes(it)) out.push(`${it} is not a ${p.role}'s (${r.items.join(", ") || "no job items"})`);
  for (const [need, ok] of [...(r.must ?? []), ...(r.colour ?? [])]) if (!ok(p)) out.push(`a ${p.role} needs ${need}`);
  if (hat === "peci" && !dark(p.hatColor ?? "#1d1b24")) out.push(`a peci is black or very dark (hatColor ${p.hatColor})`);
  return out;
}

const base = { skin: "#ffffff", face: "ricks", shoe: "#4a3424", build: "normal" } as const;
/** one worked example per role (the sheet RicksRoleSheet draws them): copy the role's garment, hat and items, then make the person your own by colours, hair, build and the face parts (B121: every sample has its own face) */
const SAMPLES: [Role, Omit<Person, keyof typeof base>][] = [
  ["penjual", { role: "penjual", head: "lebar", brow: "tebal", mouthW: 1.2, eyeSize: 0.85, hair: "acak", hairColor: "#3a2416", hat: "bandana", hatColor: "#c0392b", shirt: "#e9d9a8", shirt2: "#3d8b5a", garment: "apron", pants: "#2b2d3c" }],
  ["juru_masak", { role: "juru_masak", head: "kotak", eyeGap: 1.15, lids: 0.2, brow: "lurus", hair: "short", hairColor: "#20181a", hat: "bandana", hatColor: "#f2f2ee", shirt: "#d98a1f", shirt2: "#f4efe0", garment: "apron", pants: "#33302c", rag: "#e8e2cf" }],
  ["koki", { role: "koki", head: "lonjong", eyeSize: 1.2, mark: "tahi", brow: "lengkung", hair: "short", hairColor: "#171419", hat: "chef", shirt: "#f7f6f1", shirt2: "#2a2a30", garment: "apron", pants: "#26262c" }],
  ["petani", { role: "petani", head: "lancip", eyeHigh: 0.8, stubble: true, brow: "pendek", hair: "short", hairColor: "#2b1b14", hat: "caping", shirt: "#6b8f5a", shirt2: "#4d6b3e", garment: "buttons", pants: "#4a3d30", rag: "#d8c7a0" }],
  ["nelayan", { role: "nelayan", head: "kotak", eyeSize: 0.8, mark: "codet", stubble: true, mouthW: 1.25, brow: "kacang", hair: "keriting", hairColor: "#20181a", hat: "caping", hatColor: "#c9a45a", shirt: "#2e6db4", shirt2: "#1f4d80", garment: "tee", pants: "#3c3a36" }],
  ["tukang", { role: "tukang", head: "lebar", eyeGap: 0.85, lids: 0.3, brow: "tebal", headAspect: 0.88, hair: "jabrik", hairColor: "#2a2230", hat: "hardhat", hatColor: "#ffcc1f", shirt: "#8a8f99", shirt2: "#ff7a1a", garment: "vest", pants: "#3b4256" }],
  ["montir", { role: "montir", eyeSize: 1.25, eyeGap: 1.15, mark: "bintik", hair: "undercut", hairColor: "#171419", hat: "cap", hatColor: "#b8324f", shirt: "#d4d0c4", shirt2: "#2d4f7c", garment: "overall", pants: "#2d4f7c", rag: "#c0392b" }],
  ["ojek", { role: "ojek", head: "lonjong", eyeHigh: -0.8, mouthW: 0.85, brow: "lurus", hair: "short", hairColor: "#20181a", hat: "helmet", hatColor: "#3d8b5a", shirt: "#3d8b5a", shirt2: "#1d5a38", garment: "jacket", pants: "#2b2d3c" }],
  ["sopir", { role: "sopir", lids: 0.25, mark: "lesung", mouthW: 1.2, brow: "pendek", hair: "belah", hairColor: "#3a2416", hat: "peci", shirt: "#a8c4d8", shirt2: "#7a9ab0", garment: "buttons", pants: "#3a3530" }],
  ["kurir", { role: "kurir", head: "lancip", eyeSize: 1.2, eyeGap: 0.85, mark: "bintik", brow: "kacang", hair: "sapuan", hairColor: "#20181a", hat: "cap", hatColor: "#d98a1f", shirt: "#d98a1f", shirt2: "#9a5a10", garment: "jacket", pants: "#2b2d3c", backpack: "#d98a1f" }],
  ["satpam", { role: "satpam", head: "kotak", eyeHigh: 0.6, mouthW: 0.85, brow: "tebal", hair: "cepak", hairColor: "#171419", hat: "police", hatColor: "#2b3a5c", shirt: "#f2f2ee", shirt2: "#2b3a5c", garment: "service", pants: "#2b3a5c", badge: true }],
  ["polisi", { role: "polisi", head: "lonjong", eyeGap: 1.2, lids: 0.15, mark: "codet", hair: "cepak", hairColor: "#20181a", hat: "police", hatColor: "#6b5a44", hatColor2: "#3a2e22", shirt: "#8a7458", shirt2: "#5a4a36", garment: "service", pants: "#5a4a36", badge: true }],
  ["petugas", { role: "petugas", head: "lebar", eyeSize: 1.15, eyeHigh: 0.6, mark: "lesung", brow: "kacang", hair: "short", hairColor: "#2b1b14", hat: "cap", hatColor: "#2e6db4", shirt: "#e8e6df", shirt2: "#ffd21f", garment: "vest", pants: "#2e3a52", idcard: "#2e6db4" }],
  ["tukang_parkir", { role: "tukang_parkir", head: "lancip", lids: 0.35, stubble: true, mouthW: 1.3, hair: "acak", hairColor: "#2a2230", hat: "cap", hatColor: "#3d3d4b", shirt: "#4d4d6b", shirt2: "#ff7a1a", garment: "vest", pants: "#33302c", patch: "PARKIR" }],
  ["pelajar", { role: "pelajar", eyeSize: 1.3, eyeGap: 0.9, mouthW: 0.85, mark: "bintik", brow: "lengkung", headAspect: 0.9, hair: "fringe", hairColor: "#171419", shirt: "#f7f6f1", shirt2: "#e6e4dc", garment: "school", pants: "#8a8f99", backpack: "#2e6db4" }],
  ["mahasiswa", { role: "mahasiswa", head: "lonjong", eyeSize: 0.85, lids: 0.2, stubble: true, brow: "pendek", hair: "long", hairColor: "#20181a", hat: "beanie", hatColor: "#7a4fb0", shirt: "#4a6b8a", shirt2: "#3a5570", garment: "jacket", pants: "#3a4a62", backpack: "#3d3d4b" }],
  ["pegawai", { role: "pegawai", head: "kotak", eyeGap: 0.9, eyeHigh: -0.6, mark: "tahi", brow: "lurus", hair: "belah", hairColor: "#20181a", shirt: "#dce8f2", shirt2: "#b9cad8", garment: "buttons", pants: "#2b2d3c", tie: "#8a1f2c", idcard: "#c0392b" }],
  ["guru", { role: "guru", head: "lebar", eyeGap: 1.1, mouthW: 1.2, lids: 0.15, brow: "lengkung", hair: "sapuan", hairColor: "#3a2416", hat: "peci", shirt: "#c4a878", shirt2: "#8a6a48", garment: "service", pants: "#3a3530", badge: true }],
  ["operator", { role: "operator", head: "lancip", eyeSize: 0.9, eyeHigh: -0.6, mark: "lesung", brow: "tebal", hair: "jambul", hairColor: "#171419", hat: "headset", hatColor: "#26262c", shirt: "#2a8c8c", shirt2: "#1d6060", garment: "tee", pants: "#2b2d3c", idcard: "#2a8c8c" }],
  ["warga", { role: "warga", eyeGap: 1.2, lids: 0.3, mark: "codet", brow: "kacang", hair: "keriting", hairColor: "#2b1b14", shirt: "#b8324f", shirt2: "#8a1f36", garment: "tee", pants: "#5a6a7a" }],
  ["anak", { role: "anak", eyeSize: 1.25, eyeHigh: -0.8, mouthW: 0.9, headAspect: 0.88, hair: "fringe", hairColor: "#20181a", hat: "cap", hatColor: "#ffcc1f", shirt: "#3d8b5a", shirt2: "#2a6a42", garment: "tee", pants: "#2e6db4" }],
  ["kakek", { role: "kakek", head: "lonjong", eyeSize: 0.8, lids: 0.35, mouthW: 1.1, hair: "short", hairColor: "#d8d4cc", hat: "peci", shirt: "#f2efe6", shirt2: "#d8d0bc", garment: "koko", pants: "#3a3a40", mustache: true }],
];
export const ROLE_SAMPLES: [Role, Person][] = SAMPLES.map(([r, p]) => [r, { ...base, ...p }]);

/** B123: the approved women (ian 2026-12-06, option A of the sheet RicksWomenSheet: lashes, no blush, no lip colour), each in a role, each her own face (B121);
    copy how a woman is made (lashes, her hair or a hijab, a skirt, a blus or a gamis), never these colours and faces */
const WOMEN: [string, Omit<Person, keyof typeof base> & Partial<Person>][] = [
  ["ibu (warga)", { role: "warga", lashes: true, brow: "lengkung", lids: 0.3, mouthW: 1.2, hijab: "#c86a8a", hair: "bald", hairColor: "#222", shirt: "#4a6fa5", shirt2: "#f2e6c8", garment: "gamis", pants: "#3a3a40" }],
  ["pelajar", { role: "pelajar", lashes: true, brow: "lengkung", head: "lancip", eyeSize: 1.15, hair: "kuncir", hairColor: "#2a1c18", shirt: "#f7f6f1", shirt2: "#e6e4dc", garment: "school", pants: "#2a2a30", skirt: "#7d8592", skirtLen: "lutut", shoe: "#1d1b22" }],
  ["pegawai", { role: "pegawai", lashes: true, head: "lonjong", eyeGap: 0.9, mouthW: 0.85, hair: "bob", hairColor: "#3a2418", shirt: "#f2c4c4", shirt2: "#ffffff", garment: "blus", pants: "#2a2a30", skirt: "#2e3a52", skirtLen: "lutut", idcard: "#2e6db4" }],
  ["mahasiswa", { role: "mahasiswa", lashes: true, brow: "lengkung", eyeSize: 1.27, mark: "tahi", hair: "panjang", hairColor: "#4a2c1c", shirt: "#e8b04a", shirt2: "#c98a2a", garment: "tee", pants: "#3a4a62" }],
  ["penjual", { role: "penjual", lashes: true, brow: "kacang", head: "lebar", lids: 0.3, hair: "cepol", hairColor: "#20181a", shirt: "#3d8b5a", shirt2: "#f4efe0", garment: "apron", pants: "#2a2a30", skirt: "#b8324f", skirtLen: "mata_kaki", sleeve: true, build: "round" }],
  ["anak", { role: "anak", lashes: true, brow: "pendek", headAspect: 0.88, eyeSize: 1.25, eyeHigh: -0.4, hair: "kuncir2", hairColor: "#2a1a12", shirt: "#ff8fb0", shirt2: "#e06a90", garment: "tee", pants: "#2a2a30", skirt: "#ffd23f", skirtLen: "lutut", build: "slim" }],
  ["remaja (warga)", { role: "warga", lashes: true, brow: "lengkung", head: "lancip", eyeHigh: -0.4, eyeGap: 1.1, hijab: "#5fb3a8", hijab2: "#ffffff", hair: "bald", hairColor: "#222", shirt: "#f4efe0", shirt2: "#5fb3a8", garment: "blus", sleeve: true, pants: "#2a2a30", skirt: "#2e3a52", skirtLen: "mata_kaki" }],
  ["guru", { role: "guru", lashes: true, brow: "lengkung", head: "lonjong", eyeSize: 0.85, mark: "bintik", hair: "kepang", hairColor: "#3a2416", shirt: "#7a4fb0", shirt2: "#5a3a88", garment: "buttons", pants: "#2b2d3c" }],
];
export const WOMAN_SAMPLES: [string, Person][] = WOMEN.map(([n, p]) => [n, { ...base, ...p }]);
