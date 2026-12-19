// Guias do FINAGRO: um arquivo por guia em conteudo/guias/<slug>.mjs vira a página <slug>.html, com o mesmo
// desenho das páginas de conteúdo escritas à mão (assets/artigo.css). Chamado por scripts/gerar.mjs, que depois
// preenche cabeça, topo, rodapé e JSON-LD nos blocos <!--gerado:X-->. Formato do arquivo: conteudo/guias/LEIA.md.
// Portão que roda antes de publicar: node scripts/conferir-guia.mjs --todos
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const PASTA = path.join(RAIZ, 'conteudo', 'guias');
const ARQUIVOS = path.join(RAIZ, 'arquivos');
const APP = 'https://app.finagro.app/';
// Google Play desativada em 10/11/2026, a pedido do Victor: os guias levam à App Store.
const LOJA = 'https://apps.apple.com/br/app/finagro/id6827268381';

export const GRUPOS = {
  escolha: ['Escolher um aplicativo', 'Comparações com fonte e o que conferir antes de contratar.'],
  corte: ['Gado de corte', 'Peso, arroba, lotação, reprodução e trânsito do rebanho.'],
  leite: ['Leite', 'Controle leiteiro, qualidade e custo do litro.'],
  lavoura: ['Lavoura', 'Caderno de campo, custo por hectare e contas do plantio.'],
  dinheiro: ['Dinheiro e imposto', 'Caixa, crédito rural, nota e o que a Receita pede.'],
  terra: ['Terra e documentos', 'Medidas agrárias, cadastros e contratos do imóvel rural.'],
  criacoes: ['Outras criações', 'Búfalos, ovelhas, cabras, aves, suínos, peixes e abelhas.'],
};
export const TIPOS = { guia: 'Guia', calculadora: 'Calculadora', diagnostico: 'Diagnóstico', modelo: 'Modelo pronto', planilha: 'Planilha', comparativo: 'Comparativo' };
// Telas reais do app (montagem de demonstração) que podem ir no celular do topo, com o texto alternativo conferido.
export const TELAS = {
  inicio: 'Tela inicial do FINAGRO: atalhos de Propriedades, Animais, Lotes, Despesas, Receitas, Contas, Mão de obra, Áreas e GPS e FINAGRO AI',
  animais: 'Lista de animais do FINAGRO com brinco, raça e peso',
  lotes: 'Lotes do FINAGRO com cabeças e peso bruto de cada lote',
  fluxo: 'Fluxo de caixa do FINAGRO com o saldo previsto, entradas e saídas',
  contas: 'Contas a pagar e a receber da fazenda no FINAGRO',
  relatorios: 'Relatórios do FINAGRO em PDF e planilha: receitas e despesas, despesas por categoria e resultado por fazenda',
  tarefas: 'Tarefas sugeridas pela fazenda no FINAGRO, com o alerta da vacina de brucelose que trava a GTA',
  producao: 'Tela Minha produção do FINAGRO, onde você conta o que cria e planta',
  cotacoes: 'Cotações do FINAGRO com o preço do boi gordo publicado pela CONAB',
  'meu-dia': 'Tela Meu Dia do FINAGRO com o que a fazenda tem para hoje',
};
// As seis páginas escritas à mão entram no índice /guias e podem ser citadas em `relacionados`.
export const FIXAS = [
  { slug: 'controle-de-rebanho', grupo: 'corte', tipo: 'guia', curto: 'Controle de rebanho', resumo: 'Ficha, lote, pesagem, vacina e reprodução no celular.' },
  { slug: 'calculadora-gmd', grupo: 'corte', tipo: 'calculadora', curto: 'Calculadora de GMD', resumo: 'O ganho médio diário e as arrobas do período.' },
  { slug: 'gta', grupo: 'corte', tipo: 'guia', curto: 'GTA', resumo: 'O que é a guia e o que trava a emissão.' },
  { slug: 'caderno-de-campo', grupo: 'lavoura', tipo: 'guia', curto: 'Caderno de campo', resumo: 'O que anotar em cada talhão e para que serve.' },
  { slug: 'fluxo-de-caixa-rural', grupo: 'dinheiro', tipo: 'guia', curto: 'Fluxo de caixa rural', resumo: 'Como montar o caixa da fazenda mês a mês.' },
  { slug: 'lcdpr', grupo: 'dinheiro', tipo: 'guia', curto: 'LCDPR', resumo: 'Quem é obrigado, o prazo e como gerar o arquivo.' },
];

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// Texto corrido: **negrito** e [texto](endereço). Endereço de fora abre com rel="noopener".
export function rico(s) {
  return esc(s)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${u}"${/^https?:/.test(u) ? ' rel="noopener"' : ''}>${t}</a>`);
}
const id = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const seta = '<svg aria-hidden="true" width="18" height="18"><use href="#i-seta"/></svg>';

export function celular(tela) {
  return `<div class="celular celular--artigo"><span class="celular__botao celular__botao--volume" aria-hidden="true"></span><span class="celular__botao celular__botao--liga" aria-hidden="true"></span><div class="celular__corpo"><div class="celular__tela"><div class="celular__status" aria-hidden="true"><span class="celular__hora"></span><span class="celular__icones"><svg class="i-wifi" viewBox="0 0 16 12"><path fill="currentColor" d="M8 2.4c2.1 0 4 .8 5.5 2.1l1.1-1.2A9.6 9.6 0 0 0 8 .7 9.6 9.6 0 0 0 1.4 3.3l1.1 1.2A8 8 0 0 1 8 2.4Zm0 3.4c1.2 0 2.3.5 3.1 1.2l1.1-1.2A6.2 6.2 0 0 0 8 4.1 6.2 6.2 0 0 0 3.8 5.8l1.1 1.2A4.5 4.5 0 0 1 8 5.8Zm0 3.3c-.6 0-1.2.3-1.6.7L8 11.6l1.6-1.8c-.4-.4-1-.7-1.6-.7Z"/></svg><svg class="i-rede" viewBox="0 0 16 12"><path fill="currentColor" d="M15 .5v11H.9L15 .5Z"/></svg><svg class="i-bateria" viewBox="0 0 24 12"><rect x=".6" y=".6" width="20" height="10.8" rx="2.6" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="2.4" y="2.4" width="14.2" height="7.2" rx="1.4" fill="currentColor"/><path d="M22.2 4v4c.7-.2 1.2-1 1.2-2s-.5-1.8-1.2-2Z" fill="currentColor"/></svg></span></div><div class="celular__app"><picture><source type="image/avif" srcset="/assets/telas/${tela}-824.avif 824w, /assets/telas/${tela}-1236.avif 1236w" sizes="16rem"><img src="/assets/telas/${tela}-824.webp" width="824" height="1670" alt="${esc(TELAS[tela])}" loading="lazy" decoding="async"></picture></div><div class="celular__gestos" aria-hidden="true"></div></div><span class="celular__camera" aria-hidden="true"></span></div></div>`;
}

