// Strumenti per disegnare triangoli precisi in SVG (usati da tutte le mappe di geometria).
const G = {
  P: (x, y) => ({x, y}),
  add: (a, b) => ({x: a.x + b.x, y: a.y + b.y}),
  sub: (a, b) => ({x: a.x - b.x, y: a.y - b.y}),
  mul: (a, k) => ({x: a.x * k, y: a.y * k}),
  len: a => Math.hypot(a.x, a.y),
  unit: a => { const l = Math.hypot(a.x, a.y) || 1; return {x: a.x / l, y: a.y / l}; },
  dist: (a, b) => Math.hypot(a.x - b.x, a.y - b.y),
  mid: (a, b) => ({x: (a.x + b.x) / 2, y: (a.y + b.y) / 2}),
  // piede della perpendicolare da p sulla retta ab
  foot(p, a, b){ const d = G.sub(b, a), t = ((p.x - a.x) * d.x + (p.y - a.y) * d.y) / (d.x * d.x + d.y * d.y);
    return {x: a.x + t * d.x, y: a.y + t * d.y, t}; },
  centroid: (a, b, c) => ({x: (a.x + b.x + c.x) / 3, y: (a.y + b.y + c.y) / 3}),
  circum(a, b, c){
    const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
    const A = a.x * a.x + a.y * a.y, B = b.x * b.x + b.y * b.y, C = c.x * c.x + c.y * c.y;
    return {x: (A * (b.y - c.y) + B * (c.y - a.y) + C * (a.y - b.y)) / d, y: (A * (c.x - b.x) + B * (a.x - c.x) + C * (b.x - a.x)) / d};
  },
  ortho(a, b, c){ const o = G.circum(a, b, c); return {x: a.x + b.x + c.x - 2 * o.x, y: a.y + b.y + c.y - 2 * o.y}; },
  incenter(a, b, c){ const la = G.dist(b, c), lb = G.dist(a, c), lc = G.dist(a, b), s = la + lb + lc;
    return {x: (la * a.x + lb * b.x + lc * c.x) / s, y: (la * a.y + lb * b.y + lc * c.y) / s}; },
  // piede della bisettrice dal vertice a sul lato bc
  bisFoot(a, b, c){ const lb = G.dist(a, c), lc = G.dist(a, b); return G.mul(G.add(G.mul(b, lb), G.mul(c, lc)), 1 / (lb + lc)); },

  // ---- pezzi di SVG ----
  seg: (a, b, col = "#2B2B2B", w = 3, dash = "") => `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`,
  tri: (a, b, c, fill = "#EFE9FB", col = "#2B2B2B", w = 3.5) => `<polygon points="${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}" fill="${fill}" stroke="${col}" stroke-width="${w}" stroke-linejoin="round"/>`,
  dot: (p, col, r = 7) => `<circle cx="${p.x}" cy="${p.y}" r="${r}" fill="${col}" stroke="#fff" stroke-width="2.5"/>`,
  text: (p, t, col = "#2B2B2B", size = 20, w = 700, anchor = "middle") => `<text x="${p.x}" y="${p.y}" fill="${col}" font-size="${size}" font-weight="${w}" text-anchor="${anchor}" dominant-baseline="middle">${t}</text>`,
  circle: (c, r, col, w = 2.5, dash = "8 6") => `<circle cx="${c.x}" cy="${c.y}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" stroke-dasharray="${dash}"/>`,
  // lettere dei vertici, spinte fuori dal triangolo
  labels(a, b, c, names = ["A", "B", "C"], size = 22, off = 20){
    const g = G.centroid(a, b, c);
    return [a, b, c].map((p, i) => G.text(G.add(p, G.mul(G.unit(G.sub(p, g)), off)), names[i], "#2B2B2B", size)).join("");
  },
  // quadratino dell'angolo retto in f, lati verso p1 e p2
  right(f, p1, p2, s = 13, col = "#2B2B2B"){
    const u = G.mul(G.unit(G.sub(p1, f)), s), v = G.mul(G.unit(G.sub(p2, f)), s);
    const a = G.add(f, u), b = G.add(G.add(f, u), v), c = G.add(f, v);
    return `<path d="M${a.x} ${a.y}L${b.x} ${b.y}L${c.x} ${c.y}" fill="none" stroke="${col}" stroke-width="2"/>`;
  },
  // n trattini uguali sul segmento ab (per i lati uguali)
  ticks(a, b, n, col = "#2B2B2B", len = 9){
    const m = G.mid(a, b), d = G.unit(G.sub(b, a)), p = {x: -d.y, y: d.x}; let s = "";
    for (let i = 0; i < n; i++){ const o = G.add(m, G.mul(d, (i - (n - 1) / 2) * 7));
      s += G.seg(G.add(o, G.mul(p, len)), G.add(o, G.mul(p, -len)), col, 2.5); }
    return s;
  },
  // arco dell'angolo in v tra le direzioni verso p e q (n archi = angoli uguali)
  arc(v, p, q, r = 26, col = "#C2410C", n = 1, fill = false){
    let a1 = Math.atan2(p.y - v.y, p.x - v.x), a2 = Math.atan2(q.y - v.y, q.x - v.x);
    let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    let s = "";
    for (let i = 0; i < n; i++){
      const rr = r + i * 6, s1 = {x: v.x + rr * Math.cos(a1), y: v.y + rr * Math.sin(a1)}, e = {x: v.x + rr * Math.cos(a1 + d), y: v.y + rr * Math.sin(a1 + d)};
      s += `<path d="M${fill && i === 0 ? `${v.x} ${v.y}L` : ""}${s1.x} ${s1.y}A${rr} ${rr} 0 0 ${d > 0 ? 1 : 0} ${e.x} ${e.y}${fill && i === 0 ? "Z" : ""}" fill="${fill && i === 0 ? col + "33" : "none"}" stroke="${col}" stroke-width="2.5"/>`;
    }
    return s;
  },
  // punto a metà dell'arco (per scriverci vicino i gradi)
  arcMid(v, p, q, r){ let a1 = Math.atan2(p.y - v.y, p.x - v.x), a2 = Math.atan2(q.y - v.y, q.x - v.x);
    let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    return {x: v.x + r * Math.cos(a1 + d / 2), y: v.y + r * Math.sin(a1 + d / 2)}; },
  // retta lunga che passa per p con direzione d (per gli assi)
  line(p, d, L, col, w = 2.5, dash = ""){ const u = G.unit(d); return G.seg(G.add(p, G.mul(u, -L)), G.add(p, G.mul(u, L)), col, w, dash); },
  // viewBox che contiene tutti i punti, con margine
  fit(pts, pad = 26){ const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
    const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad;
    return `${x0} ${y0} ${Math.max(...xs) - x0 + pad} ${Math.max(...ys) - y0 + pad}`; },
  svg: (vb, body, extra = "") => `<svg viewBox="${vb}" ${extra} font-family="Verdana, DejaVu Sans, Arial, sans-serif" aria-hidden="true">${body}</svg>`
};
