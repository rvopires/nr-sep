/* Minijogos dos desafios da NR 10 — uma camada por cima do motor (question-screen.js).
   A lógica de acerto, pontos e liberação continua a do motor; aqui só muda a forma de jogar.
   M1 Catraca de acesso (question) · M2 Feche o circuito (match) · M3 Painel de bloqueio (order)
   M4 Multímetro (fill) · M5 Arraste para os lados (sort) · M6 Carregue a bateria (question sim/não) */
(function () {
  var QS = window.QuestionScreen;
  if (!QS) return;

  function jogoDe(d) {
    if (!d) return null;
    if (d.jogo) return d.jogo;
    var id = String(d.id || '');
    if (/^m1-q\d/.test(id)) return 'catraca';
    if (id === 'm2-match') return 'circuito';
    if (id === 'm3-order') return 'painel';
    if (/^m4-fill/.test(id)) return 'multimetro';
    if (id === 'm5-sort') return 'swipe';
    if (/^m6-d\d/.test(id)) return 'bateria';
    return null;
  }
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  /* Elementos que o próprio jogo atualiza (visor, placar, lâmpada…): mudanças neles não disparam o jogo de novo */
  function out(el) { el.setAttribute('data-jg-out', ''); return el; }
  function deFora(rec) {
    var t = rec.target.nodeType === 1 ? rec.target : rec.target.parentElement;
    return !(t && t.closest && t.closest('[data-jg-out]'));
  }
  function watch(self, target, fn, opts) {
    var mo = new MutationObserver(function (recs) {
      if (!recs.some(deFora)) return;
      try { fn(); } catch (e) { console.error(e); }
    });
    mo.observe(target, opts || { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'hidden'] });
    self._jogoObs.push(mo);
    return mo;
  }

  var orig = QS.prototype.update;
  QS.prototype.update = function (data) {
    (this._jogoObs || []).forEach(function (o) { o.disconnect(); });
    this._jogoObs = [];
    orig.apply(this, arguments);
    var jogo = jogoDe(this.data);
    var root = this.el.querySelector('[data-qs-root]');
    if (!jogo || !root) return;
    root.classList.add('jogo', 'jogo-' + jogo);
    try { JOGOS[jogo](this, root); } catch (e) { console.error('jogo ' + jogo, e); }
  };

  var JOGOS = {};

  /* ===== M1 · Catraca de acesso: as respostas viram crachás; a catraca libera ou bloqueia ===== */
  JOGOS.catraca = function (self, root) {
    var host = root.querySelector('.qs-media') || root;
    var cat = out(h('div', 'jg-catraca', '' +
      '<div class="jg-cat-luz" aria-hidden="true"></div>' +
      '<svg class="jg-cat-svg" viewBox="0 0 120 120" aria-hidden="true">' +
      '<rect x="44" y="40" width="32" height="72" rx="6" class="jg-cat-corpo"/>' +
      '<g class="jg-cat-bracos"><rect x="58" y="16" width="6" height="46" rx="3"/><rect x="58" y="16" width="6" height="46" rx="3" transform="rotate(120 61 60)"/><rect x="58" y="16" width="6" height="46" rx="3" transform="rotate(240 61 60)"/></g>' +
      '<circle cx="61" cy="60" r="9" class="jg-cat-eixo"/></svg>' +
      '<div class="jg-cat-msg" role="status" aria-live="polite">Escolha o crachá certo</div>'));
    host.appendChild(cat);
    root.querySelectorAll('.qs-opt').forEach(function (b, i) {
      b.insertBefore(h('span', 'jg-cracha-top', '<i></i><b>CRACHÁ</b>'), b.firstChild);
      b.insertBefore(h('span', 'jg-cracha-foto', ['👷', '👷‍♀️', '🧑‍🔧'][i % 3]), b.children[1]);
    });
    var msg = cat.querySelector('.jg-cat-msg');
    watch(self, root, function () {
      var ok = root.querySelector('.qs-opt.is-correct');
      var nok = root.querySelector('.qs-opt.is-wrong') || (self.state.answered && !ok);
      if (ok) { cat.classList.add('is-ok'); cat.classList.remove('is-nok'); msg.textContent = '✓ Acesso liberado'; }
      else if (nok) { cat.classList.add('is-nok'); cat.classList.remove('is-ok'); msg.textContent = '✕ Acesso negado'; }
    });
  };

  /* ===== M2 · Feche o circuito: cada par certo vira um cabo aceso; os 5 acendem a lâmpada ===== */
  JOGOS.circuito = function (self, root) {
    var pairs = self.data.pairs || [];
    var wrap = root.querySelector('.qs-match');
    var hud = root.querySelector('.qs-match-hud');
    if (!wrap) return;
    var lamp = out(h('div', 'jg-lampada', '<div class="jg-lamp-bulbo"><span>💡</span></div><div class="jg-lamp-txt">Circuito aberto</div><div class="jg-lamp-barra"><i></i></div>'));
    if (hud) hud.appendChild(lamp);
    var svgNS = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('class', 'jg-cabos'); out(svg);
    wrap.appendChild(svg);
    var desenhados = {};
    function draw() {
      var exs = [].slice.call(root.querySelectorAll('[data-qs-match-ex] .qs-match-item'));
      var bodies = [].slice.call(root.querySelectorAll('[data-qs-match-body] .qs-match-item'));
      var wr = wrap.getBoundingClientRect();
      svg.setAttribute('width', wr.width); svg.setAttribute('height', wr.height);
      svg.setAttribute('viewBox', '0 0 ' + wr.width + ' ' + wr.height);
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var n = 0;
      exs.forEach(function (ex) {
        if (!ex.classList.contains('is-matched')) return;
        var p = pairs.filter(function (pp) { return pp.ex === ex.textContent; })[0];
        var body = p && bodies.filter(function (b) { return b.textContent === p.body; })[0];
        if (!body) return;
        n++;
        var a = ex.getBoundingClientRect(), b = body.getBoundingClientRect();
        var x1 = a.right - wr.left, y1 = a.top + a.height / 2 - wr.top;
        var x2 = b.left - wr.left, y2 = b.top + b.height / 2 - wr.top;
        var mx = (x1 + x2) / 2;
        var path = document.createElementNS(svgNS, 'path');
        path.setAttribute('d', 'M' + x1 + ',' + y1 + ' C' + mx + ',' + y1 + ' ' + mx + ',' + y2 + ' ' + x2 + ',' + y2);
        var chave = p.ex;
        path.setAttribute('class', 'jg-cabo' + (desenhados[chave] ? ' is-velho' : ''));
        desenhados[chave] = true;
        svg.appendChild(path);
      });
      var pct = pairs.length ? n / pairs.length : 0;
      lamp.style.setProperty('--luz', pct);
      lamp.querySelector('.jg-lamp-barra i').style.width = (pct * 100) + '%';
      var done = n >= pairs.length && pairs.length > 0;
      lamp.classList.toggle('is-on', done);
      lamp.querySelector('.jg-lamp-txt').textContent = done ? 'Circuito fechado! ⚡' : (n + ' de ' + pairs.length + ' ligações');
    }
    watch(self, wrap, function () { requestAnimationFrame(draw); }, { subtree: true, childList: true });
    window.addEventListener('resize', draw);
    self._jogoObs.push({ disconnect: function () { window.removeEventListener('resize', draw); } });
    setTimeout(draw, 50);
  };

  /* ===== M3 · Painel de bloqueio: cada passo é um comando do painel; o visor mostra a tensão ===== */
  var PASSOS = { s1: ['🎯', 'Objetivo'], s2: ['📈', 'Metas'], s3: ['📝', 'Tarefas'], s4: ['🧩', 'Partes'], s5: ['🗺️', 'Visual'], s6: ['🔄', 'Acompanhar'] };
  JOGOS.painel = function (self, root) {
    var wrapEl = root.querySelector('.qs-seq-wrap');
    if (!wrapEl) return;
    var visor = out(h('div', 'jg-visor', '<span class="jg-visor-led"></span><span class="jg-visor-v">0/6</span><span class="jg-visor-st">PLANO VAZIO</span>'));
    wrapEl.parentNode.insertBefore(visor, wrapEl);
    wrapEl.classList.add('jg-painel');
    root.querySelectorAll('.qs-seq-card').forEach(function (c) {
      var p = PASSOS[c.getAttribute('data-qs-seq')] || ['🔧', 'Passo'];
      c.insertBefore(h('span', 'jg-cmd', '<span class="jg-cmd-ico">' + p[0] + '</span><span class="jg-cmd-nome">' + p[1] + '</span><span class="jg-cmd-led"></span>'), c.firstChild);
    });
    var V = [380, 380, 220, 110, 0, 0, 0];
    watch(self, root, function () {
      var picked = root.querySelectorAll('.qs-seq-card.is-picked').length;
      var fb = root.querySelector('[data-qs-seq-fb]');
      var acabou = fb && !fb.hidden && fb.textContent;
      var certo = acabou && /certa/i.test(fb.textContent);
      visor.classList.toggle('is-ok', !!certo);
      visor.classList.toggle('is-nok', !!(acabou && !certo));
      if (acabou) {
        visor.querySelector('.jg-visor-v').textContent = certo ? '6/6' : '⚠';
        visor.querySelector('.jg-visor-st').textContent = certo ? 'PLANO PRONTO' : 'SEQUÊNCIA ERRADA';
      } else {
        visor.querySelector('.jg-visor-v').textContent = Math.min(picked || 0, 6) + '/6';
        visor.querySelector('.jg-visor-st').textContent = picked ? ('Passo ' + picked + ' de 6') : 'PLANO VAZIO';
      }
    });
  };

  /* ===== M4 · Multímetro: a frase vai no visor; as palavras ficam em volta do seletor ===== */
  JOGOS.multimetro = function (self, root) {
    var panel = root.querySelector('.qs-panel');
    var text = root.querySelector('.qs-fill-text');
    var bank = root.querySelector('[data-qs-fill-bank]');
    if (!panel || !text || !bank) return;
    var corpo = h('div', 'jg-multi');
    var tela = h('div', 'jg-multi-tela');
    var dial = h('div', 'jg-multi-dial', '<div class="jg-multi-knob"><i class="jg-multi-ponteiro"></i></div>');
    text.parentNode.insertBefore(corpo, text);
    tela.appendChild(text);
    corpo.appendChild(h('div', 'jg-multi-marca', 'MULTÍMETRO NR 10'));
    corpo.appendChild(tela);
    corpo.appendChild(dial);
    dial.appendChild(bank);
    var ponteiro = dial.querySelector('.jg-multi-ponteiro');
    function arranjar() {
      var chips = [].slice.call(bank.querySelectorAll('.qs-fill-chip'));
      var n = chips.length;
      chips.forEach(function (c, i) {
        var ang = n > 1 ? (-172 + (164 * i) / (n - 1)) : -90; /* arco de 164° em cima do seletor */
        var rad = ang * Math.PI / 180; /* elipse achatada: larga e baixa, para não subir no visor */
        var rx = Math.max(90, Math.min(190, (dial.clientWidth || 400) / 2 - 46));
        c.style.left = 'calc(50% + ' + Math.round(Math.cos(rad) * rx) + 'px)';
        c.style.bottom = Math.round(40 - Math.sin(rad) * 62) + 'px';
        if (!c._jg) {
          c._jg = true;
          c.addEventListener('pointerenter', function () { ponteiro.style.transform = 'rotate(' + (ang + 90) + 'deg)'; });
          c.addEventListener('click', function () { ponteiro.style.transform = 'rotate(' + (ang + 90) + 'deg)'; });
        }
      });
      bank.style.setProperty('--n', n);
    }
    watch(self, bank, arranjar, { childList: true });
    arranjar();
    window.addEventListener('resize', arranjar);
    self._jogoObs.push({ disconnect: function () { window.removeEventListener('resize', arranjar); } });
    watch(self, root, function () {
      var fb = root.querySelector('[data-qs-fill-fb]');
      corpo.classList.toggle('is-ok', !!(fb && !fb.hidden && fb.classList.contains('is-ok')));
    });
  };

  /* ===== M5 · Arraste para os lados: o cartão vai para a direita (Faça) ou para a esquerda (Não faça) ===== */
  JOGOS.swipe = function (self, root) {
    var card = root.querySelector('[data-qs-sort-card]');
    var stage = root.querySelector('.qs-sort-stage');
    if (!card || !stage) return;
    var L = root.querySelector('[data-qs-sort-side="left"]');
    var R = root.querySelector('[data-qs-sort-side="right"]');
    stage.appendChild(h('span', 'jg-carimbo is-left', esc(self.data.leftLabel || '')));
    stage.appendChild(h('span', 'jg-carimbo is-right', esc(self.data.rightLabel || '')));
    var dica = h('p', 'jg-swipe-dica', '← arraste o cartão ou use os botões →');
    stage.parentNode.insertBefore(dica, stage.nextSibling);
    var streak = out(h('div', 'jg-streak', '🔥 Sequência: <b>0</b>'));
    var prog = root.querySelector('.qs-sort-progress'); var linha = h('div', 'jg-swipe-linha'); prog.parentNode.insertBefore(linha, prog); linha.appendChild(prog); linha.appendChild(streak);
    var x0 = null, dx = 0, seq = 0;
    function set(x) {
      dx = x;
      card.style.transform = x ? 'translateX(' + x + 'px) rotate(' + (x / 18) + 'deg)' : '';
      stage.style.setProperty('--l', Math.max(0, Math.min(1, -x / 120)));
      stage.style.setProperty('--r', Math.max(0, Math.min(1, x / 120)));
    }
    card.addEventListener('pointerdown', function (e) { if (self.state.answered) return; x0 = e.clientX; card.setPointerCapture(e.pointerId); card.classList.add('is-drag'); });
    card.addEventListener('pointermove', function (e) { if (x0 == null) return; set(e.clientX - x0); });
    function solta() {
      if (x0 == null) return;
      x0 = null; card.classList.remove('is-drag');
      var d = dx; set(0);
      if (d > 90 && R) R.click(); else if (d < -90 && L) L.click();
    }
    card.addEventListener('pointerup', solta);
    card.addEventListener('pointercancel', solta);
    watch(self, root.querySelector('[data-qs-sort-fb]'), function () {
      var fb = root.querySelector('[data-qs-sort-fb]');
      if (!fb.textContent) return;
      if (fb.classList.contains('is-ok')) seq++; else seq = 0;
      streak.querySelector('b').textContent = seq;
      streak.classList.remove('is-pop'); void streak.offsetWidth; streak.classList.add('is-pop');
    }, { childList: true, characterData: true, subtree: true });
  };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ===== M6 · Carregue a bateria: cada acerto carrega um gomo; cada erro descarrega ===== */
  var KEY = 'sep-bateria';
  function lerBat() { try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  JOGOS.bateria = function (self, root) {
    var id = String(self.data.id);
    var mods = (window.QUESTION_SCREEN_SESSION && window.QUESTION_SCREEN_SESSION.modules) || [];
    var total = 0;
    mods.forEach(function (m) { (m.screens || []).forEach(function (s) { if (/^m5-d\d/.test(String(s.id))) total++; }); });
    if (id === 'm5-d1') sessionStorage.removeItem(KEY);
    var bat = out(h('div', 'jg-bateria', '<div class="jg-bat-corpo">' + new Array(total + 1).join('<i></i>') + '</div><div class="jg-bat-ponta"></div><div class="jg-bat-txt"></div>'));
    var host = root.querySelector('.qs-q-head') || root.querySelector('.qs-media') || root;
    host.appendChild(bat);
    function nivel(r) { var c = 0; Object.keys(r).forEach(function (k) { c += r[k] ? 1 : -1; }); return Math.max(0, c); }
    function pinta(anim) {
      var r = lerBat(), n = nivel(r), resp = Object.keys(r).length;
      bat.querySelectorAll('.jg-bat-corpo i').forEach(function (g, i) { g.classList.toggle('is-on', i < n); });
      bat.classList.toggle('is-cheia', n >= total);
      bat.querySelector('.jg-bat-txt').textContent = resp >= total
        ? (n >= total - 1 ? '⚡ Duelo vencido com segurança!' : 'Bateria em ' + Math.round((n / total) * 100) + '%')
        : ('Carga: ' + Math.round((n / total) * 100) + '% · pergunta ' + (resp + (self.state.answered ? 0 : 1)) + ' de ' + total);
      if (anim) { bat.classList.remove('is-up', 'is-down'); void bat.offsetWidth; bat.classList.add(anim); }
    }
    pinta();
    var feito = false;
    watch(self, root, function () {
      if (feito) return;
      var ok = root.querySelector('.qs-opt.is-correct'), nok = root.querySelector('.qs-opt.is-wrong');
      if (!ok && !nok && !self.state.answered) return;
      feito = true;
      var r = lerBat(); r[id] = !!ok; sessionStorage.setItem(KEY, JSON.stringify(r));
      pinta(ok ? 'is-up' : 'is-down');
    });
  };
})();

/* SEP: marca a tela quando o infográfico é deitado (ver nr10.css) */
document.addEventListener('load', function (e) {
  var img = e.target;
  if (!img || img.tagName !== 'IMG' || !img.closest) return;
  var tela = img.closest('.qs-screen.is-image.has-split');
  if (tela) tela.classList.toggle('is-wide', img.naturalWidth > img.naturalHeight * 1.4);
}, true);
