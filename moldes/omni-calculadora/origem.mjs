// Modo ORIGEM do molde omni-calculadora: os textos e a mídia da página renderizada de
// https://www.omnicalculator.com/biology/cattle-per-acre (capturada em 02/11/2026), postos na MESMA marcação do molde.
// Só a prova (provar.mjs) usa isto: é o que se fotografa contra captura/ref-<L>.png. Nada daqui vai ao ar.
// Os campos da calculadora estão descritos à mão (14, na ordem da Omni); o artigo sai da fatia capturada
// (captura/secoes-html/02.html), seção por seção.
import fs from 'node:fs';
import path from 'node:path';
import { fontesOmni, relacionadasOmni } from './molde.mjs';

const AQUI = path.dirname(new URL(import.meta.url).pathname);
const C1 = fs.readFileSync(path.join(AQUI, 'captura', 'secoes-html', '01.html'), 'utf8');
const C2 = fs.readFileSync(path.join(AQUI, 'captura', 'secoes-html', '02.html'), 'utf8');

// O elemento inteiro (outerHTML) que começa na tag que contém `marca`, contando aberturas e fechamentos da mesma tag.
function elemento(html, marca, desde = 0) {
  const k = html.indexOf(marca, desde); if (k < 0) return '';
  const i = html.lastIndexOf('<', k); const tag = html.slice(i + 1).match(/^[a-z0-9]+/i)[0];
  const re = new RegExp(`<${tag}\\b|</${tag}>`, 'g'); re.lastIndex = i;
  let prof = 0; let m;
  while ((m = re.exec(html))) { prof += m[0].startsWith('</') ? -1 : 1; if (!prof) return html.slice(i, re.lastIndex); }
  return html.slice(i);
}
const miolo = (el) => el.slice(el.indexOf('>') + 1, el.lastIndexOf('</'));
// os filhos de primeiro nível de um elemento
function filhos(el) {
  const dentro = miolo(el); const lista = []; let i = 0;
  while ((i = dentro.indexOf('<', i)) !== -1) {
    if (dentro[i + 1] === '/') break;
    const tag = dentro.slice(i + 1).match(/^[a-z0-9]+/i)[0];
    const re = new RegExp(`<${tag}\\b|</${tag}>`, 'g'); re.lastIndex = i;
    let prof = 0; let m; let fim = dentro.length;
    while ((m = re.exec(dentro))) { prof += m[0].startsWith('</') ? -1 : 1; if (!prof) { fim = re.lastIndex; break; } }
    lista.push(dentro.slice(i, fim)); i = fim;
  }
  return lista;
}

// ---------- calculadora (os 14 campos da Omni) ----------
const entrada = (valor, classe = 'css-g0szng', desligado = false) => `<input autocomplete="off" inputmode="none" class="e1bnbtrs0 ${classe} e1p28byl1"${desligado ? ' disabled=""' : ''} value="${valor}">`;
const saida = (valor) => entrada(valor, valor ? 'css-dg51ux' : 'css-ae53go', true);
const radios = (nome, textos, marcado) => textos.map((texto, n) => ({ texto, marcado: n === marcado, valor: `${nome}-${n}` }));
const OPCOES_GADO = ['Cow, 1000 lbs with calf to 4 months', 'Cow, 1300 lbs with calf to 4 months', 'Cow, 1400 lbs with calf to 4 months', 'Cow, 1500 lbs with calf to 4 months', 'Yearling steer', 'Heifers, 700 lbs', 'Bulls, mature (1700 lbs)', 'Custom'];
const M = { menu: true };
const campos = [
  { ...M, tipo: 'escolha', rotulo: 'Cattle type', controle: `<select class="MuiNativeSelect-select MuiNativeSelect-outlined MuiInputBase-input MuiInput-input css-1k0qwqn" aria-invalid="false"><option disabled="">Select</option>${OPCOES_GADO.map((o, n) => `<option${n ? '' : ' selected=""'}>${o}</option>`).join('')}</select>` },
  { ...M, tipo: 'numero', rotulo: 'Pasture area', controle: entrada(''), unidade: { escolha: 'ac' } },
  { ...M, tipo: 'radio', rotulo: 'Do you know the forage production of your field?', nome: 'r3', opcoes: radios('r3', ['No, estimate it for me.', "Yes, I'll enter it myself."], 0) },
  { ...M, tipo: 'radio', rotulo: 'Annual precipitation', nome: 'r5', opcoes: radios('r5', ['250-350 mm', '350-450 mm', '450-550 mm', '550-650 mm', 'Irrigation'], 1) },
  { ...M, tipo: 'radio', rotulo: 'Pasture condition', nome: 'r7', opcoes: radios('r7', ['Excellent', 'Good', 'Fair', 'Poor'], 1) },
  { tipo: 'nota', texto: '<em>Check the table in the "Tame pasture condition classes explanations" section of the article for more detailed explanation.</em>' },
  { ...M, tipo: 'saida', rotulo: 'Estimated forage yield', controle: saida('335.66'), unidade: { escolha: 'kg', sufixo: '/ac' } },
  { ...M, tipo: 'saida', rotulo: 'Estimated forage yield', controle: saida('0.8'), unidade: { prefixo: 'AUM/', escolha: 'ac' } },
  { ...M, tipo: 'numero', rotulo: 'Utilization rate', info: true, controle: entrada('50'), unidade: { pre: '%' } },
];
const saidas = [
  { ...M, tipo: 'saida', rotulo: 'Monthly forage available', info: true, controle: saida('167.83'), unidade: { escolha: 'kg', sufixo: '/ac' } },
  { ...M, tipo: 'saida', rotulo: 'Total forage available', controle: saida(''), unidade: { escolha: 'kg' } },
  { ...M, tipo: 'saida', rotulo: 'Total forage available', controle: saida(''), unidade: { sufixo: 'AUM' } },
  { ...M, tipo: 'saida', rotulo: 'Total cattle number', info: true, controle: saida('') },
  { ...M, tipo: 'saida', rotulo: 'Cattle per area unit', controle: saida('0.4044'), unidade: { prefixo: '/', escolha: 'ac' } },
];

