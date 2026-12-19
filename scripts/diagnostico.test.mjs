// Teste do diagnóstico de gestão da fazenda (conteudo/guias/diagnostico-de-gestao-da-fazenda.mjs, bloco `diag`).
//   node scripts/diagnostico.test.mjs        (sem rede; a parte do HTML roda depois de node scripts/gerar.mjs)
// Os valores esperados estão ESCRITOS À MÃO (contados no papel), nunca refeitos pela fórmula: nota, nível, prioridades
// pelo id da pergunta, "Não se aplica" fora da média, desempate pela ordem fixa (caixa primeiro), plano pelo porte e
// a página gerada com a mesma função de conta, os rádios, o leitor de tela e os botões do plano com rastreio.
import fs from 'node:fs';
import path from 'node:path';
import guia from '../conteudo/guias/diagnostico-de-gestao-da-fazenda.mjs';
import { PLANOS } from '../conteudo/site.mjs';

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
let ok = 0, falhas = 0;
const conferir = (cond, nome) => { if (cond) ok++; else { falhas++; console.log('FAIL', nome); } };

const { perguntas, calcular, niveis, perfil, planos, indicar, teste } = guia.diag;
const maximos = perguntas.map((q) => Math.max(...q.opcoes.map((o) => o[1])));
const ids = perguntas.map((q) => q.id);
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// Respostas por id; o que não vier fica no máximo (3). 'na' = Não se aplica.
const responde = (mapa, base = 3) => ids.map((id) => (id in mapa ? (mapa[id] === 'na' ? null : mapa[id]) : base));
const roda = (mapa, base) => calcular({ pontos: responde(mapa, base), maximos });
const prio = (r) => r.prioridades.map((i) => ids[i]);

// ---------- 1) forma ----------
conferir(perguntas.length === 10, '10 perguntas na nota');
conferir(igual(ids, ['pesagem', 'custo', 'sanidade', 'reproducao', 'lotes', 'caixa', 'imposto', 'estoque', 'pasto', 'equipe']), 'ids na ordem da página');
for (const q of perguntas) {
  conferir(q.opcoes.length === 4, `${q.id}: 4 respostas`);
  conferir(igual(q.opcoes.map((o) => o[1]), [0, 1, 2, 3]), `${q.id}: valem 0, 1, 2 e 3`);
}
conferir(perguntas.find((q) => q.id === 'reproducao').na === 'Não tenho cria', 'parição tem "Não tenho cria"');
conferir(perguntas.find((q) => q.id === 'equipe').na === 'Trabalho sozinho', 'equipe tem "Trabalho sozinho"');
// equipe: as respostas falam da equipe e não repetem o "Trabalho sozinho" (antes: "Só eu, quando lembro")
conferir(igual(perguntas.find((q) => q.id === 'equipe').opcoes.map((o) => o[0]), ['A equipe não anota', 'Anota quando lembra', 'A equipe me avisa e eu anoto depois', 'Cada um anota no dia o serviço que fez']), 'equipe: respostas de equipe, sem "Só eu"');
for (const id of ['caixa', 'imposto', 'custo', 'estoque']) conferir(!perguntas.find((q) => q.id === id).na, `${id} vale para qualquer fazenda (sem Não se aplica)`);

