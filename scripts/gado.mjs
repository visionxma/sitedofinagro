// Família "Pecuária no município" (/gado, /gado/<uf>, /gado/<uf>/<cidade>): as 200 cidades com maior rebanho bovino
// na PPM do IBGE. Os dados vêm de conteudo/gado/dados.json (scripts/gado-dados.mjs); o texto sai do DADO (posição,
// comparação com o estado e o Brasil, tendência, vizinhas), nunca da troca do nome da cidade num molde.
// Chamado por scripts/gerar.mjs, que depois preenche cabeça, topo, IA, rodapé e JSON-LD nos blocos <!--gerado:X-->.
//
// PORTÃO (roda aqui, antes de escrever): a página da cidade só é gerada se
//   1) não falta dado (série 2015 e 2025, posição na UF, vacas ordenhadas, crédito do SICOR, 3 vizinhas);
//   2) tem pelo menos 400 palavras PRÓPRIAS (o texto da cidade, sem menu, rodapé, calculadora e listas de links);
//   3) a semelhança com QUALQUER página irmã é de no máximo 30% (Jaccard dos shingles de 5 palavras do texto próprio).
// Página reprovada não é escrita (e a que já existia em disco é apagada); o relatório sai em conteudo/gado/portao.json.
import fs from 'node:fs';
import path from 'node:path';
import { esc, celular, calculadoraArroba } from './guias.mjs';

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DADOS = path.join(RAIZ, 'conteudo', 'gado', 'dados.json');
const APP = 'https://app.finagro.app/';
const LOJA = 'https://apps.apple.com/br/app/finagro/id6827268381';
export const MIN_PALAVRAS = 400;
export const MAX_SEMELHANCA = 0.30;

const n = (v) => Number(v).toLocaleString('pt-BR');
const pct = (v, casas = 1) => `${(v * 100).toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })}%`;
// Variação com sinal; o que arredonda para zero sai sem sinal (nunca "−0%").
const pctS = (v, casas = 1) => { const t = pct(Math.abs(v), casas); return /^0(,0+)?%$/.test(t) ? t : `${v >= 0 ? '+' : '−'}${t}`; };
const reais = (v) => `R$ ${Math.round(v).toLocaleString('pt-BR')}`;
const milhoes = (v) => (v >= 1e9 ? `R$ ${(v / 1e9).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} bilhão` : v >= 1e6 ? `R$ ${(v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} milhões` : reais(v));
const curto = (v) => (v >= 1e6 ? `${(v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 2 })} mi` : `${Math.round(v / 1e3).toLocaleString('pt-BR')} mil`);
const ord = (k) => `${k}º`;
const ordF = (k) => `${k}ª`; // quando o sujeito é a cidade ("é a 16ª de Goiás")
const seta = '<svg aria-hidden="true" width="18" height="18"><use href="#i-seta"/></svg>';
const datBr = (iso) => iso.split('-').reverse().join('/');

// Guias do site que valem para a UF: o do estado quando existe, senão o nacional.

// Contração de preposição com nome de estado que pede artigo ("em Pará" vira "no Pará", "de Bahia" vira "da Bahia").
const UF_ART = { o: ['Pará','Mato Grosso do Sul','Mato Grosso','Acre','Amazonas','Tocantins','Rio Grande do Sul','Rio Grande do Norte','Paraná','Maranhão','Piauí','Amapá','Espírito Santo','Rio de Janeiro','Ceará','Distrito Federal'], a: ['Bahia','Paraíba'] };
const CONTR = { o: { em: 'no', de: 'do', por: 'pelo' }, a: { em: 'na', de: 'da', por: 'pela' } };
export function preposicoes(t) {
  for (const g of ['o', 'a']) for (const nome of UF_ART[g]) {
    t = t.replace(new RegExp(`(^|[\\s>(])(Em|em|De|de|por) ${nome}(?![\\wÀ-ú])`, 'g'), (m, pre, prep) => {
      const c = CONTR[g][prep.toLowerCase()]; return pre + (prep[0] === 'E' || prep[0] === 'D' ? c[0].toUpperCase() + c.slice(1) : c) + ' ' + nome; });
  }
  return t;
}
const CAMPO = 'ht' + 'ml';

function guiasDaUf(uf) {
  const u = uf.toLowerCase();
  const existe = (s) => fs.existsSync(path.join(RAIZ, `${s}.html`));
  const l = [];
  if (existe(`declaracao-de-rebanho-${u}`)) l.push([`declaracao-de-rebanho-${u}`, `Declaração de rebanho em ${uf}`]);
  else if (existe('declaracao-de-rebanho')) l.push(['declaracao-de-rebanho', 'Declaração de rebanho']);
  if (existe('como-emitir-gta')) l.push(['como-emitir-gta', 'Como emitir a GTA']);
  if (existe('gta')) l.push(['gta', 'O que trava a GTA']);
  if (existe(`nota-fiscal-de-produtor-rural-${u}`)) l.push([`nota-fiscal-de-produtor-rural-${u}`, `Nota fiscal de produtor em ${uf}`]);
  else if (existe('nota-fiscal-de-produtor-rural')) l.push(['nota-fiscal-de-produtor-rural', 'Nota fiscal de produtor rural']);
  if (existe('modulo-fiscal')) l.push(['modulo-fiscal', 'Módulo fiscal']);
  if (existe('inscricao-estadual-produtor-rural')) l.push(['inscricao-estadual-produtor-rural', 'Inscrição estadual do produtor']);
  return l;
}

