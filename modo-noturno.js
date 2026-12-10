/* Modo noturno: botão de lua ao lado da Transcrição. A escolha fica salva no navegador.
   Sem escolha salva, abre no modo claro. O tema é um atributo no <html>
   (data-tema="noturno"); quem pinta é o modo-noturno.css e as variáveis do nr10-paginas.css. */
(function () {
  var KEY = 'sep-tema';
  var root = document.documentElement;

  function lido() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function inicial() {
    var s = lido();
    return s === 'noturno' ? 'noturno' : 'claro';
  }

  // aplica antes de desenhar a página, para não piscar
  root.setAttribute('data-tema', inicial());

  function aplicar(tema, salvar) {
    root.setAttribute('data-tema', tema);
    if (salvar) { try { localStorage.setItem(KEY, tema); } catch (e) {} }
    var btn = document.getElementById('btnTema');
    if (!btn) return;
    var noturno = tema === 'noturno';
    btn.setAttribute('aria-pressed', noturno ? 'true' : 'false');
    btn.setAttribute('aria-label', noturno ? 'Modo noturno ligado. Tocar para voltar ao modo claro' : 'Modo claro ligado. Tocar para ligar o modo noturno');
    btn.title = noturno ? 'Modo claro' : 'Modo noturno';
    var rot = btn.querySelector('.qs-tool-label');
    if (rot) rot.textContent = noturno ? 'Claro' : 'Noturno';
  }

  function iniciar() {
    var btn = document.getElementById('btnTema');
    if (!btn) return;
    aplicar(root.getAttribute('data-tema') || 'claro', false);
    btn.addEventListener('click', function () {
      aplicar(root.getAttribute('data-tema') === 'noturno' ? 'claro' : 'noturno', true);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