// ---------- 2) combinações contadas à mão ----------
// tudo zero: nota 0, nível 0, e o desempate pela ordem fixa põe caixa, vacinas e lotes na frente (antes: pesagem, custo, vacinas)
let r = roda({}, 0);
conferir(r.nota === 0 && r.nivel === 0, `tudo zero: nota ${r.nota} nível ${r.nivel}`);
conferir(igual(prio(r), ['caixa', 'sanidade', 'lotes']), `tudo zero: prioridades ${prio(r)}`);
conferir(niveis[r.nivel][1] === 'Controle no começo', 'tudo zero cai em Controle no começo');
// tudo no máximo
r = roda({});
conferir(r.nota === 10 && r.nivel === 3 && r.prioridades.length === 0, 'tudo no máximo: 10, nível 3, sem prioridade');
conferir(niveis[3][1] === 'Fazenda bem controlada', 'nível 3 se chama Fazenda bem controlada');
// engorda sem cria e trabalhando sozinho, o resto no máximo: 24 de 24 = 10, nenhuma prioridade de vaca
r = roda({ reproducao: 'na', equipe: 'na' });
conferir(r.nota === 10, `engorda sem cria: nota ${r.nota}, esperado 10`);
conferir(r.prioridades.length === 0, 'engorda sem cria: nenhuma prioridade');
conferir(r.valem === 8, `engorda sem cria: ${r.valem} perguntas valendo, esperado 8`);
// engorda sem cria, caixa fraco: (21 + 0) de 24 → 21/24 = 0,875 → 8,8; prioridade só o caixa
r = roda({ reproducao: 'na', equipe: 'na', caixa: 0 });
conferir(r.nota === 8.8 && igual(prio(r), ['caixa']), `sem cria e caixa 0: nota ${r.nota} ${prio(r)}`);
// pergunta fora da média nunca vira prioridade, mesmo com tudo zero
r = roda({ reproducao: 'na' }, 0);
conferir(!prio(r).includes('reproducao') && r.nota === 0, 'Não se aplica nunca vira prioridade');
// tudo em Não se aplica: sem nota (a página pede ao menos uma resposta)
r = calcular({ pontos: ids.map(() => null), maximos });
conferir(r.nota === null && r.nivel === null && r.prioridades.length === 0, 'tudo Não se aplica: sem nota');
// lavoura: só caixa 3, imposto 2, estoque 1, equipe 2, custo 0 valem → 8 de 15 = 0,533 → 5,3; empate imposto × equipe vai para o imposto
r = roda({ pesagem: 'na', sanidade: 'na', reproducao: 'na', lotes: 'na', pasto: 'na', custo: 0, caixa: 3, imposto: 2, estoque: 1, equipe: 2 });
conferir(r.nota === 5.3 && r.nivel === 1, `lavoura: nota ${r.nota} nível ${r.nivel}`);
conferir(igual(prio(r), ['custo', 'estoque', 'imposto']), `lavoura: prioridades ${prio(r)}`);
// desempate pela ordem fixa: equipe, pasto, estoque e pesagem empatados em 1 → pesagem vem antes (5ª na ordem), depois estoque e pasto
r = roda({ equipe: 1, pasto: 1, estoque: 1, pesagem: 1 });
conferir(igual(prio(r), ['pesagem', 'estoque', 'pasto']), `desempate: ${prio(r)}`);
// empate em que a ordem fixa e a ordem das perguntas discordam: custo é a 2ª pergunta, mas caixa vem antes na importância
r = roda({ equipe: 1, imposto: 1, custo: 1, caixa: 1 });
conferir(igual(prio(r), ['caixa', 'custo', 'imposto']), `desempate contra a ordem das perguntas: ${prio(r)}`);
// pior resposta vence a ordem: equipe em 0 passa na frente do caixa em 1
r = roda({ caixa: 1, equipe: 0 });
conferir(igual(prio(r), ['equipe', 'caixa']), `pior vence a ordem: ${prio(r)}`);
// fronteiras: 9 de 30 = 3,0 → nível 1; 26 de 30 = 8,7 → nível 3; 25 de 30 = 8,3 → nível 2
r = roda({ pesagem: 0 }, 1); conferir(r.nota === 3 && r.nivel === 1, `9 pontos: nota ${r.nota} nível ${r.nivel}`);
r = roda({ pasto: 1, equipe: 1 }); conferir(r.nota === 8.7 && r.nivel === 3, `26 pontos: nota ${r.nota} nível ${r.nivel}`);
r = roda({ pasto: 1, equipe: 0 }); conferir(r.nota === 8.3 && r.nivel === 2, `25 pontos: nota ${r.nota} nível ${r.nivel}`);

