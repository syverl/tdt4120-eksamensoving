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
    if (!cur){ cur = {navn: (line.match(/^([A-Z][A-Z′-]*)/) || [, ""])[1], linjer: []}; res.push(cur); }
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
      if (head === size){ snap("DEQUEUE", 2, `head = ${size} = Q.size.`); head = 1; snap("DEQUEUE", 3, "head = 1 (rundt)."); }
      else { snap("DEQUEUE", 2, `head = ${head} ≠ Q.size.`); head++; snap("DEQUEUE", 4, `head = ${head}.`); }
      snap("DEQUEUE", 5, `return ${x}. Plass ${gml} er nå utenfor køen (verdien står igjen i tabellen, men teller ikke).`);
    } else {
      const x = Number(o); if (!Number.isInteger(x)) throw new Error(`Ukjent operasjon «${o}».`);
      if (m === size - 1) throw new Error(`Køen er full (${size - 1} elementer) før ENQUEUE(${x}).`);
      Q[tail - 1] = x; m++; snap("ENQUEUE", 1, `ENQUEUE(${x}): Q[${tail}] = ${x}.`, {[tail]: "hl"});
      if (tail === size){ snap("ENQUEUE", 2, `tail = ${size} = Q.size.`); tail = 1; snap("ENQUEUE", 3, "tail = 1 (rundt)."); }
      else { snap("ENQUEUE", 2, `tail = ${tail} ≠ Q.size.`); tail++; snap("ENQUEUE", 4, `tail = ${tail}.`); }
    }
  }
  snap("ENQUEUE", 0, `Ferdig. Køen inneholder ${m} element${m === 1 ? "" : "er"}.`);
  return S;
 }});

// T02 Hashing med kjeding
V.push({id:"hash", navn:"Hashing med kjeding", t:"T02", blokker:["CHAINED-HASH-INSERT", "CHAINED-HASH-SEARCH", "CHAINED-HASH-DELETE"],
 inn:[{k:"keys", lab:"Nøkler som settes inn", def:"10 22 31 4 15 28 20", tilf:() => unike(7, 1, 60).join(" ")}, {k:"m", lab:"m (h(k) = k mod m)", def:"5", tilf:() => String(R(4, 7))}],
 lag({keys, m}){
  const K = tall(keys, "Nøkler", {min: 0, max: 999, len: [1, 12]}), M = tall(m, "m", {min: 2, max: 11, len: [1, 1]})[0];
  const T = Array.from({length: M}, () => []), S = [];
  const snap = (b, l, note, slot = null, hl = null) => S.push({b:"CHAINED-HASH-" + b, l, note, kjeder:{n:`T[0..${M - 1}], h(k) = k mod ${M}`, rader:T.map((v, i) => ({lab:`T[${i}]`, v:v.slice(), c: i === slot ? "hl" : "", hl: i === slot ? hl : null}))}, vars:{m: M, n: T.reduce((s, v) => s + v.length, 0), "α = n/m": (T.reduce((s, v) => s + v.length, 0) / M).toFixed(2)}});
  snap("INSERT", 0, `Tom tabell med ${M} plasser.`);
  for (const k of K){ const h = k % M; T[h].unshift(k); snap("INSERT", 1, `INSERT ${k}: h(${k}) = ${k} mod ${M} = ${h}. Sett inn først i listen T[${h}] (O(1)).`, h, 0); }
  const finnes = K[Math.floor(K.length / 2)], mangler = (() => { let x = 1; while (K.includes(x)) x++; return x; })();
  for (const k of [finnes, mangler]){
    const h = k % M; const L = T[h];
    for (let i = 0; i < L.length; i++){ snap("SEARCH", 1, `SEARCH ${k}: h(${k}) = ${h}. LIST-SEARCH sammenligner med ${L[i]}${L[i] === k ? ": funnet!" : "."}`, h, i); if (L[i] === k) break; }
    if (!L.includes(k)) snap("SEARCH", 1, `SEARCH ${k}: kom til slutten av T[${h}], så ${k} finnes ikke. Antall sammenligninger = lengden på listen.`, h);
  }
  const d = K[1] ?? K[0], hd = d % M; const ix = T[hd].indexOf(d);
  snap("DELETE", 1, `DELETE ${d}: med en peker til elementet og dobbeltlenket liste tar LIST-DELETE O(1).`, hd, ix);
  T[hd].splice(ix, 1); snap("DELETE", 1, `${d} er fjernet fra T[${hd}].`, hd);
  return S;
 }});

