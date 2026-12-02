// Molde xe-conversor (02/11/2026): /alqueire-em-hectare clonada da página RENDERIZADA de
// https://www.xe.com/currencyconverter/ (captura em captura/, regra `rota-de-seo-e-clone-de-lp-diferente`).
// A estrutura de cada seção é a da xe, 1:1, com as classes utilitárias da origem (Tailwind v4) e o CSS dela
// escopado em .mx-xe-conversor; trocam a marca, as cores (papel por papel), a família de letra, o texto e a mídia.
// Cabeçalho e rodapé são os do site (o rodapé e a barra de anúncio da xe ficam fora).
//
// desenho(c) serve aos dois modos com a MESMA marcação:
//   - origem: c = os textos e a mídia da xe (origem.mjs); é o que a prova fotografa contra captura/ref-<L>.png;
//   - vestido: c = o guia do FINAGRO (vestir(kit)); é o que vai ao ar.
// Cada seção leva data-mx-secao com o índice da fatia do <main> da xe (0–7, 9, 10; a 8 é o espaço do anúncio
// do Google, vazio na captura, e a 11 é o rodapé da xe).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const AQUI = path.dirname(new URL(import.meta.url).pathname);
export const meta = { id: 'xe-conversor', referencia: 'https://www.xe.com/currencyconverter/', secoes: [0, 1, 2, 3, 4, 5, 6, 7, 9, 10] };