// ---------- 3) porte → plano (preço copiado da página de planos, conteudo/site.mjs) ----------
const faixa = Object.fromEntries(perfil.porte.opcoes.map(([valor, rotulo]) => [rotulo, valor]));
const nomeDo = (rotulo) => planos.find((p) => p.id === faixa[rotulo]).nome;
conferir(nomeDo('Até 50') === 'Grátis', 'até 50 cabeças → Grátis');
conferir(nomeDo('51 a 300') === 'Produtor', '51 a 300 → Produtor');
conferir(nomeDo('301 a 1.500') === 'Fazenda', '301 a 1.500 → Fazenda');
conferir(nomeDo('Acima de 1.500') === 'Grande', 'acima de 1.500 → Grande');
// o anual lidera: preço do ano primeiro, mensal entre parênteses; o Grátis não muda
conferir(planos.find((p) => p.nome === 'Produtor').preco === 'R$ 299 no ano (ou R$ 29,90 por mês)', 'preço do Produtor, ano na frente');
conferir(planos.find((p) => p.nome === 'Fazenda').preco === 'R$ 699 no ano (ou R$ 69,90 por mês)', 'preço do Fazenda, ano na frente');
conferir(planos.find((p) => p.nome === 'Grande').preco === 'R$ 1.999 no ano (ou R$ 199,90 por mês)', 'preço do Grande, ano na frente');
conferir(planos.find((p) => p.nome === 'Grátis').preco === 'Grátis para sempre, sem cartão' && !planos.find((p) => p.nome === 'Grátis').ano, 'Grátis sem preço de ano');
conferir(teste === 'Toda conta nova ganha 14 dias com tudo liberado, sem cartão.', 'frase dos 14 dias');

// ---------- 3b) produção × porte → plano (tabela escrita à mão) ----------
// Lavoura só existe a partir do Produtor (site.mjs: itens do Produtor "Estoque, lavoura e importar KMZ"): com Lavoura
// marcada o plano é no mínimo o Produtor, e o porte maior continua subindo. Leite e outra criação cabem no Grátis.
// "*" = a lavoura subiu o plano (motivo 'lavoura').
const PORTES = [null, 'campo', 'essencial', 'profissional', 'avancado'];
const TABELA = [
  [[],                                   ['campo', 'campo', 'essencial', 'profissional', 'avancado']],
  [['corte'],                            ['campo', 'campo', 'essencial', 'profissional', 'avancado']],
  [['leite'],                            ['campo', 'campo', 'essencial', 'profissional', 'avancado']],
  [['outra'],                            ['campo', 'campo', 'essencial', 'profissional', 'avancado']],
  [['leite', 'outra'],                   ['campo', 'campo', 'essencial', 'profissional', 'avancado']],
  [['lavoura'],                          ['essencial*', 'essencial*', 'essencial', 'profissional', 'avancado']],
  [['corte', 'lavoura'],                 ['essencial*', 'essencial*', 'essencial', 'profissional', 'avancado']],
  [['leite', 'lavoura'],                 ['essencial*', 'essencial*', 'essencial', 'profissional', 'avancado']],
  [['corte', 'leite', 'lavoura', 'outra'], ['essencial*', 'essencial*', 'essencial', 'profissional', 'avancado']],
];
conferir(typeof indicar === 'function', 'diag.indicar existe');
const ordem = planos.map((p) => p.id);
for (const [produz, esperado] of TABELA) PORTES.forEach((porte, k) => {
  const r = indicar({ produz, porte, ordem, minimo: perfil.produz.minimo || {} });
  const alvo = esperado[k].replace('*', ''), subiu = esperado[k].endsWith('*');
  conferir(r.id === alvo && r.motivo === (subiu ? 'lavoura' : null), `produção [${produz}] × porte ${porte}: ${r.id}/${r.motivo}, esperado ${esperado[k]}`);
});
conferir(planos.find((p) => p.id === 'essencial').nome === 'Produtor' && /Produtor/.test(perfil.produz.motivo.lavoura), 'a frase da lavoura nomeia o Produtor');
// a promessa de lavoura na página diz o plano
conferir(/Na lavoura, a partir do plano Produtor/.test(perguntas.find((q) => q.id === 'custo').finagro), 'custo por hectare diz o plano');
conferir(planos.filter((p) => p.anual).map((p) => p.nome).join() === 'Produtor,Fazenda,Grande', '"pague 10, use 12" só nos pagos');
conferir(PLANOS.every((p) => !p.mes || p.ano === p.mes * 10), 'anual da página de planos = 10 meses');
conferir(igual(planos.map((p) => p.lugar), ['resultado-plano-gratis', 'resultado-plano-produtor', 'resultado-plano-fazenda', 'resultado-plano-grande']), 'lugar do rastreio por faixa');
conferir(igual(perfil.produz.opcoes.map((o) => o[0]), ['corte', 'leite', 'lavoura', 'outra']), 'o que a fazenda produz: 4 opções');

