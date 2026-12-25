// The clock of the "Rakit Berirama" style test: picture (scene.ts) and sound (scripts/rakitTest.mjs) both read it, so a part lands on its beat.
export const FPS = 30, BEAT = 0.5, TOTAL = 12;                       // 120 BPM: 15 frames a beat, 6 bars
export const DROP = 1.5, POLE = 2, RIBS = 4, OPEN = 5, STUCK = 6, HANDLE = 7, DONE = 8, GUST = 10, LAUNCH = 10.5, CATCH = 11.5;
export const RIB_STEP = 0.125;                                      // a rib on every 1/16 note, 8 ribs = one half bar
export const ribAt = (k: number): number => RIBS + k * RIB_STEP;

export const STEPS = [                                              // the backdrop of each step, wiped in from the part that landed
  { at: 0, bg: "#5877d8" }, { at: POLE, bg: "#7a55cf" }, { at: RIBS, bg: "#17a894" }, { at: HANDLE, bg: "#ffbe2e" }, { at: GUST, bg: "#5877d8" },
];
export const TEXTS: { a: number; b: number; text: string; part?: boolean }[] = [
  { a: 0, b: 1.25, text: "CUMA PUNYA KAIN" }, { a: DROP - 0.15, b: POLE - 0.03, text: "PEGAL!" },
  { a: POLE, b: 3, text: "+ TONGKAT", part: true }, { a: 3, b: RIBS - 0.03, text: "MASIH BASAH!" },
  { a: RIBS, b: STUCK - 0.03, text: "+ JARI-JARI", part: true }, { a: STUCK, b: HANDLE - 0.03, text: "SUSAH DIBAWA!" }, { a: HANDLE, b: DONE - 0.03, text: "+ GAGANG", part: true },
  { a: DONE, b: GUST - 0.2, text: "JADI PAYUNG!" }, { a: GUST, b: 11.2, text: "WUUUSSS!" }, { a: CATCH, b: TOTAL + 1, text: "CUMA PUNYA KAIN" },
];
