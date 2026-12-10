// Molde omni-calculadora (03/11/2026): /calculadora-de-arroba clonada da página RENDERIZADA de
// https://www.omnicalculator.com/biology/cattle-per-acre (captura em captura/, regra `rota-de-seo-e-clone-de-lp-diferente`).
// A estrutura é a da Omni, 1:1, com as classes da origem (MUI + Emotion, css-*) e o CSS dela escopado em
// .mx-omni-calculadora: a coluna do título e do artigo à esquerda, a calculadora presa à direita (no celular,
// título → calculadora → artigo), e a coluna de anúncio da direita. Trocam a marca, as cores, a família da letra,
// o texto e a mídia; o espaço de anúncio vira o cartão do FINAGRO; o herói de tela inteira é a regra da casa.
// Cabeçalho e rodapé são os do site (os da Omni ficam fora).
//
// desenho(c) serve aos dois modos com a MESMA marcação:
//   - origem: c = os textos da Omni (origem.mjs); é o que a prova fotografa contra captura/ref-<L>.png;
//   - vestido: c = o guia do FINAGRO (vestir(kit)); é o que vai ao ar.
// A grade de conteúdo leva data-mx-secao="0": a Omni é uma seção só (cabeçalho + calculadora + artigo).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const AQUI = path.dirname(new URL(import.meta.url).pathname);
export const meta = { id: 'omni-calculadora', referencia: 'https://www.omnicalculator.com/biology/cattle-per-acre', secoes: [0] };

// ---------- ícones: os traços da própria Omni, lidos da captura (o mesmo SVG nos dois modos) ----------
const CAP = (n) => fs.readFileSync(path.join(AQUI, 'captura', 'secoes-html', `${n}.html`), 'utf8');
const C1 = CAP('01'); const C2 = CAP('02');
// o <svg> inteiro que começa depois da n-ésima ocorrência de `marca`
function svgDepois(html, marca, n = 1) {
  let i = -1;
  for (let k = 0; k < n; k++) { i = html.indexOf(marca, i + 1); if (i < 0) return ''; }
  const a = html.indexOf('<svg', i); const b = html.indexOf('</svg>', a);
  return a < 0 ? '' : html.slice(a, b + 6).replace(/\s(?:data-testid|data-cwv-id)="[^"]*"/g, '');
}
export const ICONE = {
  pino: svgDepois(C1, 'css-ice1cx'),
  menu: svgDepois(C1, 'css-1r4327b'),
  info: svgDepois(C1, 'css-16nmauw'),
  setaSel: svgDepois(C1, 'css-3psocr'),
  setaCampo: svgDepois(C1, 'ebihci20 css-1lkzqf1'),
  partilhar: svgDepois(C1, 'css-1wimxrb'),
  sim: svgDepois(C1, 'css-17isk14', 1),
  nao: svgDepois(C1, 'css-17isk14', 2),
  seta: svgDepois(C1, 'edr4q9s3'),
  caixa: svgDepois(C2, 'css-h1sy1a'),
  abrir: svgDepois(C2, 'css-95xv7f'),
  coracao: svgDepois(C2, 'css-1kgckwl'),
  relacionadas: svgDepois(C2, 'css-ptwd18">Related'),
};
const semAria = (s) => s.replace('<svg ', '<svg aria-hidden="true" ');

