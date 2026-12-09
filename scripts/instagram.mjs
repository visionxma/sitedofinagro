// Escreve as páginas do Instagram (/instagram e as filhas por criação) a partir de conteudo/instagram.mjs.
// Os blocos <!--gerado:X--> (cabeça, topo, perguntas, IA, rodapé e JSON-LD) quem preenche é o scripts/gerar.mjs,
// rodado logo depois:  node scripts/instagram.mjs && node scripts/gerar.mjs
import fs from 'node:fs';
import path from 'node:path';
import { PAGINAS_IG, UTM, ENTIDADE, TESTE_DIAS } from '../conteudo/instagram.mjs';

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const semTags = (s) => s.replace(/<[^>]+>/g, '');

// Selos OFICIAIS das lojas em português, cada um na loja dele: App Store e Google Play (a ficha da Play está no ar,
// conferida em 07/12/2026; o APK de /android segue no menu e no rodapé). 09/12/2026, correção do Victor: o da Play saía
// num retângulo BRANCO (o AVIF antigo não tem transparência) e os dois tinham alturas diferentes. Agora o da Play é o
// recorte justo do selo oficial com fundo transparente, e a moldura (mesma altura, mesmo raio, contorno e brilho verde)
// é da caixa .ig-selo, igual nos dois.
const selos = (lugar) => `<div class="ig-selos">
      <a class="ig-selo ig-selo--apple" href="${ENTIDADE.ios}" target="_blank" rel="noopener" data-lugar="${lugar}" aria-label="Baixar na App Store (abre em nova aba)"><img src="/assets/marca/app-store-selo.svg" width="120" height="40" alt="Baixar na App Store"></a>
      <a class="ig-selo ig-selo--play" href="${ENTIDADE.android}" target="_blank" rel="noopener" data-lugar="${lugar}" aria-label="Disponível no Google Play (abre em nova aba)"><picture><source type="image/avif" srcset="/assets/marca/google-play-selo-pt.avif"><img src="/assets/marca/google-play-selo-pt.webp" width="444" height="132" alt="Disponível no Google Play"></picture></a>
    </div>`;

// "Já tem conta? Entrar" como botão secundário de verdade (09/12/2026, correção do Victor: a palavra sublinhada parecia
// texto). Vidro com contorno, ícone de entrada e alvo de 52px; o "Já tem conta?" é a linha de cima do botão (como o
// "Baixar na" dos selos), escrito em data-pre e pintado pelo CSS, para o texto do link continuar "Entrar" (o portão
// hero-capta procura essa palavra). Não compete com o "Criar conta grátis": sem cor cheia, letra menor.
const ICONE_ENTRAR = '<svg class="ig-entrar__icone" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 3h3a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3h-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path class="ig-entrar__seta" d="M3 12h11M10 8l4 4-4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const entrar = (slug, lugar) => `<a class="ig-entrar" href="${UTM(slug, lugar)}" data-pre="Já tem conta?" aria-label="Já tem conta? Entrar">${ICONE_ENTRAR}<span class="ig-entrar__txt">Entrar</span></a>`;

const celular = (tela, alt, classe = '', carregar = 'lazy') => `<div class="ig-iphone${classe}"><img class="ig-iphone__moldura" src="/assets/telas/iphone-16-pro-max-preto.webp" width="481" height="991" alt="" decoding="async"${carregar === 'eager' ? ' fetchpriority="high"' : ' loading="lazy"'}><div class="ig-iphone__tela"><span class="ig-iphone__status" aria-hidden="true"><span>9:41</span></span><picture><source type="image/avif" srcset="/assets/telas/${tela}-824.avif 824w, /assets/telas/${tela}-1236.avif 1236w" sizes="(min-width: 64rem) 22rem, 46vw"><img src="/assets/telas/${tela}-824.webp" width="824" height="1670" ${carregar === 'eager' ? '' : 'loading="lazy" '}decoding="async" alt="${esc(alt)}"></picture></div><span class="ig-iphone__ilha" aria-hidden="true"></span></div>`;

const CRIACOES = [
  ['/instagram/gado-de-corte', 'Gado de corte', 'Peso, arroba e lucro por lote.', 'perfil-corte'],
  ['/instagram/gado-de-leite', 'Gado de leite', 'Litros, vacas e custo do litro.', 'perfil-leite'],
  ['/instagram/custos', 'Custos da fazenda', 'Onde vai cada real da fazenda.', 'velho-jeito'],
];

