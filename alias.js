/* Alias « Pour qui ? » (note 16) : les mesures et les options appartiennent à un alias (prénom ou pseudonyme), obligatoire.
   Tout reste dans le stockage local de l'appareil. Un alias garde :
   - ses mesures, communes à tous les patrons (même nom de mesure = même valeur) : alias.m
   - ses options et réglages, pour chaque vêtement : les clés de mémoire de chaque patron, suffixées par « @id de l'alias ».
   Ce fichier est chargé avant les scripts des patrons : il gère aussi, dès le chargement, l'arrivée par un lien reçu (lien 1 / lien 2). */
(function () {
  'use strict';
  var EN = /^en/i.test(document.documentElement.lang || ''), K = 'pg_alias_v1', MIG = 'pg_alias_mig1';
  var T = EN ? {
    who: 'Who for?', introFirst: 'Who are you composing this pattern for? Their measurements and options will be kept under this name.', introMany: 'Choose the person: their measurements and options are picked up.',
    first: 'Your first name or an alias', me: 'Me', go: 'Continue', newP: 'Or a new person (on this device)', ph: 'First name or alias', create: 'Create',
    note: 'Stays on this device, nothing is sent. Used to find your measurements again and to share them.', del: 'Delete', needName: 'Please enter a first name or an alias.',
    confDel: 'Delete {n} and their measurements from this device?', confRepl: 'Replace {n}’s measurements with the ones received?', mine: 'My measurements', recv: 'Received measurements',
    undo: 'Deleted', undoB: 'Undo', newB: '+ New person', ok: 'Confirm', forL: 'For:', chg: '(change)', forP: ' — for ', locked: 'Choose who this pattern is for to begin.'
  } : {
    who: 'Pour qui\u00a0?', introFirst: 'Pour qui composez-vous ce patron\u00a0? Ses mesures et ses options seront gardées sous ce nom.', introMany: 'Choisissez la personne\u00a0: ses mesures et ses options sont reprises.',
    first: 'Votre prénom ou un alias', me: 'Moi', go: 'Continuer', newP: 'Ou nouvelle personne (sur cet appareil)', ph: 'Prénom ou alias', create: 'Créer',
    note: 'Reste sur cet appareil, rien n’est envoyé. Sert à retrouver ses mesures et à les partager.', del: 'Supprimer', needName: 'Indiquez un prénom ou un alias.',
    confDel: 'Supprimer {n} et ses mesures de cet appareil\u00a0?', confRepl: 'Remplacer les mesures {de} par celles reçues\u00a0?', mine: 'Mes mesures', recv: 'Mesures reçues',
    undo: 'Supprimé', undoB: 'Annuler', newB: '+ Nouvelle personne', ok: 'Valider', forL: 'Pour\u00a0:', chg: '(changer)', forP: ' — pour ', locked: 'Choisissez d’abord pour qui est ce patron.'
  };
  /* mémoires de chaque patron (l'ancien stockage, une seule mémoire par vêtement) : repris à la première ouverture */
  var PAT = ['beret_basque_mesures_v1', 'beret_mesures_v1', 'bermuda_femme_mesures_v1', 'bermuda_homme_mesures_v1', 'bob_mesures_v1', 'robe_bea_v1', 'robesah_v1', 'sahariennes_mesures_v1', 'sahariennes_femme_v1'];
  var OTH = ['robe_bea_style_v1', 'robesah_style_v1', 'sahariennes_style_femme_v1', 'sahariennes_style_v1', 'sahariennes_femme_ver', 'robesah_ver'];

  function lg(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function ls(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  function ld(k) { try { localStorage.removeItem(k); } catch (e) { } }
  function rd() { try { var o = JSON.parse(lg(K)); if (o && o.list) return o; } catch (e) { } return { cur: '', list: [] }; }
  function wr(o) { ls(K, JSON.stringify(o)); }
  function uid() { return 'a' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  function byName(S, n) { n = String(n).trim().toLowerCase(); for (var i = 0; i < S.list.length; i++) if (S.list[i].name.trim().toLowerCase() === n) return S.list[i]; return null; }
  function pageName() { var m = location.pathname.match(/([^\/]+?)(?:\.html)?$/); return m ? m[1] : 'index'; }
  function uniq(S, n) { if (!byName(S, n)) return n; for (var i = 2; i < 100; i++) { var c = n + ' (' + i + ')'; if (!byName(S, c)) return c; } return n + ' (' + Date.now() + ')'; }
  function cleanName(l) {
    l = String(l || '').trim();
    var m = /^Mesures de (.+)$/.exec(l) || /^(.+?)[’']s measurements$/.exec(l); if (m) return m[1].trim();
    if (l === 'My measurements') return T.mine;
    return l || T.recv;
  }

  /* ---------- reprise de l'existant (une seule fois par appareil) ---------- */
  function migrate() {
    if (lg(MIG)) return;
    var S = rd(), legacy = null, curName = '';
    try { legacy = JSON.parse(lg('pg_mesures_v1')); } catch (e) { }
    if (legacy && legacy.sets) legacy.sets.forEach(function (x) {
      var nm = cleanName(x.label), a = byName(S, nm);
      if (!a) { a = { id: uid(), name: nm, m: {} }; S.list.push(a); }
      Object.keys(x.vals || {}).forEach(function (k) { if (x.vals[k] !== '' && x.vals[k] != null) a.m[k] = x.vals[k]; });
      if (x.id === legacy.cur) curName = nm;
    });
    var have = PAT.concat(OTH).filter(function (k) { return lg(k) !== null; });
    if (have.length) {
      var mine = byName(S, T.mine) || byName(S, 'Mes mesures') || byName(S, 'My measurements');
      if (!mine) { mine = { id: uid(), name: T.mine, m: {} }; S.list.push(mine); }
      var stamp = {};
      have.forEach(function (k) {
        if (lg(k + '@' + mine.id) === null) ls(k + '@' + mine.id, lg(k));
        var st = null; try { st = JSON.parse(lg(k)); } catch (e) { }
        if (st && st.v) Object.keys(st.v).forEach(function (id) {
          if (id.indexOf('v_M_') !== 0 || st.v[id] === '' || st.v[id] == null) return;
          if (!(stamp[id] > (st.t || 0))) { stamp[id] = st.t || 0; mine.m[id.slice(2)] = st.v[id]; }
        });
      });
      if (!curName) curName = mine.name;
    }
    if (S.list.length && !S.cur) { var c = byName(S, curName) || S.list[0]; S.cur = c.id; }
    wr(S); ls(MIG, '1');   /* les anciennes clés restent en place : rien n'est perdu */
  }
  migrate();

  var S = rd(), nosave = false, recvName = '', RECV = null;

  /* ---------- arrivée par un lien reçu ---------- */
  function parseHash() {
    return window.PGLINK ? window.PGLINK.dec(location.hash) : null;
  }
  (function () {
    var H = parseHash(); if (!H) return;
    if (H.o.pg && H.o.pg !== pageName()) return;   /* partage.js renvoie vers la bonne page, on traitera le lien à l'arrivée */
    var nm = H.o.n ? String(H.o.n).slice(0, 30).trim() : '';
    if (H.fiche) { nosave = true; recvName = nm; RECV = { fiche: true, name: nm }; window.ALIAS_RECV = RECV; return; }
    /* note 41 : lien déjà nommé pendant cette session (rechargement) : on retrouve la personne, sans redemander */
    try { var rn = JSON.parse(sessionStorage.getItem('pg_al_ren') || 'null'); if (rn && rn.h === location.hash) { for (var ri = 0; ri < S.list.length; ri++) if (S.list[ri].id === rn.id) { S.cur = rn.id; wr(S); RECV = { fiche: false, name: S.list[ri].name, replaced: false }; window.ALIAS_RECV = RECV; return; } } } catch (e) { }
    var name = nm || T.recv, a = byName(S, name), replaced = false;
    if (a) {
      var yes = true; try { yes = window.confirm(T.confRepl.replace('{n}', a.name).replace('{de}', deN(a.name))); } catch (e) { }
      if (yes) { a.m = {}; replaced = true; } else { a = null; name = uniq(S, name); }
    }
    if (!a) { a = { id: uid(), name: name, m: {} }; S.list.push(a); }
    S.cur = a.id; wr(S);
    RECV = { fiche: false, name: a.name, replaced: replaced, pending: true, id: a.id }; window.ALIAS_RECV = RECV;
  })();
  window.addEventListener('hashchange', function () { if (parseHash()) location.reload(); });

  /* ---------- API ---------- */
  function cur() { for (var i = 0; i < S.list.length; i++) if (S.list[i].id === S.cur) return S.list[i]; return null; }
  function name() { if (nosave) return recvName; var c = cur(); return c ? c.name : ''; }
  /* « de Claire » / « d’Alain » (élision devant une voyelle ou un h muet) ; en anglais le nom seul */
  var HASP = /^(hugo|hubert|hans|harry|hassan|hamid|hamza|hakim|haroun|hari)\b/;
  function deN(n) {
    n = String(n || '').trim(); if (EN) return n;
    var f = n.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    return (/^[aeiouy]/.test(f) || (/^h/.test(f) && !HASP.test(f)) ? 'd’' : 'de ') + n;
  }
  var A = window.ALIAS = {
    de: deN,
    nosave: function () { return nosave; },
    list: function () { return S.list.slice(); },
    id: function () { var c = cur(); return c ? c.id : ''; },
    name: name,
    has: function () { return nosave || !!cur(); },
    /* clé de mémoire propre à l'alias en cours ; null = ne rien enregistrer (lien 2) */
    key: function (k) { if (nosave) return null; var c = cur(); return c ? k + '@' + c.id : null; },
    get: function (k) { var kk = A.key(k); return kk ? lg(kk) : null; },
    set: function (k, v) { var kk = A.key(k); if (kk) ls(kk, v); },
    del: function (k) { var kk = A.key(k); if (kk) ld(kk); },
    measures: function () { var c = cur(); return c && !nosave ? c.m : {}; },
    /* met à jour les mesures de l'alias (id sans « v_ ») : une valeur vide retire la mesure */
    setMeasures: function (vals) {
      var c = cur(); if (!c || nosave) return; var ch = false;
      Object.keys(vals).forEach(function (id) { var v = vals[id]; if (v === '' || v == null) { if (c.m[id] !== undefined) { delete c.m[id]; ch = true; } } else if (c.m[id] !== v) { c.m[id] = v; ch = true; } });
      if (ch) wr(S);
    },
    create: function (n) {
      n = String(n || '').trim().slice(0, 30); if (!n) return null;
      var a = byName(S, n); if (!a) { a = { id: uid(), name: n, m: {} }; S.list.push(a); }
      S.cur = a.id; wr(S); A.refreshTitle(); return a;
    },
    choose: function (id) { S.cur = id; wr(S); },
    remove: function (id) {
      var i = -1; S.list.forEach(function (a, k) { if (a.id === id) i = k; }); if (i < 0) return;
      S.list.splice(i, 1);
      PAT.concat(OTH).forEach(function (k) { ld(k + '@' + id); });
      if (S.cur === id) S.cur = S.list.length ? S.list[0].id : '';
      wr(S);
    },
    /* nom complet du vêtement, avec la version (« Saharienne femme doublée ») */
    fullName: function () {
      var h = document.querySelector('h1'), base = h ? (h.dataset.base || h.textContent.replace(/\s+/g, ' ').trim()) : document.title, pg = pageName();
      var UI = window.SAH_STYLE_UI, ver = null; try { if (UI && UI.share) ver = UI.share().ver || null; } catch (e) { }
      if (/^saharienne(-doublee|-femme)?$/.test(pg)) {
        var lined = pg === 'saharienne-doublee' || ver === 'd', fem = pg === 'saharienne-femme';
        return EN ? (fem ? 'Women’s ' : 'Men’s ') + (lined ? 'lined ' : '') + 'safari jacket' : 'Saharienne ' + (fem ? 'femme' : 'homme') + (lined ? ' doublée' : '');
      }
      if (pg === 'robe-saharienne' && ver === 'd') return EN ? 'Lined ' + base.charAt(0).toLowerCase() + base.slice(1) : base + ' doublée';
      return base;
    },
    refreshTitle: function () {
      var h = document.querySelector('h1'); if (!h || !h.closest('main')) return;
      if (!h.dataset.base) h.dataset.base = h.textContent.replace(/\s+/g, ' ').trim();
      h.textContent = A.fullName();   /* note 52 : le nom n'est plus dans le titre, il figure dans la ligne « Pour : … (changer) » */
    },
    /* ligne « Pour : Moi (changer) » (chapeaux : en tête de la première étape de mesure) ; onChg() ramène à l'écran « Pour qui ? » */
    forLine: function (onChg) {
      var w = mk('div', 'al-wrap'), p = mk('p', 'al-for'); w.appendChild(p);
      w.upd = function () { var c = cur(); p.hidden = !c; p.innerHTML = ''; if (c) { p.innerHTML = esc(T.forL) + ' <b>' + esc(c.name) + '</b> '; var cb = mk('button', 'al-chg'); cb.type = 'button'; cb.textContent = T.chg; cb.addEventListener('click', onChg); p.appendChild(cb); } };
      w.upd(); return w;
    },
    recv: function () { return RECV; },
    panel: panel
  };

  /* ---------- l'écran « Pour qui ? » ---------- */
  var stayMode = false;
  function mk(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  /* onFirst() : appelé quand le premier alias est enregistré (la page se déverrouille) ; onNext() : passe à l'écran suivant */
  /* note 41 : seuls les vêtements (écran « Style ») proposent de nommer la personne d'un lien de partage */
  function recvAsk() { return !!(RECV && RECV.pending && !nosave && cur() && window.SAH_STYLE_UI); }
  function panel(onFirst, onNext, stay) {
    var box = mk('section', 'al-panel'); box.setAttribute('aria-labelledby', 'al-h');
    /* mode « stay » (écran Style) : le choix d'une personne referme le cadre et laisse l'utilisateur sur l'écran, devant les options */
    var wrap = null, line = null, collapsed = false; stayMode = !!stay;
    if (stay) {
      wrap = mk('div', 'al-wrap'); line = mk('p', 'al-for'); wrap.appendChild(line); wrap.appendChild(box);
      collapsed = !!cur() && !recvAsk();
      var chg = function () { collapsed = false; sync(); try { box.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { } };
      var sync = function () {
        var c = cur(); box.hidden = collapsed && !!c; line.hidden = !(collapsed && c);
        if (c) { line.innerHTML = esc(T.forL) + ' <b>' + esc(c.name) + '</b> '; var cb = mk('button', 'al-chg'); cb.type = 'button'; cb.textContent = T.chg; cb.addEventListener('click', chg); line.appendChild(cb); }
      };
      var syncStay = sync;
    }
    var picked = function () { if (stay) { collapsed = true; syncStay(); if (onNext) setTimeout(onNext, 0); } else if (onNext) onNext(); };
    var first = S.list.length === 0, pend = null;
    var next = picked;
    var flagNext = function () { try { sessionStorage.setItem(stay ? 'pg_al_stay' : 'pg_al_next', '1'); } catch (e) { } };
    /* suppression différée de quelques secondes : « Annuler » rétablit la personne, sans fenêtre de confirmation */
    function commit(noReload) {
      if (!pend) return; var p = pend; pend = null; clearTimeout(p.t);
      var wasCur = S.cur === p.id;
      if (wasCur) { S.cur = ''; wr(S); }
      A.remove(p.id);
      if (wasCur && !noReload) { try { sessionStorage.removeItem('pg_al_apply'); } catch (e) { } location.reload(); }
      else if (!noReload) draw();
    }
    window.addEventListener('pagehide', function () { commit(true); });
    function nameRecv() {
      box.innerHTML = '<h2 id="al-h" class="al-h">' + T.who + '</h2>';
      var f = mk('form', 'al-newf');
      f.innerHTML = '<input type="text" maxlength="30" autocomplete="off" value="' + esc(RECV.name) + '" aria-label="' + esc(T.ph) + '"><button type="submit" class="al-ok" aria-label="' + esc(T.ok) + '">✓</button>';
      var inp = f.querySelector('input'); box.appendChild(f);
      box.insertAdjacentHTML('beforeend', '<p class="al-note">' + T.note + '</p>');
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var v = inp.value.trim().slice(0, 30), c = cur();
        if (c && v && v !== c.name) { var o = byName(S, v); c.name = (o && o.id !== c.id) ? uniq(S, v) : v; wr(S); }
        if (c) { RECV.name = c.name; try { sessionStorage.setItem('pg_al_ren', JSON.stringify({ h: location.hash, id: c.id })); } catch (e2) { } }
        RECV.pending = false; A.refreshTitle(); collapsed = true;
        if (window.WZ_FLUSH) window.WZ_FLUSH();
        draw(); if (stay) syncStay(); if (window.WZ_RECAP) { try { window.WZ_RECAP(); } catch (e3) { next(); } } else next();
      });
      var tries = 0, tm = setInterval(function () {   /* le panneau est rattaché à la page après coup : on réessaie quelques instants */
        tries++; try { if (inp.isConnected && inp.offsetParent !== null) { inp.focus({ preventScroll: true }); inp.select(); if (document.activeElement === inp) { clearInterval(tm); return; } } } catch (e) { }
        if (tries > 30) clearInterval(tm);
      }, 100);
    }
    function draw() {
      if (recvAsk()) { nameRecv(); if (stay) syncStay(); return; }
      var open = box.querySelector('.al-chips .al-newf') && !box.querySelector('.al-newf').hidden, keep = open ? box.querySelector('.al-newf input').value : '';
      box.innerHTML = '<h2 id="al-h" class="al-h">' + T.who + '</h2>';
      var vis = S.list.filter(function (a) { return !pend || a.id !== pend.id; });
      var chips = mk('div', 'al-chips'); chips.setAttribute('role', 'group');
      vis.forEach(function (a) {
        var w = mk('span', 'al-chip' + (a.id === S.cur ? ' on' : '')), b = mk('button', 'al-pick'); b.type = 'button'; b.textContent = a.name; b.setAttribute('aria-pressed', String(a.id === S.cur));
        var x = mk('button', 'al-x'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', T.del + ' ' + a.name);
        b.addEventListener('click', function () { commit(true); if (a.id === S.cur) next(); else switchTo(a.id, true); });
        x.addEventListener('click', function () {
          commit(true);
          pend = { id: a.id, t: setTimeout(function () { commit(); }, 7000) };
          draw();
        });
        w.appendChild(b); w.appendChild(x); chips.appendChild(w);
      });
      var nb = mk('button', 'al-new'); nb.type = 'button'; nb.textContent = T.newB;
      var f = mk('form', 'al-newf');
      f.innerHTML = '<input type="text" maxlength="30" autocomplete="off" placeholder="' + esc(T.ph) + '" aria-label="' + esc(T.ph) + '"><button type="submit" class="al-ok" aria-label="' + esc(T.ok) + '">✓</button>';
      var inp = f.querySelector('input'), er = mk('p', 'al-err'); er.setAttribute('role', 'alert');
      var showF = function () { nb.hidden = true; f.hidden = false; inp.focus(); };
      if (vis.length) { chips.appendChild(nb); chips.appendChild(f); f.hidden = true; box.appendChild(chips); } else box.appendChild(f);
      box.appendChild(er);
      if (!vis.length && first) inp.value = T.me;
      if (open && vis.length) { showF(); inp.value = keep; }
      nb.addEventListener('click', showF);
      f.addEventListener('submit', function (e) {
        e.preventDefault(); var v = inp.value.trim(); if (!v) { er.textContent = T.needName; inp.focus(); return; }
        commit(true);
        if (first) { A.create(v); first = false; document.documentElement.classList.remove('al-lock'); draw(); if (onFirst) onFirst(); next(); return; }
        if (window.WZ_FLUSH) window.WZ_FLUSH();
        var had = byName(S, v); A.create(v);
        try { sessionStorage.setItem('pg_al_apply', had ? '1' : ''); } catch (e) { }
        flagNext(); location.reload();
      });
      if (pend) {
        var u = mk('p', 'al-undo'); u.setAttribute('role', 'status'); u.appendChild(document.createTextNode(T.undo + ' — '));
        var ub = mk('button', 'al-undob'); ub.type = 'button'; ub.textContent = T.undoB;
        ub.addEventListener('click', function () { clearTimeout(pend.t); pend = null; draw(); });
        u.appendChild(ub); box.appendChild(u);
      }
      box.insertAdjacentHTML('beforeend', '<p class="al-note">' + T.note + '</p>');
    }
    draw();
    if (stay) { syncStay(); return wrap; }
    return box;
  }
  function switchTo(id, goNext) {
    if (id === S.cur) return;
    if (window.WZ_FLUSH) window.WZ_FLUSH();   /* enregistre d'abord l'état de l'alias qu'on quitte */
    A.choose(id);
    try { sessionStorage.setItem('pg_al_apply', '1'); if (goNext) sessionStorage.setItem(stayMode ? 'pg_al_stay' : 'pg_al_next', '1'); } catch (e) { }
    location.reload();
  }
  /* page verrouillée tant qu'aucun alias n'existe (sauf lien 2 : la fiche ne crée rien) */
  if (!nosave && !cur()) document.documentElement.classList.add('al-lock');
  window.ALIAS_APPLY = (function () { try { var v = sessionStorage.getItem('pg_al_apply'); sessionStorage.removeItem('pg_al_apply'); return v === '1'; } catch (e) { return false; } })();
  function title() { A.refreshTitle(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', title); else title();
  window.addEventListener('load', title);
  ['sah-style', 'change'].forEach(function (t) { document.addEventListener(t, function () { setTimeout(title, 0); }); window.addEventListener(t, function () { setTimeout(title, 0); }); });
})();
