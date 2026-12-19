// Teste do diagnóstico de gestão da fazenda (conteudo/guias/diagnostico-de-gestao-da-fazenda.mjs, bloco `diag`).
//   node scripts/diagnostico.test.mjs        (sem rede; a parte do HTML roda depois de node scripts/gerar.mjs)
// Prova a nota de combinações conhecidas, que as 3 prioridades são as piores respostas e que a página gerada
// leva a mesma função de conta e o botão de cadastro com o rastreio.
import fs from 'node:fs';
import path from 'node:path';
import guia from '../conteudo/guias/diagnostico-de-gestao-da-fazenda.mjs';

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let ok = 0, falhas = 0;
const conferir = (cond, nome) => { if (cond) ok++; else { falhas++; console.log('FAIL', nome); } };

const { perguntas, calcular, niveis } = guia.diag;
const maximos = perguntas.map((q) => Math.max(...q.opcoes.map((o) => o[1])));
const nota = (pontos) => calcular({ pontos, maximos });
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ---------- 1) forma: 10 perguntas, de 2 a 4 respostas, pior vale 0 ----------
conferir(perguntas.length === 10, '10 perguntas');
for (const q of perguntas) {
  conferir(q.opcoes.length >= 2 && q.opcoes.length <= 4, `${q.id}: de 2 a 4 respostas`);
  conferir(Math.min(...q.opcoes.map((o) => o[1])) === 0, `${q.id}: a pior resposta vale 0`);
}

// ---------- 2) combinações conhecidas ----------
const casos = [
  ['tudo ruim', Array(10).fill(0), 0, 0, [0, 1, 2]],
  ['tudo bom', [...maximos], 10, 3, []],
  ['misto: caixa, imposto e estoque fracos', [3, 3, 3, 3, 3, 0, 1, 2, 3, 3], 8, 2, [5, 6, 7]],
  ['misto espalhado', [1, 2, 0, 3, 1, 2, 3, 0, 2, 1], 5, 1, [2, 7, 0]],
  ['quase tudo médio', [2, 2, 2, 2, 2, 2, 2, 2, 2, 3], 7, 2, [0, 1, 2]],
  ['só a equipe abaixo do máximo', [3, 3, 3, 3, 3, 3, 3, 3, 3, 2], 9.7, 3, [9]],
  ['fronteira do nível 1 (9 pontos)', [1, 1, 1, 1, 1, 1, 1, 1, 1, 0], 3, 1, [9, 0, 1]],
  ['fronteira do nível 3 (26 pontos)', [3, 3, 3, 3, 3, 3, 3, 3, 1, 1], 8.7, 3, [8, 9]],
];
for (const [nome, pontos, n, nv, prio] of casos) {
  const r = nota(pontos);
  conferir(r.nota === n, `${nome}: nota ${r.nota}, esperado ${n}`);
  conferir(r.nivel === nv, `${nome}: nível ${r.nivel}, esperado ${nv}`);
  conferir(igual(r.prioridades, prio), `${nome}: prioridades ${r.prioridades}, esperado ${prio}`);
}
conferir(niveis[nota(Array(10).fill(0)).nivel][1] === 'Controle no começo', 'tudo ruim cai em Controle no começo');
conferir(niveis[nota([...maximos]).nivel][1] === 'Fazenda bem controlada', 'tudo bom cai em Fazenda bem controlada');

// ---------- 3) prioridades são as piores respostas, em 5.000 combinações sorteadas ----------
let semente = 1912;
const sorteio = (n) => { semente = (semente * 1103515245 + 12345) % 2147483648; return semente % n; };
for (let t = 0; t < 5000; t++) {
  const pontos = perguntas.map((q) => q.opcoes[sorteio(q.opcoes.length)][1]);
  const k = pontos.map((p, i) => p / maximos[i]);
  const { nota: n, prioridades } = nota(pontos);
  const abaixo = k.filter((x) => x < 1).length;
  const esperadoNota = Math.round(k.reduce((s, x) => s + x, 0) / 10 * 100) / 10;
  if (n !== esperadoNota) { conferir(false, `sorteio ${t}: nota ${n} contra ${esperadoNota}`); break; }
  if (prioridades.length !== Math.min(3, abaixo)) { conferir(false, `sorteio ${t}: ${prioridades.length} prioridades para ${abaixo} abaixo do máximo`); break; }
  const pior = Math.max(...prioridades.map((i) => k[i]), -1);
  const fora = k.map((x, i) => [x, i]).filter(([x, i]) => !prioridades.includes(i) && x < 1);
  if (fora.some(([x]) => x < pior)) { conferir(false, `sorteio ${t}: ficou de fora uma resposta pior que as prioridades`); break; }
  if (prioridades.some((i) => k[i] === 1)) { conferir(false, `sorteio ${t}: prioridade com resposta máxima`); break; }
  if (n < 0 || n > 10) { conferir(false, `sorteio ${t}: nota fora de 0 a 10`); break; }
}
ok++;

// ---------- 4) página gerada ----------
const html = path.join(RAIZ, 'diagnostico-de-gestao-da-fazenda.html');
if (fs.existsSync(html)) {
  const h = fs.readFileSync(html, 'utf8');
  conferir(h.includes(calcular.toString()), 'a página leva a mesma função de conta');
  conferir((h.match(/name="d-[^"]+"/g) || []).length === perguntas.reduce((s, q) => s + q.opcoes.length, 0), 'uma opção de rádio por resposta');
  conferir(/<a [^>]*href="https:\/\/app\.finagro\.app\/[^"]*src=[^"]*"[^>]*data-lugar="diagnostico-resultado"|<a [^>]*data-lugar="diagnostico-resultado"[^>]*href="https:\/\/app\.finagro\.app\/[^"]*src=/.test(h), 'botão Começar grátis com rastreio no resultado');
  conferir(!/fetch\(|XMLHttpRequest|sendBeacon/.test(h.slice(h.indexOf('data-diag'), h.indexOf('</form>', h.indexOf('data-diag')) + 2000)), 'o diagnóstico não envia nada');
} else console.log('(página não gerada: rode node scripts/gerar.mjs para a parte 4)');

console.log(`${falhas ? 'FALHOU' : 'OK'} diagnostico.test: ${ok} conferências, ${falhas} falha(s)`);
process.exit(falhas ? 1 : 0);