// ---------- blocos ----------
// No celular a tabela só continua tabela quando a palavra mais comprida de cada coluna cabe lado a lado em 320 px
// (286 px de miolo; dentro do bloco de planilha, 247). Senão vira um cartão por linha, que nunca corta texto.
const semMarca = (c) => String(c ?? '').replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
const palavraMaior = (c) => Math.max(0, ...semMarca(c).split(/[\s/]+|(?<=-)/).map((w) => w.length));
function tabela(t, cabe = 286) {
  const n = t.colunas.length;
  const comprida = t.linhas.some((l) => l.slice(1).some((c) => String(c).length > 44));
  const minimo = t.colunas.reduce((soma, c, k) => soma + Math.max(palavraMaior(c), ...t.linhas.map((l) => palavraMaior(l[k]))) * 8.6 + 22.4, 0);
  const cartoes = n >= 4 || comprida || minimo > cabe;
  return `<div class="tabela tabela--c${n}${cartoes ? ' tabela--cartoes' : ''}${comprida ? ' tabela--texto' : ''}"><table>
<thead><tr>${t.colunas.map((c) => `<th scope="col">${rico(c)}</th>`).join('')}</tr></thead>
<tbody>
${t.linhas.map((l) => `<tr><th scope="row">${rico(l[0])}</th>${l.slice(1).map((c, k) => `<td data-rotulo="${esc(t.colunas[k + 1])}">${rico(c)}</td>`).join('')}</tr>`).join('\n')}
</tbody></table></div>${t.nota ? `\n<p class="tabela__nota">${rico(t.nota)}</p>` : ''}`;
}

// Peças da calculadora, separadas para o molde por rota (moldes/<nome>/molde.mjs) vestir a MESMA conta com o
// desenho da referência: o controle (input/select com data-campo), o número inicial de cada saída e o script.
// O script só depende de [data-calc], [data-campo] e [data-saida]; o desenho em volta é livre.
// Opcionais: `campo.virgula` (texto com teclado numérico, aceita "1,5" e "1.5"), `calc.aviso` (frase antes dos campos e
// do número) e `calc.mensagem` (o `calcular` devolve `mensagem` e a página mostra a frase, ex.: medida fora da faixa).
// Sem eles a página sai igual, byte a byte.
const diaDe = (t) => Math.round(Date.parse((t === 'hoje' ? new Date().toISOString().slice(0, 10) : t) + 'T00:00:00Z') / 864e5);
function controleCalc(f, p, extra = '') {
  return f.tipo === 'data'
    ? `<input id="${p}-${f.id}" data-campo="${f.id}" data-tipo="data" type="date" value="${f.valor === 'hoje' ? '' : esc(f.valor)}"${f.valor === 'hoje' ? ' data-hoje' : ''}${extra}>`
    : f.opcoes
    ? `<select id="${p}-${f.id}" data-campo="${f.id}"${extra}>${f.opcoes.map(([v, r]) => `<option value="${esc(v)}"${String(v) === String(f.valor) ? ' selected' : ''}>${esc(r)}</option>`).join('')}</select>`
    : f.virgula
    ? `<input id="${p}-${f.id}" data-campo="${f.id}" type="text" inputmode="decimal" autocomplete="off" value="${f.valor}"${extra}>`
    : `<input id="${p}-${f.id}" data-campo="${f.id}" type="number" inputmode="decimal" min="${f.min ?? 0}"${f.max != null ? ` max="${f.max}"` : ''} step="${f.passo ?? 'any'}" value="${f.valor}"${extra}>`;
}
function saidasCalc(c) {
  const ini = Object.fromEntries(c.campos.map((f) => [f.id, f.tipo === 'data' ? diaDe(f.valor) : f.opcoes ? (isNaN(Number(f.valor)) ? f.valor : Number(f.valor)) : Number(f.valor)]));
  const r0 = c.calcular(ini);
  const fmt = (v, s) => (!Number.isFinite(v) ? '–' : s.formato === 'data' ? new Date(v * 864e5).toLocaleDateString('pt-BR', { timeZone: 'UTC' })
    : (s.prefixo || '') + v.toLocaleString('pt-BR', { minimumFractionDigits: s.casas ?? 2, maximumFractionDigits: s.casas ?? 2 }));
  return c.saidas.map((s) => ({ ...s, inicial: fmt(r0[s.id], s), atributos: `data-saida="${s.id}" data-casas="${s.casas ?? 2}" data-prefixo="${esc(s.prefixo || '')}"${s.formato === 'data' ? ' data-formato="data"' : ''}` }));
}
// Calculadora de arroba para outras famílias de página (ex.: /gado/<uf>/<cidade>), com o mesmo molde do guia.
export async function calculadoraArroba(titulo) {
  const g = (await import('../conteudo/guias/calculadora-de-arroba.mjs')).default;
  return calculadora({ ...g.calc, titulo }, g.slug);
}
function calculadora(c, slug) {
  const p = `c-${slug.slice(0, 18)}`;
  const campo = (f) => `<div class="campo"><label for="${p}-${f.id}">${esc(f.rotulo)}</label>${controleCalc(f, p)}</div>`;
  return `<h2 id="calculadora">${esc(c.titulo)}</h2>
<div class="calc calc--auto" role="group" aria-labelledby="calculadora" data-calc>
  ${c.aviso ? `<p class="destaque-artigo" style="margin:0">${rico(c.aviso)}</p>\n  ` : ''}<div class="calc__campos calc__campos--auto">${c.campos.map(campo).join('')}</div>
  ${c.mensagem ? '<p class="destaque-artigo" style="margin:0" data-calc-msg role="status" hidden></p>\n  ' : ''}<div class="calc__saida calc__saida--n${c.saidas.length}" aria-live="polite">
    ${saidasCalc(c).map((s) => `<div><b ${s.atributos}>${esc(s.inicial)}</b><span>${esc(s.rotulo)}</span></div>`).join('\n    ')}
  </div>
  ${c.nota ? `<p class="calc__nota">${rico(c.nota)}</p>` : ''}
</div>
${scriptCalc(c)}`;
}
function scriptCalc(c) {
  return `<script>
(() => {
  const calcular = ${c.calcular.toString()};
  const caixa = document.querySelector('[data-calc]');
  if (!caixa) return;
  const campos = [].slice.call(caixa.querySelectorAll('[data-campo]'));
  const fmt = (v, casas, pre) => (isFinite(v) ? pre + v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }) : '–');
  const data = (v) => (isFinite(v) ? new Date(v * 864e5).toLocaleDateString('pt-BR', { timeZone: 'UTC' }) : '–');
  campos.forEach((c) => { if (c.hasAttribute('data-hoje')) { const h = new Date(); c.value = new Date(h.getTime() - h.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); } });
  function roda() {
    const v = {};
    campos.forEach((c) => {
      if (c.dataset.tipo === 'data') { v[c.dataset.campo] = c.value ? Math.round(Date.parse(c.value + 'T00:00:00Z') / 864e5) : NaN; return; }
      const bruto = String(c.value).replace(',', '.'); v[c.dataset.campo] = c.tagName === 'SELECT' && isNaN(parseFloat(bruto)) ? c.value : parseFloat(bruto);
    });
    let r = {};
    try { r = calcular(v) || {}; } catch (e) { r = {}; }
    [].forEach.call(caixa.querySelectorAll('[data-saida]'), (b) => { b.textContent = b.dataset.formato === 'data' ? data(r[b.dataset.saida]) : fmt(r[b.dataset.saida], +b.dataset.casas, b.dataset.prefixo); });${c.mensagem ? `
    const msg = caixa.querySelector('[data-calc-msg]');
    if (msg) { msg.textContent = r.mensagem || ''; msg.hidden = !r.mensagem; }` : ''}
    cabe();
  }
  // Número comprido (valor do lote em reais) encolhe até caber na caixa, sem quebrar no meio.
  function cabe() {
    [].forEach.call(caixa.querySelectorAll('[data-saida]'), (b) => {
      b.style.fontSize = '';
      let t = parseFloat(getComputedStyle(b).fontSize);
      while (b.scrollWidth > b.clientWidth + 1 && t > 13) { t -= 1; b.style.fontSize = t + 'px'; }
    });
  }
  addEventListener('resize', cabe);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(cabe);
  campos.forEach((c) => { c.addEventListener('input', roda); c.addEventListener('change', roda); });
  roda();
})();
</script>`;
}

