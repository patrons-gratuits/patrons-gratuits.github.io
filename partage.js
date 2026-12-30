/* Menu « Partager » : un lien qui porte le patron réglé et, si l'on veut, les mesures du corps.
   Les données sont placées après le « # » de l'adresse : elles ne sont jamais envoyées au serveur.
   Format 1 : {f:1, pg:page, n:prénom, M:[mesures dans l'ordre de WZ_CFG.measures], P:{réglages différents des valeurs par défaut},
              g:[groupes de pièces décochés], s:{choix de style différents des valeurs par défaut}, v:version}
   Étape 1 (envoi) seulement : la fenêtre de réception viendra ensuite. */
(function () {
  'use strict';
  var EN = /^en/i.test(document.documentElement.lang || '');
  var T = EN ? {
    share: 'Share', inc: 'Include my measurements', warn: 'This link contains your measurements: only send it to someone you trust.',
    copy: 'Copy link', send: 'Send…', mail: 'Email', wa: 'WhatsApp', sms: 'Text message', name: 'Your first name (optional)',
    msgl: 'Message (you can edit it)', ok: 'Link copied', ko: 'Copy failed: select the link below and copy it.', close: 'Close',
    sub: 'My measurements for {pattern}', w: 'Here are my measurements and the {pattern} pattern I chose on patrons-gratuits.fr: {link}',
    wo: 'Here is the {pattern} pattern I designed on patrons-gratuits.fr: {link}',
    rc: 'Cancel', rtN: '{n} is sending you her measurements and her “{p}” design', rt0: 'You have received measurements and a “{p}” design', rtoN: '{n} is sending you her “{p}” design', rto0: 'You have received a “{p}” design',
    b1N: 'I’m sewing for {n}', b10: 'I’m sewing for this person', s1N: 'The pattern opens with {n}’s design, options and measurements.', s10: 'The pattern opens with this person’s design, options and measurements.',
    b2: 'I want the same design for myself', s2a: 'Only the design and options are used, without {n}’s measurements; the pattern takes the measurements already saved on this device, to check before downloading.', s2b: 'Only the design and options are used, without {n}’s measurements; your own measurements are then entered.', thisp: 'this person',
    bo: 'Open this design', so: 'The pattern opens with the same design and options.', ct: 'Copy as text',
    ft: 'Share and keep a record', sh1: 'Send this pattern as set up, with or without your measurements, by email, WhatsApp or text message.', sh2: 'A summary sheet in A4 format with your sketch, measurements, options and a link to reopen this pattern.', sh3: 'To paste them into your notes or a message.', cutxt: 'Copy my settings as text', longMail: 'Your e-mail program might cut this long message: use “Copy as text” instead.', intro: 'Whoever receives the link opens this pattern already set up, ready to download.', nameh: 'Shown to the recipient: ‘Claire’s measurements’.', fx: 'One printable page (A4) with your sketch, measurements, options and a link to reopen this pattern: ideal to archive or to give to your tailor. In the print window choose “Save as PDF”.',
    qrT: 'To open it on a phone: scan this code with the camera.', qrS: 'Save the QR code (PNG)', qrAlt: 'QR code of the link', fiche: 'Summary sheet (PDF)', fsm: 'Small pieces', fpk: 'Pockets', fcut: 'Fit', fcin: 'Fitted', fdro: 'Straight', fmid: 'In between', fcon: 'Comfort', famp: 'Relaxed', fcus: 'Custom', fqr: 'Scan to reopen this pattern with the same settings (measurements included)', fh: 'Summary sheet', fm2: 'Measurements of', fv: 'Your measurements', fmod: 'The model', fd: 'Date', fl: 'Link to reopen this pattern with the same settings (measurements included)', fn: 'Notes', fs: 'Free pattern – patrons-gratuits.fr', fm: 'Tip: in the print window choose “Save as PDF” to archive.',
    m: 'Here are {a}’s measurements and the options of the “{p}” pattern, made on patrons-gratuits.fr.\n\nOpen the pattern with their measurements and options:\n{l1}\n\nDownload the summary sheet (PDF):\n{l2}', mo: 'Here are the options of {a}’s “{p}” pattern, made on patrons-gratuits.fr.\n\nOpen the pattern with their options:\n{l1}\n\nDownload the summary sheet (PDF):\n{l2}', mm: 'Here are my measurements and the options of my “{p}” pattern, made on patrons-gratuits.fr.\n\nOpen the pattern with my measurements and options:\n{l1}\n\nDownload the summary sheet (PDF):\n{l2}', mmo: 'Here are the options of my “{p}” pattern, made on patrons-gratuits.fr.\n\nOpen the pattern with my options:\n{l1}\n\nDownload the summary sheet (PDF):\n{l2}', suba: '{a}: “{p}” pattern', fdone: 'Summary sheet downloaded.', fbusy: 'Preparing the summary sheet…', loaded: 'Settings loaded. The summary is above; the PDF download buttons and the sheet to archive are right here.',
    introSelf: 'The link reopens this pattern already set up, ready to download.', self: 'My “{p}” pattern, made on patrons-gratuits.fr:\n{l1}', sh1p: 'Send this pattern as set up by email, WhatsApp or text message.', dm: '{name}’s measurements', dm0: 'measurements', pat: 'pattern', v: { s: 'plain', d: 'lined' }, sea: ['summer', 'mid-season'], len: { mini: 'mini', midi: 'midi' }
  } : {
    share: 'Partager', inc: 'Inclure mes mesures', warn: 'Ce lien contient vos mesures\u00a0: ne l’envoyez qu’à une personne de confiance.',
    copy: 'Copier le lien', send: 'Envoyer…', mail: 'E-mail', wa: 'WhatsApp', sms: 'SMS', name: 'Votre prénom (facultatif)',
    msgl: 'Message (modifiable)', ok: 'Lien copié', ko: 'Copie impossible\u00a0: sélectionnez le lien ci-dessous et copiez-le.', close: 'Fermer',
    sub: 'Mes mesures pour {patron}', w: 'Voici mes mesures et le patron {patron} que j’ai choisi sur patrons-gratuits.fr\u00a0: {lien}',
    wo: 'Voici le patron {patron} que j’ai composé sur patrons-gratuits.fr\u00a0: {lien}',
    rc: 'Annuler', rtN: '{n} vous envoie ses mesures et son modèle « {p} »', rt0: 'Vous avez reçu des mesures et un modèle « {p} »', rtoN: '{n} vous envoie son modèle « {p} »', rto0: 'Vous avez reçu un modèle « {p} »',
    b1N: 'Je couds pour {n}', b10: 'Je couds pour cette personne', s1N: 'Le patron s’ouvre avec le modèle, les options et les mesures de {n}.', s10: 'Le patron s’ouvre avec le modèle, les options et les mesures de cette personne.',
    b2: 'Je veux le même modèle pour moi', s2a: 'Seuls le modèle et les options sont repris, sans les mesures de {n}\u00a0; le patron prend les mesures déjà enregistrées sur cet appareil, à vérifier avant de télécharger.', s2b: 'Seuls le modèle et les options sont repris, sans les mesures de {n}\u00a0; il reste à saisir ses propres mesures.', thisp: 'cette personne',
    bo: 'Ouvrir ce modèle', so: 'Le patron s’ouvre avec le même modèle et les mêmes options.', ct: 'Copier en texte',
    ft: 'Partager et garder une trace', sh1: 'Envoyez ce patron réglé, avec ou sans vos mesures, par e-mail, WhatsApp ou SMS.', sh2: 'Une fiche au format A4 avec votre croquis, vos mesures, vos options et un lien pour rouvrir ce patron.', sh3: 'Pour les coller dans vos notes ou un message.', cutxt: 'Copier mes réglages en texte', longMail: 'Votre messagerie pourrait couper ce long message\u00a0: utilisez plutôt « Copier en texte ».', intro: 'La personne qui reçoit le lien ouvre ce patron déjà réglé, prêt à télécharger.', nameh: 'Affiché chez le destinataire\u00a0: « Mesures de Claire ».', fx: 'Une page imprimable (A4) avec votre croquis, vos mesures, vos options et un lien pour rouvrir ce patron\u00a0: idéale pour archiver, ou pour la remettre à votre couturière ou à votre tailleur. Dans la fenêtre d’impression, choisissez « Enregistrer au format PDF ».',
    qrT: 'Pour l’ouvrir sur un téléphone\u00a0: scannez ce code avec l’appareil photo.', qrS: 'Enregistrer le QR code (PNG)', qrAlt: 'QR code du lien', fiche: 'Fiche récapitulative (PDF)', fsm: 'Petites pièces', fpk: 'Poches', fcut: 'Coupe', fcin: 'Cintrée', fdro: 'Droite', fmid: 'Intermédiaire', fcon: 'Confort', famp: 'Ample', fcus: 'Personnalisée', fqr: 'Scannez pour rouvrir ce patron avec les mêmes réglages (mesures comprises)', fh: 'Fiche récapitulative', fm2: 'Mesures de', fv: 'Vos mesures', fmod: 'Le modèle', fd: 'Date', fl: 'Lien pour rouvrir ce patron avec les mêmes réglages (mesures comprises)', fn: 'Notes', fs: 'Patron gratuit – patrons-gratuits.fr', fm: 'Astuce\u00a0: dans la fenêtre d’impression, choisissez « Enregistrer au format PDF » pour archiver.',
    m: 'Voici les mesures {de} et les options de son patron « {p} », réalisé sur patrons-gratuits.fr.\n\nOuvrir le patron avec ses mesures et ses options\u00a0:\n{l1}\n\nTélécharger la fiche récapitulative (PDF)\u00a0:\n{l2}', mo: 'Voici les options du patron « {p} » {de}, réalisé sur patrons-gratuits.fr.\n\nOuvrir le patron avec ses options\u00a0:\n{l1}\n\nTélécharger la fiche récapitulative (PDF)\u00a0:\n{l2}', mm: 'Voici mes mesures et les options de mon patron « {p} », réalisé sur patrons-gratuits.fr.\n\nOuvrir le patron avec mes mesures et mes options\u00a0:\n{l1}\n\nTélécharger la fiche récapitulative (PDF)\u00a0:\n{l2}', mmo: 'Voici les options de mon patron « {p} », réalisé sur patrons-gratuits.fr.\n\nOuvrir le patron avec mes options\u00a0:\n{l1}\n\nTélécharger la fiche récapitulative (PDF)\u00a0:\n{l2}', suba: '{a}\u00a0: patron « {p} »', fdone: 'Fiche récapitulative téléchargée.', fbusy: 'Préparation de la fiche récapitulative…', loaded: 'Réglages chargés. Le récapitulatif est au-dessus\u00a0; les boutons de téléchargement du PDF et la fiche à archiver sont ici.',
    introSelf: 'Le lien rouvre ce patron déjà réglé, prêt à télécharger.', self: 'Mon patron « {p} », réalisé sur patrons-gratuits.fr\u00a0:\n{l1}', sh1p: 'Envoyez ce patron réglé par e-mail, WhatsApp ou SMS.', dm: 'mesures {de}', dm0: 'des mesures', pat: 'patron', v: { s: 'simple', d: 'doublée' }, sea: ['été', 'demi-saison'], len: { mini: 'mini', midi: 'midi' }
  };
  var $ = function (id) { return document.getElementById(id); };
  function same(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function b64(s) { return btoa(unescape(encodeURIComponent(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function pageName() { var m = location.pathname.match(/([^\/]+?)(?:\.html)?$/); return m ? m[1] : 'index'; }
  function fullName() {
    var h = patron(), en = /^en/i.test(document.documentElement.lang || ''), pg = pageName();
    if (!/^saharienne(-doublee|-femme)?$/.test(pg)) return h;
    var lined = pg === 'saharienne-doublee';
    [].forEach.call(document.querySelectorAll('.wz-recap tr'), function (tr) { var th = tr.querySelector('th'), td = tr.querySelector('td'); if (th && td && /^(Version)$/.test(th.textContent.trim()) && /doubl|lined/i.test(td.textContent)) lined = true; });
    var fem = pg === 'saharienne-femme';
    return en ? (fem ? 'Women’s ' : 'Men’s ') + (lined ? 'lined ' : '') + 'safari jacket' : 'Saharienne ' + (fem ? 'femme' : 'homme') + (lined ? ' doublée' : '');
  }
  function patron() { var h = document.querySelector('h1'); return h ? h.textContent.replace(/\s+/g, ' ').trim() : document.title; }
  function hasMeasures() { var C = window.WZ_CFG; return !!(C && C.measures && C.measures.length); }

  /* ---------- les données ---------- */
  function data(include, first) {
    var C = window.WZ_CFG || {}, meas = C.measures || [], o = { f: 1, pg: pageName() };
    if (first) o.n = first;
    if (include && meas.length) o.M = meas.map(function (id) { var e = $('v_' + id); return e ? e.value : ''; });
    var P = {};
    [].forEach.call(document.querySelectorAll('input[id^="v_"], select[id^="v_"]'), function (e) {
      var id = e.id.slice(2); if (id === 'meas' || meas.indexOf(id) > -1) return;
      if (window.COUPE_UI && /^(B_AisanceTaille|B_AisancePoitrine|P_ReductionPinceTaille)$/.test(id)) return;   /* déduits de l'aisance en cm */
      P[id] = e.value;   /* tous les réglages avancés, pas seulement ceux qui diffèrent de la valeur par défaut */
    });
    if (Object.keys(P).length) o.P = P;
    var npr = document.querySelector('input[name="np"]:checked'); if (npr) o.np = npr.value;   /* bob : 1 ou 2 pièces de calotte */
    var Q = {};   /* réglages des petites pièces modifiés par « (modifier) » */
    if (window.WZ_SMKEYS) window.WZ_SMKEYS().forEach(function (k) { try { var v = localStorage.getItem('pgr:' + k); if (v) Q[k] = JSON.parse(v); } catch (e) { } });
    if (Object.keys(Q).length) o.q = Q;
    var g = []; [].forEach.call(document.querySelectorAll('.grp'), function (c) { if (!c.checked) g.push(c.value); });
    if (g.length) o.g = g;
    var UI = window.SAH_STYLE_UI;
    if (UI && UI.share) {
      var sh = UI.share(), s = {};
      Object.keys(sh.d || {}).forEach(function (k) { s[k] = (sh.v && sh.v[k] !== undefined) ? sh.v[k] : sh.d[k]; });   /* toutes les options de style */
      if (Object.keys(s).length) o.s = s;
      if (sh.ver) o.v = sh.ver;
    }
    return o;
  }
  function link(include, first) {
    return location.origin + location.pathname + '#' + (window.PGLINK ? window.PGLINK.enc(data(include, first)) : 'p1=' + b64(JSON.stringify(data(include, first))));
  }

  var URLS = {
    mail: function (sub, body) { return 'mailto:?subject=' + encodeURIComponent(sub) + '&body=' + encodeURIComponent(body); },
    wa: function (t) { return 'https://wa.me/?text=' + encodeURIComponent(t); },
    sms: function (t) { return 'sms:?&body=' + encodeURIComponent(t); }
  };

  function ids() { var C = window.WZ_CFG || {}; return C.measures || []; }
  function setForm(vals) {
    var first = null, sels = [];
    Object.keys(vals).forEach(function (id) { var e = $('v_' + id); if (!e) return; e.value = vals[id]; if (e.tagName === 'SELECT') sels.push(e); else if (!first) first = e; });
    sels.forEach(function (e) { e.dispatchEvent(new Event('change', { bubbles: true })); });
    if (first) first.dispatchEvent(new Event('input', { bubbles: true }));
  }

  /* ---------- la fenêtre ---------- */
  var css = '.shx-ov{position:fixed;inset:0;z-index:60;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;padding:12px}' +
    '.shx-dlg{background:var(--card,#fff);color:inherit;border-radius:14px;max-width:460px;width:100%;max-height:92vh;overflow:auto;padding:16px 16px 14px;box-shadow:0 10px 40px rgba(0,0,0,.3)}' +
    '.shx-dlg h2{margin:0 0 8px;font-size:1.15rem}.shx-dlg label{display:block;margin:8px 0 3px;font-weight:600}.shx-dlg label.chk{display:flex;gap:8px;align-items:center;font-weight:600}' +
    '.shx-dlg input[type=text],.shx-dlg textarea{width:100%;box-sizing:border-box;font:inherit;padding:7px 9px;border:1px solid var(--bd,#cbd5dc);border-radius:8px;background:var(--bg,#fff);color:inherit}' +
    '.shx-dlg textarea{min-height:5.5em;font-size:.9rem}.shx-warn{font-size:.85rem;color:var(--mut,#56707d);margin:6px 0}' +
    '.shx-btns{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 4px}.shx-btns button{width:auto;flex:1 1 130px;margin:0}.shx-foot button{width:auto}.shx-dlg h2{margin-top:0;padding-top:0}.shx-msg{min-height:1.2em;font-size:.85rem;margin:4px 0 0}' +
    '.shx-ct .shx-hl,.shx-lnk.shx-hl{font-weight:700!important;font-size:16px!important;outline:3px solid var(--ac2,#b8307a);outline-offset:2px;border-radius:4px}.shx-sv{margin:10px 0 0}.shx-btns button[aria-pressed=true]{outline:3px solid var(--ac2,#b8307a);outline-offset:1px}.shx-ico{vertical-align:-2px;margin-right:5px}.shx-foot{text-align:right;margin-top:6px}' +
    '.shx-fbox{margin:14px 0;padding:12px;border:2px solid #3d6f81;border-radius:10px;background:#f1fafc}@media(prefers-color-scheme:dark){.shx-fbox{background:#1b2427;border-color:#4f8a9e}.shx-fbox h3{color:#b6d3dc}.shx-fbox p,.shx-row p{color:#eee}}.shx-fbox p{margin:4px 0 10px;font-size:14px}.shx-fbox button{width:100%}' +
    '.shx-ct{margin:8px 0 0;text-align:left}.shx-lnk{background:none!important;border:0!important;padding:0!important;color:var(--ac,#3d6f81)!important;text-decoration:underline;font:inherit!important;font-size:14px!important;cursor:pointer;width:auto!important;box-shadow:none!important}.shx-sub{margin:4px 0 12px;font-size:14px;color:#444}' +
    '.shx-expl{font-size:14px;color:#444}.shx-intro{margin:0 0 8px;font-size:.92rem}.shx-hint{display:block;font-size:.875rem;color:var(--mut,#56707d);margin-top:3px}' +
    '.shx-fbox h3{margin:0 0 8px;font-size:1rem}.shx-row{margin:0 0 10px}.shx-row:last-of-type{margin-bottom:0}.shx-row p{margin:4px 0 0;font-size:14px}.shx-row .cpuser{margin:0}' +
    '.shx-fbox .shx-row button{width:100%!important;background:#fff!important;color:#2f5867!important;border:2px solid #3d6f81!important;font-weight:600}.shx-fbox .shx-row button:hover{background:#e4eef1!important}.shx-fbox h3{margin-top:2px!important}' +
    '.shx-who{margin:0 0 .8rem;padding:6px 10px;background:var(--sand,#f3ede4);border-radius:8px;font-size:.95rem}.cpuser:empty{display:none}body #cpset,body.th #cpset{width:auto!important;display:inline!important;background:none!important;border:0!important;padding:0!important;margin:0!important;color:var(--ac,#3d6f81)!important;text-decoration:underline;font:inherit!important;font-size:14px!important;cursor:pointer;box-shadow:none!important}body.th .shx-fbox #cpuser,.shx-fbox #cpuser{width:100%!important;background:#fff!important;color:#2f5867!important;border:2px solid #3d6f81!important;font-weight:600!important}' +
    '.shx-qr{display:flex;gap:12px;align-items:center;margin:10px 0 2px;padding:8px 10px;border:1px solid var(--bd,#cbd5dc);border-radius:10px}.shx-qr canvas{width:112px;height:112px;flex:none;background:#fff;border-radius:4px}.shx-qr p{margin:0 0 6px;font-size:.88rem}.shx-qr button{width:auto;margin:0}@media(max-width:760px){.shx-qr canvas{width:96px;height:96px}}' +
    '.shx-toast{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:70;background:#2b2b2b;color:#fff;padding:10px 16px;border-radius:10px;max-width:90vw;font-size:14px;box-shadow:0 4px 14px rgba(0,0,0,.3)}' +
    '@media(max-width:760px){.shx-ov{align-items:flex-end;padding:0}.shx-dlg{border-radius:14px 14px 0 0;max-width:none}}';
  var ICON = '<svg class="shx-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  function open() {
    var old = $('shx'); if (old) old.remove();
    var inc = hasMeasures(), touched = false, SELF = !!window.PARTAGE_SELF; window.PARTAGE_SELF = false;   /* note 65 : ouverte par « envoyez-vous ce patron » : texte neutre */
    var ov = document.createElement('div'); ov.id = 'shx'; ov.className = 'shx-ov';
    ov.innerHTML = '<div class="shx-dlg" role="dialog" aria-modal="true" aria-labelledby="shx-t"><h2 id="shx-t">' + ICON + T.share + '</h2><p class="shx-intro">' + esc(SELF ? T.introSelf : T.intro) + '</p>' +
      (inc ? '<label class="chk"><input type="checkbox" id="shx-inc" checked> ' + T.inc + '</label><p class="shx-warn" id="shx-warn">' + T.warn + '</p>' : '') +
      '<label for="shx-txt">' + T.msgl + '</label><textarea id="shx-txt"></textarea><div class="shx-btns" id="shx-btns"></div><div class="shx-qr" id="shx-qr" hidden><canvas id="shx-qrc" role="img" aria-label="' + T.qrAlt + '"></canvas><div><p>' + T.qrT + '</p><button type="button" id="shx-qrs">' + T.qrS + '</button></div></div><p class="shx-ct"><button type="button" id="shx-ct" class="shx-lnk">' + esc(T.ct) + '</button></p><p class="shx-msg" id="shx-m" role="status"></p>' +
      '<div class="shx-foot"><button type="button" id="shx-x">' + T.close + '</button></div></div>';
    document.body.appendChild(ov);
    var txt = $('shx-txt'), m = $('shx-m');
    var AL = window.ALIAS && window.ALIAS.name() ? window.ALIAS : null;   /* pages de vêtements et de chapeaux : le message vient de l'alias en cours */
    function cur() { var i = $('shx-inc'); return link(!!(i ? i.checked : false), AL ? AL.name() : ''); }
    function cur2() { return cur() + '&fiche=1'; }   /* lien 2 : même contenu, plus l'indicateur qui fait télécharger la fiche récapitulative */
    /* QR code du lien : affiché dans la fenêtre, enregistrable en PNG, et joint à l'envoi sur téléphone */
    var QRB = null;
    function qrPaint(cv, text, px) {
      var q = qrOf(text); if (!q) return false;
      var mg = 4, sc = Math.max(2, Math.floor(px / (q.n + 2 * mg))), size = (q.n + 2 * mg) * sc; cv.width = cv.height = size;
      var g = cv.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, size, size); g.fillStyle = '#000';
      for (var r = 0; r < q.n; r++) for (var k = 0; k < q.n; k++) if (q.rows[r].charAt(k) === '1') g.fillRect((k + mg) * sc, (r + mg) * sc, sc, sc);
      return true;
    }
    function qrRefresh() {
      var box = $('shx-qr'), cv = $('shx-qrc'); if (!box || !cv) return;
      loadQR().then(function (ok) {
        if (!ok || !$('shx-qr')) return;
        var l = cur(); if (!qrPaint(cv, l, 224)) return;
        box.hidden = false; QRB = null;
        var big = document.createElement('canvas'); if (qrPaint(big, l, 800) && big.toBlob) big.toBlob(function (bl) { QRB = bl; }, 'image/png');
      });
    }
    function qrFile() { return QRB && window.File ? new File([QRB], 'qr-' + pageName() + '.png', { type: 'image/png' }) : null; }
    function fill() {
      qrRefresh();
      if (touched) return;
      var i = $('shx-inc'), w = i ? i.checked : false, t;
      if (SELF) t = T.self.replace('{p}', AL ? AL.fullName() : patron()).replace('{l1}', cur());
      else if (AL) t = (/^(moi|me)$/i.test(AL.name()) ? (w ? T.mm : T.mmo) : (w ? T.m : T.mo)).replace('{a}', AL.name()).replace('{de}', deN(AL.name())).replace('{p}', AL.fullName()).replace('{l1}', cur()).replace('{l2}', cur2());
      else t = (w ? T.w : T.wo).replace('{patron}', patron()).replace('{pattern}', patron()).replace('{lien}', cur()).replace('{link}', cur());
      txt.value = t; var wn = $('shx-warn'); if (wn) wn.hidden = !w;
    }
    function copyLink() {
      var l = cur();
      function ok() { m.textContent = T.ok; }
      function ko() { m.textContent = T.ko; txt.value = l; txt.focus(); txt.select(); touched = true; }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(l).then(ok, ko); else ko();
    }
    var b = $('shx-btns');
    function add(label, fn) { var x = document.createElement('button'); x.type = 'button'; x.textContent = label; x.addEventListener('click', fn); b.appendChild(x); }
    var mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    function subj() { return AL ? T.suba.replace('{a}', AL.name()).replace('{p}', AL.fullName()) : T.sub.replace('{patron}', patron()).replace('{pattern}', patron()); }
    if (navigator.share) add(T.send, function () {
      var d = { title: subj(), text: txt.value }, f = qrFile();
      if (f && navigator.canShare) { var d2 = { title: d.title, text: d.text, files: [f] }; if (navigator.canShare(d2)) d = d2; }   /* le QR code part en image jointe quand l'appareil l'accepte */
      navigator.share(d).catch(function () { });
    });
    else {
      add(T.mail, function () {
        var u = URLS.mail(subj(), txt.value);
        if (u.length > 2000) { m.textContent = T.longMail; var c = $('shx-ct'); c.classList.add('shx-hl'); c.focus(); return; }   /* Outlook (Windows) coupe un mailto: au-delà d'environ 2 083 caractères */
        location.href = u;
      });
      add(T.wa, function () { window.open(URLS.wa(txt.value), '_blank', 'noopener'); });
      if (mobile) add(T.sms, function () { location.href = URLS.sms(txt.value); });
    }
    add(T.copy, copyLink);
    $('shx-ct').addEventListener('click', function () {
      var i = $('shx-inc'), S = window.SITE_COPYSETTINGS; if (!S) return;
      var t = S.build(!!(i && i.checked));
      function ok() { m.textContent = S.ok; }
      function ko() { m.textContent = S.ko; txt.value = t; txt.focus(); txt.select(); touched = true; }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, ko); else ko();
    });
    $('shx-qrs').addEventListener('click', function () {
      if (!QRB) return;
      var a = document.createElement('a'); a.href = URL.createObjectURL(QRB); a.download = 'qr-' + pageName() + '.png'; document.body.appendChild(a); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    });
    txt.addEventListener('input', function () { touched = true; });
    ['shx-inc'].forEach(function (id) { var e = $(id); if (e) e.addEventListener('change', fill); });
    function close() { ov.remove(); document.removeEventListener('keydown', key); }
    function key(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', key);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    $('shx-x').onclick = close;
    fill();
    var f = ov.querySelector('button'); if (f) f.focus();
  }

  /* ---------- réception ---------- */
  function decode(h) {
    var d = window.PGLINK ? window.PGLINK.dec(h) : null; if (!d) return null; d.o.__fiche = d.fiche; return d.o;
  }
  var EN_ = /^en/i.test(document.documentElement.lang || '');
  function deN(n) { return window.ALIAS && ALIAS.de ? ALIAS.de(n) : 'de ' + n; }
  function describe(o) {
    var parts = [], n = o.n && String(o.n).slice(0, 30);
    if (o.M) parts.push(n ? T.dm.replace('{name}', n).replace('{de}', deN(n)) : T.dm0);
    var d = [patron()];
    if (o.v) d.push(T.v[o.v] || ''); 
    if (o.s && o.s.len) d.push(T.len[o.s.len] || '');
    var sea = o.s && o.s.sea !== undefined && o.s.sea !== '' ? +o.s.sea : (o.v === 'd' ? 1 : (o.v ? 0 : null));
    if (sea !== null && T.sea[sea]) d.push(T.sea[sea]);
    parts.push(d.filter(Boolean).join(', '));
    return parts.join(' + ');
  }
  function applyProject(o) {
    var meas = ids();
    [].forEach.call(document.querySelectorAll('input[id^="v_"], select[id^="v_"]'), function (e) {
      var id = e.id.slice(2); if (id === 'meas' || meas.indexOf(id) > -1) return;
      var dv = e.tagName === 'SELECT' ? ((e.querySelector('option[selected]') || e.options[0] || {}).value) : e.defaultValue;
      var pv = o.P && o.P[id] !== undefined ? o.P[id] : dv;
      e.value = (/^cq_[ca]f$/.test(id) && pv === 'p') ? 'c' : pv;   /* ancienne forme de rabat « en pointe » -> « angles coupés » */
    });
    var off = o.g || [];
    [].forEach.call(document.querySelectorAll('.grp'), function (c) { c.checked = off.indexOf(c.value) < 0; c.dispatchEvent(new Event('change', { bubbles: true })); });
    var UI = window.SAH_STYLE_UI; if (UI && UI.setShare) UI.setShare(o.s, o.v);
    if (o.np) { var nr = document.querySelector('input[name="np"][value="' + String(o.np).replace(/[^0-9a-z]/gi, '') + '"]'); if (nr) { nr.checked = true; nr.dispatchEvent(new Event('change', { bubbles: true })); } }
    var any = document.querySelector('.fld input[id^="v_"]'); if (any) any.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function clearHash() { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { } }
  function toast(msg) { var t = document.createElement('div'); t.className = 'shx-toast'; t.setAttribute('role', 'status'); t.textContent = msg; document.body.appendChild(t); setTimeout(function () { t.remove(); }, 5000); }
  /* réglages de petites pièces reçus dans le lien : remis sous leurs clés (retour.js les relit) ; renvoie la fonction qui les retire (lien 2 : rien ne reste sur l'appareil) */
  function applyQ(o) {
    var undo = []; if (!o.q || typeof o.q !== 'object') return function () { };
    Object.keys(o.q).forEach(function (k) {
      if (!/^[A-Za-z0-9_.\-]+\.html\?[A-Za-z0-9_.\-=&%,+]*$/.test(k) || !o.q[k] || typeof o.q[k] !== 'object') return;
      var kk = 'pgr:' + k, clean = {}; Object.keys(o.q[k]).forEach(function (id) { if (/^[A-Za-z0-9_\-]+$/.test(id)) clean[id] = String(o.q[k][id]).slice(0, 60); });
      try { var prev = localStorage.getItem(kk); localStorage.setItem(kk, JSON.stringify(clean)); undo.push(function () { try { if (prev === null) localStorage.removeItem(kk); else localStorage.setItem(kk, prev); } catch (e) { } }); } catch (e) { }
    });
    return function () { undo.forEach(function (f) { f(); }); };
  }
  /* lien reçu : plus d'écran de choix. alias.js a déjà créé l'alias de l'expéditeur (lien 1) ou mis la page en mode « ne rien enregistrer » (lien 2) */
  function receive() {
    var o = decode(location.hash); if (!o) return;
    if (o.pg && o.pg !== pageName()) { location.replace(location.pathname.replace(/[^\/]*$/, o.pg + '.html') + location.hash); return; }
    if (window.WZ_ARM) window.WZ_ARM();
    var undoQ = applyQ(o);
    if (o.M && ids().length) { var mid = ids(), vals = {}; mid.forEach(function (id, i) { if (o.M[i] !== undefined) vals[id] = o.M[i]; }); setForm(vals); }
    applyProject(o);
    clearHash();
    if (o.__fiche) {   /* lien 2 : la fiche se fabrique et se télécharge aussitôt, rien n'est enregistré sur cet appareil */
      toast(T.fbusy);
      setTimeout(function () { ficheDownload(o.n ? String(o.n).slice(0, 30) : '').then(function () { toast(T.fdone); undoQ(); }, function () { undoQ(); }); }, 700);
      return;
    }
    toast(T.loaded);
    if (window.ALIAS_RECV && window.ALIAS_RECV.pending && window.SAH_STYLE_UI && window.WZ_FIRST) { try { window.WZ_FIRST(); } catch (e) { } }   /* note 41 : on commence par nommer la personne */
    else if (window.WZ_RECAP) { try { window.WZ_RECAP(); } catch (e) { } setTimeout(function () { var d = document.querySelector('.wz-dls'); if (d) { try { d.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) { } } }, 500); }
    if (window.WZ_FLUSH) setTimeout(window.WZ_FLUSH, 800);
  }

  /* ---------- fiche récapitulative : vrai fichier PDF, téléchargé aussitôt (même fiche partout) ---------- */
  function slug(t) { return String(t).replace(/[’']/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function fullName() { return window.ALIAS ? window.ALIAS.fullName() : patron(); }
  function sketchJpeg() {   /* croquis du patron : le dessin SVG de la page, tel qu'il est affiché, en image JPEG */
    return new Promise(function (res) {
      var sv = document.querySelector('#st-svg, #sketchcard svg, .cq-svg'); if (!sv) return res(null);
      try {
        var c = sv.cloneNode(true); c.removeAttribute('id'); var oa = sv.querySelectorAll('*'), ca = c.querySelectorAll('*');
        for (var k = 0; k < oa.length && k < ca.length; k++) { var cs = getComputedStyle(oa[k]); ['fill', 'stroke', 'stroke-width', 'opacity', 'fill-opacity', 'stroke-opacity'].forEach(function (q) { ca[k].style.setProperty(q, cs.getPropertyValue(q)); }); }
        var vb = (sv.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number), r = sv.getBoundingClientRect();
        var w = vb.length === 4 && vb[2] > 0 ? vb[2] : (r.width || 300), h = vb.length === 4 && vb[3] > 0 ? vb[3] : (r.height || 400), sc = 900 / Math.max(w, h);
        c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('width', Math.round(w * sc)); c.setAttribute('height', Math.round(h * sc));
        if (!c.getAttribute('viewBox')) c.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
        var url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(c)], { type: 'image/svg+xml;charset=utf-8' })), im = new Image();
        im.onload = function () {
          try {
            var cv = document.createElement('canvas'); cv.width = Math.round(w * sc); cv.height = Math.round(h * sc); var g = cv.getContext('2d');
            g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
            var b64 = cv.toDataURL('image/jpeg', 0.9).split(',')[1], bin = atob(b64), a = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
            res({ data: a, w: cv.width, h: cv.height });
          } catch (e) { res(null); }
        };
        im.onerror = function () { res(null); }; im.src = url;
      } catch (e) { res(null); }
    });
  }
  function ficheBlocks() {   /* le récapitulatif de l'étape Impression, avec toutes les mesures (le bloc replié ne compte pas) */
    var rc = window.WZ_BUILD_RECAP ? window.WZ_BUILD_RECAP() : document.querySelector('.wz-recap'), tb = document.createElement('div');
    if (rc) {
      tb.innerHTML = rc.innerHTML;
      [].forEach.call(tb.querySelectorAll('button,.wz-smintro,.wz-small,script,input,.wz-stdmsg'), function (e) { e.remove(); });
      [].forEach.call(tb.querySelectorAll('details.wz-mesd'), function (dt) {
        var tbl = dt.querySelector('table'), h = document.createElement('h3'); h.textContent = T.fv;
        if (tbl) { dt.parentNode.insertBefore(h, dt); dt.parentNode.insertBefore(tbl, dt); }
        dt.remove();
      });
    }
    var LR = window.WZ_LENROWS ? window.WZ_LENROWS() : null;
    if (LR && rc) {
      [].forEach.call(tb.querySelectorAll('tr'), function (tr) { var th = tr.querySelector('th'); if (th && th.textContent.indexOf(LR.suffix) > -1) tr.remove(); });
      var mh = [].filter.call(tb.querySelectorAll('h3'), function (h) { return h.textContent.trim() === LR.modelTitle; })[0], mt = mh && mh.nextElementSibling;
      if (!mt || mt.tagName !== 'TABLE') {
        mh = document.createElement('h3'); mh.textContent = LR.modelTitle || T.fmod; mt = document.createElement('table'); mt.innerHTML = '<tbody></tbody>';
        var ah = [].filter.call(tb.querySelectorAll('h3'), function (h) { return h.nextElementSibling && h.nextElementSibling.tagName === 'TABLE' && h.textContent.trim() !== T.fv; }).pop();
        if (ah && /avanc|dvanced/i.test(ah.textContent)) { ah.parentNode.insertBefore(mh, ah); ah.parentNode.insertBefore(mt, ah); } else { tb.appendChild(mh); tb.appendChild(mt); }
      }
      var tbo = mt.querySelector('tbody') || mt, ins = tbo.firstChild;
      LR.rows.forEach(function (r) { var tr = document.createElement('tr'); tr.innerHTML = '<th></th><td></td>'; tr.firstChild.textContent = r[0]; tr.lastChild.textContent = r[1]; tbo.insertBefore(tr, ins); });
    }
    var blocks = [];
    [].forEach.call(tb.children, function (n) {
      var t = (n.textContent || '').replace(/\s+/g, ' ').trim();
      if (n.tagName === 'H3') { if (n.classList.contains('wz-rech3')) return; var nx = n.nextElementSibling; if (nx && nx.tagName === 'TABLE') blocks.push({ h: t }); }
      else if (n.tagName === 'TABLE') {
        var rows = []; [].forEach.call(n.querySelectorAll('tr'), function (tr) { var th = tr.querySelector('th'), td = tr.querySelector('td'); if (th && td && td.textContent.trim()) rows.push([th.textContent.replace(/\s+/g, ' ').trim(), td.textContent.replace(/\s+/g, ' ').trim()]); });
        if (rows.length) blocks.push({ rows: rows });
      } else if (n.tagName === 'P' && t) blocks.push({ p: t });
    });
    return blocks;
  }
  function download(bytes, name) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }
  /* note 67 : QR code du lien (bibliothèque qrcode.js, chargée à la demande) */
  function loadQR() {
    if (window.qrcode) return Promise.resolve(true);
    return new Promise(function (res) {
      var me = [].filter.call(document.scripts, function (x) { return /partage\.js/.test(x.src); })[0]; if (!me) return res(false);
      var sc = document.createElement('script'); sc.src = me.src.replace(/partage\.js.*$/, 'qrcode.js'); sc.onload = function () { res(!!window.qrcode); }; sc.onerror = function () { res(false); }; document.head.appendChild(sc);
    });
  }
  function qrOf(text) {
    try { var q = window.qrcode(0, 'L'); q.addData(text); q.make(); var n = q.getModuleCount(), rows = []; for (var r = 0; r < n; r++) { var t = ''; for (var k = 0; k < n; k++) t += q.isDark(r, k) ? '1' : '0'; rows.push(t); } return { n: n, rows: rows }; } catch (e) { return null; }
  }
  /* « Pince de taille du devant (0 = cintrée, 1 = droite) » → « Coupe : droite » dans « Votre style » */
  function cutRow(blocks) {
    var found = null;
    if (window.COUPE_UI) {   /* robe et veste : niveau de coupe ; les aisances en cm figurent dans « Le modèle » */
      var lv = window.COUPE_UI.level(), wd = lv === 'c' ? T.fcin : lv === 'm' ? T.fcon : lv === 'a' ? T.famp : T.fcus;
      for (var j = 0; j < blocks.length; j++) if (blocks[j].rows) { var q = blocks[j].rows.map(function (r) { return r[0]; }).indexOf(EN_ ? 'Sleeves' : 'Manches'); blocks[j].rows.splice(q >= 0 ? q + 1 : blocks[j].rows.length, 0, [T.fcut, wd]); break; }
      return;
    }
    blocks.forEach(function (b) { if (!b.rows) return; b.rows = b.rows.filter(function (r) { if (/^(Pince de taille du devant|Front waist dart)/i.test(r[0])) { found = r; return false; } return true; }); });
    if (!found) return;
    var v = parseFloat(String(found[1]).replace(',', '.')); if (!isFinite(v)) return;
    var w = v <= 0 ? T.fcin : v >= (window.SAH_ROBE ? 0.6 : 1) - 0.005 ? T.fdro : T.fmid + ' (' + String(found[1]) + ')';
    for (var i = 0; i < blocks.length; i++) if (blocks[i].rows) { var k = blocks[i].rows.map(function (r) { return r[0]; }).indexOf(EN_ ? 'Sleeves' : 'Manches'); blocks[i].rows.splice(k >= 0 ? k + 1 : blocks[i].rows.length, 0, [T.fcut, w]); break; }
  }
  /* aliasName : pour le lien 2, le nom de l'expéditeur (sinon l'alias en cours) */
  function ficheDownload(aliasName) {
    if (!window.FichePDF) return Promise.reject(new Error('FichePDF'));
    var en = /^en/i.test(document.documentElement.lang || ''), d = new Date();
    var ds = d.toLocaleDateString(en ? 'en-GB' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    var iso = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    var al = aliasName || (window.ALIAS ? window.ALIAS.name() : ''), name = fullName();
    var blocks = ficheBlocks(); cutRow(blocks);
    return Promise.all([sketchJpeg(), window.WZ_SMALLS ? window.WZ_SMALLS() : Promise.resolve([]), loadQR()]).then(function (rs) {
      var img = rs[0], sm = rs[1] || [];
      if (sm.length) {   /* rubrique « Petites pièces » après « Le modèle » : nom, description et dimensions réellement transmises aux modules */
        var C = window.WZ_CFG || {}, LR = window.WZ_LENROWS ? window.WZ_LENROWS() : null, mt = (LR && LR.modelTitle) || (C.model && C.model.title) || T.fmod, at = -1;
        blocks.forEach(function (b, i) { if (b.h === mt && at < 0) at = i + 2; });
        if (at < 0) at = Math.min(2, blocks.length);
        blocks.splice(at, 0, { h: sm.every(function (r) { return /poche|pocket/i.test(r[0]); }) ? T.fpk : T.fsm }, { rows: sm });
      }
      var lk = link(hasMeasures(), al), qr = rs[2] ? qrOf(lk) : null;
      var o = window.FichePDF.make({
        title: name, sub: T.fh + (al ? ' · ' + (EN_ ? T.fm2 + ' ' + al : 'Mesures ' + deN(al)) : '') + ' · ' + T.fd + ' : ' + ds, img: img, blocks: blocks,
        linkLabel: qr ? T.fqr : T.fl, link: lk, qr: qr, notes: T.fn, footer: T.fs, docTitle: name + (al ? ' - ' + al : '')
      });
      download(o.bytes, 'fiche.pdf');   /* le nom est fixé par menu.js : <patron>_<alias>_fiche_<date>.pdf (note 67) */
    });
  }
  function fiche() { ficheDownload().then(function () { toast(T.fdone); }, function () { toast(T.ko); }); }
  function addFicheBtn() {
    if ($('shx-fbox')) return; var dls = document.querySelector('.wz-dls'); if (!dls) return;
    if (!$('shx-css')) { var st = document.createElement('style'); st.id = 'shx-css'; st.textContent = css; document.head.appendChild(st); }
    var bx = document.createElement('div'); bx.className = 'shx-fbox'; bx.id = 'shx-fbox';
    var smallBlk = dls.hasAttribute('data-small');   /* petites pièces : Partager seul, sans fiche récapitulative */
    bx.innerHTML = smallBlk ? '' : '<h3>' + esc(T.ft) + '</h3>';
    function row(btn, txt, extra) { var r = document.createElement('div'); r.className = 'shx-row'; r.appendChild(btn); if (extra) r.appendChild(extra); var p = document.createElement('p'); p.textContent = txt; r.appendChild(p); bx.appendChild(r); }
    var shb = $('cpshare'); if (!shb) { init(); shb = $('cpshare'); }
    if (shb) row(shb, /poches-(simple|soufflets-lateraux|soufflet-central|double-soufflet|passepoilees)\.html/.test(location.pathname) ? T.sh1p : T.sh1);   /* une poche n'a pas de mesures (note 66) */
    if (!smallBlk) { var b = document.createElement('button'); b.type = 'button'; b.id = 'shx-fbtn'; b.textContent = T.fiche; b.addEventListener('click', fiche); row(b, T.sh2); }
    dls.appendChild(bx);   /* Partager et garder une trace : après le téléchargement, l’étalonnage et l’aide à l’impression */
  }

  function init() {
    if ($('cpshare')) return;
    var cs = $('cpset') || $('cpanchor'); if (!cs) return;
    if (!$('shx-css')) { var st = document.createElement('style'); st.id = 'shx-css'; st.textContent = css; document.head.appendChild(st); }
    var b = document.createElement('button'); b.type = 'button'; b.id = 'cpshare'; b.innerHTML = ICON + T.share;
    b.addEventListener('click', open);
    var np = cs.closest('p.note') || cs.parentNode; np.parentNode.insertBefore(b, np);
  }
  window.PARTAGE = { urls: URLS, decode: decode, data: data, link: link };
  function start() {
    if (!$('shx-css')) { var st = document.createElement('style'); st.id = 'shx-css'; st.textContent = css; document.head.appendChild(st); }
    init(); addFicheBtn(); setTimeout(receive, 400); window.addEventListener('hashchange', function () { if (!window.ALIAS) receive(); });
  }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
