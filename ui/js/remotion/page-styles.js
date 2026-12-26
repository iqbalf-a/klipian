/* klipian, the Styles page (/create-motion/styles): every video style in the repo on one page. A classic script, loaded after page-list.js (VIEW).
   Ready = it has a DESIGN file and `-create` knows it (motion_brief.LOOKS; tests/test_styles.py keeps the two equal).
   Draft = ian likes the look, its DESIGN file is not written yet. Sample = one picture only (remotion/docs/gaya/README.md).
   A draft that gets its DESIGN file: move its line to READY and give it a `look`. */
const STYLES = {
  ready: [
    { look: "2d", name: "2D", text: "Flat drawing, two tones per part. The default look.", design: "DESIGN-2d.md", token: "2d" },
    { look: "iso", name: "2.5D isometric", text: "Isometric sets drawn in code, seen from above.", design: "DESIGN-iso.md", token: "iso" },
    { look: "text", name: "Text", text: "Moving words, numbers and bars. No objects.", design: "DESIGN-text.md", token: "teks" },
    { look: "ricks", name: "Ricks", text: "3D diorama with flat stick people.", design: "DESIGN-ricks.md", token: "ricks" },
    { look: "blocky", name: "Blocky", text: "A living city of blocks and block people.", design: "DESIGN-blocky.md", token: "blocky" },
    { look: "horor", name: "Horror", text: "First-person bodycam in the dark.", design: "DESIGN-horor.md", token: "horor" },
    { look: "mini", name: "Mini", text: "Tiny toy-brick builders. Every fix brings the next problem.", design: "DESIGN-mini.md", token: "mini" },
  ],
  draft: [
    { file: "draft-cutaway.mp4", name: "B. Cutaway", text: "The object is cut open, with name labels on its parts." },
    { file: "draft-chain.mp4", name: "H. Chain reaction and music", text: "A marble causes every step and plays every note." },
    { file: "draft-pixel.mp4", name: "J. 8-bit pixel art", text: "The parts are items of an old video game." },
  ],
  sample: [
    { file: "sample-A.jpg", name: "A. Cinematic" }, { file: "sample-C.jpg", name: "C. Toy" }, { file: "sample-D.jpg", name: "D. X-ray" },
    { file: "sample-E.jpg", name: "E. Pop-up book" }, { file: "sample-F.jpg", name: "F. Clay" }, { file: "sample-I.jpg", name: "I. Living blueprint" },
  ],
};

if (VIEW === "styles") {
  const HEAD = {
    ready: ["Ready to use", "Has a design file. Pick it in New motion, or write the command in Claude Code.", "Ready", "done"],
    draft: ["Draft", "The look is chosen, but its design file is not written yet, so -create does not know it.", "Draft", "needed"],
    sample: ["Samples", "One picture each, not chosen yet.", "Sample", "none"],
  };
  const card = (s, [, , label, state]) => {
    const src = `/ui/img/looks/${s.file || s.look + ".mp4"}`;
    return `<li class="rm-style">
      ${src.endsWith(".jpg") ? `<img src="${src}" alt="${esc(s.name)}" loading="lazy">` : `<video src="${src}#t=0.1" controls loop playsinline preload="metadata" aria-label="Sample of ${esc(s.name)}"></video>`}
      <div class="rm-style-name"><h3>${esc(s.name)}</h3><span class="rm-chip" data-state="${state}">${label}</span></div>
      ${s.text ? `<p class="rm-hint">${esc(s.text)}</p>` : ""}
      ${s.design ? `<p class="rm-hint"><code>${esc(s.design)}</code><br><code>-create ${esc(s.token)} "topic"</code></p>` : state === "needed" ? '<p class="rm-hint">No design file yet</p>' : ""}</li>`;
  };
  byId("rmStylesPane").innerHTML = Object.entries(HEAD).map(([k, h]) => `<section class="ws-panel rm-styles-sec">
      <h2 class="rm-h2">${h[0]} (${STYLES[k].length})</h2><p class="rm-hint">${h[1]}</p>
      <ul class="rm-styles">${STYLES[k].map((s) => card(s, h)).join("")}</ul></section>`).join("");
}
