/* B126 (ian 2026-12-06: "narasi jam 4 subuh, tapi langit cerah, harusnya jam 4 subuh masih gelap"): the picture shows the time the narration says.
   `nightWords` finds the words that put a scene in the dark (subuh, dini hari, malam, maghrib, isya, jam satu to empat pagi); styleCheck FLAGs a ricks3 video
   whose narration says one and whose scenes set no `time: "night"` (a FLAG: "untuk pasar subuh" names a market, not the hour). */
const NIGHT = /(?<![\p{L}])(subuh\p{L}*|dini hari|tengah malam|malam\p{L}*|magh?rib|isya|sebelum fajar|jam (?:satu|dua|tiga|empat|[1-4]) pagi)(?![\p{L}])/giu;
/** the night words of a narration, lowercased, in order ("semalam", last night, is not one) */
export const nightWords = (text: string): string[] => [...text.matchAll(NIGHT)].map((m) => m[1].toLowerCase());
