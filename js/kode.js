// Kodevisualisering: pseudokoden fra teorisidene, linje for linje, med tilstanden ved siden av.
// Koden hentes fra TEMA[..].pseudo, så linjenumrene alltid er de samme som i teorien.
(function(){
"use strict";
const EXT = window.EXT = window.EXT || {}; EXT.routes = EXT.routes || {}; EXT.bind = EXT.bind || {}; EXT.search = EXT.search || [];

const css = document.createElement("style");
css.textContent = `
.kv-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:1rem;align-items:start}
@media (max-width:900px){.kv-grid{grid-template-columns:minmax(0,1fr)}}
.kv-kode{background:var(--panel);border:1px solid var(--line);border-radius:10px;overflow-x:auto;position:sticky;top:.5rem}
@media (max-width:900px){.kv-kode{position:static}}
.kv-kode pre{margin:0;padding:.45rem 0;font:12.5px/1.55 var(--mono);background:none;border:0}
.kv-kode .ln{display:block;padding:0 .7rem;white-space:pre;border-left:4px solid transparent}
.kv-kode .ln.on{background:var(--warn-soft);border-left-color:var(--warn);font-weight:700}
.kv-kode .ln.k{color:var(--muted)}
.kv-kode .blk+.blk{border-top:1px dashed var(--line)}
.kv-note{background:var(--accent-soft);border-radius:8px;padding:.55rem .75rem;margin:.6rem 0;min-height:2.6em;font-size:.96rem}
.kv-state>*{margin-bottom:.75rem}
.kv-an{font:600 12px var(--sans);color:var(--muted);margin-bottom:.2rem}
.kv-cells{display:flex;gap:3px;flex-wrap:wrap}
.kv-c{min-width:32px;text-align:center;border:1px solid var(--line);border-radius:6px;background:var(--panel);padding:.18rem .15rem 0}
.kv-c .kv-v{display:block;font:600 14px var(--mono);min-height:1.3em}
.kv-c small{display:block;font-size:10px;color:var(--muted)}
.kv-c .kv-p{display:block;font:700 11px var(--mono);color:var(--accent);min-height:1.2em}
.kv-c.ok{background:var(--ok-soft);border-color:var(--ok)}
.kv-c.hl{background:var(--warn-soft);border-color:var(--warn);border-width:2px}
.kv-c.src{background:var(--accent-soft);border-color:var(--accent)}
.kv-c.piv{background:var(--bad-soft);border-color:var(--bad)}
.kv-c.dim{opacity:.4}
.kv-vars{display:flex;gap:.35rem;flex-wrap:wrap}
.kv-vars span{font:600 12.5px var(--mono);background:var(--panel);border:1px solid var(--line);border-radius:6px;padding:.15rem .45rem}
.kv-stack{font:12px var(--mono);color:var(--muted)}
.kv-stack b{color:var(--ink)}
.kv-l{font:13px var(--mono)}
.kv-l .it{display:inline-block;border:1px solid var(--line);border-radius:5px;padding:0 .35rem;margin:1px 2px;background:var(--panel)}
.kv-l .it.ok{background:var(--ok-soft);border-color:var(--ok)}.kv-l .it.hl{background:var(--warn-soft);border-color:var(--warn)}.kv-l .it.dim{opacity:.4;text-decoration:line-through}
.kv-t table{border-collapse:collapse;font:12.5px var(--mono)}
.kv-t th,.kv-t td{border:1px solid var(--line);padding:.18rem .42rem;text-align:center;min-width:1.7em}
.kv-t th{background:var(--bg);color:var(--muted);font-weight:600}
.kv-t td.ok{background:var(--ok-soft)}.kv-t td.hl{background:var(--warn-soft);font-weight:700;outline:2px solid var(--warn)}.kv-t td.src{background:var(--accent-soft)}.kv-t td.dim{color:var(--muted)}.kv-t td.blk{background:var(--ink);color:var(--bg)}.kv-t td.piv{background:var(--bad-soft)}.kv-t td.sti{background:var(--ok);color:#fff;font-weight:700}
.kv-svg svg{width:100%;height:auto;max-height:360px;background:var(--panel);border:1px solid var(--line);border-radius:10px}
.kv-svg .n circle{fill:var(--panel);stroke:var(--muted);stroke-width:2}.kv-svg .n text{font:600 14px var(--sans);fill:var(--ink);text-anchor:middle;dominant-baseline:central}
.kv-svg .n.gra circle{fill:var(--warn-soft);stroke:var(--warn)}.kv-svg .n.svart circle{fill:var(--accent);stroke:var(--accent)}.kv-svg .n.svart text.id{fill:var(--accent-ink)}
.kv-svg .n.aktiv circle{fill:var(--ok-soft);stroke:var(--ok);stroke-width:4}.kv-svg .n.hl circle{fill:var(--warn-soft);stroke:var(--warn);stroke-width:3.5}.kv-svg .n.src circle{fill:var(--accent-soft);stroke:var(--accent);stroke-width:2.5}.kv-svg .n.ok circle{fill:var(--ok-soft);stroke:var(--ok)}.kv-svg .n.dim{opacity:.45}
.kv-svg .n .lab{font:600 11.5px var(--mono);fill:var(--accent)}
.kv-svg .e line,.kv-svg .e path{stroke:var(--line);stroke-width:2.4;fill:none}.kv-svg .e text{font:600 11.5px var(--mono);fill:var(--muted);text-anchor:middle;dominant-baseline:central}
.kv-svg .e.tre line,.kv-svg .e.tre path{stroke:var(--accent);stroke-width:4.5}.kv-svg .e.aktiv line,.kv-svg .e.aktiv path{stroke:var(--ok);stroke-width:4.5}
.kv-svg .e.bak line{stroke:var(--bad);stroke-dasharray:6 4}.kv-svg .e.fram line{stroke:var(--warn);stroke-dasharray:2 4}.kv-svg .e.kryss line{stroke:var(--muted);stroke-dasharray:8 4}
.kv-svg .e.forkastet line{stroke:var(--bad);stroke-dasharray:6 5;opacity:.6}.kv-svg .e.sti line{stroke:var(--ok);stroke-width:5.5}
.kv-svg .e.tre text,.kv-svg .e.aktiv text,.kv-svg .e.sti text{fill:var(--ink)}.kv-svg .bg{fill:var(--panel)}
.kv-svg .bar{fill:var(--line)}.kv-svg .bar.ok{fill:var(--ok)}.kv-svg .bar.hl{fill:var(--warn)}.kv-svg .bar.dim{opacity:.35}
.kv-svg .ax{font:11px var(--mono);fill:var(--muted)}
.kv-ctl{display:flex;gap:.4rem;flex-wrap:wrap;align-items:center;margin:.6rem 0}
.kv-ctl input[type=range]{flex:1;min-width:140px}
.kv-inn{display:flex;gap:.5rem;flex-wrap:wrap;align-items:flex-end;margin:.4rem 0 .2rem}
.kv-inn label{font-size:.85rem;color:var(--muted);display:flex;flex-direction:column;gap:.15rem}
.kv-inn input{font:13px var(--mono);padding:.35rem .5rem;border:1px solid var(--line);border-radius:6px;background:var(--panel);color:var(--ink);min-width:12rem}
.kv-feil{color:var(--bad);font-size:.9rem}
.kv-valg{display:flex;flex-wrap:wrap;gap:.35rem;margin:.3rem 0 .8rem}
.kv-valg .btn{padding:.32rem .65rem;font-size:.85rem}.kv-valg .btn.ov{border-style:dashed}.kv-valg .sep{align-self:center;font-size:.78rem;color:var(--muted);margin-left:.3rem}
.kv-res{font-weight:600}
.pseudo-vis{display:flex;flex-wrap:wrap;gap:.4rem;margin:-.3rem 0 1rem}
.pseudo-vis a{font-size:.85rem}
`;
document.head.appendChild(css);

// ---------- hjelpere ----------
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt = x => x === Infinity ? "∞" : x === -Infinity ? "−∞" : x === null || x === undefined ? "NIL" : x;
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const kopi = o => structuredClone(o);
function tall(s, navn, {min = -999, max = 9999, len = [1, 12]} = {}){
  const v = String(s).trim().split(/[\s,;]+/).filter(Boolean).map(Number);
  if (v.some(x => !Number.isInteger(x))) throw new Error(`${navn}: bruk bare heltall, skilt med mellomrom.`);
  if (v.length < len[0] || v.length > len[1]) throw new Error(`${navn}: bruk ${len[0]}–${len[1]} tall.`);
  if (v.some(x => x < min || x > max)) throw new Error(`${navn}: tallene må ligge mellom ${min} og ${max}.`);
  return v;
}
const tilf = (n, a, b) => Array.from({length: n}, () => R(a, b)).join(" ");
const unike = (n, a, b) => { const s = new Set(); while (s.size < n) s.add(R(a, b)); return [...s]; };

// Henter pseudokoden fra teorien og deler den i blokker (én per prosedyre).
function blokker(tid){
  const t = (window.TEMA || []).find(x => x.id === tid);
  return delBlokker(t ? t.pseudo : "");
}
function delBlokker(tekst){
  const res = []; let cur = null;
  for (const line of tekst.split("\n")){
    if (!line.trim()){ cur = null; continue; }
    if (!cur){ cur = {navn: (line.match(/^([A-Z][A-Z-]*)/) || [, ""])[1], linjer: []}; res.push(cur); }
    cur.linjer.push(line);
  }
  return res;
}
function radFor(blokk, l){
  if (!l) return -1;
  const nummer = blokk.linjer.map(x => (x.match(/^(\d+)\s/) || [])[1]);
  if (nummer.some(Boolean)) return nummer.findIndex(x => x !== undefined && +x === l);
  return l - 1;
}

// ---------- tegning av tilstand ----------
function rArr(a){
  const b = a.b ?? 1, ptr = {};
  for (const [k, ix] of Object.entries(a.p || {})) if (ix !== null && ix !== undefined) (ptr[ix] = ptr[ix] || []).push(k);
  return `<div><div class="kv-an">${esc(a.n)}</div><div class="kv-cells">${a.v.map((x, k) => { const ix = k + b; return `<div class="kv-c ${(a.c || {})[ix] || ""}"><span class="kv-v">${x === undefined || x === null || x === "" ? "&nbsp;" : esc(fmt(x))}</span><small>${a.uten ? "" : ix}</small><b class="kv-p">${(ptr[ix] || []).join(",")}</b></div>`; }).join("")}</div></div>`;
}
function rTab(t){
  return `<div class="kv-t"><div class="kv-an">${esc(t.n)}</div><div style="overflow-x:auto"><table><tr><th>${esc(t.hj || "")}</th>${t.ch.map(h => `<th>${esc(h)}</th>`).join("")}</tr>${t.v.map((row, r) => `<tr><th>${esc(t.rh[r])}</th>${row.map((x, c) => `<td class="${(t.c || {})[r + "," + c] || ""}">${x === "" ? "" : esc(fmt(x))}</td>`).join("")}</tr>`).join("")}</table></div></div>`;
}
function rListe(l){
  return `<div class="kv-l"><b>${esc(l.n)}</b> = ${l.mengde ? "{" : "⟨"} ${l.v.map(x => typeof x === "object" ? `<span class="it ${x.c || ""}">${esc(x.t)}</span>` : `<span class="it">${esc(x)}</span>`).join(" ")} ${l.mengde ? "}" : "⟩"}</div>`;
}
function rKjeder(k){
  return `<div class="kv-l"><div class="kv-an">${esc(k.n)}</div>${k.rader.map(r => `<div><span class="it ${r.c || ""}" style="min-width:3.2em">${esc(r.lab)}</span> ${r.v.length ? r.v.map((x, i) => `→ <span class="it ${i === r.hl ? "hl" : ""}">${esc(x)}</span>`).join(" ") : "<span class=\"small muted\">tom</span>"}</div>`).join("")}</div>`;
}
function rGraf(G, st){
  const P = G.pos, W = G.w || 600, H = G.h || 340;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Graf">`;
  if (G.dir) s += `<defs><marker id="kvpil" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--muted)"/></marker></defs>`;
  const har = new Set(G.kanter.map(k => k[0] + ">" + k[1]));
  G.kanter.forEach(k => {
    const id = k[0] + ">" + k[1], cls = (st.e || {})[id] || "";
    let [x1, y1] = P[k[0]], [x2, y2] = P[k[1]]; const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), r = 22;
    const nx = -dy / L, ny = dx / L, off = G.dir && har.has(k[1] + ">" + k[0]) ? 7 : 0;
    x1 += nx * off; y1 += ny * off; x2 += nx * off; y2 += ny * off;
    const ax = x1 + dx * r / L, ay = y1 + dy * r / L, bx = x2 - dx * (r + (G.dir ? 3 : 0)) / L, by = y2 - dy * (r + (G.dir ? 3 : 0)) / L;
    const mx = (x1 + x2) / 2 + nx * (off ? 11 : 12), my = (y1 + y2) / 2 + ny * (off ? 11 : 12);
    const lab = (st.el || {})[id] ?? (G.vekt ? k[2] : "");
    s += `<g class="e ${cls}"><line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" ${G.dir ? 'marker-end="url(#kvpil)"' : ""}/>${lab !== "" ? `<rect class="bg" x="${mx - 19}" y="${my - 9}" width="38" height="18" rx="4"/><text x="${mx}" y="${my}">${esc(lab)}</text>` : ""}</g>`;
  });
  Object.keys(P).forEach(v => {
    const [x, y] = P[v], cls = (st.n || {})[v] || "", lab = (st.nl || {})[v];
    s += `<g class="n ${cls}"><circle cx="${x}" cy="${y}" r="21"/><text class="id" x="${x}" y="${y}">${esc(v)}</text>${lab !== undefined && lab !== "" ? `<text class="lab" x="${x}" y="${y > H / 2 ? y + 36 : y - 34}" text-anchor="middle">${esc(lab)}</text>` : ""}</g>`;
  });
  return `<div class="kv-svg">${s}</svg></div>`;
}
// Skog av binærtrær: nodes = {id: {t, l, r, u}}, roots = [id]
function rTre(tr){
  const pos = {}; let x = 0, dyp = 0;
  const walk = (id, d) => { if (id === null || id === undefined || !tr.nodes[id]) return; const n = tr.nodes[id]; walk(n.l, d + 1); pos[id] = [x++, d]; dyp = Math.max(dyp, d); walk(n.r, d + 1); };
  tr.roots.forEach(r => { walk(r, 0); x += 0.6; });
  const N = Math.max(1, x), step = Math.min(56, 560 / N), W = 600, H = 60 + dyp * 62 + (Object.values(tr.nodes).some(n => n.u) ? 22 : 0);
  const P = id => [20 + step / 2 + pos[id][0] * step + (560 - step * N) / 2, 32 + pos[id][1] * 62];
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Tre">`;
  Object.keys(pos).forEach(id => { const n = tr.nodes[id]; [n.l, n.r].forEach((c, i) => { if (c !== null && c !== undefined && pos[c]){ const [a, b] = P(id), [c2, d2] = P(c); s += `<g class="e ${(tr.e || {})[id + ">" + c] || ""}"><line x1="${a}" y1="${b}" x2="${c2}" y2="${d2}"/>${tr.bit ? `<text x="${(a + c2) / 2 + (i ? 8 : -8)}" y="${(b + d2) / 2 - 4}">${i}</text>` : ""}</g>`; } }); });
  Object.keys(pos).forEach(id => { const [a, b] = P(id), n = tr.nodes[id]; s += `<g class="n ${(tr.c || {})[id] || ""}"><circle cx="${a}" cy="${b}" r="${Math.min(19, step / 2 - 1)}"/><text class="id" x="${a}" y="${b}" style="font-size:${step < 36 ? 11 : 13}px">${esc(n.t)}</text>${n.u ? `<text class="lab" x="${a}" y="${b + 30}" text-anchor="middle">${esc(n.u)}</text>` : ""}</g>`; });
  return `<div class="kv-svg">${s}</svg></div>`;
}
// Skog av trær med vilkårlig mange barn: nodes = {id: {t, k: [barn], kl: [kantetiketter], u}}, roots = [id]
function rSkog(tr){
  const pos = {}; let x = 0, dyp = 0;
  const walk = (id, d) => { const n = tr.nodes[id]; if (!n) return; dyp = Math.max(dyp, d); const k = (n.k || []).filter(c => tr.nodes[c]);
    if (!k.length){ pos[id] = [x++, d]; return; } k.forEach(c => walk(c, d + 1)); pos[id] = [(pos[k[0]][0] + pos[k[k.length - 1]][0]) / 2, d]; };
  tr.roots.forEach(r => { walk(r, 0); x += 0.5; });
  const N = Math.max(1, x - 0.5), step = Math.min(60, 560 / N), W = 600, dy = 58, H = 50 + dyp * dy + (Object.values(tr.nodes).some(n => n.u) ? 20 : 0);
  const P = id => [20 + step / 2 + pos[id][0] * step + (560 - step * N) / 2, 28 + pos[id][1] * dy], r = Math.min(18, step / 2 - 2);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Tre">`;
  Object.keys(pos).forEach(id => { const n = tr.nodes[id]; (n.k || []).forEach((c, i) => { if (!pos[c]) return; const [a, b] = P(id), [c2, d2] = P(c); s += `<g class="e ${(tr.e || {})[id + ">" + c] || ""}"><line x1="${a}" y1="${b}" x2="${c2}" y2="${d2}"/>${n.kl && n.kl[i] !== undefined ? `<rect class="bg" x="${(a + c2) / 2 - 8}" y="${(b + d2) / 2 - 8}" width="16" height="16" rx="3"/><text x="${(a + c2) / 2}" y="${(b + d2) / 2}">${esc(n.kl[i])}</text>` : ""}</g>`; }); });
  Object.keys(pos).forEach(id => { const [a, b] = P(id), n = tr.nodes[id]; s += `<g class="n ${(tr.c || {})[id] || ""}"><circle cx="${a}" cy="${b}" r="${r}"/><text class="id" x="${a}" y="${b}" style="font-size:${step < 36 ? 10 : 12}px">${esc(n.t)}</text>${n.u !== undefined && n.u !== "" ? `<text class="lab" x="${a}" y="${b + r + 11}" text-anchor="middle">${esc(n.u)}</text>` : ""}</g>`; });
  return `<div class="kv-svg">${s}</svg></div>`;
}
function heapTre(A, hs, c = {}){
  const nodes = {}; for (let i = 1; i <= hs; i++) nodes[i] = {t: A[i - 1], l: 2 * i <= hs ? 2 * i : null, r: 2 * i + 1 <= hs ? 2 * i + 1 : null};
  return {roots: hs ? [1] : [], nodes, c};
}
function rTid(t){
  const maks = Math.max(...t.iv.map(x => x[1])), W = 600, H = 26 + t.iv.length * 21, sx = v => 40 + v / maks * 540;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Tidslinje">`;
  for (let v = 0; v <= maks; v += maks > 20 ? 5 : 2) s += `<text class="ax" x="${sx(v)}" y="12" text-anchor="middle">${v}</text>`;
  t.iv.forEach(([a, b, c, lab], i) => { const y = 20 + i * 21; s += `<rect class="bar ${c || ""}" x="${sx(a)}" y="${y}" width="${Math.max(2, sx(b) - sx(a))}" height="15" rx="3"/><text class="ax" x="30" y="${y + 11}" text-anchor="end">${esc(lab)}</text>`; });
  return `<div class="kv-svg">${s}</svg></div>`;
}
function tegnTilstand(viz, st){
  let h = "";
  if (st.stack && st.stack.length) h += `<div class="kv-stack">Kallstakk: ${st.stack.map((x, i) => i === st.stack.length - 1 ? `<b>${esc(x)}</b>` : esc(x)).join(" › ")}</div>`;
  if (st.vars) h += `<div class="kv-vars">${Object.entries(st.vars).map(([k, v]) => `<span>${esc(k)} = ${esc(fmt(v))}</span>`).join("")}</div>`;
  if (st.graf) h += rGraf(st.grafG || viz.G, st.graf);
  if (st.tre) h += rTre(st.tre);
  if (st.skog) h += rSkog(st.skog);
  if (st.tid) h += rTid(st.tid);
  (st.arrs || []).forEach(a => h += rArr(a));
  (st.tabs || []).forEach(t => h += rTab(t));
  (st.lister || []).forEach(l => h += rListe(l));
  if (st.kjeder) h += rKjeder(st.kjeder);
  if (st.res) h += `<div class="kv-res">${esc(st.res)}</div>`;
  return h;
}

// ---------- algoritmene ----------
// Hver lag(...) returnerer en liste med steg: {b: blokknavn, l: linjenummer, note, ...tilstand}
const V = [];

// T01 Insertion-Sort
V.push({id:"insertion-sort", navn:"Insertion-Sort", t:"T01", blokker:["INSERTION-SORT"],
 inn:[{k:"A", lab:"Tabell A", def:"5 2 4 6 1 3", tilf:() => tilf(7, 1, 30)}],
 lag({A}){
  const a = [null, ...tall(A, "A", {len: [1, 12]})], n = a.length - 1, S = [];
  let i = null, j = null, key = null;
  const snap = (l, note, c = {}) => { const cc = {}; if (i) for (let k = 1; k < i; k++) cc[k] = "ok"; Object.assign(cc, c);
    S.push({l, note, arrs:[{n:"A", v:a.slice(1), p:{i: i && i <= n ? i : null, j: j && j >= 1 ? j : null}, c:cc}], vars:{n, i: i ?? "–", key: key ?? "–", j: j ?? "–"}}); };
  snap(0, `Start: A har ${n} elementer. Grønt viser den delen som er sortert.`);
  for (i = 2; i <= n; i++){
    snap(1, `i = ${i}. A[1..${i - 1}] er sortert (invarianten).`);
    key = a[i]; snap(2, `key = A[${i}] = ${key}. Plassen er nå «ledig».`, {[i]: "hl"});
    j = i - 1; snap(3, `j = ${j}: begynn å sammenligne bakover.`, {[j + 1]: "hl"});
    for (;;){
      const ok = j > 0 && a[j] > key;
      snap(4, j > 0 ? `A[${j}] = ${a[j]} ${a[j] > key ? ">" : "≤"} key = ${key}, så ${ok ? "flytt A[" + j + "] ett hakk til høyre" : "løkka stopper"}.` : "j = 0, så løkka stopper.", j > 0 ? {[j]: "src", [j + 1]: "hl"} : {[1]: "hl"});
      if (!ok) break;
      a[j + 1] = a[j]; snap(5, `A[${j + 1}] = A[${j}] = ${a[j]}.`, {[j]: "hl", [j + 1]: "src"});
      j--; snap(6, `j = ${j}.`, {[j + 1]: "hl"});
    }
    a[j + 1] = key; snap(7, `A[${j + 1}] = key = ${key}. Nå er A[1..${i}] sortert.`, {[j + 1]: "hl"});
  }
  snap(1, `i = ${n + 1} > n, så løkka er ferdig.`); i = n + 1; key = null; j = null;
  snap(0, "Ferdig: hele A er sortert.");
  return S;
 }});

// T02 Sirkulær kø
V.push({id:"ko", navn:"Enqueue/Dequeue", t:"T02", blokker:["ENQUEUE", "DEQUEUE"],
 inn:[{k:"ops", lab:"Operasjoner (tall = ENQUEUE, - = DEQUEUE)", def:"4 1 3 - 8 - 5 7 - - - 2 9 -", tilf:() => { let s = [], m = 0; for (let t = 0; t < 10; t++){ if (m > 0 && (m >= 5 || Math.random() < .35)){ s.push("-"); m--; } else { s.push(R(1, 20)); m++; } } return s.join(" "); }},
      {k:"n", lab:"Størrelse n", def:"6", tilf:() => "6"}],
 lag({ops, n}){
  const size = tall(n, "n", {min: 2, max: 10, len: [1, 1]})[0];
  const op = String(ops).trim().split(/\s+/).filter(Boolean); if (!op.length || op.length > 16) throw new Error("Bruk 1–16 operasjoner.");
  const Q = Array(size).fill(""); let head = 1, tail = 1, m = 0; const S = [];
  const inQ = () => { const c = {}; let k = head; for (let t = 0; t < m; t++){ c[k] = "ok"; k = k === size ? 1 : k + 1; } for (let k2 = 1; k2 <= size; k2++) if (!c[k2]) c[k2] = "dim"; return c; };
  const snap = (b, l, note, extra = {}) => S.push({b, l, note, arrs:[{n:"Q", v:Q.slice(), p:{head, tail}, c:{...inQ(), ...extra}}], vars:{"Q.size": size, "Q.head": head, "Q.tail": tail, "antall": m}});
  snap("ENQUEUE", 0, `Tom kø med ${size} plasser. head = tail = 1. Grønt er elementene i køen. Køen rommer høyst n − 1 = ${size - 1}.`);
  for (const o of op){
    if (o === "-"){
      if (m === 0) throw new Error("DEQUEUE på tom kø (underflyt). Endre operasjonene.");
      const x = Q[head - 1]; snap("DEQUEUE", 1, `DEQUEUE: x = Q[${head}] = ${x}.`, {[head]: "hl"});
      const gml = head; m--;
      if (head === size){ head = 1; snap("DEQUEUE", 2, `head var ${size} = Q.size, så head = 1 (rundt).`); }
      else { head++; snap("DEQUEUE", 3, `head = ${head}.`); }
      snap("DEQUEUE", 4, `return ${x}. Plass ${gml} er nå utenfor køen (verdien står igjen i tabellen, men teller ikke).`);
    } else {
      const x = Number(o); if (!Number.isInteger(x)) throw new Error(`Ukjent operasjon «${o}».`);
      if (m === size - 1) throw new Error(`Køen er full (${size - 1} elementer) før ENQUEUE(${x}).`);
      Q[tail - 1] = x; m++; snap("ENQUEUE", 1, `ENQUEUE(${x}): Q[${tail}] = ${x}.`, {[tail]: "hl"});
      if (tail === size){ tail = 1; snap("ENQUEUE", 2, `tail var ${size} = Q.size, så tail = 1 (rundt).`); }
      else { tail++; snap("ENQUEUE", 3, `tail = ${tail}.`); }
    }
  }
  snap("ENQUEUE", 0, `Ferdig. Køen inneholder ${m} element${m === 1 ? "" : "er"}.`);
  return S;
 }});

// T02 Hashing med kjeding
V.push({id:"hash", navn:"Hashing med kjeding", t:"T02", blokker:["CHAINED-HASH-INSERT"],
 inn:[{k:"keys", lab:"Nøkler som settes inn", def:"10 22 31 4 15 28 20", tilf:() => unike(7, 1, 60).join(" ")}, {k:"m", lab:"m (h(k) = k mod m)", def:"5", tilf:() => String(R(4, 7))}],
 lag({keys, m}){
  const K = tall(keys, "Nøkler", {min: 0, max: 999, len: [1, 12]}), M = tall(m, "m", {min: 2, max: 11, len: [1, 1]})[0];
  const T = Array.from({length: M}, () => []), S = [];
  const snap = (l, note, slot = null, hl = null) => S.push({b:"CHAINED-HASH-INSERT", l, note, kjeder:{n:`T[0..${M - 1}], h(k) = k mod ${M}`, rader:T.map((v, i) => ({lab:`T[${i}]`, v:v.slice(), c: i === slot ? "hl" : "", hl: i === slot ? hl : null}))}, vars:{m: M, n: T.reduce((s, v) => s + v.length, 0), "α = n/m": (T.reduce((s, v) => s + v.length, 0) / M).toFixed(2)}});
  snap(0, `Tom tabell med ${M} plasser.`);
  for (const k of K){ const h = k % M; T[h].unshift(k); snap(1, `INSERT ${k}: h(${k}) = ${k} mod ${M} = ${h}. Sett inn først i listen T[${h}] (O(1)).`, h, 0); }
  const finnes = K[Math.floor(K.length / 2)], mangler = (() => { let x = 1; while (K.includes(x)) x++; return x; })();
  for (const k of [finnes, mangler]){
    const h = k % M; const L = T[h];
    for (let i = 0; i < L.length; i++){ snap(2, `SEARCH ${k}: h(${k}) = ${h}. Sammenlign med ${L[i]}${L[i] === k ? ": funnet!" : "."}`, h, i); if (L[i] === k) break; }
    if (!L.includes(k)) snap(2, `SEARCH ${k}: kom til slutten av T[${h}], så ${k} finnes ikke. Antall sammenligninger = lengden på listen.`, h);
  }
  const d = K[1] ?? K[0], hd = d % M; const ix = T[hd].indexOf(d);
  snap(3, `DELETE ${d}: med en peker til elementet og dobbeltlenket liste tar det O(1).`, hd, ix);
  T[hd].splice(ix, 1); snap(3, `${d} er fjernet fra T[${hd}].`, hd);
  return S;
 }});

// T03 Merge-Sort
V.push({id:"merge-sort", navn:"Merge-Sort", t:"T03", blokker:["MERGE-SORT"],
 inn:[{k:"A", lab:"Tabell A", def:"5 2 4 7 1 3 2 6", tilf:() => tilf(8, 1, 30)}],
 lag({A}){
  const a = [null, ...tall(A, "A", {len: [1, 12]})], n = a.length - 1, S = [], stack = [];
  const snap = (l, note, p, r, q = null, ekstra = {}) => { const c = {}; for (let k = 1; k <= n; k++) c[k] = k < p || k > r ? "dim" : ""; Object.assign(c, ekstra.c || {});
    S.push({l, note, stack: stack.slice(), arrs:[{n:"A", v:a.slice(1), p:{p, q, r}, c}, ...(ekstra.arrs || [])], vars:{p, q: q ?? "–", r}}); };
  const ms = (p, r) => {
    stack.push(`MERGE-SORT(A, ${p}, ${r})`);
    if (p >= r){ snap(1, `p = ${p} ≥ r = ${r}: ett element er alltid sortert. Returner.`, p, r); stack.pop(); return; }
    snap(1, `p = ${p} < r = ${r}, så vi deler.`, p, r);
    const q = Math.floor((p + r) / 2); snap(2, `q = ⌊(${p} + ${r})/2⌋ = ${q}.`, p, r, q);
    snap(3, `Sorter venstre halvdel A[${p}..${q}] rekursivt.`, p, r, q); ms(p, q);
    snap(4, `Sorter høyre halvdel A[${q + 1}..${r}] rekursivt.`, p, r, q); ms(q + 1, r);
    const L = a.slice(p, q + 1), Rr = a.slice(q + 1, r + 1);
    const c = {}; for (let k = p; k <= r; k++) c[k] = "src";
    snap(5, `MERGE: fletter de sorterte delene L = ⟨${L.join(", ")}⟩ og R = ⟨${Rr.join(", ")}⟩. Ta alltid det minste av de to første (venstre ved likhet, så sorteringen er stabil).`, p, r, q, {c, arrs:[{n:"L", v:L, b:1, uten:true}, {n:"R", v:Rr, b:1, uten:true}]});
    let i = 0, j = 0; for (let k = p; k <= r; k++) a[k] = j >= Rr.length || (i < L.length && L[i] <= Rr[j]) ? L[i++] : Rr[j++];
    const c2 = {}; for (let k = p; k <= r; k++) c2[k] = "ok";
    snap(5, `Etter MERGE er A[${p}..${r}] sortert: ⟨${a.slice(p, r + 1).join(", ")}⟩.`, p, r, q, {c: c2});
    stack.pop();
  };
  snap(0, `Kall MERGE-SORT(A, 1, ${n}).`, 1, n); ms(1, n);
  snap(0, `Ferdig: A = ⟨${a.slice(1).join(", ")}⟩.`, 1, n);
  return S;
 }});

// T03 Partition
V.push({id:"partition", navn:"Partition (Quicksort)", t:"T03", blokker:["PARTITION"],
 inn:[{k:"A", lab:"Tabell A (pivot = siste element)", def:"2 8 7 1 3 5 6 4", tilf:() => tilf(8, 1, 20)}],
 lag({A}){
  const a = [null, ...tall(A, "A", {len: [2, 12]})], n = a.length - 1, p = 1, r = n, S = []; let x = null, i = null, j = null;
  const col = (ekstra = {}) => { const c = {}; if (i !== null) for (let k = p; k <= i; k++) c[k] = "ok"; if (j !== null) for (let k = i + 1; k < j; k++) c[k] = "src"; c[r] = "piv"; return Object.assign(c, ekstra); };
  const snap = (l, note, ek) => S.push({l, note, arrs:[{n:"A", v:a.slice(1), p:{i: i !== null && i >= p ? i : null, j, r}, c:col(ek)}], vars:{p, r, x: x ?? "–", i: i ?? "–", j: j ?? "–"}});
  snap(0, "Rødt er pivot. Grønt blir elementer ≤ x, blått elementer > x.");
  x = a[r]; i = p - 1; snap(1, `x = A[${r}] = ${x}, i = ${i}.`);
  for (j = p; j <= r - 1; j++){
    snap(2, `j = ${j}.`);
    if (a[j] <= x){ snap(3, `A[${j}] = ${a[j]} ≤ x = ${x}: hører til venstre del.`, {[j]: "hl"}); i++; [a[i], a[j]] = [a[j], a[i]]; snap(4, `i = ${i}, bytt A[${i}] og A[${j}].`, {[i]: "hl"}); }
    else snap(3, `A[${j}] = ${a[j]} > x = ${x}: blir stående i høyre del.`, {[j]: "hl"});
  }
  const jj = j; j = null;
  snap(2, `j = ${jj} = r, så løkka er ferdig.`);
  [a[i + 1], a[r]] = [a[r], a[i + 1]];
  const c = {}; for (let k = p; k <= i; k++) c[k] = "ok"; for (let k = i + 2; k <= r; k++) c[k] = "src"; c[i + 1] = "piv";
  S.push({l: 5, note: `Bytt A[${i + 1}] og A[${r}]: pivoten står nå på sin endelige plass ${i + 1}.`, arrs:[{n:"A", v:a.slice(1), p:{i, "q": i + 1}, c}], vars:{p, r, x, i}});
  S.push({l: 6, note: `return q = ${i + 1}. Alt til venstre er ≤ ${x} og alt til høyre er > ${x}. Quicksort fortsetter rekursivt på A[${p}..${i}] og A[${i + 2}..${r}].`, arrs:[{n:"A", v:a.slice(1), p:{q: i + 1}, c}], vars:{p, r, x, q: i + 1}});
  return S;
 }});

// T03 Bisect
V.push({id:"bisect", navn:"Bisect (binærsøk)", t:"T03", blokker:["BISECT"],
 inn:[{k:"A", lab:"Sortert tabell A", def:"1 3 4 7 9 11 15 20", tilf:() => unike(9, 1, 40).sort((x, y) => x - y).join(" ")}, {k:"v", lab:"Søk etter v", def:"9", tilf:() => String(R(1, 40))}],
 lag({A, v}){
  const a = [null, ...tall(A, "A", {len: [1, 14]})], n = a.length - 1, val = tall(v, "v", {len: [1, 1]})[0], S = [], stack = [];
  for (let k = 2; k <= n; k++) if (a[k] < a[k - 1]) throw new Error("A må være sortert stigende.");
  const snap = (l, note, p, r, q = null, ek = {}) => { const c = {}; for (let k = 1; k <= n; k++) if (k < p || k > r) c[k] = "dim"; Object.assign(c, ek); S.push({l, note, stack: stack.slice(), arrs:[{n:"A", v:a.slice(1), p:{p: p <= n ? p : null, q, r: r >= 1 ? r : null}, c}], vars:{v: val, p, r, q: q ?? "–"}}); };
  let svar = null;
  const bs = (p, r) => {
    stack.push(`BISECT(A, ${p}, ${r}, ${val})`);
    if (p > r){ snap(1, `p = ${p} > r = ${r}: tomt område, ${val} finnes ikke. return NIL.`, p, r); svar = "NIL"; return; }
    snap(1, `p = ${p} ≤ r = ${r}: fortsett.`, p, r);
    const q = Math.floor((p + r) / 2); snap(2, `q = ⌊(${p} + ${r})/2⌋ = ${q}, A[${q}] = ${a[q]}.`, p, r, q, {[q]: "hl"});
    if (val === a[q]){ snap(3, `v = A[${q}]: funnet! return ${q}.`, p, r, q, {[q]: "ok"}); svar = q; return; }
    snap(3, `v = ${val} ≠ A[${q}] = ${a[q]}.`, p, r, q, {[q]: "hl"});
    if (val < a[q]){ snap(4, `v < A[${q}]: søk i venstre halvdel A[${p}..${q - 1}].`, p, r, q, {[q]: "hl"}); return bs(p, q - 1); }
    snap(4, `v > A[${q}], så ikke venstre halvdel.`, p, r, q, {[q]: "hl"});
    snap(5, `Søk i høyre halvdel A[${q + 1}..${r}].`, p, r, q, {[q]: "hl"}); return bs(q + 1, r);
  };
  bs(1, n);
  S.push({l: 0, note: `Resultat: ${svar}. Hvert kall halverer området, så det blir høyst ⌊lg n⌋ + 1 = ${Math.floor(Math.log2(n)) + 1} sammenligninger med A[q].`, arrs: S[S.length - 1].arrs, vars: S[S.length - 1].vars});
  return S;
 }});

// T04 Counting-Sort
V.push({id:"counting-sort", navn:"Counting-Sort", t:"T04", blokker:["COUNTING-SORT"],
 inn:[{k:"A", lab:"Tabell A (heltall ≥ 0)", def:"2 5 3 0 2 3 0 3", tilf:() => tilf(8, 0, 5)}],
 lag({A}){
  const a = [null, ...tall(A, "A", {min: 0, max: 9, len: [1, 12]})], n = a.length - 1, k = Math.max(...a.slice(1)), S = [];
  const C = Array(k + 1).fill(""), B = Array(n).fill(""); let vars = {n, k};
  const snap = (l, note, cA = {}, cC = {}, cB = {}, p = {}) => S.push({l, note, arrs:[{n:"A", v:a.slice(1), c:cA, p:p.A || {}}, {n:"C", v:C.slice(), b:0, c:cC}, {n:"B", v:B.slice(), c:cB}], vars:{...vars}});
  snap(0, `k = største verdi = ${k}.`);
  C.fill(0); snap(1, `Lag B[1..${n}] og C[0..${k}] fylt med 0.`);
  for (let j = 1; j <= n; j++){ C[a[j]]++; vars = {n, k, j}; snap(2, `A[${j}] = ${a[j]}, så C[${a[j]}] = ${C[a[j]]}.`, {[j]: "hl"}, {[a[j]]: "hl"}, {}, {A: {j}}); }
  for (let i = 1; i <= k; i++){ C[i] += C[i - 1]; vars = {n, k, i}; snap(3, `C[${i}] = C[${i}] + C[${i - 1}] = ${C[i]}: ${C[i]} elementer er ≤ ${i}.`, {}, {[i]: "hl", [i - 1]: "src"}); }
  for (let j = n; j >= 1; j--){
    vars = {n, k, j}; snap(4, `j = ${j} (vi går baklengs).`, {[j]: "hl"}, {}, {}, {A: {j}}); const pos = C[a[j]]; B[pos - 1] = a[j];
    snap(5, `A[${j}] = ${a[j]}: C[${a[j]}] = ${pos}, så B[${pos}] = ${a[j]}.`, {[j]: "hl"}, {[a[j]]: "src"}, {[pos]: "hl"}, {A: {j}});
    C[a[j]]--; snap(6, `C[${a[j]}] = ${C[a[j]]}. Neste ${a[j]} havner én plass til venstre, så like verdier beholder rekkefølgen (stabil).`, {[j]: "ok"}, {[a[j]]: "hl"}, {}, {A: {j}});
  }
  vars = {n, k}; snap(7, `return B = ⟨${B.join(", ")}⟩. Kjøretid Θ(n + k).`, {}, {}, Object.fromEntries(B.map((_, i) => [i + 1, "ok"])));
  return S;
 }});

// T04 Radix-Sort
V.push({id:"radix-sort", navn:"Radix-Sort", t:"T04", blokker:["RADIX-SORT"],
 inn:[{k:"A", lab:"Tabell A (like mange siffer)", def:"329 457 657 839 436 720 355", tilf:() => tilf(7, 100, 999)}],
 lag({A}){
  let a = tall(A, "A", {min: 0, max: 99999, len: [1, 10]}); const d = String(Math.max(...a)).length, S = [];
  const sif = (x, i) => Math.floor(x / 10 ** (i - 1)) % 10;
  const snap = (l, note, i) => S.push({l, note, arrs:[{n:"A", v:a.map(x => String(x).padStart(d, "0")), c:{}}, ...(i ? [{n:`Siffer ${i}`, v:a.map(x => sif(x, i)), c:Object.fromEntries(a.map((_, k) => [k + 1, "src"]))}] : [])], vars:{n: a.length, d, i: i ?? "–"}});
  snap(0, `d = ${d} siffer. Vi sorterer fra minst signifikante siffer (siffer 1 = enerplassen).`);
  for (let i = 1; i <= d; i++){
    snap(1, `i = ${i}: se på siffer ${i}.`, i);
    a = a.map((x, k) => [x, k]).sort((x, y) => sif(x[0], i) - sif(y[0], i) || x[1] - y[1]).map(x => x[0]);
    snap(2, `A er sortert stabilt på siffer ${i} (for eksempel med Counting-Sort). Like sifre beholder rekkefølgen fra forrige runde.`, i);
  }
  snap(0, `Ferdig etter ${d} runder: A er sortert. Kjøretid Θ(d(n + k)).`);
  return S;
 }});

// T05 Max-Heapify og Build-Max-Heap
function heapify(a, hs, i0, S, stack, snap){
  const h = i => {
    stack.push(`MAX-HEAPIFY(A, ${i})`);
    const l = 2 * i, r = 2 * i + 1; let st = i;
    snap("MAX-HEAPIFY", 1, `l = ${l}, r = ${r}, størst = ${i} (A[${i}] = ${a[i - 1]}).`, {[i]: "hl"}, {i, l, r});
    if (l <= hs && a[l - 1] > a[st - 1]){ st = l; snap("MAX-HEAPIFY", 2, `A[${l}] = ${a[l - 1]} > A[${i}] = ${a[i - 1]}, så størst = ${l}.`, {[i]: "hl", [l]: "src"}, {i, l, r, størst: st}); }
    else snap("MAX-HEAPIFY", 2, l <= hs ? `A[${l}] = ${a[l - 1]} er ikke større. størst = ${st}.` : `l = ${l} > heap-size: ingen venstre barn.`, {[i]: "hl", ...(l <= hs ? {[l]: "src"} : {})}, {i, l, r, størst: st});
    if (r <= hs && a[r - 1] > a[st - 1]){ st = r; snap("MAX-HEAPIFY", 3, `A[${r}] = ${a[r - 1]} er størst, så størst = ${r}.`, {[i]: "hl", [r]: "src"}, {i, l, r, størst: st}); }
    else snap("MAX-HEAPIFY", 3, r <= hs ? `A[${r}] = ${a[r - 1]} er ikke større. størst = ${st}.` : `r = ${r} > heap-size: ingen høyre barn.`, {[i]: "hl", ...(r <= hs ? {[r]: "src"} : {})}, {i, l, r, størst: st});
    if (st !== i){
      snap("MAX-HEAPIFY", 4, `størst = ${st} ≠ i = ${i}: haug-egenskapen er brutt.`, {[i]: "hl", [st]: "src"}, {i, størst: st});
      [a[i - 1], a[st - 1]] = [a[st - 1], a[i - 1]]; snap("MAX-HEAPIFY", 5, `Bytt A[${i}] og A[${st}].`, {[i]: "ok", [st]: "hl"}, {i, størst: st});
      snap("MAX-HEAPIFY", 6, `Fortsett nedover fra ${st}.`, {[st]: "hl"}, {i, størst: st}); h(st);
    } else snap("MAX-HEAPIFY", 4, `størst = i: undertreet med rot ${i} er en max-haug. Ferdig.`, {[i]: "ok"}, {i, størst: st});
    stack.pop();
  };
  h(i0);
}
V.push({id:"max-heapify", navn:"Max-Heapify", t:"T05", blokker:["MAX-HEAPIFY"],
 inn:[{k:"A", lab:"Tabell A", def:"16 4 10 14 7 9 3 2 8 1", tilf:() => unike(10, 1, 50).join(" ")}, {k:"i", lab:"i", def:"2", tilf:() => "1"}],
 lag({A, i}){
  const a = tall(A, "A", {len: [1, 15]}), hs = a.length, i0 = tall(i, "i", {min: 1, max: a.length, len: [1, 1]})[0], S = [], stack = [];
  const snap = (b, l, note, c = {}, vars = {}) => S.push({b, l, note, stack: stack.slice(), tre: heapTre(a, hs, c), arrs:[{n:"A", v:a.slice(), c}], vars:{"heap-size": hs, ...vars}});
  snap("MAX-HEAPIFY", 0, `Antar at undertrærne til node ${i0} er max-hauger, men A[${i0}] kan være for liten.`, {[i0]: "hl"});
  heapify(a, hs, i0, S, stack, snap);
  snap("MAX-HEAPIFY", 0, "Ferdig. Kjøretid O(h): én sammenligning per nivå.");
  return S;
 }});
V.push({id:"build-max-heap", navn:"Build-Max-Heap", t:"T05", blokker:["BUILD-MAX-HEAP", "MAX-HEAPIFY"],
 inn:[{k:"A", lab:"Tabell A", def:"4 1 3 2 16 9 10 14 8 7", tilf:() => unike(10, 1, 50).join(" ")}],
 lag({A}){
  const a = tall(A, "A", {len: [1, 15]}), n = a.length, S = [], stack = [];
  const snap = (b, l, note, c = {}, vars = {}) => S.push({b, l, note, stack: stack.slice(), tre: heapTre(a, n, c), arrs:[{n:"A", v:a.slice(), c}], vars:{"heap-size": n, ...vars}});
  stack.push(`BUILD-MAX-HEAP(A, ${n})`);
  snap("BUILD-MAX-HEAP", 1, `heap-size = ${n}. Bladene (${Math.floor(n / 2) + 1}..${n}) er allerede hauger.`);
  for (let i = Math.floor(n / 2); i >= 1; i--){
    snap("BUILD-MAX-HEAP", 2, `i = ${i}: kall MAX-HEAPIFY(A, ${i}).`, {[i]: "hl"}, {i});
    heapify(a, n, i, S, stack, (b, l, note, c, v) => snap(b, l, note, c, v));
  }
  stack.pop();
  snap("BUILD-MAX-HEAP", 0, `Ferdig: A er en max-haug med maksimum ${a[0]} i roten. Kjøretid Θ(n).`, {1: "ok"});
  return S;
 }});

// T05 Tree-Search
V.push({id:"tree-search", navn:"Tree-Search (BST)", t:"T05", blokker:["TREE-SEARCH"],
 inn:[{k:"keys", lab:"Nøkler (settes inn i denne rekkefølgen)", def:"15 6 18 3 7 17 20 2 4 13 9", tilf:() => unike(11, 1, 50).join(" ")}, {k:"k", lab:"Søk etter k", def:"13", tilf:() => String(R(1, 50))}],
 lag({keys, k}){
  const K = tall(keys, "Nøkler", {len: [1, 15]}), kk = tall(k, "k", {len: [1, 1]})[0], nodes = {}, S = []; let root = null;
  K.forEach((v, idx) => { const id = "n" + idx; nodes[id] = {t: v, l: null, r: null}; if (root === null){ root = id; return; } let x = root; for (;;){ const side = v < nodes[x].t ? "l" : "r"; if (nodes[x][side] === null){ nodes[x][side] = id; break; } x = nodes[x][side]; } });
  const sti = [];
  const snap = (l, note, x) => { const c = {}; sti.forEach(s => c[s] = "ok"); if (x) c[x] = "aktiv"; S.push({l, note, tre:{roots:[root], nodes, c}, vars:{k: kk, "x.key": x ? nodes[x].t : "NIL"}}); };
  let x = root; snap(0, `Søketreet er bygget ved å sette inn nøklene i rekkefølge. Start i roten.`, x);
  for (;;){
    if (x === null){ snap(1, "x = NIL: k finnes ikke i treet.", null); break; }
    if (nodes[x].t === kk){ snap(1, `k = x.key = ${kk}: løkka stopper.`, x); break; }
    snap(1, `x.key = ${nodes[x].t} ≠ ${kk}, fortsett.`, x);
    const g = kk < nodes[x].t; sti.push(x); const nx = g ? nodes[x].l : nodes[x].r;
    snap(2, `${kk} ${g ? "<" : ">"} ${nodes[x].t}, så gå til ${g ? "venstre" : "høyre"}${nx === null ? " (NIL)" : ""}.`, nx); x = nx;
  }
  snap(3, `return ${x === null ? "NIL" : "noden med nøkkel " + kk}. Kjøretid O(h), her ${sti.length + 1} besøkte nivåer.`, x);
  return S;
 }});

// T06 Memoized-Cut-Rod
V.push({id:"cut-rod", navn:"Memoized-Cut-Rod", t:"T06", blokker:["MEMOIZED-CUT-ROD", "AUX"],
 inn:[{k:"p", lab:"Priser p[1..n]", def:"1 5 8 9", tilf:() => { let s = 0; return Array.from({length: 5}, () => s += R(1, 6)).join(" "); }}],
 lag({p}){
  const P = [null, ...tall(p, "p", {min: 0, max: 99, len: [1, 6]})], n = P.length - 1, r = Array(n + 1).fill(-Infinity), S = [], stack = [];
  const snap = (b, l, note, vars = {}, hl = null) => S.push({b, l, note, stack: stack.slice(), arrs:[{n:"p", v:P.slice(1)}, {n:"r", v:r.slice(), b:0, c: hl === null ? {} : {[hl]: "hl"}}], vars});
  stack.push(`MEMOIZED-CUT-ROD(p, ${n})`);
  snap("MEMOIZED-CUT-ROD", 1, `r[0..${n}] = −∞ (ingen svar regnet ut ennå).`);
  snap("MEMOIZED-CUT-ROD", 2, `return AUX(p, ${n}, r).`);
  const aux = m => {
    stack.push(`AUX(p, ${m}, r)`);
    if (r[m] >= 0){ snap("AUX", 1, `r[${m}] = ${r[m]} er allerede regnet ut: return ${r[m]} (memoisering sparer arbeid).`, {n: m}, m); stack.pop(); return r[m]; }
    snap("AUX", 1, `r[${m}] = −∞, må regnes ut.`, {n: m}, m);
    let q;
    if (m === 0){ q = 0; snap("AUX", 2, "n = 0: q = 0.", {n: m, q}, m); }
    else {
      q = -Infinity; snap("AUX", 3, "q = −∞.", {n: m, q}, m);
      for (let i = 1; i <= m; i++){
        snap("AUX", 4, `i = ${i}: første bit har lengde ${i}.`, {n: m, q, i}, m);
        const v = P[i] + aux(m - i); const gml = q; q = Math.max(q, v);
        snap("AUX", 5, `p[${i}] + r(${m - i}) = ${P[i]} + ${v - P[i]} = ${v}. q = max(${fmt(gml)}, ${v}) = ${q}.`, {n: m, q, i}, m);
      }
    }
    r[m] = q; snap("AUX", 6, `r[${m}] = ${q}.`, {n: m, q}, m);
    snap("AUX", 7, `return ${q}.`, {n: m, q}, m); stack.pop(); return q;
  };
  const svar = aux(n); stack.pop();
  S.push({b:"MEMOIZED-CUT-ROD", l:0, note:`Beste inntekt for lengde ${n} er ${svar}. Θ(n²) fordi hvert delproblem løses én gang med O(n) valg.`, arrs:[{n:"p", v:P.slice(1)}, {n:"r", v:r.slice(), b:0, c:{[n]: "ok"}}], vars:{}});
  return S;
 }});

// T06 LCS
V.push({id:"lcs", navn:"LCS-Length", t:"T06", blokker:["LCS-LENGTH"],
 inn:[{k:"X", lab:"X", def:"ABCBDAB", tilf:() => Array.from({length: 7}, () => "ABCD"[R(0, 3)]).join("")}, {k:"Y", lab:"Y", def:"BDCABA", tilf:() => Array.from({length: 6}, () => "ABCD"[R(0, 3)]).join("")}],
 lag({X, Y}){
  X = String(X).trim(); Y = String(Y).trim(); if (!X || !Y || X.length > 9 || Y.length > 9) throw new Error("X og Y må ha 1–9 tegn.");
  const m = X.length, n = Y.length, c = Array.from({length: m + 1}, () => Array(n + 1).fill("")), S = [];
  const snap = (l, note, cls = {}, vars = {}) => S.push({l, note, tabs:[{n:"c", hj:"", rh:["", ...X], ch:["", ...Y], v:c.map(r => r.slice()), c:cls}], vars:{m, n, ...vars}});
  for (let i = 0; i <= m; i++) c[i][0] = 0; for (let j = 0; j <= n; j++) c[0][j] = 0;
  snap(1, "Første rad og kolonne er 0 (LCS med en tom sekvens er tom).");
  for (let i = 1; i <= m; i++){
    snap(2, `i = ${i}: X[${i}] = ${X[i - 1]}.`, {}, {i});
    for (let j = 1; j <= n; j++){
      if (j === 1) snap(3, `j går fra 1 til ${n}, én celle om gangen.`, {}, {i, j});
      if (X[i - 1] === Y[j - 1]){ c[i][j] = c[i - 1][j - 1] + 1; snap(4, `X[${i}] = Y[${j}] = ${X[i - 1]}: c[${i},${j}] = c[${i - 1},${j - 1}] + 1 = ${c[i][j]}.`, {[i + "," + j]: "hl", [(i - 1) + "," + (j - 1)]: "src"}, {i, j}); }
      else { c[i][j] = Math.max(c[i - 1][j], c[i][j - 1]); snap(5, `${X[i - 1]} ≠ ${Y[j - 1]}: c[${i},${j}] = max(c[${i - 1},${j}], c[${i},${j - 1}]) = max(${c[i - 1][j]}, ${c[i][j - 1]}) = ${c[i][j]}.`, {[i + "," + j]: "hl", [(i - 1) + "," + j]: "src", [i + "," + (j - 1)]: "src"}, {i, j}); }
    }
  }
  // finn en LCS ved å gå baklengs
  let i = m, j = n, lcs = ""; const sti = {};
  while (i > 0 && j > 0){ sti[i + "," + j] = "ok"; if (X[i - 1] === Y[j - 1]){ lcs = X[i - 1] + lcs; i--; j--; } else if (c[i - 1][j] >= c[i][j - 1]) i--; else j--; }
  snap(6, `return c[${m},${n}] = ${c[m][n]}. Grønt viser stien baklengs som gir LCS «${lcs}» (diagonalt der tegnene er like).`, sti);
  return S;
 }});

// T07 Greedy-Activity-Selector
V.push({id:"activity", navn:"Greedy-Activity-Selector", t:"T07", blokker:["GREEDY-ACTIVITY-SELECTOR"],
 inn:[{k:"s", lab:"Starttider s", def:"1 3 0 5 3 5 6 7 8 2 12", tilf:() => ""}, {k:"f", lab:"Sluttider f (stigende)", def:"4 5 6 7 9 9 10 11 12 14 16", tilf:() => ""}],
 lag({s, f}){
  let Sv = tall(s, "s", {min: 0, max: 99, len: [1, 14]}), Fv = tall(f, "f", {min: 0, max: 99, len: [1, 14]});
  if (Sv.length !== Fv.length) throw new Error("s og f må ha like mange tall.");
  if (Sv.some((x, i) => x >= Fv[i])) throw new Error("Hver aktivitet må ha s < f.");
  const ord = Sv.map((_, i) => i).sort((a, b) => Fv[a] - Fv[b] || a - b); Sv = ord.map(i => Sv[i]); Fv = ord.map(i => Fv[i]);
  const n = Sv.length, A = [1], S = []; let k = 1;
  const snap = (l, note, m = null, avvist = []) => S.push({l, note, tid:{iv: Sv.map((x, i) => [x, Fv[i], A.includes(i + 1) ? "ok" : i + 1 === m ? "hl" : avvist.includes(i + 1) || (m && i + 1 < m) ? "dim" : "", "a" + (i + 1)])}, arrs:[{n:"s", v:Sv, p:{m, k}, c: m ? {[m]: "hl"} : {}}, {n:"f", v:Fv, p:{k}, c:{[k]: "ok"}}], lister:[{n:"A", mengde:true, v:A.map(x => "a" + x)}], vars:{k, m: m ?? "–", "f[k]": Fv[k - 1]}});
  snap(0, ord.some((x, i) => x !== i) ? "Aktivitetene er sortert etter sluttid først." : "Aktivitetene er sortert etter sluttid.");
  snap(1, `A = {a₁}, k = 1: a₁ slutter først (f = ${Fv[0]}).`);
  for (let m = 2; m <= n; m++){
    snap(2, `m = ${m}.`, m);
    if (Sv[m - 1] >= Fv[k - 1]){ snap(3, `s[${m}] = ${Sv[m - 1]} ≥ f[${k}] = ${Fv[k - 1]}: a${m} er kompatibel.`, m); A.push(m); k = m; snap(4, `Legg til a${m}. k = ${m}.`, m); }
    else snap(3, `s[${m}] = ${Sv[m - 1]} < f[${k}] = ${Fv[k - 1]}: a${m} overlapper med a${k}. Hopp over.`, m);
  }
  snap(5, `return A med ${A.length} aktiviteter. Θ(n) når input er sortert.`);
  return S;
 }});

// T07 Huffman
V.push({id:"huffman", navn:"Huffman", t:"T07", blokker:["HUFFMAN"],
 inn:[{k:"f", lab:"Frekvenser (tegn:frekvens)", def:"a:45 b:13 c:12 d:16 e:9 f:5", tilf:() => "abcdef".split("").map(c => c + ":" + R(1, 40)).join(" ")}],
 lag({f}){
  const par = String(f).trim().split(/\s+/).map(x => x.split(":")); if (par.length < 2 || par.length > 9 || par.some(p => p.length !== 2 || !p[0] || !Number.isInteger(+p[1]) || +p[1] < 1)) throw new Error("Skriv 2–9 par på formen a:45.");
  const nodes = {}; let Q = [], ute = [], teller = 0; const S = [];
  par.forEach(([c, fr]) => { const id = "L" + c; nodes[id] = {t: c, u: fr, l: null, r: null, f: +fr, o: teller++}; Q.push(id); });
  const sortQ = () => Q.sort((a, b) => nodes[a].f - nodes[b].f || nodes[a].o - nodes[b].o);
  const navn = id => nodes[id].l === null ? nodes[id].t : "node";
  const snap = (l, note, c = {}, vars = {}) => S.push({l, note, tre:{roots: [...ute, ...sortQ()], nodes: kopi(nodes), c, bit: true}, lister:[{n:"Q", v:Q.map(id => (nodes[id].l === null ? nodes[id].t : "z") + ":" + nodes[id].f)}], vars});
  const n = Q.length; snap(1, `n = ${n}. Q er en min-prioritetskø ordnet på frekvens.`, {}, {n});
  for (let i = 1; i <= n - 1; i++){
    snap(2, `i = ${i}.`, {}, {n, i});
    snap(3, "La z være en ny node.", {}, {n, i});
    sortQ(); const x = Q.shift(); ute = [x];
    snap(4, `z.left = x = EXTRACT-MIN(Q): ${navn(x)} med frekvens ${nodes[x].f}.`, {[x]: "hl"}, {n, i, "x.freq": nodes[x].f});
    sortQ(); const y = Q.shift(); ute = [x, y];
    snap(5, `z.right = y = EXTRACT-MIN(Q): ${navn(y)} med frekvens ${nodes[y].f}.`, {[x]: "hl", [y]: "hl"}, {n, i, "x.freq": nodes[x].f, "y.freq": nodes[y].f});
    const z = "z" + i; nodes[z] = {t: String(nodes[x].f + nodes[y].f), l: x, r: y, f: nodes[x].f + nodes[y].f, o: teller++}; ute = [z];
    snap(6, `z.freq = ${nodes[x].f} + ${nodes[y].f} = ${nodes[z].f}. x og y er nå barn av z.`, {[z]: "aktiv"}, {n, i, "z.freq": nodes[z].f});
    ute = []; Q.push(z); snap(7, `INSERT(Q, z). Q har nå ${Q.length} element${Q.length === 1 ? "" : "er"}.`, {[z]: "aktiv"}, {n, i});
  }
  // kodeord
  const kode = {}; const walk = (id, s) => { const nd = nodes[id]; if (nd.l === null){ kode[nd.t] = s || "0"; return; } walk(nd.l, s + "0"); walk(nd.r, s + "1"); }; walk(Q[0], "");
  const bits = par.reduce((s, [c, fr]) => s + fr * kode[c].length, 0);
  snap(8, `return roten. Kodeord: ${par.map(([c]) => c + " = " + kode[c]).join(", ")}. Totalt ${bits} bit.`, {[Q[0]]: "ok"});
  return S;
 }});

// ---------- grafer ----------
const G_BFS = {pos:{r:[70,80], s:[210,80], t:[350,80], u:[490,80], v:[70,250], w:[210,250], x:[350,250], y:[490,250]}, w:560, h:330,
  kanter:[["r","s"],["r","v"],["s","w"],["w","t"],["w","x"],["t","x"],["t","u"],["x","u"],["x","y"],["u","y"]]};
const G_DFS = {pos:{u:[80,80], v:[260,80], w:[440,80], x:[80,260], y:[260,260], z:[440,260]}, w:520, h:330, dir:true,
  kanter:[["u","v"],["u","x"],["v","y"],["w","y"],["w","z"],["x","v"],["y","x"]]};
const G_MST = {pos:{s:[70,170], a:[210,60], b:[210,280], c:[370,60], d:[370,280], e:[520,170]}, vekt:true,
  kanter:[["s","a",4],["s","b",1],["a","b",2],["a","c",5],["b","d",8],["c","d",1],["c","e",3],["d","e",6],["b","c",7]]};
const G_BF = {pos:{s:[60,170], t:[230,60], x:[420,60], y:[230,280], z:[420,280]}, w:500, h:340, dir:true, vekt:true,
  kanter:[["t","x",5],["t","y",8],["t","z",-4],["x","t",-2],["y","x",-3],["y","z",9],["z","x",7],["z","s",2],["s","t",6],["s","y",7]]};
const G_DIJ = {pos:{s:[60,170], t:[230,60], x:[420,60], y:[230,280], z:[420,280]}, w:500, h:340, dir:true, vekt:true,
  kanter:[["s","t",10],["s","y",5],["t","x",1],["t","y",2],["x","z",4],["y","t",3],["y","x",9],["y","z",2],["z","s",7],["z","x",6]]};
const G_FLYT = {pos:{s:[50,170], v1:[200,60], v2:[200,280], v3:[400,60], v4:[400,280], t:[550,170]}, dir:true, vekt:true,
  kanter:[["s","v1",16],["s","v2",13],["v2","v1",4],["v1","v3",12],["v3","v2",9],["v2","v4",14],["v4","v3",7],["v3","t",20],["v4","t",4]]};
const noder = G => Object.keys(G.pos);
const adj = (G, u) => G.kanter.filter(k => k[0] === u || (!G.dir && k[1] === u)).map(k => k[0] === u ? k[1] : k[0]).sort();
const eid = (G, u, v) => G.kanter.some(k => k[0] === u && k[1] === v) ? u + ">" + v : v + ">" + u;
const vektt = (G, u, v) => (G.kanter.find(k => (k[0] === u && k[1] === v) || (!G.dir && k[0] === v && k[1] === u)) || [])[2];

V.push({id:"bfs", navn:"BFS", t:"T08", blokker:["BFS"], G:G_BFS, fast:"Grafen er fast (CLRS fig. 20.3). Naboer behandles alfabetisk.",
 inn:[{k:"s", lab:"Startnode s", def:"s", tilf:() => noder(G_BFS)[R(0, 7)]}],
 lag({s}){
  const G = G_BFS, N = noder(G); s = String(s).trim(); if (!N.includes(s)) throw new Error(`Startnoden må være en av ${N.join(", ")}.`);
  const farge = {}, d = {}, pi = {}, e = {}, Q = [], S = [];
  const snap = (l, note, ek = {}) => S.push({l, note, graf:{n:{...Object.fromEntries(N.map(v => [v, farge[v] === "GRÅ" ? "gra" : farge[v] === "SVART" ? "svart" : ""])), ...(ek.n || {})}, nl:Object.fromEntries(N.map(v => [v, d[v] === undefined ? "" : "d=" + fmt(d[v])])), e:{...e, ...(ek.e || {})}}, lister:[{n:"Q", v:Q.slice()}], tabs:[{n:"Tilstand", hj:"", rh:["farge", "d", "π"], ch:N, v:[N.map(v => farge[v] || ""), N.map(v => d[v] === undefined ? "" : d[v]), N.map(v => d[v] === undefined ? "" : fmt(pi[v]))], c:ek.tc || {}}], vars:ek.vars || {}});
  N.forEach(v => { if (v !== s){ farge[v] = "HVIT"; d[v] = Infinity; pi[v] = null; } });
  snap(1, `Alle noder unntatt ${s}: HVIT, d = ∞, π = NIL.`);
  farge[s] = "GRÅ"; d[s] = 0; pi[s] = null; snap(2, `${s} er oppdaget: GRÅ, d = 0.`);
  Q.push(s); snap(3, `Q = ⟨${s}⟩.`);
  for (;;){
    snap(4, Q.length ? `Q er ikke tom.` : "Q er tom, så BFS er ferdig.");
    if (!Q.length) break;
    const u = Q.shift(); snap(5, `u = DEQUEUE(Q) = ${u}.`, {n:{[u]: "aktiv"}, vars:{u}});
    for (const v of adj(G, u)){
      snap(6, `v = ${v} (nabo til ${u}).`, {n:{[u]: "aktiv"}, e:{[eid(G, u, v)]: "aktiv"}, vars:{u, v}});
      if (farge[v] === "HVIT"){
        snap(7, `${v} er HVIT: ikke oppdaget før.`, {n:{[u]: "aktiv"}, e:{[eid(G, u, v)]: "aktiv"}, vars:{u, v}});
        farge[v] = "GRÅ"; d[v] = d[u] + 1; pi[v] = u; e[eid(G, u, v)] = "tre";
        snap(8, `${v}: GRÅ, d = ${d[u]} + 1 = ${d[v]}, π = ${u}.`, {n:{[u]: "aktiv"}, vars:{u, v}});
        Q.push(v); snap(9, `ENQUEUE(Q, ${v}).`, {n:{[u]: "aktiv"}, vars:{u, v}});
      } else snap(7, `${v} er ${farge[v]}: allerede oppdaget, hopp over.`, {n:{[u]: "aktiv"}, e:{[eid(G, u, v)]: e[eid(G, u, v)] || "aktiv"}, vars:{u, v}});
    }
    farge[u] = "SVART"; snap(10, `${u} er ferdig: SVART.`, {vars:{u}});
  }
  snap(0, "Ferdig. d gir korteste avstand i antall kanter fra " + s + ", og de blå kantene er bredde-først-treet.");
  return S;
 }});

V.push({id:"dfs", navn:"DFS", t:"T08", blokker:["DFS-VISIT"], G:G_DFS, fast:"Grafen er fast (CLRS fig. 20.4 uten selvløkke). DFS(G) går gjennom nodene alfabetisk og kaller DFS-VISIT for hver hvite node.",
 inn:[], lag(){
  const G = G_DFS, N = noder(G), farge = {}, d = {}, f = {}, pi = {}, e = {}, S = [], stack = []; let tid = 0;
  N.forEach(v => { farge[v] = "HVIT"; pi[v] = null; });
  const snap = (l, note, ek = {}) => S.push({l, note, stack: stack.slice(), graf:{n:{...Object.fromEntries(N.map(v => [v, farge[v] === "GRÅ" ? "gra" : farge[v] === "SVART" ? "svart" : ""])), ...(ek.n || {})}, nl:Object.fromEntries(N.map(v => [v, d[v] ? d[v] + "/" + (f[v] || "") : ""])), e:{...e, ...(ek.e || {})}, el:Object.fromEntries(Object.entries(e).map(([k, c]) => [k, {tre:"T", bak:"B", fram:"F", kryss:"C"}[c]]))}, vars:{tid, ...(ek.vars || {})}});
  const visit = u => {
    stack.push(`DFS-VISIT(G, ${u})`);
    tid++; d[u] = tid; farge[u] = "GRÅ"; snap(1, `tid = ${tid}, ${u}.d = ${tid}, ${u} blir GRÅ.`, {n:{[u]: "aktiv"}, vars:{u}});
    for (const v of adj(G, u)){
      const k = u + ">" + v;
      snap(2, `Se på kanten (${u}, ${v}). ${v} er ${farge[v]}.`, {n:{[u]: "aktiv"}, e:{[k]: "aktiv"}, vars:{u, v}});
      if (farge[v] === "HVIT"){ e[k] = "tre"; pi[v] = u; snap(3, `${v} er HVIT: trekant. ${v}.π = ${u}, kall DFS-VISIT(G, ${v}).`, {n:{[u]: "aktiv"}, vars:{u, v}}); visit(v); }
      else { e[k] = farge[v] === "GRÅ" ? "bak" : d[u] < d[v] ? "fram" : "kryss"; snap(3, `${v} er ${farge[v]}: ${e[k] === "bak" ? "bakoverkant (sykel!)" : e[k] === "fram" ? `foroverkant (${v} er etterkommer, ${u}.d < ${v}.d)` : `krysskant (${v}.d < ${u}.d)`}.`, {n:{[u]: "aktiv"}, vars:{u, v}}); }
    }
    tid++; f[u] = tid; farge[u] = "SVART"; snap(4, `Alle naboer ferdige: tid = ${tid}, ${u}.f = ${tid}, ${u} blir SVART.`, {vars:{u}});
    stack.pop();
  };
  stack.push("DFS(G)");
  snap(0, "DFS(G): alle noder er HVITE, tid = 0. Etiketten under hver node viser d/f.");
  for (const u of N){ if (farge[u] === "HVIT"){ snap(0, `DFS(G): ${u} er HVIT, kall DFS-VISIT(G, ${u}).`, {n:{[u]: "aktiv"}}); visit(u); } }
  stack.pop();
  snap(0, "Ferdig. T = trekant, B = bakoverkant, F = foroverkant, C = krysskant. Bakoverkanten viser at grafen har en sykel, så den kan ikke sorteres topologisk.");
  return S;
 }});

V.push({id:"kruskal", navn:"MST-Kruskal", t:"T09", blokker:["MST-KRUSKAL"], G:G_MST, fast:"Grafen er fast. «Nye vekter» trekker nye kantvekter.",
 inn:[{k:"w", lab:"Vekter (s-a s-b a-b a-c b-d c-d c-e d-e b-c)", def:"4 1 2 5 8 1 3 6 7", tilf:() => tilf(9, 1, 9)}],
 lag({w}){
  const W = tall(w, "Vekter", {min: 1, max: 99, len: [9, 9]}); const G = {...G_MST, kanter: G_MST.kanter.map((k, i) => [k[0], k[1], W[i]])}; this.G = G;
  const N = noder(G), par = {}, e = {}, A = [], S = []; const find = v => par[v] === v ? v : find(par[v]);
  let sortert = null, idx = null;
  const sett = () => { const m = {}; N.forEach(v => (m[find(v)] = m[find(v)] || []).push(v)); return Object.values(m).map(x => "{" + x.join(",") + "}"); };
  const snap = (l, note, ek = {}) => S.push({l, note, graf:{n:{}, e:{...e, ...(ek.e || {})}}, lister:[...(sortert ? [{n:"E sortert", v:sortert.map((k, i) => ({t: k[0] + k[1] + ":" + k[2], c: i === idx ? "hl" : i < (idx ?? -1) ? (e[k[0] + ">" + k[1]] === "tre" ? "ok" : "dim") : ""}))}] : []), {n:"Mengder", v:N.length && par.s ? sett() : []}, {n:"A", mengde:true, v:A.map(k => "(" + k[0] + "," + k[1] + ")")}], vars:{"vekt(A)": A.reduce((s, k) => s + k[2], 0)}});
  snap(1, "A = ∅.");
  N.forEach(v => par[v] = v); snap(2, "MAKE-SET for hver node: hver node er sin egen mengde.");
  sortert = G.kanter.slice().sort((a, b) => a[2] - b[2] || G.kanter.indexOf(a) - G.kanter.indexOf(b)); snap(3, "Kantene sortert stigende etter vekt.");
  for (idx = 0; idx < sortert.length; idx++){
    const [u, v, wt] = sortert[idx], k = u + ">" + v;
    snap(4, `Neste kant: (${u}, ${v}) med vekt ${wt}.`, {e:{[k]: "aktiv"}});
    if (find(u) !== find(v)){
      snap(5, `FIND-SET(${u}) ≠ FIND-SET(${v}): ulike komponenter, så kanten lager ingen sykel.`, {e:{[k]: "aktiv"}});
      A.push(sortert[idx]); e[k] = "tre"; snap(6, `A = A ∪ {(${u}, ${v})}.`);
      par[find(u)] = find(v); snap(7, `UNION(${u}, ${v}): komponentene slås sammen.`);
    } else { e[k] = "forkastet"; snap(5, `${u} og ${v} er allerede i samme komponent. Kanten ville laget en sykel, så den forkastes.`); }
  }
  idx = null; snap(8, `return A. MST-vekt = ${A.reduce((s, k) => s + k[2], 0)}, ${A.length} = |V| − 1 kanter.`);
  return S;
 }});

V.push({id:"prim", navn:"MST-Prim", t:"T09", blokker:["MST-PRIM"], G:G_MST, fast:"Grafen er fast. «Nye vekter» trekker nye kantvekter.",
 inn:[{k:"w", lab:"Vekter (s-a s-b a-b a-c b-d c-d c-e d-e b-c)", def:"4 1 2 5 8 1 3 6 7", tilf:() => tilf(9, 1, 9)}, {k:"r", lab:"Rot r", def:"s", tilf:() => "s"}],
 lag({w, r}){
  const W = tall(w, "Vekter", {min: 1, max: 99, len: [9, 9]}); const G = {...G_MST, kanter: G_MST.kanter.map((k, i) => [k[0], k[1], W[i]])}; this.G = G;
  const N = noder(G); r = String(r).trim(); if (!N.includes(r)) throw new Error(`Roten må være en av ${N.join(", ")}.`);
  const key = {}, pi = {}, Q = new Set(N), e = {}, S = [];
  const snap = (l, note, ek = {}) => S.push({l, note, graf:{n:{...Object.fromEntries(N.map(v => [v, !Q.has(v) ? "svart" : key[v] < Infinity ? "gra" : ""])), ...(ek.n || {})}, nl:Object.fromEntries(N.map(v => [v, key[v] === undefined ? "" : "key=" + fmt(key[v])])), e:{...e, ...(ek.e || {})}}, lister:[{n:"Q", mengde:true, v:N.filter(v => Q.has(v)).map(v => v + ":" + fmt(key[v] ?? "–"))}], tabs:[{n:"Tilstand", hj:"", rh:["key", "π"], ch:N, v:[N.map(v => key[v] ?? ""), N.map(v => key[v] === undefined ? "" : fmt(pi[v]))]}], vars:ek.vars || {}});
  N.forEach(v => { key[v] = Infinity; pi[v] = null; }); snap(1, "Alle noder: key = ∞, π = NIL.");
  key[r] = 0; snap(2, `${r}.key = 0. Q inneholder alle noder.`);
  for (;;){
    snap(3, Q.size ? `Q har ${Q.size} noder.` : "Q er tom.");
    if (!Q.size) break;
    const u = [...Q].sort((a, b) => key[a] - key[b] || (a < b ? -1 : 1))[0]; Q.delete(u);
    if (pi[u]) e[eid(G, pi[u], u)] = "tre";
    snap(4, `u = EXTRACT-MIN(Q) = ${u} (key = ${key[u]})${pi[u] ? `. Kanten (${pi[u]}, ${u}) blir en del av treet` : ""}.`, {n:{[u]: "aktiv"}, vars:{u}});
    for (const v of adj(G, u)){
      const wt = vektt(G, u, v), k = eid(G, u, v);
      snap(5, `v = ${v}, w(${u}, ${v}) = ${wt}.`, {n:{[u]: "aktiv"}, e:{[k]: e[k] || "aktiv"}, vars:{u, v}});
      if (Q.has(v) && wt < key[v]){ const g = key[v]; snap(6, `${v} er i Q og ${wt} < ${v}.key = ${fmt(g)}.`, {n:{[u]: "aktiv"}, e:{[k]: "aktiv"}, vars:{u, v}}); key[v] = wt; pi[v] = u; snap(7, `${v}.π = ${u}, ${v}.key = ${wt} (DECREASE-KEY).`, {n:{[u]: "aktiv"}, e:{[k]: "aktiv"}, vars:{u, v}}); }
      else snap(6, Q.has(v) ? `${wt} ≥ ${v}.key = ${fmt(key[v])}: ingen endring.` : `${v} er ikke i Q (allerede i treet).`, {n:{[u]: "aktiv"}, vars:{u, v}});
    }
  }
  snap(0, `Ferdig. MST-vekt = ${N.reduce((s, v) => s + (pi[v] ? vektt(G, pi[v], v) : 0), 0)}. Treet er gitt av π.`);
  return S;
 }});

function sssp(G, s, N, d, pi, e, tilstandNote){
  return (b, l, note, ek = {}) => ({b, l, note, graf:{n:{...(ek.ferdig ? Object.fromEntries(N.map(v => [v, ek.ferdig.has(v) ? "svart" : d[v] < Infinity ? "gra" : ""])) : {}), ...(ek.n || {})}, nl:Object.fromEntries(N.map(v => [v, d[v] === undefined ? "" : "d=" + fmt(d[v])])), e:{...e, ...(ek.e || {})}}, tabs:[{n:"Tilstand", hj:"", rh:["d", "π"], ch:N, v:[N.map(v => d[v] === undefined ? "" : d[v]), N.map(v => d[v] === undefined ? "" : fmt(pi[v]))], c:ek.tc || {}}], lister:ek.lister || [], vars:ek.vars || {}});
}
function relax(G, N, d, pi, e, u, v, S, mk, ek){
  const w = vektt(G, u, v), k = u + ">" + v, ci = N.indexOf(v);
  S.push(mk("RELAX", 1, `RELAX(${u}, ${v}): er ${v}.d = ${fmt(d[v])} > ${u}.d + w = ${fmt(d[u])} + ${w} = ${fmt(d[u] + w)}? ${d[v] > d[u] + w ? "Ja." : "Nei, ingen endring."}`, {...ek, e:{[k]: "aktiv"}, tc:{["0," + ci]: "src"}}));
  if (d[v] > d[u] + w){
    d[v] = d[u] + w; Object.keys(e).forEach(x => { if (x.endsWith(">" + v) && e[x] === "tre") delete e[x]; }); pi[v] = u; e[k] = "tre";
    S.push(mk("RELAX", 2, `${v}.d = ${d[v]}, ${v}.π = ${u}.`, {...ek, e:{[k]: "aktiv"}, tc:{["0," + ci]: "hl", ["1," + ci]: "hl"}}));
    return true;
  }
  return false;
}
V.push({id:"bellman-ford", navn:"Bellman-Ford", t:"T10", blokker:["BELLMAN-FORD", "RELAX"], G:G_BF, fast:"Grafen er fast (CLRS fig. 22.4). Kantene relakseres i rekkefølgen (t,x), (t,y), (t,z), (x,t), (y,x), (y,z), (z,x), (z,s), (s,t), (s,y).",
 inn:[], lag(){
  const G = G_BF, N = noder(G), s = "s", d = {}, pi = {}, e = {}, S = [];
  const mk = sssp(G, s, N, d, pi, e);
  N.forEach(v => { d[v] = Infinity; pi[v] = null; }); d[s] = 0;
  S.push(mk("BELLMAN-FORD", 1, "INITIALIZE-SINGLE-SOURCE: s.d = 0, alle andre d = ∞."));
  for (let i = 1; i <= N.length - 1; i++){
    S.push(mk("BELLMAN-FORD", 2, `Runde i = ${i} av |V| − 1 = ${N.length - 1}.`, {vars:{i}}));
    let endret = false;
    for (const [u, v] of G.kanter){ S.push(mk("BELLMAN-FORD", 3, `Kant (${u}, ${v}).`, {vars:{i}, e:{[u + ">" + v]: "aktiv"}})); if (relax(G, N, d, pi, e, u, v, S, mk, {vars:{i}})) endret = true; }
    S.push(mk("BELLMAN-FORD", 2, `Runde ${i} ferdig${endret ? "" : " uten endringer (vi kunne stoppet tidlig)"}.`, {vars:{i}}));
  }
  for (const [u, v] of G.kanter){ const w = vektt(G, u, v); S.push(mk("BELLMAN-FORD", 4, `Sjekk kanten (${u}, ${v}).`, {e:{[u + ">" + v]: "aktiv"}})); S.push(mk("BELLMAN-FORD", 5, `${v}.d = ${d[v]} > ${d[u]} + ${w}? ${d[v] > d[u] + w ? "Ja: negativ sykel!" : "Nei."}`, {e:{[u + ">" + v]: "aktiv"}})); }
  S.push(mk("BELLMAN-FORD", 6, "return TRUE: ingen negativ sykel kan nås fra s. d er korteste avstander, og blå kanter er korteste-vei-treet. Kjøretid Θ(VE)."));
  return S;
 }});
V.push({id:"dijkstra", navn:"Dijkstra", t:"T10", blokker:["DIJKSTRA", "RELAX"], G:G_DIJ, fast:"Grafen er fast (CLRS fig. 22.6). Naboer behandles alfabetisk, og like d-verdier brytes alfabetisk.",
 inn:[], lag(){
  const G = G_DIJ, N = noder(G), s = "s", d = {}, pi = {}, e = {}, S = [], F = new Set(), Q = new Set(N);
  const mk0 = sssp(G, s, N, d, pi, e);
  const mk = (b, l, note, ek = {}) => mk0(b, l, note, {...ek, ferdig: F, lister:[{n:"S", mengde:true, v:[...F]}, {n:"Q", mengde:true, v:N.filter(v => Q.has(v)).map(v => v + ":" + fmt(d[v]))}]});
  N.forEach(v => { d[v] = Infinity; pi[v] = null; }); d[s] = 0;
  S.push(mk("DIJKSTRA", 1, "INITIALIZE-SINGLE-SOURCE: s.d = 0, alle andre d = ∞."));
  S.push(mk("DIJKSTRA", 2, "S = ∅, Q = alle noder."));
  for (;;){
    S.push(mk("DIJKSTRA", 3, Q.size ? `Q har ${Q.size} noder.` : "Q er tom. Ferdig."));
    if (!Q.size) break;
    const u = [...Q].sort((a, b) => d[a] - d[b] || (a < b ? -1 : 1))[0]; Q.delete(u); F.add(u);
    S.push(mk("DIJKSTRA", 4, `u = EXTRACT-MIN(Q) = ${u} med d = ${fmt(d[u])}. ${u}.d er nå endelig (ingen negative kanter).`, {n:{[u]: "aktiv"}, vars:{u}}));
    for (const v of adj(G, u)){ S.push(mk("DIJKSTRA", 5, `v = ${v}.`, {n:{[u]: "aktiv"}, e:{[u + ">" + v]: "aktiv"}, vars:{u, v}})); relax(G, N, d, pi, e, u, v, S, mk, {n:{[u]: "aktiv"}, vars:{u, v}}); }
  }
  S.push(mk("DIJKSTRA", 0, "Ferdig: d er korteste avstander fra s. Med binærhaug O((V + E) lg V)."));
  return S;
 }});

// T11 Floyd-Warshall og transitiv lukning
V.push({id:"floyd-warshall", navn:"Floyd-Warshall", t:"T11", blokker:["FLOYD-WARSHALL"], fast:"Grafen er fast (CLRS fig. 23.1). For hver k vises bare cellene som endres.",
 inn:[], lag(){
  const n = 5, INF = Infinity, Wm = [[0,3,8,INF,-4],[INF,0,INF,1,7],[INF,4,0,INF,INF],[2,INF,-5,0,INF],[INF,INF,INF,6,0]];
  const D = Wm.map(r => r.slice()), S = [], H = [1,2,3,4,5];
  const snap = (l, note, k, c = {}, vars = {}) => S.push({l, note, tabs:[{n: k === null ? "D" : `D⁽${k}⁾`, hj:"", rh:H, ch:H, v:D.map(r => r.slice()), c}], vars});
  snap(1, "D⁽⁰⁾ = W: direkte kantvekter, ∞ der det ikke er kant.", 0);
  for (let k = 0; k < n; k++){
    const kc = {}; for (let t = 0; t < n; t++){ kc[k + "," + t] = "src"; kc[t + "," + k] = "src"; }
    snap(2, `k = ${k + 1}: tillat node ${k + 1} som mellomnode. Rad og kolonne ${k + 1} (blå) endres ikke i denne runden.`, k + 1, kc, {k: k + 1});
    snap(3, `i går fra 1 til ${n} ...`, k + 1, kc, {k: k + 1}); snap(4, `... og j fra 1 til ${n}: for hvert par sjekkes om veien via ${k + 1} er kortere. Bare cellene som endres, vises under.`, k + 1, kc, {k: k + 1});
    let ant = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++){
      if (D[i][k] + D[k][j] < D[i][j]){ const g = D[i][j]; D[i][j] = D[i][k] + D[k][j]; ant++;
        snap(5, `d[${i + 1},${j + 1}] = min(${fmt(g)}, d[${i + 1},${k + 1}] + d[${k + 1},${j + 1}] = ${D[i][k]} + ${D[k][j]}) = ${D[i][j]}.`, k + 1, {[i + "," + k]: "src", [k + "," + j]: "src", [i + "," + j]: "hl"}, {k: k + 1, i: i + 1, j: j + 1}); }
    }
    if (!ant) snap(5, `Ingen celler blir bedre med ${k + 1} som mellomnode.`, k + 1, {}, {k: k + 1});
  }
  snap(6, "return D⁽⁵⁾: korteste avstander mellom alle par. Diagonalen er 0, så ingen negative sykler. Θ(n³).", 5);
  return S;
 }});
