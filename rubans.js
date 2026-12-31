/* note 96 : pages rubans — adresse e-mail construite à l'affichage (jamais écrite en clair dans le HTML)
   + bandeau de proposition de langue vers la page jumelle (même clé « langbar_off » que sur les autres pages). */
(function () {
  var U = ['contact', 'patrons-gratuits.fr'].join(String.fromCharCode(64));
  document.querySelectorAll('a.mel').forEach(function (a) { a.href = 'mailto:' + U; a.textContent = U; });
  try {
    var d = document, k = 'langbar_off'; if (localStorage.getItem(k)) return;
    var en = /^en/i.test(d.documentElement.lang || '');
    var l = ((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
    if (l.indexOf(en ? 'fr' : 'en') !== 0) return;
    var alt = d.querySelector('link[rel="alternate"][hreflang="' + (en ? 'fr' : 'en') + '"]'); if (!alt) return;
    var href = alt.getAttribute('href').replace(/^https:\/\/patrons-gratuits\.fr/, '');
    var b = d.createElement('div'); b.id = 'langbar';
    var s = d.createElement('span'); s.textContent = en ? 'Ce site est aussi disponible en français.' : 'This site is also available in English.';
    var a = d.createElement('a'); a.href = href; a.setAttribute('hreflang', en ? 'fr' : 'en'); a.textContent = en ? 'Passer en français' : 'Switch to English';
    var x = d.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', en ? 'Fermer' : 'Close'); x.textContent = '×';
    x.onclick = function () { try { localStorage.setItem(k, 1); } catch (e) {} b.remove(); };
    a.onclick = function () { try { localStorage.setItem(k, 1); } catch (e) {} };
    b.appendChild(s); b.appendChild(a); b.appendChild(x); d.body.insertBefore(b, d.body.firstChild);
  } catch (e) {}
})();