// ---------- artigo ----------
const cabecalhoArtigo = elemento(C2, 'css-1gu5pdq');
const [autores, , util] = filhos(cabecalhoArtigo);
const fontes = filhos(elemento(C2, 'css-ana739')).map((li) => miolo(li).replace(/^<span class="css-1wlasfu">/, '').replace(/<\/span>$/, ''));
const acoes = miolo(elemento(C2, 'css-1lzq50d'));
const nav = elemento(C2, 'css-1d9jjwl');
const indice = [...nav.matchAll(/href="([^"]*)"[^>]*><span class="css-1t5l7h">([^<]*)<\/span>/g)].map((m) => [m[1], m[2]]);
const secoes = filhos(elemento(C2, 'css-ccvrnr')).map((s) => {
  if (!s.includes('css-qtz96j')) return { anuncio: s };
  const id = (s.match(/^<section[^>]*\sid="([^"]*)"/) || [])[1];
  const h2 = (s.match(/<h2[^>]*class="css-2x7k91"[^>]*>([\s\S]*?)<\/h2>/) || [])[1];
  return { id: id ?? null, h2, corpo: miolo(elemento(s, 'css-h9evcv')) };
});
const relacionadas = [...miolo(elemento(C2, 'css-1yj5xrf')).matchAll(/href="([^"]*)"[^>]*><span class="css-1t5l7h">([^<]*)<\/span>/g)].map((m) => [m[1], m[2]]);
const parecidas = [...C1.matchAll(/<span class="css-ztxc5a edr4q9s3"[^>]*><p class="css-13fab74">([^<]*)<\/p>/g)].map((m) => ({ texto: m[1] }));

export const origem = {
  cabecalho: { antes: 'Last updated: ', iso: 'August 6, 2026', data: 'August 6, 2026', titulo: '<h1 class="css-18keev9 ecv4fqv1">Cattle per Acre Calculator</h1>' },
  calc: {
    campos,
    resultados: 'Results',
    saidas,
    principal: { texto: 'Share result' },
    secundarios: [{ texto: 'Reload calculator' }, { texto: 'Clear all changes', desligado: true }],
    pergunta: { texto: 'Did we solve your problem today?', botoes: [{ texto: 'Yes' }, { texto: 'No' }] },
  },
  parecidas: { titulo: 'Check out<span class="css-1bl6xbe edr4q9s5"> 4 similar </span>livestock calculators 🐄', itens: parecidas, fim: { texto: 'Build your calculator with Builder' } },
  artigo: {
    topo: autores + fontesOmni('Based on', '2 sources', fontes) + util,
    acoes,
    indiceTitulo: 'Table of contents',
    indice,
    secoes,
    relacionadas: relacionadasOmni('Related calculators', relacionadas),
  },
  lado: '',
};
