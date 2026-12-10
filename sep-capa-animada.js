/* Capa animada — NR 10 SEP (ver o comentário no sep-capa-animada.css). Tudo em código, sem vídeo. */
(function () {
  var IW = 1670, IH = 941;
  var home = document.getElementById('home');
  var photo = document.querySelector('.qs-home-photo');
  var img = document.getElementById('homePhotoImg');
  if (!photo || !img || photo.querySelector('.sc-fx')) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var layer = document.createElement('div');
  layer.className = 'sc-fx';
  layer.setAttribute('aria-hidden', 'true');

  /* cabos da linha (da torre para a eletricista) */
  var CABOS = [
    'M667 433 C 740 330, 850 190, 955 0',
    'M793 400 C 840 330, 900 230, 943 143',
    'M803 513 C 850 460, 900 400, 945 335',
    'M807 553 C 900 500, 1000 440, 1127 333',
    'M993 87 L 1130 0'
  ];
  var LUZES = [['', 355, 748], ['t', 540, 745], ['', 888, 683], ['t', 948, 693], ['', 595, 708], ['t', 850, 775]];

  var svg = '<svg class="sc-fx-svg" viewBox="0 0 ' + IW + ' ' + IH + '" preserveAspectRatio="none">' +
    '<defs>' +
      '<radialGradient id="scSolG"><stop offset="0" stop-color="#fffbe6" stop-opacity="1"/><stop offset=".35" stop-color="#ffd76a" stop-opacity=".7"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="scRaioG" x1="0" x2="1"><stop offset="0" stop-color="#fff1b8" stop-opacity=".9"/><stop offset="1" stop-color="#fff1b8" stop-opacity="0"/></linearGradient>' +
      /* o pulso passa por trás do passarinho */
      '<mask id="scMask" maskUnits="userSpaceOnUse" x="0" y="0" width="' + IW + '" height="' + IH + '">' +
        '<rect width="' + IW + '" height="' + IH + '" fill="#fff"/>' +
        '<ellipse cx="1045" cy="420" rx="62" ry="58" fill="#000"/>' +
      '</mask>' +
    '</defs>';
  /* raios do sol girando devagar */
  svg += '<g class="sc-raios">';
  for (var r = 0; r < 12; r++) {
    svg += '<polygon points="300,640 560,628 560,652" fill="url(#scRaioG)" transform="rotate(' + (r * 30) + ' 300 640)"/>';
  }
  svg += '</g><circle class="sc-sol" cx="300" cy="640" r="95" fill="url(#scSolG)"/>';
  svg += '<g mask="url(#scMask)">';
  CABOS.forEach(function (d, i) {
    svg += '<path class="sc-pulso t" pathLength="1000" d="' + d + '" style="animation-delay:' + (-(i * 0.7)).toFixed(2) + 's"/>';
    svg += '<path class="sc-pulso y" pathLength="1000" d="' + d + '" style="animation-delay:' + (-(i * 0.9 + 2)).toFixed(2) + 's"/>';
  });
  svg += '</g>';
  LUZES.forEach(function (l, i) {
    svg += '<circle class="sc-luz ' + l[0] + '" cx="' + l[1] + '" cy="' + l[2] + '" r="7" style="animation-delay:' + (-(i * 0.45)).toFixed(2) + 's"/>';
  });
  svg += '</svg>';
  layer.innerHTML = svg;

  /* notinhas saindo do bico do passarinho */
  ['♪', '♫', '♪'].forEach(function (t, i) {
    var n = document.createElement('span');
    n.className = 'sc-nota n' + (i + 1);
    n.textContent = t;
    n.style.left = (1075 / IW * 100) + '%';
    n.style.top = (365 / IH * 100) + '%';
    layer.appendChild(n);
  });

  var fala = document.createElement('div');
  fala.className = 'sc-fala';
  layer.appendChild(fala);
  photo.insertBefore(layer, photo.querySelector('.qs-home-veil'));

  /* a camada fica exatamente sobre a foto (cover, alinhada à direita) */
  function place() {
    var w = photo.clientWidth, h = photo.clientHeight;
    if (!w || !h) return;
    var iw = img.naturalWidth || IW, ih = img.naturalHeight || IH;
    var s = Math.max(w / iw, h / ih);
    var rw = iw * s, rh = ih * s;
    layer.style.width = rw + 'px';
    layer.style.height = rh + 'px';
    layer.style.left = (w - rw) + 'px';
    layer.style.top = ((h - rh) / 2) + 'px';
    layer.style.setProperty('--u', (rh / IH) + 'px');
  }
  place();
  img.addEventListener('load', place);
  window.addEventListener('resize', place);
  if (window.ResizeObserver) new ResizeObserver(place).observe(photo);

  /* balão de fala da eletricista: desligado a pedido (mude para true para voltar) */
  var COM_FALA = false;
  if (!COM_FALA) { fala.remove(); return; }
  var FRASES = [
    'Oi! Que bom ter você aqui! 👋',
    'Bora aprender a trabalhar com <b>segurança</b> no SEP?',
    'Clique em <b>Iniciar</b> e vamos juntos! ⚡'
  ];
  function mostra(html) {
    fala.classList.remove('is-on');
    fala.innerHTML = '';
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    var i = 0;
    Array.prototype.forEach.call(tmp.childNodes, function (node) {
      var words = node.nodeType === 3 ? node.textContent.split(' ') : [null];
      words.forEach(function (w) {
        if (w === '') return;
        var s = document.createElement('span');
        if (w === null) s.appendChild(node.cloneNode(true)); else s.textContent = w;
        s.style.setProperty('--i', i++);
        fala.appendChild(s);
        fala.appendChild(document.createTextNode(' '));
      });
    });
    void fala.offsetWidth;
    fala.classList.add('is-on');
  }
  if (reduce) { mostra(FRASES[0]); return; }
  var k = 0, timer = null;
  function visivel() { return !home || !home.hidden; }
  function proxima() {
    clearTimeout(timer);
    if (!visivel()) { timer = setTimeout(proxima, 1200); return; }
    var f = FRASES[k % FRASES.length];
    mostra(f);
    var hold = 1800 + f.split(' ').length * 400;
    k++;
    timer = setTimeout(function () {
      fala.classList.remove('is-on');
      timer = setTimeout(proxima, k % FRASES.length === 0 ? 2200 : 700);
    }, hold);
  }
  timer = setTimeout(proxima, 900);
})();
