/* jeu-petites-pieces.js — « On joue » : aperçu dynamique dans les guides Options (pattes de manches, épaulettes).
   Réutilise PatteVue / EpauletteVue (mêmes dessins que la page Créer). Longueur fixe, curseurs sans unités.
   Conteneur : <div id="jeu-pp" data-piece="patte|epaulette"></div> ; charger patte-vue.js ou epaulette-vue.js avant. */
(function () {
  var host = document.getElementById('jeu-pp'); if (!host) return;
  var en = /^en/.test(document.documentElement.lang || '');
  var piece = host.getAttribute('data-piece') || 'patte';
  var T = en ? {
    forme: 'Shape', manche: 'Sleeve', longue: 'Long sleeve', courte: 'Short sleeve',
    droite: 'Straight', biseautee: 'Bevelled', arrondie: 'Rounded', trapeze: 'Trapezoid', double: 'Double',
    lD: 'Width at the seam', lF: 'Width at the button', lE: 'Width at the shoulder', lC: 'Width at the collar',
    arr: 'Amount of rounding', bis: 'Bevel length', pte: 'Tip shape',
    narrow: 'narrow', wide: 'wide', light: 'slight', strong: 'pronounced', short: 'short', long: 'long', point: 'pointed', flat: 'flat'
  } : {
    forme: 'Forme', manche: 'Manche', longue: 'Manche longue', courte: 'Manche courte',
    droite: 'Droite', biseautee: 'Biseautée', arrondie: 'Arrondie', trapeze: 'Trapèze', double: 'Double',
    lD: 'Largeur côté couture', lF: 'Largeur côté bouton', lE: 'Largeur côté épaule', lC: 'Largeur côté col',
    arr: 'Importance de l’arrondi', bis: 'Longueur du biseau', pte: 'Forme de l’extrémité',
    narrow: 'étroite', wide: 'large', light: 'léger', strong: 'prononcé', short: 'court', long: 'long', point: 'pointue', flat: 'droite'
  };
  var P = piece === 'patte' ? {
    formes: ['droite', 'biseautee', 'arrondie'], pal: { droite: 'terre', biseautee: 'bleu', arrondie: 'terre' }, L: 10,
    w1: ['lD', 2.5, 6, 5], w2: ['lF', 2.5, 6, 4]
  } : {
    formes: ['trapeze', 'arrondie', 'biseautee', 'double'], pal: { trapeze: 'bleu', arrondie: 'terre', biseautee: 'bleu', double: 'terre' }, L: 12, LE: 16.65,
    w1: ['lE', 3, 7, 4.5], w2: ['lC', 3, 7, 4.5]
  };
  var st = { forme: P.formes[0], w1: P.w1[3], w2: P.w2[3], arr: 2, bis: 2.5, pte: 0.5 };

  function pills(name, vals, labels) {
    var d = document.createElement('div'); d.className = 'jeu-pills'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', T[name]);
    vals.forEach(function (v, i) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = labels[i]; b.setAttribute('aria-pressed', st[name] === v ? 'true' : 'false');
      b.addEventListener('click', function () { st[name] = v; d.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); draw(); });
      d.appendChild(b);
    });
    return d;
  }
  function slider(key, label, min, max, step, lo, hi) {
    var l = document.createElement('label'); l.className = 'jeu-sl'; l.setAttribute('data-k', key);
    l.innerHTML = '<span class="jeu-t">' + label + '</span><span class="jeu-r"><small>' + lo + '</small><input type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + st[key] + '"><small>' + hi + '</small></span>';
    l.querySelector('input').addEventListener('input', function (e) { st[key] = +e.target.value; draw(); });
    return l;
  }
  /* curseur vertical (épaulettes) : « large » en haut, « étroite » en bas, sans titre visible (aria-label) */
  function vslider(key, label, min, max, step, hi, lo) {
    var d = document.createElement('div'); d.className = 'jeu-v'; d.setAttribute('data-k', key);
    d.innerHTML = '<small>' + hi + '</small><input type="range" aria-label="' + label + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + st[key] + '"><small>' + lo + '</small>';
    d.querySelector('input').addEventListener('input', function (e) { st[key] = +e.target.value; draw(); });
    return d;
  }
  function mk(lab) { var v = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); v.setAttribute('class', 'jeu-svg'); v.setAttribute('role', 'img'); v.setAttribute('aria-label', lab); return v; }
  var A = en ? {
    ep: 'Interactive diagram: epaulette placed on the shoulder, between the sleeve and the collar',
    pl: 'Interactive diagram: sleeve tab on a long sleeve', pc: 'Interactive diagram: sleeve tab on a short sleeve'
  } : {
    ep: 'Schéma interactif\u00a0: épaulette posée sur l’épaule, entre la manche et le col',
    pl: 'Schéma interactif\u00a0: patte de manche sur une manche longue', pc: 'Schéma interactif\u00a0: patte de manche sur une manche courte'
  };
  var svg = mk(piece === 'patte' ? A.pl : A.ep), svg2 = piece === 'patte' ? mk(A.pc) : null;   /* pattes : manche longue et manche courte côte à côte */
  var duo = document.createElement('div'); duo.className = svg2 ? 'jeu-duo' : 'jeu-solo'; duo.appendChild(svg); if (svg2) duo.appendChild(svg2);
  var top = document.createElement('div'); top.className = 'jeu-top';
  top.appendChild(pills('forme', P.formes, P.formes.map(function (f) { return T[f]; })));
  var ctl = document.createElement('div'); ctl.className = 'jeu-ctl' + (piece === 'patte' ? ' jeu-narrow' : '');
  if (piece === 'patte') {   /* pattes : les deux largeurs l'une au-dessus de l'autre, centrées sous les deux manches */
    ctl.appendChild(slider('w1', T[P.w1[0]], P.w1[1], P.w1[2], 0.1, T.narrow, T.wide));
    ctl.appendChild(slider('w2', T[P.w2[0]], P.w2[1], P.w2[2], 0.1, T.narrow, T.wide));
  } else {                   /* épaulettes : largeur côté épaule à gauche, côté col à droite, verticales */
    var stage = document.createElement('div'); stage.className = 'jeu-stage';
    stage.appendChild(vslider('w1', T[P.w1[0]], P.w1[1], P.w1[2], 0.1, T.wide, T.narrow)); stage.appendChild(svg);
    stage.appendChild(vslider('w2', T[P.w2[0]], P.w2[1], P.w2[2], 0.1, T.wide, T.narrow));
    duo = stage;
  }
  ctl.appendChild(slider('arr', T.arr, 0.5, 4, 0.1, T.light, T.strong));
  ctl.appendChild(slider('bis', T.bis, 0.5, 4, 0.1, T.short, T.long));
  ctl.appendChild(slider('pte', T.pte, 0, 1, 0.05, T.point, T.flat));
  host.appendChild(top); host.appendChild(duo); host.appendChild(ctl);

  function draw() {
    ctl.querySelectorAll('.jeu-sl').forEach(function (l) {
      var k = l.getAttribute('data-k'), on = k === 'w1' || k === 'w2' || (k === 'arr' && st.forme === 'arrondie') || ((k === 'bis' || k === 'pte') && st.forme === 'biseautee');
      l.hidden = !on;
    });
    if (piece === 'patte') {
      var o = { forme: st.forme, en: en, L: P.L, lD: st.w1, lF: st.w2, arrondi: st.arr / P.L, biseau: st.bis / P.L, pointe: st.pte, pal: P.pal[st.forme] };
      window.PatteVue.draw(svg, Object.assign({}, o, { manche: 'longue' }));
      window.PatteVue.draw(svg2, Object.assign({}, o, { manche: 'courte' }));
    } else {
      window.EpauletteVue.draw(svg, { forme: st.forme, en: en, LE: P.LE, L: P.L, lE: st.w1, lC: st.w2, arrondi: st.arr / P.L, biseau: st.bis / P.L, pointe: st.pte, pal: P.pal[st.forme] });
    }
  }
  draw();
})();