// T03 Merge-Sort
V.push({id:"merge-sort", navn:"Merge-Sort", t:"T03", blokker:["MERGE-SORT", "MERGE"],
 inn:[{k:"A", lab:"Tabell A", def:"5 2 4 7 1 3 2 6", tilf:() => tilf(8, 1, 30)}],
 lag({A}){
  const a = [null, ...tall(A, "A", {len: [1, 10]})], n = a.length - 1, S = [], stack = [];
  const snap = (b, l, note, p, r, q = null, ekstra = {}) => { const c = {}; for (let k = 1; k <= n; k++) c[k] = k < p || k > r ? "dim" : ""; Object.assign(c, ekstra.c || {});
    S.push({b, l, note, stack: stack.slice(), arrs:[{n:"A", v:a.slice(1), p:{p, q, r, ...(ekstra.p || {})}, c}, ...(ekstra.arrs || [])], vars:{p, q: q ?? "–", r, ...(ekstra.vars || {})}}); };
  const merge = (p, q, r) => {
    stack.push(`MERGE(A, ${p}, ${q}, ${r})`);
    const L = [...a.slice(p, q + 1), Infinity], Rr = [...a.slice(q + 1, r + 1), Infinity]; let i = 0, j = 0;
    const lr = (hi = null, hj = null) => [{n:"L", v:L, b:1, uten:true, p:{i: i + 1}, c: hi === null ? {} : {[hi + 1]: "hl"}}, {n:"R", v:Rr, b:1, uten:true, p:{j: j + 1}, c: hj === null ? {} : {[hj + 1]: "hl"}}];
    const ferdig = k => { const c = {}; for (let t = p; t < k; t++) c[t] = "ok"; return c; };
    snap("MERGE", 1, `Kopier A[${p}..${q}] til L og A[${q + 1}..${r}] til R, hver med ∞ bakerst som vaktpost.`, p, r, q, {arrs: lr()});
    for (let k = p; k <= r; k++){
      snap("MERGE", 2, `k = ${k}.`, p, r, q, {arrs: lr(), p:{k}, c: ferdig(k), vars:{k}});
      if (L[i] <= Rr[j]){
        snap("MERGE", 3, `L[${i + 1}] = ${fmt(L[i])} ≤ R[${j + 1}] = ${fmt(Rr[j])}.`, p, r, q, {arrs: lr(i, j), p:{k}, c: ferdig(k), vars:{k}});
        a[k] = L[i]; snap("MERGE", 4, `A[${k}] = ${a[k]}.`, p, r, q, {arrs: lr(i), p:{k}, c: {...ferdig(k), [k]: "hl"}, vars:{k}});
        i++; snap("MERGE", 5, `i = ${i + 1}.`, p, r, q, {arrs: lr(), p:{k}, c: ferdig(k + 1), vars:{k}});
      } else {
        snap("MERGE", 3, `L[${i + 1}] = ${fmt(L[i])} > R[${j + 1}] = ${fmt(Rr[j])}.`, p, r, q, {arrs: lr(i, j), p:{k}, c: ferdig(k), vars:{k}});
        a[k] = Rr[j]; snap("MERGE", 6, `A[${k}] = ${a[k]}.`, p, r, q, {arrs: lr(null, j), p:{k}, c: {...ferdig(k), [k]: "hl"}, vars:{k}});
        j++; snap("MERGE", 7, `j = ${j + 1}.`, p, r, q, {arrs: lr(), p:{k}, c: ferdig(k + 1), vars:{k}});
      }
    }
    stack.pop();
  };
  const ms = (p, r) => {
    stack.push(`MERGE-SORT(A, ${p}, ${r})`);
    if (p >= r){ snap("MERGE-SORT", 1, `p = ${p} ≥ r = ${r}: høyst ett element, som alltid er sortert.`, p, r); snap("MERGE-SORT", 2, "return.", p, r); stack.pop(); return; }
    snap("MERGE-SORT", 1, `p = ${p} < r = ${r}, så vi deler.`, p, r);
    const q = Math.floor((p + r) / 2); snap("MERGE-SORT", 3, `q = ⌊(${p} + ${r})/2⌋ = ${q}.`, p, r, q);
    snap("MERGE-SORT", 4, `Sorter venstre halvdel A[${p}..${q}] rekursivt.`, p, r, q); ms(p, q);
    snap("MERGE-SORT", 5, `Sorter høyre halvdel A[${q + 1}..${r}] rekursivt.`, p, r, q); ms(q + 1, r);
    snap("MERGE-SORT", 6, `Flett de to sorterte delene.`, p, r, q); merge(p, q, r);
    const c2 = {}; for (let k = p; k <= r; k++) c2[k] = "ok";
    snap("MERGE-SORT", 6, `Etter MERGE er A[${p}..${r}] sortert: ⟨${a.slice(p, r + 1).join(", ")}⟩.`, p, r, q, {c: c2});
    stack.pop();
  };
  snap("MERGE-SORT", 0, `Kall MERGE-SORT(A, 1, ${n}).`, 1, n); ms(1, n);
  snap("MERGE-SORT", 0, `Ferdig: A = ⟨${a.slice(1).join(", ")}⟩. Ved likhet tas L først, så sorteringen er stabil.`, 1, n);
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
  x = a[r]; snap(1, `x = A[${r}] = ${x}.`);
  i = p - 1; snap(2, `i = ${i}.`);
  for (j = p; j <= r - 1; j++){
    snap(3, `j = ${j}.`);
    if (a[j] <= x){ snap(4, `A[${j}] = ${a[j]} ≤ x = ${x}: hører til venstre del.`, {[j]: "hl"}); i++; snap(5, `i = ${i}.`, {[j]: "hl"}); [a[i], a[j]] = [a[j], a[i]]; snap(6, `Bytt A[${i}] og A[${j}].`, {[i]: "hl"}); }
    else snap(4, `A[${j}] = ${a[j]} > x = ${x}: blir stående i høyre del.`, {[j]: "hl"});
  }
  const jj = j; j = null;
  snap(3, `j = ${jj} = r, så løkka er ferdig.`);
  [a[i + 1], a[r]] = [a[r], a[i + 1]];
  const c = {}; for (let k = p; k <= i; k++) c[k] = "ok"; for (let k = i + 2; k <= r; k++) c[k] = "src"; c[i + 1] = "piv";
  S.push({l: 7, note: `Bytt A[${i + 1}] og A[${r}]: pivoten står nå på sin endelige plass ${i + 1}.`, arrs:[{n:"A", v:a.slice(1), p:{i, "q": i + 1}, c}], vars:{p, r, x, i}});
  S.push({l: 8, note: `return q = ${i + 1}. Alt til venstre er ≤ ${x} og alt til høyre er > ${x}. Quicksort fortsetter rekursivt på A[${p}..${i}] og A[${i + 2}..${r}].`, arrs:[{n:"A", v:a.slice(1), p:{q: i + 1}, c}], vars:{p, r, x, q: i + 1}});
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
    if (p > r){ snap(1, `p = ${p} > r = ${r}: tomt område.`, p, r); snap(8, `${val} finnes ikke: return NIL.`, p, r); svar = "NIL"; return; }
    snap(1, `p = ${p} ≤ r = ${r}: fortsett.`, p, r);
    const q = Math.floor((p + r) / 2); snap(2, `q = ⌊(${p} + ${r})/2⌋ = ${q}, A[${q}] = ${a[q]}.`, p, r, q, {[q]: "hl"});
    if (val === a[q]){ snap(3, `v = A[${q}] = ${val}.`, p, r, q, {[q]: "ok"}); snap(4, `Funnet! return ${q}.`, p, r, q, {[q]: "ok"}); svar = q; return; }
    snap(3, `v = ${val} ≠ A[${q}] = ${a[q]}.`, p, r, q, {[q]: "hl"});
    if (val < a[q]){ snap(5, `v < A[${q}].`, p, r, q, {[q]: "hl"}); snap(6, `Søk i venstre halvdel A[${p}..${q - 1}].`, p, r, q, {[q]: "hl"}); return bs(p, q - 1); }
    snap(5, `v > A[${q}], så ikke venstre halvdel.`, p, r, q, {[q]: "hl"});
    snap(7, `Søk i høyre halvdel A[${q + 1}..${r}].`, p, r, q, {[q]: "hl"}); return bs(q + 1, r);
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
  snap(1, `Lag B[1..${n}] og C[0..${k}].`);
  for (let i = 0; i <= k; i++){ vars = {n, k, i}; if (!i) snap(2, "i går fra 0 til k.", {}, {0: "hl"}); C[i] = 0; snap(3, `C[${i}] = 0.`, {}, {[i]: "hl"}); }
  for (let j = 1; j <= n; j++){ vars = {n, k, j}; snap(4, `j = ${j}.`, {[j]: "hl"}, {}, {}, {A: {j}}); C[a[j]]++; snap(5, `A[${j}] = ${a[j]}, så C[${a[j]}] = ${C[a[j]]}.`, {[j]: "hl"}, {[a[j]]: "hl"}, {}, {A: {j}}); }
  for (let i = 1; i <= k; i++){ vars = {n, k, i}; snap(6, `i = ${i}.`, {}, {[i]: "hl"}); C[i] += C[i - 1]; snap(7, `C[${i}] = C[${i}] + C[${i - 1}] = ${C[i]}: ${C[i]} elementer er ≤ ${i}.`, {}, {[i]: "hl", [i - 1]: "src"}); }
  for (let j = n; j >= 1; j--){
    vars = {n, k, j}; snap(8, `j = ${j} (vi går baklengs).`, {[j]: "hl"}, {}, {}, {A: {j}}); const pos = C[a[j]]; B[pos - 1] = a[j];
    snap(9, `A[${j}] = ${a[j]}: C[${a[j]}] = ${pos}, så B[${pos}] = ${a[j]}.`, {[j]: "hl"}, {[a[j]]: "src"}, {[pos]: "hl"}, {A: {j}});
    C[a[j]]--; snap(10, `C[${a[j]}] = ${C[a[j]]}. Neste ${a[j]} havner én plass til venstre, så like verdier beholder rekkefølgen (stabil).`, {[j]: "ok"}, {[a[j]]: "hl"}, {}, {A: {j}});
  }
  vars = {n, k}; snap(11, `return B = ⟨${B.join(", ")}⟩. Kjøretid Θ(n + k).`, {}, {}, Object.fromEntries(B.map((_, i) => [i + 1, "ok"])));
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
    const l = 2 * i, r = 2 * i + 1; let m;
    snap("MAX-HEAPIFY", 1, `l = LEFT(${i}) = ${l}.`, {[i]: "hl"}, {i, l});
    snap("MAX-HEAPIFY", 2, `r = RIGHT(${i}) = ${r}.`, {[i]: "hl"}, {i, l, r});
    if (l <= hs && a[l - 1] > a[i - 1]){ snap("MAX-HEAPIFY", 3, `A[${l}] = ${a[l - 1]} > A[${i}] = ${a[i - 1]}.`, {[i]: "hl", [l]: "src"}, {i, l, r}); m = l; snap("MAX-HEAPIFY", 4, `m = ${l}.`, {[i]: "hl", [m]: "src"}, {i, l, r, m}); }
    else { snap("MAX-HEAPIFY", 3, l <= hs ? `A[${l}] = ${a[l - 1]} er ikke større enn A[${i}] = ${a[i - 1]}.` : `l = ${l} > heap-size: ingen venstre barn.`, {[i]: "hl", ...(l <= hs ? {[l]: "src"} : {})}, {i, l, r}); m = i; snap("MAX-HEAPIFY", 5, `m = ${i}.`, {[i]: "hl"}, {i, l, r, m}); }
    if (r <= hs && a[r - 1] > a[m - 1]){ snap("MAX-HEAPIFY", 6, `A[${r}] = ${a[r - 1]} > A[${m}] = ${a[m - 1]}.`, {[i]: "hl", [r]: "src"}, {i, l, r, m}); m = r; snap("MAX-HEAPIFY", 7, `m = ${r}.`, {[i]: "hl", [m]: "src"}, {i, l, r, m}); }
    else snap("MAX-HEAPIFY", 6, r <= hs ? `A[${r}] = ${a[r - 1]} er ikke større enn A[${m}] = ${a[m - 1]}.` : `r = ${r} > heap-size: ingen høyre barn.`, {[i]: "hl", ...(r <= hs ? {[r]: "src"} : {})}, {i, l, r, m});
    if (m !== i){
      snap("MAX-HEAPIFY", 8, `m = ${m} ≠ i = ${i}: haug-egenskapen er brutt.`, {[i]: "hl", [m]: "src"}, {i, m});
      [a[i - 1], a[m - 1]] = [a[m - 1], a[i - 1]]; snap("MAX-HEAPIFY", 9, `Bytt A[${i}] og A[${m}].`, {[i]: "ok", [m]: "hl"}, {i, m});
      snap("MAX-HEAPIFY", 10, `Fortsett nedover fra ${m}.`, {[m]: "hl"}, {i, m}); h(m);
    } else snap("MAX-HEAPIFY", 8, `m = i: undertreet med rot ${i} er en max-haug. Ferdig.`, {[i]: "ok"}, {i, m});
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
    snap("BUILD-MAX-HEAP", 2, `i = ${i}.`, {[i]: "hl"}, {i});
    snap("BUILD-MAX-HEAP", 3, `Kall MAX-HEAPIFY(A, ${i}).`, {[i]: "hl"}, {i});
    heapify(a, n, i, S, stack, (b, l, note, c, v) => snap(b, l, note, c, v));
  }
  stack.pop();
  snap("BUILD-MAX-HEAP", 0, `Ferdig: A er en max-haug med maksimum ${a[0]} i roten. Kjøretid Θ(n).`, {1: "ok"});
  return S;
 }});

