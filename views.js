'use strict';
const W_LIST = [50, 60, 70, 80, 90, 100, 120];
const ok = g => !(hide() && isDoc(g));
// v56: gydytojui skirtas vaistas / įgūdis atidarytas tiesiogiai (nuoroda, istorija), kai nustatymuose jie paslėpti – pranešimas vietoje turinio;
// „Rodyti vis tiek“ – tik šiam atidarymui (iki perkrovimo), nustatymo nekeičia.
const DOC_SHOW = new Set();
const docHidden = (kind, id, name) => `<h1>${esc(name)}</h1><div class="warn"><b>${kind === 'vaistas' ? 'Gydytojui skirtas vaistas' : 'Gydytojui skirtas įgūdis'} – paslėptas nustatymuose.</b><div class="muted" style="margin-top:4px">Įjungta „Slėpti tik gydytojui skirtus veiksmus ir vaistus“ – ${kind === 'vaistas' ? 'šio vaisto nėra sąrašuose ir paieškoje' : 'šio įgūdžio nėra sąrašuose ir paieškoje'}.</div><div class="acts"><button class="btn" data-act="go" data-r="#/nustatymai">Nustatymai</button><button class="btn" data-act="doc-show" data-k="${esc(kind + ':' + id)}">Rodyti vis tiek</button></div></div>` +
  row(kind === 'vaistas' ? '#/vaistai' : '#/igudziai', kind === 'vaistas' ? 'Visi vaistai' : 'Visi įgūdžiai');
const tabBtn = (lb, r, on) => `<button class="${on ? 'on' : ''}" data-act="go" data-r="${r}">${esc(lb)}</button>`;
const ul = a => '<ul>' + a.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>';
const drugById = id => (E.vaistai || []).find(x => x.id === id);
const skillById = id => (E.igudziai || []).find(x => String(x.id) === String(id));
const pirmIdx = r => Math.max(0, (r.lists || []).findIndex(l => /-pir$/.test(l)));
const ratings = () => LS.get('etc-ivert', {});
const progBar = (n, tot) => `<div class="prog"><i style="width:${tot ? Math.round(n / tot * 100) : 0}%"></i></div>`;
// Paciento svoris: wNow() – nurodytas (0 – nenurodytas), wCalc() – skaičiavimui (nenurodžius – 80 kg)
const wNow = () => { const w = +LS.get('etc-svoris', 0); return w > 0 ? w : 0; };
const wCalc = () => wNow() || 80;
// Svoris – greiti lustai ir „Kitas…“ (bet koks 3–250 kg, skaičių klaviatūra); noNote – be „80 kg numatytas“ pastabos (skysčiai be svorio neskaičiuojami)
let wOther = false;
const wChips = (w, noNote) => '<div class="chips wch">' + W_LIST.map(x => `<button class="${x === w ? 'on' : ''}" data-act="w" data-w="${x}" aria-pressed="${x === w}">${x}</button>`).join('') +
  (w && W_LIST.indexOf(w) < 0 ? `<button class="on" data-act="w-other" aria-pressed="true" aria-label="Svoris ${w} kg – keisti">${w}</button>` : `<button data-act="w-other" aria-expanded="${wOther}">Kitas…</button>`) + '</div>' +
  (wOther ? '<div class="wother"><input class="inp" id="w-in" inputmode="decimal" placeholder="kg" aria-label="Svoris, kg" autocomplete="off"><button class="btn pri" data-act="w-ok">Gerai</button></div>' : '') +
  (w || noNote ? '' : '<p class="muted mt0">Svoris nenurodytas – dozės skaičiuojamos 80 kg (numatytas).</p>');
const rateBadge = (R, id) => R[id] ? `<span class="tag ${R[id] >= 3 ? 'grn' : 'amb'}">${R[id]} / 4</span>` : '';
const listDone = id => {
  const L = (E.sarasai || {})[id]; if (!L) return [0, 0];
  const d = ckAll()[id] || [], hd = hide(); let n = 0, t = 0;
  (L.items || []).forEach((it, i) => { if (it.h || (hd && isDoc(it.g))) return; t++; if (d.indexOf(i) >= 0) n++; });
  return [n, t];
};
const listRow = id => {
  const L = (E.sarasai || {})[id]; if (!L) return '';
  const [n, t] = listDone(id);
  return row(listRoute(id), L.title, '', n ? `<span class="tag ${n === t ? 'grn' : 'amb'}">${n} / ${t}</span>` : '');
};
function doseShort(v, w) {
  const d = (v.dozes || [])[0] || ((v.stulpeliai || [])[0] || { dozes: [] }).dozes[0]; if (!d) return v.klase || '';
  return d.k + ': ' + (d.c ? calc(d.c, w) + ' (' + w + ' kg)' + (d.c.alt ? ' · ' + d.c.alt : '') : d.d);
}
function tocHtml(html) {
  const hs = []; let i = 0;
  const out = html.replace(/<h3>([\s\S]*?)<\/h3>/g, (m, t) => { const id = 'h' + (i++); hs.push([id, strip(t)]); return `<h3 id="${id}">${t}</h3>`; });
  if (hs.length < 3) return html;
  return '<div class="toc">' + hs.map(([id, t]) => `<button data-act="toc" data-t="${id}">${esc(t)}</button>`).join('') + '</div>' + out;
}
const videos = a => (a || []).length ? '<h2>Vaizdo įrašai</h2>' + a.map(videoHtml).join('') : '';

