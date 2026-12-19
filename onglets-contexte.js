/* Onglets des pages d'aide (mesures, options, couture, style) : garde le contexte « femme » ou « robe ».
   Le contexte arrive par ?coupe=femme|robe (comme pour la page des mesures) ; l'onglet « Créer » et les autres
   onglets ramènent alors au bon patron (note 62). Aucun texte ici : le même fichier sert en français et en anglais. */
(function () {
  var tabs = document.querySelector('.tabs');
  if (!tabs) return;
  var links = [].slice.call(tabs.querySelectorAll('a'));
  if (links.length < 2) return;
  var page = (location.pathname.split('/').pop() || '').replace(/\.html$/, '');
  var ctx0 = null;
  try { var m = location.search.match(/[?&]coupe=(femme|robe|doublee)/); if (m) ctx0 = m[1]; } catch (e) {}
  var hash = location.hash || '';
  var FAM = /^(saharienne-|bermuda-|guide-style-saharienne)/;

  function family(ctx) {
    if (ctx === 'robe' || page === 'robe-saharienne-couture' || /^#(robe|dress)/.test(hash)) return 'r';
    if (/^bermuda/.test(page) || /^#bermuda/.test(hash)) return 'b';
    return 's';
  }
  function creer(ctx) {
    var f = family(ctx);
    if (f === 'r') return 'robe-saharienne.html';
    if (f === 'b') return ctx === 'femme' ? 'bermuda-femme.html' : 'bermuda-homme.html';
    if (ctx === 'femme') return 'saharienne-femme.html';
    if (ctx === 'doublee') return 'saharienne-doublee.html';
    return /doublee/.test(page) ? 'saharienne-doublee.html' : 'saharienne.html';
  }
  function apply(ctx) {
    links.forEach(function (a, i) {
      if (i === 0) { a.setAttribute('href', creer(ctx)); return; }
      var h = a.getAttribute('href') || '';
      var hs = h.indexOf('#'), tail = hs >= 0 ? h.slice(hs) : '', base = hs >= 0 ? h.slice(0, hs) : h;
      base = base.replace(/\?.*$/, '');
      if (ctx && FAM.test(base)) base += '?coupe=' + ctx;
      a.setAttribute('href', base + tail);
    });
    var g = document.getElementById('gcta');
    if (g && family(ctx) === 'r') g.setAttribute('href', 'robe-saharienne.html');
  }
  apply(ctx0);
  var bar = document.querySelector('.gsel:not(.st)');
  if (bar) bar.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || !b.dataset.g) return;
    apply(b.dataset.g === 'f' ? (ctx0 === 'robe' ? 'robe' : 'femme') : (ctx0 === 'doublee' ? 'doublee' : null));
  });
})();
