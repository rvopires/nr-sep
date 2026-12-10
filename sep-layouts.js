/* Layouts próprios do NR 10 SEP — camada por cima do motor (question-screen.js).
   Mesmo conteúdo da tela original; só muda o desenho, para não repetir sempre o mesmo cartão.
   Telas de imagem alternam: palco → faixa → vitrine. Telas de duas fotos (duo) alternam: abas → dupla → zigue-zague.
   Imagens sempre inteiras: a moldura segue o formato real da foto (--ar gravado aqui). */
(function () {
  var QS = window.QuestionScreen, S = window.QUESTION_SCREEN_SESSION;
  if (!QS || !S) return;

  var IMG_V = ['palco', 'faixa', 'vitrine'], DUO_V = ['abas', 'dupla', 'zigue'];
  var plano = {}, modDe = {}, nImg = 0, nDuo = 0;
  (S.modules || []).forEach(function (m) {
    (m.screens || []).forEach(function (s) {
      modDe[s.id] = m.id;
      if (s.type === 'image' && !s.layout) plano[s.id] = { tipo: 'img', v: IMG_V[nImg++ % 3] };
      else if (s.type === 'content' && s.layout === 'duo') plano[s.id] = { tipo: 'duo', v: DUO_V[nDuo++ % 3] };
      else if (s.type === 'image' && s.fotos && (s.layout === 'galeria' || s.layout === 'sensivel')) plano[s.id] = { tipo: 'gal', v: s.layout };
    });
  });

  var ZOOM = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6" fill="none" stroke="currentColor" stroke-width="2.2"></circle><path d="M15.5 15.5L21 21" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"></path></svg>';
  function esc(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* frases e itens separados por ";" viram tópicos; "1 - Seja paciente" perde o número (a lista já numera) */
  function topicos(texto) {
    var frases = String(texto || '').replace(/\s+/g, ' ').trim().split(/(?<=[.!?;])\s+(?=[A-ZÀ-Ú0-9“"])/);
    var out = [];
    frases.forEach(function (f) {
      f.split(/;\s+/).forEach(function (p) {
        p = p.trim().replace(/^\d+\s*[-–)]\s*/, '').replace(/;$/, '');
        if (p) out.push(p);
      });
    });
    return out;
  }

  function foto(src, alt, extra) {
    return '<figure class="sp-foto' + (extra ? ' ' + extra : '') + '"><img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="eager" decoding="async">' +
      '<button type="button" class="qs-zoom-btn sp-zoom" data-qs-zoom="' + esc(src) + '" aria-label="Ampliar imagem">' + ZOOM + '</button></figure>';
  }
  /* cada moldura ganha o formato da foto; a tela inteira ganha o formato da primeira (para a faixa decidir) */
  function formatos(root) {
    root.querySelectorAll('.sp-foto img').forEach(function (img) {
      function ok() {
        if (!img.naturalWidth) return;
        var ar = img.naturalWidth / img.naturalHeight;
        img.closest('.sp-foto').style.setProperty('--ar', ar.toFixed(4));
        var sp = img.closest('.sp');
        if (sp && !sp.style.getPropertyValue('--ar')) {
          sp.style.setProperty('--ar', ar.toFixed(4));
          sp.classList.toggle('is-deitada', ar > 1.35);
          sp.classList.toggle('is-em-pe', ar < .95);
          /* faixa só funciona com foto deitada; foto em pé vira vitrine */
          if (sp.getAttribute('data-v') === 'faixa' && ar < 1.2) sp.setAttribute('data-v', 'vitrine');
        }
      }
      if (img.complete) ok(); else img.addEventListener('load', ok, { once: true });
    });
  }

  function kicker(d) { return '<span class="sp-kicker"><i></i>Módulo ' + esc(modDe[d.id]) + ' · Conteúdo</span>'; }

  function telaImagem(root, d, v) {
    /* "Trabalho em equipe: 1 - Seja paciente" → sem repetir o título na lista */
    var corpo = String(d.body || ''), dois = corpo.indexOf(':');
    if (dois > 0 && dois < 60 && String(d.title || '').toLowerCase().indexOf(corpo.slice(0, dois).toLowerCase().trim()) === 0) corpo = corpo.slice(dois + 1);
    var lis = topicos(corpo).map(function (t, i) { return '<li style="--i:' + i + '"><span>' + esc(t) + '</span></li>'; }).join('');
    root.innerHTML = '<div class="sp sp-img" data-v="' + v + '">' +
      '<div class="sp-palco sp-caixa">' + foto(d.image, d.imageAlt || d.title) + '</div>' +
      '<div class="sp-texto">' + kicker(d) + '<h2 class="qs-title sp-titulo">' + esc(d.title) + '</h2>' +
      '<ol class="sp-topicos">' + lis + '</ol></div></div>';
  }

  function telaDuo(root, d, v) {
    var cards = d.cards || [];
    var alerta = (d.items || []).map(function (it) {
      return '<p class="sp-alerta"><span aria-hidden="true">' + esc(it.icon || '⚠️') + '</span><b>' + esc(String(it.title || '').replace(/^Faixa de regra:\s*[“"]?/, '')) + '</b>' + (it.text ? ' ' + esc(it.text) : '') + '</p>';
    }).join('');
    var head = '<header class="sp-head">' + kicker(d) + '<h2 class="qs-title sp-titulo">' + esc(d.title) + '</h2></header>';
    var html;
    if (v === 'abas') {
      var abas = cards.map(function (c, i) {
        return '<button type="button" class="sp-aba' + (i === 0 ? ' is-on' : '') + '" data-sp-aba="' + i + '" aria-pressed="' + (i === 0) + '">' +
          '<span class="sp-num">0' + (i + 1) + '</span><span class="sp-aba-txt"><b>' + esc(c.title) + '</b><small>' + esc(c.body) + '</small></span></button>';
      }).join('');
      var fotos = cards.map(function (c, i) { return foto((c.thumbs || [])[0], c.title, i === 0 ? 'is-on' : ''); }).join('');
      html = '<div class="sp-col">' + head + '<div class="sp-abas" role="group" aria-label="Tópicos">' + abas + '</div>' + alerta + '</div>' +
        '<div class="sp-visor sp-caixa">' + fotos + '<div class="sp-dots" aria-hidden="true">' + cards.map(function (c, i) { return '<i' + (i === 0 ? ' class="is-on"' : '') + '></i>'; }).join('') + '</div></div>';
    } else if (v === 'dupla') {
      html = head + '<div class="sp-par">' + cards.map(function (c, i) {
        return '<article class="sp-cartao" style="--i:' + i + '"><div class="sp-caixa">' + foto((c.thumbs || [])[0], c.title) + '</div>' +
          '<div class="sp-cartao-txt"><span class="sp-num">0' + (i + 1) + '</span><h3>' + esc(c.title) + '</h3><p>' + esc(c.body) + '</p></div></article>';
      }).join('') + '</div>' + alerta;
    } else {
      html = head + '<div class="sp-zz">' + cards.map(function (c, i) {
        return '<div class="sp-zz-linha" style="--i:' + i + '"><div class="sp-caixa">' + foto((c.thumbs || [])[0], c.title) + '</div>' +
          '<div class="sp-zz-txt"><span class="sp-num">0' + (i + 1) + '</span><h3>' + esc(c.title) + '</h3><p>' + esc(c.body) + '</p></div></div>';
      }).join('') + '</div>' + alerta;
    }
    root.innerHTML = '<div class="sp sp-duo" data-v="' + v + '">' + html + '</div>';

    if (v === 'abas') {
      var sp = root.querySelector('.sp'), timer = null, mexeu = false;
      function ir(n) {
        sp.querySelectorAll('[data-sp-aba]').forEach(function (b, i) { b.classList.toggle('is-on', i === n); b.setAttribute('aria-pressed', i === n); });
        sp.querySelectorAll('.sp-visor .sp-foto').forEach(function (f, i) { f.classList.toggle('is-on', i === n); });
        sp.querySelectorAll('.sp-dots i').forEach(function (f, i) { f.classList.toggle('is-on', i === n); });
      }
      sp.querySelectorAll('[data-sp-aba]').forEach(function (b) {
        b.addEventListener('click', function () { mexeu = true; clearInterval(timer); ir(+b.getAttribute('data-sp-aba')); });
      });
      /* troca sozinha até o aluno tocar, para as duas fotos aparecerem */
      var atual = 0;
      timer = setInterval(function () {
        if (mexeu || !document.body.contains(sp)) { clearInterval(timer); return; }
        atual = (atual + 1) % cards.length; ir(atual);
      }, 6000);
    }
  }

  /* galeria de fotos reais do material (e conteúdo sensível: fotos de acidente borradas até o aluno tocar) */
  function telaGaleria(root, d, v) {
    var fotos = d.fotos || [], n = fotos.length, cols = n <= 3 ? n : Math.ceil(n / 2);
    var sens = v === 'sensivel';
    var cards = fotos.map(function (f, i) {
      var borra = sens && f.sens !== false;
      return '<figure class="sp-gal-item' + (borra ? ' is-borrada' : '') + '" style="--i:' + i + '"' +
        (borra ? ' tabindex="0" role="button" aria-label="Conteúdo sensível. Toque para ver: ' + esc(f.nome) + '"' : '') + '>' +
        '<div class="sp-gal-foto"><img src="' + esc(f.src) + '" alt="' + esc(f.nome) + '" loading="eager" decoding="async">' +
        (borra ? '<span class="sp-gal-aviso" aria-hidden="true"><b>⚠ Conteúdo sensível</b><small>Clique aqui para ver</small></span>' +
          '<button type="button" class="sp-gal-ocultar" aria-label="Borrar de novo: ' + esc(f.nome) + '">🙈 Ocultar</button>' : '') +
        '<button type="button" class="qs-zoom-btn sp-zoom" data-qs-zoom="' + esc(f.src) + '" aria-label="Ampliar imagem">' + ZOOM + '</button></div>' +
        '<figcaption>' + esc(f.nome) + '</figcaption></figure>';
    }).join('');
    root.innerHTML = '<div class="sp sp-gal" data-v="' + v + '" style="--cols:' + cols + '">' +
      '<header class="sp-head">' + (sens ? '<span class="sp-kicker sp-kicker-alerta"><i></i>' + esc(d.kickerTxt || 'Fotos reais · imagens fortes') + '</span>' : '<span class="sp-kicker"><i></i>' + esc(d.kickerTxt || 'Fotos reais do material') + '</span>') +
      '<h2 class="qs-title sp-titulo">' + esc(d.title) + '</h2>' + (d.body ? '<p class="sp-gal-txt">' + esc(d.body) + '</p>' : '') + '</header>' +
      '<div class="sp-gal-grade">' + cards + '</div></div>';
    root.querySelectorAll('.sp-gal-item.is-borrada').forEach(function (f) {
      function abre(e) {
        if (!f.classList.contains('is-borrada')) return;
        e.preventDefault(); e.stopPropagation();
        f.classList.remove('is-borrada'); f.classList.add('is-aberta'); f.removeAttribute('role'); f.removeAttribute('tabindex');
      }
      /* botão "Ocultar": volta a borrar a foto */
      var oc = f.querySelector('.sp-gal-ocultar');
      if (oc) oc.addEventListener('click', function (e) {
        e.preventDefault(); e.stopPropagation();
        f.classList.remove('is-aberta'); f.classList.add('is-borrada');
        f.setAttribute('role', 'button'); f.setAttribute('tabindex', '0'); f.focus();
      });
      f.addEventListener('click', abre, true);
      f.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') abre(e); });
    });
  }

  /* confetes caindo na tela de parabéns (página final) */
  var CORES = ['#14B8A6', '#5eead4', '#FFC531', '#1A73C8', '#a3e635', '#ffffff', '#f97316'];
  function confetes(root) {
    if (root.querySelector('.sep-confete')) return;
    var reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var box = document.createElement('div');
    box.className = 'sep-confete'; box.setAttribute('aria-hidden', 'true');
    var html = '', n = reduz ? 0 : 90;
    for (var i = 0; i < n; i++) {
      var forma = i % 3 === 0 ? 'c' : (i % 3 === 1 ? 'r' : 'f');
      html += '<i class="' + forma + '" style="left:' + (Math.random() * 100).toFixed(1) + '%;' +
        'background:' + CORES[i % CORES.length] + ';' +
        '--d:' + (3.2 + Math.random() * 3.6).toFixed(2) + 's;' +
        '--a:' + (-Math.random() * 7).toFixed(2) + 's;' +
        '--x:' + (Math.random() * 160 - 80).toFixed(0) + 'px;' +
        '--r:' + (360 + Math.random() * 720).toFixed(0) + 'deg;' +
        '--s:' + (0.7 + Math.random() * 0.7).toFixed(2) + '"></i>';
    }
    box.innerHTML = html;
    root.appendChild(box);
  }

  var orig = QS.prototype.update;
  QS.prototype.update = function () {
    orig.apply(this, arguments);
    var d = this.data, root = this.el && this.el.querySelector('[data-qs-root]');
    if (!root || !d) return;
    if (d.type === 'finale') { try { confetes(root); } catch (e) { console.error('sep-confete', e); } }
    var p = plano[d.id];
    if (!p) return;
    root.classList.add('sep-l', 'sep-l-' + p.tipo);
    try {
      if (p.tipo === 'img') telaImagem(root, d, p.v); else if (p.tipo === 'gal') telaGaleria(root, d, p.v); else telaDuo(root, d, p.v);
      formatos(root);
    } catch (e) { console.error('sep-layouts', e); }
  };
})();