// Diagnóstico de múltipla escolha (`diag`, 19/12/2026): perguntas com 2 a 4 opções que valem pontos, nota de 0 a 10,
// nível em palavras e as 3 prioridades (as de pior resposta), cada uma com o custo, o primeiro passo e o que o app faz.
// A calculadora (`calc`) não serve: aceita até 6 campos e só devolve número. Mesma regra dela: `diag.calcular` é função
// PURA, copiada como texto para a página e conferida pelo portão com os `exemplos`. Nada vai a servidor. Guia sem `diag`
// sai igual, byte a byte. Formato no conteudo/guias/LEIA.md.
function diagnostico(d, slug) {
  const p = `d-${slug.slice(0, 18)}`;
  const n = d.perguntas.length;
  const maxDe = (q) => Math.max(...q.opcoes.map((o) => o[1]));
  const dados = JSON.stringify({ niveis: d.niveis.map(([, nome, texto]) => [nome, texto]), perguntas: d.perguntas.map((q) => [q.tema, q.custo, q.passo, q.finagro, q.vale || null]), ordem: (d.planos || []).map((pl) => pl.id), minimo: d.perfil?.produz?.minimo || {}, motivo: d.perfil?.produz?.motivo || {} }).replace(/</g, '\\u003c');
  const pergunta = (q, k) => `<li class="diag__q"><fieldset><legend><span class="diag__num" aria-hidden="true">${k + 1}</span><span class="diag__tema">${esc(q.tema)}</span><span class="diag__texto">${esc(q.pergunta)}</span></legend>
      <div class="diag__opcoes diag__opcoes--n${q.opcoes.length}">${q.opcoes.map(([rotulo, pontos]) => `<label class="diag__op"><input type="radio" name="${p}-${q.id}" value="${pontos}" data-max="${maxDe(q)}"><span>${esc(rotulo)}</span></label>`).join('')}${q.na ? `<label class="diag__op diag__op--na"><input type="radio" name="${p}-${q.id}" value="na" data-max="${maxDe(q)}"><span>${esc(q.na)}</span></label>` : ''}</div></fieldset></li>`;
  // Perguntas de perfil: não entram na nota (checkbox da produção, rádio do porte).
  const perfil = (chave, q, tipo) => `<fieldset class="diag__pf" data-diag-${chave}><legend><span class="diag__tema">Não entra na nota</span><span class="diag__texto">${esc(q.pergunta)}</span></legend>
      ${q.dica ? `<p class="diag__dica">${esc(q.dica)}</p>` : ''}<div class="diag__opcoes">${q.opcoes.map(([valor, rotulo]) => `<label class="diag__op"><input type="${tipo}" name="${p}-${chave}" value="${esc(valor)}"><span>${esc(rotulo)}</span></label>`).join('')}</div></fieldset>`;
  const planos = (d.planos || []).map((pl) => `<div class="diag__plano" data-diag-plano="${esc(pl.id)}" hidden><p class="diag__plano-nome"><strong>${esc(pl.nome)}</strong></p><p class="diag__plano-preco">${pl.ano ? `<span class="diag__ano">${esc(pl.ano)}${pl.anual ? ' <span class="diag__selo">pague 10, use 12</span>' : ''}</span> <span class="diag__mes">${esc(pl.mes)}</span>` : esc(pl.preco)}</p><p>${esc(pl.texto)}</p><a class="botao botao--cheio" href="${APP}" data-lugar="${esc(pl.lugar)}">${esc(pl.botao)} ${seta}</a></div>`).join('');
  return `<h2 id="diagnostico">${esc(d.titulo)}</h2>
<form class="diag" data-diag aria-labelledby="diagnostico" novalidate>
  ${d.aviso ? `<p class="diag__aviso">${rico(d.aviso)}</p>` : ''}
  ${d.perfil ? `<div class="diag__perfil">${d.perfil.produz ? perfil('produz', d.perfil.produz, 'checkbox') : ''}${d.perfil.porte ? perfil('porte', d.perfil.porte, 'radio') : ''}</div>` : ''}
  <ol class="diag__lista">
    ${d.perguntas.map(pergunta).join('\n    ')}
  </ol>
  ${d.semScript ? `<noscript><p class="diag__semjs">${rico(d.semScript)}</p></noscript>` : ''}
  <div class="diag__resultado" id="diagnostico-resultado">
    <p class="diag__falta" data-diag-falta>Responda as ${n} perguntas e a nota aparece aqui. Faltam ${n}.</p>
    <p class="diag__voz" data-diag-voz aria-live="polite" aria-atomic="true"></p>
    <div class="diag__pronto" data-diag-pronto hidden>
      <div class="diag__placar"><p class="diag__nota"><b data-diag-nota>0</b><span>de 10</span></p><div><strong data-diag-nivel></strong><p data-diag-nivel-texto></p></div></div>
      <h3 class="diag__h3" data-diag-titulo-prio>Por onde começar</h3>
      <ol class="diag__prio" data-diag-prio></ol>
      ${planos ? `<div class="diag__planos"><h3 class="diag__h3">O plano que cabe na sua fazenda</h3><p class="diag__dica" data-diag-sem-porte>Marque lá em cima quantas cabeças a fazenda tem e o plano certo aparece aqui.</p><p class="diag__dica diag__motivo" data-diag-motivo hidden></p>${planos}${d.teste ? `<p class="diag__teste">${esc(d.teste)}</p>` : ''}</div>` : `<div class="diag__acoes"><a class="botao botao--cheio" href="${APP}" data-lugar="diagnostico-resultado">Começar grátis ${seta}</a></div>`}
      <div class="diag__acoes"><button class="botao botao--linha" type="reset">Refazer</button><button class="botao botao--linha" type="button" data-diag-imprimir>Imprimir</button></div>
      ${d.nota ? `<p class="diag__rodape">${rico(d.nota)}</p>` : ''}
    </div>
  </div>
</form>
<style>
.diag { display: grid; gap: 1rem; margin-top: 1rem; }
.diag__aviso, .diag__semjs { margin: 0; font-size: 1rem; color: var(--tinta-2); }
.diag__perfil { display: grid; grid-template-columns: minmax(0, 1fr); gap: .75rem; }
.diag__lista { display: grid; gap: .75rem; margin: 0; padding: 0; list-style: none; counter-reset: none; }
.artigo__corpo .diag__lista > li.diag__q { margin: 0; padding: 0; counter-increment: none; }
.artigo__corpo .diag__lista > li.diag__q::before, .diag__q::marker { content: none; }
.diag fieldset { min-width: 0; margin: 0; padding: 1rem; border: 1px solid var(--linha); border-radius: var(--raio); background: var(--superficie); box-shadow: var(--sombra-1); transition: border-color .2s var(--saida); }
.diag__q:has(input:checked) fieldset, .diag__pf:has(input:checked) { border-color: rgb(5 131 1 / .45); }
.diag legend { display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: .6rem; float: left; width: 100%; margin-bottom: .75rem; padding: 0; }
.diag__pf legend { grid-template-columns: minmax(0, 1fr); margin-bottom: .5rem; }
.diag legend + * { clear: both; }
.diag__num { grid-row: span 2; display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: 50%; background: var(--verde-botao); color: #fff; font: 700 1rem/1 var(--f-titulo); }
.diag__q:has(input:checked) .diag__num { background: var(--verde-fundo); }
.diag__tema { font-size: 1rem; font-weight: 700; color: var(--verde-botao); line-height: 1.3; }
.diag__pf .diag__tema { color: var(--tinta-2); }
.diag__texto { font: 700 var(--t-h3)/1.25 var(--f-titulo); color: var(--tinta); }
.diag__dica { margin: 0 0 .6rem; font-size: 1rem; line-height: 1.4; color: var(--tinta-2); }
.diag__opcoes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .5rem; }
.diag__opcoes--n3 { grid-template-columns: minmax(0, 1fr); }
@media (min-width: 40rem) { .diag__opcoes--n3 { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
.diag__op { position: relative; display: flex; align-items: center; gap: .55rem; min-height: 3rem; padding: .6rem .7rem; border: 1.5px solid var(--linha); border-radius: .875rem; background: var(--papel); color: var(--tinta); font-size: 1rem; line-height: 1.3; cursor: pointer; transition: border-color .18s var(--saida), background-color .18s var(--saida), transform .14s var(--saida); }
.diag__op--na { grid-column: 1 / -1; min-height: 2.75rem; padding-block: .45rem; border-style: dashed; background: transparent; color: var(--tinta-2); }
.diag__op span { min-width: 0; overflow-wrap: break-word; }
.diag__op input { flex: none; width: 1.25rem; height: 1.25rem; margin: 0; accent-color: var(--verde-botao); }
.diag__op:has(input:checked) { border-color: var(--verde-botao); background: var(--verde-claro); font-weight: 600; }
.diag__op--na:has(input:checked) { border-style: solid; color: var(--tinta); }
.diag__op:has(input:focus-visible) { outline: 3px solid rgb(0 166 0 / .45); outline-offset: 2px; }
.diag__op:active { transform: scale(.98); }
@media (hover: hover) and (pointer: fine) { .diag__op:hover { border-color: var(--verde); } }
.diag__resultado { padding: 1.25rem; border-radius: var(--raio); background: var(--superficie); border: 1px solid var(--linha); box-shadow: var(--sombra-2); scroll-margin-top: calc(var(--topo-h) + 1rem); }
.diag__falta { margin: 0; font-weight: 600; color: var(--tinta-2); }
.diag__voz { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
.diag__pronto { display: grid; gap: 1rem; margin-top: 1rem; }
.diag__pronto[hidden] { display: none; }
.diag__placar { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 1rem; align-items: center; }
.artigo__corpo .diag__nota { display: grid; justify-items: center; align-content: center; gap: .2rem; min-width: 6.5rem; margin: 0; padding: .9rem 1rem; border-radius: .875rem; background: var(--verde-botao); color: #fff; }
.diag__nota b { font: 800 clamp(2.25rem, 1.8rem + 2vw, 3.25rem)/1 var(--f-titulo); }
.diag__nota span { font-size: .875rem; color: rgb(255 255 255 / .9); }
.diag__placar strong { display: block; font: 700 var(--t-h3)/1.25 var(--f-titulo); color: var(--verde-fundo); }
.diag__placar p { margin: .3rem 0 0; font-size: 1rem; color: var(--tinta-2); }
.diag__h3 { margin: 0; font: 700 var(--t-h3)/1.25 var(--f-titulo); }
.diag__prio { display: grid; gap: .75rem; margin: 0; padding: 0; list-style: none; }
.artigo__corpo .diag__prio > li { display: grid; gap: .45rem; padding: 1rem; counter-increment: none; border-radius: .875rem; background: var(--papel); border: 1px solid var(--linha); }
.artigo__corpo .diag__prio > li::before, .diag__prio > li::marker { content: none; }
.diag__prio strong { font: 700 1.0625rem/1.3 var(--f-titulo); color: var(--tinta); }
.diag__prio p { margin: 0; font-size: 1rem; line-height: 1.45; color: var(--tinta-2); }
.diag__prio b { color: var(--tinta); }
.diag__planos { display: grid; gap: .6rem; }
.diag__planos .diag__dica { margin: 0; }
.diag__plano { display: grid; gap: .4rem; padding: 1rem; border-radius: .875rem; border: 1.5px solid var(--verde-botao); background: var(--verde-claro); }
.diag__plano[hidden] { display: none; }
.diag__plano p { margin: 0; font-size: 1rem; line-height: 1.45; color: var(--tinta-2); }
.diag__plano-nome strong { font: 700 var(--t-h3)/1.2 var(--f-titulo); color: var(--tinta); }
.diag__selo { display: inline-block; padding: .1rem .6rem; border-radius: 999px; background: var(--verde-botao); color: #fff; font-size: 1rem; font-weight: 700; white-space: nowrap; }
.artigo__corpo .diag__plano-preco { display: flex; flex-wrap: wrap; align-items: center; column-gap: .5rem; row-gap: .3rem; font-weight: 700; color: var(--tinta); }
.diag__ano { display: inline-flex; flex-wrap: wrap; align-items: center; gap: .3rem .5rem; font-size: var(--t-h3); }
.diag__ano, .diag__mes { white-space: nowrap; }
.diag__mes { font-weight: 600; color: var(--tinta-2); }
.diag__motivo[hidden] { display: none; }
.artigo__corpo .diag__teste { margin: 0; font-size: 1rem; font-weight: 600; color: var(--verde-fundo); }
.diag__plano .botao { justify-content: center; min-height: 3rem; margin-top: .3rem; }
.diag__acoes { display: flex; flex-wrap: wrap; gap: .5rem; }
.diag__acoes > * { flex: 1 1 8rem; justify-content: center; min-height: 3rem; }
.diag__rodape { margin: 0; font-size: var(--t-peq); color: var(--tinta-3); }
@media (min-width: 48rem) { .diag__perfil { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (prefers-reduced-motion: no-preference) { .diag__pronto:not([hidden]) { animation: diag-entra .4s var(--saida) both; } }
@keyframes diag-entra { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
/* Imprimir: só o resultado, no fluxo normal (1 a 2 páginas A4). Some com display: none tudo o que não é o resultado
   nem um ancestral dele; visibility: hidden guardava o espaço da página inteira (9 páginas, quase todas em branco). */
@media print {
  body :not(:has(.diag__resultado)):not(.diag__resultado):not(.diag__resultado *) { display: none !important; }
  body *:has(.diag__resultado) { margin: 0 !important; padding: 0 !important; border: 0 !important; box-shadow: none !important; background: none !important; min-height: 0 !important; display: block !important; width: auto !important; max-width: none !important; position: static !important; transform: none !important; }
  .diag__resultado { box-shadow: none; break-inside: auto; }
  @page { size: A4; margin: 14mm; }
  .diag__prio > li, .diag__planos, .diag__placar { break-inside: avoid; }
  .diag__h3 { break-after: avoid; }
  .diag__acoes, .diag__plano .botao { display: none !important; }
  .diag__pronto { animation: none !important; }
}
</style>
<script>
(() => {
  const calcular = ${d.calcular.toString()};
  const indicar = ${d.indicar ? d.indicar.toString() : '(v) => ({ id: v.ordem[Math.max(0, v.ordem.indexOf(v.porte))], motivo: null })'};
  const dados = ${dados};
  const caixa = document.querySelector('[data-diag]');
  if (!caixa) return;
  const grupos = [].slice.call(caixa.querySelectorAll('.diag__q'));
  const falta = caixa.querySelector('[data-diag-falta]'), pronto = caixa.querySelector('[data-diag-pronto]'), voz = caixa.querySelector('[data-diag-voz]');
  const auto = new Set();
  const el = (tag, texto, classe) => { const e = document.createElement(tag); if (texto) e.textContent = texto; if (classe) e.className = classe; return e; };
  const linha = (rotulo, texto) => { const p = el('p'); p.appendChild(el('b', rotulo + ': ')); p.appendChild(document.createTextNode(texto)); return p; };
  // A produção marcada põe em "Não se aplica" a pergunta de outra criação que a pessoa ainda não respondeu, e tira de
  // volta o que ela mesma pôs quando a criação passa a valer. Resposta dada à mão nunca é trocada.
  function producao() {
    const marcadas = [].slice.call(caixa.querySelectorAll('[data-diag-produz] input:checked')).map((i) => i.value);
    grupos.forEach((g, i) => {
      const vale = dados.perguntas[i][4], na = g.querySelector('input[value="na"]');
      if (!vale || !na) return;
      const aplica = !marcadas.length || vale.some((v) => marcadas.indexOf(v) >= 0);
      if (!aplica && !g.querySelector('input:checked')) { na.checked = true; auto.add(i); }
      else if (aplica && auto.has(i)) { if (na.checked) na.checked = false; auto.delete(i); }
    });
  }
  function plano() {
    const porte = caixa.querySelector('[data-diag-porte] input:checked');
    const produz = [].slice.call(caixa.querySelectorAll('[data-diag-produz] input:checked')).map((i) => i.value);
    const r = indicar({ produz, porte: porte ? porte.value : null, ordem: dados.ordem, minimo: dados.minimo });
    [].forEach.call(caixa.querySelectorAll('[data-diag-plano]'), (b) => { b.hidden = b.getAttribute('data-diag-plano') !== r.id; });
    const aviso = caixa.querySelector('[data-diag-sem-porte]'), motivo = caixa.querySelector('[data-diag-motivo]');
    if (aviso) aviso.hidden = !!porte;
    if (motivo) { motivo.textContent = r.motivo ? dados.motivo[r.motivo] : ''; motivo.hidden = !r.motivo; }
  }
  function roda(ev) {
    const alvo = ev && ev.target;
    if (alvo && alvo.closest) {
      if (alvo.closest('[data-diag-produz]')) producao();
      else { const g = alvo.closest('.diag__q'); if (g) auto.delete(grupos.indexOf(g)); }
    }
    plano();
    const pontos = [], maximos = [];
    grupos.forEach((g) => { const m = g.querySelector('input:checked'); pontos.push(!m ? NaN : m.value === 'na' ? null : Number(m.value)); maximos.push(Number(g.querySelector('input').dataset.max)); });
    const faltam = pontos.filter((x) => typeof x === 'number' && isNaN(x)).length;
    if (faltam) {
      falta.textContent = faltam === pontos.length ? 'Responda as ' + pontos.length + ' perguntas e a nota aparece aqui. Faltam ' + faltam + '.' : 'Falta' + (faltam > 1 ? 'm ' + faltam + ' perguntas' : ' 1 pergunta') + ' para a nota.';
      voz.textContent = ''; pronto.hidden = true; return;
    }
    const r = calcular({ pontos, maximos });
    if (r.nota === null) {
      falta.textContent = 'Todas estão em Não se aplica. Responda ao menos uma pergunta da rotina da fazenda para ver a nota.';
      voz.textContent = falta.textContent; pronto.hidden = true; return;
    }
    const notaTexto = r.nota.toLocaleString('pt-BR', { minimumFractionDigits: r.nota % 1 ? 1 : 0, maximumFractionDigits: 1 });
    caixa.querySelector('[data-diag-nota]').textContent = notaTexto;
    caixa.querySelector('[data-diag-nivel]').textContent = dados.niveis[r.nivel][0];
    caixa.querySelector('[data-diag-nivel-texto]').textContent = dados.niveis[r.nivel][1];
    const lista = caixa.querySelector('[data-diag-prio]');
    lista.textContent = '';
    caixa.querySelector('[data-diag-titulo-prio]').textContent = r.prioridades.length ? (r.prioridades.length > 1 ? 'Suas ' + r.prioridades.length + ' prioridades, por onde começar' : 'Sua prioridade') : 'Nenhuma área com falta: mantenha o controle em dia';
    r.prioridades.forEach((i, k) => {
      const q = dados.perguntas[i], li = el('li');
      li.appendChild(el('strong', (k + 1) + '. ' + q[0]));
      li.appendChild(linha('O que custa', q[1]));
      li.appendChild(linha('Hoje, no papel', q[2]));
      li.appendChild(linha('No FINAGRO', q[3]));
      lista.appendChild(li);
    });
    falta.textContent = (r.valem === pontos.length ? 'As ' + pontos.length + ' respondidas.' : r.valem + ' de ' + pontos.length + ' perguntas valem para a sua fazenda.') + ' Mude qualquer resposta e a nota se refaz na hora.';
    voz.textContent = 'Nota ' + notaTexto + ' de 10: ' + dados.niveis[r.nivel][0] + '. ' + (r.prioridades.length ? 'Prioridades: ' + r.prioridades.map((i, k) => (k + 1) + ', ' + dados.perguntas[i][0]).join('; ') + '.' : 'Nenhuma prioridade.');
    pronto.hidden = false;
  }
  caixa.addEventListener('change', roda);
  caixa.addEventListener('reset', () => setTimeout(() => { auto.clear(); voz.textContent = ''; roda(); (caixa.querySelector('.diag__perfil input') || grupos[0].querySelector('input')).focus(); }, 0));
  const imprimir = caixa.querySelector('[data-diag-imprimir]');
  if (imprimir) imprimir.addEventListener('click', () => window.print());
  roda();
})();
</script>`;
}

