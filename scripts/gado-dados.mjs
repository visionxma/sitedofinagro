// Coleta os dados da família "Pecuária no município" (/gado/<uf>/<cidade>) e grava conteudo/gado/dados.json.
// Tudo de fonte pública, com o ano à vista na página:
//   - IBGE, Pesquisa da Pecuária Municipal (PPM), API SIDRA: tabela 3939 (efetivo bovino, 2015 a 2025),
//     tabela 94 (vacas ordenhadas) e tabela 74 (leite, mil litros);
//   - Banco Central, SICOR (Matriz de Dados do Crédito Rural), API Olinda: custeio e investimento da atividade
//     pecuária (Atividade = 2) contratados no município, pelo código IBGE;
//   - coordenadas da sede do município (base kelvins/municipios-brasileiros, código IBGE), só para achar as vizinhas.
// Rodar quando sair PPM nova:  node scripts/gado-dados.mjs   (depois: node scripts/gerar.mjs)
import fs from 'node:fs';
import path from 'node:path';

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SAIDA = path.join(RAIZ, 'conteudo', 'gado', 'dados.json');
const CACHE = process.env.GADO_CACHE || '/tmp/gado-dados';
const TOPO = 200;
const ANO = 2025;
const ANOS = Array.from({ length: 11 }, (_, k) => ANO - 10 + k);
fs.mkdirSync(CACHE, { recursive: true });