function pagina(pg) {
  const raiz = pg.caminho === '/instagram';
  const migalha = raiz ? '' : `<nav class="ig-migalha" aria-label="Você está em"><a href="/instagram">FINAGRO</a><span aria-hidden="true">/</span><span aria-current="page">${esc(pg.curto)}</span></nav>`;
  const [t1, t2] = pg.h1;
  const outras = CRIACOES.filter(([c]) => c !== pg.caminho);
  const criacoes = raiz ? CRIACOES : [['/instagram', 'Visão geral', 'Tudo o que o app faz na fazenda.', 'perfil-lavoura'], ...outras];
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(pg.titulo)}</title>
<meta name="description" content="${esc(pg.descricao)}">
<link rel="canonical" href="https://finagro.app${pg.caminho}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#06140a">
<!--gerado:cabeca-->
<!--/gerado:cabeca-->
<link rel="preload" href="/assets/fontes/outfit-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fontes/afacad-flux-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/assets/instagram.css">
<script>document.documentElement.classList.add('js');</script>
</head>
<body class="ig">
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<!--gerado:topo-->
<!--/gerado:topo-->
<main id="conteudo" data-ig="${pg.slug}">

<!-- 1ª TELA (copilot.money + organizze): uma frase só, o ganho concreto, os selos e a arte do app subindo do pé -->
<section class="ig-heroi" id="inicio" aria-labelledby="ig-titulo">
  <div class="ig-heroi__luz" aria-hidden="true"></div>
  <div class="ig-casca ig-heroi__texto">
    ${migalha}
    <p class="ig-kicker"><span class="ig-kicker__estrelas" aria-hidden="true">★★★★★</span> ${esc(pg.kicker)}</p>
    <h1 id="ig-titulo"><span>${t1}</span> <span>${t2}</span></h1>
    <p class="ig-heroi__sub">${esc(pg.sub)}</p>
    <div class="ig-acoes">
      <a class="botao botao--cheio ig-criar" href="${UTM(pg.slug, 'heroi')}">Criar conta grátis</a>
      ${entrar(pg.slug, 'heroi-entrar')}
    </div>
    ${selos('heroi')}
  </div>
  <div class="ig-leque" aria-label="Telas reais do app FINAGRO">
    ${celular(pg.telas[0][0], pg.telas[0][1], ' ig-iphone--esq', 'eager')}
    ${celular(pg.telas[1][0], pg.telas[1][1], ' ig-iphone--meio', 'eager')}
    ${celular(pg.telas[2][0], pg.telas[2][1], ' ig-iphone--dir', 'eager')}
  </div>
</section>

<!-- A DOR EM NÚMERO (irancho: rentabilidade na língua do pecuarista; regra problema-maior-que-o-preco) -->
<section class="ig-secao ig-dor" id="dor" aria-labelledby="dor-titulo">
  <div class="ig-casca">
    <h2 class="ig-h2 revelar" id="dor-titulo">${pg.dor.titulo[0]} <span>${pg.dor.titulo[1]}</span></h2>
    <ul class="ig-numeros">
${pg.dor.itens.map(([n, u, t]) => `      <li class="revelar"><strong><span data-contar="${esc(n)}">${esc(n)}</span> <small>${esc(u)}</small></strong><p>${esc(t)}</p></li>`).join('\n')}
    </ul>
  </div>
</section>

<!-- RECURSOS (copilot.money: frase grande + a tela real do app, alternando os lados) -->
<section class="ig-secao ig-recursos" id="recursos" aria-label="O que o FINAGRO faz">
  <div class="ig-casca">
${pg.recursos.map(([tela, rotulo, titulo, texto], k) => `    <article class="ig-recurso${k % 2 ? ' ig-recurso--inv' : ''}">
      <div class="ig-recurso__texto revelar">
        <p class="ig-rotulo">${esc(rotulo)}</p>
        <h2 class="ig-h2">${titulo}</h2>
        <p>${esc(texto)}</p>
        <a class="ig-link" href="${UTM(pg.slug, 'recurso-' + (k + 1))}">Começar grátis <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      </div>
      <div class="ig-recurso__arte revelar">${celular(tela, `${rotulo}: tela real do app FINAGRO`)}</div>
    </article>`).join('\n')}
  </div>
