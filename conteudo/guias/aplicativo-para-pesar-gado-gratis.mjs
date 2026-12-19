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
  { afirmacao: 'o trabalho com terneiras Jersey foi feito na Embrapa Pecuária Sul', trecho: 'O presente trabalho realizado na Embrapa Pecuária Sul objetivou avaliar a correlação entre o peso da balança mecânica e o peso indicado na fita', url: JERSEY },
  { afirmacao: 'as terneiras foram pesadas do nascimento até o desaleite, aos 60 dias', trecho: 'As avaliações foram realizadas semanalmente, do nascimento até o desaleite, aos 60 dias de idade', url: JERSEY },
  { afirmacao: 'há evidência de que a predição pela fita precisa de ajuste do nascimento até os três meses, porque nessa fase a fita acompanha menos o peso', trecho: 'existem evidências da necessidade de ajustes nas predições de animais do nascimento até os três meses, devido a menor correlação entre os dados da fita e peso vivo encontradas nesta fase', url: JERSEY },
];

// Peso pela equação da Embrapa, só de 175 a 220 cm de tórax (corte escolhido pela página). Abaixo de 175 cm a curva achata:
// 2,3 a 3,4 kg por cm entre 170 e 174 cm, 0,9 em 165 cm, mínimo perto de 163 cm; um GMD medido ali sairia menor que o real. Fora da faixa a conta devolve
// NaN e a frase de `mensagem` diz a faixa aceita. Grupo leite: a equação é de vaca leiteira mestiça.
export default {
  slug: 'aplicativo-para-pesar-gado-gratis',
  grupo: 'leite',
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
    titulo: 'Peso da vaca leiteira pela fita e GMD',
    nome: 'Calculadora de peso da vaca leiteira pela fita e GMD',
    aviso: '**Para vaca leiteira mestiça adulta.** A equação é da Embrapa Gado de Leite, feita com vacas Holandês/Gir. Para boi de corte e bezerro, use a fita da categoria e confira na balança.',
    mensagem: true,
    campos: [
      { id: 'toraxAntes', rotulo: 'Tórax na medida anterior (cm)', valor: 180, min: 175, max: 220, virgula: true },
      { id: 'toraxHoje', rotulo: 'Tórax hoje (cm)', valor: 186, min: 175, max: 220, virgula: true },
      { id: 'dias', rotulo: 'Dias entre as duas medidas', valor: 60, min: 1, virgula: true },
    ],
    saidas: [
      { id: 'pesoHoje', rotulo: 'kg estimados hoje', casas: 0 },
      { id: 'gmd', rotulo: 'kg por dia de ganho (GMD)', casas: 3 },
      { id: 'ganho', rotulo: 'kg ganhos no período', casas: 1 },
      { id: 'pesoAntes', rotulo: 'kg estimados na anterior', casas: 0 },
    ],
    calcular: (v) => {
      const dentro = (pt) => pt >= 175 && pt <= 220;
      const peso = (pt) => (dentro(pt) ? 12174 - 187.41 * pt + 0.9719696 * pt * pt - 0.00162382 * pt * pt * pt : NaN);
      const antes = peso(v.toraxAntes), hoje = peso(v.toraxHoje);
      const mensagem = !dentro(v.toraxAntes) || !dentro(v.toraxHoje)
        ? 'A calculadora aceita tórax de 175 a 220 cm. Abaixo de 175 cm (bezerro, novilha pequena), a equação desta página não vale: use a balança ou a tabela da própria fita. Confira as duas medidas.'
        : !(v.dias > 0) ? 'Informe os dias entre as duas medidas: 1 ou mais.' : '';
      return { pesoHoje: hoje, pesoAntes: antes, ganho: hoje - antes, gmd: v.dias > 0 ? (hoje - antes) / v.dias : NaN, mensagem };
    },
    nota: 'Equação de Reis e outros, Embrapa Gado de Leite, EPAMIG e UFMG, feita com 483 vacas mestiças leiteiras (principalmente Holandês/Gir). A calculadora aceita de 175 a 220 cm de tórax, um corte escolhido por esta página: entre 170 e 174 cm a equação ainda sobe de 2,3 a 3,4 kg por centímetro, menos que os 5 kg de perto de 185 cm, e o GMD tenderia a sair menor que o real. Aceita vírgula ou ponto (180,5 ou 180.5).',
    exemplos: [
      { entrada: { toraxAntes: 180, toraxHoje: 186, dias: 60 }, saida: { pesoAntes: 461.897, pesoHoje: 492.952, ganho: 31.056, gmd: 0.5176 } },
      { entrada: { toraxAntes: 176, toraxHoje: 184, dias: 90 }, saida: { pesoAntes: 444.867, pesoHoje: 481.970, ganho: 37.102, gmd: 0.4122 } },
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
      { p: 'Num trabalho da Embrapa Pecuária Sul com terneiras Jersey, pesadas do nascimento até o desaleite, aos 60 dias, a média da balança foi 39,83 kg e a da fita, 40,39 kg. Média perto não quer dizer cada animal perto: o mesmo trabalho lembra que há evidência de que a fita precisa de ajuste do nascimento até os três meses, porque nessa fase ela acompanha menos o peso.' },
    ] },
    { h2: 'Tabela pronta: peso da vaca pelo tórax', blocos: [
      { tabela: { colunas: ['Tórax (cm)', 'Peso estimado'], linhas: [['175', '441 kg'], ['180', '462 kg'], ['185', '487 kg'], ['190', '516 kg'], ['195', '548 kg'], ['200', '580 kg'], ['205', '613 kg'], ['210', '644 kg'], ['215', '672 kg'], ['220', '697 kg']], nota: 'Calculado pela equação da Embrapa para vacas mestiças leiteiras adultas, de 175 a 220 cm, arredondado ao quilo.' } },
      { p: 'A tabela e a calculadora começam em 175 cm por escolha desta página. Abaixo disso a equação ainda muda com a fita, só que cada vez menos: entre 170 e 174 cm cada centímetro vale de 2,3 a 3,4 kg, perto de 165 cm vale menos de 1 kg, contra uns 5 kg perto de 185 cm. Um GMD medido nessa faixa tenderia a sair menor que o real. Para animal abaixo de 175 cm de tórax (bezerro, novilha pequena), a equação desta página não vale: use a balança ou a tabela impressa na própria fita. Boi de corte também pede a fita da categoria dele. O guia [peso do boi pela fita](/peso-do-boi-pela-fita) mostra como passar a fita sem errar a leitura.' },
    ] },
    { h2: 'Como medir para o GMD sair certo', blocos: [
      { ol: ['Meça com o animal em pé, aprumado e com as quatro patas bem apoiadas.', 'Passe a fita logo atrás das patas da frente, reta, encostada no pelo, sem apertar.', 'Meça sempre no mesmo horário e no mesmo ponto do corpo.', 'Repita a volta e anote quando duas leituras baterem.', 'Compare fita com fita. Misturar fita numa pesagem e balança na outra soma o erro dos dois instrumentos no ganho.'] },
      { p: 'Intervalo curto engana. Perto de 186 cm, cada centímetro de tórax vale cerca de 6 kg na equação, então 2 cm de leitura errada mudam o peso em uns 11 kg. Em 15 dias, esses 11 kg mudam o GMD em 0,73 kg por dia; em 60 dias, em 0,18. Quanto mais dias entre as medidas, menos o erro de leitura pesa no ganho.' },
    ] },
    { h2: 'E pesar pela foto?', blocos: [
      { p: 'Pesar pela foto existe, mas é uma estimativa e costuma ser função paga. No FINAGRO, a **pesagem pela câmera** é uma função do plano Fazenda (R$ 69,90 por mês, ou R$ 699 por ano: pague 10 meses, use 12) ou avulsa, por **R$ 14,90 por mês**. Ela entrega uma faixa de peso, nunca um número de balança, e o peso estimado fica separado das pesagens de verdade no histórico do animal.' },
      { p: 'O que é grátis para sempre no FINAGRO é a pesagem anotada: você lança o peso da balança ou da fita, e o app guarda e faz a conta do ganho. Conta nova tem 14 dias com tudo liberado, câmera inclusive, para testar antes de decidir.' },
      { destaque: 'Foto e fita estimam. Balança pesa. O histórico mostra se o animal está ganhando.' },
    ] },
  ],
  noFinagro: { h2: 'A pesagem no FINAGRO', itens: [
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
    ['De quanto em quanto tempo pesar o gado?', 'Intervalo curto deixa o erro de leitura pesar no GMD: 11 kg de erro em 15 dias mudam o ganho diário em 0,73 kg; em 60 dias, em 0,18 kg. No FINAGRO, o app avisa quando um animal passa de 60 dias sem pesagem.'],
  ],
  fontes: [
    { nome: 'Embrapa Gado de Leite, EPAMIG e UFMG (repositório Alice), estimativa do peso vivo de vacas mestiças leiteiras a partir de medidas corporais', url: ALICE },
    { nome: 'Embrapa Pecuária Sul, eficiência da fita de perímetro torácico em terneiras Jersey', url: JERSEY },
  ],
  relacionados: ['peso-do-boi-pela-fita', 'calculadora-gmd', 'aplicativo-para-controle-de-gado'],
};