V.push({id:"transitive-closure", navn:"Transitive-Closure", t:"T11", blokker:["TRANSITIVE-CLOSURE"], fast:"Grafen er fast (CLRS fig. 23.5): kanter 2→3, 2→4, 3→2, 4→1, 4→3.",
 inn:[], lag(){
  const n = 4, E = [[2,3],[2,4],[3,2],[4,1],[4,3]], T = Array.from({length: n}, (_, i) => Array.from({length: n}, (_, j) => i === j || E.some(e => e[0] === i + 1 && e[1] === j + 1) ? 1 : 0)), S = [], H = [1,2,3,4];
  const snap = (l, note, k, c = {}, vars = {}) => S.push({l, note, tabs:[{n:`T⁽${k}⁾`, hj:"", rh:H, ch:H, v:T.map(r => r.slice()), c}], vars});
  snap(1, "T⁽⁰⁾: 1 på diagonalen og der det går en kant.", 0);
  for (let k = 0; k < n; k++){
    snap(2, `k = ${k + 1}.`, k + 1, {}, {k: k + 1}); let ant = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!T[i][j] && T[i][k] && T[k][j]){ T[i][j] = 1; ant++; snap(3, `t[${i + 1},${j + 1}] = 0 ∨ (t[${i + 1},${k + 1}] ∧ t[${k + 1},${j + 1}]) = 1: ${i + 1} når ${k + 1} og ${k + 1} når ${j + 1}.`, k + 1, {[i + "," + k]: "src", [k + "," + j]: "src", [i + "," + j]: "hl"}, {k: k + 1, i: i + 1, j: j + 1}); }
    if (!ant) snap(3, `Ingen nye 1-ere med ${k + 1} som mellomnode.`, k + 1, {}, {k: k + 1});
  }
  snap(0, "Ferdig: t[i,j] = 1 hvis og bare hvis det finnes en sti fra i til j. Node 1 når ingen andre.", 4);
  return S;
 }});

