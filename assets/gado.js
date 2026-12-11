// Pecuária no município (/gado...): contador dos números da cidade e entrada das barras do gráfico de 11 anos.
// O conteúdo nunca depende deste arquivo: o HTML já traz os números e as barras inteiras; aqui só se anima, e só ao
// entrar na tela. Com "menos movimento" o número fica parado e as barras só esmaecem (o CSS cuida disso).
(() => {
  const menos = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const temIO = 'IntersectionObserver' in window;
  const fmt = new Intl.NumberFormat('pt-BR');

  // variação com sinal ganha a cor do sinal (vermelho para queda)
  document.querySelectorAll('.gd-kpis b').forEach((b) => {
    const t = b.textContent.trim();
    if (/^[−-]/.test(t)) b.dataset.sinal = 'menos';
    else if (/^\+/.test(t)) b.dataset.sinal = 'mais';
  });

  // barras: índice para o escalonamento e o gatilho de entrada
  const graficos = [...document.querySelectorAll('.gd-grafico')];
  graficos.forEach((g) => g.querySelectorAll('.gd-barras > li').forEach((li, i) => li.style.setProperty('--i', i)));

  // contador: de 0 até o valor, no formato pt-BR, com o relógio do performance.now()
  const contar = (b) => {
    const alvo = +b.dataset.contar;
    if (!Number.isFinite(alvo) || alvo <= 0) return;
    const dur = 1200, ini = performance.now();
    b.style.minWidth = b.offsetWidth + 'px'; // a caixa não dança enquanto os dígitos mudam
    const passo = (agora) => {
      const p = Math.min(1, (agora - ini) / dur), e = 1 - Math.pow(1 - p, 3);
      b.textContent = fmt.format(Math.round(alvo * e));
      if (p < 1) requestAnimationFrame(passo);
      else { b.textContent = fmt.format(alvo); b.style.minWidth = ''; }
    };
    b.textContent = '0';
    requestAnimationFrame(passo);
  };

  if (!temIO) return;
  graficos.forEach((g) => g.classList.add('gd-pronto'));
  const ob = new IntersectionObserver((entradas) => {
    entradas.forEach((en) => {
      if (!en.isIntersecting) return;
      ob.unobserve(en.target);
      if (en.target.matches('.gd-grafico')) en.target.classList.add('gd-visto');
      else contar(en.target);
    });
  }, { threshold: 0.35 });
  graficos.forEach((g) => ob.observe(g));
  if (!menos) document.querySelectorAll('.gd b[data-contar]').forEach((b) => ob.observe(b));
})();