// ---------- campo da calculadora (o mesmo bloco da Omni para entrada, escolha, nota e resultado) ----------
// f = { rotulo (HTML do rótulo), tipo: 'numero' | 'escolha' | 'radio' | 'nota' | 'saida', controle (HTML do
//       input/select/b), unidade: { pre } | { escolha, sufixo } | { sufixo }, info (o "i" ao lado do rótulo),
//       menu (os ícones de fixar e de menu da Omni; só no modo origem), opcoes (rádio: [{ texto, marcado }]) }
const LINHA_ROTULO = (f) => `<div class="MuiStack-root eluu14r0 css-10hhruv"><div class="e1sg38d40 MuiBox-root css-1mcfug4"><label class="MuiFormLabel-root MuiFormLabel-colorPrimary e1sg38d41 css-b9ftt3"${f.para ? ` for="${f.para}"` : ''}><span><span class="e1d7mzls0 css-1hkbkgm e1msga1e0"><p>${f.rotulo}</p></span></span></label>${f.info ? `<button class="MuiButtonBase-root  eluu14r1 css-16nmauw" type="button" aria-label="Mais sobre este campo">${ICONE.info}</button>` : ''}</div>${f.menu ? `<div class="MuiStack-root e70sacu2 css-z1qvxm"><div class="MuiStack-root e70sacu3 css-1dlcqcm"><span class=" css-ice1cx e1cvqcwi3">${ICONE.pino}</span></div><div class="MuiStack-root e70sacu3 css-5uxhxh"><button class="MuiButtonBase-root e70sacu0 css-1r4327b" type="button" aria-label="Menu do campo">${ICONE.menu}</button></div></div>` : ''}</div>`;
const SUFIXO = (t, classe = 'css-1d1g8ss') => `<span class="ek22ylm0 ${classe}"><span><span class="e1d7mzls0 css-n02rmg e1msga1e0"><p>${t}</p></span></span></span>`;
function unidade(u) {
  if (!u) return '';
  if (u.pre) return `<div class="MuiStack-root e463cf40 css-d3sc9w"><div class="MuiStack-root e1lhx9w10 css-11eit90"><pre class="e12ziedp0 css-1dgq327">${u.pre}</pre></div></div>`;
  if (u.escolha) return `<div class="MuiStack-root e463cf40 css-d3sc9w"><div class="MuiStack-root e1lhx9w10 css-11eit90">${u.prefixo ? SUFIXO(u.prefixo, 'css-1pnv6i6') : ''}<div class="MuiFormControl-root css-1qk38wv"><div class="MuiInputBase-root MuiInput-root MuiInputBase-colorPrimary MuiInputBase-formControl MuiInputBase-adornedStart MuiNativeSelect-root eoflem90 css-jzzixk">${u.escolha}<select class="MuiNativeSelect-select MuiNativeSelect-outlined MuiInputBase-input MuiInput-input MuiInputBase-inputAdornedStart css-1k0qwqn" aria-label="Unidade" tabindex="-1"></select><span class="MuiNativeSelect-icon MuiNativeSelect-iconOutlined css-3psocr ejw5v540">${ICONE.setaSel}</span></div></div>${u.sufixo ? SUFIXO(u.sufixo) : ''}</div></div>`;
  return SUFIXO(u.sufixo);
}
function campo(f) {
  const abre = '<div class="MuiStack-root e1sq0h121 css-14x7uy8"><div class="e1sq0h120 MuiBox-root css-1c10p5x"><div class="css-1hnoqte ep6fzj20">';
  const fecha = '</div></div><div></div><div></div></div>';
  if (f.tipo === 'nota') return `${abre}<section class="css-8atqhb e1fn8oq70"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 css-bdbpq5"><div class="e1uannp91 eyp6nl00 MuiBox-root css-xcpgy2"><div class="MuiStack-root css-1mzerio"><div class="e1uannp90 MuiBox-root css-1l19kgc"><span><span class="e1d7mzls0 css-1wczmee e1msga1e0"><p>${f.texto}</p></span></span></div></div></div></div></section>${fecha}`;
  let corpo;
  if (f.tipo === 'escolha') {
    corpo = `<div class="MuiStack-root efz8wpr0 css-1ki5gx1"><div class="MuiStack-root e2pg2ka0 css-1sg2jx4"><div class="MuiInputBase-root MuiInput-root MuiInput-underline MuiInputBase-colorPrimary MuiInputBase-formControl MuiNativeSelect-root ebihci20 css-1lkzqf1">${f.controle}${ICONE.setaCampo}</div></div></div>`;
  } else if (f.tipo === 'radio') {
    corpo = `<div class="MuiFormGroup-root MuiRadioGroup-root ef52lx53 css-19bmn7h"${f.grupo ? ` role="radiogroup"` : ''}>${f.opcoes.map((o) => `<div class="ef52lx52 MuiBox-root css-1k1qpoj"><label class="MuiFormControlLabel-root MuiFormControlLabel-labelPlacementEnd ef52lx50 css-e7sdmt"><span class="MuiButtonBase-root MuiRadio-root MuiRadio-colorPrimary PrivateSwitchBase-root MuiRadio-root MuiRadio-colorPrimary${o.marcado ? ' Mui-checked' : ''} MuiRadio-root MuiRadio-colorPrimary css-3ke6zh"><input class="PrivateSwitchBase-input css-j8yymo" type="radio" name="${f.nome}" value="${o.valor ?? o.texto}"${o.marcado ? ' checked=""' : ''}><span font-size="medium" class="${o.marcado ? 'css-ja63e5 ekx49wl1' : 'css-y2lvw6 ekx49wl0'}"></span></span><span class="MuiTypography-root MuiTypography-body1 MuiFormControlLabel-label css-jd93ke"><span><span><span class="ef52lx51 e1d7mzls0 css-1wk2eaf e1msga1e0"><p>${o.texto}</p></span></span></span></span></label></div>`).join('')}</div>`;
  } else {
    const linha = f.tipo === 'saida' ? 'css-ax68tr' : 'css-1sg2jx4';
    corpo = `<div class="MuiStack-root e2pg2ka0 ${linha}"><div class=" css-13gc0vo e13syryt0"><div class="e1p28byl0 MuiBox-root css-1uyjhp6">${f.controle}</div></div>${unidade(f.unidade)}</div>`;
  }
  return `${abre}<div class="MuiFormControl-root MuiFormControl-fullWidth e1u1hphh0 css-1vwwgd8"${f.atributos || ''}><section class="MuiStack-root css-pb4y8c">${LINHA_ROTULO(f)}${corpo}</section></div>${fecha}`;
}