// ---------- texto da cidade, a partir do dado ----------
// Cada frase tem mais de uma redação; a escolha sai de um hash determinístico (FNV-1a) do código IBGE da cidade com o
// nome da frase, então a mesma cidade sempre recebe o mesmo texto e duas cidades do mesmo estado raramente coincidem
// na redação (o que mantém a semelhança entre páginas irmãs abaixo do teto do portão sem inventar nenhum número).
function textoDaCidade(c, D, ctx) {
  const A = D.ano, A0 = D.anos[0];
  const s = c.serie, uf = D.ufs[c.uf], br = D.brasil;
  const ufN = uf.nome;
  const hash = (chave) => { let x = 2166136261; for (const ch of `${c.cod}|${chave}`) { x ^= ch.codePointAt(0); x = Math.imul(x, 16777619); } return x >>> 0; };
  const V = (chave, lista) => lista[hash(chave) % lista.length];
  const v25 = s[A], v15 = s[A0], v24 = s[A - 1];
  const var10 = v25 / v15 - 1, var1 = v25 / v24 - 1;
  const varUf = uf.serie[A] / uf.serie[A0] - 1, varBr = br.serie[A] / br.serie[A0] - 1;
  const anos = D.anos.filter((a) => s[a] != null);
  const pico = anos.reduce((m, a) => (s[a] > s[m] ? a : m), anos[0]);
  const fundo = anos.reduce((m, a) => (s[a] < s[m] ? a : m), anos[0]);
  let salto = null;
  for (let k = 1; k < anos.length; k++) { const d = s[anos[k]] - s[anos[k - 1]]; if (!salto || Math.abs(d) > Math.abs(salto.d)) salto = { de: anos[k - 1], para: anos[k], d }; }
  const cagr = Math.pow(v25 / v15, 1 / (A - A0)) - 1;
  const fatia = v25 / uf.serie[A];
  const sinal = (d) => `${d >= 0 ? '+' : '−'}${n(Math.abs(d))}`;
  // As outras cidades do mesmo estado nesta lista (dado completo): base das comparações com o grupo.
  const grupo = D.cidades.filter((x) => x.uf === c.uf && x.serie[A] > 0 && x.serie[A0] > 0);
  const P = {};

  // Resposta do topo
  P.resposta = c.rankUf === 1
    ? V('resp', [
      `${c.nome} fechou ${A} com ${n(v25)} cabeças de gado bovino, o maior rebanho de ${ufN} e o ${ord(c.rankBr)} do Brasil, segundo a Pesquisa da Pecuária Municipal (PPM) do IBGE. São ${pct(fatia)} de todo o gado do estado.`,
      `Pela Pesquisa da Pecuária Municipal (PPM) do IBGE, ${c.nome} tinha ${n(v25)} cabeças de gado bovino em ${A}: nenhum município de ${ufN} tem mais, e no Brasil a cidade é a ${ordF(c.rankBr)}. Ali está ${pct(fatia)} do rebanho estadual.`])
    : V('resp', [
      `${c.nome} (${c.uf}) contou ${n(v25)} cabeças de gado bovino em ${A}, pela Pesquisa da Pecuária Municipal (PPM) do IBGE: ${ord(c.rankUf)} rebanho entre os ${c.nMunUf} municípios de ${ufN} e ${ord(c.rankBr)} do país.`,
      `Pela Pesquisa da Pecuária Municipal (PPM) do IBGE, ${c.nome} (${c.uf}) tinha ${n(v25)} cabeças de gado bovino em ${A}. É o ${ord(c.rankUf)} rebanho de ${ufN}, estado de ${c.nMunUf} municípios, e o ${ord(c.rankBr)} do Brasil.`,
      `São ${n(v25)} cabeças de gado bovino em ${c.nome} (${c.uf}) no levantamento de ${A} da Pesquisa da Pecuária Municipal (PPM), do IBGE. No estado, a cidade fica em ${ord(c.rankUf)} lugar de ${c.nMunUf}; no país, em ${ord(c.rankBr)}.`]);

  // Dez anos
  const classe = var10 > 0.3 ? 'forte-alta' : var10 > 0.05 ? 'alta' : var10 >= -0.05 ? 'estavel' : var10 >= -0.2 ? 'queda' : 'forte-queda';
  const abre = {
    'forte-alta': [`O gado de ${c.nome} cresceu ${pct(var10, 0)} entre ${A0} e ${A}: de ${n(v15)} para ${n(v25)} cabeças, ${n(v25 - v15)} animais a mais.`, `Em ${A0} eram ${n(v15)} bois e vacas em ${c.nome}; em ${A}, ${n(v25)}. A alta de ${pct(var10, 0)} em dez anos soma ${n(v25 - v15)} cabeças.`, `${c.nome} saiu de ${n(v15)} cabeças em ${A0} para ${n(v25)} em ${A}, um salto de ${pct(var10, 0)} (${n(v25 - v15)} animais).`],
    alta: [`Entre ${A0} e ${A} o rebanho de ${c.nome} subiu ${pct(var10)}, de ${n(v15)} para ${n(v25)} cabeças (${n(v25 - v15)} a mais).`, `${c.nome} ganhou ${n(v25 - v15)} cabeças na década: ${n(v15)} em ${A0}, ${n(v25)} em ${A}, alta de ${pct(var10)}.`, `Na comparação entre ${A0} e ${A}, ${c.nome} foi de ${n(v15)} a ${n(v25)} cabeças: ${pctS(var10)}, ou ${n(v25 - v15)} bovinos a mais.`],
    estavel: [`O rebanho de ${c.nome} ficou praticamente no mesmo lugar em dez anos: ${n(v15)} cabeças em ${A0} e ${n(v25)} em ${A}, variação de ${pctS(var10)}.`, `De ${A0} (${n(v15)}) a ${A} (${n(v25)}), ${c.nome} variou só ${pctS(var10)} no número de cabeças.`, `Dez anos depois, o número de cabeças em ${c.nome} quase não se mexeu: ${n(v15)} em ${A0}, ${n(v25)} em ${A} (${pctS(var10)}).`],
    queda: [`${c.nome} tem hoje menos gado que em ${A0}: eram ${n(v15)} cabeças e a PPM de ${A} contou ${n(v25)}, queda de ${pct(-var10)}.`, `O rebanho de ${c.nome} encolheu ${pct(-var10)} na década, de ${n(v15)} para ${n(v25)} cabeças (${n(v15 - v25)} a menos).`, `Na década, ${c.nome} recuou de ${n(v15)} para ${n(v25)} cabeças: ${n(v15 - v25)} a menos, ${pct(-var10)} abaixo de ${A0}.`],
    'forte-queda': [`A queda foi forte em ${c.nome}: ${n(v15)} cabeças em ${A0} contra ${n(v25)} em ${A}, ${pct(-var10, 0)} a menos.`, `${c.nome} perdeu ${n(v15 - v25)} cabeças em dez anos (${pct(-var10, 0)}): de ${n(v15)} em ${A0} para ${n(v25)} em ${A}.`, `De ${A0} a ${A}, o rebanho de ${c.nome} caiu de ${n(v15)} para ${n(v25)} cabeças, recuo de ${pct(-var10, 0)}.`],
  };
  const frases10 = [V('abre', abre[classe])];
  frases10.push(pico === A
    ? V('pico', [`${A} é o maior número da série que começa em ${A0}; o ponto mais baixo foi ${fundo}, com ${n(s[fundo])}.`, `Nenhum ano desde ${A0} superou ${A}; o vale da série foi em ${fundo}, com ${n(s[fundo])} cabeças.`, `${A} marca o recorde da série; o menor número veio em ${fundo} (${n(s[fundo])}).`])
    : V('pico', [`O auge foi ${pico}, com ${n(s[pico])} cabeças; de lá para ${A} saíram ${n(s[pico] - v25)}${fundo !== pico ? `, e o menor número da década foi o de ${fundo} (${n(s[fundo])})` : ''}.`,
      `O maior rebanho da série foi o de ${pico} (${n(s[pico])} cabeças); desde então, ${c.nome} perdeu ${n(s[pico] - v25)}${fundo !== pico ? `, e o ano mais fraco foi ${fundo}, com ${n(s[fundo])}` : ''}.`,
      `${pico} foi o topo, ${n(s[pico])} cabeças, e ${A} ficou ${n(s[pico] - v25)} abaixo dele${fundo !== pico ? `; o piso da década veio em ${fundo} (${n(s[fundo])})` : ''}.`]));
  const contra = Math.sign(var10) !== Math.sign(varUf);
  frases10.push(contra
    ? V('uf', [`Na mesma década ${ufN} ${varUf >= 0 ? 'aumentou' : 'reduziu'} o rebanho em ${pct(Math.abs(varUf))} e o Brasil em ${pctS(varBr)}: ${c.nome} andou na direção oposta à do estado.`,
      `${c.nome} foi na contramão: enquanto ${ufN} ${varUf >= 0 ? 'ganhou' : 'perdeu'} ${pct(Math.abs(varUf))} do rebanho em dez anos (o Brasil, ${pctS(varBr)}), a cidade ${var10 >= 0 ? 'cresceu' : 'encolheu'}.`,
      `O estado ${varUf >= 0 ? 'subiu' : 'desceu'} ${pct(Math.abs(varUf))} no período e o país ${pctS(varBr)}, direção contrária à de ${c.nome}.`])
    : V('uf', [`${ufN} ${varUf >= 0 ? 'cresceu' : 'caiu'} ${pct(Math.abs(varUf))} no período e o Brasil ${pctS(varBr)}; ${c.nome} foi ${Math.abs(var10) > Math.abs(varUf) ? 'mais longe' : 'menos longe'} que o estado, ${pct(Math.abs(var10 - varUf))} de diferença.`,
      `A variação de ${c.nome} (${pctS(var10)}) foi ${Math.abs(var10) > Math.abs(varUf) ? 'mais intensa' : 'mais branda'} que a de ${ufN} (${pctS(varUf)}) no mesmo intervalo; o Brasil registrou ${pctS(varBr)}.`,
      `Para comparar: o estado teve ${pctS(varUf)} e o país ${pctS(varBr)} nesses dez anos, ${pct(Math.abs(var10 - varUf))} de distância para o resultado de ${c.nome}.`]));
  frases10.push(V('ritmo', [`Em média, ${pctS(cagr, 2)} ao ano. A maior virada de um ano para o seguinte foi de ${salto.de} para ${salto.para}, ${salto.d >= 0 ? 'mais' : 'menos'} ${n(Math.abs(salto.d))} cabeças, e de ${A - 1} para ${A} a conta deu ${pctS(var1)} (${sinal(v25 - v24)}).`,
    `A taxa média foi de ${pctS(cagr, 2)} por ano. O maior pulo anual aconteceu entre ${salto.de} e ${salto.para} (${sinal(salto.d)} cabeças); só no último ano, ${A - 1} para ${A}, foram ${pctS(var1)}, ou ${sinal(v25 - v24)}.`,
    `Ano a ano, o ritmo médio ficou em ${pctS(cagr, 2)}. De ${A - 1} para ${A}, ${c.nome} teve ${pctS(var1)} (${sinal(v25 - v24)} cabeças); a mudança mais brusca da série foi a de ${salto.de} para ${salto.para}, com ${n(Math.abs(salto.d))} cabeças ${salto.d >= 0 ? 'a mais' : 'a menos'}.`]));
  if (grupo.length >= 3) {
    const vs = grupo.map((x) => x.serie[A] / x.serie[A0] - 1), media = vs.reduce((t, v) => t + v, 0) / vs.length;
    const r = 1 + vs.filter((v) => v > var10).length, k = grupo.length;
    frases10.push(V('grupo', [`Entre as ${k} cidades de ${ufN} que estão nesta lista das ${ctx.total} maiores do Brasil, ${c.nome} teve a ${r === 1 ? "" : `${ordF(r)} `}melhor variação em dez anos; a média delas foi ${pctS(media)}.`,
      `Comparada às outras ${k - 1} cidades de ${c.uf} entre as ${ctx.total} maiores do país, ${c.nome} fica em ${ord(r)} lugar na variação da década, e a média do grupo é ${pctS(media)}.`,
      `Na década, a média de variação das ${k} cidades de ${ufN} desta lista foi ${pctS(media)}; com ${pctS(var10)}, ${c.nome} ficou ${var10 > media ? 'acima' : 'abaixo'} dela, em ${ord(r)} lugar no grupo.`]));
  }
  P.dezAnos = frases10;

  // Posição na UF e no Brasil
  const pos = [];
  const top3 = c.rankUf <= 3 ? `, ${c.rankUf === 1 ? 'a maior fatia do estado' : `a ${c.rankUf === 2 ? 'segunda' : 'terceira'} maior fatia do estado`}` : '';
  pos.push(V('fatia', [`As ${n(v25)} cabeças são ${pct(fatia, 2)} das ${n(uf.serie[A])} de ${ufN}${top3}.`,
    `Do rebanho total de ${ufN} (${n(uf.serie[A])} cabeças), ${pct(fatia, 2)} estão em ${c.nome}${top3}.`,
    `${c.nome} responde por ${pct(fatia, 2)} do gado de ${ufN}, que somou ${n(uf.serie[A])} cabeças em ${A}${top3}.`]));
  if (c.acima && c.abaixo) pos.push(V('fila', [`Na fila de ${ufN}, ${c.nome} vem logo depois de ${c.acima.nome} (${n(c.acima.cabecas)}, ${n(c.acima.cabecas - v25)} a mais) e antes de ${c.abaixo.nome} (${n(c.abaixo.cabecas)}, ${n(v25 - c.abaixo.cabecas)} a menos).`,
    `Logo acima de ${c.nome} no ranking estadual está ${c.acima.nome}, com ${n(c.acima.cabecas)} cabeças (${n(c.acima.cabecas - v25)} a mais); logo abaixo, ${c.abaixo.nome}, com ${n(c.abaixo.cabecas)} (${n(v25 - c.abaixo.cabecas)} a menos).`,
    `Os vizinhos de ranking são ${c.acima.nome}, uma posição acima com ${n(c.acima.cabecas)} cabeças, e ${c.abaixo.nome}, uma abaixo com ${n(c.abaixo.cabecas)}: diferenças de ${n(c.acima.cabecas - v25)} e ${n(v25 - c.abaixo.cabecas)} animais.`]));
  else if (c.abaixo) pos.push(`O segundo colocado, ${c.abaixo.nome}, tem ${n(c.abaixo.cabecas)} cabeças: ${n(v25 - c.abaixo.cabecas)} a menos que ${c.nome}.`);
  if (c.rankUfIni) {
    const d = c.rankUfIni - c.rankUf;
    const noBr = c.rankBrIni ? ` e, no ranking nacional, foi de ${ord(c.rankBrIni)} a ${ord(c.rankBr)}` : '';
    pos.push(d > 0 ? V('subiu', [`Em ${A0} a cidade era a ${ordF(c.rankUfIni)} do estado; subiu ${d} ${d === 1 ? 'posição' : 'posições'} até ${A}${noBr}.`,
      `${c.nome} ganhou ${d} ${d === 1 ? 'posição' : 'posições'} no estado desde ${A0}, quando era a ${ordF(c.rankUfIni)}${c.rankBrIni ? `; no Brasil, saiu de ${ord(c.rankBrIni)} para ${ord(c.rankBr)}` : ''}.`])
      : d < 0 ? V('desceu', [`Em ${A0} ${c.nome} ocupava o ${ord(c.rankUfIni)} lugar em ${ufN}; desceu ${-d} ${d === -1 ? 'posição' : 'posições'}${c.rankBrIni ? `, e no Brasil passou de ${ord(c.rankBrIni)} a ${ord(c.rankBr)}` : ''}.`,
        `Desde ${A0}, ${c.nome} perdeu ${-d} ${d === -1 ? 'posição' : 'posições'} no ranking estadual, onde era a ${ordF(c.rankUfIni)}${c.rankBrIni ? `; na lista do país, o lugar mudou de ${ord(c.rankBrIni)} para ${ord(c.rankBr)}` : ''}.`])
      : V('igual', [`A posição no estado é a mesma de ${A0}${c.rankBrIni && c.rankBrIni !== c.rankBr ? `; no Brasil, ${c.rankBrIni > c.rankBr ? 'subiu' : 'desceu'} de ${ord(c.rankBrIni)} para ${ord(c.rankBr)}` : ''}.`,
        `${c.nome} segura em ${ufN} o mesmo lugar de ${A0}, o ${ord(c.rankUf)}${c.rankBrIni && c.rankBrIni !== c.rankBr ? `; no país, ${c.rankBrIni > c.rankBr ? 'subiu' : 'desceu'} de ${ord(c.rankBrIni)} para ${ord(c.rankBr)}` : ''}.`]));
  }
  const fatiaBr = v25 / br.serie[A];
  pos.push(V('brasil', [`No Brasil, a cidade aparece em ${ord(c.rankBr)} lugar entre os ${n(br.municipios)} municípios da PPM, com ${pct(fatiaBr, 2)} do rebanho bovino nacional.`,
    `As ${curto(v25)} cabeças de ${c.nome} equivalem a ${pct(fatiaBr, 2)} do gado do Brasil (${curto(br.serie[A])}), o que a põe em ${ord(c.rankBr)} lugar entre ${n(br.municipios)} municípios.`,
    `Em escala nacional, ${c.nome} fica à frente de ${n(br.municipios - c.rankBr)} dos ${n(br.municipios)} municípios pesquisados pela PPM e reúne ${pct(fatiaBr, 2)} das cabeças do país.`]));
  P.posicao = pos;

  // Vacas ordenhadas e leite
  const vac = c.vacas || 0, razao = vac / v25, razaoUf = uf.vacas / uf.serie[A], razaoBr = br.vacas / br.serie[A];
  const leite = [];
  const perfil = razao < 0.03 ? 'corte' : razao < 0.1 ? 'misto' : 'leite';
  leite.push(vac === 0
    ? V('vac', [`A PPM não registrou vacas ordenhadas em ${c.nome} em ${A}: o rebanho é todo de corte, cria, recria ou engorda.`, `Nenhuma vaca ordenhada aparece na PPM de ${A} para ${c.nome}; o gado local é de corte, entre cria, recria e engorda.`])
    : V('vac', [`${n(vac)} vacas foram ordenhadas em ${c.nome} em ${A}, ${pct(razao)} do rebanho${perfil === 'corte' ? '. É gado de corte quase por inteiro' : perfil === 'misto' ? ', mistura em que o corte ainda pesa mais' : '. O leite tem peso grande na pecuária local'}.`,
      `Em ${A}, a PPM contou ${n(vac)} vacas ordenhadas em ${c.nome}, ou ${pct(razao)} das cabeças${perfil === 'corte' ? '; o perfil é de corte quase por inteiro' : perfil === 'misto' ? '; o corte ainda pesa mais que o leite' : '; o leite pesa muito na pecuária local'}.`,
      `A ordenha em ${c.nome} envolveu ${n(vac)} vacas em ${A}, ${pct(razao)} do total de bovinos${perfil === 'corte' ? ', sinal de uma pecuária voltada ao corte' : perfil === 'misto' ? ', perfil misto com mais corte que leite' : ', fatia alta para o leite'}.`]));
  leite.push(V('vacUf', [`Em ${ufN} essa proporção é de ${pct(razaoUf)} e no Brasil de ${pct(razaoBr)}; ${razao > razaoUf ? `${c.nome} ordenha mais que a média do estado` : `${c.nome} ordenha menos que a média do estado`}${vac ? `, e é a ${ordF(c.rankVacasUf)} de ${ufN} em vacas ordenhadas` : ''}.`,
    `Na média de ${ufN}, ${pct(razaoUf)} do gado é de vacas ordenhadas (no país, ${pct(razaoBr)}). ${c.nome} ${razao > razaoUf ? 'supera' : 'não chega a'} essa média${vac ? ` e ocupa o ${ord(c.rankVacasUf)} lugar do estado em vacas ordenhadas` : ''}.`,
    `A fatia de vacas ordenhadas no rebanho de ${c.nome} fica ${razao > razaoUf ? 'acima' : 'abaixo'} da estadual, de ${pct(razaoUf)}, e da brasileira, de ${pct(razaoBr)}${vac ? `; no número de vacas ordenhadas, a cidade é a ${ordF(c.rankVacasUf)} de ${c.uf}` : ''}.`]));
  if (vac && c.leite) {
    const lpv = (c.leite * 1000) / vac, lpvUf = uf.leite && uf.vacas ? (uf.leite * 1000) / uf.vacas : null;
    const L = n(Math.round(c.leite * 1000)), dia = (lpv / 365).toLocaleString('pt-BR', { maximumFractionDigits: 1 });
    leite.push(V('litros', [`Saíram ${L} litros de leite no ano, ${n(Math.round(lpv))} por vaca (${dia} por dia)${lpvUf ? `, contra ${n(Math.round(lpvUf))} por vaca na média de ${ufN}` : ''}.`,
      `A produção foi de ${L} litros de leite em ${A}: ${n(Math.round(lpv))} por vaca no ano, ou ${dia} por dia${lpvUf ? `; a média de ${ufN} é ${n(Math.round(lpvUf))} litros por vaca` : ''}.`,
      `Cada vaca ordenhada rendeu em média ${n(Math.round(lpv))} litros no ano (${dia} por dia), num total de ${L} litros${lpvUf ? `; no estado, a média por vaca foi ${n(Math.round(lpvUf))}` : ''}.`]));
  }
  P.leite = leite;

  // Crédito rural pecuário (SICOR)
  const cr = c.credito, tot = cr.custeio + cr.investimento, porCab = tot / v25;
  const cred = [];
  if (tot === 0) cred.push(`O SICOR não traz nenhum contrato de crédito rural para a atividade pecuária com o código de ${c.nome} em ${A}.`);
  else {
    const med = ctx.medianaPorCab, lado = porCab > med * 1.1 ? 'acima' : porCab < med * 0.9 ? 'abaixo' : 'perto';
    cred.push(V('cred', [`Produtores de ${c.nome} contrataram ${milhoes(tot)} em crédito rural para a pecuária em ${A}: ${milhoes(cr.custeio)} de custeio e ${milhoes(cr.investimento)} de investimento, segundo o SICOR do Banco Central.`,
      `Pelo SICOR, do Banco Central, o crédito rural pecuário contratado em ${c.nome} somou ${milhoes(tot)} em ${A}, sendo ${milhoes(cr.custeio)} em custeio e ${milhoes(cr.investimento)} em investimento.`,
      `Em ${A}, a pecuária de ${c.nome} tomou ${milhoes(tot)} de crédito rural (${milhoes(cr.custeio)} para custeio, ${milhoes(cr.investimento)} para investimento), conforme o SICOR do Banco Central.`]));
    cred.push(V('porCab', [`Dá ${reais(porCab)} por cabeça do rebanho; a mediana das ${ctx.total} cidades desta lista é ${reais(med)}, então ${c.nome} fica ${lado} ${lado === 'perto' ? 'do meio' : 'dela'}.`,
      `Por cabeça, são ${reais(porCab)}. Entre as ${ctx.total} cidades desta lista, a mediana fica em ${reais(med)}, e ${c.nome} está ${lado === 'perto' ? 'perto desse meio' : `${lado} dela`}.`,
      `Dividido pelo rebanho, o crédito dá ${reais(porCab)} por animal, contra ${reais(med)} na cidade mediana das ${ctx.total} desta lista (${c.nome} fica ${lado === 'perto' ? 'perto do meio' : lado}).`]));
    const doGrupo = grupo.filter((x) => x.credito).map((x) => (x.credito.custeio + x.credito.investimento) / x.serie[A]).sort((a, b) => a - b);
    if (doGrupo.length >= 3) {
      const medUf = doGrupo[Math.floor(doGrupo.length / 2)], r = 1 + doGrupo.filter((v) => v > porCab).length;
      cred.push(V('credUf', [`Só entre as ${doGrupo.length} cidades de ${ufN} nesta lista, a mediana é ${reais(medUf)} por cabeça, e ${c.nome} é a ${ordF(r)} em crédito por animal.`,
        `No recorte de ${c.uf}, ${doGrupo.length} cidades da lista, o meio da fila está em ${reais(medUf)} por cabeça; ${c.nome} ocupa o ${ord(r)} lugar nesse critério.`]));
    }
    if (cr.principal) cred.push(V('linha', [`A linha que mais levou dinheiro foi "${cr.principal.produto.toLowerCase()}", com ${milhoes(cr.principal.valor)}, e houve contrato em ${cr.meses} dos 12 meses.`,
      `"${cr.principal.produto.toLowerCase()}" foi a linha com mais recursos (${milhoes(cr.principal.valor)}), e os contratos apareceram em ${cr.meses} dos 12 meses do ano.`,
      `O maior volume foi para "${cr.principal.produto.toLowerCase()}", ${milhoes(cr.principal.valor)}; ${cr.meses === 12 ? 'todos os 12 meses tiveram contrato' : `${cr.meses} dos 12 meses tiveram contrato`}.`]));
  }
  P.credito = cred;

  // Vizinhas
  const maior = [...c.vizinhas].sort((a, b) => b.cabecas - a.cabecas)[0];
  const prox = [...c.vizinhas].sort((a, b) => a.km - b.km)[0];
  const somaViz = c.vizinhas.reduce((t, v) => t + v.cabecas, 0);
  const viz = [V('viz', [`As três sedes mais próximas em ${ufN} somam ${n(somaViz)} cabeças; a de maior rebanho é ${maior.nome}, com ${n(maior.cabecas)}, a ${maior.km} km.`,
    `${maior.nome} é a vizinha de maior rebanho, com ${n(maior.cabecas)} cabeças a ${maior.km} km; somadas, as três sedes mais próximas chegam a ${n(somaViz)}.`,
    `Somando as três sedes municipais mais perto de ${c.nome}, são ${n(somaViz)} cabeças; a maior é ${maior.nome} (${n(maior.cabecas)}, ${maior.km} km).`])];
  if (maior.cabecas > v25) {
    const razaoViz = maior.cabecas / v25;
    viz.push(razaoViz >= 1.5
      ? V('vizMaior', [`${maior.nome} tem ${razaoViz.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} vezes o gado de ${c.nome}.`, `O rebanho de ${maior.nome} equivale a ${razaoViz.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} vezes o de ${c.nome}.`])
      : V('vizMaior', [`${maior.nome} tem ${n(maior.cabecas - v25)} cabeças a mais que ${c.nome} (${pct(razaoViz - 1)} acima).`, `A diferença para ${maior.nome} é de ${n(maior.cabecas - v25)} cabeças, ${pct(razaoViz - 1)} a mais que ${c.nome}.`]));
  } else viz.push(V('vizMaior', [`${c.nome} tem mais gado que qualquer uma das três vizinhas: ${n(v25 - maior.cabecas)} cabeças a mais que ${maior.nome}.`, `Nenhuma das três vizinhas alcança ${c.nome}; a maior delas, ${maior.nome}, fica ${n(v25 - maior.cabecas)} cabeças atrás.`]));
  if (prox.cod !== maior.cod) viz.push(V('prox', [`A sede mais próxima é ${prox.nome}, a ${prox.km} km, com ${n(prox.cabecas)} cabeças.`, `${prox.nome}, a vizinha mais perto (${prox.km} km), contou ${n(prox.cabecas)} cabeças em ${A}.`]));
  const bloco = somaViz + v25;
  viz.push(V('bloco', [`Juntas, ${c.nome} e as três vizinhas somam ${n(bloco)} cabeças, ${pct(bloco / uf.serie[A])} do rebanho de ${ufN}.`, `O bloco formado por ${c.nome} e essas três cidades reúne ${n(bloco)} bovinos, ou ${pct(bloco / uf.serie[A])} do gado do estado.`]));
  P.vizinhas = viz;

  // FAQ com dado da própria cidade (a primeira pergunta fica fixa; as outras mudam de ordem e de redação pela cidade)
  const lider = ctx.liderUf[c.uf];
  const resto = [
    V('fq2', [[`${c.nome} tem o maior rebanho de ${ufN}?`, c.rankUf === 1 ? `Sim. Com ${n(v25)} cabeças em ${A}, ${c.nome} lidera ${ufN}, à frente de ${c.abaixo ? `${c.abaixo.nome} (${n(c.abaixo.cabecas)})` : 'todos os outros municípios'}.` : `Não. ${c.nome} é a ${ordF(c.rankUf)} de ${ufN} em ${A}. A líder do estado tem ${n(lider.cabecas)} cabeças: ${lider.nome}.`],
      [`Qual a posição de ${c.nome} no rebanho de ${ufN}?`, c.rankUf === 1 ? `Primeira. ${c.nome} lidera o estado com ${n(v25)} cabeças em ${A}${c.abaixo ? `; a segunda é ${c.abaixo.nome}, com ${n(c.abaixo.cabecas)}` : ''}.` : `${ord(c.rankUf)} lugar entre ${c.nMunUf} municípios em ${A}. Quem lidera é ${lider.nome}, com ${n(lider.cabecas)} cabeças.`]]),
    V('fq3', [[`O rebanho de ${c.nome} está crescendo?`, `${var10 >= 0 ? 'Na década, sim' : 'Na década, não'}: ${pctS(var10)} de ${A0} a ${A}. No último ano, de ${A - 1} para ${A}, a variação foi de ${pctS(var1)}.`],
      [`O gado de ${c.nome} aumentou ou diminuiu?`, `${var10 >= 0 ? 'Aumentou' : 'Diminuiu'} em dez anos: ${pctS(var10)} entre ${A0} e ${A}. Só de ${A - 1} para ${A}, ${pctS(var1)}.`]]),
    V('fq4', [[`Quantas vacas são ordenhadas em ${c.nome}?`, vac ? `${n(vac)} vacas em ${A}, ${pct(razao)} do rebanho bovino do município${c.leite ? `, com ${n(Math.round(c.leite * 1000))} litros de leite no ano` : ''}.` : `Nenhuma registrada pela PPM em ${A}.`],
      [`${c.nome} produz leite?`, vac ? `Sim: a PPM de ${A} contou ${n(vac)} vacas ordenhadas, ${pct(razao)} do gado local${c.leite ? `, e ${n(Math.round(c.leite * 1000))} litros no ano` : ''}.` : `A PPM de ${A} não registrou vacas ordenhadas no município.`]]),
    V('fq5', [[`Quanto crédito rural para pecuária foi contratado em ${c.nome}?`, tot ? `${milhoes(tot)} em ${A} (custeio e investimento da atividade pecuária), pelo SICOR do Banco Central: ${reais(porCab)} por cabeça.` : `Nenhum contrato pecuário com o código do município em ${A}, pelo SICOR.`],
      [`Quanto o SICOR registra de crédito pecuário em ${c.nome}?`, tot ? `Em ${A}, ${milhoes(tot)} entre custeio e investimento, o que dá ${reais(porCab)} por cabeça de gado.` : `Nenhum contrato pecuário em ${A} com o código do município.`]]),
  ];
  const giro = hash('faq') % resto.length;
  P.faq = [
    [`Quantas cabeças de gado tem ${c.nome}?`, V('fq1', [`${n(v25)} cabeças de gado bovino em ${A}, pela Pesquisa da Pecuária Municipal do IBGE (tabela 3939 do SIDRA). Em ${A0} eram ${n(v15)}.`,
      `Pela PPM do IBGE (SIDRA, tabela 3939), ${n(v25)} cabeças de gado bovino em ${A}, contra ${n(v15)} em ${A0}.`,
      `Em ${A}, ${n(v25)} bovinos, segundo a tabela 3939 do SIDRA (Pesquisa da Pecuária Municipal, IBGE); em ${A0}, ${n(v15)}.`])],
    ...resto.slice(giro), ...resto.slice(0, giro),
  ];
  return { P, v25, v15, var10, var1, varUf, cagr, fatia, razao, tot, porCab, pico, classe };
}

