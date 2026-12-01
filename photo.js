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
      'Modèle : (ex. saharienne femme, robe Béa, poche à soufflet…)',
      'Légende souhaitée : mon prénom / le pseudonyme suivant : … / sans nom (gardez votre choix)', '',
      'En envoyant ce message, j’autorise la publication de cette photo sur patrons-gratuits.fr uniquement, aux conditions suivantes :',
      '– je suis l’auteur de la photo, ou j’ai l’accord de son auteur ;',
      '– les personnes visibles sur la photo sont d’accord pour y figurer (pour un enfant, avec l’accord de ses parents) ;',
      '– la photo peut être recadrée et réduite, et ses données cachées (lieu, appareil) seront supprimées ;',
      '– je peux demander son retrait à tout moment, par simple e-mail.'
    ],
    hint: 'Pensez à joindre votre photo.',
    fb: 'Si votre messagerie ne s’est pas ouverte, envoyez le message ci-dessous à cette adresse, avec votre photo en pièce jointe :',
    to: 'Adresse', obj: 'Objet', copy: 'Copier le texte', done: 'Copié', close: 'Fermer'
  };
  var addr = ['contact', 'patrons-gratuits.fr'].join(String.fromCharCode(64));
  var text = T.body.join('\n');
  var href = 'mailto:' + addr + '?subject=' + encodeURIComponent(T.subject) + '&body=' + encodeURIComponent(text.replace(/\n/g, '\r\n'));

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }

  function panel() {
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

  function init() {
    var links = document.querySelectorAll('a[data-photo]');
    for (var i = 0; i < links.length; i++) (function (a) {
      a.href = href;
      a.addEventListener('click', function () {
        var old = document.querySelector('.photo-fb');
        if (old) old.remove();
        var host = a.closest('p') || a.closest('.gal') || a;
        var anchor = a.closest('.gal') || host;
        anchor.parentNode.insertBefore(panel(), anchor.nextSibling);
      });
    })(links[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
