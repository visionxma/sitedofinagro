/* Páginas do Instagram (/instagram e filhas), 07/12/2026.
   1) Origem do cadastro: quem chega por /ig/story, /ig/reels, /ig/anuncio… traz utm_campaign e utm_content na URL;
      os links para o app (app.finagro.app) levam essa origem junto do lugar do botão, para o cadastro dizer de onde veio.
   2) Contador animado nos números da dor (só com movimento liberado; sem script o número já está escrito). */
(function () {
  var q = new URLSearchParams(location.search);
  var veio = q.get('utm_content');
  var campanha = q.get('utm_campaign');
  if (q.get('utm_source') === 'instagram' && (veio || campanha)) {
    [].forEach.call(document.querySelectorAll('a[href*="app.finagro.app"]'), function (a) {
      try {
        var u = new URL(a.href);
        if (veio) u.searchParams.set('utm_content', veio + '_' + (u.searchParams.get('utm_content') || ''));
        if (campanha) u.searchParams.set('utm_campaign', campanha);
        a.href = u.toString();
      } catch (e) {}
    });
  }

  var nums = [].slice.call(document.querySelectorAll('[data-contar]'));
  var calmo = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!nums.length || calmo || !('IntersectionObserver' in window)) return;
  function contar(el) {
    var alvo = parseFloat(String(el.getAttribute('data-contar')).replace(',', '.'));
    if (!isFinite(alvo) || alvo < 2) return;
    var dur = 1100, ultimo = performance.now(), andado = 0;
    function passo(agora) {
      andado += Math.min(agora - ultimo, 50); /* cada quadro anda no máximo 50 ms: aba que volta não pula o fim */
      ultimo = agora;
      var t = Math.min(1, andado / dur);
      var v = Math.round(alvo * (1 - Math.pow(1 - t, 3)));
      el.textContent = String(v);
      if (t < 1) requestAnimationFrame(passo); else el.textContent = el.getAttribute('data-contar');
    }
    el.textContent = '0';
    requestAnimationFrame(passo);
  }
  var obs = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { contar(e.target); obs.unobserve(e.target); } });
  }, { threshold: 0.6 });
  nums.forEach(function (n) { obs.observe(n); });
})();
