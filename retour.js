/* Petite pièce ouverte depuis un grand patron (paramètre d'adresse « from ») :
   1. lien « ← Retour à … » en haut de page ;
   2. les réglages modifiés sur cette page sont gardés (par navigateur) et repris à la prochaine ouverture depuis le patron,
      y compris pour le PDF des petites pièces de l'étape Impression. */
(function () {
  var q = new URLSearchParams(location.search), f = q.get('from');
  var EN = /^en/i.test(document.documentElement.lang || '');
  var M = {
    'saharienne': ['saharienne.html', 'la saharienne', 'the safari jacket'],
    'saharienne-doublee': ['saharienne-doublee.html', 'la saharienne doublée', 'the lined safari jacket'],
    'saharienne-femme': ['saharienne-femme.html', 'la saharienne femme', 'the women’s safari jacket'],
    'robe-saharienne': ['robe-saharienne.html', 'la robe saharienne', 'the safari dress'],
    'robe-bea': ['robe-bea.html', 'la robe Béa', 'the Béa dress'],
    'bermuda-homme': ['bermuda-homme.html', 'le bermuda homme', 'the men’s Bermuda shorts'],
    'bermuda-femme': ['bermuda-femme.html', 'le bermuda femme', 'the women’s Bermuda shorts']
  };
  var m = M[f]; if (!m) return;

  /* --- réglages repris --- */
  var qq = new URLSearchParams(location.search); qq.delete('from'); qq.sort();
  var KEY = 'pgr:' + location.pathname.replace(/^.*\//, '') + '?' + qq.toString();
  var SKIP = /^(v_seam|seam|un|unit)/;
  function val(e) { return (e.type === 'checkbox' || e.type === 'radio') ? (e.checked ? '1' : '0') : e.value; }
  var saved = null; try { saved = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (x) { }
  function fire(e) { ['input', 'change'].forEach(function (t) { e.dispatchEvent(new Event(t, { bubbles: true })); }); }
  function apply() {
    if (!saved) return;
    Object.keys(saved).forEach(function (id) {
      var e = document.getElementById(id); if (!e || val(e) === saved[id]) return;
      if (e.type === 'checkbox' || e.type === 'radio') e.checked = saved[id] === '1'; else e.value = saved[id];
      fire(e);
    });
  }
  apply(); window.addEventListener('load', function () { apply(); setTimeout(apply, 300); });
  /* on ne retient que ce que le visiteur a lui-même modifié */
  function save(ev) {
    var e = ev.target; if (!ev.isTrusted || !e || !e.id || SKIP.test(e.id) || !/^(INPUT|SELECT|TEXTAREA)$/.test(e.tagName) || e.type === 'button' || e.type === 'file') return;
    saved = saved || {}; saved[e.id] = val(e);
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (x) { }
  }
  document.addEventListener('change', save, true);
  document.addEventListener('input', save, true);

  /* --- lien de retour --- */
  var main = document.querySelector('main'); if (!main) return;
  var p = document.createElement('p'); p.className = 'wz-back';
  var a = document.createElement('a'); a.href = m[0]; a.textContent = (EN ? '← Back to ' : '← Retour à ') + (EN ? m[2] : m[1]);
  a.addEventListener('click', function (e) {
    try {
      if (window.opener && !window.opener.closed) {
        e.preventDefault(); window.opener.focus(); window.close();
        setTimeout(function () { location.href = m[0]; }, 400);
      }
    } catch (x) { }
  });
  p.appendChild(a); main.insertBefore(p, main.firstChild);
})();
