// Moodpad engine, shared by the desktop and mobile prototypes.
// Sample library, ranking by energy (x) and era (y), and pad dragging.
(function () {
  const T = [
    ["Midnight City Lights","Nova Era","EDM",2023,128],["Pulse Sequence","KLTR","EDM",2019,132],
    ["Neon Bloom","Aria Volt","EDM",2015,126],["Strobe Memory","Daft Circuit","EDM",1999,120],
    ["Acid Summer '92","Rave Unit","EDM",1992,138],["Warehouse Anthem","303 State","EDM",1989,135],
    ["Rainy Window Study","tomo.","Lofi",2024,72],["Coffee Shop Tape","Mellow Dept","Lofi",2021,78],
    ["Dusty Keys","Sample Saint","Lofi",2017,82],["VHS Sunset","Cassette Club","Lofi",2012,75],
    ["Boom Bap Archive","Old Soul Beats","Lofi",1996,88],
    ["Trap Cathedral","Young Vela","Hip-hop",2024,145],["City Cypher","M.A.D.E.","Hip-hop",2020,140],
    ["Golden Hour Flow","Verse King","Hip-hop",2014,95],["Block Party '04","Crown Heightz","Hip-hop",2004,98],
    ["Boombox Legends","Original Five","Hip-hop",1991,102],["Breakbeat Origins","DJ Fresh Earl","Hip-hop",1984,108],
    ["Velvet Hours","Sienna Rae","R&B",2023,84],["Slow Burn","Marcus Vell","R&B",2018,68],
    ["After Midnight Call","Deja Smooth","R&B",2009,76],["Silk & Candlelight","The Quiet Storm","R&B",1995,72],
    ["Tender Groove","Soulette","R&B",1986,80],
    ["Glitter Run","Pop Mirage","Pop",2025,118],["Heartline","Stella Nova","Pop",2021,112],
    ["Summer Polaroid","The Brights","Pop",2013,124],["Mall Radio Hit","Y2K Dreamz","Pop",2001,116],
    ["Cassette Crush","Neon Hearts","Pop",1987,122],
    ["Porch Light","Willow Lane","Acoustic",2024,70],["Paper Boats","Finn Adler","Acoustic",2019,64],
    ["Campfire Verses","June & The Pines","Acoustic",2010,76],["Dust Road Ballad","Harlan Gray","Acoustic",1998,68],
    ["Wooden Heart","Folk Letters","Acoustic",1981,74]
  ].map(([n, a, g, y, b]) => ({ n, a, g, y, b }));

  const GENRES = ["All", "EDM", "Lofi", "Hip-hop", "R&B", "Pop", "Acoustic"];
  const DECADES = [1980, 1990, 2000, 2010, 2020];
  const MIN = 1980, MAX = 2026;

  const state = { genre: "All", x: .5, y: .5, eraLo: MIN, eraHi: MAX, eraPick: [] };
  const tempoOf = (x = state.x) => Math.round(60 + x * 90);
  const yearOf = (y = state.y) => Math.round(state.eraHi - y * (state.eraHi - state.eraLo));

  function vibe() {
    const t = state.x < .33 ? "Chill" : state.x < .66 ? "Mid-energy" : "Peak energy";
    const e = state.y < .33 ? "Fresh cuts" : state.y < .66 ? "Modern mix" : "Throwbacks";
    return t + " · " + e;
  }
  function zone() {
    const z = [["late-night drive", 0, 0], ["festival, right now", 1, 0], ["vinyl evening", 0, 1], ["throwback party", 1, 1]]
      .find(([, px, py]) => Math.hypot(state.x - px, state.y - py) < .5);
    return z ? z[0] : null;
  }
  function ranked() {
    const tb = tempoOf(), ty = yearOf();
    return T.filter(t => (state.genre === "All" || t.g === state.genre) && t.y >= state.eraLo && t.y <= state.eraHi)
      .map(t => ({ t, d: Math.abs(t.b - tb) / 90 + Math.abs(t.y - ty) / 46 }))
      .sort((a, b) => a.d - b.d).map(o => o.t);
  }
  function pickEra(d) {
    state.eraPick.push(d);
    if (state.eraPick.length > 2) state.eraPick = [d];
    state.eraLo = Math.min(...state.eraPick);
    state.eraHi = Math.min(MAX, Math.max(...state.eraPick) + 9);
  }
  // Clamp shading heights (in %) for the era range.
  const clamps = () => ({ top: (MAX - state.eraHi) / (MAX - MIN) * 100, bot: (state.eraLo - MIN) / (MAX - MIN) * 100 });

  // Deterministic gradient "cover art" per track, so no real artwork is needed.
  function art(t) {
    let h = 0; for (const c of t.n + t.a) h = (h * 31 + c.charCodeAt(0)) % 360;
    return `linear-gradient(135deg, hsl(${h} 70% 55%), hsl(${(h + 60) % 360} 60% 22%))`;
  }

  // Drag on the pad. onMove(live) while dragging, onRelease() on let go.
  function bindPad(pad, puck, { onMove, onRelease }) {
    let dragging = false;
    const set = (cx, cy) => {
      const r = pad.getBoundingClientRect();
      state.x = Math.min(1, Math.max(0, (cx - r.left) / r.width));
      state.y = Math.min(1, Math.max(0, (cy - r.top) / r.height));
      onMove(true);
      if (Math.random() < .4) {
        const d = document.createElement("div"); d.className = "trail";
        d.style.left = state.x * 100 + "%"; d.style.top = state.y * 100 + "%";
        pad.appendChild(d); setTimeout(() => d.remove(), 900);
      }
    };
    pad.addEventListener("pointerdown", e => { dragging = true; pad.classList.add("drag"); pad.setPointerCapture(e.pointerId); set(e.clientX, e.clientY); });
    pad.addEventListener("pointermove", e => { if (dragging) set(e.clientX, e.clientY); });
    const up = () => { if (!dragging) return; dragging = false; pad.classList.remove("drag"); onRelease(); };
    pad.addEventListener("pointerup", up); pad.addEventListener("pointercancel", up);
    puck.addEventListener("keydown", e => {
      const s = .05, k = e.key;
      if (k === "ArrowLeft") state.x = Math.max(0, state.x - s);
      else if (k === "ArrowRight") state.x = Math.min(1, state.x + s);
      else if (k === "ArrowUp") state.y = Math.max(0, state.y - s);
      else if (k === "ArrowDown") state.y = Math.min(1, state.y + s);
      else return;
      e.preventDefault(); onMove(false); onRelease();
    });
  }

  // Deep link, e.g. #x=0.8&y=0.2&g=EDM&era=1990,2000
  function fromHash() {
    const h = new URLSearchParams(location.hash.slice(1));
    const c = v => Math.min(1, Math.max(0, +v || 0));
    if (GENRES.includes(h.get("g"))) state.genre = h.get("g");
    if (h.has("x")) state.x = c(h.get("x"));
    if (h.has("y")) state.y = c(h.get("y"));
    (h.get("era") || "").split(",").map(Number).filter(d => DECADES.includes(d)).forEach(pickEra);
    return h;
  }

  window.Moodpad = { T, GENRES, DECADES, state, tempoOf, yearOf, vibe, zone, ranked, pickEra, clamps, art, bindPad, fromHash };
})();