async function baixar(url, nome, tentativas = 4) {
  const arq = path.join(CACHE, nome);
  if (fs.existsSync(arq) && fs.statSync(arq).size > 100) return fs.readFileSync(arq, 'utf8');
  for (let k = 1; k <= tentativas; k++) {
    try {
      const r = await fetch(url, { signal: AbortSignal.timeout(240000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const t = await r.text();
      fs.writeFileSync(arq, t);
      return t;
    } catch (e) {
      if (k === tentativas) throw new Error(`${nome}: ${e.message}`);
      await new Promise((ok) => setTimeout(ok, 1500 * k));
    }
  }
}
const sidra = async (caminho, nome) => JSON.parse(await baixar(`https://apisidra.ibge.gov.br/values${caminho}`, nome)).slice(1);
const num = (v) => (/^-?\d+(\.\d+)?$/.test(String(v)) ? Number(v) : null);

const UFS = { 11: 'RO', 12: 'AC', 13: 'AM', 14: 'RR', 15: 'PA', 16: 'AP', 17: 'TO', 21: 'MA', 22: 'PI', 23: 'CE', 24: 'RN', 25: 'PB', 26: 'PE', 27: 'AL', 28: 'SE', 29: 'BA', 31: 'MG', 32: 'ES', 33: 'RJ', 35: 'SP', 41: 'PR', 42: 'SC', 43: 'RS', 50: 'MS', 51: 'MT', 52: 'GO', 53: 'DF' };
const NOME_UF = { RO: 'Rondônia', AC: 'Acre', AM: 'Amazonas', RR: 'Roraima', PA: 'Pará', AP: 'Amapá', TO: 'Tocantins', MA: 'Maranhão', PI: 'Piauí', CE: 'Ceará', RN: 'Rio Grande do Norte', PB: 'Paraíba', PE: 'Pernambuco', AL: 'Alagoas', SE: 'Sergipe', BA: 'Bahia', MG: 'Minas Gerais', ES: 'Espírito Santo', RJ: 'Rio de Janeiro', SP: 'São Paulo', PR: 'Paraná', SC: 'Santa Catarina', RS: 'Rio Grande do Sul', MS: 'Mato Grosso do Sul', MT: 'Mato Grosso', GO: 'Goiás', DF: 'Distrito Federal' };
const slug = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

console.log('IBGE: rebanho bovino, vacas ordenhadas e leite…');
const per = `${ANOS[0]}-${ANO}`;
const [bovMun, bovUf, bovBr, vacMun, vacUf, vacBr, leiMun, leiUf] = await Promise.all([
  sidra(`/t/3939/n6/all/v/105/p/${per}/c79/2670/f/a`, `bov-mun-${per}.json`),
  sidra(`/t/3939/n3/all/v/105/p/${per}/c79/2670/f/a`, `bov-uf-${per}.json`),
  sidra(`/t/3939/n1/all/v/105/p/${per}/c79/2670/f/a`, `bov-br-${per}.json`),
  sidra(`/t/94/n6/all/v/107/p/${ANO}/f/a`, `vac-mun-${ANO}.json`),
  sidra(`/t/94/n3/all/v/107/p/${ANO}/f/a`, `vac-uf-${ANO}.json`),
  sidra(`/t/94/n1/all/v/107/p/${ANO}/f/a`, `vac-br-${ANO}.json`),
  sidra(`/t/74/n6/all/v/106/p/${ANO}/c80/2682/f/a`, `lei-mun-${ANO}.json`),
  sidra(`/t/74/n3/all/v/106/p/${ANO}/c80/2682/f/a`, `lei-uf-${ANO}.json`),
]);

// município -> { nome, uf, serie{ano:cabeças} }
const mun = new Map();
for (const r of bovMun) {
  const cod = r.D1C, m = r.D1N.match(/^(.*) - ([A-Z]{2})$/);
  if (!m) continue;
  if (!mun.has(cod)) mun.set(cod, { cod, nome: m[1], uf: m[2], serie: {} });
  mun.get(cod).serie[r.D3C] = num(r.V);
}
const vacas = new Map(vacMun.map((r) => [r.D1C, num(r.V)]));
const leite = new Map(leiMun.map((r) => [r.D1C, num(r.V)]));
const serieUf = {}; for (const r of bovUf) { const uf = UFS[r.D1C]; (serieUf[uf] ||= {})[r.D3C] = num(r.V); }
const serieBr = {}; for (const r of bovBr) serieBr[r.D3C] = num(r.V);
const vacUfM = Object.fromEntries(vacUf.map((r) => [UFS[r.D1C], num(r.V)]));
const leiUfM = Object.fromEntries(leiUf.map((r) => [UFS[r.D1C], num(r.V)]));

// Rankings de 2025: no Brasil e dentro de cada UF (por rebanho e por vacas ordenhadas).
const todos = [...mun.values()].filter((m) => m.serie[ANO] > 0).sort((a, b) => b.serie[ANO] - a.serie[ANO]);
todos.forEach((m, k) => { m.rankBr = k + 1; });
const porUf = {};
for (const m of todos) (porUf[m.uf] ||= []).push(m);
for (const lista of Object.values(porUf)) lista.forEach((m, k) => { m.rankUf = k + 1; });
// Posição em 2015, na UF e no Brasil, para dizer quanto a cidade subiu ou desceu na década.
const ini = String(ANOS[0]);
[...mun.values()].filter((m) => m.serie[ini] > 0).sort((a, b) => b.serie[ini] - a.serie[ini]).forEach((m, k) => { m.rankBrIni = k + 1; });
const porUfIni = {};
for (const m of [...mun.values()].filter((x) => x.serie[ini] > 0).sort((a, b) => b.serie[ini] - a.serie[ini])) (porUfIni[m.uf] ||= []).push(m);
for (const l of Object.values(porUfIni)) l.forEach((m, k) => { m.rankUfIni = k + 1; });
const nMunUf = Object.fromEntries(Object.entries(porUf).map(([uf, l]) => [uf, l.length]));
for (const [uf, l] of Object.entries(porUf)) {
  [...l].sort((a, b) => (vacas.get(b.cod) || 0) - (vacas.get(a.cod) || 0)).forEach((m, k) => { m.rankVacasUf = k + 1; });
  void uf;
}

// Coordenadas da sede, para as vizinhas.
const coords = new Map();
for (const linha of (await baixar('https://raw.githubusercontent.com/kelvins/municipios-brasileiros/main/csv/municipios.csv', 'municipios.csv')).split('\n').slice(1)) {
  const c = linha.split(',');
  if (c.length > 4) coords.set(c[0], [Number(c[2]), Number(c[3])]);
}
const km = (a, b) => {
  const R = 6371, r = Math.PI / 180, dLat = (b[0] - a[0]) * r, dLon = (b[1] - a[1]) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * r) * Math.cos(b[0] * r) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
};

const top = todos.slice(0, TOPO);
const naLista = new Set(top.map((m) => m.cod));

// SICOR: custeio e investimento pecuário contratados em 2025, por código IBGE (uma consulta por município e linha).
console.log('SICOR (Banco Central): crédito pecuário de', top.length, 'municípios…');
const OLINDA = 'https://olinda.bcb.gov.br/olinda/servico/SICOR/versao/v2/odata';
// O custeio se filtra pelo código IBGE; o investimento só tem o código municipal do próprio Banco Central
// (cdMunicipio), que é o codCadMu que vem nas linhas do custeio: ele faz a ponte entre as duas tabelas.
async function sicor(recurso, campo, cod, extra = ` and AnoEmissao eq '${ANO}' and Atividade eq '2'`, topo = 10000) {
  const filtro = encodeURIComponent(`${campo} eq '${cod}'${extra}`);
  const t = await baixar(`${OLINDA}/${recurso}?$format=json&$top=${topo}&$filter=${filtro}`, `sicor-${recurso}-${cod}-${ANO}${extra ? '' : '-qualquer'}.json`, 5);
  return JSON.parse(t).value;
}
const credito = new Map();
let feitos = 0;
async function fila(itens, n, fn) { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < itens.length) { const x = itens[i++]; await fn(x); } })); }
await fila(top, 8, async (m) => {
  try {
    const cus = await sicor('CusteioMunicipioProduto', 'codIbge', m.cod);
    let cadMu = cus[0] && cus[0].codCadMu;
    if (!cadMu) { const q = await sicor('CusteioMunicipioProduto', 'codIbge', m.cod, '', 1); cadMu = q[0] && q[0].codCadMu; }
    if (!cadMu) throw new Error('sem código municipal do SICOR');
    const inv = await sicor('InvestMunicipioProduto', 'cdMunicipio', cadMu);
    const soma = (l, campo) => l.reduce((s, x) => s + (Number(x[campo]) || 0), 0);
    const produtos = {};
    for (const x of [...cus, ...inv]) { const p = String(x.nomeProduto || '').replace(/"/g, '').trim(); produtos[p] = (produtos[p] || 0) + (Number(x.VlCusteio ?? x.VlInvest) || 0); }
    const principal = Object.entries(produtos).sort((a, b) => b[1] - a[1])[0] || null;
    const meses = new Set([...cus, ...inv].map((x) => x.MesEmissao)).size;
    credito.set(m.cod, { custeio: Math.round(soma(cus, 'VlCusteio')), investimento: Math.round(soma(inv, 'VlInvest')), principal: principal ? { produto: principal[0], valor: Math.round(principal[1]) } : null, meses });
  } catch (e) { console.log('  SICOR falhou', m.nome, m.uf, e.message); }
  if (++feitos % 40 === 0) console.log(`  ${feitos}/${top.length}`);
});

const cidades = top.map((m) => {
  const mesmaUf = porUf[m.uf].filter((x) => x.cod !== m.cod && coords.has(x.cod));
  const eu = coords.get(m.cod);
  const perto = eu ? mesmaUf.map((x) => ({ x, d: km(eu, coords.get(x.cod)) })).sort((a, b) => a.d - b.d) : [];
  // Vizinhas: as 3 mais próximas que também têm página; se a UF tem menos de 4 páginas, completa com as mais próximas.
  const comPagina = perto.filter((p) => naLista.has(p.x.cod)).slice(0, 3);
  const viz = comPagina.length >= 3 ? comPagina : [...comPagina, ...perto.filter((p) => !naLista.has(p.x.cod))].slice(0, 3);
  const lUf = porUf[m.uf];
  return {
    cod: m.cod, nome: m.nome, uf: m.uf, slug: slug(m.nome),
    serie: Object.fromEntries(ANOS.map((a) => [a, m.serie[a] ?? null])),
    rankBr: m.rankBr, rankUf: m.rankUf, rankBrIni: m.rankBrIni ?? null, rankUfIni: m.rankUfIni ?? null, nMunUf: nMunUf[m.uf], rankVacasUf: m.rankVacasUf,
    acima: m.rankUf > 1 ? { nome: lUf[m.rankUf - 2].nome, cabecas: lUf[m.rankUf - 2].serie[ANO] } : null,
    abaixo: lUf[m.rankUf] ? { nome: lUf[m.rankUf].nome, cabecas: lUf[m.rankUf].serie[ANO] } : null,
    vacas: vacas.get(m.cod) ?? null, leite: leite.get(m.cod) ?? null,
    credito: credito.get(m.cod) ?? null,
    vizinhas: viz.map((p) => ({ cod: p.x.cod, nome: p.x.nome, slug: slug(p.x.nome), km: Math.round(p.d), cabecas: p.x.serie[ANO], pagina: naLista.has(p.x.cod) })),
  };
});

const ufs = Object.fromEntries(Object.keys(porUf).map((uf) => [uf, { nome: NOME_UF[uf], serie: serieUf[uf], vacas: vacUfM[uf] ?? null, leite: leiUfM[uf] ?? null, municipios: nMunUf[uf] }]));
const dados = {
  coletado: new Date().toISOString().slice(0, 10), ano: ANO, anos: ANOS,
  fontes: {
    ppm: { nome: `IBGE, Pesquisa da Pecuária Municipal ${ANO}`, tabelas: 'SIDRA 3939, 94 e 74', url: 'https://sidra.ibge.gov.br/tabela/3939' },
    sicor: { nome: `Banco Central, SICOR (Matriz de Dados do Crédito Rural), contratos de ${ANO}`, url: 'https://www.bcb.gov.br/estabilidadefinanceira/micrrural' },
  },
  brasil: { serie: serieBr, vacas: vacBr[0] ? num(vacBr[0].V) : null, municipios: todos.length },
  ufs, cidades,
};
fs.mkdirSync(path.dirname(SAIDA), { recursive: true });
fs.writeFileSync(SAIDA, JSON.stringify(dados));
console.log(`gravado ${path.relative(RAIZ, SAIDA)}: ${cidades.length} cidades, crédito em ${credito.size}, ${Object.keys(ufs).length} UFs`);