function modelo(m) {
  const parte = (p) => {
    const t = Object.keys(p)[0], v = p[t];
    if (t === 'h') return `<h4>${rico(v)}</h4>`;
    if (t === 'p') return `<p>${rico(v)}</p>`;
    if (t === 'ul') return `<ul>${v.map((i) => `<li>${rico(i)}</li>`).join('')}</ul>`;
    if (t === 'ol') return `<ol>${v.map((i) => `<li>${rico(i)}</li>`).join('')}</ol>`;
    if (t === 'campos') return `<div class="modelo__campos">${v.map(([r, w]) => `<span style="grid-column: span ${w}"${w > 6 ? ' data-largo' : ''}><i>${esc(r)}</i></span>`).join('')}</div>`;
    if (t === 'assinaturas') return `<div class="modelo__assinaturas">${v.map((a) => `<span>${esc(a)}</span>`).join('')}</div>`;
    if (t === 'nota') return `<p class="modelo__nota">${rico(v)}</p>`;
    return '';
  };
  // No celular o documento abre com o começo à vista e o resto atrás de "Ver o modelo inteiro" (a folha passa de 3 telas);
  // no computador abre inteiro. Copiar e imprimir abrem o resto antes.
  const conta = (p) => JSON.stringify(Object.values(p)[0]).split(/\s+/).length;
  let corte = 0, soma = 0;
  while (corte < m.partes.length - 2 && soma < 70) { soma += conta(m.partes[corte]); corte++; }
  return `<div class="modelo" data-modelo>
  <div class="modelo__folha" id="modelo-${esc(m.id)}"><h3>${esc(m.titulo)}</h3>${m.partes.slice(0, corte).map(parte).join('')}<details class="modelo__resto"><summary>Ver o modelo inteiro</summary>${m.partes.slice(corte).map(parte).join('')}</details></div>
  <div class="modelo__acoes"><button class="botao botao--cheio" type="button" data-copiar>Copiar o texto</button><button class="botao botao--linha" type="button" data-imprimir>Imprimir ou PDF</button></div>
  <p class="modelo__rodape">${rico(m.rodape)}</p>
</div>`;
}
const SCRIPT_MODELO = `<script>
(() => {
  [].forEach.call(document.querySelectorAll('[data-modelo]'), (m) => {
    const folha = m.querySelector('.modelo__folha'), resto = m.querySelector('.modelo__resto');
    const copiar = m.querySelector('[data-copiar]'), imprimir = m.querySelector('[data-imprimir]');
    if (resto && matchMedia('(min-width: 48rem)').matches) resto.open = true;
    copiar.addEventListener('click', () => {
      if (resto) resto.open = true;
      const texto = folha.innerText.replace('Ver o modelo inteiro', '').trim();
      const fim = () => { const antes = copiar.textContent; copiar.textContent = 'Texto copiado'; setTimeout(() => { copiar.textContent = antes; }, 2200); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(fim, () => {});
      else { const r = document.createRange(); r.selectNodeContents(folha); const s = getSelection(); s.removeAllRanges(); s.addRange(r); try { document.execCommand('copy'); fim(); } catch (e) {} }
    });
    imprimir.addEventListener('click', () => {
      if (resto) resto.open = true;
      document.documentElement.classList.add('imprime-modelo'); folha.classList.add('modelo__folha--agora');
      const limpa = () => { document.documentElement.classList.remove('imprime-modelo'); folha.classList.remove('modelo__folha--agora'); removeEventListener('afterprint', limpa); };
      addEventListener('afterprint', limpa); print();
    });
  });
})();
</script>`;