// Ícones da xe (Phosphor, MIT): os mesmos traços nos dois modos.
const s256 = (d, classe, extra = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" fill="currentColor" viewBox="0 0 256 256" class="${classe}" aria-hidden="true"${extra}><path d="${d}"></path></svg>`;
const D = {
  baixo: 'M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z',
  info: 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z',
  lapis: 'M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z',
  enviar: 'M227.32,28.68a16,16,0,0,0-15.66-4.08l-.15,0L19.57,82.84a16,16,0,0,0-2.49,29.8L102,154l41.3,84.87A15.86,15.86,0,0,0,157.74,248q.69,0,1.38-.06a15.88,15.88,0,0,0,14-11.51l58.2-191.94c0-.05,0-.1,0-.15A16,16,0,0,0,227.32,28.68ZM157.83,231.85l-.05.14,0-.07-40.06-82.3,48-48a8,8,0,0,0-11.31-11.31l-48,48L24.08,98.25l-.07,0,.14,0L216,40Z',
  mais: 'M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z',
  seta: 'M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z',
  direita: 'M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z',
  banco: 'M24,104H48v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16H208V104h24a8,8,0,0,0,4.19-14.81l-104-64a8,8,0,0,0-8.38,0l-104,64A8,8,0,0,0,24,104Zm40,0H96v64H64Zm80,0v64H112V104Zm48,64H160V104h32ZM128,41.39,203.74,88H52.26ZM248,208a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H240A8,8,0,0,1,248,208Z',
};
const TROCA = '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 17" aria-hidden="true" class="size-4 rotate-90 text-greyblue-400 md:rotate-0"><path fill="currentColor" fill-rule="evenodd" d="m11.726 1.273 2.387 2.394H.667V5h13.446l-2.386 2.393.94.94 4-4-4-4-.94.94zM.666 12.333l4 4 .94-.94L3.22 13h13.447v-1.333H3.22l2.386-2.394-.94-.94-4 4z" clip-rule="evenodd"></path></svg>';
const ESTRELA = '<svg viewBox="0 0 24 24" width="16" height="16" class="block max-w-none CLS" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 1.5l3.09 6.97 7.41.69-5.6 4.94 1.66 7.4L12 17.77 5.44 21.5l1.66-7.4-5.6-4.94 7.41-.69z"></path></svg>';
export const estrelas = (fracoes) => fracoes.map((f) => `<span aria-hidden="true" class="relative inline-block" style="width: 16px; height: 16px;">${ESTRELA.replace('CLS', 'text-stroke-base')}<span class="absolute inset-0 overflow-hidden" style="width: ${f}%;">${ESTRELA.replace(' CLS', '')}</span></span>`).join('');

// Classes da xe, repetidas em vários componentes.
const BTN = 'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-xe-primary-500 [&amp;_svg]:shrink-0 border border-transparent';
const BTN_AZUL = `${BTN} bg-xe-primary-500 text-white hover:bg-xe-primary-450 active:bg-xe-primary-600`;
const BTN_PRETO = `${BTN} bg-black text-white hover:bg-xe-neutral-900 active:bg-xe-neutral-800 text-base flex-row-reverse [&amp;_svg]:transition-transform [&amp;_svg]:duration-200 hover:[&amp;_svg]:translate-x-1 px-6 py-3 w-full sm:w-auto`;
const BTN_CINZA_BANDA = 'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-xe-primary-500 [&amp;_svg]:shrink-0 border border-transparent bg-xe-neutral-400 text-xe-neutral-1000 transition-[filter] hover:brightness-95 active:brightness-90 text-base flex-row-reverse [&amp;_svg]:transition-transform [&amp;_svg]:duration-200 hover:[&amp;_svg]:translate-x-1 px-6 py-3 w-full sm:w-auto';
const BTN_HEROI = 'inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-xe-primary-500 data-[state=open]:border-2 data-[state=open]:border-xe-primary-500 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 rounded-full';
const BTN_HEROI_FIM = 'h-12 px-8 w-full md:w-auto disabled:pointer-events-auto disabled:bg-xe-neutral-300 disabled:text-xe-neutral-600 disabled:opacity-100 disabled:shadow-none disabled:hover:cursor-not-allowed';
const TEXTO_SECAO = 'text-base leading-normal md:text-xl [&amp;_p]:mb-0 [&amp;_p]:text-base [&amp;_p]:leading-normal md:[&amp;_p]:text-xl';
const CELULA = 'px-2 py-4 font-medium text-gray-950 first:pl-4 last:pr-4 md:basis-1/6 md:first:basis-2/6';
const KICKER = 'block text-sm leading-8 font-medium tracking-[0.7px] uppercase';

const fieldset = (f, lado) => `<fieldset class="rounded-lg px-4 shadow-[inset_0_0_0_1px] shadow-gray-250 transition-shadow focus-within:shadow-[inset_0_0_0_2px] focus-within:shadow-xe-primary-500 hover:shadow-[inset_0_0_0_2px] hover:shadow-xe-primary-500 md:px-6 w-full max-w-full min-w-full ${lado} md:w-[calc(50%-4px)] md:max-w-[calc(50%-4px)] md:min-w-[calc(50%-4px)]" role="none"><legend class="-ml-2 bg-white px-2 text-left text-sm text-xe-neutral-800 md:text-base"${f.legendaPara ? '' : ' aria-hidden="true"'}>${f.legenda}</legend><div class="h-17 w-full pb-3">${f.sr ? `<p class="sr-only">${f.sr}</p>` : ''}<div class="flex h-full content-center"><div class="h-auto grow self-center overflow-hidden"><div class="flex w-full [&amp;&gt;div]:w-full! [&amp;&gt;div]:justify-start! [&amp;&gt;div]:border-none! [&amp;&gt;div]:p-0! [&amp;&gt;div]:text-2xl! [&amp;&gt;div]:font-semibold! [&amp;&gt;div]:text-greyblue-400! [&amp;&gt;div]:outline-hidden!"><div class="flex w-full items-center justify-between self-stretch overflow-hidden rounded-lg bg-transparent p-3 text-gray-950! placeholder:text-gray-750 placeholder:opacity-30 focus:shadow-none border border-solid border-gray-300 focus-within:z-10 focus-within:border-none! focus-within:outline-2 focus-within:outline-blue-500 focus-within:outline-solid"><span class="amount-input flex items-center whitespace-nowrap">${f.valor}</span></div></div></div><div class="flex min-w-20 shrink-0 cursor-pointer items-center justify-between gap-1 text-lg/6 ml-1 max-w-[50%] [&amp;_#currency-full-name]:hidden md:[&amp;_#currency-full-name]:inline mx-moeda"><div class="flex min-w-0 flex-1 items-center">${f.marca}<span class="inline-block min-w-12.5 truncate text-left font-semibold">${f.sigla}<span id="currency-full-name" class="text-xe-neutral-700">${f.nome}</span></span></div>${s256(D.baixo, 'size-4 min-w-4 transition-transform')}${f.seletor || ''}</div></div></div></fieldset>`;

// Uma linha da tabela da xe: as células trazem o conteúdo; `cel.oculta` repete o `hidden md:flex` da coluna de variação.
const linhaTabela = (l) => `<tr class="flex items-center even:[&amp;&gt;div:first-child]:bg-gray-150 group mx-linha"><td class="flex h-18 items-center first:border-t-0 w-auto min-w-0 flex-1 rounded-xl mx-faixa" colspan="5"><span class="mx-tr"><span class="flex px-2 font-medium text-gray-950 last:pr-4 md:first:basis-2/6 shrink-0 basis-25 items-center py-0 first:pl-2 md:shrink md:basis-2/6 mx-c0"><span class="inline-flex items-center justify-center gap-2 rounded-full font-medium border border-transparent bg-transparent text-xe-neutral-1000 text-sm flex-row py-2 min-w-0 shrink-0 px-0 md:px-4 md:pl-2"><span class="flex items-center gap-2.5 text-left text-[17px] font-medium md:gap-3"><span class="relative size-6 shrink-0 overflow-hidden rounded-full mr-0 size-6! md:size-8!">${l.marca}</span><span class="hidden sm:inline">${l.nome}</span> <span class="sm:hidden">${l.sigla}</span></span></span></span>${l.celulas.map((c) => c.tipo === 'chip'
  ? `<span class="basis-1/4 ${CELULA} ${c.oculta ? 'hidden' : 'flex'} justify-center md:flex"><span class="rounded-full px-3 py-1 text-[15px] font-medium ${c.classe}"><span class="max-w-28 cursor-default truncate block">${c.texto}</span></span></span>`
  : c.tipo === 'grafico'
    ? `<span class="flex basis-1/4 ${CELULA} min-w-0 justify-center"><span class="block w-full max-w-30 min-w-8">${c.html}</span></span>`
    : `<span class="flex ${CELULA} min-w-20 shrink-0 basis-[30%] justify-center md:shrink"><span class="text-center text-[15px] md:truncate md:text-[17px]"><span class="tabular-nums">${c.texto}</span></span></span>`).join('')}<span class="py-4 font-medium text-gray-950 first:pl-4 last:pr-4 md:basis-1/6 md:first:basis-2/6 flex basis-[20%] justify-end px-4"><a class="${BTN_AZUL} text-sm flex-row px-4 py-2 min-w-fit shrink-0 whitespace-nowrap" aria-label="${l.acao.rotulo}" href="${l.acao.href}"${l.acao.atributos || ''}><span><span class="flex items-center gap-2">${s256(D.enviar, 'size-4 shrink-0 fill-current')}<span class="hidden md:inline-block">${l.acao.texto}</span></span></span></a></span></span></td></tr>`;

function tabelaXe(t) {
  return `<div class="mx-bloco-tabela">${t.legenda ? `<p class="mx-legenda">${t.legenda}</p>` : ''}<table class="mx-tabela-xe"${t.rotulo ? ` aria-label="${t.rotulo}"` : ''}><thead><tr class="flex items-center"><th colspan="5" class="flex items-center first:border-t-0 h-auto w-auto min-w-0 flex-1 pt-4 pb-4 md:pt-0 [&amp;&gt;div]:py-0 mx-faixa"><span class="mx-tr"><span class="${CELULA} flex shrink-0 basis-25 items-center md:shrink md:basis-2/6"><span class="relative flex items-center md:gap-2">${t.cab[0]}</span></span>${t.cab.slice(1).map((h, n) => `<span class="${t.cabOculta && n === 1 ? `basis-1/4 ${CELULA} hidden justify-center truncate text-[15px] md:flex` : `flex ${n === 0 ? 'px-2 py-4 font-medium text-gray-950 first:pl-4 last:pr-4 md:basis-1/6 md:first:basis-2/6 shrink-0 basis-[30%] justify-center truncate text-[15px] md:shrink' : `basis-1/4 ${CELULA} justify-center truncate text-[15px]`}`}"><span class="w-full truncate text-center">${h}</span></span>`).join('')}<span class="flex py-4 font-medium text-gray-950 first:pl-4 last:pr-4 md:basis-1/6 md:first:basis-2/6 min-w-fit basis-[20%] justify-end truncate px-1 text-[15px]">${t.cabAcao}</span></span></th></tr></thead><tbody><tr class="flex items-center"><td colspan="5" class="flex items-center first:border-t-0 h-16 w-auto min-w-0 flex-1 rounded-[14px] border-0 bg-xe-primary-900 mx-faixa"><span class="mx-tr"><span class="flex px-2 py-4 font-medium text-gray-950 first:pl-4 last:pr-4 md:first:basis-2/6 min-w-0 shrink-0 basis-25 pr-0! pl-2! md:shrink md:basis-2/6"><span class="min-w-20 shrink-0 inline-flex items-center justify-center rounded-full font-medium border border-transparent bg-transparent flex-row py-2 gap-2 px-0 text-base text-white md:gap-3 md:px-4 md:pl-2"><span class="relative size-6 shrink-0 overflow-hidden rounded-full mr-0 size-6! md:size-8!">${t.base.marca}</span> <span class="hidden sm:inline">${t.base.nome}</span><span class="sm:hidden">${t.base.sigla}</span>${s256(D.baixo, 'min-w-4 transition-transform')}</span></span>${t.base.valores.map((v) => `<span class="flex px-2 py-4 font-medium first:pl-4 last:pr-4 md:basis-1/6 md:first:basis-2/6 relative shrink-0 basis-[30%] items-center justify-center self-stretch text-[17px] text-white tabular-nums md:shrink mx-base-valor">${v}</span>`).join('')}</span></td></tr></tbody><tbody class="mt-2 mx-linhas">${t.linhas.map(linhaTabela).join('')}</tbody></table></div>`;
}

export function desenho(c) {
  const h = c.s0; const k = h.cartao;
  return `<div class="__variable_7f08ea __variable_7dcaba __variable_8e9900 __className_7f08ea mx-raiz">
<section class="relative w-full bg-linear-to-l from-blue-850 to-blue-700 bg-no-repeat mx-heroi" data-mx-secao="0"><div class="m-auto max-w-5xl px-4 py-8 md:px-10 md:pt-16 lg:pt-20 mx-heroi__miolo">${h.antes || ''}<h1 class="mb-2 text-center text-2xl font-semibold text-white md:mb-4 md:text-4xl">${h.h1}</h1><div class="mb-8 text-center text-sm font-light text-white md:text-2xl mx-sub">${h.sub}</div><div><div class="relative z-3 rounded-3xl bg-white px-4 pt-3 pb-6 shadow-3xl md:p-8 md:pt-6"${k.atributos || ''}>${k.topo || ''}<div class="relative flex flex-col md:flex-row mx-form">${fieldset(k.de, 'md:mr-1')}<div class="relative desktop-container:[&amp;_svg]:rotate-0"><span class="inline-flex rounded-full border border-solid border-gray-250 bg-white p-3 absolute -top-4 left-1/2 -translate-x-1/2 md:top-8 mx-troca" aria-hidden="true">${TROCA}</span></div>${fieldset(k.para, 'md:ml-1')}</div><div class="mt-6 flex flex-col justify-between gap-6 md:flex-row md:gap-2"><div><p class="text-lg font-semibold md:text-2xl text-xe-neutral-900">${k.taxa}</p><p class="mt-1 text-sm md:text-base text-xe-neutral-800">${k.quando}</p></div><div class="flex flex-col items-center gap-2 md:mt-0 md:flex-row md:gap-3"><div class="flex w-full flex-col-reverse gap-2 md:flex-row-reverse md:gap-3"><a class="${BTN_HEROI} bg-xe-neutral-400 text-center text-base font-medium text-xe-neutral-1000 transition-[filter] hover:brightness-95 active:brightness-90 ${BTN_HEROI_FIM}" href="${k.botoes[1].href}">${k.botoes[1].texto}</a><a class="${BTN_HEROI} bg-xe-primary-500 text-center text-base font-medium text-white transition-colors hover:bg-xe-primary-450 active:bg-xe-primary-600 ${BTN_HEROI_FIM}" href="${k.botoes[0].href}">${k.botoes[0].texto}</a></div></div></div></div><div class="relative z-2 mt-4 flex items-center justify-center text-center text-xs text-xe-neutral-800 md:mt-6 mx-aviso">${s256(D.info, 'mr-1 size-3.5 min-h-3.5 min-w-3.5')}<span>${h.aviso}</span></div>${h.depois || ''}</div></div><div class="absolute bottom-0 z-auto h-75 w-full overflow-hidden before:absolute before:top-0 before:-right-50 before:-bottom-25 before:-left-50 before:rounded-[100%] before:bg-white md:h-50 mx-curva"></div></section>
${banda(c.s1, 1, 'bg-white')}
<section class="flex justify-center bg-white py-20" data-mx-secao="2"><div class="flex w-full max-w-(--breakpoint-xl) flex-col px-5 md:px-10"><div class="mb-6 grid md:mb-8"><div class="heading-mixed-font text-center section-heading text-gray-900">${c.s2.titulo}</div><div class="${TEXTO_SECAO} text-[var(--atlas-content-secondary)] [&amp;_p]:text-[var(--atlas-content-secondary)] mx-auto mt-4 max-w-140 text-center">${c.s2.sub}</div></div><div>${c.s2.tabelas.map(tabelaXe).join('')}<div class="mt-4 flex flex-col items-center justify-between gap-4 md:flex-row"><a class="${BTN} border-xe-neutral-1000 bg-transparent text-xe-neutral-1000 hover:bg-xe-neutral-300 active:bg-xe-neutral-400 text-base flex-row px-6 py-3 w-full md:w-auto mx-botao-linha" href="${c.s2.botao.href}">${s256(D.mais, 'size-4 shrink-0')}<span>${c.s2.botao.texto}</span></a><div class="flex items-center gap-2.5">${c.s2.relogio}<div class="animate-fade text-[14px] text-xe-neutral-700 mx-nota">${c.s2.nota}</div></div></div></div></div></section>
<section class="relative flex justify-center md:pt-32 md:pb-20 pt-10 pb-10 bg-none bg-black lg:py-28 mx-escura" data-mx-secao="3"><div class="max-w-(--breakpoint-xl) px-6 md:px-10"><div class="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-20"><div class="flex flex-col items-center gap-4 py-4 md:items-start md:gap-6 lg:justify-center"><div class="heading-mixed-font text-white">${c.s3.titulo}</div><div class="${TEXTO_SECAO} text-white/64 [&amp;_p]:text-white/64">${c.s3.texto}</div>${c.s3.lista || ''}<div class="mt-3 flex w-full flex-wrap gap-2 sm:w-auto md:mt-4 md:gap-4">${c.s3.lojas}</div><figure class="relative mt-3 hidden w-32 text-center md:block">${c.s3.qr}</figure></div><figure class="flex justify-center text-center"><div class="w-full overflow-hidden rounded-3xl mx-midia">${c.s3.midia}</div></figure></div></div></section>
<section class="flex justify-center bg-[var(--atlas-surface-base)] py-20" data-mx-secao="4"><div class="flex w-full max-w-(--breakpoint-xl) flex-col px-4 md:px-10"><div class="mb-6 grid md:mb-8"><div class="heading-mixed-font text-center text-gray-900">${c.s4.titulo}</div><div class="${TEXTO_SECAO} text-[var(--atlas-content-secondary)] [&amp;_p]:text-[var(--atlas-content-secondary)] mt-4 text-center">${c.s4.sub}</div></div><div class="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 mx-ferramentas">${c.s4.cartoes.map((f, n) => `<div${f.id ? ` id="${f.id}"` : ''} class="${n ? '' : 'md:col-span-2'}"><div class="flex w-full overflow-hidden rounded-3xl bg-[var(--atlas-surface-level-02)] [aspect-ratio:4/3]${n ? '' : ' md:[aspect-ratio:8/3] md:items-center md:justify-center md:[&amp;&gt;svg]:h-[120%] md:[&amp;&gt;svg]:w-auto'}">${f.ilustracao}</div><div class="mt-5 flex flex-col items-start px-1"><h3 class="text-[20px] leading-[1.3] font-medium tracking-[-0.01em] [&amp;_p]:text-[20px] text-[var(--atlas-content-base)]"><div class="[&amp;_p]:mb-0"><p class="mb-6 text-base">${f.titulo}</p></div></h3><div class="mt-2 max-w-130 text-sm leading-[1.6] [&amp;_p]:mb-0 [&amp;_p]:text-sm text-[var(--atlas-content-secondary)]"><div class="[&amp;_p]:mb-0"><p class="mb-6 text-base">${f.texto}</p></div></div><a class="mt-3 flex items-center gap-2 text-sm font-semibold text-blue hover:underline hover:[&amp;_svg]:translate-x-1" href="${f.link.href}"${f.link.atributos || ''}>${f.link.texto}${s256(D.seta, 'transition-transform duration-200')}</a></div></div>`).join('')}</div>${c.s4.depois || ''}</div></section>
<section class="flex flex-col items-center justify-center gap-14 bg-content-stays-black py-20 mx-escura" data-mx-secao="5"><div class="flex w-full max-w-(--breakpoint-xl) flex-col gap-16 px-4 md:px-10"><div class="w-full"><div class="grid grid-cols-1 gap-16 lg:grid-cols-2"><div class="flex flex-col items-start justify-center"><div class="section-heading text-white"><div class="heading-mixed-font [&amp;_h3]:text-5xl"><div class="">${c.s5.titulo}</div></div></div><div class="${TEXTO_SECAO} text-white/64 [&amp;_p]:text-white/64 mt-4 text-left">${c.s5.texto}</div><a class="${BTN_AZUL} text-base flex-row-reverse [&amp;_svg]:transition-transform [&amp;_svg]:duration-200 hover:[&amp;_svg]:translate-x-1 px-6 py-3 mt-6 md:mt-8" href="${c.s5.botao.href}"><span>${c.s5.botao.texto}</span></a></div><div class="overflow-hidden rounded-[10px] border border-solid border-white/10 bg-[var(--code-window-body)] text-[var(--sh-string)] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] mx-janela"><div><div class="flex h-10 items-center gap-2 border-b border-solid border-white/[0.07] bg-[var(--code-window-bar)] px-4"><span class="size-[11px] shrink-0 rounded-full bg-[var(--code-window-close)]"></span><span class="size-[11px] shrink-0 rounded-full bg-[var(--code-window-minimise)]"></span><span class="size-[11px] shrink-0 rounded-full bg-[var(--code-window-zoom)]"></span><span class="mx-auto rounded-md bg-white/[0.07] px-3 py-0.5 font-mono text-[11px] text-white/50">${c.s5.janela.endereco}</span><span class="w-[49px] shrink-0"></span></div><div class="flex [scrollbar-width:none] items-end overflow-x-auto border-b border-solid border-white/[0.07] bg-[var(--code-window-tabs)] [&amp;::-webkit-scrollbar]:hidden mx-abas">${c.s5.janela.abas.map((a, n) => `<span${n ? '' : ' data-active=""'} class="cursor-pointer border-r border-solid border-white/[0.06] px-4 py-2.5 font-mono text-[12px] whitespace-nowrap text-white/40 transition-colors hover:text-white/70 data-active:bg-[var(--code-window-body)] data-active:text-white/95">${a}</span>`).join('')}</div><div class="py-4 font-mono text-[13px] leading-[24px]"><div class="min-h-84 overflow-x-auto mx-codigo"><pre><code class="font-mono">${c.s5.janela.codigo}</code></pre></div></div><div class="flex items-center justify-between border-t border-solid border-white/[0.07] bg-[var(--code-window-bar)] px-4 py-1.5 font-mono text-[11px] text-white/40"><span>${c.s5.janela.pe[0]}</span><span class="text-[var(--code-window-zoom)]">${c.s5.janela.pe[1]}</span></div></div></div></div></div></div><div class="flex w-full max-w-(--breakpoint-xl) flex-col gap-16 px-4 md:px-10"><div class="flex flex-col items-center gap-8"><p class="text-center text-[16px] text-white/70">${c.s5.selos.titulo}</p><div class="flex flex-wrap items-center justify-center gap-x-8 gap-y-6 md:gap-x-14 md:gap-y-8">${c.s5.selos.itens.map((i) => `<figure class="relative flex h-10 items-center justify-center">${i}</figure>`).join('')}</div></div></div></section>
<section id="${c.s6.id || 'reviews'}" class="relative flex justify-center md:pt-20 md:pb-20 pt-10 pb-10 bg-none bg-surface-level-02" data-mx-secao="6"><div class="w-full max-w-275 px-6"><div class="mb-14 flex flex-col items-center text-center"><span class="${KICKER} text-gray-dark mb-1">${c.s6.kicker}</span><div class="heading-mixed-font text-content-base">${c.s6.titulo}</div></div><ul class="mb-14 flex flex-wrap items-center justify-center gap-x-16 gap-y-6">${c.s6.notas.map((n) => `<li><${n.href ? `a href="${n.href}"` : 'span'} class="flex items-center gap-5 no-underline text-content-base"><span class="flex items-center gap-2">${n.marca}<span class="font-number text-xl font-semibold">${n.nome}</span></span><span class="flex items-center gap-0.5 ${n.cor}">${n.valor}</span></${n.href ? 'a' : 'span'}></li>`).join('')}</ul><div><div class="grid pb-15 perspective-distant">${c.s6.cartoes.map((f) => `<figure${f.atras ? ' aria-hidden="true" inert=""' : ''} class="bg-surface-base col-start-1 row-start-1 m-0 flex flex-col rounded-2xl p-10 shadow-[0_1px_2px_rgba(9,16,78,0.05)] transition-[transform,opacity] duration-500 ease-xeSpring motion-reduce:transition-none${f.classe ? ` ${f.classe}` : ''}" style="${f.estilo}">${f.miolo}</figure>`).join('')}</div>${c.s6.depois}</div></div></section>
<section class="bg-[var(--atlas-content-stays-black)] mx-escura" data-mx-secao="7"><div class="mx-auto grid max-w-(--breakpoint-xl) grid-cols-1 items-center gap-14 px-6 py-20 md:px-10 lg:grid-cols-2 lg:gap-20 lg:py-28"><div class="flex flex-col lg:order-last"><div class="flex flex-col items-start"><span class="${KICKER} text-white/85">${c.s7.kicker}</span><div class="heading-mixed-font [&amp;_h1]:section-heading [&amp;_h2]:section-heading [&amp;_h3]:section-heading items-start [&amp;_h1]:text-white [&amp;_h2]:text-white [&amp;_h3]:text-white mb-3"><div class="">${c.s7.titulo}</div></div><div class="${TEXTO_SECAO} text-white/64 [&amp;_p]:text-white/64 items-start mt-4"><div class="">${c.s7.texto}</div></div><div class="mt-6 flex w-full flex-wrap gap-3 sm:w-auto md:mt-8"><a class="${BTN_AZUL} text-base flex-row-reverse [&amp;_svg]:transition-transform [&amp;_svg]:duration-200 hover:[&amp;_svg]:translate-x-1 px-6 py-3 min-w-fit flex-1" href="${c.s7.botao.href}"><span class="relative flex items-center">${s256(D.seta, '', ' width="20" height="20"').replace(' class=""', '')}</span><span>${c.s7.botao.texto}</span></a></div></div></div><div class="relative aspect-square w-full overflow-hidden rounded-[28px]">${c.s7.foto}<div aria-hidden="true" class="absolute top-[42%] left-[16%] flex w-fit flex-col gap-[15px] rounded-[22px] bg-[var(--atlas-surface-base)] p-4 mx-ficha" style="translate: 0px 90px;"><div class="flex flex-col gap-8"><div class="flex items-start justify-between gap-10"><span class="rounded-full bg-[var(--atlas-surface-level-02)] px-[11px] py-1 font-number text-[13px] font-medium text-[var(--atlas-content-stays-black)]">${c.s7.ficha.rotulo}</span>${c.s7.ficha.marca}</div><p class="font-number text-[46px] leading-[0.97] font-medium tracking-[-1.86px] text-[var(--atlas-content-stays-black)]">${c.s7.ficha.valor}</p></div><p class="flex items-center gap-[7px] font-number text-[13px] font-medium tracking-[-0.26px] text-[var(--atlas-content-stays-black)] uppercase">${s256(D.banco, 'text-[var(--atlas-surface-brand)]', ' width="15" height="15"').replace(' width="1em" height="1em"', '')}${c.s7.ficha.pe}</p></div></div></div></section>
<section class="relative flex justify-center md:pt-20 md:pb-20 pt-10 pb-10 bg-white" data-mx-secao="9"><div class="w-full max-w-(--breakpoint-xl) px-4 md:px-10"><div class="grid gap-4"><div class="heading-mixed-font text-center text-gray-900"><span class="${KICKER} text-inherit">${c.s9.kicker}</span><div class="">${c.s9.titulo}</div></div></div><div class="mt-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mx-destinos">${c.s9.itens.map((i) => `<a${i.rotulo ? ` aria-label="${i.rotulo}"` : ''} class="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[var(--atlas-stroke-base)] bg-white px-4 py-3.5 transition-colors hover:border-gray-950${i.oculto ? ' mx-oculto' : ''}" href="${i.href}"><span class="flex min-w-0 items-center gap-3"><span class="relative shrink-0 overflow-hidden rounded-full mr-0 size-6 block">${i.marca}</span><span class="text-sm font-medium text-gray-950 truncate">${i.texto}</span></span>${s256(D.direita, 'shrink-0 text-xe-neutral-700 transition-transform group-hover:translate-x-0.5', ' width="16" height="16"').replace(' width="1em" height="1em"', '')}</a>`).join('')}</div><div class="flex justify-center py-6 pt-12"><a class="${BTN_HEROI} border border-xe-neutral-1000 bg-transparent text-center text-base font-medium text-xe-neutral-1000 transition-colors hover:bg-surface-level-03 active:bg-xe-neutral-400 h-12 px-8 disabled:pointer-events-auto disabled:bg-xe-neutral-300 disabled:text-xe-neutral-600 disabled:opacity-100 disabled:shadow-none disabled:hover:cursor-not-allowed" href="${c.s9.mais.href}">${c.s9.mais.texto}</a></div></div></section>
${banda(c.s10, 10, 'bg-blue-800')}
</div>`;
}

// Faixa de chamada da xe (fatias 1 e 10): título, texto opcional e botões.
function banda(b, secao, fundo) {
  return `<section class="relative isolate ${fundo} bg-[url('/cta-banner-background.webp')] bg-cover bg-center bg-no-repeat px-6 pt-16 md:pt-32 pb-16 md:pb-32 mx-banda" data-mx-secao="${secao}"><div class="relative z-10 m-auto flex w-full max-w-(--breakpoint-xl) flex-col items-center gap-9 text-center"><div class="flex flex-col items-center gap-4"><div class="heading-mixed-font section-heading text-white text-[clamp(28px,4vw,40px)]/[1.1] [&amp;_h2]:mb-0">${b.titulo}</div>${b.texto ? `<div class="max-w-170 text-xl text-greyblue-100 [&amp;_p]:mb-0 [&amp;_p]:[font-size:inherit] [&amp;_p]:leading-7">${b.texto}</div>` : ''}</div><div class="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap">${b.botoes.map((x, n) => `<a class="${n ? BTN_CINZA_BANDA : BTN_PRETO}" href="${x.href}"><span><span class="block">${x.texto}</span></span></a>`).join('')}</div></div></section>`;
}

// ---------- o guia do FINAGRO vestido na marcação acima ----------
const TIPOS = [['Paulista', 24200, 'SP'], ['Do norte', 27225, 'N'], ['Mineiro', 48400, 'MG'], ['Goiano', 48400, 'GO'], ['Baiano', 96800, 'BA']];
const fmt = (n, casas = 2) => n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
const sigla = (t, extra = '') => `<span class="mx-sigla${extra}" aria-hidden="true">${t}</span>`;

// Os alqueires em quadrados na mesma escala (lado = raiz da área em m²): a figura é a conta, não enfeite.
// Duas composições da MESMA figura: lado a lado no quadro largo do computador (8:3) e em 2×2 no quadro 4:3 do
// celular, onde a fileira de quatro deixava o rótulo com 8 px. Só uma aparece por largura (a outra é display:none,
// fora da árvore de acessibilidade).
const TIPOS_Q = [['Baiano', 96800], ['Mineiro e goiano', 48400], ['Do norte', 27225], ['Paulista', 24200]];
const haQ = (a) => fmt(a / 10000, a === 27225 ? 4 : 2);
const ROTULO_Q = 'Os tamanhos do alqueire em quadrados na mesma escala: baiano 9,68 ha, mineiro e goiano 4,84 ha, do norte 2,7225 ha e paulista 2,42 ha';
const quadradoQ = (i, n, a, x, base, l, dy1, dy2) => `<g class="mx-q mx-q--${i}"><rect x="${x.toFixed(1)}" y="${(base - l).toFixed(1)}" width="${l.toFixed(1)}" height="${l.toFixed(1)}" rx="3"/><text x="${(x + l / 2).toFixed(1)}" y="${base + dy1}" text-anchor="middle" class="mx-q__nome">${n}</text><text x="${(x + l / 2).toFixed(1)}" y="${base + dy2}" text-anchor="middle" class="mx-q__ha">${haQ(a)} ha</text></g>`;
function quadrados() {
  const grade = (id, w, h) => `<defs><pattern id="${id}" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="currentColor" stroke-opacity=".08"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#${id})"/>`;
  // largo: 0,82 px por metro (o baiano, 311 m de lado, fecha 255 px), apoiados na mesma linha, 40 px entre eles
  const e1 = 0.82; const vao = 40; const base = 286;
  const lados = TIPOS_Q.map(([, a]) => Math.sqrt(a) * e1);
  let x = (960 - (lados.reduce((s, l) => s + l, 0) + vao * 3)) / 2;
  const largo = TIPOS_Q.map(([n, a], i) => { const g = quadradoQ(i, n, a, x, base, lados[i], 30, 56); x += lados[i] + vao; return g; }).join('');
  // alto: 0,33 px por metro, um tipo por célula de 180 × 150
  const e2 = 0.33;
  const alto = TIPOS_Q.map(([n, a], i) => { const l = Math.sqrt(a) * e2; const cx = (i % 2) * 180 + 90; const b = i < 2 ? 112 : 262; return quadradoQ(i, n, a, cx - l / 2, b, l, 21, 40); }).join('');
  return `<svg class="mx-quadrados mx-quadrados--largo block h-auto w-full" viewBox="0 0 960 360" role="img" aria-label="${ROTULO_Q}">${grade('mx-grade-xe', 960, 360)}${largo}</svg>`
    + `<svg class="mx-quadrados mx-quadrados--alto block h-auto w-full" viewBox="0 0 360 306" role="img" aria-label="${ROTULO_Q}">${grade('mx-grade-xe-alto', 360, 306)}${alto}</svg>`;
}
// Um quadrado por cartão: a área do alqueire daquele cartão contra o baiano, na mesma escala.
function cartaoQuadrado(area, rotulo) {
  const L = 210; const l = Math.sqrt(area / 96800) * L;
  return `<svg class="mx-quadrado block h-auto w-full" viewBox="0 0 400 300" role="img" aria-label="${rotulo}"><rect x="95" y="45" width="${L}" height="${L}" rx="4" class="mx-quadrado__todo"/><rect x="95" y="${45 + L - l}" width="${l}" height="${l}" rx="4" class="mx-quadrado__parte"/><text x="${95 + l / 2}" y="${45 + L - l / 2 + 8}" text-anchor="middle" class="mx-quadrado__num">${fmt(area / 10000, area === 27225 ? 4 : 2)} ha</text></svg>`;
}
const linhaCodigo = (pedacos) => `<span class="sh__line">${pedacos.map(([cls, t]) => `<span class="sh__token--${cls}" style="color:var(--sh-${cls})">${t}</span>`).join('')}</span>`;

const SCRIPT_MOLDE = `<script>
(() => {
  // Botão "Converter" da tabela e dos cartões: põe a quantidade (e o tipo) na calculadora do topo e leva até ela.
  const caixa = document.querySelector('[data-calc]');
  if (!caixa) return;
  const tipo = caixa.querySelector('[data-campo="tipo"]');
  const qtd = caixa.querySelector('[data-campo="quantidade"]');
  [].forEach.call(document.querySelectorAll('[data-mx-qtd],[data-mx-tipo]'), (a) => a.addEventListener('click', (ev) => {
    ev.preventDefault();
    if (a.dataset.mxTipo != null && tipo) tipo.selectedIndex = Number(a.dataset.mxTipo);
    if (a.dataset.mxQtd && qtd) qtd.value = a.dataset.mxQtd;
    (qtd || tipo).dispatchEvent(new Event('input', { bubbles: true }));
    (tipo || qtd).dispatchEvent(new Event('change', { bubbles: true }));
    caixa.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    (qtd || tipo).focus({ preventScroll: true });
  }));
  // Na ficha do topo, o nome do tipo escolhido acompanha o seletor.
  const nome = caixa.querySelector('[data-mx-nome-tipo]');
  if (tipo && nome) tipo.addEventListener('change', () => { nome.textContent = tipo.options[tipo.selectedIndex].text; });
  // FAQ: "Ver mais perguntas (+N)" com N contado.
  const lista = document.querySelector('[data-mx-faq]');
  const botao = document.querySelector('[data-mx-faq-mais]');
  if (lista && botao) {
    const ocultas = () => lista.querySelectorAll('details.mx-faq-oculta').length;
    const n = ocultas();
    if (!n) botao.hidden = true; else botao.querySelector('[data-n]').textContent = '(+' + n + ')';
    botao.addEventListener('click', () => { [].forEach.call(lista.querySelectorAll('details.mx-faq-oculta'), (d) => d.classList.remove('mx-faq-oculta')); botao.hidden = true; });
  }
})();
</script>`;

export function vestir(kit) {
  const { g, esc, rico, APP, PLAY } = kit;
  const sec = kit.secoes;
  const [tamanho, como, tabelas, qual] = sec;
  const app = sec.find((s) => s.id === 'no-finagro');
  const blocos = (s, tipo) => s.blocos.filter((b) => b[tipo] !== undefined);
  const h2 = (s, classe = 'mb-6') => `<h2 id="${s.id}" class="${classe}">${esc(s.h2)}</h2>`;
  const c = kit.calc;
  const [cTipo, cQtd] = c.campos;
  const [sHa, sM2] = c.saidas;
  const qr = fs.readFileSync(path.join(AQUI, 'ativos', 'qr-play.svg'), 'utf8').replace('<svg ', '<svg role="img" aria-label="Código QR para baixar o FINAGRO na Google Play" ');
  const [p1, p2] = blocos(tamanho, 'p').map((b) => b.p);
  const destaque = blocos(tamanho, 'destaque')[0].destaque;
  const passos = blocos(como, 'ol')[0].ol;
  const exemplo = blocos(como, 'p')[0].p;
  const [t1, t2] = blocos(tabelas, 'tabela').map((b) => b.tabela);
  const pQual = blocos(qual, 'p').map((b) => b.p);
  const ulQual = blocos(qual, 'ul')[0].ul;
  const marca = (t) => sigla(t);
  const placa = '<img alt="" width="28" height="28" class="size-7 shrink-0 rounded-full mx-placa" src="/assets/marca/finagro-placa-240.webp">';
  const qtdLinha = (l) => String(l[0]).replace(/\D/g, '');
  const faq = kit.faq('faq-xe');
  const VISIVEIS = 5;
  return {
    s0: {
      antes: `<nav class="mx-migalhas" aria-label="Você está em"><ol><li><a href="/">FINAGRO</a></li><li><a href="/guias">Guias</a></li><li aria-current="page">${esc(g.curto)}</li></ol></nav><p class="mx-tipo"><span>${esc(kit.TIPOS[g.tipo])}</span><a href="/guias#${g.grupo}">${esc(kit.GRUPOS[g.grupo][0])}</a></p>`,
      h1: esc(g.h1),
      sub: kit.resposta('resposta mx-resposta'),
      cartao: {
        atributos: ' role="group" aria-labelledby="calculadora" data-calc id="calculadora-cartao"',
        topo: `<h2 id="calculadora" class="mx-calc-titulo">${esc(g.calc.titulo)}</h2>`,
        de: { legenda: `<label for="${c.prefixo}-${cQtd.id}">${esc(cQtd.rotulo)}</label>`, legendaPara: true, valor: c.controle(cQtd, ' class="m-0 me-2.5 min-w-[1ch] self-stretch border-none bg-transparent p-0 focus:shadow-none focus:outline-hidden mx-entrada" autocomplete="off"'), marca: sigla('alq', ' rounded-full object-cover mr-2 size-6 min-w-6'), sigla: '', nome: '', seletor: `<label class="sr-only" for="${c.prefixo}-${cTipo.id}">${esc(cTipo.rotulo)}</label>${c.controle(cTipo, ' class="mx-seletor"')}` },
        para: { legenda: 'Em hectares', valor: `<b class="mx-saida" ${sHa.atributos}>${esc(sHa.inicial)}</b>`, marca: sigla('ha', ' rounded-full object-cover mr-2 size-6 min-w-6'), sigla: 'ha', nome: ' - Hectare' },
        taxa: `<span>1 alqueire <span data-mx-nome-tipo>${esc(cTipo.opcoes[0][1])}</span> × quantidade = <b ${sM2.atributos}>${esc(sM2.inicial)}</b> <span class="text-xe-neutral-700">${esc(sM2.rotulo)}</span></span>`,
        quando: `Atualizado em ${kit.data} · ${esc(sHa.rotulo)} com 4 casas`,
        botoes: [{ href: APP, texto: 'Começar grátis' }, { href: PLAY, texto: 'Baixar no Android' }],
      },
      aviso: rico(g.calc.nota),
      depois: '',
    },
    s1: { titulo: `<p class="mb-6 mx-banda-titulo">${esc(g.cta.forte)}</p>`, texto: `<p class="mb-6 text-base">${esc(g.cta.texto)}</p>`, botoes: [{ href: APP, texto: 'Começar grátis' }] },
    s2: {
      titulo: h2(tabelas, ''),
      sub: `<p>${rico(t1.nota)}</p>`,
      tabelas: [
        { rotulo: 'Alqueires paulista, mineiro, goiano e baiano em hectares', cab: [esc(t1.colunas[0]), ...t1.colunas.slice(1).map((x) => esc(x).replace(/\//g, '/<wbr>'))], cabAcao: '<span class="sr-only">Converter</span>', base: { marca: marca('m²'), nome: 'Tamanho de 1 alqueire', sigla: '1 alq', valores: ['24.200 m²', '48.400 m²', '96.800 m²'] },
          linhas: t1.linhas.map((l) => ({ marca: marca(qtdLinha(l)), nome: `${l[0]} ${l[0] === '1' ? 'alqueire' : 'alqueires'}`, sigla: `${l[0]} alq`, celulas: l.slice(1).map((v) => ({ texto: rico(v) })), acao: { href: '#calculadora', rotulo: `Converter ${l[0]} ${l[0] === '1' ? 'alqueire' : 'alqueires'} na calculadora`, texto: 'Converter', atributos: ` data-mx-qtd="${qtdLinha(l)}"` } })) },
        { legenda: rico(t2.nota), rotulo: 'Alqueires do norte em hectares e metros quadrados', cab: t2.colunas.map(esc), cabAcao: '<span class="sr-only">Converter</span>', base: { marca: marca('N'), nome: 'Alqueire do norte', sigla: 'Norte', valores: ['2,7225 ha', '27.225 m²'] },
          linhas: t2.linhas.map((l) => ({ marca: marca(qtdLinha(l)), nome: `${l[0]} ${l[0] === '1' ? 'alqueire' : 'alqueires'}`, sigla: `${l[0]} alq`, celulas: l.slice(1).map((v) => ({ texto: rico(v) })), acao: { href: '#calculadora', rotulo: `Converter ${l[0]} ${l[0] === '1' ? 'alqueire do norte' : 'alqueires do norte'} na calculadora`, texto: 'Converter', atributos: ` data-mx-tipo="4" data-mx-qtd="${qtdLinha(l)}"` } })) },
      ],
      botao: { href: '#calculadora', texto: 'Converter outra quantidade' },
      relogio: '',
      nota: `Atualizado em ${kit.data}`,
    },
    s3: {
      titulo: `<h2 id="${app.id}" class="mb-6">${esc(app.h2)}</h2>`,
      texto: `<p><strong class="mx-forte">${esc(g.cta.forte)}</strong> ${esc(g.cta.texto)}</p>`,
      lista: `<ul class="mx-lista-app">${app.app.map((t) => `<li>${rico(t)}</li>`).join('')}</ul>`,
      lojas: `<a href="${PLAY}" rel="noopener" class="mx-loja"><img height="54" width="182" alt="Baixar o FINAGRO na Google Play" class="h-13.5 w-auto" src="/assets/marca/google-play-selo-372.webp"></a><a href="${APP}" class="mx-loja mx-loja--web">Usar no navegador</a>`,
      qr: `<a class="mx-qr-link" href="${PLAY}" aria-label="Baixar o FINAGRO na Google Play">${qr}</a><figcaption class="mx-qr-legenda">Aponte a câmera para baixar</figcaption>`,
      midia: `<div class="mx-palco"><picture><source type="image/avif" srcset="/assets/fotos/perfil-lavoura-800.avif 800w, /assets/fotos/perfil-lavoura-1536.avif 1536w" sizes="(min-width: 64rem) 36rem, 92vw"><img class="mx-palco__foto" src="/assets/fotos/perfil-lavoura-800.webp" width="800" height="450" alt="Lavoura ao nascer do sol" loading="lazy" decoding="async"></picture>${kit.celular(g.tela)}</div>`,
    },
    s4: {
      titulo: h2(tamanho),
      sub: `<p>${rico(p1)}</p>`,
      cartoes: [
        { ilustracao: quadrados(), titulo: 'Cinco padrões, quatro tamanhos', texto: rico(p2), link: { href: '#calculadora', texto: 'Escolher o tipo na calculadora' } },
        ...[[0, 'Paulista', 'São Paulo e Paraná costumam usar o alqueire paulista de 2,42 ha.'], [2, 'Mineiro', 'Minas Gerais usa com frequência o mineiro de 4,84 ha.'], [3, 'Goiano', 'Goiás usa o goiano de 4,84 ha.'], [4, 'Baiano', 'Bahia pode usar o baiano de 9,68 ha.']].map(([i, nome]) => {
          const [, area, uf] = TIPOS[i];
          const opcao = cTipo.opcoes.findIndex((o) => o[1] === nome);
          return { ilustracao: cartaoQuadrado(area, `Alqueire ${nome.toLowerCase()} (${fmt(area / 10000)} ha) contra o baiano, na mesma escala`), titulo: `Alqueire ${nome.toLowerCase()} · ${uf}`, texto: `1 alqueire ${nome.toLowerCase()} = ${area.toLocaleString('pt-BR')} m² = ${fmt(area / 10000)} ha.`, link: { href: '#calculadora', texto: `Converter alqueire ${nome.toLowerCase()}`, atributos: ` data-mx-tipo="${opcao}"` } };
        }),
      ],
      depois: `<p class="mx-destaque-xe">${s256(D.info, 'mx-destaque-xe__icone')}<span>${rico(destaque)}</span></p>`,
    },
    s5: {
      titulo: h2(como),
      texto: `<ol class="mx-passos">${passos.map((t) => `<li>${rico(t)}</li>`).join('')}</ol><p class="mx-exemplo">${rico(exemplo)}</p>`,
      botao: { href: '#calculadora', texto: 'Fazer a conta na calculadora' },
      janela: {
        endereco: 'finagro.app/alqueire-em-hectare',
        abas: ['alqueire_em_hectare', 'hectare_em_alqueire', 'alqueire_em_m2'],
        codigo: [
          linhaCodigo([]),
          linhaCodigo([['keyword', 'paulista'], ['space', ' '], ['sign', '='], ['space', ' '], ['class', '24.200'], ['space', ' '], ['comment', 'm² por alqueire']]),
          linhaCodigo([]),
          linhaCodigo([['identifier', 'área'], ['space', ' '], ['sign', '='], ['space', ' '], ['class', '5'], ['space', ' '], ['sign', '×'], ['space', ' '], ['class', '24.200']]),
          linhaCodigo([['space', '     '], ['sign', '='], ['space', ' '], ['string', '121.000 m²']]),
          linhaCodigo([]),
          linhaCodigo([['identifier', 'hectares'], ['space', ' '], ['sign', '='], ['space', ' '], ['class', '121.000'], ['space', ' '], ['sign', '÷'], ['space', ' '], ['class', '10.000']]),
          linhaCodigo([['space', '         '], ['sign', '='], ['space', ' '], ['string', '12,1 ha']]),
          linhaCodigo([]),
          linhaCodigo([['comment', '// caminho contrário']]),
          linhaCodigo([['identifier', 'alqueires'], ['space', ' '], ['sign', '='], ['space', ' '], ['class', '12,1'], ['space', ' '], ['sign', '÷'], ['space', ' '], ['class', '2,42']]),
          linhaCodigo([['space', '          '], ['sign', '='], ['space', ' '], ['string', '5 alqueires paulistas']]),
          linhaCodigo([]),
        ].join('\n'),
        pe: ['5 alqueires paulistas', '12,1 ha · 121.000 m²'],
      },
      selos: { titulo: 'Fontes dos tamanhos', itens: g.fontes.map((f) => `<a class="mx-fonte" href="${esc(f.url)}" rel="noopener">${esc(f.nome)}</a>`) },
    },
    s6: {
      id: 'perguntas-sec',
      kicker: 'Perguntas frequentes',
      titulo: `<h2 id="perguntas">${esc(g.faqTitulo)}</h2>`,
      notas: [['1 alqueire paulista', '2,42 ha'], ['1 alqueire mineiro ou goiano', '4,84 ha'], ['1 alqueire baiano', '9,68 ha']].map(([n, v]) => ({ marca: placa.replace('size-7', 'size-6'), nome: n, cor: 'mx-nota-valor', valor: `<span>${v}</span>` })),
      cartoes: [
        { atras: true, estilo: 'transform: translateY(48px) scale(0.9); transform-origin: center top; opacity: 0.4; z-index: 1;', miolo: '' },
        { atras: false, estilo: 'transform: translateY(0px) scale(1); transform-origin: center top; opacity: 1; z-index: 3;', classe: 'mx-faq-cartao', miolo: `<div class="mx-faq" data-mx-faq>${faq.map((d, n) => (n < VISIVEIS ? d : d.replace('<details ', '<details class="mx-faq-oculta" '))).join('')}</div>` },
        { atras: true, estilo: 'transform: translateY(24px) scale(0.95); transform-origin: center top; opacity: 0.7; z-index: 2;', miolo: '' },
      ],
      depois: `<div class="mt-8 flex justify-center"><button type="button" class="${BTN} border-xe-neutral-1000 bg-transparent text-xe-neutral-1000 text-base px-6 py-3 mx-faq-mais" data-mx-faq-mais>Ver mais perguntas <span data-n></span></button></div>`,
    },
    s7: {
      kicker: 'Na matrícula e no contrato',
      titulo: h2(qual),
      texto: `<p class="mb-6 text-base">${rico(pQual[0])}</p><ul class="mx-lista-qual">${ulQual.map((t) => `<li>${rico(t)}</li>`).join('')}</ul>${pQual.slice(1).map((p) => `<p class="mb-6 text-base">${rico(p)}</p>`).join('')}`,
      botao: { href: '/aplicativo-para-medir-area-rural', texto: 'Medir pelo GPS' },
      foto: `<picture><source type="image/avif" srcset="/assets/heroi/pasto-1280.avif 1280w, /assets/heroi/pasto-1920.avif 1920w" sizes="(min-width: 64rem) 36rem, 92vw"><img alt="Pasto da fazenda visto do alto da cerca" width="1280" height="720" class="absolute inset-0 h-full w-full object-cover" src="/assets/heroi/pasto-1280.webp" loading="lazy" decoding="async"></picture>`,
      ficha: { rotulo: 'Paulista', marca: placa, valor: '2,42 ha', pe: '1 alqueire · 24.200 m²' },
    },
    s9: {
      kicker: 'Veja também',
      titulo: '<p class="mb-6 mx-titulo-destinos">Outras medidas de terra</p>',
      itens: [
        ...kit.veja.map((v) => ({ href: `/${v.slug}`, marca: marca(v.curto.slice(0, 1)), texto: esc(v.curto) })),
        ...kit.estados.map((v) => ({ href: `/${v.slug}`, marca: marca(v.curto.slice(0, 1)), texto: esc(v.curto) })),
        ...kit.vizinhos.map((v) => ({ href: `/${v.slug}`, marca: marca(v.curto.slice(0, 1)), texto: esc(v.curto) })),
        { href: `/guias#${g.grupo}`, marca: marca('+'), texto: esc(kit.GRUPOS[g.grupo][0]) },
      ],
      mais: { href: '/guias', texto: 'Todos os guias' },
    },
    s10: {
      titulo: '<p class="mb-6 mx-banda-titulo">Rebanho, lavoura, dinheiro e equipe da fazenda no celular e no computador.</p>',
      texto: '<p class="mb-6 text-base">Grátis até 1.000 animais com ficha · Lote sem limite de cabeças · Sem cartão</p>',
      botoes: [{ href: APP, texto: 'Começar grátis' }, { href: PLAY, texto: 'Baixar no Android' }],
    },
  };
}

// O CSS do molde vai com a versão no endereço (o gerador só versiona /assets no CSS do site, não em assets/moldes/).
const versao = () => {
  const css = path.join(AQUI, 'molde.css');
  return fs.existsSync(css) ? crypto.createHash('sha256').update(fs.readFileSync(css)).digest('hex').slice(0, 8) : '0';
};

export function render(kit) {
  return kit.abrir([`/assets/moldes/xe-conversor.css?v=${versao()}`], { chassiEmCamada: true })
    + `<main id="conteudo" class="mx-xe-conversor" data-molde="xe-conversor">\n${desenho(vestir(kit))}\n</main>\n`
    + kit.fechar(kit.calc.script + SCRIPT_MOLDE);
}
