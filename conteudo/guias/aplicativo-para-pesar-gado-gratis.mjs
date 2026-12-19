// Consultas-alvo (Search Console, 90 dias até 18/12/2026): "aplicativo para pesar gado gratuito",
// "aplicativo para pesar gado grátis", "app para pesar gado", "pesar gado sem balança".
// O que o app faz, conferido no código (origin/no-ar, 19/12/2026): pesagem anotada na ficha com ganho e GMD entre uma
// e outra (LinhaDoTempo.js, andamentoDoLote.js), aviso de 60 dias sem pesar, e a "Pesagem pela câmera" como função
// do plano Fazenda ou avulsa de R$ 14,90 por mês (scripts/planos/config-comercial-v3.json, addon pesagemCamera).
// A equação da fita é a de Reis et al. (Embrapa Gado de Leite, EPAMIG e UFMG), no repositório Alice da Embrapa.
const ALICE = 'https://www.alice.cnptia.embrapa.br/alice/handle/doc/1173360';
const JERSEY = 'https://www.embrapa.br/en/busca-de-publicacoes/-/publicacao/907991/eficiencia-no-uso-da-fita-de-perimetro-toracico-como-aferidor-do-peso-vivo-em-terneiras-da-raca-jersey-na-fase-de-aleitamento';

export const provas = [
  { afirmacao: 'a equação de peso pelo perímetro torácico usada na calculadora tem os coeficientes 12.174, 187,410, 0,97196960 e 0,00162382', trecho: 'A equação de predição do peso a partir do perímetro torácico foi a seguinte: peso = 12.174 - 187,410 pt + 0,97196960 pt "2" - 0,00162382 pt"3"', url: ALICE },
  { afirmacao: 'o estudo usou dados de 483 vacas mestiças, principalmente Holandês/Gir, de três rebanhos', trecho: 'em vacas mestiças, principalmente de Holandês/Gir. Foram utilizados dados de 483 vacas, de três rebanhos distintos', url: ALICE },
  { afirmacao: 'a correlação simples do peso com o perímetro torácico foi 0,807', trecho: 'As correlações simples do peso com pt, cc, cg e ag, foram respectivamente 0,807, 0,440, 0,187 e 0,504', url: ALICE },
  { afirmacao: 'medir também o comprimento do corpo e da garupa não compensou o custo', trecho: 'o aumento da acurácia obtida com a inclusão destas medidas em adição ao pt não parece justificar o custo das medições', url: ALICE },
  { afirmacao: 'no estudo com terneiras Jersey, a balança deu 39,83 kg de média e a fita 40,39 kg', trecho: 'A média e o desvio-padrão para as pesagens realizadas com balança (n=66; controle) e com a fita (n=66) foram de 39,83 ± 9,26 Kg e 40,39 ± 10,16 Kg, respectivamente', url: JERSEY },
  { afirmacao: 'a medida da fita é tomada com o animal em pé e a fita em volta do tórax', trecho: 'as medidas de PT foram tomadas com o animal em pé, membros devidamente posicionados, e a fita envolvendo a circunferência do tórax para leitura', url: JERSEY },
];

