/* B120 roles (src/ricks3/roles.ts): `npm test`. Every sample of the role sheet fits its role; an off-role hat, garment, hair or job item is named;
   a missing must (a satpam's badge, a kurir's backpack) is named; makeCast refuses a person whose look does not fit the role they give. */
import assert from "node:assert/strict";
import { makeCast } from "../src/ricks3/act.ts";
import type { Person } from "../src/ricks3/draw.ts";
import { ROLES, ROLE_SAMPLES, roleProblems } from "../src/ricks3/roles.ts";


let n = 0;
const yes = (c: boolean, what: string) => { n++; assert.ok(c, what); };
const base: Person = { skin: "#ffffff", face: "ricks", hair: "cepak", hairColor: "#222", shirt: "#f2f2ee", shirt2: "#2b3a5c", garment: "service", pants: "#2b3a5c", shoe: "#333", build: "normal", role: "satpam", hat: "police", badge: true };
yes(ROLE_SAMPLES.length === Object.keys(ROLES).length, "the role sheet shows every role");
for (const [role, look] of ROLE_SAMPLES) yes(roleProblems(look).length === 0, `the ${role} sample fits: ${roleProblems(look).join("; ")}`);
yes(roleProblems(base).length === 0, "a satpam in a service uniform, a peaked cap and a badge fits");
const has = (p: Partial<Person>, word: string) => roleProblems({ ...base, ...p }).some((s) => s.includes(word));
yes(has({ hat: "ranger" }, "hat \"ranger\""), "a ranger hat fits no role");
yes(has({ role: "penjual", garment: "apron", hat: "chef" }, "hat \"chef\""), "a seller has no chef hat");
yes(has({ role: "penjual", garment: "vest", hat: undefined, badge: false }, "apron or a rag"), "a seller needs an apron or a rag");
yes(has({ garment: "uniform" }, "garment \"uniform\""), "the old plain uniform fits no role");
yes(has({ hair: "long" }, "long hair"), "a satpam has no long hair");
yes(has({ hair: "bun" }, "bun"), "a bun reads female");
yes(has({ badge: false }, "a badge"), "a satpam needs a badge");
yes(has({ role: "warga", garment: "tee", hat: undefined, badge: true }, "badge is not"), "a passer-by wears no job item");
yes(has({ role: "warga", garment: "tee", hat: "headset", badge: false }, "hat \"headset\""), "only an operator wears a headset");
yes(has({ role: "pelajar", garment: "school", hat: undefined, badge: false, shirt: "#3d8b5a" }, "white school shirt"), "a pupil's shirt is white");
yes(has({ role: "warga", garment: "tee", hat: "peci", hatColor: "#c0392b", badge: false }, "peci is black"), "a peci is dark");
yes(roleProblems({ ...base, role: undefined }).length === 1 && has({ role: "astronot" }, "unknown role"), "a missing or unknown role is named");
yes(roleProblems({ ...base, hat: undefined }).some((s) => s.includes("hat \"none\"")), "a satpam without his cap is off-role");
assert.throws(() => makeCast([{ name: "Rudi", person: { ...base, hat: "bowler" }, at: [0, 0] }], {}), /B120: Rudi \(satpam\)/);
yes(!!makeCast([{ name: "Rudi", person: base, at: [0, 0] }], {}), "makeCast takes a person who fits");
yes(!!makeCast([{ name: "Old", person: { ...base, role: undefined, hat: "bowler" }, at: [0, 0] }], {}), "a person without a role (a video made before B120) is not refused");
console.log(`roles: ${n + 1} checks pass`);
