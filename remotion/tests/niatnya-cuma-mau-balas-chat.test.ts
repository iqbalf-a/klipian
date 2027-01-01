/* The checks of videos/niatnya-cuma-mau-balas-chat: the story, the plan, the clock, the tower's sway, the formula of DESIGN-mini.md on the voice, and the style checker. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { makePlan } from "../videos/niatnya-cuma-mau-balas-chat/plan.ts";
import WORDS from "../videos/niatnya-cuma-mau-balas-chat/words.json" with { type: "json" };
import { BAR1, BASAH, BELUM, BOLA, C, CANTOL, COLOK, DARAT, GAGAL, GEDUNG, HP, KACA, LANTAI, LT, MABUK, MATI, PENUH, RANGKA, RETAK, ROBOH, SEMPIT, SILANG, TAGS, TEBAL, TINGGI, TOTAL, TUMPUK, TUMPUK2, ayun, condong, geser, hp, lantai } from "../videos/niatnya-cuma-mau-balas-chat/jam.ts";
import { validateStory } from "../src/schema.ts";

let n = 0;
const yes = (c: boolean, what: string) => { n++; assert.ok(c, what); };
const SLUG = "niatnya-cuma-mau-balas-chat", ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const v = validateStory(JSON.parse(readFileSync(path.join(ROOT, "videos", SLUG, "story.json"), "utf8")));
yes(v.ok, `the story is valid${v.ok ? "" : `: ${v.errors.join("; ")}`}`);
if (!v.ok) process.exit(1);
const story = v.story, P = makePlan(story);
yes(P.total === story.duration && TOTAL === story.duration, "the plan and the clock are as long as the story");
yes(Number.isNaN(P.m.sting), "no sting (B132)");
yes(story.beats.at(-1)?.kind === "outro" && P.loopWeight(P.m.outro) === 0 && P.loopWeight(P.total) === 1, "the outro is the loop-back");

yes([GAGAL, TUMPUK, BAR1, TUMPUK2, RETAK, ...TEBAL, ...SEMPIT, ...RANGKA, ROBOH[1], BASAH, KACA, CANTOL, BELUM, ...SILANG, MABUK, BOLA, ...PENUH, GEDUNG, MATI, DARAT, COLOK].every((t, i, l) => Math.abs(t * 30 - Math.round(t * 30)) < 1e-6 && (!i || t > l[i - 1])), "contacts are on the frame grid and in order");
// the tower: 18 storeys at the end, and it stands still whenever the story says so
yes(lantai(0) === 2 && lantai(C.hujan) === LANTAI && TINGGI === LANTAI * LT, "two storeys grow to eighteen");
yes(condong(C.aman) === 0 && condong(C.tenang) === 0 && condong(C.hasil) === 0 && geser(0, 37) === 0, "upright before the wind and after the ball; the foot never moves");
yes(Math.max(...[36, 36.5, 37, 37.5].map(condong)) > 2.5 && Math.abs(condong(41.9)) < 0.05, "it bends like a sail and the diagonals stop it");
yes(condong(48.5) < -0.8 && ayun(49.2) > 0.8, "the tower goes left, the ball right");
// the thing in danger: the battery only goes down, and starts again at the loop
yes(HP.slice(0, -1).every(([, p], i) => !i || p <= HP[i - 1][1]) && hp(MATI).persen === 0 && hp(TOTAL - 0.1).persen === hp(0).persen && hp(TOTAL - 0.1).batang === hp(0).batang, "the battery runs down and starts again at the loop");
// the formula (DESIGN-mini.md 16 a, j, k), measured on the voice
const W = WORDS as { w: string; a: number; b: number }[], kata = (re: RegExp) => W.find((x) => re.test(x.w))!, reveal = kata(/^langit/i);
yes(kata(/^bukit/i).a < 3 && kata(/^Jadi/).a < 4, "the trouble by 3 s, the first answer by 4 s");
yes(reveal.b / TOTAL > 0.93 && reveal.b / TOTAL < 0.96 && TOTAL - reveal.b <= 4, `the reveal at ${((100 * reveal.b) / TOTAL).toFixed(1)} %, ${(TOTAL - reveal.b).toFixed(2)} s after it`);
const gedung = kata(/^gedung/i).a;
yes(TAGS.every(([t, w]) => t >= gedung || !/gedung|pencakar/i.test(w)) && W.every((x) => x.a >= gedung || !/gedung|pencakar/i.test(x.w)) && TAGS[0][1] === TAGS.at(-1)![1], "nothing names it before the reveal, and the tags loop");

const check = spawnSync(process.execPath, [path.join(ROOT, "scripts", "styleCheck.mjs"), SLUG], { encoding: "utf8" });
yes(check.stdout.length > 0 && !/^FAIL/m.test(check.stdout), `the checker has no FAIL line:\n${check.stdout.split("\n").filter((l) => /^FAIL/.test(l)).join("\n")}`);
console.log(`${SLUG}: ${n} checks ok`);
