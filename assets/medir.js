/* Medição de visitas do site do FINAGRO (Google Analytics 4, propriedade "FINAGRO — site").
   Carrega depois da página, para não disputar a primeira pintura, e anota o que interessa à captação:
   de que página e de que lugar da página a pessoa abriu o app ou a loja, que arquivo baixou, que calculadora usou.
   Junto com o GA vem o Microsoft Clarity (projeto "FINAGRO — site"): mapa de cliques e de rolagem e gravação
   anônima da sessão, para ver onde a pessoa toca e onde desiste. Carrega no mesmo momento tardio do GA.

   Mede sempre e sem aviso na tela (ordem do Victor, 07/12/2026: "tirar o aviso de cookies, não ajuda em
   nada"). Consent Mode v2 nasce 'granted' nos quatro sinais (analytics_storage, ad_storage, ad_user_data e
   ad_personalization) e o Clarity carrega sempre. A recusa existe fora da tela: o link "Recusar a medição"
   do rodapé (ou qualquer a[href="#cookies"] / [data-cookies]) guarda 'recusado' em localStorage
   (finagro-medicao), passa os quatro sinais a 'denied' e para o Clarity (clarity('consent', false)).
   Recusa já guardada continua valendo nas visitas seguintes. */
(function () {
  var ID = 'G-YYGR0D3JM2';
  var CLARITY = 'zpfb56bdn5';
  var CHAVE = 'finagro-medicao';
  function lido() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function grava(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }
  var escolha = lido();
  var recusou = escolha === 'recusado';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  var v0 = recusou ? 'denied' : 'granted';
  window.gtag('consent', 'default', { ad_storage: v0, ad_user_data: v0, ad_personalization: v0, analytics_storage: v0 });
  window.gtag('js', new Date());
  window.gtag('config', ID);

  var carregado = false;
  function carregar() {
    if (carregado) return;
    carregado = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
    if (!recusou) sobeClarity();
  }
  var clarityNoAr = false;
  function sobeClarity() {
    if (clarityNoAr) { try { window.clarity('consent'); } catch (e) {} return; }
    clarityNoAr = true;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY);
  }
  if (document.readyState === 'complete') setTimeout(carregar, 1500);
  else window.addEventListener('load', function () { setTimeout(carregar, 1500); });
  ['pointerdown', 'keydown', 'scroll'].forEach(function (e) { window.addEventListener(e, carregar, { once: true, passive: true }); });

  function recusa() {
    grava('recusado');
    recusou = true;
    window.gtag('consent', 'update', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
    if (clarityNoAr) { try { window.clarity('consent', false); } catch (e) {} }
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('[data-cookies], a[href="#cookies"]');
    if (!a) return;
    ev.preventDefault();
    recusa();
    a.textContent = 'Medição recusada';
    a.setAttribute('aria-live', 'polite');
  });

  var pagina = location.pathname.replace(/\/$/, '') || '/';
  function evento(nome, extra) {
    var d = { pagina: pagina };
    for (var k in extra) d[k] = extra[k];
    window.gtag('event', nome, d);
  }
  function lugar(el) {
    var s = el.closest('.topo, .rodape, .artigo__acoes, .cta-artigo, .artigo__convite, .veja, .heroi, .baixar, section[id]');
    if (!s) return 'corpo';
    return s.id || String(s.className).split(' ')[0];
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a, button') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    if (/app\.finagro\.app/.test(h)) evento('abrir_app', { lugar: lugar(a) });
    else if (/play\.google\.com|apps\.apple\.com|finagro-apk\./.test(h)) evento('abrir_loja', { lugar: lugar(a) });
    else if (/^\/arquivos\//.test(h)) evento('baixar_arquivo', { arquivo: h.split('/').pop() });
    else if (a.hasAttribute('data-copiar')) evento('copiar_modelo', {});
    else if (a.hasAttribute('data-imprimir')) evento('imprimir_modelo', {});
  }, true);

  var calc = document.querySelector('[data-calc]');
  if (calc) {
    var usou = function () { calc.removeEventListener('input', usou); evento('usar_calculadora', {}); };
    calc.addEventListener('input', usou);
  }
})();
