import type { Person } from "./draw.ts";

// B121 study combinations. Copy individual fields into the cast literal so
// styleCheck can compare it with the recent videos. The role supplies clothing.
type Portrait = Pick<Person, "head" | "headAspect" | "hair" | "hairColor" | "eyeForm" |
  "eyeSize" | "eyeGap" | "eyeHigh" | "lids" | "mouthW" | "mark" | "stubble" | "lashes" | "glasses" | "mustache">;

export const PORTRAITS: Portrait[] = [
  { hair: "tirai", hairColor: "#352129", head: "hati", eyeForm: "bundar", eyeGap: 1.12, eyeHigh: -0.35, mouthW: 0.86, mark: "bintik" },
  { hair: "rata", hairColor: "#1e202c", head: "tegas", eyeForm: "pipih", eyeGap: 1.03, headAspect: 0.91, mouthW: 1.21, stubble: true },
  { hair: "puncak", hairColor: "#693626", head: "berlian", eyeForm: "tinggi", eyeSize: 1.06, eyeHigh: -0.45, mark: "codet" },
  { hair: "ikal", hairColor: "#302023", head: "pir", eyeForm: "oval", eyeSize: 0.82, eyeGap: 1.2, headAspect: 0.91, mouthW: 1.28, mark: "lesung" },
  { hair: "klimis", hairColor: "#2e2837", head: "lonjong", eyeForm: "pipih", eyeSize: 0.92, eyeGap: 1.12, lids: 0.16, mustache: true },
  { hair: "poni", hairColor: "#513224", head: "lebar", eyeForm: "bundar", eyeSize: 1.12, eyeHigh: -0.7, mouthW: 0.82 },
  { hair: "ombak", hairColor: "#643229", head: "berlian", eyeForm: "oval", eyeGap: 1.18, eyeSize: 1.14, lashes: true, mark: "tahi" },
  { hair: "cepol2", hairColor: "#221b28", head: "bulat", eyeForm: "tinggi", headAspect: 0.91, eyeHigh: -0.6, lashes: true, mouthW: 0.82, mark: "lesung" },
  { hair: "acak", hairColor: "#4a2c1c", head: "kotak", eyeForm: "tinggi", eyeGap: 1.2, eyeSize: 0.92, lids: 0.25, mouthW: 1.22 },
  { hair: "sapuan", hairColor: "#20181a", head: "pir", eyeForm: "bundar", eyeGap: 1.15, glasses: true, eyeHigh: 0.45 },
  { hair: "jabrik", hairColor: "#2a2230", head: "lancip", eyeForm: "pipih", eyeSize: 1.15, headAspect: 1.03, mark: "tahi" },
  { hair: "belah", hairColor: "#3a2416", head: "tegas", eyeForm: "oval", eyeGap: 0.86, eyeHigh: 0.48, mouthW: 0.81, lids: 0.23 },
  { hair: "jambul", hairColor: "#171419", head: "hati", eyeForm: "oval", headAspect: 1.04, eyeSize: 1.2, mark: "lesung" },
  { hair: "cepak", hairColor: "#5a5350", head: "kotak", eyeForm: "bundar", eyeGap: 0.88, headAspect: 0.88, stubble: true, mouthW: 1.25 },
  { hair: "keriting", hairColor: "#2b1b14", head: "bulat", eyeForm: "pipih", eyeGap: 1.22, eyeHigh: -0.5, mark: "bintik" },
  { hair: "undercut", hairColor: "#6b3a1e", head: "lonjong", eyeForm: "tinggi", eyeSize: 0.82, eyeGap: 1.13, eyeHigh: 0.56, mouthW: 1.17 },
];
