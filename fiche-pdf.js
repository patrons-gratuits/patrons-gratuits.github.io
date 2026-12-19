/* Fiche récapitulative en vrai fichier PDF (A4), fabriquée dans le navigateur : même écriture de PDF que le générateur de patrons (pdf.js),
   mêmes polices de base. Une seule fiche pour le bouton « Fiche récapitulative » et pour le lien 2 de partage.
   FichePDF.make({ title, sub, img:{data:Uint8Array(JPEG), w, h}|null, blocks:[{h}|{rows:[[libellé, valeur]]}|{p}], linkLabel, link, notes, footer, docTitle }) → { bytes } */
(function () {
  'use strict';
  var PW = 595.28, PH = 841.89, M = 36, GAP = 16;
  function clean(s) {
    return String(s == null ? '' : s).replace(/\u215b/g, '1/8').replace(/\u215c/g, '3/8').replace(/\u215d/g, '5/8').replace(/\u215e/g, '7/8').replace(/[−‒–—]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/ | /g, ' ')
      .replace(/œ/g, 'oe').replace(/Œ/g, 'Oe').replace(/[✕✖]/g, 'x').replace(/→/g, '->').replace(/…/g, '...')
      .replace(/[^\x20-\x7e\xa0-\xff]/g, '?').replace(/[\\()]/g, '\\$&');
  }
  function raw(s) { return String(s == null ? '' : s).replace(/[\u215b-\u215e]/g, '1/8').replace(/[−‒–—]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/ | /g, ' ').replace(/œ/g, 'oe').replace(/…/g, '...'); }
  var PDF = (typeof window !== 'undefined' && window.PatternPDF) || null;
  function tw(s, size, bold) { var w = PDF && PDF.tw ? PDF.tw(raw(s), size) : String(s).length * size * 0.5; return bold ? w * 1.07 : w; }
  function wrap(s, size, maxw, bold) {
    var out = [], cur = '';
    String(s).split(/\s+/).forEach(function (wd) {
      if (!wd) return; var t = cur ? cur + ' ' + wd : wd;
      if (cur && tw(t, size, bold) > maxw) { out.push(cur); cur = wd; } else cur = t;
    });
    if (cur) out.push(cur); return out.length ? out : [''];
  }
  function bytesOf(str) { var a = new Uint8Array(str.length); for (var i = 0; i < str.length; i++) a[i] = str.charCodeAt(i) & 255; return a; }
  function f2(n) { return (+n).toFixed(2); }

  function make(sp) {
    var pages = [], c = '', y = 0, colX = M, colW = PW - 2 * M, first = true, imgPlaced = false, imgBottom = 0;
    function newPage() { if (c) pages.push(c); c = ''; y = M; colX = M; colW = PW - 2 * M; }
    function T(s, x, yy, size, font, gray) { c += 'BT /' + font + ' ' + f2(size) + ' Tf ' + f2(gray == null ? 0 : gray) + ' g ' + f2(x) + ' ' + f2(PH - yy) + ' Td (' + clean(s) + ') Tj ET\n'; }
    function line(x1, y1, x2, y2, gray, w) { c += f2(gray) + ' G ' + f2(w || 0.5) + ' w ' + f2(x1) + ' ' + f2(PH - y1) + ' m ' + f2(x2) + ' ' + f2(PH - y2) + ' l S\n'; }
    var limit = PH - M - 24;
    var annots = [], qrPlaced = false, annPage = 0;
    function drawQR(q, x0, y0, side) {
      var n = q.n, m = side / n; c += '0 g\n';
      for (var r = 0; r < n; r++) { var row = q.rows[r], k = 0; while (k < n) { if (row.charAt(k) === '1') { var j = k; while (j < n && row.charAt(j) === '1') j++; c += f2(x0 + k * m) + ' ' + f2(PH - (y0 + (r + 1) * m)) + ' ' + f2((j - k) * m + 0.02) + ' ' + f2(m + 0.02) + ' re\n'; k = j; } else k++; } }
      c += 'f\n';
    }
    newPage();
    /* titre et sous-titre */
    T(sp.title, M, y + 18, 20, 'F2', 0.15); y += 18 + 8;
    if (sp.sub) { T(sp.sub, M, y + 8, 10, 'F1', 0.35); y += 8 + 10; }
    y += 8;
    var topY = y;
    /* croquis à gauche, sur la première page */
    var img = sp.img || null;
    if (img) {
      var bw = 178, iw = bw - 12, ih = Math.min(iw * img.h / img.w, 300), ph = ih + 12;
      c += '0.75 G 0.6 w ' + f2(M) + ' ' + f2(PH - topY - ph) + ' ' + f2(bw) + ' ' + f2(ph) + ' re S\n';
      if (iw * img.h / img.w > ih) iw = ih * img.w / img.h;
      c += 'q ' + f2(iw) + ' 0 0 ' + f2(ih) + ' ' + f2(M + (bw - iw) / 2) + ' ' + f2(PH - topY - 6 - ih) + ' cm /Im1 Do Q\n';
      imgBottom = topY + ph; imgPlaced = true;
      if (sp.qr) {   /* note 67 : QR code sous le croquis (rouvre le patron avec les mêmes réglages) ; le lien reste cliquable dans le PDF */
        var qs = 150, qx = M + (bw - qs) / 2, qy = imgBottom + 14;
        drawQR(sp.qr, qx, qy, qs); annots.push([qx, qy, qs, qs, sp.link, pages.length]); qrPlaced = true;
        var ql = wrap(sp.linkLabel, 8, bw - 6, true); ql.forEach(function (t, i) { T(t, M + 3, qy + qs + 12 + i * 10, 8, 'F2', 0.15); });
        imgBottom = qy + qs + 12 + ql.length * 10 + 4;
      }
      colX = M + bw + GAP; colW = PW - M - colX;
    }
    function ensure(h) {
      if (y + h <= limit) return;
      newPage(); first = false;
    }
    (sp.blocks || []).forEach(function (b, bi) {
      if (b.h != null) {
        ensure(40); if (y > topY + 1 && y > M + 1) y += 8;
        T(b.h, colX, y + 11, 11, 'F2', 0.1); line(colX, y + 15, colX + colW, y + 15, 0.55, 0.6); y += 15 + 5;
      } else if (b.rows) {
        b.rows.forEach(function (r) {
          var lw = colW * 0.6, vw = colW * 0.4 - 6, L = wrap(r[0], 9, lw - 6, false), V = wrap(r[1], 9, vw, true), n = Math.max(L.length, V.length), h = n * 10.2 + 2.4;
          ensure(h + 2);
          L.forEach(function (t, i) { T(t, colX, y + 8.6 + i * 10.2, 9, 'F1', 0.2); });
          V.forEach(function (t, i) { T(t, colX + lw, y + 8.6 + i * 10.2, 9, 'F2', 0); });
          y += h; line(colX, y - 1, colX + colW, y - 1, 0.88, 0.4);
        });
      } else if (b.p != null) {
        var L2 = wrap(b.p, 9.5, colW, true); ensure(L2.length * 12 + 6); y += 4;
        L2.forEach(function (t, i) { T(t, colX, y + 9 + i * 12, 9.5, 'F2', 0.1); }); y += L2.length * 12 + 2;
      }
    });
    /* lien pour rouvrir le patron : pleine largeur sous le croquis et les tableaux */
    if (first && imgPlaced) { colX = M; colW = PW - 2 * M; }
    else if (!first) { colX = M; colW = PW - 2 * M; }
    y = Math.max(y, first ? imgBottom : 0) + 12; colX = M; colW = PW - 2 * M;
    if (sp.qr && !qrPlaced) {
      var qs2 = 110, bh2 = qs2 + 16; ensure(bh2);
      drawQR(sp.qr, M + 8, y + 8, qs2); annots.push([M + 8, y + 8, qs2, qs2, sp.link, pages.length]);
      wrap(sp.linkLabel, 9, colW - qs2 - 40, true).forEach(function (t, i) { T(t, M + qs2 + 24, y + 30 + i * 12, 9, 'F2', 0.15); });
      y += bh2 + 10;
    } else if (sp.link && !sp.qr) {
      var cw = 4.2, per = Math.floor((colW - 14) / cw), ls = []; for (var i = 0; i < sp.link.length; i += per) ls.push(sp.link.slice(i, i + per));
      var bh = 12 + 11 + ls.length * 8.6 + 6; ensure(bh);
      c += '0.55 G 0.6 w [3 2] 0 d ' + f2(M) + ' ' + f2(PH - y - bh) + ' ' + f2(colW) + ' ' + f2(bh) + ' re S [] 0 d\n';
      T(sp.linkLabel, M + 7, y + 14, 8, 'F2', 0.1);
      ls.forEach(function (t, k) { T(t, M + 7, y + 26 + k * 8.6, 7, 'F3', 0.15); });
      y += bh + 10;
    }
    if (sp.notes) {   /* note 67 : dernière page = page de notes, remplie de lignes */
      newPage(); first = false;
      T(sp.notes, M, y + 16, 16, 'F2', 0.1); y += 30;
      for (y += 14; y < limit; y += 24) line(M, y, PW - M, y, 0.72, 0.5);
    }
    /* pied de page sur chaque page */
    pages.push(c);
    var foot = sp.footer || '';
    pages = pages.map(function (pc) { return pc + 'BT /F1 8 Tf 0.4 g ' + f2((PW - tw(foot, 8)) / 2) + ' ' + f2(24) + ' Td (' + clean(foot) + ') Tj ET\n'; });

    /* assemblage du fichier */
    var parts = [], len = 0, offs = [];
    function emit(x) { var b = typeof x === 'string' ? bytesOf(x) : x; parts.push(b); len += b.length; }
    emit('%PDF-1.4\n%\xe2\xe3\xcf\xd3\n');
    function obj(i, body) { offs[i] = len; emit(i + ' 0 obj\n' + body + '\nendobj\n'); }
    var n = pages.length, hasImg = !!img, base = hasImg ? 7 : 6;   /* 1 catalogue, 2 pages, 3-5 polices, 6 image, puis pages */
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Count ' + n + ' /Kids [' + pages.map(function (_, i) { return (base + 2 * i) + ' 0 R'; }).join(' ') + '] >>');
    obj(3, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
    obj(4, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    obj(5, '<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>');
    if (hasImg) {
      offs[6] = len; emit('6 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + img.w + ' /Height ' + img.h + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + img.data.length + ' >>\nstream\n'); emit(img.data); emit('\nendstream\nendobj\n');
    }
    function annotStr(i) { var a = annots.filter(function (z) { return z[5] === i; }); if (!a.length) return ''; return ' /Annots [' + a.map(function (z) { return '<< /Type /Annot /Subtype /Link /Rect [' + f2(z[0]) + ' ' + f2(PH - z[1] - z[3]) + ' ' + f2(z[0] + z[2]) + ' ' + f2(PH - z[1]) + '] /Border [0 0 0] /A << /S /URI /URI (' + clean(z[4]) + ') >> >>'; }).join(' ') + ']'; }
    pages.forEach(function (pc, i) {
      obj(base + 2 * i, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + f2(PW) + ' ' + f2(PH) + '] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >>' + (hasImg && i === 0 ? ' /XObject << /Im1 6 0 R >>' : '') + ' >>' + annotStr(i) + ' /Contents ' + (base + 2 * i + 1) + ' 0 R >>');
      obj(base + 2 * i + 1, '<< /Length ' + pc.length + ' >>\nstream\n' + pc + 'endstream');
    });
    var total = base + 2 * n, xr = len, x = 'xref\n0 ' + total + '\n0000000000 65535 f \n';
    for (var j = 1; j < total; j++) x += String(offs[j]).padStart(10, '0') + ' 00000 n \n';
    emit(x + 'trailer\n<< /Size ' + total + ' /Root 1 0 R /Info << /Title (' + clean(sp.docTitle || sp.title) + ') >> >>\nstartxref\n' + xr + '\n%%EOF\n');
    var out = new Uint8Array(len), o = 0; parts.forEach(function (b) { out.set(b, o); o += b.length; });
    return { bytes: out, pages: n };
  }
  window.FichePDF = { make: make };
})();