// Peso pela equação da Embrapa, só na faixa de tórax de vaca adulta em que a curva sobe com o perímetro.
// Fora de 165 a 220 cm a conta devolve NaN e a página mostra "–".
export default {
  slug: 'aplicativo-para-pesar-gado-gratis',
  grupo: 'corte',
  tipo: 'calculadora',
  curto: 'App para pesar gado grátis',
  resumo: 'Peso pela fita e GMD na hora, sem balança.',
  title: 'Aplicativo para pesar gado grátis: fita, peso e GMD',
  description: 'Calcule o peso da vaca pela fita no tórax e o ganho médio diário (GMD) na hora, com a equação da Embrapa e a margem que ela dá. Veja o que um app grátis faz.',
  h1: 'Aplicativo para pesar gado grátis: peso pela fita e GMD na hora',
  pergunta: 'Existe aplicativo para pesar gado grátis?',
  resposta: 'Existe aplicativo grátis para anotar o peso e calcular o ganho, mas o celular sozinho não pesa. Sem balança, o caminho grátis é a fita no tórax: meça o perímetro em centímetros e use a calculadora desta página, feita com a equação da Embrapa para vacas mestiças leiteiras. Ela também dá o GMD entre duas medidas.',
  tela: 'animais',
  atualizado: '2026-12-19',
  calc: {
    titulo: 'Peso pela fita e GMD',
    campos: [
      { id: 'toraxAntes', rotulo: 'Tórax na medida anterior (cm)', valor: 180, min: 165, max: 220, passo: 1 },
      { id: 'toraxHoje', rotulo: 'Tórax hoje (cm)', valor: 186, min: 165, max: 220, passo: 1 },
      { id: 'dias', rotulo: 'Dias entre as duas medidas', valor: 60, min: 1, passo: 1 },
    ],
    saidas: [
      { id: 'pesoHoje', rotulo: 'kg estimados hoje', casas: 0 },
      { id: 'gmd', rotulo: 'kg por dia de ganho (GMD)', casas: 3 },
      { id: 'ganho', rotulo: 'kg ganhos no período', casas: 1 },
      { id: 'pesoAntes', rotulo: 'kg estimados na anterior', casas: 0 },
    ],
    calcular: (v) => {
      const peso = (pt) => (pt >= 165 && pt <= 220 ? 12174 - 187.41 * pt + 0.9719696 * pt * pt - 0.00162382 * pt * pt * pt : NaN);
      const antes = peso(v.toraxAntes), hoje = peso(v.toraxHoje);
      return { pesoHoje: hoje, pesoAntes: antes, ganho: hoje - antes, gmd: v.dias > 0 ? (hoje - antes) / v.dias : NaN };
    },
    nota: 'Equação de Reis e outros, Embrapa Gado de Leite, EPAMIG e UFMG, feita com 483 vacas mestiças leiteiras (principalmente Holandês/Gir). Vale para vaca adulta: a calculadora só aceita de 165 a 220 cm de tórax. Para boi de corte e bezerro, use a escala da fita da categoria e confira na balança.',
    exemplos: [
      { entrada: { toraxAntes: 180, toraxHoje: 186, dias: 60 }, saida: { pesoAntes: 461.897, pesoHoje: 492.952, ganho: 31.056, gmd: 0.5176 } },
      { entrada: { toraxAntes: 170, toraxHoje: 178, dias: 90 }, saida: { pesoAntes: 426.394, pesoHoje: 452.963, ganho: 26.569, gmd: 0.2952 } },
      { entrada: { toraxAntes: 190, toraxHoje: 195, dias: 45 }, saida: { pesoAntes: 516.421, pesoHoje: 547.772, ganho: 31.351, gmd: 0.6967 } },
    ],
  },
  secoes: [
    { h2: 'Dá para pesar gado pelo celular de graça?', blocos: [
      { p: 'O celular não tem balança. O que um aplicativo grátis faz bem é **guardar o peso** que você mediu e **fazer a conta do ganho**: quantos quilos o animal ganhou e quanto ganhou por dia. O peso em si vem de três lugares: a balança do curral, a fita no tórax ou uma estimativa pela câmera.' },
      { tabela: { colunas: ['Jeito de pesar', 'Custa', 'O que entrega'], linhas: [['Balança', 'Balança e curral', 'Peso medido'], ['Fita no tórax', 'Só a fita', 'Peso estimado'], ['Câmera do celular', 'Função paga', 'Faixa de peso']], nota: 'Fita e câmera estimam. A balança é a régua para conferir as duas.' } },
      { p: 'A calculadora acima faz a parte grátis: você mede o tórax hoje e na pesagem anterior, informa os dias entre as duas, e ela devolve o peso estimado e o **GMD (ganho médio diário)**. Se você já tem os pesos da balança, a [calculadora de GMD](/calculadora-gmd) faz a conta direto com eles.' },
    ] },
    { h2: 'A conta da fita, com a fonte e a margem', blocos: [
      { p: 'A equação vem de um trabalho da Embrapa Gado de Leite com a EPAMIG e a UFMG, publicado no repositório Alice da Embrapa. Foram usados dados de **483 vacas** mestiças, principalmente Holandês/Gir, de três rebanhos. Com o perímetro torácico (pt) em centímetros:' },
      { destaque: 'peso (kg) = 12.174 − 187,410 × pt + 0,97196960 × pt² − 0,00162382 × pt³' },
      { p: 'Exemplo feito à mão para 180 cm: 180² = 32.400 e 180³ = 5.832.000. Então 12.174 − 33.733,8 + 31.491,8 − 9.470,1 = **461,9 kg**. Para 186 cm a conta dá 493,0 kg. Em 60 dias, o ganho foi de 31,1 kg, e o GMD, de 31,1 ÷ 60 = **0,518 kg por dia**.' },
      { p: '**Margem que a fonte dá:** a correlação simples entre o peso e o perímetro foi de **0,807**. Quanto mais perto de 1, mais o peso acompanha a fita. Em 0,807, a fita explica boa parte do peso, mas duas vacas com o mesmo tórax podem pesar diferente. O mesmo trabalho concluiu que medir também o comprimento do corpo e da garupa não compensa o custo: a fita sozinha é a medida que vale a pena.' },
      { p: 'Num estudo da Embrapa Pecuária Sul com terneiras Jersey, a média da balança foi 39,83 kg e a da fita, 40,39 kg. Média perto não quer dizer cada animal perto: o próprio trabalho pede ajuste para bezerro até três meses.' },
    ] },
    { h2: 'Tabela pronta: peso da vaca pelo tórax', blocos: [
      { tabela: { colunas: ['Tórax (cm)', 'Peso estimado'], linhas: [['165', '419 kg'], ['170', '426 kg'], ['175', '441 kg'], ['180', '462 kg'], ['185', '487 kg'], ['190', '516 kg'], ['195', '548 kg'], ['200', '580 kg'], ['205', '613 kg'], ['210', '644 kg'], ['215', '672 kg'], ['220', '697 kg']], nota: 'Calculado pela equação da Embrapa para vacas mestiças leiteiras adultas, arredondado ao quilo.' } },
      { p: 'Abaixo de 165 cm a curva dessa equação deixa de subir com o tórax, sinal de que ela foi feita para vaca adulta. Para bezerro, novilha e boi de corte, use a escala impressa na fita própria da categoria. O guia [peso do boi pela fita](/peso-do-boi-pela-fita) mostra como passar a fita sem errar a leitura.' },
    ] },
    { h2: 'Como medir para o GMD sair certo', blocos: [
      { ol: ['Meça com o animal em pé, aprumado e com as quatro patas bem apoiadas.', 'Passe a fita logo atrás das patas da frente, reta, encostada no pelo, sem apertar.', 'Meça sempre no mesmo horário e no mesmo ponto do corpo.', 'Repita a volta e anote quando duas leituras baterem.', 'Compare fita com fita. Misturar fita numa pesagem e balança na outra soma o erro dos dois instrumentos no ganho.'] },
      { p: 'Intervalo curto engana. Perto de 186 cm, cada centímetro de tórax vale cerca de 5 kg na equação, então 2 cm de leitura errada mudam o peso em uns 10 kg. Em 15 dias, esses 10 kg mudam o GMD em 0,67 kg por dia; em 60 dias, em 0,17. Quanto mais dias entre as medidas, menos o erro de leitura pesa no ganho.' },
    ] },
    { h2: 'E pesar pela foto?', blocos: [
      { p: 'Pesar pela foto existe, mas é uma estimativa e costuma ser função paga. No FINAGRO, a **pesagem pela câmera** é uma função do plano Fazenda (R$ 69,90 por mês) ou avulsa, por **R$ 14,90 por mês**, em qualquer plano. Ela entrega uma faixa de peso, nunca um número de balança, e o peso estimado fica separado das pesagens de verdade no histórico do animal.' },
      { p: 'O que é grátis para sempre no FINAGRO é a pesagem anotada: você lança o peso da balança ou da fita, e o app guarda e faz a conta do ganho. Conta nova tem 14 dias com tudo liberado, câmera inclusive, para testar antes de decidir.' },
      { destaque: 'Foto e fita estimam. Balança pesa. O histórico mostra se o animal está ganhando.' },
    ] },
  ],
  noFinagro: { h2: 'A pesagem no FINAGRO, grátis', itens: [
    'Ficha de cada animal com brinco, raça, sexo, nascimento, peso e foto: 50 animais com ficha no plano Grátis.',
    'Cada pesagem anotada entra no histórico com o ganho e o GMD desde a anterior.',
    'O cartão do lote mostra o último GMD do lote e há quantos dias ele foi pesado.',
    'Aviso dos animais sem pesagem há mais de 60 dias.',
    'Pesagem pela câmera no plano Fazenda ou avulsa por R$ 14,90 por mês.',
  ] },
  cta: { forte: 'Anote o peso da fita e veja o GMD de cada animal.', texto: 'Plano Grátis para sempre, sem cartão, com 50 animais com ficha e lote sem limite.' },
  faqTitulo: 'Perguntas sobre aplicativo para pesar gado',
  faq: [
    ['Qual aplicativo pesa gado de graça?', 'Nenhum celular pesa sozinho. Aplicativos grátis guardam o peso medido na balança ou na fita e calculam o ganho. A estimativa pela foto costuma ser paga; no FINAGRO ela custa R$ 14,90 por mês avulsa ou vem no plano Fazenda.'],
    ['Como calcular o peso da vaca pela fita?', 'Meça o perímetro do tórax em centímetros, logo atrás das patas da frente, e aplique a equação da Embrapa para vacas mestiças leiteiras. Com 180 cm, ela dá cerca de 462 kg. A calculadora desta página faz a conta.'],
    ['A fita serve para boi de corte?', 'A equação desta página foi feita com vacas mestiças leiteiras adultas. Para boi de corte, use a escala impressa na fita feita para a categoria e confira alguns animais na balança para saber quanto a sua fita erra.'],
    ['Como calcular o GMD do gado?', 'Subtraia o peso anterior do peso atual e divida pelo número de dias entre as duas pesagens. Um animal que foi de 462 kg para 493 kg em 60 dias ganhou 31 kg, ou 0,52 kg por dia.'],
    ['De quanto em quanto tempo pesar o gado?', 'Intervalo curto deixa o erro de leitura pesar no GMD: 10 kg de erro em 15 dias mudam o ganho diário em 0,67 kg; em 60 dias, em 0,17 kg. No FINAGRO, o app avisa quando um animal passa de 60 dias sem pesagem.'],
  ],
  fontes: [
    { nome: 'Embrapa Gado de Leite, EPAMIG e UFMG (repositório Alice), estimativa do peso vivo de vacas mestiças leiteiras a partir de medidas corporais', url: ALICE },
    { nome: 'Embrapa Pecuária Sul, eficiência da fita de perímetro torácico em terneiras Jersey', url: JERSEY },
  ],
  relacionados: ['peso-do-boi-pela-fita', 'calculadora-gmd', 'aplicativo-para-controle-de-gado'],
};