// T12 Ford-Fulkerson (Edmonds-Karp)
V.push({id:"ford-fulkerson", navn:"Ford-Fulkerson (Edmonds-Karp)", t:"T12", blokker:["FORD-FULKERSON"], G:G_FLYT, fast:"Nettverket er fast (CLRS fig. 24.2). Stien finnes med BFS i restnettet (Edmonds-Karp).",
 inn:[], lag(){
  const G = G_FLYT, N = noder(G), c = {}, f = {}, S = []; G.kanter.forEach(([u, v, w]) => { c[u + ">" + v] = w; f[u + ">" + v] = 0; });
  const cf = (u, v) => (c[u + ">" + v] !== undefined ? c[u + ">" + v] - f[u + ">" + v] : 0) + (c[v + ">" + u] !== undefined ? f[v + ">" + u] : 0);
  const verdi = () => G.kanter.filter(k => k[0] === "s").reduce((s, k) => s + f["s>" + k[1]], 0);
  const snap = (l, note, ek = {}) => S.push({l, note, graf:{n:ek.n || {}, el:Object.fromEntries(G.kanter.map(([u, v]) => [u + ">" + v, f[u + ">" + v] + "/" + c[u + ">" + v]])), e:ek.e || {}}, vars:{"|f|": verdi(), ...(ek.vars || {})}, lister: ek.sti ? [{n:"p", v:ek.sti}] : []});
  snap(1, "Start med f = 0 på alle kanter. Etikettene viser f/c.");
  for (;;){
    const pre = {s: null}, Q = ["s"];
    while (Q.length && !("t" in pre)){ const u = Q.shift(); for (const v of N) if (!(v in pre) && cf(u, v) > 0){ pre[v] = u; Q.push(v); } }
    if (!("t" in pre)){
      const Sset = new Set(Object.keys(pre)); const n = {}; N.forEach(v => n[v] = Sset.has(v) ? "svart" : "");
      const snitt = G.kanter.filter(([u, v]) => Sset.has(u) && !Sset.has(v));
      snap(2, `Ingen forøkende sti finnes. Maks flyt = ${verdi()}. Nodene som kan nås fra s i restnettet (blå) gir et minimalt snitt med kapasitet ${snitt.reduce((s, k) => s + k[2], 0)} (røde kanter). Linje 6 (oppheve flyt) trengs ikke i dette eksempelet.`, {n, e:Object.fromEntries(snitt.map(([u, v]) => [u + ">" + v, "forkastet"]))});
      break;
    }
    const sti = []; let v = "t"; while (v !== null){ sti.unshift(v); v = pre[v]; }
    const par = sti.slice(1).map((v2, i) => [sti[i], v2]); const e = {}; par.forEach(([a, b]) => { e[c[a + ">" + b] !== undefined ? a + ">" + b : b + ">" + a] = "sti"; });
    snap(2, `BFS i restnettet finner den korteste stien p = ${sti.join(" → ")}.`, {e, sti});
    const cp = Math.min(...par.map(([a, b]) => cf(a, b)));
    snap(3, `c_f(p) = min(${par.map(([a, b]) => cf(a, b)).join(", ")}) = ${cp}.`, {e, sti, vars:{"c_f(p)": cp}});
    snap(4, `Oppdater flyten langs hver kant på p.`, {e, sti, vars:{"c_f(p)": cp}});
    for (const [a, b] of par){
      if (c[a + ">" + b] !== undefined && c[a + ">" + b] - f[a + ">" + b] >= cp){ f[a + ">" + b] += cp; snap(5, `(${a}, ${b}) ∈ E: f(${a}, ${b}) = ${f[a + ">" + b]}.`, {e:{...e, [a + ">" + b]: "aktiv"}, sti, vars:{"c_f(p)": cp}}); }
      else { f[b + ">" + a] -= cp; snap(6, `(${a}, ${b}) er en bakoverkant i restnettet: f(${b}, ${a}) = ${f[b + ">" + a]} (flyt oppheves).`, {e:{...e, [b + ">" + a]: "aktiv"}, sti, vars:{"c_f(p)": cp}}); }
    }
  }
  return S;
 }});