// ---------- 4) página gerada ----------
const html = path.join(RAIZ, 'diagnostico-de-gestao-da-fazenda.html');
if (fs.existsSync(html)) {
  const h = fs.readFileSync(html, 'utf8');
  const form = h.slice(h.indexOf('data-diag'), h.indexOf('</form>', h.indexOf('data-diag')));
  conferir(h.includes(calcular.toString()), 'a página leva a mesma função de conta');
  const radios = perguntas.reduce((s, q) => s + q.opcoes.length + (q.na ? 1 : 0), 0);
  conferir((form.match(/type="radio" name="d-[^"]+-(?!porte)[a-z]+"/g) || []).length === radios, `um rádio por resposta e por Não se aplica (${radios})`);
  conferir((form.match(/value="na"/g) || []).length === perguntas.filter((q) => q.na).length, 'Não se aplica nas perguntas que têm');
  conferir((form.match(/type="checkbox"/g) || []).length === 4 && (form.match(/name="d-[^"]+-porte"/g) || []).length === 4, 'perfil: 4 produções e 4 faixas');
  for (const p of planos) conferir(new RegExp(`<a [^>]*href="https://app\\.finagro\\.app/[^"]*src=[^"]*"[^>]*data-lugar="${p.lugar}"|<a [^>]*data-lugar="${p.lugar}"[^>]*href="https://app\\.finagro\\.app/[^"]*src=`).test(h), `botão do plano ${p.nome} com rastreio (${p.lugar})`);
  // o rastreio corta o lugar em 26 caracteres: o lugar inteiro tem de chegar ao src, senão o painel mistura os planos
  for (const p of planos) conferir(p.lugar.length <= 26 && h.includes(`src=diagnostico-de-gestao-da-fazenda:${p.lugar}&`), `lugar inteiro no src: ${p.lugar}`);
  conferir(h.indexOf('data-diag-prio') < h.indexOf('O plano que cabe na sua fazenda'), 'o plano vem DEPOIS das prioridades');
  conferir(/data-diag-voz aria-live="polite"/.test(h) && /voz\.textContent = 'Nota '/.test(h), 'leitor de tela recebe nota, nível e prioridades');
  conferir(/voz\.textContent = ''; pronto\.hidden = true; return;/.test(h), 'leitor de tela zera ao voltar para "Faltam N"');
  conferir(h.includes(indicar.toString()), 'a página leva a mesma função do plano indicado');
  conferir(/<p class="diag__teste">Toda conta nova ganha 14 dias com tudo liberado, sem cartão\.<\/p>/.test(h) && !/data-diag-sem-porte>[^<]*14 dias/.test(h), '14 dias fora da dica que some');
  conferir(/<span class="diag__ano">R\$ 299 no ano <span class="diag__selo">pague 10, use 12<\/span><\/span> <span class="diag__mes">\(ou R\$ 29,90 por mês\)<\/span>/.test(h), 'selo ao lado do preço do ano');
  conferir(/@media print \{[^}]*display: none !important/.test(h) && !/@media print \{ body \* \{ visibility: hidden/.test(h), 'impressão com display: none');
  conferir(/<noscript><p class="diag__semjs">/.test(h), 'noscript ensina a conta à mão');
  conferir(/"@id":"https:\/\/finagro\.app\/diagnostico-de-gestao-da-fazenda#diagnostico"/.test(h) && /id="diagnostico"/.test(h), '@id aponta para a âncora #diagnostico, que existe');
  conferir(/artigo__tipo-nome--diagnostico">Diagnóstico</.test(h), 'selo Diagnóstico');
  conferir(!/fetch\(|XMLHttpRequest|sendBeacon/.test(h.slice(h.indexOf('data-diag'), h.indexOf('</form>', h.indexOf('data-diag')) + 9000)), 'o diagnóstico não envia nada');
  conferir(!/type="email"|e-mail obrigat/i.test(form), 'nenhum campo de e-mail');
} else console.log('(página não gerada: rode node scripts/gerar.mjs para a parte 4)');

console.log(`${falhas ? 'FALHOU' : 'OK'} diagnostico.test: ${ok} conferências, ${falhas} falha(s)`);
process.exit(falhas ? 1 : 0);