// Botões da Omni (MUI), repetidos.
const BTN = 'MuiButtonBase-root MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButton-colorPrimary';
const BTN_LARGO = `${BTN} MuiButton-fullWidth`;
const ligacao = (href, miolo, classe, extra = '') => (href ? `<a class="${classe}" href="${href}"${extra}>${miolo}</a>` : `<button class="${classe}" type="button"${extra}>${miolo}</button>`);

// Uma seção do artigo: { id, h2 (HTML), corpo (HTML de dentro do bloco de texto) } ou { anuncio } (só a origem).
const secaoArtigo = (s) => (s.anuncio != null ? s.anuncio
  : `<section${s.id != null ? ` id="${s.id}"` : ''} class="css-qtz96j extknxd0${s.classe ? ` ${s.classe}` : ''}"${s.atributos || ''}>${s.h2 ? `<h2 class="css-2x7k91"${s.h2id ? ` id="${s.h2id}"` : ''}>${s.h2}</h2>` : ''}<div class="css-h9evcv extknxd1">${s.corpo}</div></section>`);
export const blocoTexto = (html, extra = '') => `<div class="e1yds0yu0 css-1lzep9t e1msga1e1"><div class="textBlock${extra}">${html}</div></div>`;

export function desenho(c) {
  const k = c.calc; const a = c.artigo;
  return `<div class="__variable_c6f0e5 __variable_9ffbd9 mx-raiz">
${c.heroi || ''}<div class="css-orrxxk mx-moldura"><div class="css-hs0yah"><div class="css-19n8cc0"><div class="css-15nh2jv" data-mx-secao="0">
<div class="eryz31s3 MuiBox-root css-1beh4vp"><div class="MuiStack-root ecv4fqv0 css-1d795yb"><div class="ecv4fqv2 MuiBox-root css-b1sb7g"><span class="css-fvmhk7">${c.cabecalho.antes}<time datetime="${c.cabecalho.iso}"><span class="css-1d2x4pz">${c.cabecalho.data}</span></time></span></div>${c.cabecalho.titulo}</div></div>
<div class="eryz31s4 MuiBox-root css-1n1w40m"><div class="eryz31s2 MuiBox-root css-5ccpen"><div class="e1t5m9210 MuiBox-root css-1fyo3pu"><div class="e1t5m9211 MuiBox-root css-4y92m5"><div class="css-1w0toct ej92w0w1"><section class="edr5piu0 eyp6nl00 MuiBox-root css-1nvwcph"${k.atributos || ''}><div class="MuiStack-root css-pb4y8c"><div class="MuiStack-root edr5piu1 css-mmxyo5">
<section class="MuiStack-root ezhckis0 css-1cf8o5n"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 css-bdbpq5">${k.topo || ''}<section class="e7ajr7w0 eyp6nl00 MuiBox-root css-ksaqyc">${k.campos.map(campo).join('')}</section></div></section>
<section class="MuiStack-root ezhckis0 css-1cf8o5n"><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 css-bdbpq5"><header class="e1lk6d8d0 eyp6nl00 MuiBox-root css-tnah1y"><div class="MuiStack-root e1094bdu0 css-150ggov"><h2 class="css-1iseecw"><div><div class="e1d7mzls0 css-1bb2dds e1msga1e0"><p>${k.resultados}</p></div></div></h2></div></header></div><div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation0 css-bdbpq5"><section class="e7ajr7w0 eyp6nl00 MuiBox-root css-xd49kz"${k.atributosSaida || ''}>${k.saidas.map(campo).join('')}</section></div>
<div class="MuiStack-root e1gqe1ym0 css-5oiz7s">${ligacao(k.principal.href, `<span class="css-pamnyg"><div class="MuiStack-root e1gqe1ym2 css-zg3t3m">${k.principal.icone ?? ICONE.partilhar}<p class="e1gqe1ym3 css-1dziwuj">${k.principal.texto}</p></div></span>`, `${BTN_LARGO} e1gqe1ym1 e1s43fdd0 css-1wimxrb`)}<div class="MuiStack-root e1gqe1ym5 css-gk2b8k">${k.secundarios.map((b) => ligacao(b.href, `<span class="css-pamnyg">${b.texto}</span>`, `${BTN_LARGO}${b.desligado ? ' Mui-disabled' : ''} e1gqe1ym6 e1s43fdd0 css-mgv8d0`, b.atributos || (b.desligado ? ' disabled=""' : ''))).join('')}</div></div>
<div class="MuiStack-root e8hc9ba0 css-1cfnh83"><p class="css-4lenk9">${k.pergunta.texto}</p><div class="MuiStack-root e8hc9ba1 css-ujyzja">${k.pergunta.botoes.map((b, n) => ligacao(b.href, `<div class="MuiStack-root e8hc9ba2 css-5obpky">${b.icone ?? (n ? ICONE.nao : ICONE.sim)}<p class="e8hc9ba4 css-cin94y">${b.texto}</p></div>`, `${BTN} e8hc9ba3 css-17isk14`)).join('')}</div></div></section>
</div></div></section></div></div>
<div class="e1t5m9212 MuiBox-root css-pm8p01"><div class="edr4q9s0 MuiBox-root css-1b1kr80"><span class="css-2cwhzi edr4q9s2"><p class="css-13fab74">${c.parecidas.titulo}</p></span>${c.parecidas.itens.map((i) => (i.href ? `<a class="css-ztxc5a edr4q9s3" href="${i.href}"><p class="css-13fab74">${i.texto}</p>${ICONE.seta}</a>` : `<span class="css-ztxc5a edr4q9s3"><p class="css-13fab74">${i.texto}</p>${ICONE.seta}</span>`)).join('')}${c.parecidas.fim ? (c.parecidas.fim.href ? `<a class="css-4og2g6 edr4q9s4" href="${c.parecidas.fim.href}"><p class="css-13fab74">${c.parecidas.fim.texto}</p>${ICONE.seta}</a>` : `<span class="css-4og2g6 edr4q9s4"><p class="css-13fab74">${c.parecidas.fim.texto}</p>${ICONE.seta}</span>`) : ''}</div></div><div class="MuiBox-root css-c6ywl1"></div></div></div>
<div class="eryz31s1 MuiBox-root css-16y7a9u"><section><article><header class="css-1gu5pdq e1oix2kc0">${a.topo}</header><div class="e19r2yyo0 MuiBox-root css-1lzq50d">${a.acoes}</div><nav class="css-1d9jjwl em71cdu0"${a.rotuloIndice ? ` aria-label="${a.rotuloIndice}"` : ''}><span class="css-1c1ge7q">${a.indiceTitulo}</span><ul class="css-d6m09u e4abfm90">${a.indice.map(([href, t]) => `<li><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineAlways e4abfm91 css-v0ohvg" href="${href}"><span class="css-1t5l7h">${t}</span></a></li>`).join('')}</ul></nav><div class="e1yn34ii0 MuiBox-root css-ccvrnr">${a.secoes.map(secaoArtigo).join('')}</div>${a.relacionadas}</article></section></div>
</div></div>${c.lado != null ? `<aside class="mx-lado"${c.ladoRotulo ? ` aria-label="${c.ladoRotulo}"` : ''}>${c.lado}</aside>` : ''}</div></div>
</div>`;
}

// Acordeão da Omni ("Based on 2 sources", "Related calculators"), feito com <details> (abre sem script).
export const acordeao = (classeRaiz, resumo, corpo, aberto = false) => `<details class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiAccordion-root MuiAccordion-rounded MuiAccordion-gutters ${classeRaiz}"${aberto ? ' open' : ''}><summary class="MuiAccordion-heading css-wnfue5">${resumo}</summary><div class="MuiAccordion-region">${corpo}</div></details>`;
export const fontesOmni = (rotulo, n, itens) => `<aside class="MuiBox-root css-0">${acordeao('euo4jp40 css-1rhfy1f', `<div class="euo4jp41 MuiBox-root css-h1sy1a">${ICONE.caixa}<span class="css-1uia971">${rotulo} <span class="css-13wnkww euo4jp46"><span class="css-1sbau8v">${n}</span><div class="css-95xv7f euo4jp42">${ICONE.abrir}</div></span></span></div>`, `<div class="MuiPaper-root MuiPaper-elevation MuiPaper-rounded MuiPaper-elevation1 MuiCard-root euo4jp45 css-19iod8r"><ol class="MuiList-root MuiList-padding euo4jp43 css-ana739">${itens.map((i) => `<li class="MuiListItem-root MuiListItem-gutters euo4jp44 css-1f04rw5"><span class="css-1wlasfu">${i}</span></li>`).join('')}</ol></div>`)}</aside>`;
export const relacionadasOmni = (rotulo, itens, aberto = false) => acordeao('e1ab8w510 css-be8fti', `<span class="MuiButtonBase-root MuiAccordionSummary-root e1ab8w511 css-e0188k"><span class="MuiAccordionSummary-content css-vuxf0f"><span class="${BTN} e1gp2c5b0 css-4ggmbg"><span class="css-ptwd18">${rotulo}</span>${ICONE.relacionadas}</span></span></span>`, `<div class="MuiAccordionDetails-root e1ab8w512 css-1yj5xrf"><ul class="css-d6m09u e4abfm90">${itens.map(([href, t]) => `<li><a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineAlways e4abfm91 css-v0ohvg" href="${href}"><span class="css-1t5l7h">${t}</span></a></li>`).join('')}</ul></div>`, aberto);

// ---------- o guia do FINAGRO vestido na marcação acima ----------
const SCRIPT_MOLDE = `<script>
(() => {
  // "Voltar ao exemplo": cada campo da calculadora volta ao valor de partida e a conta refaz.
  const caixa = document.querySelector('[data-calc]');
  const limpar = document.querySelector('[data-mx-limpar]');
  if (caixa && limpar) limpar.addEventListener('click', () => {
    [].forEach.call(caixa.querySelectorAll('[data-campo]'), (c) => { c.value = c.defaultValue; c.dispatchEvent(new Event('input', { bubbles: true })); });
    const p = caixa.querySelector('[data-campo]'); if (p) p.focus();
  });
  // FAQ: "Ver mais perguntas (+N)" com N contado; sem pergunta escondida, o botão some.
  const lista = document.querySelector('[data-mx-faq]');
  const botao = document.querySelector('[data-mx-faq-mais]');
  if (lista && botao) {
    const n = lista.querySelectorAll('details.mx-faq-oculta').length;
    if (!n) botao.hidden = true; else botao.querySelector('[data-n]').textContent = '(+' + n + ')';
    botao.addEventListener('click', () => { [].forEach.call(lista.querySelectorAll('details.mx-faq-oculta'), (d) => d.classList.remove('mx-faq-oculta')); botao.hidden = true; });
  }
})();
</script>`;

const UNIDADE = { peso: 'kg', rend: '%', preco: 'R$/@', cabecas: 'cab.' };
const SUFIXO_SAIDA = { arrobas: '@' };
const VISIVEIS = 5;
const PLACA = '<img alt="" width="40" height="40" class="mx-placa" src="/assets/marca/finagro-placa-240.webp">';

export function vestir(kit) {
  const { g, esc, rico, APP, PLAY } = kit;
  const c = kit.calc;
  const iso = (g.atualizado || '').slice(0, 10);
  const app = kit.secoes.find((s) => s.id === 'no-finagro');
  const corpoSecao = (s) => {
    let html = ''; const partes = [];
    const fecha = () => { if (html) { partes.push(blocoTexto(html)); html = ''; } };
    for (const b of s.blocos) {
      const t = Object.keys(b)[0]; const v = b[t];
      if (t === 'tabela') { fecha(); partes.push(`<div class="tableBlock"><table class="tableBlock__table-striped tableBlock__table-compact tableBlock__font-size--regular tableBlock__border--bordered tableBlock__heading--top"><thead><tr>${v.colunas.map((x) => `<th scope="col"><p>${rico(x)}</p></th>`).join('')}</tr></thead><tbody>${v.linhas.map((l) => `<tr><th scope="row"><p>${rico(l[0])}</p></th>${l.slice(1).map((x) => `<td><p>${rico(x)}</p></td>`).join('')}</tr>`).join('')}</tbody></table></div>`); if (v.nota) html += `<p class="mx-nota-tabela">${rico(v.nota)}</p>`; }
      else if (t === 'destaque') { fecha(); partes.push(`<div class="textBlock textBlock__text-infoBox textBlock__text-infoBox--secondary"><p>${rico(v)}</p></div>`); }
      else html += kit.bloco(b);
    }
    fecha();
    return partes.join('');
  };
  const secoes = kit.secoes.filter((s) => s.id !== 'no-finagro').map((s) => ({ id: s.id, h2: esc(s.h2), corpo: corpoSecao(s) }));
  const telaApp = `<figure class="mx-print"><picture><source type="image/avif" srcset="/assets/telas/lotes-824.avif 824w, /assets/telas/lotes-1236.avif 1236w" sizes="(min-width: 64rem) 34rem, 92vw"><img src="/assets/telas/lotes-824.webp" width="824" height="${kit.TELAS?.lotes?.altura || 1782}" alt="${esc(kit.TELAS?.lotes?.alt || 'Lotes do FINAGRO com cabeças e peso bruto de cada lote')}" loading="lazy" decoding="async"></picture></figure>`;
  secoes.push({ id: app.id, h2: esc(app.h2), classe: 'mx-secao-app', corpo: blocoTexto(`<ul>${app.app.map((t) => `<li>${rico(t)}</li>`).join('')}</ul><p><strong>${esc(g.cta.forte)}</strong> ${esc(g.cta.texto)}</p>`) + `<div class="mx-app-acoes"><a class="mx-botao mx-botao--cheio" href="${APP}">Começar grátis</a><a class="mx-loja" href="${PLAY}" rel="noopener"><img height="54" width="182" alt="Baixar o FINAGRO na Google Play" src="/assets/marca/google-play-selo-372.webp"></a></div>` + telaApp });
  const faq = kit.faq('faq-omni');
  secoes.push({ id: 'perguntas-sec', h2: esc(g.faqTitulo || `Perguntas sobre ${g.curto.toLowerCase()}`), h2id: 'perguntas', classe: 'mx-faq-secao', corpo: `<div class="mx-faq" data-mx-faq>${faq.map((d, n) => (n < VISIVEIS ? d : d.replace('<details ', '<details class="mx-faq-oculta" '))).join('')}</div><div class="mx-faq-rodape"><button type="button" class="mx-botao mx-botao--linha" data-mx-faq-mais>Ver mais perguntas <span data-n></span></button></div>` });
  const indice = [['#calculadora', esc(g.calc.titulo)], ...secoes.map((s) => [`#${s.h2id || s.id}`, s.h2])];
  const relacionados = [...kit.veja, ...kit.estados, ...kit.vizinhos];
  const vistos = new Set(); const unicos = relacionados.filter((v) => (vistos.has(v.slug) ? false : vistos.add(v.slug)));
  return {
    heroi: `<section class="mx-heroi" aria-labelledby="mx-h1"><picture class="mx-heroi__foto"><source type="image/avif" srcset="/assets/heroi/pasto-1280.avif 1280w, /assets/heroi/pasto-1920.avif 1920w" sizes="100vw"><img src="/assets/heroi/pasto-1280.webp" srcset="/assets/heroi/pasto-1280.webp 1280w, /assets/heroi/pasto-1920.webp 1920w" sizes="100vw" width="1280" height="720" alt="" fetchpriority="high" decoding="async"></picture><div class="mx-heroi__miolo"><nav class="mx-migalhas" aria-label="Você está em"><ol><li><a href="/">FINAGRO</a></li><li><a href="/guias">Guias</a></li><li aria-current="page">${esc(g.curto)}</li></ol></nav><p class="mx-tipo"><span>${esc(kit.TIPOS[g.tipo])}</span><a href="/guias#${g.grupo}">${esc(kit.GRUPOS[g.grupo][0])}</a></p><h1 id="mx-h1">${esc(g.h1)}</h1><p class="mx-heroi__sub">${esc(g.resumo)}</p><div class="mx-heroi__acoes"><a class="mx-botao mx-botao--cheio" href="#calculadora">Calcular agora</a><a class="mx-botao mx-botao--claro" href="${APP}">Começar grátis</a></div></div></section>\n`,
    cabecalho: { antes: 'Atualizado em: ', iso, data: kit.data, titulo: kit.resposta('resposta mx-resposta') },
    calc: {
      atributos: ' role="group" aria-labelledby="calculadora" data-calc id="calculadora-cartao"',
      topo: `<h2 id="calculadora" class="mx-calc-titulo">${esc(g.calc.titulo)}</h2>`,
      campos: [
        ...c.campos.map((f) => ({ tipo: 'numero', rotulo: esc(f.rotulo), para: `${c.prefixo}-${f.id}`, controle: c.controle(f, ' class="e1bnbtrs0 css-g0szng e1p28byl1 mx-entrada" autocomplete="off"'), unidade: { pre: UNIDADE[f.id] || '' } })),
        { tipo: 'nota', texto: rico(g.calc.nota) },
      ],
      resultados: 'Resultado',
      atributosSaida: ' aria-live="polite"',
      saidas: c.saidas.map((s) => ({ tipo: 'saida', rotulo: esc(s.rotulo), controle: `<b class="e1bnbtrs0 css-dg51ux e1p28byl1 mx-saida" ${s.atributos}>${esc(s.inicial)}</b>`, unidade: SUFIXO_SAIDA[s.id] ? { sufixo: SUFIXO_SAIDA[s.id] } : null })),
      principal: { href: APP, texto: 'Guardar o lote no FINAGRO', icone: semAria(`<svg class="MuiSvgIcon-root MuiSvgIcon-fontSizeMedium e1gqe1ym4 css-14pl1yc" viewBox="0 0 32 32"><rect fill="currentColor" height="32" rx="16" width="32"></rect><path d="M10 16.5l4 4 8-9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>`) },
      secundarios: [{ texto: 'Voltar ao exemplo', atributos: ' data-mx-limpar' }, { href: PLAY, texto: 'Baixar no Android', atributos: ' rel="noopener"' }],
      pergunta: { texto: 'Pesou o lote? No FINAGRO o peso e as cabeças ficam na ficha de cada lote.', botoes: [] },
    },
    parecidas: {
      titulo: `Veja <span class="css-1bl6xbe edr4q9s5"> ${unicos.length} </span> páginas do mesmo assunto`,
      itens: unicos.map((v) => ({ href: `/${v.slug}`, texto: esc(v.curto) })),
      fim: { href: `/guias#${g.grupo}`, texto: `Todos os guias de ${esc(kit.GRUPOS[g.grupo][0]).toLowerCase()}` },
    },
    artigo: {
      topo: `<aside class="css-1rtu3sq e19mj7000 mx-autor"><div class="css-hesein ems00r50">${PLACA}</div><div class="e19mj7001 MuiBox-root css-zplrj0"><span class="css-ivm4bl"><div class="css-pqj6y4">Quem escreveu</div><div class="css-15gs7em e1qy43670"></div><span class="MuiBox-root css-0"><span class="css-6okfv8">Equipe FINAGRO</span>, com dados da Embrapa e do Cepea</span></span></div></aside>${fontesOmni('Baseado em', `${g.fontes.length} fontes`, g.fontes.map((f) => `<a class="MuiTypography-root MuiTypography-inherit MuiLink-root MuiLink-underlineAlways e1m93u600 css-jon3uo" href="${esc(f.url)}" rel="noopener">${esc(f.nome)}</a>`))}<aside class="e1oix2kc1 css-1kgckwl efo0yb0">${ICONE.coracao}<span class="css-1uia971">Grátis até <span class="css-1sbau8v">1.000</span> animais com ficha no FINAGRO</span></aside>`,
      acoes: `<a class="${BTN} e1gp2c5b0 css-1qmjemv mx-acao" href="${APP}"><span class="css-ptwd18">Começar grátis</span></a><a class="${BTN} e1gp2c5b0 css-1qmjemv mx-acao" href="${PLAY}" rel="noopener"><span class="css-ptwd18">Baixar no Android</span></a><a class="${BTN} e1gp2c5b0 css-1qmjemv mx-acao" href="/guias"><span class="css-ptwd18">Todos os guias</span></a>`,
      rotuloIndice: 'Seções desta página',
      indiceTitulo: 'Nesta página',
      indice,
      secoes,
      relacionadas: relacionadasOmni('Calculadoras e guias relacionados', [...unicos.map((v) => [`/${v.slug}`, esc(v.curto)]), ['/guias', 'Todos os guias']], true),
    },
    ladoRotulo: 'FINAGRO no celular e no computador',
    lado: `<div class="mx-lado__cartao"><div class="mx-lado__marca">${PLACA}<strong>FINAGRO</strong></div><p>Rebanho, lavoura, dinheiro e equipe da fazenda no celular e no computador.</p><ul><li>Grátis até 1.000 animais com ficha</li><li>Lote sem limite de cabeças</li><li>Sem cartão</li></ul><a class="mx-botao mx-botao--cheio" href="${APP}">Começar grátis</a><a class="mx-loja" href="${PLAY}" rel="noopener"><img height="54" width="182" alt="Baixar o FINAGRO na Google Play" src="/assets/marca/google-play-selo-372.webp" loading="lazy"></a></div>`,
  };
}

// O CSS do molde vai com a versão no endereço (o gerador só versiona /assets no CSS do site, não em assets/moldes/).
const versao = () => {
  const css = path.join(AQUI, 'molde.css');
  return fs.existsSync(css) ? crypto.createHash('sha256').update(fs.readFileSync(css)).digest('hex').slice(0, 8) : '0';
};

export function render(kit) {
  return kit.abrir([`/assets/moldes/omni-calculadora.css?v=${versao()}`], { chassiEmCamada: true })
    + `<main id="conteudo" class="mx-omni-calculadora" data-molde="omni-calculadora">\n${desenho(vestir(kit))}\n</main>\n`
    + kit.fechar(kit.calc.script + SCRIPT_MOLDE);
}