// Planilha para baixar: escreve arquivos/<arquivo>.xlsx e .csv e mostra a prévia das colunas.
function planilha(p) {
  fs.mkdirSync(ARQUIVOS, { recursive: true });
  const linhas = [p.colunas, ...p.linhas];
  const csv = '﻿' + linhas.map((l) => l.map((c) => (/[;"\n]/.test(String(c)) ? `"${String(c).replace(/"/g, '""')}"` : String(c))).join(';')).join('\r\n') + '\r\n';
  fs.writeFileSync(path.join(ARQUIVOS, `${p.arquivo}.csv`), csv);
  execFileSync('python3', [path.join(RAIZ, 'scripts', 'xlsx.py'), path.join(ARQUIVOS, `${p.arquivo}.xlsx`), p.aba || 'Planilha'], { input: JSON.stringify(linhas) });
  const mostra = p.linhas.slice(0, 3), n = Math.min(p.colunas.length, 4);
  return `<div class="baixar">
  <div class="baixar__topo"><strong>${esc(p.titulo)}</strong><span>${p.colunas.length} colunas prontas: ${esc(p.colunas.join(', '))}.</span></div>
  ${tabela({ colunas: p.colunas.slice(0, n), linhas: mostra.map((l) => l.slice(0, n)) }, 247)}
  <div class="baixar__acoes"><a class="botao botao--cheio" href="/arquivos/${esc(p.arquivo)}.xlsx" download>Baixar em Excel</a><a class="botao botao--linha" href="/arquivos/${esc(p.arquivo)}.csv" download>Baixar em CSV</a></div>
  ${p.nota ? `<p class="tabela__nota">${rico(p.nota)}</p>` : ''}
</div>`;
}

function bloco(b) {
  const t = Object.keys(b)[0], v = b[t];
  if (t === 'p') return `<p>${rico(v)}</p>`;
  if (t === 'ul') return `<ul>\n${v.map((i) => `  <li>${rico(i)}</li>`).join('\n')}\n</ul>`;
  if (t === 'ol') return `<ol>\n${v.map((i) => `  <li>${rico(i)}</li>`).join('\n')}\n</ol>`;
  if (t === 'destaque') return `<p class="destaque-artigo">${rico(v)}</p>`;
  if (t === 'tabela') return tabela(v);
  if (t === 'glossario') return `<dl class="glossario">${v.map(([termo, def]) => `<div><dt>${esc(termo)}</dt><dd>${rico(def)}</dd></div>`).join('')}</dl>`;
  if (t === 'modelo') return modelo(v);
  if (t === 'planilha') return planilha(v);
  throw new Error(`bloco desconhecido: ${t}`);
}

// Ligações de um guia: "Veja também" (relacionados), a família por estado e 5 do mesmo assunto, em roda.
function relacoes(g, mapa) {
  const veja = g.relacionados.map((s) => mapa.todos.get(s)).filter(Boolean);
  // Do mesmo assunto: as 5 páginas seguintes do grupo, em roda. Sem isso, guia novo só recebia ligação do índice
  // (em 09/10/2026, 11 páginas só eram alcançadas por /guias e pelo mapa do site).
  const doGrupo = [...mapa.todos.values()].filter((x) => x.grupo === g.grupo);
  const eu = doGrupo.findIndex((x) => x.slug === g.slug);
  // Família por estado: a página geral lista as dos estados ("Por estado") e cada estado lista os outros.
  const UF = /-(ac|al|am|ap|ba|ce|df|es|go|ma|mg|ms|mt|pa|pb|pe|pi|pr|rj|rn|ro|rr|rs|sc|se|sp|to)$/;
  const base = UF.test(g.slug) && mapa.todos.has(g.slug.replace(UF, '')) ? g.slug.replace(UF, '') : g.slug;
  const estados = [...mapa.todos.values()].filter((x) => x.slug !== g.slug && UF.test(x.slug) && x.slug.replace(UF, '') === base);
  const vizinhos = [];
  for (let k = 1; k < doGrupo.length && vizinhos.length < 5; k++) { const v = doGrupo[(eu + k) % doGrupo.length]; if (v.slug !== g.slug && !veja.some((x) => x.slug === v.slug) && !estados.some((x) => x.slug === v.slug)) vizinhos.push(v); }
  return { veja, estados, vizinhos, base };
}

// Cabeça e abertura do <body> de todo guia (o gerador preenche cabeça, topo, rodapé e JSON-LD nos blocos gerados).
// `estilos` troca a folha do miolo: o molde por rota leva a dele no lugar de /assets/artigo.css.
// `op.chassiEmCamada`: o /styles.css entra em `@layer chassi`, e o CSS do molde (fora de camada) vence o do chassi
// dentro do <main> sem disputa de especificidade; o cabeçalho e o rodapé continuam com o desenho de sempre.
function abrirPagina(g, mapa, estilos = ['/assets/artigo.css'], op = {}) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(g.title)}</title>
<meta name="description" content="${esc(g.description)}">
<link rel="canonical" href="${mapa.SITE}/${g.slug}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#014b00">
<!--gerado:cabeca-->
<!--/gerado:cabeca-->
<link rel="preload" href="/assets/fontes/outfit-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fontes/afacad-flux-latin.woff2" as="font" type="font/woff2" crossorigin>
${op.chassiEmCamada ? '<link rel="preload" href="/styles.css" as="style">\n<style>@import url("/styles.css") layer(chassi);</style>' : '<link rel="stylesheet" href="/styles.css">'}
${estilos.map((e) => `<link rel="stylesheet" href="${e}">`).join('\n')}
<script>document.documentElement.classList.add('js');</script>
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-seta" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol></svg>
<!--gerado:topo-->
<!--/gerado:topo-->
`;
}
function fecharPagina(g, scripts = '') {
  const temModelo = g.secoes.some((s) => s.blocos.some((b) => b.modelo));
  return `<!--gerado:rodape-->
<!--/gerado:rodape-->
<!--gerado:jsonld-->
<!--/gerado:jsonld-->${temModelo ? '\n' + SCRIPT_MODELO : ''}${scripts}
<script src="/script.js" defer></script>
</body>
</html>
`;
}
// As seções do texto na ordem da página, com a do app ("no FINAGRO") no lugar de `noFinagro.depoisDe`.
function secoesDoGuia(g) {
  const l = g.secoes.map((s) => ({ id: id(s.h2), h2: s.h2, blocos: s.blocos }));
  l.splice(Number.isInteger(g.noFinagro.depoisDe) ? g.noFinagro.depoisDe : l.length, 0, { id: 'no-finagro', h2: g.noFinagro.h2, app: g.noFinagro.itens });
  return l;
}
const dataDoGuia = (g, mapa) => (g.atualizado || mapa.ATUALIZADO).split('-').reverse().join('/');

// O que o molde por rota recebe: o conteúdo inteiro do guia já pronto em peças, e as mesmas funções de texto.
// O molde só decide o DESENHO; nada de texto, link, FAQ ou conta nasce nele (o portão de SEO compara com o antigo).
function kitDoMolde(g, mapa, nome) {
  const r = relacoes(g, mapa);
  return {
    g, nome, SITE: mapa.SITE, APP, LOJA, TIPOS, GRUPOS, TELAS, esc, rico, id, seta, celular, tabela, bloco,
    data: dataDoGuia(g, mapa), secoes: secoesDoGuia(g), ...r,
    calc: g.calc ? { prefixo: `c-${g.slug.slice(0, 18)}`, campos: g.calc.campos, controle: (f, extra) => controleCalc(f, `c-${g.slug.slice(0, 18)}`, extra), saidas: saidasCalc(g.calc), script: scriptCalc(g.calc) } : null,
    // O par pergunta/resposta do topo vai SEMPRE nesta forma: o gerador lê dele a 1ª pergunta do FAQPage.
    resposta: (classe = 'resposta') => `<div class="${classe}"><h2 class="resposta__pergunta">${esc(g.pergunta)}</h2><p>${rico(g.resposta)}</p></div>`,
    // FAQ: <details><summary>…</summary><p>…</p></details>, a forma que o gerador lê para o JSON-LD (visível = dado).
    faq: (nomeGrupo = 'faq', classe = '') => g.faq.map(([q, a]) => `<details name="${nomeGrupo}"${classe ? ` class="${classe}"` : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`),
    abrir: (estilos, op) => abrirPagina(g, mapa, estilos, op),
    fechar: (scripts) => fecharPagina(g, scripts),
  };
}

function pagina(g, mapa) {
  const molde = mapa.moldes && mapa.moldes.get(g.slug);
  if (molde) return molde.render(kitDoMolde(g, mapa, molde.nome));
  const data = dataDoGuia(g, mapa);
  const { veja, estados, vizinhos, base } = relacoes(g, mapa);
  const lista = (itens) => itens.map((x, k) => (k === 0 ? '' : k === itens.length - 1 ? ' e ' : ', ') + x).join('');
  return abrirPagina(g, mapa) + `<main id="conteudo" class="casca artigo-pagina">
  <nav class="migalhas" aria-label="Você está em"><ol><li><a href="/">FINAGRO</a></li><li><a href="/guias">Guias</a></li><li aria-current="page">${esc(g.curto)}</li></ol></nav>
  <article class="artigo">
    <div class="artigo__topo">
      <div>
        <p class="artigo__tipo"><span class="artigo__tipo-nome artigo__tipo-nome--${g.tipo}">${esc(TIPOS[g.tipo])}</span><a href="/guias#${g.grupo}">${esc(GRUPOS[g.grupo][0])}</a></p>
        <h1>${esc(g.h1)}</h1>
        <div class="resposta"><h2 class="resposta__pergunta">${esc(g.pergunta)}</h2><p>${rico(g.resposta)}</p></div>
        ${g.grupo === 'escolha' ? `<div class="artigo__acoes"><a class="botao botao--cheio" href="${APP}">Começar grátis</a><a class="botao botao--linha" href="${LOJA}" target="_blank" rel="noopener">Baixar para iPhone</a></div>` : ''}
        <p class="artigo__data">Atualizado em ${data}</p>
      </div>
      ${celular(g.tela)}
    </div>
    <div class="artigo__grade">
    <div class="artigo__corpo">
${g.calc ? calculadora(g.calc, g.slug) + '\n' : ''}${g.diag ? diagnostico(g.diag, g.slug) + '\n' : ''}${(() => {
  // A seção do app fica no fim, ou depois da seção de número `noFinagro.depoisDe` nas páginas de quem está escolhendo.
  const partes = g.secoes.map((s) => `      <h2 id="${id(s.h2)}">${esc(s.h2)}</h2>\n${s.blocos.map(bloco).join('\n')}`);
  const app = `      <h2 id="no-finagro">${esc(g.noFinagro.h2)}</h2>\n      <ul>\n${g.noFinagro.itens.map((i) => `        <li>${rico(i)}</li>`).join('\n')}\n      </ul>`;
  partes.splice(Number.isInteger(g.noFinagro.depoisDe) ? g.noFinagro.depoisDe : partes.length, 0, app);
  return partes.join('\n\n');
})()}

      <div class="cta-artigo"><p><strong>${esc(g.cta.forte)}</strong><br>${esc(g.cta.texto)}</p><a class="botao botao--cheio" href="${APP}">Começar grátis ${seta}</a></div>

      <h2 id="perguntas">${esc(g.faqTitulo || `Perguntas sobre ${g.curto.toLowerCase()}`)}</h2>
      <div class="faq">
${g.faq.map(([q, a]) => `        <details name="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
      </div>

      ${g.fontes.length ? `<div class="fontes"><p><strong>Fontes</strong></p><ul class="fontes__lista">${g.fontes.map((f) => `<li><a href="${esc(f.url)}" rel="noopener">${esc(f.nome)}</a></li>`).join('')}</ul></div>` : ''}
      <nav class="veja" aria-label="Veja também"><p>Veja também</p><div class="veja__lista">${veja.map((v) => `<a href="/${v.slug}">${esc(v.curto)}</a>`).join('')}<a class="veja__todos" href="/guias">Todos os guias</a></div>${estados.length ? `<p class="veja__grupo">${base === g.slug ? 'Por estado' : 'Em outros estados'}</p><div class="veja__lista">${estados.map((v) => `<a href="/${v.slug}">${esc(v.curto)}</a>`).join('')}</div>` : ''}${vizinhos.length ? `<p class="veja__grupo">Do mesmo assunto</p><div class="veja__lista">${vizinhos.map((v) => `<a href="/${v.slug}">${esc(v.curto)}</a>`).join('')}</div>` : ''}</nav>
    </div>
    <aside class="artigo__lado" aria-label="Nesta página">
      <nav class="artigo__indice" aria-label="Seções desta página"><p>Nesta página</p><ol>
        ${[...(g.calc ? [['calculadora', g.calc.titulo]] : []), ...(g.diag ? [['diagnostico', g.diag.titulo]] : []), ...(() => { const l = g.secoes.map((s) => [id(s.h2), s.h2]); l.splice(Number.isInteger(g.noFinagro.depoisDe) ? g.noFinagro.depoisDe : l.length, 0, ['no-finagro', g.noFinagro.h2]); return l; })(), ['perguntas', 'Perguntas frequentes']].map(([a, t]) => `<li><a href="#${a}">${esc(t)}</a></li>`).join('')}
      </ol></nav>
      <div class="artigo__convite"><strong>FINAGRO</strong><p>Rebanho, lavoura, dinheiro e equipe da fazenda no celular e no computador.</p><ul><li>Grátis para sempre, sem cartão</li><li>Lote sem limite de cabeças</li><li>14 dias com tudo liberado</li></ul><a class="botao botao--cheio" href="${APP}">Começar grátis</a><a class="artigo__convite-loja" href="${LOJA}" target="_blank" rel="noopener">Baixar para iPhone</a></div>
    </aside>
    </div>
  </article>
</main>
` + fecharPagina(g);
}

function indice(mapa) {
  const itens = [...mapa.todos.values()];
  const cartao = (v) => `<a class="guia-cartao" href="/${v.slug}"><span class="guia-cartao__tipo guia-cartao__tipo--${v.tipo}">${esc(TIPOS[v.tipo])}</span><strong>${esc(v.curto)}</strong><span class="guia-cartao__resumo">${esc(v.resumo)}</span></a>`;
  const n = itens.length, calc = itens.filter((v) => v.tipo === 'calculadora').length, mod = itens.filter((v) => v.tipo === 'modelo' || v.tipo === 'planilha').length;
  const titulo = 'Guias, calculadoras e modelos do produtor rural | FINAGRO';
  const descricao = `${n} páginas gratuitas para o produtor rural: calculadoras de arroba, gestação e hectare, modelos de contrato, planilhas e guias de GTA, ITR e Pronaf.`;
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
<link rel="canonical" href="${mapa.SITE}/guias">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#014b00">
<!--gerado:cabeca-->
<!--/gerado:cabeca-->
<link rel="preload" href="/assets/fontes/outfit-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fontes/afacad-flux-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/assets/artigo.css">
<script>document.documentElement.classList.add('js');</script>
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-seta" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol></svg>
<!--gerado:topo-->
<!--/gerado:topo-->
<main id="conteudo" class="casca artigo-pagina">
  <nav class="migalhas" aria-label="Você está em"><ol><li><a href="/">FINAGRO</a></li><li aria-current="page">Guias</li></ol></nav>
  <div class="guias-topo">
    <h1>Guias, calculadoras e modelos para tocar a fazenda</h1>
    <p class="guias-topo__sub">${n} páginas gratuitas, com a conta feita na hora e a fonte oficial de cada regra. Sem cadastro para ler, calcular ou baixar.</p>
    <ul class="guias-topo__numeros"><li><b>${n}</b><span>páginas</span></li><li><b>${calc}</b><span>calculadoras</span></li>${mod ? `<li><b>${mod}</b><span>modelos e planilhas</span></li>` : `<li><b>${Object.keys(GRUPOS).filter((k) => itens.some((v) => v.grupo === k)).length}</b><span>assuntos</span></li>`}</ul>
    <nav class="guias-topo__grupos" aria-label="Assuntos">${Object.entries(GRUPOS).filter(([k]) => itens.some((v) => v.grupo === k)).map(([k, [nome]]) => `<a href="#${k}">${esc(nome)}</a>`).join('')}</nav>
  </div>
${Object.entries(GRUPOS).filter(([k]) => itens.some((v) => v.grupo === k)).map(([k, [nome, sub]]) => `  <section class="guias-grupo revelar" id="${k}" aria-labelledby="g-${k}">
    <h2 id="g-${k}">${esc(nome)}</h2>
    <p class="guias-grupo__sub">${esc(sub)}</p>
    <div class="guias-grade">
      ${itens.filter((v) => v.grupo === k).map(cartao).join('\n      ')}
    </div>
  </section>`).join('\n')}
  <div class="cta-artigo cta-artigo--largo"><p><strong>O que estas páginas calculam uma vez, o FINAGRO acompanha todo dia.</strong><br>Rebanho, lavoura, dinheiro e equipe da fazenda num app só. Grátis para sempre, sem cartão, com 14 dias de tudo liberado para começar.</p><a class="botao botao--cheio" href="${APP}">Começar grátis ${seta}</a></div>
</main>
<!--gerado:rodape-->
<!--/gerado:rodape-->
<!--gerado:jsonld-->
<!--/gerado:jsonld-->
<script src="/script.js" defer></script>
</body>
</html>
`;
}

export async function carregarGuias() {
  if (!fs.existsSync(PASTA)) return [];
  const out = [];
  for (const f of fs.readdirSync(PASTA).filter((x) => x.endsWith('.mjs')).sort()) {
    const mod = await import(pathToFileURL(path.join(PASTA, f)).href + `?t=${Date.now()}`);
    out.push(mod.default);
  }
  return out;
}

// Molde por rota (02/11/2026): rota de SEO que é clone de uma LP diferente (regra `rota-de-seo-e-clone-de-lp-diferente`).
// O contrato rotas-clonadas.json, na raiz, diz rota -> { molde, referencia, pasta }; o mesmo arquivo é o que o portão
// ~/.jarvis/design-engine/ferramentas/portao-rotas-clonadas.mjs lê. A pasta do molde tem molde.mjs (render do corpo) e
// molde.css (CSS escopado na classe .mx-<molde>), copiado para /assets/moldes/<molde>.css, que é o que vai ao ar.
// Guia que não está no contrato continua no molde de sempre (pagina(), acima). Rota só entra no contrato quando o
// clone passou na prova e ganhou da página antiga, seção por seção.
export async function carregarMoldes() {
  const moldes = new Map();
  const arq = path.join(RAIZ, 'rotas-clonadas.json');
  if (!fs.existsSync(arq)) return moldes;
  const contrato = JSON.parse(fs.readFileSync(arq, 'utf8'));
  for (const [rota, e] of Object.entries(contrato.rotas || {})) {
    const pasta = path.join(RAIZ, e.pasta);
    const mod = await import(pathToFileURL(path.join(pasta, 'molde.mjs')).href + `?t=${Date.now()}`);
    const css = path.join(pasta, 'molde.css');
    if (fs.existsSync(css)) {
      fs.mkdirSync(path.join(RAIZ, 'assets', 'moldes'), { recursive: true });
      fs.copyFileSync(css, path.join(RAIZ, 'assets', 'moldes', `${e.molde}.css`));
    }
    moldes.set(rota.replace(/^\//, ''), { nome: e.molde, render: mod.render });
  }
  return moldes;
}

// Escreve as páginas dos guias e o índice /guias; devolve as entradas para o sitemap, o rodapé, o JSON-LD e o llms.txt.
// `publicado` (opcional no guia) fixa a data de publicação do JSON-LD: sem ele, `datePublished` segue `atualizado`.
export async function montarGuias({ SITE, ATUALIZADO }) {
  const guias = await carregarGuias();
  const todos = new Map();
  for (const f of FIXAS) todos.set(f.slug, f);
  for (const g of guias) todos.set(g.slug, { slug: g.slug, grupo: g.grupo, tipo: g.tipo, curto: g.curto, resumo: g.resumo });
  const mapa = { SITE, ATUALIZADO, todos, moldes: await carregarMoldes() };
  for (const g of guias) fs.writeFileSync(path.join(RAIZ, `${g.slug}.html`), pagina(g, mapa));
  fs.writeFileSync(path.join(RAIZ, 'guias.html'), indice(mapa));
  const ordem = Object.keys(GRUPOS);
  const entradas = guias.map((g) => ({ caminho: `/${g.slug}`, titulo: g.title, resumo: g.resumo, grupo: g.grupo, tipo: g.tipo, curto: g.curto, atualizado: g.atualizado || ATUALIZADO, ...(g.publicado ? { publicado: g.publicado } : {}), ...(g.calc && g.calc.nome ? { nomeCalculadora: g.calc.nome } : {}), guia: true }))
    .sort((a, b) => ordem.indexOf(a.grupo) - ordem.indexOf(b.grupo) || a.curto.localeCompare(b.curto));
  return { indice: { caminho: '/guias', titulo: 'Guias, calculadoras e modelos do produtor rural', resumo: 'Todas as páginas gratuitas do FINAGRO, por assunto.', hub: true }, guias: entradas, todos };
}