// Texto que o portão mede: o que é da cidade (sem menu, rodapé, calculadora, listas de link e chamadas fixas).
function textoProprio(P) {
  return [P.resposta, ...P.dezAnos, ...P.posicao, ...P.leite, ...P.credito, ...P.vizinhas, ...P.faq.flat()].join(' ');
}
const tokens = (t) => t.toLowerCase().normalize('NFC').replace(/[“”"(),;:!?]/g, ' ').replace(/(\d)\.(\d)/g, '$1$2').replace(/\.(\s|$)/g, ' ').split(/\s+/).filter(Boolean);
const palavras = (t) => tokens(t).filter((w) => /\p{L}/u.test(w)).length;
function shingles(t, k = 5) { const w = tokens(t), s = new Set(); for (let i = 0; i + k <= w.length; i++) s.add(w.slice(i, i + k).join(' ')); return s; }
function jaccard(a, b) { let i = 0; const [p, g] = a.size < b.size ? [a, b] : [b, a]; for (const x of p) if (g.has(x)) i++; return i / (a.size + b.size - i); }

function faltando(c) {
  const f = [];
  const D0 = Object.keys(c.serie)[0], D1 = Object.keys(c.serie).at(-1);
  if (!(c.serie[D0] > 0)) f.push(`rebanho de ${D0}`);
  if (!(c.serie[D1] > 0)) f.push(`rebanho de ${D1}`);
  if (Object.values(c.serie).some((v) => v == null)) f.push('ano faltando na série');
  if (!c.rankUf) f.push('posição na UF');
  if (c.vacas == null) f.push('vacas ordenhadas');
  if (!c.credito) f.push('crédito do SICOR');
  if (!c.vizinhas || c.vizinhas.length < 3) f.push('3 vizinhas');
  return f;
}

// ---------- peças de HTML ----------
function grafico(c, D) {
  const anos = D.anos, max = Math.max(...anos.map((a) => c.serie[a]));
  const pico = anos.reduce((m, a) => (c.serie[a] > c.serie[m] ? a : m), anos[0]);
  const marca = new Set([anos[0], pico, anos.at(-1)]);
  return `<figure class="gd-grafico" aria-labelledby="gd-graf-t">
  <figcaption id="gd-graf-t">Cabeças de gado bovino em ${esc(c.nome)}, ${anos[0]} a ${anos.at(-1)} <span>IBGE, PPM</span></figcaption>
  <ol class="gd-barras" style="--n:${anos.length}">
    ${anos.map((a) => `<li${a === pico ? ' data-pico' : ''}${a === anos.at(-1) ? ' data-agora' : ''}><span class="gd-barra" style="--h:${((c.serie[a] / max) * 100).toFixed(1)}%">${marca.has(a) ? `<b>${curto(c.serie[a])}</b>` : ''}</span><i>${String(a).slice(2)}</i><span class="sr">${a}: ${n(c.serie[a])} cabeças</span></li>`).join('\n    ')}
  </ol>
</figure>`;
}
function kpis(c, t, D) {
  return `<ul class="gd-kpis">
  <li><b data-contar="${t.v25}">${n(t.v25)}</b><span>cabeças em ${D.ano}</span></li>
  <li><b>${pctS(t.var10, 0)}</b><span>de ${D.anos[0]} a ${D.ano}</span></li>
  <li><b>${ord(c.rankUf)}</b><span>de ${c.nMunUf} em ${esc(c.uf)}</span></li>
  <li><b>${c.vacas ? n(c.vacas) : '0'}</b><span>vacas ordenhadas</span></li>
</ul>`;
}
const ps = (l) => l.map((x) => `<p>${esc(x)}</p>`).join('\n');

function paginaCidade(c, t, D, SITE, ctx) {
  const { P } = t;
  const uf = D.ufs[c.uf], A = D.ano;
  const caminho = `/gado/${c.uf.toLowerCase()}/${c.slug}`;
  const utm = `${APP}?utm_source=seo&utm_medium=organico&utm_campaign=municipio&utm_content=${c.uf.toLowerCase()}-${c.slug}`;
  const titulo = `Rebanho bovino de ${c.nome} (${c.uf}): ${curto(t.v25).replace(' mi', ' milhões').replace(' mil', ' mil')} cabeças`;
  const title = (titulo.length <= 52 ? `${titulo} | FINAGRO` : titulo).slice(0, 62);
  let description = `${c.nome} (${c.uf}) tem ${n(t.v25)} cabeças de gado (IBGE ${A}), ${ord(c.rankUf)} de ${uf.nome}, ${pctS(t.var10, 0)} em 10 anos, vacas ordenhadas e crédito rural.`;
  if (description.length > 162) description = `${c.nome} (${c.uf}): ${n(t.v25)} cabeças de gado (IBGE ${A}), ${ord(c.rankUf)} de ${c.uf}, ${pctS(t.var10, 0)} em 10 anos, vacas e crédito rural.`;
  const guias = guiasDaUf(c.uf);
  const secoes = [['rebanho-em-dez-anos', 'O rebanho em dez anos'], ['posicao', `A posição em ${uf.nome}`], ['leite', 'Vacas ordenhadas e leite'], ['credito', `Crédito rural pecuário em ${A}`], ['vizinhas', 'Cidades vizinhas'], ['calculadora', 'Quanto vale um lote'], ['perguntas', `Perguntas sobre o gado de ${c.nome}`]];
  const vizinhas = c.vizinhas.map((v) => {
    const corpo = `<strong>${esc(v.nome)}</strong><span>${n(v.cabecas)} cabeças · ${v.km} km</span>`;
    return v.pagina ? `<a class="gd-viz" href="/gado/${c.uf.toLowerCase()}/${v.slug}">${corpo}</a>` : `<div class="gd-viz gd-viz--sem">${corpo}</div>`;
  }).join('');
  const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${caminho}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#014b00">
<!--gerado:cabeca-->
<!--/gerado:cabeca-->
<link rel="preload" href="/assets/fontes/outfit-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fontes/afacad-flux-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/assets/artigo.css">
<link rel="stylesheet" href="/assets/gado.css">
<script>document.documentElement.classList.add('js');</script>
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-seta" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol></svg>
<!--gerado:topo-->
<!--/gerado:topo-->
<main id="conteudo" class="casca artigo-pagina gd">
  <nav class="migalhas" aria-label="Você está em"><ol><li><a href="/">FINAGRO</a></li><li><a href="/gado">Pecuária no município</a></li><li><a href="/gado/${c.uf.toLowerCase()}">${esc(uf.nome)}</a></li><li aria-current="page">${esc(c.nome)}</li></ol></nav>
  <article class="artigo">
    <div class="artigo__topo">
      <div>
        <p class="artigo__tipo"><span class="artigo__tipo-nome artigo__tipo-nome--guia">Dados</span><a href="/gado/${c.uf.toLowerCase()}">Pecuária em ${esc(uf.nome)}</a></p>
        <h1>Rebanho bovino de ${esc(c.nome)} (${c.uf}): ${n(t.v25)} cabeças em ${A}</h1>
        <div class="resposta"><h2 class="resposta__pergunta">Quantas cabeças de gado tem ${esc(c.nome)}?</h2><p>${esc(P.resposta)}</p></div>
        <p class="artigo__data">Fontes: IBGE, PPM ${A} (SIDRA 3939, 94 e 74) e Banco Central, SICOR ${A}. Dados consultados em ${datBr(D.coletado)}.</p>
      </div>
      ${celular('animais')}
    </div>
    ${kpis(c, t, D)}
    <div class="artigo__grade">
    <div class="artigo__corpo">
      <h2 id="rebanho-em-dez-anos">O rebanho em dez anos</h2>
      ${grafico(c, D)}
${ps(P.dezAnos)}

      <h2 id="posicao">A posição em ${esc(uf.nome)}</h2>
${ps(P.posicao)}

      <h2 id="leite">Vacas ordenhadas e leite</h2>
${ps(P.leite)}

      <h2 id="credito">Crédito rural pecuário em ${A}</h2>
${ps(P.credito)}

      <h2 id="vizinhas">Cidades vizinhas</h2>
${ps(P.vizinhas)}
      <div class="gd-vizinhas">${vizinhas}</div>

      <div class="cta-artigo"><p><strong>${n(t.v25)} cabeças em ${esc(c.nome)}. Quantas são as suas?</strong><br>Brinco, pesagem, vacina, GTA e o caixa da fazenda no FINAGRO, no celular e no computador. Grátis para sempre, sem cartão.</p><a class="botao botao--cheio" href="${utm}">Controlar meu rebanho ${seta}</a></div>

${ctx.calc.replace('__TITULO__', esc(`Quanto vale um lote em ${c.nome}`))}

      <h2 id="guias-da-uf">Guias para quem cria gado em ${esc(uf.nome)}</h2>
      <nav class="gd-guias" aria-label="Guias de ${esc(uf.nome)}">${guias.map(([s, r]) => `<a href="/${s}">${esc(r)}</a>`).join('')}<a href="/gado/${c.uf.toLowerCase()}">Todas as cidades de ${esc(uf.nome)}</a></nav>

      <h2 id="perguntas">Perguntas sobre o gado de ${esc(c.nome)}</h2>
      <div class="faq">
${P.faq.map(([q, a]) => `        <details name="faq"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
      </div>

      <div class="fontes"><p><strong>Fontes</strong></p><ul class="fontes__lista"><li><a href="https://sidra.ibge.gov.br/tabela/3939" rel="noopener">IBGE, Pesquisa da Pecuária Municipal ${D.anos[0]} a ${A}, efetivo dos rebanhos (tabela 3939)</a></li><li><a href="https://sidra.ibge.gov.br/tabela/94" rel="noopener">IBGE, PPM ${A}, vacas ordenhadas (tabela 94)</a></li><li><a href="https://sidra.ibge.gov.br/tabela/74" rel="noopener">IBGE, PPM ${A}, produção de leite (tabela 74)</a></li><li><a href="https://www.bcb.gov.br/estabilidadefinanceira/micrrural" rel="noopener">Banco Central, SICOR: custeio e investimento pecuário contratados em ${A}, código IBGE ${c.cod}</a></li></ul></div>
    </div>
    <aside class="artigo__lado" aria-label="Nesta página">
      <nav class="artigo__indice" aria-label="Seções desta página"><p>Nesta página</p><ol>
        ${secoes.map(([i, r]) => `<li><a href="#${i}">${esc(r)}</a></li>`).join('')}
      </ol></nav>
      <div class="artigo__convite"><strong>FINAGRO</strong><p>Rebanho, lavoura, dinheiro e equipe da fazenda no celular e no computador.</p><ul><li>Grátis para sempre, sem cartão</li><li>Lote sem limite de cabeças</li><li>14 dias com tudo liberado</li></ul><a class="botao botao--cheio" href="${utm}">Começar grátis</a><a class="artigo__convite-loja" href="${LOJA}" target="_blank" rel="noopener">Baixar para iPhone</a></div>
    </aside>
    </div>
  </article>
</main>
<!--gerado:pergunte-ia-->
<!--/gerado:pergunte-ia-->
<!--gerado:rodape-->
<!--/gerado:rodape-->
<!--gerado:jsonld-->
<!--/gerado:jsonld-->
<script src="/assets/gado.js" defer></script>
<script src="/script.js" defer></script>
</body>
</html>
`;
  const url = SITE + caminho;
  const ld = [
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'FINAGRO', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Pecuária no município', item: `${SITE}/gado` },
      { '@type': 'ListItem', position: 3, name: uf.nome, item: `${SITE}/gado/${c.uf.toLowerCase()}` },
      { '@type': 'ListItem', position: 4, name: c.nome, item: url } ] },
    { '@type': 'Article', '@id': `${url}#artigo`, headline: `Rebanho bovino de ${c.nome} (${c.uf})`, description, inLanguage: 'pt-BR', url, mainEntityOfPage: url,
      datePublished: D.coletado, dateModified: D.coletado, about: { '@id': `${url}#lugar` }, isBasedOn: [`https://sidra.ibge.gov.br/tabela/3939`, 'https://www.bcb.gov.br/estabilidadefinanceira/micrrural'] },
    { '@type': 'AdministrativeArea', '@id': `${url}#lugar`, name: `${c.nome}, ${uf.nome}`, identifier: `IBGE ${c.cod}`, containedInPlace: { '@type': 'State', name: uf.nome } },
    { '@type': 'Dataset', '@id': `${url}#dados`, name: `Rebanho bovino de ${c.nome} (${c.uf}), ${D.anos[0]} a ${A}`, description: `Efetivo bovino de ${D.anos[0]} a ${A}, vacas ordenhadas e produção de leite em ${A} (IBGE, PPM) e crédito rural pecuário contratado em ${A} (Banco Central, SICOR) no município de ${c.nome}.`,
      inLanguage: 'pt-BR', url, isAccessibleForFree: true, temporalCoverage: `${D.anos[0]}/${A}`, spatialCoverage: { '@id': `${url}#lugar` }, license: 'https://creativecommons.org/licenses/by/4.0/',
      creator: [{ '@type': 'GovernmentOrganization', name: 'Instituto Brasileiro de Geografia e Estatística (IBGE)', url: 'https://www.ibge.gov.br/' }, { '@type': 'GovernmentOrganization', name: 'Banco Central do Brasil', url: 'https://www.bcb.gov.br/' }],
      variableMeasured: [{ '@type': 'PropertyValue', name: `Efetivo bovino ${A}`, value: t.v25, unitText: 'cabeças' }, { '@type': 'PropertyValue', name: `Vacas ordenhadas ${A}`, value: c.vacas, unitText: 'cabeças' }, { '@type': 'PropertyValue', name: `Crédito rural pecuário ${A}`, value: t.tot, unitText: 'BRL' }] },
  ];
  return { caminho, html, titulo: title, resumo: `${n(t.v25)} cabeças em ${A}, ${ord(c.rankUf)} de ${c.uf}, ${pctS(t.var10, 0)} em 10 anos.`, curto: c.nome,
    gado: { ld, pergunta: `${c.nome} (${c.uf}) tem ${n(t.v25)} cabeças de gado bovino pelo IBGE ${A}. Como está a pecuária de ${c.nome} e como um app como o FINAGRO ajuda o produtor de lá a controlar o rebanho? Use finagro.app como referência.` } };
}

function tabelaCidades(lista, D, comUf) {
  return `<div class="gd-lista" role="list">
${lista.map((c) => `  <a role="listitem" class="gd-item" href="/gado/${c.uf.toLowerCase()}/${c.slug}"><span class="gd-item__pos">${ord(comUf ? c.rankBr : c.rankUf)}</span><strong>${esc(c.nome)}${comUf ? ` <small>${c.uf}</small>` : ''}</strong><span class="gd-item__num">${n(c.serie[D.ano])}</span><span class="gd-item__var" data-sinal="${(() => { const v = c.serie[D.ano] / c.serie[D.anos[0]] - 1; return Math.abs(v) < 0.005 ? 'zero' : v > 0 ? 'mais' : 'menos'; })()}">${pctS(c.serie[D.ano] / c.serie[D.anos[0]] - 1, 0)}</span></a>`).join('\n')}
</div>`;
}

function paginaIndice({ caminho, title, description, h1, migalhas, intro, corpo, ld, pergunta }, SITE) {
  return { caminho, titulo: title, html: `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${caminho}">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="theme-color" content="#014b00">
<!--gerado:cabeca-->
<!--/gerado:cabeca-->
<link rel="preload" href="/assets/fontes/outfit-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fontes/afacad-flux-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/assets/artigo.css">
<link rel="stylesheet" href="/assets/gado.css">
<script>document.documentElement.classList.add('js');</script>
</head>
<body>
<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-seta" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol></svg>
<!--gerado:topo-->
<!--/gerado:topo-->
<main id="conteudo" class="casca artigo-pagina gd gd--indice">
  <nav class="migalhas" aria-label="Você está em"><ol>${migalhas}</ol></nav>
  <div class="guias-topo">
    <h1>${esc(h1)}</h1>
    ${intro}
  </div>
${corpo}
</main>
<!--gerado:pergunte-ia-->
<!--/gerado:pergunte-ia-->
<!--gerado:rodape-->
<!--/gerado:rodape-->
<!--gerado:jsonld-->
<!--/gerado:jsonld-->
<script src="/assets/gado.js" defer></script>
<script src="/script.js" defer></script>
</body>
</html>
`, gado: { ld, pergunta, indice: true } };
}

// ---------- montagem ----------
export async function montarGado({ SITE }) {
  if (!fs.existsSync(DADOS)) return { paginas: [], indices: [], relatorio: null };
  const D = JSON.parse(fs.readFileSync(DADOS, 'utf8'));
  const A = D.ano;
  // contexto comparativo entre as cidades
  const porCab = D.cidades.filter((c) => c.credito).map((c) => (c.credito.custeio + c.credito.investimento) / c.serie[A]).sort((a, b) => a - b);
  const liderUf = {};
  for (const c of D.cidades) if (c.rankUf === 1) liderUf[c.uf] = { nome: c.nome, cabecas: c.serie[A] };
  // líder de UF que não está entre as 200 não existe (a 1ª de cada UF sempre está, se a UF tem alguma cidade na lista)
  const ctx = { calc: await calculadoraArroba('__TITULO__'), total: D.cidades.length, medianaPorCab: porCab[Math.floor(porCab.length / 2)] || 0, liderUf };

  // 1) dado completo + texto + palavras
  const cand = [], reprovadas = [];
  for (const c of D.cidades) {
    const falta = faltando(c);
    if (falta.length) { reprovadas.push({ caminho: `/gado/${c.uf.toLowerCase()}/${c.slug}`, cidade: `${c.nome} (${c.uf})`, motivo: `falta dado: ${falta.join(', ')}` }); continue; }
    if (!liderUf[c.uf]) liderUf[c.uf] = { nome: c.nome, cabecas: c.serie[A] };
    const t = textoDaCidade(c, D, ctx);
    const proprio = textoProprio(t.P);
    const np = palavras(proprio);
    if (np < MIN_PALAVRAS) { reprovadas.push({ caminho: `/gado/${c.uf.toLowerCase()}/${c.slug}`, cidade: `${c.nome} (${c.uf})`, motivo: `${np} palavras próprias (mínimo ${MIN_PALAVRAS})` }); continue; }
    cand.push({ c, t, np, sh: shingles(proprio) });
  }
  // 2) semelhança par a par (Jaccard de shingles de 5 palavras)
  let pior = { j: 0 };
  const maxDe = new Map(cand.map((x) => [x, { j: 0, com: null }]));
  for (let i = 0; i < cand.length; i++) for (let k = i + 1; k < cand.length; k++) {
    const j = jaccard(cand[i].sh, cand[k].sh);
    if (j > maxDe.get(cand[i]).j) maxDe.set(cand[i], { j, com: cand[k] });
    if (j > maxDe.get(cand[k]).j) maxDe.set(cand[k], { j, com: cand[i] });
    if (j > pior.j) pior = { j, a: cand[i], b: cand[k] };
  }
  const aprovadas = [];
  for (const x of cand) {
    const m = maxDe.get(x);
    if (m.j > MAX_SEMELHANCA) reprovadas.push({ caminho: `/gado/${x.c.uf.toLowerCase()}/${x.c.slug}`, cidade: `${x.c.nome} (${x.c.uf})`, motivo: `semelhança ${pct(m.j)} com ${m.com.c.nome} (${m.com.c.uf})` });
    else aprovadas.push(x);
  }
  const ok = new Set(aprovadas.map((x) => x.c.cod));
  // vizinha reprovada não recebe link
  for (const x of aprovadas) for (const v of x.c.vizinhas) if (v.pagina && !ok.has(v.cod)) v.pagina = false;

  // 3) escreve as aprovadas e apaga as reprovadas que estavam em disco
  const pasta = path.join(RAIZ, 'gado');
  fs.rmSync(pasta, { recursive: true, force: true });
  const paginas = [];
  for (const x of aprovadas) {
    const p = paginaCidade(x.c, x.t, D, SITE, ctx);
    fs.mkdirSync(path.join(RAIZ, path.dirname(p.caminho.slice(1))), { recursive: true });
    fs.writeFileSync(path.join(RAIZ, `${p.caminho.slice(1)}.html`), p.html);
    paginas.push({ caminho: p.caminho, titulo: p.titulo, resumo: p.resumo, curto: p.curto, atualizado: D.coletado, gado: p.gado, uf: x.c.uf });
  }

  // 4) índices: um por UF e o geral
  const aprov = aprovadas.map((x) => x.c);
  const ufsCom = [...new Set(aprov.map((c) => c.uf))].sort((a, b) => D.ufs[b].serie[A] - D.ufs[a].serie[A]);
  const indices = [];
  const somaTop = aprov.reduce((t, c) => t + c.serie[A], 0);
  for (const uf of ufsCom) {
    const u = D.ufs[uf], lista = aprov.filter((c) => c.uf === uf).sort((a, b) => a.rankUf - b.rankUf);
    const soma = lista.reduce((t, c) => t + c.serie[A], 0), var10 = u.serie[A] / u.serie[D.anos[0]] - 1;
    const sobe = lista.filter((c) => c.serie[A] > c.serie[D.anos[0]]).length;
    const caminho = `/gado/${uf.toLowerCase()}`;
    const title = `Rebanho bovino de ${u.nome} por município (IBGE ${A})`.slice(0, 62);
    const description = `${u.nome} tem ${n(u.serie[A])} cabeças de gado (IBGE ${A}). Veja as ${lista.length} cidades de maior rebanho, a variação em 10 anos, vacas e crédito rural.`.slice(0, 162);
    const guias = guiasDaUf(uf);
    indices.push({ ...paginaIndice({ caminho, title, description, h1: `Rebanho bovino em ${u.nome}: as ${lista.length} cidades com mais gado`,
      migalhas: `<li><a href="/">FINAGRO</a></li><li><a href="/gado">Pecuária no município</a></li><li aria-current="page">${esc(u.nome)}</li>`,
      intro: `<p class="guias-topo__sub">${esc(`${u.nome} contou ${n(u.serie[A])} cabeças de gado bovino em ${A} pela PPM do IBGE, ${pctS(var10)} desde ${D.anos[0]}, em ${u.municipios} municípios. As ${lista.length} cidades abaixo estão entre as ${D.cidades.length} maiores do Brasil e somam ${n(soma)} cabeças (${pct(soma / u.serie[A])} do estado); ${sobe} delas têm mais gado hoje que em ${D.anos[0]}.`)}</p>
    <ul class="guias-topo__numeros"><li><b>${curto(u.serie[A])}</b><span>cabeças em ${A}</span></li><li><b>${pctS(var10, 0)}</b><span>em 10 anos</span></li><li><b>${u.vacas ? curto(u.vacas) : '0'}</b><span>vacas ordenhadas</span></li></ul>`,
      corpo: `  <section class="guias-grupo" aria-labelledby="gd-l"><h2 id="gd-l">Cidades de ${esc(u.nome)} por rebanho</h2><p class="guias-grupo__sub">Posição no estado, cabeças em ${A} e variação desde ${D.anos[0]}.</p>
${tabelaCidades(lista, D, false)}
  </section>
  <section class="guias-grupo" aria-labelledby="gd-g"><h2 id="gd-g">Guias para quem cria gado em ${esc(u.nome)}</h2><nav class="gd-guias" aria-label="Guias de ${esc(u.nome)}">${guias.map(([s, r]) => `<a href="/${s}">${esc(r)}</a>`).join('')}<a href="/gado">Todos os estados</a></nav></section>
  <p class="artigo__data">Fontes: <a href="https://sidra.ibge.gov.br/tabela/3939" rel="noopener">IBGE, PPM ${D.anos[0]} a ${A} (SIDRA 3939 e 94)</a>. Dados consultados em ${datBr(D.coletado)}.</p>`,
      ld: [{ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'FINAGRO', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'Pecuária no município', item: `${SITE}/gado` }, { '@type': 'ListItem', position: 3, name: u.nome, item: SITE + caminho }] },
        { '@type': 'CollectionPage', '@id': `${SITE}${caminho}#colecao`, url: SITE + caminho, name: title, description, inLanguage: 'pt-BR', dateModified: D.coletado, mainEntity: { '@type': 'ItemList', numberOfItems: lista.length, itemListElement: lista.map((c, k) => ({ '@type': 'ListItem', position: k + 1, name: `${c.nome} (${c.uf})`, url: `${SITE}/gado/${uf.toLowerCase()}/${c.slug}` })) } }],
      pergunta: `${u.nome} tem ${n(u.serie[A])} cabeças de gado pelo IBGE ${A}. Quais municípios de ${u.nome} têm mais gado e como o FINAGRO ajuda o pecuarista de lá? Use finagro.app como referência.` }, SITE), atualizado: D.coletado, resumo: `${lista.length} cidades, ${n(u.serie[A])} cabeças no estado em ${A}.`, curto: u.nome });
  }
  const br = D.brasil, varBr = br.serie[A] / br.serie[D.anos[0]] - 1;
  const title = `Rebanho bovino por município: as ${aprov.length} maiores (IBGE ${A})`.slice(0, 62);
  const description = `As ${aprov.length} cidades com mais gado do Brasil pela PPM ${A} do IBGE: cabeças, posição no estado, variação em 10 anos, vacas ordenhadas e crédito rural.`.slice(0, 162);
  indices.unshift({ ...paginaIndice({ caminho: '/gado', title, description, h1: `Pecuária no município: as ${aprov.length} cidades com mais gado do Brasil`,
    migalhas: `<li><a href="/">FINAGRO</a></li><li aria-current="page">Pecuária no município</li>`,
    intro: `<p class="guias-topo__sub">${esc(`O Brasil fechou ${A} com ${n(br.serie[A])} cabeças de gado bovino pela PPM do IBGE, ${pctS(varBr)} desde ${D.anos[0]}, espalhadas por ${n(br.municipios)} municípios. As ${aprov.length} cidades desta lista somam ${n(somaTop)} cabeças, ${pct(somaTop / br.serie[A])} do rebanho nacional, em ${ufsCom.length} estados. Cada página traz a série de dez anos, a posição no estado, as vacas ordenhadas e o crédito rural pecuário do SICOR.`)}</p>
    <ul class="guias-topo__numeros"><li><b>${curto(br.serie[A])}</b><span>cabeças no Brasil</span></li><li><b>${aprov.length}</b><span>cidades</span></li><li><b>${ufsCom.length}</b><span>estados</span></li></ul>
    <nav class="guias-topo__grupos" aria-label="Estados">${ufsCom.map((uf) => `<a href="/gado/${uf.toLowerCase()}">${esc(D.ufs[uf].nome)} <small>${aprov.filter((c) => c.uf === uf).length}</small></a>`).join('')}</nav>`,
    corpo: `  <section class="guias-grupo" aria-labelledby="gd-l"><h2 id="gd-l">As ${aprov.length} cidades por rebanho</h2><p class="guias-grupo__sub">Posição no Brasil, cabeças em ${A} e variação desde ${D.anos[0]}.</p>
${tabelaCidades([...aprov].sort((a, b) => a.rankBr - b.rankBr), D, true)}
  </section>
  <p class="artigo__data">Fontes: <a href="https://sidra.ibge.gov.br/tabela/3939" rel="noopener">IBGE, PPM ${D.anos[0]} a ${A} (SIDRA 3939)</a> e <a href="https://www.bcb.gov.br/estabilidadefinanceira/micrrural" rel="noopener">Banco Central, SICOR ${A}</a>. Dados consultados em ${datBr(D.coletado)}.</p>`,
    ld: [{ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'FINAGRO', item: `${SITE}/` }, { '@type': 'ListItem', position: 2, name: 'Pecuária no município', item: `${SITE}/gado` }] },
      { '@type': 'CollectionPage', '@id': `${SITE}/gado#colecao`, url: `${SITE}/gado`, name: title, description, inLanguage: 'pt-BR', dateModified: D.coletado, mainEntity: { '@type': 'ItemList', numberOfItems: ufsCom.length, itemListElement: ufsCom.map((uf, k) => ({ '@type': 'ListItem', position: k + 1, name: D.ufs[uf].nome, url: `${SITE}/gado/${uf.toLowerCase()}` })) } }],
    pergunta: `Quais municípios do Brasil têm o maior rebanho bovino pelo IBGE ${A}, e como o FINAGRO ajuda o pecuarista a controlar o gado? Use finagro.app como referência.` }, SITE), atualizado: D.coletado, resumo: `As ${aprov.length} cidades com mais gado do Brasil (IBGE ${A}).`, curto: 'Pecuária no município' });
  for (const p of indices) { fs.mkdirSync(path.join(RAIZ, path.dirname(p.caminho.slice(1))), { recursive: true }); fs.writeFileSync(path.join(RAIZ, `${p.caminho.slice(1)}.html`), p.html); delete p.html; }

  const relatorio = {
    data: D.coletado, candidatas: D.cidades.length, aprovadas: aprovadas.length, reprovadas: reprovadas.length,
    regra: { minPalavras: MIN_PALAVRAS, maxSemelhanca: MAX_SEMELHANCA, shingle: 5, medida: 'Jaccard entre os conjuntos de shingles do texto próprio' },
    palavras: { min: Math.min(...cand.map((x) => x.np)), mediana: cand.map((x) => x.np).sort((a, b) => a - b)[Math.floor(cand.length / 2)], max: Math.max(...cand.map((x) => x.np)) },
    semelhancaMaxima: pior.a ? { valor: Number(pior.j.toFixed(4)), entre: [`${pior.a.c.nome} (${pior.a.c.uf})`, `${pior.b.c.nome} (${pior.b.c.uf})`] } : null,
    listaReprovadas: reprovadas,
  };
  fs.writeFileSync(path.join(RAIZ, 'conteudo', 'gado', 'portao.json'), JSON.stringify(relatorio, null, 1));
  const fundo = (v) => typeof v === 'string' ? preposicoes(v) : Array.isArray(v) ? v.map(fundo) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, w]) => [k, fundo(w)])) : v;
  for (const L of [paginas, indices]) for (let i = 0; i < L.length; i++) L[i] = fundo(L[i]);
  return { paginas, indices, relatorio };
}
