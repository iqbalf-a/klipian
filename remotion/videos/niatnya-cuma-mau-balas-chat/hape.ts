/* The phone of "balas chat", in its real size (0.16 m): half a man of this crew. What it shows comes from jam.ts. Drawn in code (B105). */
import * as T from "three";
import { canvasTex } from "../../src/blocky/lowpoly.ts";
import { std } from "../../src/mini/alat.ts";
import { bake, cat, kotak, putar } from "./bahan.ts";
import { HP, hp } from "./jam.ts";

type Ctx = CanvasRenderingContext2D;
const W = 480, H = 1000, kotakG = (g: Ctx, x: number, y: number, w: number, h: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
/** the screen: the bars, the battery and the chat. `kirim`: 0 not sent, 1 on its way */
const layar = (batang: number, persen: number, kirim: number, basah = false) => canvasTex(W, H, (g) => {
  if (!document.fonts.check("700 40px Outfit")) throw new Error("the font is not there yet: build the world inside <View> (DESIGN-mini.md 16 e)");
  g.fillStyle = "#0e0f12"; g.fillRect(0, 0, W, H); if (!persen) { g.strokeStyle = "#e5392f"; g.lineWidth = 12; g.strokeRect(150, 440, 160, 90); g.fillStyle = "#e5392f"; g.fillRect(316, 466, 16, 38); g.fillRect(162, 452, 14, 66); return; }
  g.fillStyle = "#dff0e2"; g.fillRect(0, 0, W, H); g.fillStyle = "#123c35"; g.fillRect(0, 0, W, 268);
  // the bars, large enough to be read on a phone
  for (let i = 0; i < 4; i++) kotakG(g, 30 + i * 40, 118 - i * 26, 30, 42 + i * 26, 7, i < batang ? "#7cf08a" : "rgba(255,255,255,.24)");
  if (!batang) { g.strokeStyle = "#ff4a3d"; g.lineWidth = 17; g.lineCap = "round"; g.beginPath(); g.moveTo(54, 52); g.lineTo(154, 152); g.moveTo(154, 52); g.lineTo(54, 152); g.stroke(); }
  const merah = persen < 10 ? "#ff5a47" : "#7cf08a"; g.strokeStyle = "#ffffff"; g.lineWidth = 7; g.strokeRect(350, 62, 86, 46); g.fillStyle = "#ffffff"; g.fillRect(440, 75, 9, 20); g.fillStyle = merah; g.fillRect(357, 69, 9 + persen * 1.6, 32); g.fillStyle = merah; g.font = "700 76px Outfit, sans-serif"; g.textAlign = "right"; g.textBaseline = "middle"; g.fillText(`${persen}%`, 336, 88);
  g.fillStyle = "#ffffff"; g.textAlign = "left"; g.font = "700 50px Outfit, sans-serif"; g.beginPath(); g.fillStyle = "#f2b632"; g.arc(64, 214, 32, 0, 7); g.fill(); g.fillStyle = "#ffffff"; g.fillText("Ibu", 114, 216);
  kotakG(g, 24, 316, 356, 190, 30, "#ffffff"); g.fillStyle = "#1c2422"; g.font = "700 62px Outfit, sans-serif"; g.fillText("Mau makan", 52, 376); g.fillText("apa?", 52, 444);
  kotakG(g, 120, 548, 336, 118, 30, "#a9e88f"); g.fillStyle = "#1c2422"; g.fillText("Terserah", 150, 608);
  if (kirim) { kotakG(g, 120, 700, 336, 24, 12, "rgba(20,60,50,.25)"); kotakG(g, 120, 700, 236, 24, 12, "#1f9a5a"); g.fillStyle = "#1f6a48"; g.font = "700 46px Outfit, sans-serif"; g.fillText("Mengirim…", 176, 768); }
  else { kotakG(g, 120, 690, 336, 78, 22, "#e5392f"); g.fillStyle = "#ffffff"; g.font = "700 46px Outfit, sans-serif"; g.fillText("! Gagal kirim", 142, 731); }
  kotakG(g, 24, 860, 350, 92, 46, "#ffffff"); g.fillStyle = "#1f9a5a"; g.beginPath(); g.arc(420, 906, 42, 0, 7); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(402, 884); g.lineTo(444, 906); g.lineTo(402, 928); g.fill();
  if (basah) for (let i = 0; i < 46; i++) { const x = (i * 137.5) % W, y = (i * 293.3) % H, r = 9 + ((i * 7) % 19); const d = g.createRadialGradient(x - r * 0.3, y - r * 0.4, 1, x, y, r); d.addColorStop(0, "rgba(255,255,255,.95)"); d.addColorStop(0.5, "rgba(170,215,240,.5)"); d.addColorStop(1, "rgba(60,110,150,.55)"); g.fillStyle = d; g.beginPath(); g.ellipse(x, y, r, r * 1.2, 0, 0, 7); g.fill(); }
});

/** one phone: its origin is the middle of its lower edge, the screen looks to +z */
export function createHape(root: T.Object3D) {
  const g = new T.Group(); root.add(g); const body = new T.Mesh(bake([kotak(0.08, 0.16, 0.009, [0, 0.08, 0], () => "#2b3440", undefined, 0.004), kotak(0.024, 0.024, 0.005, [0.02, 0.138, -0.006], () => "#151a20"), putar([[0, 0], [0.007, 0], [0.007, 0.002], [0, 0.002]], [0.02, 0.138, -0.0085], () => "#7fb2d8", [-Math.PI / 2, 0, 0], 14), kotak(0.002, 0.02, 0.005, [0.041, 0.1, 0], () => "#8d979c"), kotak(0.05, 0.05, 0.001, [0, 0.07, -0.0049], () => "#e2574c")]), cat(0.35)); body.castShadow = true; body.userData.noLine = true; g.add(body);
  const maps = new Map<string, T.Texture>(), ambil = (k: string, b: number, p: number, s: number, w: boolean) => { const m = layar(b, p, s, w); maps.set(k, m); return m; };
  for (const [, p, b] of HP) { ambil(`${b}/${p}/0`, b, p, b >= 4 ? 1 : 0, false); ambil(`${b}/${p}/1`, b, p, 0, true); }
  const mat = new T.MeshBasicMaterial({ map: maps.get("0/5/0"), toneMapped: false }), muka = new T.Mesh(new T.PlaneGeometry(0.0725, 0.151), mat); muka.position.set(0, 0.08, 0.0049); muka.userData.noLine = true; g.add(muka);
  const kilau = new T.Mesh(new T.PlaneGeometry(0.0725, 0.151), std("#ffffff", 0.08, { transparent: true, opacity: 0.07, depthWrite: false })); kilau.position.set(0, 0.08, 0.0054); kilau.castShadow = false; g.add(kilau);
  return { g, update(t: number, basah: boolean) { const { persen, batang } = hp(t), m = maps.get(`${batang}/${persen}/${basah && persen ? 1 : 0}`)!; if (mat.map !== m) { mat.map = m; } } };
}