// T14 Gale-Shapley
V.push({id:"gale-shapley", navn:"Gale-Shapley", t:"T14", blokker:["GALE-SHAPLEY"], fast:"Preferansene er faste. Den ledige frieren som står først alfabetisk, frir først.",
 inn:[], lag(){
  const F = ["A", "B", "C"], M = ["X", "Y", "Z"];
  const pf = {A:["X","Y","Z"], B:["X","Z","Y"], C:["Y","X","Z"]}, pm = {X:["B","A","C"], Y:["A","C","B"], Z:["A","B","C"]};
  const match = {}, neste = {A:0, B:0, C:0}, S = [];
  const tab = (hl = {}) => [{n:"Friernes lister (best først)", hj:"", rh:F, ch:["1.", "2.", "3."], v:F.map(a => pf[a]), c:hl.f || {}}, {n:"Mottakernes lister (best først)", hj:"", rh:M, ch:["1.", "2.", "3."], v:M.map(b => pm[b]), c:hl.m || {}}];
  const snap = (l, note, hl = {}) => S.push({l, note, tabs:tab(hl), lister:[{n:"Matching", mengde:true, v:Object.entries(match).map(([b, a]) => ({t: "(" + a + ", " + b + ")", c: hl.par === b ? "hl" : "ok"}))}, {n:"Ledige friere", mengde:true, v:F.filter(a => !Object.values(match).includes(a))}]});
  snap(1, "Alle er ledige.");
  for (;;){
    const a = F.find(x => !Object.values(match).includes(x) && neste[x] < 3);
    if (!a){ snap(2, "Ingen ledige friere igjen."); break; }
    snap(2, `${a} er ledig og har ikke fridd til alle.`, {f:{[F.indexOf(a) + "," + neste[a]]: "src"}});
    const b = pf[a][neste[a]], fi = F.indexOf(a) + "," + neste[a]; neste[a]++;
    snap(3, `${a} frir til ${b}, den høyeste på listen som ${a} ikke har fridd til.`, {f:{[fi]: "hl"}});
    if (!match[b]){ match[b] = a; snap(4, `${b} er ledig: match (${a}, ${b}).`, {f:{[fi]: "hl"}, par: b}); continue; }
    const a2 = match[b], mi = M.indexOf(b);
    if (pm[b].indexOf(a) < pm[b].indexOf(a2)){ snap(5, `${b} er matchet med ${a2}, men foretrekker ${a}.`, {f:{[fi]: "hl"}, m:{[mi + "," + pm[b].indexOf(a)]: "ok", [mi + "," + pm[b].indexOf(a2)]: "src"}}); match[b] = a; snap(6, `Match (${a}, ${b}). ${a2} blir ledig.`, {f:{[fi]: "hl"}, par: b}); }
    else { snap(5, `${b} foretrekker sin nåværende ${a2} framfor ${a}.`, {f:{[fi]: "hl"}, m:{[mi + "," + pm[b].indexOf(a2)]: "ok", [mi + "," + pm[b].indexOf(a)]: "src"}}); snap(7, `${b} avslår. ${a} fortsetter med neste på listen.`, {f:{[fi]: "dim"}}); }
  }
  snap(8, `return matchingen ${Object.entries(match).map(([b, a]) => "(" + a + ", " + b + ")").join(", ")}. Den er stabil, og hver frier har fått sin beste gyldige partner.`);
  return S;
 }});

