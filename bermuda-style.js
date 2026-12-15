/* Étape « Style » du bermuda : coupe, plis, longueur, bas des jambes et poches, avec le croquis.
   Fournit window.SAH_STYLE_UI (lu par etapes.js). Les champs restent des <select id="v_…"> :
   etapes.js les mémorise et partage.js les met dans le lien de partage. Les textes viennent de window.BERM_UI. */
(function () {
  'use strict';
  var T = window.BERM_UI || {};
  var $ = function (id) { return document.getElementById(id); };
  var EN = /^en/i.test(document.documentElement.lang || '');
  function lbl(id) { var e = $('v_' + id), l = e && e.closest('.fld') && e.closest('.fld').querySelector('label'); return l ? l.textContent.replace(/\s+/g, ' ').trim() : id; }
  function opt(id) { var e = $('v_' + id); return e && e.selectedIndex >= 0 ? e.options[e.selectedIndex].text : ''; }
  function leg(fs) { var l = fs && fs.querySelector('legend'); return l ? l.textContent.trim() : ''; }
  function pocket(pre, bare) {
    var t = $('v_cq_' + pre + 't'); if (!t) return '';
    var s = t.options[t.selectedIndex].text;
    if (t.value === '0') return EN ? 'No' : 'Non';
    if (t.value === 's') s = N.sn.s.charAt(0).toUpperCase() + N.sn.s.slice(1);
    if (t.value === 'c' || t.value === 'd') { var pl = $('v_cq_' + pre + 'p'); s += ', ' + (pl && pl.value === 'e' ? N.fe : N.fi).toLowerCase(); }
    var r = $('v_cq_' + pre + 'r'), f = $('v_cq_cf');   /* une seule forme de rabat pour toutes les poches */
    return s + (r && r.value === '1' ? ', ' + T.flap + (bare ? '' : ' (' + f.options[f.selectedIndex].text.toLowerCase() + ')') : ', ' + T.noflap);
  }
  /* vue face / dos du croquis (carte séparée, comme les autres patrons) */
  function setView(v) {
    var F = $('cq_f'), D = $('cq_d'), bf = $('st-vf'), bd = $('st-vd'); if (!F || !D) return;
    F.style.display = v === 'face' ? '' : 'none'; D.style.display = v === 'dos' ? '' : 'none';
    if (bf) bf.setAttribute('aria-pressed', String(v === 'face')); if (bd) bd.setAttribute('aria-pressed', String(v === 'dos'));
  }
  setView('face');
  if ($('st-vf')) { $('st-vf').onclick = function () { setView('face'); }; $('st-vd').onclick = function () { setView('dos'); }; }
  document.addEventListener('change', function (e) {
    if (!e.isTrusted) return; var id = e.target && e.target.id || '';
    if (/^v_cq_a/.test(id)) setView('dos'); else if (/^v_(cq_c|P_|bas)/.test(id)) setView('face');
  });

  /* ---------- écran Style en pastilles (note 28) : mêmes règles que les sahariennes et les robes ----------
     Les menus déroulants d'origine restent la source (masqués) : une pastille change la valeur et envoie input/change,
     donc le croquis, le patron, le partage et les alias suivent sans autre changement. */
  var N = EN ? {
    cut: 'Cut', pl: 'Front pleats', len: 'Length', hem: 'Hem finish', flaps: 'Flap shape', pk: 'Pockets', cargo: 'Cargo pockets (on the thighs)', dim: 'Default size: %s × %s cm', chg: 'Want to change the pocket size? <a href="poches-plaquees.html">Design a pocket pattern to your own dimensions</a>', back: 'Back pockets',
    pocket: 'Pocket', flap: 'Flap', gusset: 'Gusset', yes: 'Yes', no: 'No', ps0: 'None', pls: 'Side', pd: 'Double', pc: 'Centre', fi: 'Inward', fe: 'Outward', sn: { s: 'no gusset', l: 'side', d: 'double', c: 'centre' },
    c0: 'Relaxed', c1: 'Fitted', p0: 'No pleats', p1: '2 folded pleats', l0: 'At the knee', l5: '5 cm above', l10: '10 cm above', revers: 'Cuff', ourlet: 'Hem', fcc: 'Bevelled corners', fa: 'Rounded', fd: 'Straight',
    cg: 'cargo', bk: 'back', locC: 'Cargo pocket', locA: 'Back pocket', wf: 'flap', nf: 'no flap', none: 'none'
  } : {
    cut: 'Coupe', pl: 'Plis devant', len: 'Longueur', hem: 'Finition du bas', flaps: 'Forme des rabats', pk: 'Poches', cargo: 'Poches cargo (sur les cuisses)', dim: 'Dimensions par défaut : %s × %s cm', chg: 'Vous souhaitez modifier la dimension des poches : <a href="poches-plaquees.html">composer un patron de poche à vos dimensions</a>', back: 'Poches arrière',
    pocket: 'Poche', flap: 'Rabat', gusset: 'Soufflet', yes: 'Oui', no: 'Non', ps0: 'Aucun', pls: 'Latéral', pd: 'Double', pc: 'Central', fi: 'Interne', fe: 'Externe', sn: { s: 'sans soufflet', l: 'latéral', d: 'double', c: 'central' },
    c0: 'Confort', c1: 'Ajusté', p0: 'Sans pli', p1: '2 plis couchés', l0: 'Au genou', l5: '5 cm au-dessus', l10: '10 cm au-dessus', revers: 'Revers', ourlet: 'Ourlet', fcc: 'Angles coupés', fa: 'Arrondi', fd: 'Droit',
    cg: 'cargo', bk: 'arrière', locC: 'Poche cargo', locA: 'Poche arrière', wf: 'rabat', nf: 'sans rabat', none: 'aucun'
  };
  var NR = [], NS = [], nuiOn = false, busy = false, ROOT = null;
  var fe = function (id) { return $(id) || (ROOT && ROOT.querySelector('#' + id)); };   /* l'étape est construite avant d'être dans la page */
  var lc = function (x) { return String(x).charAt(0).toLowerCase() + String(x).slice(1); };
  var gv = function (id) { var e = fe('v_' + id); return e ? e.value : ''; };
  function setS(id, v) { var e = fe('v_' + id); if (e && e.value !== v) { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); } }
  function pill(txt, k, cls) { var b = document.createElement('button'); b.type = 'button'; b.className = 'p' + (cls ? ' ' + cls : ''); b.dataset.k = k; b.textContent = txt; b.setAttribute('aria-pressed', 'false'); return b; }
  function nq(parent, label, opts, cls, pick, cur, showIf, sub, solo) {
    var r = document.createElement('div'); r.className = 'q' + (solo ? ' solo' : '');
    r.innerHTML = '<div class="ql">' + (solo ? '' : label) + '</div>';
    var o = document.createElement('div'); o.className = 'opts ' + cls; o.setAttribute('role', 'group'); o.setAttribute('aria-label', label);
    opts.forEach(function (op) {
      var b = pill(op[1], op[0]); b.onclick = function () { pick(op[0]); nuiRefresh(); if (solo) nuiAdvance(r); }; o.appendChild(b);
      if (sub && [].concat(sub.after).indexOf(op[0]) >= 0) {
        var sp = document.createElement('div'); sp.className = 'sub2';
        sub.opts.forEach(function (so) { var sb = pill(so[1], so[0]); sb.onclick = function () { sub.pick(so[0]); nuiRefresh(); }; sp.appendChild(sb); });
        o.appendChild(sp);
        NR.push(function () { sp.style.display = sub.show(op[0]) ? '' : 'none'; [].forEach.call(sp.querySelectorAll('button'), function (x) { var on = x.dataset.k === sub.cur(); x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); }); });
      }
    });
    r.appendChild(o); parent.appendChild(r);
    NR.push(function () {
      r.style.display = (!showIf || showIf()) ? '' : 'none'; var c = cur();
      [].forEach.call(o.querySelectorAll(':scope>button'), function (x) { var on = x.dataset.k === c; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
    });
    return r;
  }
  function nsec(title, sumFn) {
    var d = document.createElement('details'); d.className = 'wz-blk wz-adv wz-acc cq-sec';
    d.innerHTML = '<summary></summary>'; var body = document.createElement('div'); body.className = 'cq-body'; d.appendChild(body);
    var rec = { d: d, body: body, title: title, sum: sumFn };
    NS.push(rec);
    d.addEventListener('toggle', function () { if (d.open) NS.forEach(function (x) { if (x !== rec && x.d.open) x.d.open = false; }); nuiSum(rec); });
    return rec;
  }
  function nuiAdvance(qEl) {
    var i = -1; NS.forEach(function (x, k) { if (x.body.contains(qEl)) i = k; }); if (i < 0) return;
    var nx = NS[i + 1]; NS[i].d.open = false; if (nx) { nx.d.open = true; try { nx.d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { } }
  }
  function nuiSum(x) { x.d.querySelector('summary').textContent = x.d.open ? x.title : x.sum(); }
  function buildNui(sec) {
    ROOT = sec;
    var ON = [['o', N.yes], ['n', N.no]], SOUF = [['s', N.ps0], ['l', N.pls], ['c', N.pc], ['d', N.pd]], PLI = [['i', N.fi], ['e', N.fe]];
    var ui = document.createElement('div'); ui.id = 'nui'; var h2 = sec.querySelector('h2'); if (h2) h2.after(ui); else sec.insertBefore(ui, sec.firstChild);
    var one = function (title, id, opts, cls, pick, extra) {
      var rec = nsec(title, function () { var c = gv(id); if (id === 'cq_cf') c = gv('cq_cf'); return title + ' : ' + lc((opts.filter(function (x) { return x[0] === c; })[0] || ['', ''])[1]); });
      ui.appendChild(rec.d); nq(rec.body, title, opts, cls, pick, function () { return gv(id); }, null, null, true); if (extra) rec.body.appendChild(extra); return rec;
    };
    one(N.cut, 'P_Coupe', [['0', N.c0], ['1', N.c1]], 'h', function (k) { setS('P_Coupe', k); setView('face'); });
    one(N.pl, 'P_Plis', [['0', N.p0], ['1', N.p1]], 'h', function (k) { setS('P_Plis', k); setView('face'); });
    one(N.len, 'P_AuDessusGenou', [['0', N.l0], ['5', N.l5], ['10', N.l10]], 'v', function (k) { setS('P_AuDessusGenou', k); setView('face'); });
    var hm = fe('bm-hem');
    one(N.hem, 'bas', [['revers', N.revers], ['ourlet', N.ourlet]], 'h', function (k) { setS('bas', k); setView('face'); }, hm);
    /* une seule forme de rabat pour toutes les poches : on écrit dans les deux menus */
    one(N.flaps, 'cq_cf', [['c', N.fcc], ['r', N.fa], ['d', N.fd]], 'v', function (k) { setS('cq_cf', k); setS('cq_af', k); });
    var nm = function (p) { var t = gv('cq_' + p + 't'); return t === '0' ? N.no.toLowerCase() : lc(N.sn[t]) + (t === 'c' || t === 'd' ? ', ' + lc(gv('cq_' + p + 'p') === 'e' ? N.fe : N.fi) : '') + ', ' + (gv('cq_' + p + 'r') === '1' ? N.wf : N.nf); };
    var pk = nsec(N.pk, function () { return N.pk + ' : ' + N.cg + ' ' + nm('c') + ' ; ' + N.bk + ' ' + nm('a'); });
    ui.appendChild(pk.d); var b = pk.body;
    var last = { c: gv('cq_ct') !== '0' ? gv('cq_ct') : 'l', a: gv('cq_at') !== '0' ? gv('cq_at') : 's' };
    [['c', N.cargo, 'face'], ['a', N.back, 'dos']].forEach(function (pt) {
      var p = pt[0], T_ = 'cq_' + p + 't', R_ = 'cq_' + p + 'r', P_ = 'cq_' + p + 'p', V = pt[2];
      NR.push(function () { if (gv(T_) !== '0') last[p] = gv(T_); });
      var g = document.createElement('div'); g.className = 'grp'; var h = document.createElement('h5'); h.textContent = pt[1]; g.appendChild(h); b.appendChild(g);   /* un cadre par groupe (note 29) */
      var dm = document.createElement('p'); dm.className = 'hint pk-dim'; g.appendChild(dm);   /* note 60 : dimensions par défaut sous le titre */
      NR.push(function () {
        var v = window.BERM_VARS || {}, fx = function (x) { return String(Math.round(x * 10) / 10).replace('.', document.documentElement.lang === 'en' ? '.' : ','); };
        var L = p === 'c' ? v['#P_PocheCargoL'] : 13, H = p === 'c' ? v['#P_PocheCargoH'] : 14;
        dm.textContent = (L > 0 && H > 0 && gv(T_) !== '0') ? N.dim.replace('%s', fx(L)).replace('%s', fx(H)) : '';
      });
      nq(g, N.pocket, ON, 'h', function (k) { setS(T_, k === 'n' ? '0' : last[p]); setView(V); }, function () { return gv(T_) === '0' ? 'n' : 'o'; });
      nq(g, N.flap, ON, 'h', function (k) { setS(R_, k === 'o' ? '1' : '0'); setView(V); }, function () { return gv(R_) === '1' ? 'o' : 'n'; }, function () { return gv(T_) !== '0'; });
      nq(g, N.gusset, SOUF, 'v', function (k) { last[p] = k; setS(T_, k); setView(V); }, function () { return gv(T_); }, function () { return gv(T_) !== '0'; },
        { after: ['c', 'd'], opts: PLI, pick: function (k) { setS(P_, k); setView(V); }, cur: function () { return gv(P_); }, show: function (k) { return gv(T_) === k; } });
    });
    var chg = document.createElement('p'); chg.className = 'hint pk-chg'; chg.innerHTML = N.chg; b.appendChild(chg);   /* note 60 */
    window.BERM_DIMS_REFRESH = function () { if (nuiOn) nuiRefresh(); };
    NS[0].d.open = true; nuiOn = true; nuiRefresh(); setTimeout(nuiRefresh, 0);
  }
  function nuiRefresh() {
    if (!nuiOn || busy || !document.contains(ROOT)) return; busy = true;
    try {
      var cf = gv('cq_cf'); if (gv('cq_af') !== cf) setS('cq_af', cf);   /* anciens liens : les deux formes diffèrent → celle des cargos */
      NR.forEach(function (f) { f(); }); NS.forEach(nuiSum);
    } finally { busy = false; }
  }
  document.addEventListener('change', function () { nuiRefresh(); });
  window.SAH_STYLE_UI = {
    title: T.title, fromUrl: false,
    build: function (sec) {
      /* le choix homme / femme est supprimé : les pages homme et femme sont distinctes (menu, composeur de l'accueil) */
      ['w_P_Coupe', 'w_P_Plis', 'w_P_AuDessusGenou', 'w_bas', 'bm-hem', 'cqcard', 'bm-consigne', 'pk'].forEach(function (id) {
        var n = $(id); if (n) sec.appendChild(n);
      });
      var old = document.createElement('div'); old.className = 'nui-old'; old.hidden = true; sec.appendChild(old);   /* anciens menus : gardés (valeurs, croquis, partage) mais cachés */
      ['w_P_Coupe', 'w_P_Plis', 'w_P_AuDessusGenou', 'w_bas', 'cqcard'].forEach(function (id) { var n = sec.querySelector('#' + id); if (n) old.appendChild(n); });
      buildNui(sec);
    },
    share: function () { return { v: {}, d: {} }; },
    setShare: function () { setTimeout(nuiRefresh, 0); },
    reset: function () { setTimeout(nuiRefresh, 0); },
    recap: function () {
      var rows = [[lbl('P_Coupe'), opt('P_Coupe')], [lbl('P_Plis'), opt('P_Plis')], [lbl('P_AuDessusGenou'), opt('P_AuDessusGenou')], [lbl('bas'), opt('bas')]];
      var c = pocket('c', true), a = pocket('a', true);
      rows.push([T.pc, c]); rows.push([T.pa, a]);
      rows.splice(4, 0, [N.flaps, opt('cq_cf')]);
      return rows;
    },
    pdfLine: function () { return /^en/i.test(document.documentElement.lang || '') ? 'This PDF contains the shorts. Small parts: below.' : 'Ce PDF contient le bermuda. Petites pièces : ci-dessous.'; },
    links: function () { return []; },
    cartPdf: function () { },
    smalls: function () {
      var items = [];
      [['pk1', 'c', T.pc], ['pk2', 'a', T.pa]].forEach(function (p) { var a = $(p[0]); if (a && !a.hidden && a.getAttribute('href')) { var d = pocket(p[1]); items.push({ href: a.getAttribute('href'), label: p[2] || a.textContent.trim().replace(/\s*:.*$/, ''), grp: 'p', loc: p[1] === 'c' ? N.locC : N.locA, qty: 2, desc: d.charAt(0).toLowerCase() + d.slice(1) }); } });
      return { title: T.smt, intro: T.smi, dl: '', groups: { p: /^en/i.test(document.documentElement.lang || '') ? 'Pockets' : 'Poches' }, items: items };
    },
    sepLabel: ''
  };
  /* métrage : pièces du bermuda + poches plaquées (rectangles marges comprises), voir metrage.js */
  window.FAB_COMPUTE = function () {
    if (!window.BERM_COMPUTE || !window.BermMetrage) return null;
    var ps = window.BERM_COMPUTE(), v = window.BERM_VARS || {}, pk = function (p) { var t = $('v_cq_' + p + 't'), r = $('v_cq_' + p + 'r'); return { t: t ? t.value : '0', r: !!r && r.value === '1' }; };
    return { pieces: ps, extras: window.BermMetrage.pockets(v, { c: pk('c'), a: pk('a') }) };
  };
})();
