/* Jogos dos desafios do NR 10 SEP — camada por cima do motor (question-screen.js).
   Acerto, pontos e liberação continuam do motor; aqui só muda a forma de jogar.
   M1 Centro de operação (match) · M2 Ordem de serviço (order) · M3 Escala de potencial (question)
   M4 Almoxarifado (sort) · M5 Duelo contra o risco (question sim/não) */
(function () {
  var QS = window.QuestionScreen;
  if (!QS) return;

  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* o que o jogo desenha não dispara o jogo de novo */
  function out(el) { el.setAttribute('data-jg-out', ''); return el; }
  function deFora(rec) { var t = rec.target.nodeType === 1 ? rec.target : rec.target.parentElement; return !(t && t.closest && t.closest('[data-jg-out]')); }
  function watch(self, target, fn, opts) {
    if (!target) return;
    var mo = new MutationObserver(function (recs) { if (!recs.some(deFora)) return; try { fn(); } catch (e) { console.error(e); } });
    mo.observe(target, opts || { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden'] });
    self._sjObs.push(mo);
  }
  function ler(k) { try { return JSON.parse(sessionStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function grava(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function idsDe(re) {
    var ids = [];
    ((window.QUESTION_SCREEN_SESSION || {}).modules || []).forEach(function (m) { (m.screens || []).forEach(function (s) { if (re.test(String(s.id))) ids.push(String(s.id)); }); });
    return ids;
  }

  var JOGOS = {};
  var orig = QS.prototype.update;
  QS.prototype.update = function () {
    (this._sjObs || []).forEach(function (o) { o.disconnect(); });
    this._sjObs = [];
    orig.apply(this, arguments);
    var d = this.data, root = this.el && this.el.querySelector('[data-qs-root]');
    if (!d || !root || !JOGOS[d.jogo]) return;
    root.classList.add('sj', 'sj-' + d.jogo);
    try { JOGOS[d.jogo](this, root, d); } catch (e) { console.error('jogo ' + d.jogo, e); }
  };

  /* ===== M1 · Centro de operação: cada par certo energiza uma linha do mapa do SIN ===== */
  JOGOS.rede = function (self, root, d) {
    var pairs = d.pairs || [], wrap = root.querySelector('.qs-match'), hud = root.querySelector('.qs-match-hud');
    if (!wrap) return;
    var n = pairs.length, R = 38, nos = '', fios = '';
    pairs.forEach(function (p, i) {
      var a = -Math.PI / 2 + (i * 2 * Math.PI) / n, x = 60 + Math.cos(a) * R, y = 50 + Math.sin(a) * R;
      fios += '<line class="sj-fio" data-k="' + esc(p.ex) + '" x1="60" y1="50" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '"/>';
      nos += '<g class="sj-no" data-k="' + esc(p.ex) + '" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"><circle r="9"/><text y="2.6">' + esc(p.ex) + '</text></g>';
    });
    var mapa = out(h('div', 'sj-mapa', '<svg viewBox="0 0 120 100" aria-hidden="true">' + fios +
      '<g class="sj-sin"><circle r="12" cx="60" cy="50"/><text x="60" y="53">SIN</text></g>' + nos + '</svg>' +
      '<div class="sj-mapa-txt"><b>Centro de operação</b><span>0 de ' + n + ' linhas energizadas</span></div>'));
    (hud || wrap.parentNode).insertBefore(mapa, hud ? hud.firstChild : wrap);
    var svgNS = 'http://www.w3.org/2000/svg', svg = out(document.createElementNS(svgNS, 'svg'));
    svg.setAttribute('class', 'sj-cabos'); wrap.appendChild(svg);
    function draw() {
      var exs = [].slice.call(root.querySelectorAll('[data-qs-match-ex] .qs-match-item'));
      var bodies = [].slice.call(root.querySelectorAll('[data-qs-match-body] .qs-match-item'));
      var wr = wrap.getBoundingClientRect(), feitos = 0;
      svg.setAttribute('viewBox', '0 0 ' + wr.width + ' ' + wr.height);
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      exs.forEach(function (ex) {
        var k = ex.textContent.trim(), on = ex.classList.contains('is-matched');
        mapa.querySelectorAll('[data-k="' + k + '"]').forEach(function (el) { el.classList.toggle('is-on', on); });
        if (!on) return;
        var p = pairs.filter(function (pp) { return pp.ex === k; })[0];
        var b = p && bodies.filter(function (bb) { return bb.textContent.trim() === p.body; })[0];
        if (!b) return;
        feitos++;
        var A = ex.getBoundingClientRect(), B = b.getBoundingClientRect();
        var x1 = A.right - wr.left, y1 = A.top + A.height / 2 - wr.top, x2 = B.left - wr.left, y2 = B.top + B.height / 2 - wr.top, mx = (x1 + x2) / 2;
        var path = document.createElementNS(svgNS, 'path');
        path.setAttribute('d', 'M' + x1 + ',' + y1 + ' C' + mx + ',' + y1 + ' ' + mx + ',' + y2 + ' ' + x2 + ',' + y2);
        path.setAttribute('class', 'sj-cabo');
        svg.appendChild(path);
      });
      var fim = feitos >= n && n > 0;
      mapa.classList.toggle('is-fim', fim);
      mapa.querySelector('.sj-mapa-txt span').textContent = fim ? 'Sistema interligado ⚡' : (feitos + ' de ' + n + ' linhas energizadas');
    }
    watch(self, wrap, function () { requestAnimationFrame(draw); }, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
    window.addEventListener('resize', draw);
    self._sjObs.push({ disconnect: function () { window.removeEventListener('resize', draw); } });
    setTimeout(draw, 60);
  };

  /* ===== M2 · Ordem de serviço: a prancheta preenche a linha do tempo; no fim, carimbo ===== */
  var PASSOS = { s1: '🎯', s2: '📈', s3: '📝', s4: '🧩', s5: '🗺️', s6: '🔄' };
  JOGOS.ordem = function (self, root, d) {
    var wrapEl = root.querySelector('.qs-seq-wrap');
    if (!wrapEl) return;
    var total = (d.items || []).length || 6, slots = '';
    for (var i = 0; i < total; i++) slots += '<li><i>' + (i + 1) + '</i><span></span></li>';
    var os = out(h('div', 'sj-os', '<div class="sj-os-topo"><span class="sj-os-clip" aria-hidden="true"></span><b>ORDEM DE SERVIÇO</b><small>Planejamento · SEP</small></div>' +
      '<ol class="sj-os-linha">' + slots + '</ol><div class="sj-carimbo" aria-hidden="true"></div>'));
    wrapEl.parentNode.insertBefore(os, wrapEl);
    root.querySelectorAll('.qs-seq-card').forEach(function (c) {
      c.insertBefore(h('span', 'sj-ico', PASSOS[c.getAttribute('data-qs-seq')] || '🔧'), c.firstChild);
    });
    var ordem = [];
    function pinta() {
      var cards = [].slice.call(root.querySelectorAll('.qs-seq-card'));
      var picked = cards.filter(function (c) { return c.classList.contains('is-picked'); });
      if (!picked.length) ordem = [];
      picked.forEach(function (c) { if (ordem.indexOf(c) < 0) ordem.push(c); });
      ordem = ordem.filter(function (c) { return c.classList.contains('is-picked'); });
      os.querySelectorAll('.sj-os-linha li').forEach(function (li, i) {
        var c = ordem[i];
        li.classList.toggle('is-on', !!c);
        li.querySelector('span').textContent = c ? (c.querySelector('span:last-of-type') || c).textContent.trim() : '';
      });
      var fb = root.querySelector('[data-qs-seq-fb]'), acabou = fb && !fb.hidden && fb.textContent, certo = acabou && /certa/i.test(fb.textContent);
      var st = os.querySelector('.sj-carimbo');
      os.classList.toggle('is-ok', !!certo); os.classList.toggle('is-nok', !!(acabou && !certo));
      st.textContent = certo ? 'APROVADO' : (acabou ? 'REVISAR' : '');
    }
    watch(self, root, pinta);
    pinta();
  };

  /* ===== M3 · Escala de potencial: o eletricista sobe ou desce até o potencial do método certo ===== */
  var NIVEL = { terra: 0, meio: 1, rede: 2 };
  function nivelDe(t) {
    t = String(t || '').toLowerCase();
    if (/dist[âa]ncia|terra/.test(t)) return 'terra';
    if (/contato|intermedi/.test(t)) return 'meio';
    if (/potencial|isolamento|microamper/.test(t)) return 'rede';
    return null;
  }
  JOGOS.potencial = function (self, root, d) {
    var host = root.querySelector('.qs-media') || root;
    var ids = idsDe(/^m3-q\d/), KEY = 'sep-potencial', id = String(d.id);
    if (id === ids[0]) sessionStorage.removeItem(KEY);
    var alvo = nivelDe(d.review) || 'rede';
    var esc3 = out(h('div', 'sj-escala', '' +
      '<div class="sj-esc-titulo">Escala de potencial</div>' +
      '<ul class="sj-esc-niveis"><li data-n="rede"><b>⚡ Rede</b><small>mesmo potencial da linha</small></li>' +
      '<li data-n="meio"><b>🧤 Intermediário</b><small>isolado da terra</small></li>' +
      '<li data-n="terra"><b>🌍 Terra</b><small>bastões isolantes</small></li></ul>' +
      '<div class="sj-esc-boneco" aria-hidden="true">👷</div>' +
      '<div class="sj-esc-pips">' + ids.map(function (q) { return '<i data-q="' + q + '"></i>'; }).join('') + '</div>' +
      '<div class="sj-esc-msg" role="status" aria-live="polite">Escolha o método</div>'));
    host.appendChild(esc3);
    var boneco = esc3.querySelector('.sj-esc-boneco'), msg = esc3.querySelector('.sj-esc-msg');
    function poe(n) { esc3.style.setProperty('--nivel', NIVEL[n] == null ? 1 : NIVEL[n]); }
    poe('meio');
    root.querySelectorAll('.qs-opt').forEach(function (b) {
      var n = nivelDe(b.querySelector('.qs-txt') && b.querySelector('.qs-txt').textContent);
      var ico = { terra: '🌍', meio: '🧤', rede: '⚡' }[n] || '🔎';
      var tx = b.querySelector('.qs-txt') || b; tx.insertBefore(h('span', 'sj-opt-ico', ico), tx.firstChild);
      b.addEventListener('pointerenter', function () { if (!self.state.answered && n) poe(n); });
      b.addEventListener('click', function () { if (!self.state.answered && n) poe(n); });
    });
    function pips() {
      var r = ler(KEY);
      esc3.querySelectorAll('.sj-esc-pips i').forEach(function (p) { var q = p.getAttribute('data-q'); p.className = q in r ? (r[q] ? 'is-ok' : 'is-nok') : (q === id ? 'is-agora' : ''); });
    }
    pips();
    var feito = false;
    watch(self, root, function () {
      var ok = root.querySelector('.qs-opt.is-correct'), nok = root.querySelector('.qs-opt.is-wrong');
      if (feito || (!ok && !nok)) return;
      feito = true;
      var acertou = !!ok && !nok;
      poe(alvo);
      esc3.classList.add(acertou ? 'is-ok' : 'is-nok');
      esc3.querySelector('[data-n="' + alvo + '"]').classList.add('is-alvo');
      msg.textContent = acertou ? '✓ Método certo' : '✕ O certo está marcado';
      var r = ler(KEY); r[id] = acertou; grava(KEY, r); pips();
    });
  };

  /* ===== M4 · Almoxarifado: cada item vai para o armário EPI ou EPC; o armário mostra o que guardou ===== */
  JOGOS.almox = function (self, root, d) {
    var card = root.querySelector('[data-qs-sort-card]'), stage = root.querySelector('.qs-sort-stage');
    var L = root.querySelector('[data-qs-sort-side="left"]'), Rb = root.querySelector('[data-qs-sort-side="right"]');
    if (!card || !stage || !L || !Rb) return;
    [[L, d.leftLabel, '👥', 'Proteção coletiva'], [Rb, d.rightLabel, '🧍', 'Proteção individual']].forEach(function (a) {
      a[0].innerHTML = '<span class="sj-arm-porta"><span class="sj-arm-ico">' + a[2] + '</span><b>' + esc(a[1]) + '</b><small>' + a[3] + '</small><em class="sj-arm-n">0</em></span><span class="sj-arm-itens"></span>';
    });
    stage.appendChild(h('span', 'sj-seta is-left', '← ' + esc(d.leftLabel)));
    stage.appendChild(h('span', 'sj-seta is-right', esc(d.rightLabel) + ' →'));
    var ultimo = null;
    function guarda(lado) { if (!self.state.answered) ultimo = { lado: lado, txt: card.textContent.trim() }; }
    L.addEventListener('click', function () { guarda(L); }, true);
    Rb.addEventListener('click', function () { guarda(Rb); }, true);
    var x0 = null, dx = 0;
    function set(x) {
      dx = x; card.style.transform = x ? 'translateX(' + x + 'px) rotate(' + (x / 16) + 'deg)' : '';
      stage.style.setProperty('--l', Math.max(0, Math.min(1, -x / 120))); stage.style.setProperty('--r', Math.max(0, Math.min(1, x / 120)));
    }
    card.addEventListener('pointerdown', function (e) { x0 = e.clientX; card.setPointerCapture(e.pointerId); card.classList.add('is-drag'); });
    card.addEventListener('pointermove', function (e) { if (x0 != null) set(e.clientX - x0); });
    function solta() { if (x0 == null) return; x0 = null; card.classList.remove('is-drag'); var v = dx; set(0); if (v > 90) Rb.click(); else if (v < -90) L.click(); }
    card.addEventListener('pointerup', solta); card.addEventListener('pointercancel', solta);
    var fbEl = root.querySelector('[data-qs-sort-fb]');
    watch(self, fbEl, function () {
      if (!ultimo || !fbEl.textContent) return;
      var ok = fbEl.classList.contains('is-ok');
      var certo = ok ? ultimo.lado : (ultimo.lado === L ? Rb : L);
      var lista = certo.querySelector('.sj-arm-itens');
      /* o mesmo item nunca aparece duas vezes (ex.: errou e depois acertou) */
      root.querySelectorAll('.sj-chip').forEach(function (c) { if (c.textContent === ultimo.txt) c.remove(); });
      var chip = h('span', 'sj-chip' + (ok ? '' : ' is-corrigido'), esc(ultimo.txt));
      lista.insertBefore(chip, lista.firstChild);
      [L, Rb].forEach(function (bt) { bt.querySelector('.sj-arm-n').textContent = bt.querySelectorAll('.sj-chip').length; });
      certo.classList.remove('is-pop'); void certo.offsetWidth; certo.classList.add('is-pop');
      if (!ok) { ultimo.lado.classList.remove('is-erro'); void ultimo.lado.offsetWidth; ultimo.lado.classList.add('is-erro'); }
      ultimo = null;
    }, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  };

  /* ===== M5 · Duelo contra o risco: barras de energia; acerto tira do risco, erro tira de você ===== */
  JOGOS.duelo = function (self, root, d) {
    var ids = idsDe(/^m5-d\d/), KEY = 'sep-duelo', id = String(d.id), total = ids.length;
    if (id === ids[0]) sessionStorage.removeItem(KEY);
    function barra(n) { return new Array(total + 1).join('<i></i>'); }
    var duelo = out(h('div', 'sj-arena', '' +
      '<div class="sj-lado is-voce"><span class="sj-avatar">👷</span><div><b>Você</b><div class="sj-hp">' + barra() + '</div></div></div>' +
      '<div class="sj-vs">VS<small></small></div>' +
      '<div class="sj-lado is-risco"><div><b>Risco</b><div class="sj-hp">' + barra() + '</div></div><span class="sj-avatar">⚡</span></div>'));
    var head = root.querySelector('.qs-q-head');
    (head || root).appendChild(duelo);
    function pinta(anim) {
      var r = ler(KEY), acertos = 0, erros = 0;
      Object.keys(r).forEach(function (k) { if (r[k]) acertos++; else erros++; });
      duelo.querySelectorAll('.is-voce .sj-hp i').forEach(function (g, i) { g.classList.toggle('is-off', i >= total - erros); });
      duelo.querySelectorAll('.is-risco .sj-hp i').forEach(function (g, i) { g.classList.toggle('is-off', i >= total - acertos); });
      var resp = acertos + erros;
      duelo.querySelector('.sj-vs small').textContent = resp >= total ? (acertos >= total - 1 ? 'Risco vencido!' : 'Fim do duelo') : ('Rodada ' + Math.min(total, resp + (self.state.answered ? 0 : 1)) + '/' + total);
      if (anim) { duelo.classList.remove('is-golpe-risco', 'is-golpe-voce'); void duelo.offsetWidth; duelo.classList.add(anim); }
    }
    pinta();
    var feito = false;
    watch(self, root, function () {
      if (feito) return;
      var ok = root.querySelector('.qs-opt.is-correct'), nok = root.querySelector('.qs-opt.is-wrong');
      if (!ok && !nok) return;
      feito = true;
      var acertou = !!ok && !nok, r = ler(KEY); r[id] = acertou; grava(KEY, r);
      pinta(acertou ? 'is-golpe-risco' : 'is-golpe-voce');
    });
    root.querySelectorAll('.qs-opt').forEach(function (b) {
      var t = (b.querySelector('.qs-txt') || b).textContent.trim();
      var tx = b.querySelector('.qs-txt') || b; tx.insertBefore(h('span', 'sj-opt-ico', /^sim/i.test(t) ? '👍' : '👎'), tx.firstChild);
    });
  };
})();