Object.defineProperty(window, "KODEVIS", {configurable: true, get: () => V.map(v => ({id: v.id, navn: v.navn, t: v.t, ov: v.ov}))});

// ---------- side ----------
let aktiv = null, steg = [], idx = 0, auto = null, verdier = {}, feil = "", feilTekst = "";
function kjør(id){
  const v = V.find(x => x.id === id); aktiv = id; feil = "";
  if (!verdier[id]) verdier[id] = Object.fromEntries(v.inn.map(f => [f.k, f.def]));
  try { steg = v.lag.call(v, verdier[id]); if (!steg.length) throw new Error("Ingen steg."); }
  catch (err){ feil = err.message; feilTekst = "Viser forrige kjøring.";
    if (!steg.length || steg._id !== id){ verdier[id] = Object.fromEntries(v.inn.map(f => [f.k, f.def])); steg = v.lag.call(v, verdier[id]); feilTekst = "Viser standardeksempelet."; } }
  steg._id = id; idx = 0;
}
function tegnSteg(){
  const v = V.find(x => x.id === aktiv), st = steg[idx], root = document.getElementById("kv-root"); if (!root) return false;
  const b = st.b || v.blokker[0];
  const alle = [...(v.kode ? delBlokker(v.kode) : []), ...blokker(v.t)], sett = new Set();
  document.getElementById("kv-kode").innerHTML = alle.filter(x => v.blokker.includes(x.navn) && !sett.has(x.navn) && sett.add(x.navn)).sort((x, y) => v.blokker.indexOf(x.navn) - v.blokker.indexOf(y.navn)).map(bl => { const rad = bl.navn === b ? radFor(bl, st.l) : -1; return `<pre class="blk">${bl.linjer.map((ln, i) => `<span class="ln ${i === rad ? "on" : ""} ${/^\s*\/\//.test(ln) ? "k" : ""}">${esc(ln) || " "}</span>`).join("")}</pre>`; }).join("");
  document.getElementById("kv-note").innerHTML = `<b>Steg ${idx + 1} av ${steg.length}${st.l ? ` · ${esc(b)} linje ${st.l}` : ""}.</b> ${esc(st.note)}`;
  document.getElementById("kv-state").innerHTML = tegnTilstand(v, st);
  const sl = document.getElementById("kv-slider"); sl.max = steg.length - 1; sl.value = idx;
  document.getElementById("kv-forrige").disabled = idx === 0; document.getElementById("kv-neste").disabled = idx === steg.length - 1;
  return true;
}
EXT.routes.kode = parts => {
  const id = parts[1] && V.some(v => v.id === parts[1]) ? parts[1] : aktiv || V[0].id;
  if (id !== aktiv || !steg.length) kjør(id);
  const v = V.find(x => x.id === aktiv), T = APP.temaById[v.t];
  const grupper = {}; V.slice().sort((a, b) => a.t < b.t ? -1 : a.t > b.t ? 1 : 0).forEach(x => (grupper[x.t] = grupper[x.t] || []).push(x));
  const knapp = x => `<a class="btn ${x.ov ? "ov" : ""} ${x.id === aktiv ? "primary" : ""}" href="#/kode/${x.id}">${esc(x.navn)}</a>`;
  return `<h1>Kodevisualisering</h1><p class="lead">Pseudokoden fra teorisidene og funksjonene fra øvingene, kjørt linje for linje. Den markerte linjen er den som utføres, og til høyre ser du hva den gjør med tabellene, grafen eller treet. Bruk piltastene for å gå fram og tilbake.</p>
  <details class="toc"><summary>Velg algoritme (${V.length})</summary>${Object.entries(grupper).map(([t, xs]) => `<div class="kv-valg"><span class="chip" style="align-self:center">${t}</span>${xs.filter(x => !x.ov).map(knapp).join("")}${xs.some(x => x.ov) ? `<span class="sep">fra øvingene:</span>${xs.filter(x => x.ov).map(knapp).join("")}` : ""}</div>`).join("")}</details>
  <div class="card" id="kv-root" style="margin-top:.8rem">
  <div class="row" style="justify-content:space-between;align-items:center"><b style="font-size:1.1rem">${esc(v.navn)}</b><span>${v.ov ? `<span class="chip warn">Øving ${esc(v.ov)}</span> ` : ""}<a class="chip acc" href="#/teori/${v.t}">${v.t} ${esc(T ? T.tittel : "")}</a></span></div>
  ${v.om ? `<p class="small" style="margin:.4rem 0">${esc(v.om)}</p>` : ""}
  ${v.inn.length ? `<div class="kv-inn">${v.inn.map(f => `<label>${esc(f.lab)}<input data-kv="${f.k}" value="${esc(verdier[aktiv][f.k])}"></label>`).join("")}<button class="btn primary" id="kv-kjor">Kjør</button>${v.inn.some(f => f.tilf() !== "") ? `<button class="btn" id="kv-tilf">${v.inn.some(f => f.k === "w") ? "Nye vekter" : "Tilfeldig"}</button>` : ""}<button class="btn" id="kv-std">Standard</button></div>` : ""}
  ${feil ? `<div class="kv-feil">${esc(feil)} ${feilTekst}</div>` : ""}
  ${v.fast ? `<p class="small muted" style="margin:.3rem 0">${esc(v.fast)}</p>` : ""}
  <div class="kv-ctl"><button class="btn" id="kv-start" title="Start">⏮</button><button class="btn" id="kv-forrige">← Forrige</button><button class="btn primary" id="kv-neste">Neste →</button><button class="btn" id="kv-auto">▶ Spill av</button><button class="btn" id="kv-slutt" title="Slutt">⏭</button><input type="range" id="kv-slider" min="0" value="0" aria-label="Steg"></div>
  <div class="kv-note" id="kv-note"></div>
  <div class="kv-grid"><div class="kv-kode" id="kv-kode"></div><div class="kv-state" id="kv-state"></div></div>
  </div>
  <p class="small muted">Fargekoder: gul = det linjen jobber med nå, blå = det som sammenlignes eller leses, grønn = ferdig eller valgt, rød = pivot eller forkastet, utvasket = utenfor området som behandles. Prøv å forutsi neste steg før du trykker.</p>`;
};
EXT.bind.kode = () => {
  clearInterval(auto); auto = null;
  if (!tegnSteg()) return;
  const g = id => document.getElementById(id), v = V.find(x => x.id === aktiv);
  const gå = n => { idx = Math.max(0, Math.min(steg.length - 1, n)); tegnSteg(); };
  g("kv-start").onclick = () => gå(0); g("kv-slutt").onclick = () => gå(steg.length - 1);
  g("kv-forrige").onclick = () => gå(idx - 1); g("kv-neste").onclick = () => gå(idx + 1);
  g("kv-slider").oninput = e => gå(+e.target.value);
  g("kv-auto").onclick = () => { if (auto){ clearInterval(auto); auto = null; g("kv-auto").textContent = "▶ Spill av"; return; }
    g("kv-auto").textContent = "⏸ Pause"; auto = setInterval(() => { if (!document.getElementById("kv-root") || idx >= steg.length - 1){ clearInterval(auto); auto = null; const b = document.getElementById("kv-auto"); if (b) b.textContent = "▶ Spill av"; return; } gå(idx + 1); }, 1100); };
  const les = () => { document.querySelectorAll("[data-kv]").forEach(i => verdier[aktiv][i.dataset.kv] = i.value); };
  const ny = () => { kjør(aktiv); APP.route(); };
  if (g("kv-kjor")) g("kv-kjor").onclick = () => { les(); ny(); };
  if (g("kv-tilf")) g("kv-tilf").onclick = () => { v.inn.forEach(f => { const t = f.tilf(); if (t !== "") verdier[aktiv][f.k] = t; }); ny(); };
  if (g("kv-std")) g("kv-std").onclick = () => { verdier[aktiv] = Object.fromEntries(v.inn.map(f => [f.k, f.def])); ny(); };
  document.querySelectorAll("[data-kv]").forEach(i => i.onkeydown = e => { if (e.key === "Enter"){ les(); ny(); } });
};
document.addEventListener("keydown", ev => {
  if (!document.getElementById("kv-root") || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  if (ev.key === "ArrowRight" && idx < steg.length - 1){ idx++; tegnSteg(); ev.preventDefault(); }
  if (ev.key === "ArrowLeft" && idx > 0){ idx--; tegnSteg(); ev.preventDefault(); }
});
const sok = v => ({h:`#/kode/${v.id}`, t:`Kodevisualisering: ${v.navn}`, s: v.ov ? `Fra øving ${v.ov}, steg for steg` : "Kode steg for steg", x:("kode pseudokode visualisering steg linje øving " + v.navn + " " + v.id).toLowerCase()});
EXT.search.push(...V.map(sok));
// Felles hjelpere for kode-2.js og kode-3.js (funksjonene fra øvingene)
const sirkel = (navn, W = 560, H = 330) => Object.fromEntries(navn.map((v, i) => [v, [Math.round(W / 2 + (W / 2 - 60) * Math.sin(2 * Math.PI * i / navn.length)), Math.round(H / 2 - (H / 2 - 45) * Math.cos(2 * Math.PI * i / navn.length))]]));
window.__KV = {V, blokker, delBlokker, radFor, ny: v => { V.push(v); EXT.search.push(sok(v)); },
  h: {esc, fmt, R, kopi, tall, tilf, unike, heapTre, heapify, noder, adj, eid, vektt, sssp, relax, sirkel}};
})();