// T05 Tree-Search
V.push({id:"tree-search", navn:"Tree-Search (BST)", t:"T05", blokker:["ITERATIVE-TREE-SEARCH", "TREE-SEARCH"],
 inn:[{k:"keys", lab:"Nøkler (settes inn i denne rekkefølgen)", def:"15 6 18 3 7 17 20 2 4 13 9", tilf:() => unike(11, 1, 50).join(" ")}, {k:"k", lab:"Søk etter k", def:"13", tilf:() => String(R(1, 50))}, {k:"mod", lab:"Variant: iterativ eller rekursiv", def:"iterativ", tilf:() => ["iterativ", "rekursiv"][R(0, 1)]}],
 lag({keys, k, mod}){
  const K = tall(keys, "Nøkler", {len: [1, 15]}), kk = tall(k, "k", {len: [1, 1]})[0], nodes = {}, S = [], stack = []; let root = null;
  const m = String(mod ?? "iterativ").trim(); if (!["iterativ", "rekursiv"].includes(m)) throw new Error("Variant må være iterativ eller rekursiv.");
  K.forEach((v, idx) => { const id = "n" + idx; nodes[id] = {t: v, l: null, r: null}; if (root === null){ root = id; return; } let x = root; for (;;){ const side = v < nodes[x].t ? "l" : "r"; if (nodes[x][side] === null){ nodes[x][side] = id; break; } x = nodes[x][side]; } });
  const sti = [];
  const snap = (b, l, note, x) => { const c = {}; sti.forEach(s => c[s] = "ok"); if (x) c[x] = "aktiv"; S.push({b, l, note, stack: stack.slice(), tre:{roots:[root], nodes, c}, vars:{k: kk, "x.key": x ? nodes[x].t : "NIL"}}); };
  if (m === "iterativ"){
    const B = "ITERATIVE-TREE-SEARCH"; let x = root; snap(B, 0, `Søketreet er bygget ved å sette inn nøklene i rekkefølge. x = roten.`, x);
    for (;;){
      if (x === null){ snap(B, 1, "x = NIL: løkka stopper.", null); break; }
      if (nodes[x].t === kk){ snap(B, 1, `k = x.key = ${kk}: løkka stopper.`, x); break; }
      snap(B, 1, `x.key = ${nodes[x].t} ≠ ${kk}, fortsett.`, x);
      const g = kk < nodes[x].t; sti.push(x); const nx = g ? nodes[x].l : nodes[x].r;
      snap(B, 2, `${kk} ${g ? "<" : ">"} ${nodes[x].t}.`, x);
      snap(B, g ? 3 : 4, `Gå til ${g ? "venstre" : "høyre"}${nx === null ? " (NIL)" : ""}.`, nx); x = nx;
    }
    snap(B, 5, `return ${x === null ? "NIL" : "noden med nøkkel " + kk}. Kjøretid O(h), her ${sti.length + 1} besøkte nivåer.`, x);
  } else {
    const B = "TREE-SEARCH";
    const ts = x => {
      stack.push(`TREE-SEARCH(${x === null ? "NIL" : nodes[x].t}, ${kk})`);
      if (x === null || nodes[x].t === kk){ snap(B, 1, x === null ? "x = NIL." : `k = x.key = ${kk}.`, x); snap(B, 2, `return ${x === null ? "NIL" : "x"}.`, x); stack.pop(); return x; }
      snap(B, 1, `x.key = ${nodes[x].t} ≠ ${kk}.`, x); sti.push(x);
      const g = kk < nodes[x].t; let res;
      if (g){ snap(B, 3, `${kk} < ${nodes[x].t}.`, x); snap(B, 4, "Let videre i venstre undertre.", x); res = ts(nodes[x].l); }
      else { snap(B, 3, `${kk} > ${nodes[x].t}.`, x); snap(B, 5, "Let videre i høyre undertre.", x); res = ts(nodes[x].r); }
      stack.pop(); return res;
    };
    const x = ts(root);
    snap(B, 0, `Resultat: ${x === null ? "NIL" : "noden med nøkkel " + kk}. Samme sti som den iterative versjonen, men med en kallstakk på dybde O(h).`, x);
  }
  return S;
 }});

