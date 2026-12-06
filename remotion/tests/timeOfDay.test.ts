/* B126 time of day (src/ricks3/timeOfDay.ts): `npm test`. The night words put a scene in the dark; "semalam" (last night) and day words do not. */
import assert from "node:assert/strict";
import { nightWords } from "../src/ricks3/timeOfDay.ts";

let n = 0;
const eq = (a: unknown, b: unknown, what: string) => { n++; assert.deepEqual(a, b, what); };
eq(nightWords("Jam empat subuh, mobil bak pasar sudah klakson."), ["subuh"], "jam empat subuh is night");
eq(nightWords("Besok subuhnya, Bayu yang menuang."), ["subuhnya"], "subuhnya is night");
eq(nightWords("Air sisa semalam dituang lagi."), [], "semalam (last night) is not the scene's time");
eq(nightWords("Tengah malam dia bangun, malamnya hujan."), ["tengah malam", "malamnya"], "tengah malam and malamnya");
eq(nightWords("Jam 3 pagi pasar sudah ramai; habis Maghrib dia pulang."), ["jam 3 pagi", "maghrib"], "jam 3 pagi and maghrib");
eq(nightWords("Siang bolong, matahari terik, jam sembilan pagi."), [], "day words are not night");
console.log(`timeOfDay: ${n} checks passed`);
