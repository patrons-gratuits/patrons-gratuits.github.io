/* Schéma dynamique du béret basque (page de style) : coupe interactive + 4 curseurs (note 86).
   Utilise drawCoupeBeret (coupe-beret.js), tour de tête fixe : 59 cm. */
(function () {
  var host = document.getElementById('beret-coupe-dyn'); if (!host || !window.drawCoupeBeret) return;
  var EN = /^en/i.test(document.documentElement.lang || '');
  var T = 59;
  var L = EN ? { D: 'Beret diameter', H: 'Height', O: 'Offset', B: 'Headband height', alt: 'Cross-section of the Basque beret with the four settings' }
             : { D: 'Diamètre du béret', H: 'Hauteur', O: 'Décalage', B: 'Hauteur du bandeau', alt: 'Coupe du béret basque avec les quatre réglages' };
  function dec(x) { x = String(x); return EN ? x : x.replace('.', ','); }
  var rr = T / (2 * Math.PI);
  var defs = [['D', L.D, 22, 40, 0.5, 28], ['H', L.H, 3, 8, 0.5, 5], ['P', L.O, 0, 80, 1, 40], ['Hb', L.B, 2, 3.5, 0.1, 3]], v = {};
  var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'bcd-s'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', L.alt);
  var f = document.createElement('div'); f.className = 'bcd-f';
  host.appendChild(svg); host.appendChild(f);
  var outs = {};
  function show(k) {
    if (k === 'P') { var R = v.D / 2, d = v.P / 100 * Math.max(0, R - rr); return dec(Math.round(d * 10) / 10) + ' cm'; }
    return dec(v[k]) + ' cm';
  }
  function draw() {
    defs.forEach(function (r) { outs[r[0]].textContent = show(r[0]); });
    drawCoupeBeret(svg, { T: T, D: v.D, H: v.H, P: v.P, Hb: v.Hb }, { lang: EN ? 'en' : 'fr', compact: matchMedia('(max-width:599px)').matches });
  }
  defs.forEach(function (r) {
    v[r[0]] = r[5];
    var l = document.createElement('label');
    l.innerHTML = '<span class="bcd-l"><span>' + r[1] + '</span> <output></output></span><input type="range" min="' + r[2] + '" max="' + r[3] + '" step="' + r[4] + '" value="' + r[5] + '" aria-label="' + r[1] + '">';
    var i = l.querySelector('input'); outs[r[0]] = l.querySelector('output');
    i.addEventListener('input', function () { v[r[0]] = +i.value; draw(); });
    f.appendChild(l);
  });
  matchMedia('(max-width:599px)').addEventListener('change', draw);
  draw();
})();