// T06 Memoized-Cut-Rod
V.push({id:"cut-rod", navn:"Memoized-Cut-Rod", t:"T06", blokker:["MEMOIZED-CUT-ROD", "MEMOIZED-CUT-ROD-AUX"],
 inn:[{k:"p", lab:"Priser p[1..n]", def:"1 5 8 9", tilf:() => { let s = 0; return Array.from({length: 5}, () => s += R(1, 6)).join(" "); }}],
 lag({p}){
  const P = [null, ...tall(p, "p", {min: 0, max: 99, len: [1, 6]})], n = P.length - 1, r = Array(n + 1).fill(""), S = [], stack = [], AUX = "MEMOIZED-CUT-ROD-AUX";
  const snap = (b, l, note, vars = {}, hl = null) => S.push({b, l, note, stack: stack.slice(), arrs:[{n:"p", v:P.slice(1)}, {n:"r", v:r.slice(), b:0, c: hl === null ? {} : {[hl]: "hl"}}], vars});
  stack.push(`MEMOIZED-CUT-ROD(p, ${n})`);
  snap("MEMOIZED-CUT-ROD", 1, `Lag r[0..${n}].`);
  for (let i = 0; i <= n; i++){ snap("MEMOIZED-CUT-ROD", 2, `i = ${i}.`, {i}, i); r[i] = -Infinity; snap("MEMOIZED-CUT-ROD", 3, `r[${i}] = −∞ (ikke regnet ut ennå).`, {i}, i); }
  snap("MEMOIZED-CUT-ROD", 4, `return MEMOIZED-CUT-ROD-AUX(p, ${n}, r).`);
  const aux = m => {
    stack.push(`AUX(p, ${m}, r)`);
    if (r[m] >= 0){ snap(AUX, 1, `r[${m}] = ${r[m]} ≥ 0.`, {n: m}, m); snap(AUX, 2, `return r[${m}] = ${r[m]}: memoiseringen sparer arbeid.`, {n: m}, m); stack.pop(); return r[m]; }
    snap(AUX, 1, `r[${m}] = −∞: må regnes ut.`, {n: m}, m);
    let q;
    if (m === 0){ snap(AUX, 3, "n = 0.", {n: m}, m); q = 0; snap(AUX, 4, "q = 0.", {n: m, q}, m); }
    else {
      snap(AUX, 3, `n = ${m} ≠ 0.`, {n: m}, m);
      q = -Infinity; snap(AUX, 5, "q = −∞.", {n: m, q}, m);
      for (let i = 1; i <= m; i++){
        snap(AUX, 6, `i = ${i}: første bit har lengde ${i}.`, {n: m, q, i}, m);
        const v = P[i] + aux(m - i); const gml = q; q = Math.max(q, v);
        snap(AUX, 7, `p[${i}] + r(${m - i}) = ${P[i]} + ${v - P[i]} = ${v}. q = max(${fmt(gml)}, ${v}) = ${q}.`, {n: m, q, i}, m);
      }
    }
    r[m] = q; snap(AUX, 8, `r[${m}] = ${q}.`, {n: m, q}, m);
    snap(AUX, 9, `return ${q}.`, {n: m, q}, m); stack.pop(); return q;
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
  const m = X.length, n = Y.length, c = Array.from({length: m + 1}, () => Array(n + 1).fill("")), b = Array.from({length: m + 1}, () => Array(n + 1).fill("")), S = [];
  const snap = (l, note, cls = {}, vars = {}) => S.push({l, note, tabs:[{n:"c med b-pilene", hj:"", rh:["", ...X], ch:["", ...Y], v:c.map((r, i) => r.map((v, j) => v === "" ? "" : (b[i][j] || "") + v)), c:cls}], vars:{m, n, ...vars}});
  snap(1, "Lag tabellene b og c. Hver celle under viser b-pila og c-verdien.");
  for (let i = 1; i <= m; i++){ c[i][0] = 0; if (i === 1) snap(2, "i går fra 1 til m.", {}, {i}); }
  snap(3, "c[i, 0] = 0 for alle i: LCS med en tom Y er tom.", Object.fromEntries(Array.from({length: m}, (_, i) => [(i + 1) + ",0", "hl"])));
  for (let j = 0; j <= n; j++) c[0][j] = 0;
  snap(4, "j går fra 0 til n.");
  snap(5, "c[0, j] = 0 for alle j.", Object.fromEntries(Array.from({length: n + 1}, (_, j) => ["0," + j, "hl"])));
  for (let i = 1; i <= m; i++){
    snap(6, `i = ${i}: X[${i}] = ${X[i - 1]}.`, {}, {i});
    for (let j = 1; j <= n; j++){
      snap(7, `j = ${j}: Y[${j}] = ${Y[j - 1]}.`, {[i + "," + j]: "hl"}, {i, j});
      const k = i + "," + j;
      if (X[i - 1] === Y[j - 1]){ snap(8, `X[${i}] = Y[${j}] = ${X[i - 1]}.`, {[k]: "hl"}, {i, j}); c[i][j] = c[i - 1][j - 1] + 1; snap(9, `c[${i},${j}] = c[${i - 1},${j - 1}] + 1 = ${c[i][j]}.`, {[k]: "hl", [(i - 1) + "," + (j - 1)]: "src"}, {i, j}); b[i][j] = "↖"; snap(10, "b = ↖.", {[k]: "hl"}, {i, j}); }
      else if (c[i - 1][j] >= c[i][j - 1]){ snap(11, `${X[i - 1]} ≠ ${Y[j - 1]} og c[${i - 1},${j}] = ${c[i - 1][j]} ≥ c[${i},${j - 1}] = ${c[i][j - 1]}.`, {[k]: "hl", [(i - 1) + "," + j]: "src", [i + "," + (j - 1)]: "src"}, {i, j}); c[i][j] = c[i - 1][j]; snap(12, `c[${i},${j}] = ${c[i][j]}.`, {[k]: "hl", [(i - 1) + "," + j]: "src"}, {i, j}); b[i][j] = "↑"; snap(13, "b = ↑.", {[k]: "hl"}, {i, j}); }
      else { snap(11, `${X[i - 1]} ≠ ${Y[j - 1]} og c[${i - 1},${j}] = ${c[i - 1][j]} < c[${i},${j - 1}] = ${c[i][j - 1]}.`, {[k]: "hl", [(i - 1) + "," + j]: "src", [i + "," + (j - 1)]: "src"}, {i, j}); c[i][j] = c[i][j - 1]; snap(14, `c[${i},${j}] = ${c[i][j]}.`, {[k]: "hl", [i + "," + (j - 1)]: "src"}, {i, j}); b[i][j] = "←"; snap(15, "b = ←.", {[k]: "hl"}, {i, j}); }
    }
  }
  let i = m, j = n, lcs = ""; const sti = {};
  while (i > 0 && j > 0){ sti[i + "," + j] = "ok"; if (b[i][j] === "↖"){ lcs = X[i - 1] + lcs; i--; j--; } else if (b[i][j] === "↑") i--; else j--; }
  snap(16, `return c og b. c[${m},${n}] = ${c[m][n]}. Følger vi pilene fra hjørnet (grønt), får vi LCS «${lcs}». Se også PRINT-LCS.`, sti);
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
  snap(1, `A = {a₁}: a₁ slutter først (f = ${Fv[0]}).`);
  snap(2, "k = 1: a₁ er den sist valgte.");
  for (let m = 2; m <= n; m++){
    snap(3, `m = ${m}.`, m);
    if (Sv[m - 1] >= Fv[k - 1]){ snap(4, `s[${m}] = ${Sv[m - 1]} ≥ f[${k}] = ${Fv[k - 1]}: a${m} er kompatibel.`, m); A.push(m); snap(5, `Legg til a${m}.`, m); k = m; snap(6, `k = ${m}.`, m); }
    else snap(4, `s[${m}] = ${Sv[m - 1]} < f[${k}] = ${Fv[k - 1]}: a${m} overlapper med a${k}. Hopp over.`, m);
  }
  snap(7, `return A med ${A.length} aktiviteter. Θ(n) når input er sortert.`);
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
  const n = Q.length; snap(1, `n = ${n}.`, {}, {n});
  snap(2, "Q er en min-prioritetskø med alle tegnene, ordnet på frekvens.", {}, {n});
  for (let i = 1; i <= n - 1; i++){
    snap(3, `i = ${i}.`, {}, {n, i});
    snap(4, "La z være en ny node.", {}, {n, i});
    sortQ(); const x = Q.shift(); ute = [x];
    snap(5, `x = EXTRACT-MIN(Q): ${navn(x)} med frekvens ${nodes[x].f}.`, {[x]: "hl"}, {n, i, "x.freq": nodes[x].f});
    sortQ(); const y = Q.shift(); ute = [x, y];
    snap(6, `y = EXTRACT-MIN(Q): ${navn(y)} med frekvens ${nodes[y].f}.`, {[x]: "hl", [y]: "hl"}, {n, i, "x.freq": nodes[x].f, "y.freq": nodes[y].f});
    const z = "z" + i; nodes[z] = {t: "z", l: x, r: y, f: nodes[x].f + nodes[y].f, o: teller++}; ute = [z];
    snap(7, `x og y blir venstre og høyre barn av z.`, {[z]: "aktiv"}, {n, i});
    nodes[z].t = String(nodes[z].f); snap(8, `z.freq = ${nodes[x].f} + ${nodes[y].f} = ${nodes[z].f}.`, {[z]: "aktiv"}, {n, i, "z.freq": nodes[z].f});
    ute = []; Q.push(z); snap(9, `INSERT(Q, z). Q har nå ${Q.length} element${Q.length === 1 ? "" : "er"}.`, {[z]: "aktiv"}, {n, i});
  }
  // kodeord
  const kode = {}; const walk = (id, s) => { const nd = nodes[id]; if (nd.l === null){ kode[nd.t] = s || "0"; return; } walk(nd.l, s + "0"); walk(nd.r, s + "1"); }; walk(Q[0], "");
  const bits = par.reduce((s, [c, fr]) => s + fr * kode[c].length, 0);
  snap(10, `return EXTRACT-MIN(Q), som er roten. Kodeord: ${par.map(([c]) => c + " = " + kode[c]).join(", ")}. Totalt ${bits} bit.`, {[Q[0]]: "ok"});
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
  const snap = (l, note, ek = {}) => S.push({l, note, graf:{n:{...Object.fromEntries(N.map(v => [v, farge[v] === "GRAY" ? "gra" : farge[v] === "BLACK" ? "svart" : ""])), ...(ek.n || {})}, nl:Object.fromEntries(N.map(v => [v, d[v] === undefined ? "" : "d=" + fmt(d[v])])), e:{...e, ...(ek.e || {})}}, lister:[{n:"Q", v:Q.slice()}], tabs:[{n:"Tilstand", hj:"", rh:["color", "d", "π"], ch:N, v:[N.map(v => farge[v] || ""), N.map(v => d[v] === undefined ? "" : d[v]), N.map(v => d[v] === undefined ? "" : fmt(pi[v]))], c:ek.tc || {}}], vars:ek.vars || {}});
  const andre = N.filter(v => v !== s);
  snap(1, `Alle noder unntatt ${s}: ${andre.join(", ")}.`);
  andre.forEach(v => farge[v] = "WHITE"); snap(2, "color = WHITE (ikke oppdaget).");
  andre.forEach(v => d[v] = Infinity); snap(3, "d = ∞.");
  andre.forEach(v => pi[v] = null); snap(4, "π = NIL.");
  farge[s] = "GRAY"; snap(5, `${s} er oppdaget: GRAY.`, {n:{[s]: "aktiv"}});
  d[s] = 0; snap(6, `${s}.d = 0.`, {n:{[s]: "aktiv"}});
  pi[s] = null; snap(7, `${s}.π = NIL.`, {n:{[s]: "aktiv"}});
  snap(8, "Q = ∅.");
  Q.push(s); snap(9, `ENQUEUE(Q, ${s}).`);
  for (;;){
    snap(10, Q.length ? `Q er ikke tom.` : "Q er tom, så BFS er ferdig.");
    if (!Q.length) break;
    const u = Q.shift(); snap(11, `u = DEQUEUE(Q) = ${u}.`, {n:{[u]: "aktiv"}, vars:{u}});
    for (const v of adj(G, u)){
      const k = eid(G, u, v);
      snap(12, `v = ${v} (nabo til ${u}).`, {n:{[u]: "aktiv"}, e:{[k]: e[k] || "aktiv"}, vars:{u, v}});
      if (farge[v] === "WHITE"){
        snap(13, `${v} er WHITE: ikke oppdaget før.`, {n:{[u]: "aktiv"}, e:{[k]: "aktiv"}, vars:{u, v}});
        farge[v] = "GRAY"; snap(14, `${v}.color = GRAY.`, {n:{[u]: "aktiv"}, e:{[k]: "aktiv"}, vars:{u, v}});
        d[v] = d[u] + 1; snap(15, `${v}.d = ${d[u]} + 1 = ${d[v]}.`, {n:{[u]: "aktiv"}, e:{[k]: "aktiv"}, vars:{u, v}});
        pi[v] = u; e[k] = "tre"; snap(16, `${v}.π = ${u}.`, {n:{[u]: "aktiv"}, vars:{u, v}});
        Q.push(v); snap(17, `ENQUEUE(Q, ${v}).`, {n:{[u]: "aktiv"}, vars:{u, v}});
      } else snap(13, `${v} er ${farge[v]}: allerede oppdaget, hopp over.`, {n:{[u]: "aktiv"}, e:{[k]: e[k] || "aktiv"}, vars:{u, v}});
    }
    farge[u] = "BLACK"; snap(18, `${u} er ferdig: BLACK.`, {vars:{u}});
  }
  snap(0, "Ferdig. d gir korteste avstand i antall kanter fra " + s + ", og de blå kantene er bredde-først-treet.");
  return S;
 }});

V.push({id:"dfs", navn:"DFS", t:"T08", blokker:["DFS", "DFS-VISIT"], G:G_DFS, fast:"Grafen er fast (CLRS fig. 20.4 uten selvløkke). Nodene og naboene tas alfabetisk.",
 inn:[], lag(){
  const G = G_DFS, N = noder(G), farge = {}, d = {}, f = {}, pi = {}, e = {}, S = [], stack = []; let tid = 0;
  const snap = (b, l, note, ek = {}) => S.push({b, l, note, stack: stack.slice(), graf:{n:{...Object.fromEntries(N.map(v => [v, farge[v] === "GRAY" ? "gra" : farge[v] === "BLACK" ? "svart" : ""])), ...(ek.n || {})}, nl:Object.fromEntries(N.map(v => [v, d[v] ? d[v] + "/" + (f[v] || "") : ""])), e:{...e, ...(ek.e || {})}, el:Object.fromEntries(Object.entries(e).map(([k, c]) => [k, {tre:"T", bak:"B", fram:"F", kryss:"C"}[c]]))}, vars:{time: tid, ...(ek.vars || {})}});
  const visit = u => {
    stack.push(`DFS-VISIT(G, ${u})`); const V2 = "DFS-VISIT", nu = {[u]: "aktiv"};
    tid++; snap(V2, 1, `time = ${tid}.`, {n: nu, vars:{u}});
    d[u] = tid; snap(V2, 2, `${u}.d = ${tid}.`, {n: nu, vars:{u}});
    farge[u] = "GRAY"; snap(V2, 3, `${u} blir GRAY.`, {n: nu, vars:{u}});
    for (const v of adj(G, u)){
      const k = u + ">" + v;
      snap(V2, 4, `Se på kanten (${u}, ${v}).`, {n: nu, e:{[k]: "aktiv"}, vars:{u, v}});
      if (farge[v] === "WHITE"){ snap(V2, 5, `${v} er WHITE: trekant.`, {n: nu, e:{[k]: "aktiv"}, vars:{u, v}}); e[k] = "tre"; pi[v] = u; snap(V2, 6, `${v}.π = ${u}.`, {n: nu, vars:{u, v}}); snap(V2, 7, `Kall DFS-VISIT(G, ${v}).`, {n: nu, vars:{u, v}}); visit(v); }
      else { e[k] = farge[v] === "GRAY" ? "bak" : d[u] < d[v] ? "fram" : "kryss"; snap(V2, 5, `${v} er ${farge[v]}: ${e[k] === "bak" ? "bakoverkant (sykel!)" : e[k] === "fram" ? `foroverkant (${v} er etterkommer, ${u}.d < ${v}.d)` : `krysskant (${v}.d < ${u}.d)`}.`, {n: nu, vars:{u, v}}); }
    }
    tid++; snap(V2, 8, `Alle naboer er ferdige: time = ${tid}.`, {n: nu, vars:{u}});
    f[u] = tid; snap(V2, 9, `${u}.f = ${tid}.`, {n: nu, vars:{u}});
    farge[u] = "BLACK"; snap(V2, 10, `${u} blir BLACK.`, {vars:{u}});
    stack.pop();
  };
  stack.push("DFS(G)");
  snap("DFS", 1, `For hver node ${N.join(", ")}:`);
  N.forEach(v => farge[v] = "WHITE"); snap("DFS", 2, "color = WHITE.");
  N.forEach(v => pi[v] = null); snap("DFS", 3, "π = NIL. Etiketten under hver node viser d/f.");
  snap("DFS", 4, "time = 0.");
  for (const u of N){
    snap("DFS", 5, `u = ${u}.`, {n:{[u]: "aktiv"}});
    if (farge[u] === "WHITE"){ snap("DFS", 6, `${u} er WHITE.`, {n:{[u]: "aktiv"}}); snap("DFS", 7, `Kall DFS-VISIT(G, ${u}).`, {n:{[u]: "aktiv"}}); visit(u); }
    else snap("DFS", 6, `${u} er ${farge[u]}: allerede besøkt.`);
  }
  stack.pop();
  snap("DFS", 0, "Ferdig. T = trekant, B = bakoverkant, F = foroverkant, C = krysskant. Bakoverkanten viser at grafen har en sykel, så den kan ikke sorteres topologisk.");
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
  snap(2, `For hver node ${N.join(", ")}:`);
  N.forEach(v => par[v] = v); snap(3, "MAKE-SET: hver node er sin egen mengde.");
  sortert = G.kanter.slice(); snap(4, "E′ = kantene i G.E.");
  sortert.sort((a, b) => a[2] - b[2] || G.kanter.indexOf(a) - G.kanter.indexOf(b)); snap(5, "E′ sortert stigende etter vekt.");
  for (idx = 0; idx < sortert.length; idx++){
    const [u, v, wt] = sortert[idx], k = u + ">" + v;
    snap(6, `Neste kant: (${u}, ${v}) med vekt ${wt}.`, {e:{[k]: "aktiv"}});
    if (find(u) !== find(v)){
      snap(7, `FIND-SET(${u}) ≠ FIND-SET(${v}): ulike komponenter, så kanten lager ingen sykel.`, {e:{[k]: "aktiv"}});
      A.push(sortert[idx]); e[k] = "tre"; snap(8, `A = A ∪ {(${u}, ${v})}.`);
      par[find(u)] = find(v); snap(9, `UNION(${u}, ${v}): komponentene slås sammen.`);
    } else { e[k] = "forkastet"; snap(7, `${u} og ${v} er allerede i samme komponent. Kanten ville laget en sykel, så den forkastes.`); }
  }
  idx = null; snap(10, `return A. MST-vekt = ${A.reduce((s, k) => s + k[2], 0)}, ${A.length} = |V| − 1 kanter.`);
  return S;
 }});

V.push({id:"prim", navn:"MST-Prim", t:"T09", blokker:["MST-PRIM"], G:G_MST, fast:"Grafen er fast. «Nye vekter» trekker nye kantvekter.",
 inn:[{k:"w", lab:"Vekter (s-a s-b a-b a-c b-d c-d c-e d-e b-c)", def:"4 1 2 5 8 1 3 6 7", tilf:() => tilf(9, 1, 9)}, {k:"r", lab:"Rot r", def:"s", tilf:() => "s"}],
 lag({w, r}){
  const W = tall(w, "Vekter", {min: 1, max: 99, len: [9, 9]}); const G = {...G_MST, kanter: G_MST.kanter.map((k, i) => [k[0], k[1], W[i]])}; this.G = G;
  const N = noder(G); r = String(r).trim(); if (!N.includes(r)) throw new Error(`Roten må være en av ${N.join(", ")}.`);
  const key = {}, pi = {}, Q = new Set(N), e = {}, S = [];
  const snap = (l, note, ek = {}) => S.push({l, note, graf:{n:{...Object.fromEntries(N.map(v => [v, !Q.has(v) ? "svart" : key[v] < Infinity ? "gra" : ""])), ...(ek.n || {})}, nl:Object.fromEntries(N.map(v => [v, key[v] === undefined ? "" : "key=" + fmt(key[v])])), e:{...e, ...(ek.e || {})}}, lister:[{n:"Q", mengde:true, v:N.filter(v => Q.has(v)).map(v => v + ":" + fmt(key[v] ?? "–"))}], tabs:[{n:"Tilstand", hj:"", rh:["key", "π"], ch:N, v:[N.map(v => key[v] ?? ""), N.map(v => key[v] === undefined ? "" : fmt(pi[v]))]}], vars:ek.vars || {}});
  Q.clear(); snap(1, `For hver node ${N.join(", ")}:`);
  N.forEach(v => key[v] = Infinity); snap(2, "key = ∞.");
  N.forEach(v => pi[v] = null); snap(3, "π = NIL.");
  key[r] = 0; snap(4, `${r}.key = 0.`, {n:{[r]: "aktiv"}});
  snap(5, "Q = ∅.");
  for (const u of N){ snap(6, `u = ${u}.`, {n:{[u]: "aktiv"}}); Q.add(u); snap(7, `INSERT(Q, ${u}).`, {n:{[u]: "aktiv"}}); }
  for (;;){
    snap(8, Q.size ? `Q har ${Q.size} noder.` : "Q er tom.");
    if (!Q.size) break;
    const u = [...Q].sort((a, b) => key[a] - key[b] || (a < b ? -1 : 1))[0]; Q.delete(u);
    if (pi[u]) e[eid(G, pi[u], u)] = "tre";
    snap(9, `u = EXTRACT-MIN(Q) = ${u} (key = ${key[u]})${pi[u] ? `. Kanten (${pi[u]}, ${u}) blir en del av treet` : ""}.`, {n:{[u]: "aktiv"}, vars:{u}});
    for (const v of adj(G, u)){
      const wt = vektt(G, u, v), k = eid(G, u, v);
      snap(10, `v = ${v}, w(${u}, ${v}) = ${wt}.`, {n:{[u]: "aktiv"}, e:{[k]: e[k] || "aktiv"}, vars:{u, v}});
      if (Q.has(v) && wt < key[v]){ const g = key[v]; snap(11, `${v} er i Q og ${wt} < ${v}.key = ${fmt(g)}.`, {n:{[u]: "aktiv"}, e:{[k]: "aktiv"}, vars:{u, v}}); pi[v] = u; snap(12, `${v}.π = ${u}.`, {n:{[u]: "aktiv"}, e:{[k]: "aktiv"}, vars:{u, v}}); key[v] = wt; snap(13, `${v}.key = ${wt}.`, {n:{[u]: "aktiv"}, e:{[k]: "aktiv"}, vars:{u, v}}); snap(14, `DECREASE-KEY: ${v} flyttes fram i Q.`, {n:{[u]: "aktiv"}, e:{[k]: "aktiv"}, vars:{u, v}}); }
      else snap(11, Q.has(v) ? `${wt} ≥ ${v}.key = ${fmt(key[v])}: ingen endring.` : `${v} er ikke i Q (allerede i treet).`, {n:{[u]: "aktiv"}, vars:{u, v}});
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
    d[v] = d[u] + w;
    S.push(mk("RELAX", 2, `${v}.d = ${d[v]}.`, {...ek, e:{[k]: "aktiv"}, tc:{["0," + ci]: "hl"}}));
    Object.keys(e).forEach(x => { if (x.endsWith(">" + v) && e[x] === "tre") delete e[x]; }); pi[v] = u; e[k] = "tre";
    S.push(mk("RELAX", 3, `${v}.π = ${u}.`, {...ek, e:{[k]: "aktiv"}, tc:{["1," + ci]: "hl"}}));
    return true;
  }
  return false;
}
// INITIALIZE-SINGLE-SOURCE som egne steg (4 linjer)
function initSS(N, s, d, pi, S, mk, ek = {}){
  S.push(mk("INITIALIZE-SINGLE-SOURCE", 1, `For hver node ${N.join(", ")}:`, ek));
  N.forEach(v => d[v] = Infinity); S.push(mk("INITIALIZE-SINGLE-SOURCE", 2, "d = ∞.", ek));
  N.forEach(v => pi[v] = null); S.push(mk("INITIALIZE-SINGLE-SOURCE", 3, "π = NIL.", ek));
  d[s] = 0; S.push(mk("INITIALIZE-SINGLE-SOURCE", 4, `${s}.d = 0.`, {...ek, n:{[s]: "aktiv"}}));
}
V.push({id:"bellman-ford", navn:"Bellman-Ford", t:"T10", blokker:["BELLMAN-FORD", "INITIALIZE-SINGLE-SOURCE", "RELAX"], G:G_BF, fast:"Grafen er fast (CLRS fig. 22.4). Kantene relakseres i rekkefølgen (t,x), (t,y), (t,z), (x,t), (y,x), (y,z), (z,x), (z,s), (s,t), (s,y).",
 inn:[], lag(){
  const G = G_BF, N = noder(G), s = "s", d = {}, pi = {}, e = {}, S = [];
  const mk = sssp(G, s, N, d, pi, e);
  S.push(mk("BELLMAN-FORD", 1, "INITIALIZE-SINGLE-SOURCE(G, s)."));
  initSS(N, s, d, pi, S, mk);
  for (let i = 1; i <= N.length - 1; i++){
    S.push(mk("BELLMAN-FORD", 2, `Runde i = ${i} av |V| − 1 = ${N.length - 1}.`, {vars:{i}}));
    let endret = false;
    for (const [u, v] of G.kanter){ S.push(mk("BELLMAN-FORD", 3, `Kant (${u}, ${v}).`, {vars:{i}, e:{[u + ">" + v]: "aktiv"}})); S.push(mk("BELLMAN-FORD", 4, `RELAX(${u}, ${v}, w).`, {vars:{i}, e:{[u + ">" + v]: "aktiv"}})); if (relax(G, N, d, pi, e, u, v, S, mk, {vars:{i}})) endret = true; }
    S.push(mk("BELLMAN-FORD", 2, `Runde ${i} ferdig${endret ? "" : " uten endringer (vi kunne stoppet tidlig)"}.`, {vars:{i}}));
  }
  for (const [u, v] of G.kanter){ const w = vektt(G, u, v); S.push(mk("BELLMAN-FORD", 5, `Sjekk kanten (${u}, ${v}).`, {e:{[u + ">" + v]: "aktiv"}})); S.push(mk("BELLMAN-FORD", 6, `${v}.d = ${d[v]} > ${d[u]} + ${w}? ${d[v] > d[u] + w ? "Ja: negativ sykel!" : "Nei."}`, {e:{[u + ">" + v]: "aktiv"}})); }
  S.push(mk("BELLMAN-FORD", 8, "return TRUE: ingen negativ sykel kan nås fra s. d er korteste avstander, og blå kanter er korteste-vei-treet. Linje 7 (return FALSE) brukes bare når en negativ sykel kan nås. Kjøretid Θ(VE)."));
  return S;
 }});
V.push({id:"dijkstra", navn:"Dijkstra", t:"T10", blokker:["DIJKSTRA", "INITIALIZE-SINGLE-SOURCE", "RELAX"], G:G_DIJ, fast:"Grafen er fast (CLRS fig. 22.6). Naboer behandles alfabetisk, og like d-verdier brytes alfabetisk.",
 inn:[], lag(){
  const G = G_DIJ, N = noder(G), s = "s", d = {}, pi = {}, e = {}, S = [], F = new Set(), Q = new Set();
  const mk0 = sssp(G, s, N, d, pi, e);
  const mk = (b, l, note, ek = {}) => mk0(b, l, note, {...ek, ferdig: F, lister:[{n:"S", mengde:true, v:[...F]}, {n:"Q", mengde:true, v:N.filter(v => Q.has(v)).map(v => v + ":" + fmt(d[v]))}]});
  S.push(mk("DIJKSTRA", 1, "INITIALIZE-SINGLE-SOURCE(G, s)."));
  initSS(N, s, d, pi, S, mk);
  S.push(mk("DIJKSTRA", 2, "S = ∅."));
  S.push(mk("DIJKSTRA", 3, "Q = ∅."));
  for (const u of N){ S.push(mk("DIJKSTRA", 4, `u = ${u}.`, {n:{[u]: "aktiv"}})); Q.add(u); S.push(mk("DIJKSTRA", 5, `INSERT(Q, ${u}) med nøkkel d = ${fmt(d[u])}.`, {n:{[u]: "aktiv"}})); }
  for (;;){
    S.push(mk("DIJKSTRA", 6, Q.size ? `Q har ${Q.size} noder.` : "Q er tom. Ferdig."));
    if (!Q.size) break;
    const u = [...Q].sort((a, b) => d[a] - d[b] || (a < b ? -1 : 1))[0]; Q.delete(u);
    S.push(mk("DIJKSTRA", 7, `u = EXTRACT-MIN(Q) = ${u} med d = ${fmt(d[u])}.`, {n:{[u]: "aktiv"}, vars:{u}}));
    F.add(u); S.push(mk("DIJKSTRA", 8, `S = S ∪ {${u}}. ${u}.d er nå endelig (ingen negative kanter).`, {n:{[u]: "aktiv"}, vars:{u}}));
    for (const v of adj(G, u)){
      S.push(mk("DIJKSTRA", 9, `v = ${v}.`, {n:{[u]: "aktiv"}, e:{[u + ">" + v]: "aktiv"}, vars:{u, v}}));
      S.push(mk("DIJKSTRA", 10, `RELAX(${u}, ${v}, w).`, {n:{[u]: "aktiv"}, e:{[u + ">" + v]: "aktiv"}, vars:{u, v}}));
      const endret = relax(G, N, d, pi, e, u, v, S, mk, {n:{[u]: "aktiv"}, vars:{u, v}});
      S.push(mk("DIJKSTRA", 11, endret ? `${v}.d ble mindre.` : `${v}.d ble ikke endret.`, {n:{[u]: "aktiv"}, vars:{u, v}}));
      if (endret) S.push(mk("DIJKSTRA", 12, `DECREASE-KEY(Q, ${v}, ${d[v]}).`, {n:{[u]: "aktiv", [v]: "hl"}, vars:{u, v}}));
    }
  }
  S.push(mk("DIJKSTRA", 0, "Ferdig: d er korteste avstander fra s. Med binærhaug O((V + E) lg V)."));
  return S;
 }});
// T11 Floyd-Warshall og transitiv lukning
V.push({id:"floyd-warshall", navn:"Floyd-Warshall", t:"T11", blokker:["FLOYD-WARSHALL", "FLOYD-WARSHALL′"], fast:"Grafen er fast (CLRS fig. 23.1). For hver k vises bare cellene som endres.",
 inn:[{k:"mod", lab:"Variant: D(k) eller pi (FLOYD-WARSHALL′ med Π)", def:"D(k)", tilf:() => ["D(k)", "pi"][R(0, 1)]}],
 lag({mod}){
  const m = String(mod ?? "D(k)").trim(); if (!["D(k)", "pi"].includes(m)) throw new Error("Variant må være D(k) eller pi.");
  const n = 5, INF = Infinity, Wm = [[0,3,8,INF,-4],[INF,0,INF,1,7],[INF,4,0,INF,INF],[2,INF,-5,0,INF],[INF,INF,INF,6,0]];
  const D = Wm.map(r => r.slice()), P = Wm.map((r, i) => r.map((x, j) => i !== j && x < INF ? i + 1 : "NIL")), S = [], H = [1,2,3,4,5];
  if (m === "D(k)"){
    const B = "FLOYD-WARSHALL";
    const snap = (l, note, k, c = {}, vars = {}) => S.push({b: B, l, note, tabs:[{n:`D⁽${k}⁾`, hj:"", rh:H, ch:H, v:D.map(r => r.slice()), c}], vars});
    snap(1, "D⁽⁰⁾ = W: direkte kantvekter, ∞ der det ikke er kant.", 0);
    for (let k = 0; k < n; k++){
      const kc = {}; for (let t = 0; t < n; t++){ kc[k + "," + t] = "src"; kc[t + "," + k] = "src"; }
      snap(2, `k = ${k + 1}: tillat node ${k + 1} som mellomnode.`, k, kc, {k: k + 1});
      snap(3, `Lag D⁽${k + 1}⁾ som en kopi av D⁽${k}⁾. Rad og kolonne ${k + 1} (blå) endres ikke i denne runden.`, k + 1, kc, {k: k + 1});
      snap(4, `i går fra 1 til ${n} ...`, k + 1, kc, {k: k + 1}); snap(5, `... og j fra 1 til ${n}: for hvert par sjekkes om veien via ${k + 1} er kortere. Bare cellene som endres, vises under.`, k + 1, kc, {k: k + 1});
      let ant = 0;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++){
        if (D[i][k] + D[k][j] < D[i][j]){ const g = D[i][j]; D[i][j] = D[i][k] + D[k][j]; ant++;
          snap(6, `d[${i + 1},${j + 1}] = min(${fmt(g)}, d[${i + 1},${k + 1}] + d[${k + 1},${j + 1}] = ${D[i][k]} + ${D[k][j]}) = ${D[i][j]}.`, k + 1, {[i + "," + k]: "src", [k + "," + j]: "src", [i + "," + j]: "hl"}, {k: k + 1, i: i + 1, j: j + 1}); }
      }
      if (!ant) snap(6, `Ingen celler blir bedre med ${k + 1} som mellomnode.`, k + 1, {}, {k: k + 1});
    }
    snap(7, "return D⁽⁵⁾: korteste avstander mellom alle par. Diagonalen er 0, så ingen negative sykler. Θ(n³) tid, og Θ(n³) plass hvis alle D⁽ᵏ⁾ tas vare på.", 5);
  } else {
    const B = "FLOYD-WARSHALL′";
    const snap = (l, note, c = {}, cp = {}, vars = {}) => S.push({b: B, l, note, tabs:[{n:"D", hj:"", rh:H, ch:H, v:D.map(r => r.slice()), c}, {n:"Π", hj:"", rh:H, ch:H, v:P.map(r => r.slice()), c: cp}], vars});
    snap(1, "D = W. πᵢⱼ = i der det går en kant fra i til j, ellers NIL.");
    for (let k = 0; k < n; k++){
      const kc = {}; for (let t = 0; t < n; t++){ kc[k + "," + t] = "src"; kc[t + "," + k] = "src"; }
      snap(2, `k = ${k + 1}.`, kc, {}, {k: k + 1});
      snap(3, `i går fra 1 til ${n} ...`, kc, {}, {k: k + 1}); snap(4, `... og j fra 1 til ${n}. Bare parene der testen slår til, vises under.`, kc, {}, {k: k + 1});
      let ant = 0;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++){
        if (D[i][k] + D[k][j] < D[i][j]){ const g = D[i][j]; ant++;
          const c = {[i + "," + k]: "src", [k + "," + j]: "src", [i + "," + j]: "hl"};
          snap(5, `d[${i + 1},${j + 1}] = ${fmt(g)} > ${D[i][k]} + ${D[k][j]}.`, c, {}, {k: k + 1, i: i + 1, j: j + 1});
          D[i][j] = D[i][k] + D[k][j]; snap(6, `d[${i + 1},${j + 1}] = ${D[i][j]}.`, c, {}, {k: k + 1, i: i + 1, j: j + 1});
          P[i][j] = P[k][j]; snap(7, `π[${i + 1},${j + 1}] = π[${k + 1},${j + 1}] = ${P[i][j]}: på veien via ${k + 1} er forgjengeren til ${j + 1} den samme som på veien fra ${k + 1}.`, {[i + "," + j]: "hl"}, {[k + "," + j]: "src", [i + "," + j]: "hl"}, {k: k + 1, i: i + 1, j: j + 1}); }
      }
      if (!ant) snap(5, `Ingen par blir bedre med ${k + 1} som mellomnode.`, {}, {}, {k: k + 1});
    }
    snap(8, "return D og Π. Én matrise holder (Θ(n²) plass), fordi rad og kolonne k ikke endres i runde k. Se PRINT-ALL-PAIRS-SHORTEST-PATH for å skrive ut veiene.");
  }
  return S;
 }});
V.push({id:"transitive-closure", navn:"Transitive-Closure", t:"T11", blokker:["TRANSITIVE-CLOSURE"], fast:"Grafen er fast (CLRS fig. 23.5): kanter 2→3, 2→4, 3→2, 4→1, 4→3.",
 inn:[], lag(){
  const n = 4, E = [[2,3],[2,4],[3,2],[4,1],[4,3]], T = Array.from({length: n}, () => Array(n).fill("")), S = [], H = [1,2,3,4];
  const snap = (l, note, k, c = {}, vars = {}) => S.push({l, note, tabs:[{n:`T⁽${k}⁾`, hj:"", rh:H, ch:H, v:T.map(r => r.slice()), c}], vars});
  snap(1, "Lag T⁽⁰⁾.", 0);
  for (let i = 0; i < n; i++){ snap(2, `i = ${i + 1}.`, 0, {}, {i: i + 1}); for (let j = 0; j < n; j++){
    if (!j) snap(3, "j går fra 1 til n.", 0, {}, {i: i + 1});
    if (i === j || E.some(e => e[0] === i + 1 && e[1] === j + 1)){ snap(4, i === j ? `i = j = ${i + 1}.` : `(${i + 1}, ${j + 1}) er en kant.`, 0, {[i + "," + j]: "hl"}, {i: i + 1, j: j + 1}); T[i][j] = 1; snap(5, `t[${i + 1},${j + 1}] = 1.`, 0, {[i + "," + j]: "hl"}, {i: i + 1, j: j + 1}); }
    else { snap(4, `i ≠ j og ingen kant (${i + 1}, ${j + 1}).`, 0, {[i + "," + j]: "hl"}, {i: i + 1, j: j + 1}); T[i][j] = 0; snap(6, `t[${i + 1},${j + 1}] = 0.`, 0, {[i + "," + j]: "hl"}, {i: i + 1, j: j + 1}); } } }
  for (let k = 0; k < n; k++){
    snap(7, `k = ${k + 1}.`, k, {}, {k: k + 1});
    snap(8, `Lag T⁽${k + 1}⁾ som en kopi av T⁽${k}⁾.`, k + 1, {}, {k: k + 1});
    snap(9, `i og j går fra 1 til ${n} ...`, k + 1, {}, {k: k + 1}); snap(10, "... bare cellene som blir 1, vises under.", k + 1, {}, {k: k + 1}); let ant = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!T[i][j] && T[i][k] && T[k][j]){ T[i][j] = 1; ant++; snap(11, `t[${i + 1},${j + 1}] = 0 ∨ (t[${i + 1},${k + 1}] ∧ t[${k + 1},${j + 1}]) = 1: ${i + 1} når ${k + 1} og ${k + 1} når ${j + 1}.`, k + 1, {[i + "," + k]: "src", [k + "," + j]: "src", [i + "," + j]: "hl"}, {k: k + 1, i: i + 1, j: j + 1}); }
    if (!ant) snap(11, `Ingen nye 1-ere med ${k + 1} som mellomnode.`, k + 1, {}, {k: k + 1});
  }
  snap(12, "return T⁽⁴⁾: t[i,j] = 1 hvis og bare hvis det finnes en sti fra i til j. Node 1 når ingen andre.", 4);
  return S;
 }});

// T12 Ford-Fulkerson (Edmonds-Karp)
V.push({id:"ford-fulkerson", navn:"Ford-Fulkerson (Edmonds-Karp)", t:"T12", blokker:["FORD-FULKERSON"], G:G_FLYT, fast:"Nettverket er fast (CLRS fig. 24.2). Stien finnes med BFS i restnettet (Edmonds-Karp).",
 inn:[], lag(){
  const G = G_FLYT, N = noder(G), c = {}, f = {}, S = []; G.kanter.forEach(([u, v, w]) => { c[u + ">" + v] = w; f[u + ">" + v] = 0; });
  const cf = (u, v) => (c[u + ">" + v] !== undefined ? c[u + ">" + v] - f[u + ">" + v] : 0) + (c[v + ">" + u] !== undefined ? f[v + ">" + u] : 0);
  const verdi = () => G.kanter.filter(k => k[0] === "s").reduce((s, k) => s + f["s>" + k[1]], 0);
  const snap = (l, note, ek = {}) => S.push({l, note, graf:{n:ek.n || {}, el:Object.fromEntries(G.kanter.map(([u, v]) => [u + ">" + v, f[u + ">" + v] + "/" + c[u + ">" + v]])), e:ek.e || {}}, vars:{"|f|": verdi(), ...(ek.vars || {})}, lister: ek.sti ? [{n:"p", v:ek.sti}] : []});
  snap(1, "For hver kant (u, v) ∈ G.E:");
  snap(2, "(u, v).f = 0. Etikettene viser f/c.");
  for (;;){
    const pre = {s: null}, Q = ["s"];
    while (Q.length && !("t" in pre)){ const u = Q.shift(); for (const v of N) if (!(v in pre) && cf(u, v) > 0){ pre[v] = u; Q.push(v); } }
    if (!("t" in pre)){
      const Sset = new Set(Object.keys(pre)); const n = {}; N.forEach(v => n[v] = Sset.has(v) ? "svart" : "");
      const snitt = G.kanter.filter(([u, v]) => Sset.has(u) && !Sset.has(v));
      snap(3, `Ingen forøkende sti finnes.`);
      snap(9, `return f. Maks flyt = ${verdi()}. Nodene som kan nås fra s i restnettet (blå) gir et minimalt snitt med kapasitet ${snitt.reduce((s, k) => s + k[2], 0)} (røde kanter). Linje 8 (oppheve flyt) trengs ikke i dette eksempelet.`, {n, e:Object.fromEntries(snitt.map(([u, v]) => [u + ">" + v, "forkastet"]))});
      break;
    }
    const sti = []; let v = "t"; while (v !== null){ sti.unshift(v); v = pre[v]; }
    const par = sti.slice(1).map((v2, i) => [sti[i], v2]); const e = {}; par.forEach(([a, b]) => { e[c[a + ">" + b] !== undefined ? a + ">" + b : b + ">" + a] = "sti"; });
    snap(3, `BFS i restnettet finner den korteste stien p = ${sti.join(" → ")}.`, {e, sti});
    const cp = Math.min(...par.map(([a, b]) => cf(a, b)));
    snap(4, `c_f(p) = min(${par.map(([a, b]) => cf(a, b)).join(", ")}) = ${cp}.`, {e, sti, vars:{"c_f(p)": cp}});
    snap(5, `Oppdater flyten langs hver kant på p.`, {e, sti, vars:{"c_f(p)": cp}});
    for (const [a, b] of par){
      if (c[a + ">" + b] !== undefined && c[a + ">" + b] - f[a + ">" + b] >= cp){ snap(6, `(${a}, ${b}) ∈ E.`, {e:{...e, [a + ">" + b]: "aktiv"}, sti, vars:{"c_f(p)": cp}}); f[a + ">" + b] += cp; snap(7, `f(${a}, ${b}) = ${f[a + ">" + b]}.`, {e:{...e, [a + ">" + b]: "aktiv"}, sti, vars:{"c_f(p)": cp}}); }
      else { snap(6, `(${a}, ${b}) ∉ E.`, {e:{...e, [b + ">" + a]: "aktiv"}, sti, vars:{"c_f(p)": cp}}); f[b + ">" + a] -= cp; snap(8, `(${a}, ${b}) er en bakoverkant i restnettet: f(${b}, ${a}) = ${f[b + ">" + a]} (flyt oppheves).`, {e:{...e, [b + ">" + a]: "aktiv"}, sti, vars:{"c_f(p)": cp}}); }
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

Object.defineProperty(window, "KODEVIS", {configurable: true, get: () => V.map(v => ({id: v.id, navn: v.navn, t: v.t, ov: v.ov, fl: v.fl}))});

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
  <details class="toc"><summary>Velg algoritme (${V.length})</summary>${Object.entries(grupper).map(([t, xs]) => `<div class="kv-valg"><span class="chip" style="align-self:center">${t}</span>${xs.filter(x => !x.ov && !x.fl).map(knapp).join("")}${xs.some(x => x.fl) ? `<span class="sep">fra forelesningene:</span>${xs.filter(x => x.fl).map(knapp).join("")}` : ""}${xs.some(x => x.ov) ? `<span class="sep">fra øvingene:</span>${xs.filter(x => x.ov).map(knapp).join("")}` : ""}</div>`).join("")}</details>
  <div class="card" id="kv-root" style="margin-top:.8rem">
  <div class="row" style="justify-content:space-between;align-items:center"><b style="font-size:1.1rem">${esc(v.navn)}</b><span>${v.ov ? `<span class="chip warn">Øving ${esc(v.ov)}</span> ` : ""}${v.fl ? `<span class="chip ok">Forelesning ${esc(v.fl)}</span> ` : ""}<a class="chip acc" href="#/teori/${v.t}">${v.t} ${esc(T ? T.tittel : "")}</a></span></div>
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
const sok = v => ({h:`#/kode/${v.id}`, t:`Kodevisualisering: ${v.navn}`, s: v.ov ? `Fra øving ${v.ov}, steg for steg` : v.fl ? `Fra forelesning ${v.fl}, steg for steg` : "Kode steg for steg", x:("kode pseudokode visualisering steg linje øving forelesning lysark " + v.navn + " " + v.id).toLowerCase()});
EXT.search.push(...V.map(sok));
// Felles hjelpere for kode-2.js og kode-3.js (funksjonene fra øvingene)
const sirkel = (navn, W = 560, H = 330) => Object.fromEntries(navn.map((v, i) => [v, [Math.round(W / 2 + (W / 2 - 60) * Math.sin(2 * Math.PI * i / navn.length)), Math.round(H / 2 - (H / 2 - 45) * Math.cos(2 * Math.PI * i / navn.length))]]));
window.__KV = {V, blokker, delBlokker, radFor, ny: v => { V.push(v); EXT.search.push(sok(v)); },
  h: {esc, fmt, R, kopi, tall, tilf, unike, heapTre, heapify, noder, adj, eid, vektt, sssp, relax, initSS, sirkel}};
})();