</section>

<!-- PROVA: nota real da loja, depoimento real e o prêmio real -->
<section class="ig-secao ig-prova" id="avaliacoes" aria-labelledby="prova-titulo">
  <div class="ig-casca">
    <h2 class="ig-h2 revelar" id="prova-titulo">Quem usa <span>recomenda.</span></h2>
    <ul class="ig-fatos">
      <li class="revelar"><strong>5,0</strong><span>nota na Google Play</span></li>
      <li class="revelar"><strong>${TESTE_DIAS} dias</strong><span>com tudo liberado</span></li>
      <li class="revelar"><strong>R$ 0</strong><span>para sempre no Grátis</span></li>
      <li class="revelar"><strong>Campeão</strong><span>do Coding Quest</span></li>
    </ul>
    <figure class="ig-depoimento revelar">
      <blockquote cite="https://play.google.com/store/apps/details?id=com.raykkony.fblogin&amp;showAllReviews=true"><p>“Calcula a área sem Internet perfeitamente bem e de maneira interessante.”</p></blockquote>
      <figcaption><strong>Arthur Azevedo</strong> · avaliação de 5 estrelas na Google Play, 10/03/2026</figcaption>
    </figure>
    <p class="ig-origem revelar">Nascido no IFMA, campus Pedreiras (MA), e campeão do Coding Quest. <a href="https://projeto.finagro.app/premia%C3%A7%C3%B5es">Ver a história e as premiações</a></p>
  </div>
</section>

<!-- UMA PÁGINA POR CRIAÇÃO (farmbrite.com) -->
<section class="ig-secao ig-criacoes" id="criacoes" aria-labelledby="criacoes-titulo">
  <div class="ig-casca">
    <h2 class="ig-h2 revelar" id="criacoes-titulo">Feito para a <span>sua criação.</span></h2>
    <ul class="ig-cartoes">
${criacoes.map(([href, nome, linha, foto]) => `      <li class="revelar"><a class="ig-cartao" href="${href}"><picture><source type="image/avif" srcset="/assets/fotos/${foto}-800.avif"><img src="/assets/fotos/${foto}-800.webp" width="800" height="534" loading="lazy" decoding="async" alt=""></picture><span class="ig-cartao__texto"><strong>${esc(nome)}</strong><span>${esc(linha)}</span></span></a></li>`).join('\n')}
    </ul>
  </div>
</section>

<!-- PERGUNTAS E RESPOSTAS (irancho.com.br) -->
<section class="ig-secao ig-perguntas" id="perguntas" aria-labelledby="perguntas-titulo">
  <div class="ig-casca">
    <h2 class="ig-h2 revelar" id="perguntas-titulo">${esc(pg.faqTitulo)}</h2>
<!--gerado:faq-->
<!--/gerado:faq-->
  </div>
</section>

<!-- CHAMADA FINAL (organizze: o ganho e os dois selos) -->
<section class="ig-secao ig-chamada" id="comecar" aria-labelledby="chamada-titulo">
  <div class="ig-casca">
    <h2 class="ig-h2 revelar" id="chamada-titulo">Comece hoje. <span>É grátis para sempre.</span></h2>
    <p class="revelar">${TESTE_DIAS} dias com tudo liberado, sem cartão. Depois, o plano Grátis continua seu.</p>
    <div class="ig-acoes revelar">
      <a class="botao botao--cheio ig-criar" href="${UTM(pg.slug, 'final')}">Criar conta grátis</a>
      ${entrar(pg.slug, 'final-entrar')}
    </div>
    ${selos('final')}
  </div>
</section>

</main>
<!--gerado:pergunte-ia-->
<!--/gerado:pergunte-ia-->
<!--gerado:rodape-->
<!--/gerado:rodape-->
<!--gerado:jsonld-->
<!--/gerado:jsonld-->
<script src="/script.js" defer></script>
<script src="/assets/instagram.js" defer></script>
</body>
</html>
`;
}

fs.mkdirSync(path.join(RAIZ, 'instagram'), { recursive: true });
for (const pg of PAGINAS_IG) {
  const arq = path.join(RAIZ, pg.caminho.slice(1) + '.html');
  fs.writeFileSync(arq, pagina(pg));
  console.log('escrita', path.relative(RAIZ, arq), `(${semTags(pg.h1.join(' '))})`);
}
