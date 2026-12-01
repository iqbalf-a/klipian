/* The pure part of the captions (grouping and timing), so Node can check it. */
export type CapWord = { w: string; a: number; b: number };
export const CAPTION_Y = 0.708;
type Group = { text: string; a: number; b: number };
/** group the words into captions, ONE word each by default (ian, 2026-12-01: "perbaiki teks muncul tiap 1 kata saja"); a sentence end or a gap longer than 0.35 s closes a group.
    A word stays on screen until the next word starts when the gap is 0.35 s or less (no flicker inside a phrase). */
export function captionGroups(words: CapWord[], max = 1): Group[] {
  const out: Group[] = []; let cur: CapWord[] = [];
  const flush = () => { if (cur.length) out.push({ text: cur.map((x) => x.w.replace(/[.,!?;:]+$/, "")).join(" "), a: cur[0].a, b: cur[cur.length - 1].b }); cur = []; };
  words.forEach((x, i) => { cur.push(x); const end = /[.!?]$/.test(x.w) || cur.length >= max || (words[i + 1] && words[i + 1].a - x.b > 0.35); if (end) flush(); });
  flush();
  out.forEach((g, i) => { const n = out[i + 1]; if (n && !/[.!?]$/.test(words.find((x) => x.a === g.a)?.w ?? "") && n.a - g.b <= 0.35) g.b = n.a - 0.03; });
  return out;
}
/** the caption on screen at t: it appears at its first word and stays until the next one starts (or 0.25 s after its last word) */
export const captionAt = (groups: Group[], t: number) => { let cur = ""; for (const g of groups) if (t >= g.a - 0.03 && t < g.b + 0.25) cur = g.text; return cur; };