const brand = () => '<div class="brand"><img class="lg-d" src="img/logo-balt.png" alt="LŠS Vilniaus 1040 medicinos šaulių kuopa"><img class="lg-l" src="img/logo-juod.png" alt="LŠS Vilniaus 1040 medicinos šaulių kuopa"><button class="ghelp" data-g="open" aria-label="Kaip naudotis"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Z"/><path d="M9.5 9.3a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.3-2.5 3.8"/><path d="M12 17h.01"/></svg><span>Kaip naudotis</span></button></div>';
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
// Plytelių piktogramos ir plytelė: paantraštė rodoma tik kai yra būsena (užpildyta, skaičiai) – be pasikartojančių aprašymų
const ic = d => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICO = {
  scan: ic('<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 9h8M8 12h8M8 15h5"/>'),
  mist: ic('<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M6 16c.6-1.4 1.5-2 2.5-2s1.9.6 2.5 2M14 10h4M14 14h3"/>'),
  sitrep: ic('<path d="M9 3h6v3H9z"/><path d="M8 4.5H6a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V5.5a1 1 0 0 0-1-1h-2M9 11h6M9 15h4"/>'),
  contrep: ic('<circle cx="12" cy="12" r="7"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>'),
  salute: ic('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  gks: ic('<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5c1 1.2 2.2 1.8 3.5 1.8s2.5-.6 3.5-1.8M9 9.5h.01M15 9.5h.01"/>'),
  mascal: ic('<circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="7" r="2.5"/><path d="M3 20c0-3 2-5 4-5s4 2 4 5M13 20c0-3 2-5 4-5s4 2 4 5"/>'),
  vz: ic('<path d="M10.5 4.5a5 5 0 0 1 7 7l-6 6a5 5 0 0 1-7-7z"/><path d="M8 8l8 8"/>'),
  burn: ic('<path d="M12 3c2 3 5 5 5 9a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-8z"/>'),
  drop: ic('<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>'),
  bag: ic('<path d="M7 3h10v9a5 5 0 0 1-10 0z"/><path d="M7 7h10M12 17v4"/>'),
  syr: ic('<path d="M14 4l6 6M17 7l-9 9-3.5 1 1-3.5 9-9M4 20l1.5-1.5M10 9l2 2M8 11l2 2"/>'),
  scen: ic('<path d="M8 5v14l11-7z"/>'),
  cards: ic('<rect x="3" y="7" width="13" height="13" rx="2"/><path d="M8 4h11a2 2 0 0 1 2 2v11"/>'),
  exam: ic('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M9 2h6"/>'),
  eval: ic('<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.8h6V4M9 12l2 2 4-4"/>')
};
// Nukentėjusiojo kortelė (DD1380) ir popierinės kortelės nuskaitymas – atskiros plytelės
const cardTile = (href, cls) => { const st = stOf(() => MC); return tile(href, ICO.mist, 'Nukentėju\u00adsiojo kortelė', 'DD1380' + (st ? ' · ' + st : ''), 'Nukentėjusiojo kortelė DD1380', cls || 'wr'); };
const scanTile = cls => tile('#/skenuoti', ICO.scan, 'Nuskaityti kortelę', 'popierinė DD1380', 'Nuskaityti popierinę kortelę DD1380', cls || 'wr');
const tile = (href, ti, b, sm, lb, cls) => `<a class="tool${cls ? ' ' + cls : ''}" href="${href}" aria-label="${esc((lb || b) + (sm ? ': ' + sm : ''))}"><span class="ti">${ti}</span><b>${esc(b)}</b>${sm ? '<small>' + esc(sm) + '</small>' : ''}</a>`;
const stOf = m => { try { return m().status(); } catch (e) { return ''; } }; // tools.js gali būti neįkeltas
const installRow = () => installed() ? '' : row('#/idiegimas', 'Įdiegti programėlę', 'Veikia be interneto');
// Įrankiai (tools.js): būsena rodoma po pavadinimu
const GRUPES = [['K', 'Komanda, apžiūra ir pervežimas'], ['A', 'A – kvėpavimo takai ir neurologija'], ['B', 'B – kvėpavimas, krūtinė, dubuo'], ['C', 'C – kraujavimas ir kraujotaka'], ['S', 'D/E – galva, antrinė apžiūra, žaizdos'], ['V', 'Vaistai ir skausmas']];
const grupesPav = g => (GRUPES.find(x => x[0] === g) || ['', ''])[1];
const skillOrder = () => GRUPES.reduce((a, [g]) => a.concat((E.igudziai || []).filter(s => s.grupe === g)), []).concat((E.igudziai || []).filter(s => !GRUPES.some(([g]) => g === s.grupe)));
// Iliustracija: src, cap, salt (šaltinis; numatytasis – JTS), orig (nuoroda į šaltinį), origLb (nuorodos tekstas).
const figHtml = f => `<figure class="fig"><a href="${esc(f.src)}" target="_blank" rel="noopener"><img loading="lazy" src="${esc(f.src)}" alt="${esc(f.cap)}"></a><figcaption>${esc(f.cap)}<small>Šaltinis: ${esc(f.salt || 'Joint Trauma System (Deployed Medicine)')}${f.orig ? ` · <a href="${esc(f.orig)}" target="_blank" rel="noopener">${esc(f.origLb || 'tccc.org.ua')} ↗</a>` : ''}</small></figcaption></figure>`;

const V = {
  // v50: viena pradžia – tik piktogramos: Escape planas, vaidmenys, įrankiai
  home() {
    return brand() + disclaimer() + REM.banners() +
      '<h2>Escape planas</h2>' + V.escTiles() +
      '<h2>Mano vaidmuo</h2>' + V.roles(true) +
      '<h2>Įrankiai</h2>' + V.toolTiles();
  },

  escTiles() {
    const IC = {
      'esc-kraujas': '<path d="M12 3c3 4 6 7 6 11a6 6 0 0 1-12 0c0-4 3-7 6-11z"/>',
      'esc-kt': '<path d="M12 3v8M8 11c-3 0-5 3-5 7 0 2 1 3 3 3 3 0 4-3 4-6v-4M16 11c3 0 5 3 5 7 0 2-1 3-3 3-3 0-4-3-4-6v-4"/>',
      'esc-tss': '<path d="M12 20s-8-4.5-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.5 12 20 12 20zM7 12h3l1.5-2.5 2 5 1.5-2.5H17"/>'
    };
    return '<div class="esct">' + (E.escape || []).map(id => { const L = (E.sarasai || {})[id]; if (!L) return '';
      return `<a href="#/s/${id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[id] || '<path d="M12 3l10 18H2zM12 10v5M12 18h.01"/>'}</svg><b>${esc(L.title)}</b></a>`; }).join('') + '</div>';
  },

  // Treniruotė: atsitiktinė situacija, dozių patikra, situacijos pagal temą, pažanga, temos
  train(q) {
    const S = (E.scenarijai || []).filter(s => s && Array.isArray(s.q) && s.q.length), f = (q && q.t) || '';
    const B = LS.get(TCFG.pre + 'scen', {}) || {};
    const temos = [...new Set(S.map(s => s.tema).filter(Boolean))];
    let due = 0; try { const m = String(FC.status()).match(/Laukia kartoti: (\d+)/); due = m ? +m[1] : 0; } catch (e) {}
    let h = '<h1>Treniruotė</h1><div class="trt">' +
      (S.length ? `<button class="tra" data-act="sc-rand"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16v16H4zM8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/></svg><span><b>Atsitiktinė situacija</b><br><small>${plural(S.length, ['situacija', 'situacijos', 'situacijų'])}</small></span></button>` : '') +
      `<a class="trd" href="#/korteles"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.5 4.5a5 5 0 0 1 7 7l-6 6a5 5 0 0 1-7-7zM8 8l8 8"/></svg>${due ? '<span class="bdg" aria-label="Laukia kartoti: ' + due + '">' + due + '</span>' : ''}<span><b>Dozių patikra</b><br><small>${esc(stOf(() => FC))}</small></span></a></div>`;
    if (temos.length > 1) h += '<div class="trf" role="group" aria-label="Tema">' + `<a href="#/treniruote" class="${f ? '' : 'on'}" aria-current="${f ? 'false' : 'true'}">Visos <small>${S.length}</small></a>` +
      temos.map(t => `<a href="#/treniruote?t=${encodeURIComponent(t)}" class="${f === t ? 'on' : ''}" aria-current="${f === t}">${esc(t)} <small>${S.filter(s => s.tema === t).length}</small></a>`).join('') + '</div>';
    h += S.filter(s => !f || s.tema === f).map(s => { const b = B[s.id], n = s.q.length;
      return `<a class="scr" href="#/scenarijai/${esc(s.id)}"><b>${esc(s.pav)}</b>${b != null ? `<span class="tag ${b === n ? 'grn' : 'amb'}">${b} / ${n}</span>` : `<small>${esc(s.tema || '')}</small>`}</a>`; }).join('');
    h += '<h2>Mokymasis</h2>' + row('#/igudziai', 'Mano pažanga', 'Įgūdžių įsivertinimas 1–4') + ((E.temos || []).length ? row('#/temos', 'Temos', 'Medžiaga, įgūdžiai, sąrašai ir vaistai pagal temą') : '');
    return h;
  },

  roles(field) {
    return '<div class="grid3">' + (E.vaidmenys || []).map(r =>
      `<a class="role ${r.cls || ''}" href="#/v/${r.id}?f=${field ? pirmIdx(r) : 0}"><b>${esc(r.id)}</b><small>${esc(r.sub || '')}</small></a>`).join('') + '</div>';
  },

  // Įrankiai: plytelės – 10s triažas + Mascal (didesnės) · 9-Line + SITREP · GKS + Nudegimai · Kraujas + Kraujo transfuzija · Skiedimas.
  // MIST kortelė ir vaistų žymėjimas – paciento ekrane (apatinė navigacija „Pacientas“).
  toolTiles() {
    const P = E.puslapiai || {}, gk = stOf(() => GK).replace(/^Paskutinė: /, '');
    return '<div class="tools t3">' +
      tile('#/tst', '10s', '10s triažas', stOf(() => TS)) + tile('#/mascal', ICO.mascal, 'Mascal', stOf(() => MS)) +
      cardTile('#/mist') + scanTile() +
      tile('#/9line', '9', '9-Line', stOf(() => NL), '9-Line MEDEVAC') + tile('#/sitrep', ICO.sitrep, 'SITREP', stOf(() => SR)) +
      tile('#/gks', ICO.gks, 'GKS', gk) + tile('#/nudegimai', ICO.burn, 'Nudegimai', stOf(() => NB), 'Nudegimai ir nušalimai') +
      (P.kraujas ? tile('#/p/kraujas', ICO.drop, 'Kraujas', '', 'Kraujo suderinamumas ABO / RhD') : '') +
      tile('#/pilnas-kraujas', ICO.bag, 'Transfuzija', stOf(() => KR), 'Kraujo transfuzija') + (P.skiedimas ? tile('#/p/skiedimas', ICO.syr, 'Skiedimas', '', 'Vaistų skiedimas') : '') +
      tile('#/zymejimas', ICO.vz, 'Vaistų žymėjimas', stOf(() => VZ), '', 'wr') + '</div>';
  },

  escRows() {
    return (E.escape || []).map(id => {
      const L = (E.sarasai || {})[id];
      return L ? `<a class="row esc" href="#/s/${id}">${esc(L.title)}<span class="ar">›</span></a>` : '';
    }).join('');
  },




  topicCards() {
    const R = ratings();
    return '<div class="tgrid">' + (E.temos || []).map(t => {
      const ids = (t.igudziai || []).filter(id => { const s = skillById(id); return s && ok(s.kam); });
      const r = ids.filter(id => R[id]).length;
      return `<a class="tcard" href="#/tema/${t.id}"><span class="tz ${t.cls || ''}">${esc(t.zenklas)}</span><b>${esc(t.pav)}</b><small>${esc(t.sub)}</small>${ids.length ? '<small class="muted">Įgūdžiai: ' + r + ' / ' + ids.length + '</small>' + progBar(r, ids.length) : ''}</a>`;
    }).join('') + '</div>';
  },

  topics() { return '<h1>Temos</h1><p class="muted">Kiekviena tema sujungia mokymosi medžiagą, kontrolinius sąrašus, įgūdžius ir vaistus.</p>' + V.topicCards(); },

  topic(id) {
    const t = (E.temos || []).find(x => x.id === id);
    if (!t) return notFound();
    const P = E.puslapiai || {}, R = ratings();
    const sk = (t.igudziai || []).map(skillById).filter(s => s && ok(s.kam));
    const r = sk.filter(s => R[s.id]).length;
    let h = `<h1>${esc(t.pav)}</h1><p class="muted">${esc(t.sub)}</p>`;
    if (t.apie) h += '<div class="card">' + esc(t.apie) + '</div>';
    const pg = (t.puslapiai || []).filter(x => P[x]);
    if (pg.length) h += '<h2>Mokymosi medžiaga</h2>' + pg.map(x => row('#/p/' + x, P[x].title, P[x].sub)).join('');
    if (sk.length) h += `<h2>Įgūdžiai · įsivertinta ${r} / ${sk.length}</h2>` + progBar(r, sk.length) +
      sk.map(s => row('#/igudis/' + s.id, s.pav, '#' + s.id + ((s.video || []).length ? ' · ▶ ' + s.video.length : ''), rateBadge(R, s.id))).join('');
    const ls = (t.sarasai || []).filter(x => (E.sarasai || {})[x]);
    if (ls.length) h += '<h2>Kontroliniai sąrašai</h2>' + ls.map(listRow).join('');
    const dr = (t.vaistai || []).map(drugById).filter(v => v && ok(v.kam));
    if (dr.length) h += '<h2>Vaistai</h2>' + dr.map(v => row('#/vaistas/' + v.id, v.name, v.klase)).join('');
    if (t.id === 'vaistai') h += row('#/vaistai', 'Visi vaistai');
    return h;
  },

  lists() {
    const S = E.sarasai || {}, used = new Set();
    let h = '<h1>Kontroliniai sąrašai</h1>' + '<h2>Escape planai</h2>' + V.escRows();
    (E.escape || []).forEach(x => used.add(x));
    (E.vaidmenys || []).forEach(r => {
      h += `<h2>${esc(r.id)} – ${esc(r.sub || '')}</h2>` + (r.lists || []).map(l => { used.add(l); return listRow(l); }).join('');
    });
    const rest = Object.keys(S).filter(x => !used.has(x));
    if (rest.length) h += '<h2>Visai komandai</h2>' + rest.map(listRow).join('');
    return h + '<p class="muted">Žymėjimai priklauso dabartiniam sužeistajam; išvalyti – mygtukas „Išvalyti žymėjimus“ sąrašo apačioje.</p>';
  },

  role(id, f) {
    const r = (E.vaidmenys || []).find(x => x.id === id);
    if (!r || !(r.lists || []).length) return notFound();
    f = Math.min(Math.max(0, f | 0), r.lists.length - 1);
    const S = E.sarasai || {}, lid = r.lists[f];
    let h = `<h1>${esc(r.pav)}</h1>`;
    if (r.aprasymas) h += `<button class="phib" data-act="ckinfo" aria-expanded="false" aria-controls="ix-v-${esc(r.id)}"><i class="cki" aria-hidden="true">i</i>Apie vaidmenį</button>` + `<div class="ckx phx" id="ix-v-${esc(r.id)}" hidden>${r.aprasymas}</div>`;
    h += '<div class="tabs ph">' + r.lists.map((l, i) => tabBtn((S[l] || {}).short || (S[l] || {}).title || l, `#/v/${id}?f=${i}`, i === f)).join('') + '</div>';
    if (S[lid] && S[lid].intro) h += '<p class="muted">' + br(S[lid].intro) + '</p>';
    h += renderList(lid);
    if (f < r.lists.length - 1) h += `<button class="row" data-act="go" data-r="#/v/${id}?f=${f + 1}" style="margin-top:12px">Toliau: ${esc((S[r.lists[f + 1]] || {}).title || '')}<span class="ar">›</span></button>`;
    if (r.vadovas) h += '<h2>Komandos vado įrankiai</h2>' + V.escRows() + row('#/s/stop', 'STOP · 10 už 10') + row('#/s/komanda', 'Komandos darbas') + row('#/s/kokybe', 'Gydymo tikslai ir kokybė') + row('#/s/antrine', 'Antrinė apžiūra nuo galvos iki kojų');
    const tm = (E.temos || []).find(t => t.id === id.toLowerCase());
    if (tm) h += '<h2>Mokytis</h2>' + row('#/tema/' + tm.id, tm.pav, 'Įgūdžiai, medžiaga ir vaistai');
    return h;
  },

  list(id) {
    const L = (E.sarasai || {})[id];
    if (!L) return notFound();
    let h = `<h1>${esc(L.title)}</h1>`;
    if (L.intro) h += '<p class="muted">' + br(L.intro) + '</p>';
    h += renderList(id);
    if (L.pastaba) h += '<p class="muted">' + esc(L.pastaba) + '</p>';
    if ((L.vaizdai || []).length) h += '<div class="figs">' + L.vaizdai.map(figHtml).join('') + '</div>';
    if (L.saltinis) h += '<p class="muted" style="margin-top:12px">Šaltinis: ' + esc(L.saltinis) + '</p>';
    if ((E.escape || []).indexOf(id) >= 0) h += '<h2>Kiti Escape planai</h2>' + (E.escape || []).filter(x => x !== id).map(x => `<a class="row esc" href="#/s/${x}">${esc(E.sarasai[x].title)}<span class="ar">›</span></a>`).join('');
    return h;
  },

  drugs() {
    const D = (E.vaistai || []).filter(v => ok(v.kam)), w = wCalc();
    const G = E.vaistuGrupes || [{ id: undefined, pav: 'Vaistai' }];
    let h = '<h1>Vaistai</h1><p class="muted">Viena dozavimo schema – pagal TCCC 2026 gaires, JTS CPG, gamintojo PCS ir ERC.</p>';
    G.forEach(g => {
      const a = D.filter(v => v.grupe === g.id);
      if (!a.length) return;
      h += '<h2>' + esc(g.pav) + '</h2>' + a.map(v => row('#/vaistas/' + v.id, v.name, doseShort(v, w),
        (v.tccc26 ? '<span class="tag grn">TCCC</span>' : '') + (v.kam && isDoc(v.kam) ? '<span class="tag red">Gydytojui</span>' : ''))).join('');
    });
    return h + '<p class="muted">Žyma „TCCC“ – vaistas yra TCCC 2026 gairėse. Vaistai skiriami tik pagal kompetenciją ir mediko nurodymu.</p>';
  },

  drug(id) {
    const v = drugById(id);
    if (!v) return notFound();
    if (!ok(v.kam) && !DOC_SHOW.has('vaistas:' + v.id)) return docHidden('vaistas', v.id, v.name);
    const w = wCalc();
    const allD = (v.dozes || []).concat(...(v.stulpeliai || []).map(c => c.dozes));
    const doseHtml = d => `<div class="dose"><div class="lb">${esc(d.k)}${d.c ? ' · ' + esc(d.d) : ''}</div><div class="big">${esc(d.c ? calc(d.c, w) : d.d)}</div>${d.p ? '<div class="lb">' + br(d.p) + '</div>' : ''}</div>`;
    let h = `<h1>${esc(v.name)}</h1><p class="muted">${esc(v.klase || '')}</p>`;
    h += (v.tccc26 ? '<span class="tag grn">TCCC 2026</span>' : '') + (v.tipas === 'pagr' ? '<span class="tag">Kuopos kortelėje</span>' : '') + tag(v.kam);
    h += v.patvirtinta ? `<span class="tag grn">Patvirtino: ${esc(v.patvirtinta)}</span>` : '<span class="tag amb">Laukia mediko patvirtinimo</span>';
    if (v.ind) h += `<p class="ind">${esc(v.ind)}</p>`;
    if (allD.some(d => d.c)) h += '<h2>Paciento svoris, kg</h2>' + wChips(wNow());
    if ((v.dozes || []).length) h += '<h2>Dozė</h2>' + v.dozes.map(doseHtml).join('');
    if ((v.stulpeliai || []).length) h += '<div class="cols">' + v.stulpeliai.map(c => `<div class="col"><div class="colh"><b>${esc(c.pav)}</b>${c.sub ? '<small>' + esc(c.sub) + '</small>' : ''}</div>${c.dozes.map(doseHtml).join('')}</div>`).join('') + '</div>';
    const iw = v.ispejimai || [];
    if (iw.length) h += '<div class="warn wl"><b>Įspėjimai</b>' + (iw.length > 1 ? ul(iw) : '<div>' + esc(iw[0]) + '</div>') + '</div>';
    let more = '';
    if (v.kontra) more += `<div class="kv"><b>Kontraindikacijos</b><span>${esc(v.kontra)}</span></div>`;
    if (v.pradzia) more += `<div class="kv"><b>Veikimo pradžia</b><span>${br(v.pradzia)}</span></div>`;
    if (v.trukme) more += `<div class="kv"><b>Veikimo trukmė</b><span>${br(v.trukme)}</span></div>`;
    if (v.salutinis) more += `<div class="kv"><b>Šalutinis poveikis</b><span>${esc(v.salutinis)}</span></div>`;
    if (v.pakuote) more += `<div class="kv"><b>Pakuotė</b><span>${br(v.pakuote)}</span></div>`;
    if ((v.pastabos || []).length) more += '<h3>Pastabos</h3>' + ul(v.pastabos);
    if (v.saltinis) more += '<p class="muted" style="margin-top:10px">Šaltiniai: ' + esc(v.saltinis) + '</p>';
    if ((v.nuorodos || []).length) more += v.nuorodos.map(([t, u]) => `<a class="row" href="${esc(u)}" target="_blank" rel="noopener"><div>${esc(t)}</div><span class="ar">↗</span></a>`).join('');
    if (more) h += `<details class="alt"><summary>Kontraindikacijos ir daugiau</summary>${more}</details>`;
    h += V.drugLt(v);
    const alt = (v.alt || []).filter(a => !a.id || (drugById(a.id) && ok(drugById(a.id).kam)));
    if (alt.length) h += '<h2>Alternatyva</h2>' + alt.map(a => a.id ? row('#/vaistas/' + a.id, drugById(a.id).name, a.t) : `<p class="muted altx">${esc(a.t)}</p>`).join('') +
      (alt.some(a => a.id) ? '<p class="muted altn">Kitas vaistas tam pačiam tikslui – sprendžia skiriantysis; dozė – to vaisto puslapyje.</p>' : '');
    const sus = (v.susije || []).filter(s => !alt.some(a => a.id === s));
    if (sus.length) h += '<h2>Susiję vaistai</h2>' + sus.map(s => { const o = drugById(s); return o && ok(o.kam) ? row('#/vaistas/' + o.id, o.name, o.klase) : ''; }).join('');
    return h;
  },

  // Lietuvoje registruoti preparatai (VVKT VAPRIS) – papildoma vaisto aprašo skiltis
  drugLt(v) {
    const L = v.lt; if (!L || !((L.p || []).length || L.ne || L.pa)) return '';
    const ST = { T: ['Tiekiamas', 'grn'], L: ['Lygiagretus importas', 'grn'], U: ['Be registracijos numerio', 'amb'], N: ['Netiekiamas', 'red'] };
    let h = (L.p || []).map(p => { const s = ST[p.s] || ['', '']; return `<div class="ltp"><div class="ltn"><b>${esc(p.n)}</b>${s[0] ? `<span class="tag ${s[1]}">${s[0]}</span>` : ''}</div><div class="ltd">${esc(p.d)}${p.r ? ' · ' + esc(p.r) : ''}</div></div>`; }).join('');
    if (L.ne) h += `<div class="ltp"><div class="ltn"><span class="tag red">Netiekiami</span></div><div class="ltd">${esc(L.ne)}</div></div>`;
    if (L.pa) h += `<p class="ltpa">${esc(L.pa)}</p>`;
    h += '<p class="muted ltsrc">VVKT vaistinių preparatų registras, tikrinta 2026-10-14. Tiekimas keičiasi – naudokite tai, kas yra jūsų komplekte, ir tikrinkite koncentraciją ant ampulės.</p>';
    return `<details class="alt lt"><summary>Lietuvoje: preparatai ir pakuotės</summary>${h}</details>`;
  },

  skills(q) {
    const all = (E.igudziai || []).filter(s => ok(s.kam)), R = ratings();
    const F = [['', 'Visi'], ['K', 'Komanda'], ['A', 'A'], ['B', 'B'], ['C', 'C'], ['S', 'D/E'], ['V', 'Vaistai'], ['N', 'Neįsivertinti'], ['P', '▶ Video']];
    const f = q.f || '';
    const S = all.filter(s => !f || (f === 'N' ? !R[s.id] : f === 'P' ? (s.video || []).length : s.grupe === f));
    const rated = all.filter(s => R[s.id]).length;
    let h = `<h1>Įgūdžiai</h1><p class="muted">${all.length} įgūdžiai · įsivertinta ${rated}</p>` + progBar(rated, all.length);
    h += row('#/scenarijai', 'Treniruočių scenarijai', SC.status());
    h += '<div class="tabs">' + F.map(([k, l]) => tabBtn(l, '#/igudziai' + (k ? '?f=' + k : ''), k === f)).join('') + '</div>';
    GRUPES.forEach(([g, gp]) => {
      const a = S.filter(s => s.grupe === g);
      if (!a.length) return;
      h += '<h2>' + esc(gp) + '</h2>' + a.map(s => row('#/igudis/' + s.id, s.pav, '#' + s.id + ' · ' + (s.kam || '') + ((s.vaizdai || []).length ? ' · ▣ ' + s.vaizdai.length : '') + ((s.video || []).length ? ' · ▶ ' + s.video.length : ''), rateBadge(R, s.id))).join('');
    });
    return h + (S.length ? '' : '<p class="muted">Nėra įgūdžių pagal šį filtrą.</p>');
  },

  skill(id) {
    const s = skillById(id);
    if (!s) return notFound();
    if (!ok(s.kam) && !DOC_SHOW.has('igudis:' + s.id)) return docHidden('igudis', s.id, s.pav);
    const r = ratings()[s.id] || 0;
    const all = skillOrder().filter(x => ok(x.kam)), i = all.indexOf(s);
    let h = `<h1>${esc(s.pav)}</h1><span class="tag">#${s.id}</span><span class="tag">${esc(grupesPav(s.grupe))}</span>` + tag(s.kam) + (s.id > 34 ? '<span class="tag">Papildomas</span>' : '');
    if (s.aprasas) h += `<p class="lead">${esc(s.aprasas)}</p>`;
    const skRefs = t => esc(t).replace(/#(\d{1,2})(?![\d])/g, (m, n) => { const k = skillById(+n); return k && ok(k.kam) ? `<a href="#/igudis/${n}">#${n}</a>` : m; });
    const ulr = a => '<ul>' + a.map(x => '<li>' + skRefs(x) + '</li>').join('') + '</ul>';
    if ((s.zingsniai || []).length) h += '<h2>Žingsniai</h2><ol class="steps">' + s.zingsniai.map(x => '<li>' + skRefs(x) + '</li>').join('') + '</ol>';
    if ((s.esme || []).length) h += '<div class="card esme"><b>Svarbu</b>' + ulr(s.esme) + '</div>';
    if ((s.klaidos || []).length) h += '<div class="warn wl"><b>Dažnos klaidos ir pavojai</b>' + ulr(s.klaidos) + '</div>';
    if ((s.vaizdai || []).length) h += '<div class="figs">' + s.vaizdai.map(figHtml).join('') + '</div>';
    h += videos(s.video);
    // Teorija, praktika ir išsamus aprašymas – suskleisti (v52: anksčiau rodyti tik mokymosi režime)
    const learnH = (s.teorija || s.praktika ? '<h3>Ką išmokti</h3>' + (s.teorija ? `<div class="kv"><b>Teorija</b><span>${br(s.teorija)}</span></div>` : '') + (s.praktika ? `<div class="kv"><b>Praktika</b><span>${br(s.praktika)}</span></div>` : '') : '') + (s.aprasymas ? '<div>' + s.aprasymas + '</div>' : '');
    if (learnH) h += expl(learnH, 'Išsamiau: teorija ir praktika');
    const link = (lb, src, url) => url ? `<a class="row" href="${esc(url)}" target="_blank" rel="noopener"><div>${esc(lb)}<small>${esc(src || url)}</small></div><span class="ar">↗</span></a>` : (src ? `<p class="muted">${esc(lb)}: ${esc(src)}</p>` : '');
    const drugs = (s.vaistai || []).map(drugById).filter(v => v && ok(v.kam)); // v56: įgūdžio vaistai (pvz., lidokainas – #14, #38, #47)
    if (drugs.length) h += '<h2>Vaistai</h2>' + drugs.map(v => row('#/vaistas/' + v.id, v.name, doseShort(v, wCalc()))).join('');
    if ((s.esmeSrc || []).length) h += '<p class="muted">Šaltiniai: ' + esc(s.esmeSrc.join('; ')) + '</p>';
    const srcH = link('Teorijos šaltinis', s.saltT, s.nuorT) + link('Praktikos šaltinis', s.saltP, s.nuorP);
    if (srcH) h += expl(srcH, 'Teorijos ir praktikos šaltiniai');
    h += '<h2>Mano įsivertinimas</h2><div class="chips">' + [1, 2, 3, 4].map(x => `<button class="${x === r ? 'on' : ''}" data-act="rate" data-id="${s.id}" data-v="${x}">${x}</button>`).join('') + '</div>';
    h += '<p class="muted">1 – nežinau · 2 – žinau teoriją · 3 – atlieku su pagalba · 4 – atlieku savarankiškai</p>';
    const prev = all[i - 1], next = all[i + 1];
    h += '<div class="pn">' + (prev ? `<a class="btn" href="#/igudis/${prev.id}">‹ #${prev.id}</a>` : '<span></span>') + '<a class="btn" href="#/igudziai">Visi įgūdžiai</a>' + (next ? `<a class="btn" href="#/igudis/${next.id}">#${next.id} ›</a>` : '<span></span>') + '</div>';
    return h;
  },

  page(id) {
    const p = (E.puslapiai || {})[id];
    if (!p) return notFound();
    return `<h1>${esc(p.title)}</h1>` + (p.sub ? '<p class="muted">' + esc(p.sub) + '</p>' : '') + (id === 'kraujas' && typeof WB_NOTE !== 'undefined' ? WB_NOTE : '') + tocHtml(p.html || '') + videos(p.video) +
      (p.saltinis ? '<p class="muted" style="margin-top:12px">Šaltinis: ' + esc(p.saltinis) + '</p>' : '');
  },

  search(q) {
    return `<h1>Paieška</h1><input type="search" id="qs" placeholder="Vaistas, įgūdis, veiksmas" autocomplete="off" value="${esc(q)}"><div id="res">${results(q)}</div>`;
  },

  install() {
    let h = '<h1>Kaip įsidiegti programėlę</h1><p class="muted">Programėlė įsidiegia iš naršyklės – parduotuvės nereikia. Įdiegta ji atsidaro visame ekrane ir veikia be interneto.</p>';
    if (installed()) h += '<div class="card">Ši programėlė jau įdiegta šiame įrenginyje.</div>';
    else if (installEv) h += '<button class="btn" data-act="install" style="width:100%;margin:6px 0 10px">Įdiegti dabar</button>';
    h += '<h2>Android (Chrome)</h2><ol class="steps">' +
      '<li>Atidarykite <b>role.1040medkuopa.lt</b> naršyklėje <b>Chrome</b>.</li>' +
      '<li>Jei apačioje pasirodo pasiūlymas „Įdiegti programą“ – paspauskite jį. Jei ne – viršuje dešinėje paspauskite meniu <b>⋮</b>.</li>' +
      '<li>Pasirinkite <b>„Įdiegti programą“</b> arba <b>„Pridėti prie pradžios ekrano“</b> ir patvirtinkite <b>„Įdiegti“</b>.</li>' +
      '<li>Ženkliukas <b>„Role 1 gidas“</b> atsiras pradžios ekrane ir programų sąraše.</li></ol>' +
      '<p class="muted">Samsung naršyklėje: meniu ☰ → „Pridėti puslapį prie“ → „Pradžios ekranas“.</p>' +
      '<h2>iPhone / iPad</h2>' +
      '<p class="muted">iPhone neturi mygtuko „Įdiegti“ – programėlė pridedama per „Bendrinti“. Tinka Safari arba Chrome (iOS 16.4 ar naujesnė). Jei nuorodą atidarėte Messenger, Facebook ar kitoje programėlėje, pirmiausia atidarykite ją naršyklėje: <b>⋯</b> arba kompaso ženkliukas → <b>„Atidaryti Safari“</b> (angl. „Open in Safari“).</p>' +
      '<p><b>Safari</b></p><ol class="steps">' +
      '<li>Adreso juostoje įveskite <b>role.1040medkuopa.lt</b> ir palaukite, kol puslapis visiškai įsikels.</li>' +
      '<li>Paspauskite <b>„Bendrinti“</b> – kvadratą su rodykle aukštyn. iOS 26: pirmiausia paspauskite <b>⋯</b> apačioje, tada <b>„Bendrinti“</b>. Senesnėse iOS mygtukas yra apačioje per vidurį.</li>' +
      '<li>Sąraše slinkite žemyn ir pasirinkite <b>„Įtraukti į pradžios ekraną“</b> (angl. „Add to Home Screen“). Nematote – paspauskite <b>„Rodyti daugiau“</b> (angl. „View More“) arba sąrašo apačioje <b>„Redaguoti veiksmus…“</b> ir jį pridėkite.</li>' +
      '<li>Pavadinimą palikite <b>„Role 1 gidas“</b>. Jei matote jungiklį <b>„Atidaryti kaip žiniatinklio programą“</b> (angl. „Open as Web App“) – jis turi būti įjungtas.</li>' +
      '<li>Paspauskite <b>„Įtraukti“</b> (angl. „Add“) viršuje dešinėje – ženkliukas atsiras pradžios ekrane.</li></ol>' +
      '<p><b>Chrome</b></p><ol class="steps">' +
      '<li>Atidarykite <b>role.1040medkuopa.lt</b>.</li>' +
      '<li>Adreso juostoje paspauskite <b>„Bendrinti“</b> (kvadratas su rodykle aukštyn) arba meniu <b>⋯</b> → <b>„Bendrinti…“</b>.</li>' +
      '<li>Pasirinkite <b>„Įtraukti į pradžios ekraną“</b> (jei reikia – slinkite žemyn arba „Daugiau“), tada <b>„Įtraukti“</b>.</li></ol>' +
      '<p class="muted">Toliau programėlę atidarykite iš pradžios ekrano ženkliuko, ne iš naršyklės – tada ji veikia visame ekrane ir be interneto. Įdiegtą programėlę ištrinti galima kaip įprastą: palaikykite ženkliuką → „Pašalinti“.</p>' +
      '<p class="muted"><b>Senasis adresas etc.1040medkuopa.lt</b> kol kas irgi veikia. Jei programėlę jau įdiegėte iš jo – naudokite ją toliau: duomenys (žymėjimai, kortelės, įsivertinimai) saugomi atskirai kiekvienam adresui ir į naują adresą nepersikelia.</p>' +
      '<h2>Po įdiegimo</h2><ul><li>Pirmą kartą atidarykite su internetu – turinys išsisaugos telefone.</li><li>Programėlė atsinaujina pati, kai atidaroma su internetu. Jei reikia – Nustatymai → „Atnaujinti turinį“.</li><li>Vaizdo įrašams reikia interneto. Iliustracijos išsisaugo kartu su programėle; Nustatymuose jas galima išsaugoti dar kartą („Išsaugoti iliustracijas naudojimui be interneto“).</li></ul>' +
      '<h2>Pasidalinkite</h2><p class="muted">Nuskenuokite telefono kamera:</p><img class="qr" src="img/qr.svg" alt="QR kodas: role.1040medkuopa.lt"><p style="text-align:center"><b>role.1040medkuopa.lt</b></p>';
    return h;
  },

  settings() {
    const b = (act, t, s) => `<button class="row" data-act="${act}"><div>${t}<small>${s}</small></div></button>`;
    const inst = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
    let h = '<h1>Nustatymai</h1>' + '<a class="row" href="#" data-g="open"><div>Kaip naudotis<small>Trumpa instrukcija su pagrindiniais mygtukais</small></div><span class="ar">›</span></a>' + GL.settingRow();
    h += `<div class="ck${hide() ? ' on' : ''}" data-act="hide"><span class="bx">✓</span><div style="flex:1">Slėpti tik gydytojui skirtus veiksmus ir vaistus<div class="muted">Lieka tai, ką atlieka komandos nariai.</div></div></div>`;
    h += '<h2>Pacientas</h2>' + (typeof MC !== 'undefined' && MC.profileView ? MC.profileView() : '') + row('#/pacientas', 'Paciento failas', 'Sąrašas, eiga, QR') + b('new-pt', '+ Kitas sužeistasis', 'Ankstesni lieka sąraše') + REM.settings() + OP.settings();
    h += '<h2>Mokymasis</h2>' + row('#/korteles', 'Dozių kortelės', FC.status()) + row('#/scenarijai', 'Treniruočių scenarijai', SC.status()) + b('reset-ivert', 'Ištrinti įsivertinimus', 'Visi 1–4 balai bus pašalinti');
    h += '<h2>Atsiliepimai</h2>' + b('fb', 'Pranešti apie klaidą ar pasiūlyti', 'Komentaras ir ekrano vaizdas');
    const nOut = FB.pending();
    if (nOut) h += b('fb-flush', 'Neišsiųsti pranešimai: ' + nOut, FB.configured() ? 'Siųsti dabar (reikia interneto)' : 'Bus išsiųsti, kai bus įjungtas priėmimas');
    h += '<h2>Programėlė</h2>';
    if (inst) h += '<p class="muted">Programėlė įdiegta ir veikia be interneto (vaizdo įrašams reikia interneto).</p>';
    else if (installEv) h += b('install', 'Įdiegti į telefoną', '');
    else h += row('#/idiegimas', 'Kaip įsidiegti telefone', 'Android, iPhone, QR');
    const nImg = allImgs().length, have = LS.get('etc-img', 0);
    if (nImg) h += b('img-dl', have >= nImg ? 'Iliustracijos išsaugotos telefone ✓' : 'Išsaugoti iliustracijas naudojimui be interneto', have >= nImg ? plural(nImg, ['vaizdas', 'vaizdai', 'vaizdų']) + ' · paspauskite, jei norite atnaujinti' : plural(nImg, ['vaizdas', 'vaizdai', 'vaizdų']) + ', apie 2 MB · ETC vadovo ir JTS iliustracijos');
    h += b('upd', 'Tikrinti naujinimus', 'Atsisiunčiama naujausia versija · reikia interneto ryšio');
    const verM = String(E.versija || '').match(/^(\S+)\s+(v\d+)\s*\((.*)\)$/);
    h += '<h2>Apie</h2><p class="muted">' + (verM ? 'Versija ' + esc(verM[2]) + ' · ' + esc(verM[1]) : 'Versija ' + esc(E.versija || '—')) + '. Parengė 1040 medkuopa pagal European Trauma Course; dozės – TCCC 2026 ir gamintojo PCS. Atminties priemonė, ne oficialus ETC vadovas.</p><p class="muted">Iliustracijos: ETC vadovas 5.0 (2026), lietuviškas vertimas (2026-10-20); Joint Trauma System (Deployed Medicine). Prie kiekvienos iliustracijos – šaltinis ir puslapis.</p>' +
      (verM ? '<details class="alt"><summary>Kas naujo</summary><p class="muted">' + esc(verM[3]) + '</p></details>' : '');
    h += '<a class="row" href="https://publications.europeantraumacourse.com/view/242042611/" target="_blank" rel="noopener"><div>Oficialus ETC vadovas 5.0 (2026)<small>publications.europeantraumacourse.com</small></div><span class="ar">↗</span></a>';
    h += '<a class="row" href="https://deployedmedicine.allogy.net/learner/collections/11" target="_blank" rel="noopener"><div>TCCC gairės<small>Deployed Medicine</small></div><span class="ar">↗</span></a>';
    const app = (u, p, t, s) => `<a class="row apr" href="${u}" target="_blank" rel="noopener"><svg class="api" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${p}"/></svg><div>${t}<small>${s}</small></div><span class="ar">↗</span></a>`;
    h += '<h2>Kitos programėlės</h2>' +
      app('https://sim.1040medkuopa.lt', 'M3 5h18v12H3zM8 21h8M12 17v4M5 11h3l2-3 2 6 2-3h5', 'SIM', 'Paciento monitoriaus simuliatorius treniruotėms') +
      app('https://march.1040medkuopa.lt', 'M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z', 'March gidas', 'TCCC: CUF, TFC, TACEVAC') +
      app('https://pcc.1040medkuopa.lt', 'M12 7v5l3 2M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18z', 'PCC gidas', 'Ilgalaikė sužeistojo priežiūra lauke') +
      app('https://apps.1040medkuopa.lt', 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', 'Visos programėlės', 'apps.1040medkuopa.lt – aprašymai ir įdiegimas');
    return h;
  }
};
