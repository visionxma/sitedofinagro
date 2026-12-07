/* Medição de visitas do site do FINAGRO (Google Analytics 4, propriedade "FINAGRO — site").
   Carrega depois da página, para não disputar a primeira pintura, e anota o que interessa à captação:
   de que página e de que lugar da página a pessoa abriu o app ou a loja, que arquivo baixou, que calculadora usou.
   Junto com o GA vem o Microsoft Clarity (projeto "FINAGRO — site"): mapa de cliques e de rolagem e gravação
   anônima da sessão, para ver onde a pessoa toca e onde desiste. Carrega no mesmo momento tardio do GA.

   Mede sempre, com opção de recusar (ordem do Victor, 07/12/2026: "as pessoas não aceitam cookies; tem que
   medir de qualquer maneira"). A estatística anônima roda por legítimo interesse (LGPD, art. 7º, IX):
   Consent Mode v2 com analytics_storage 'granted' e publicidade (ad_*) 'denied' até o "Ok". Um aviso
   informativo no pé da página oferece "Ok" e "Recusar"; quem recusa passa analytics_storage a 'denied',
   o Clarity para (clarity('consent', false)) e não volta a carregar. A escolha fica em localStorage
   (finagro-medicao); qualquer link href="#cookies" ou [data-cookies] reabre o aviso. */
(function () {
  var ID = 'G-YYGR0D3JM2';
  var CLARITY = 'zpfb56bdn5';
  var CHAVE = 'finagro-medicao';
  var POLITICA = 'https://projeto.finagro.app/pol%C3%ADtica-de-privacidade';
  function lido() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function grava(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }
  var escolha = lido();
  var recusou = escolha === 'recusado';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    ad_storage: escolha === 'ok' ? 'granted' : 'denied',
    ad_user_data: escolha === 'ok' ? 'granted' : 'denied',
    ad_personalization: escolha === 'ok' ? 'granted' : 'denied',
    analytics_storage: recusou ? 'denied' : 'granted'
  });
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

  function aplica(ok) {
    var v = ok ? 'granted' : 'denied';
    window.gtag('consent', 'update', { ad_storage: v, ad_user_data: v, ad_personalization: v, analytics_storage: v });
    if (ok) { recusou = false; if (carregado) sobeClarity(); }
    else { recusou = true; if (clarityNoAr) { try { window.clarity('consent', false); } catch (e) {} } }
  }

  var ESTILO =
    '.fm-aviso{position:fixed;left:0;right:0;bottom:0;z-index:2147483000;background:#0a2208;color:#fff;' +
    'padding:.875rem 1rem calc(.875rem + env(safe-area-inset-bottom,0px));box-shadow:0 -16px 40px -14px rgba(0,0,0,.45);' +
    'transform:translateY(100%);transition:transform .38s cubic-bezier(.22,1,.36,1)}' +
    '.fm-aviso[data-visivel="sim"]{transform:none}' +
    '.fm-caixa{max-width:72rem;margin-inline:auto;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:.75rem 1.25rem}' +
    '.fm-texto{margin:0;font-size:.875rem;line-height:1.45;color:rgba(255,255,255,.88);overflow-wrap:break-word}' +
    '.fm-texto a{color:#9fe870}' +
    '.fm-acoes{display:flex;gap:.5rem}' +
    '.fm-btn{min-height:2.75rem;min-width:2.75rem;padding:0 1rem;border-radius:9999px;border:1px solid transparent;font:inherit;' +
    'font-size:.875rem;font-weight:700;cursor:pointer;white-space:nowrap;transition:transform .15s cubic-bezier(.22,1,.36,1)}' +
    '.fm-btn:active{transform:scale(.98)}.fm-btn:focus-visible{outline:2px solid #9fe870;outline-offset:2px}' +
    '.fm-btn--ok{background:#9fe870;color:#0a2208}.fm-btn--nao{background:transparent;color:#fff;border-color:rgba(255,255,255,.55)}' +
    '@media (max-width:30rem){.fm-texto{font-size:.8125rem}.fm-btn{padding:0 .85rem}}' +
    '@media (prefers-reduced-motion:reduce){.fm-aviso{transition:opacity .2s linear;transform:none;opacity:0}.fm-aviso[data-visivel="sim"]{opacity:1}}';

  function monta() {
    if (document.querySelector('.fm-aviso')) return;
    if (!document.getElementById('fm-estilo')) {
      var st = document.createElement('style'); st.id = 'fm-estilo'; st.textContent = ESTILO; document.head.appendChild(st);
    }
    var b = document.createElement('div');
    b.className = 'fm-aviso';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Aviso de medição');
    b.dataset.visivel = 'nao';
    b.innerHTML = '<div class="fm-caixa"><p class="fm-texto">Usamos medição anônima para melhorar o site. ' +
      '<a href="' + POLITICA + '" rel="noopener">Privacidade</a></p><div class="fm-acoes">' +
      '<button type="button" class="fm-btn fm-btn--nao" data-fm="nao">Recusar</button>' +
      '<button type="button" class="fm-btn fm-btn--ok" data-fm="ok">Ok</button></div></div>';
    document.body.appendChild(b);
    requestAnimationFrame(function () { requestAnimationFrame(function () { b.dataset.visivel = 'sim'; }); });
    b.addEventListener('click', function (ev) {
      var x = ev.target.closest && ev.target.closest('[data-fm]');
      if (!x) return;
      var ok = x.getAttribute('data-fm') === 'ok';
      grava(ok ? 'ok' : 'recusado');
      aplica(ok);
      b.dataset.visivel = 'nao';
      setTimeout(function () { b.remove(); }, 400);
    });
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('[data-cookies], a[href="#cookies"]');
    if (!a) return;
    ev.preventDefault();
    try { localStorage.removeItem(CHAVE); } catch (e) {}
    monta();
  });
  if (!escolha) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', monta); else monta();
  }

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
