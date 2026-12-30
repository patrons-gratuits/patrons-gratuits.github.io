/* Envoi d'une photo de réalisation par e-mail prérempli (FR/EN), avec solution de secours. */
(function () {
  var en = (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  var T = en ? {
    subject: 'My finished garment',
    body: [
      'Hello,', '',
      'Please find attached a photo of my finished garment.', '',
      'Pattern: (e.g. women’s safari jacket, Béa dress, bellows pocket…)',
      'Caption: my first name / this pseudonym: … / no name (keep your choice)', '',
      'By sending this message, I authorise the publication of this photo on patrons-gratuits.fr only, on the following conditions:',
      '– I took the photo, or I have the photographer’s permission;',
      '– the people visible in the photo agree to appear in it (for a child, with the parents’ consent);',
      '– the photo may be cropped and resized, and its hidden data (location, device) will be removed;',
      '– I can ask for it to be removed at any time, by simple e-mail.'
    ],
    hint: 'Remember to attach your photo.',
    fb: 'If your e-mail program did not open, send the message below to this address, with your photo attached:',
    to: 'Address', obj: 'Subject', copy: 'Copy the text', done: 'Copied', close: 'Close'
  } : {
    subject: 'Ma réalisation',
    body: [
      'Bonjour,', '',
      'Je vous envoie en pièce jointe la photo de ma réalisation.', '',
      'Modèle\u00a0: (ex. saharienne femme, robe Béa, poche à soufflet…)',
      'Légende souhaitée\u00a0: mon prénom / le pseudonyme suivant\u00a0: … / sans nom (gardez votre choix)', '',
      'En envoyant ce message, j’autorise la publication de cette photo sur patrons-gratuits.fr uniquement, aux conditions suivantes\u00a0:',
      '– je suis l’auteur de la photo, ou j’ai l’accord de son auteur\u00a0;',
      '– les personnes visibles sur la photo sont d’accord pour y figurer (pour un enfant, avec l’accord de ses parents)\u00a0;',
      '– la photo peut être recadrée et réduite, et ses données cachées (lieu, appareil) seront supprimées\u00a0;',
      '– je peux demander son retrait à tout moment, par simple e-mail.'
    ],
    hint: 'Pensez à joindre votre photo.',
    fb: 'Si votre messagerie ne s’est pas ouverte, envoyez le message ci-dessous à cette adresse, avec votre photo en pièce jointe\u00a0:',
    to: 'Adresse', obj: 'Objet', copy: 'Copier le texte', done: 'Copié', close: 'Fermer'
  };
  /* « Proposer un patron » (note 31) */
  var TP = en ? {
    subject: 'Pattern proposal',
    body: [
      'Hello,', '',
      'I would like to propose a pattern for patrons-gratuits.fr.', '',
      'Design (type of garment, name):',
      'What I am sending (Seamly2D or Valentina file, PDF, sketch, idea…):',
      'A few words about the design:', '',
      'I confirm:',
      '– that this pattern is my own creation, not a copy or adaptation of a commercial pattern;',
      '– that I agree to its free publication under the site’s licence (CC BY-NC 4.0), if it is selected.', '',
      'I would like to be credited as: name / pseudonym / not at all (delete as appropriate)', '',
      'Don’t forget to attach your files.'
    ],
    hint: 'Remember to attach your files.',
    fb: 'If your e-mail program did not open, send the message below to this address, with your files attached:'
  } : {
    subject: 'Proposition de patron',
    body: [
      'Bonjour,', '',
      'Je vous propose un patron pour patrons-gratuits.fr.', '',
      'Modèle (type de vêtement, nom)\u00a0:',
      'Ce que j’envoie (fichier Seamly2D ou Valentina, PDF, croquis, idée…)\u00a0:',
      'Quelques mots sur le modèle\u00a0:', '',
      'Je confirme\u00a0:',
      '– que ce patron est ma création, et non la copie ou l’adaptation d’un patron du commerce\u00a0;',
      '– que j’accepte sa publication gratuite sous la licence du site (CC BY-NC 4.0), s’il est retenu.', '',
      'Je souhaite être cité(e)\u00a0: nom / pseudonyme / pas du tout (rayer)', '',
      'N’oubliez pas de joindre vos fichiers.'
    ],
    hint: 'Pensez à joindre vos fichiers.',
    fb: 'Si votre messagerie ne s’est pas ouverte, envoyez le message ci-dessous à cette adresse, avec vos fichiers en pièce jointe\u00a0:'
  };
  ['to', 'obj', 'copy', 'done', 'close'].forEach(function (k) { TP[k] = T[k]; });
  var addr = ['contact', 'patrons-gratuits.fr'].join(String.fromCharCode(64));
  function mk(T) {
    var text = T.body.join('\n');
    return { T: T, text: text, href: 'mailto:' + addr + '?subject=' + encodeURIComponent(T.subject) + '&body=' + encodeURIComponent(text.replace(/\n/g, '\r\n')) };
  }
  var K = { photo: mk(T), proposal: mk(TP) };

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }

  function panel(k) {
    var T = k.T, text = k.text;
    var p = el('div', 'photo-fb');
    p.setAttribute('role', 'region');
    p.appendChild(el('p', 'photo-hint', T.hint));
    p.appendChild(el('p', '', T.fb));
    var l1 = el('p', 'photo-line'); l1.appendChild(el('b', '', T.to + ' : ')); l1.appendChild(el('span', 'photo-sel', addr)); p.appendChild(l1);
    var l2 = el('p', 'photo-line'); l2.appendChild(el('b', '', T.obj + ' : ')); l2.appendChild(el('span', 'photo-sel', T.subject)); p.appendChild(l2);
    var ta = el('textarea', 'photo-msg'); ta.readOnly = true; ta.rows = 12; ta.value = text; ta.setAttribute('aria-label', T.obj + ' : ' + T.subject); p.appendChild(ta);
    var row = el('p', 'photo-row');
    var b = el('button', 'photo-copy', T.copy); b.type = 'button';
    var c = el('button', 'photo-close', T.close); c.type = 'button';
    b.onclick = function () {
      var full = T.obj + ' : ' + T.subject + '\n\n' + text;
      function fallback() { ta.focus(); ta.select(); try { document.execCommand('copy'); } catch (e) {} }
      function ok() { b.textContent = T.done; setTimeout(function () { b.textContent = T.copy; }, 2000); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(full).then(ok, function () { fallback(); ok(); });
      } else { fallback(); ok(); }
    };
    c.onclick = function () { p.remove(); };
    row.appendChild(b); row.appendChild(c); p.appendChild(row);
    return p;
  }

  function open(kind, a, go) {
    var k = K[kind];
    var old = document.querySelector('.photo-fb');
    if (old) old.remove();
    var host = a.closest('p') || a.closest('.gal') || a;
    var anchor = a.closest('.gal') || host;
    if (a.closest('footer')) anchor = a.closest('footer').previousElementSibling || a.closest('footer');
    anchor.parentNode.insertBefore(panel(k), anchor.nextSibling);
    if (go) location.href = k.href;
  }
  window.PG_MAIL = { open: open };

  function init() {
    [['a[data-photo]', 'photo'], ['a[data-proposal]', 'proposal']].forEach(function (q) {
      var links = document.querySelectorAll(q[0]);
      for (var i = 0; i < links.length; i++) (function (a) {
        a.href = K[q[1]].href;
        a.addEventListener('click', function () { open(q[1], a, false); });
      })(links[i]);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
