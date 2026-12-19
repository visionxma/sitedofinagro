// Consulta-alvo: "criação de búfalos", "búfalo de leite", "raças de búfalo", "carne de búfalo" e
// "vacina de brucelose em búfala" (guias por tipo de produtor, 19/12/2026).
// O app trata o búfalo como criação própria (espécie 'bubalino' em src/core/criacoes.js, de leite
// ou de corte); as raças, as categorias de lote, os 310 dias do parto previsto e o aviso da
// brucelose estão em src/core/especiesManejo.js e src/core/avisosDaCriacao.js (origin/no-ar).
const EXPO26 = 'https://expointer.rs.gov.br/bubalinocultura-mostra-potencial-produtivo-na-49-edicao-da-expointer';
const LEITE = 'https://www.embrapa.br/busca-de-publicacoes/-/publicacao/1126184/producao-leiteira-de-bufalos';
const CARNE = 'https://www.embrapa.br/busca-de-noticias/-/noticia/47767622/teor-de-gordura-da-carne-de-bufalo-e-quase-50-inferior-ao-da-bovina';
const PROMEBULL = 'https://www.embrapa.br/busca-de-noticias/-/noticia/39980118/programa-de-melhoramento-genetico-de-bufalos-e-apresentado-no-baixo-amazonas';
const PPM = 'https://biblioteca.ibge.gov.br/visualizacao/periodicos/84/ppm_2025_v53_br_informativo.pdf';
const BRU2 = 'https://www.gov.br/agricultura/pt-br/assuntos/sanidade-animal-e-vegetal/saude-animal/programas-de-saude-animal/pncebt/controle-e-erradicacao-da-brucelose-e-tuberculose-pncebt';
const IN10 = 'https://www.gov.br/agricultura/pt-br/assuntos/sanidade-animal-e-vegetal/saude-animal/programas-de-saude-animal/pncebt/arquivos/1IN102017.pdf';
const PNIB = 'https://www.gov.br/agricultura/pt-br/assuntos/camaras-setoriais-tematicas/documentos/camaras-setoriais/carne-bovina/2025/75a-ro-12-11-2025/pnib-atualizacao.pdf';

export const provas = [
  { afirmacao: 'no Brasil se destacam quatro raças de búfalo: Murrah, Mediterrâneo, Jafarabadi e Carabao', trecho: 'No Brasil, quatro raças se destacam: Murrah, Mediterrâneo, Jafarabadi e Carabao', url: EXPO26 },
  { afirmacao: 'a Murrah, de origem indiana, é conhecida pelo leite, mas também serve para carne', trecho: 'A Murrah, de origem indiana, é reconhecida principalmente pela aptidão leiteira, mas também pode ser utilizada para produção de carne', url: EXPO26 },
  { afirmacao: 'a Mediterrâneo tem dupla aptidão, leite e carne', trecho: 'A Mediterrâneo apresenta dupla aptidão, sendo aproveitada tanto para leite quanto para carne', url: EXPO26 },
  { afirmacao: 'a Jafarabadi, de origem indiana, tem porte maior e serve às duas produções', trecho: 'A Jafarabadi, também de origem indiana, caracteriza-se pelo maior porte dos animais e possui aptidão para as duas produções', url: EXPO26 },
  { afirmacao: 'a Carabao, o búfalo-do-pântano, se adapta melhor a ambiente alagado', trecho: 'Já a Carabao, conhecida como búfalo-do-pântano, apresenta características próprias e maior adaptação a ambientes alagados', url: EXPO26 },
  { afirmacao: 'o teor alto de sólidos do leite de búfala rende mais queijo', trecho: 'O elevado teor de sólidos proporciona maior rendimento na produção de queijos e outros alimentos', url: EXPO26 },
  { afirmacao: 'não é preciso ordenhar todo dia: a búfala pode ficar com o bezerro no campo por um tempo e a ordenha volta depois', trecho: 'não é necessário ordenhar todos os dias. É possível deixar a búfala com o terneiro no campo durante alguns períodos e retomar a ordenha depois', url: EXPO26 },
  { afirmacao: 'o búfalo tem aptidão para carne e leite e também trabalha no campo', trecho: 'O búfalo é um animal com aptidão para produção de carne e leite, além de ser utilizado como força de trabalho no campo', url: LEITE },
  { afirmacao: 'pela rusticidade e pela adaptação a solo fraco e terreno alagado, o búfalo ocupa regiões consideradas ruins para o gado', trecho: 'Em razão de sua elevada rusticidade e capacidade de adaptação em solos de baixa fertilidade e terrenos alagadiços, bem como sua capacidade de converter alimentos de baixa qualidade em proteína de qualidade, esses animais têm ocupado regiões que são consideradas inadequadas para a criação de bovinos', url: LEITE },
  { afirmacao: 'Murrah e Mediterrânea estão entre as raças mais usadas por criadores de búfalos no Brasil', trecho: 'Foram analisadas as qualidades físico-químicas das carnes de 50 animais da raça Murrah, que, com a Mediterrânea, integra a lista das mais utilizadas por criadores de búfalos no Brasil', url: CARNE },
  { afirmacao: 'a carne de búfalo é quase 50% mais magra que a bovina', trecho: 'a carne de búfalo é quase 50% mais magra do que a bovina', url: CARNE },
  { afirmacao: 'a gordura média da carne de búfalo é de 1,29%, contra 2,25% da bovina de pasto', trecho: 'a média de gordura da carne bubalina é de apenas 1,29%, enquanto a da bovina de alimentados a pasto é de 2,25%', url: CARNE },
  { afirmacao: 'o rendimento de carcaça do búfalo é parecido com o do boi, 47,7%', trecho: 'o rendimento de carcaça dos bubalinos é semelhante ao dos bovinos (47,7%)', url: CARNE },
  { afirmacao: 'a Embrapa avalia desde 2016 carcaças de búfalos abatidos com 27 meses', trecho: 'desde 2016 estão sendo avaliadas carcaças de animais abatidos com 27 meses', url: CARNE },
  { afirmacao: 'o mercado de produtos de búfalo no país é hoje muito mais focado no leite', trecho: 'mercado de produtos bubalinos no País, hoje muito mais focado no leite', url: CARNE },
  { afirmacao: 'o Pará tem a maior população de búfalos do Brasil, com cerca de 600 mil cabeças', trecho: 'O Pará possui a maior população de búfalos do Brasil, com cerca de 600 mil cabeças', url: PROMEBULL },
  { afirmacao: 'a inseminação artificial com sêmen superior é um dos pilares do Promebull', trecho: 'A inseminação artificial com sêmen de qualidade superior é um dos pilares do Promebull', url: PROMEBULL },
  { afirmacao: 'o programa trabalha boas práticas de manejo, alimentação, sanidade e melhoramento genético', trecho: 'boas práticas de manejo animal, manejo alimentar e nutricional, manejo sanitário e melhoramento genético', url: PROMEBULL },
  { afirmacao: 'a Pesquisa da Pecuária Municipal contou cerca de 1,8 milhão de búfalos no Brasil', trecho: 'Bubalinos 0,5% 1,8 milhão Galináceos 1,6 bilhão 1,6% Bovinos', url: PPM },
  { afirmacao: 'é obrigatório vacinar contra a brucelose toda fêmea bovina e bubalina de três a oito meses', trecho: 'É obrigatória a vacinação de todas as fêmeas bovina e bubalina, de três a oito meses de idade, contra a brucelose', url: BRU2 },
  { afirmacao: 'a vacinação é feita sob responsabilidade de veterinário cadastrado no serviço estadual', trecho: 'A vacinação deve ser realizada sob a responsabilidade técnica de médico veterinário cadastrado pelo serviço veterinário estadual', url: BRU2 },
  { afirmacao: 'a GTA de bovinos ou bubalinos depende de comprovar a vacinação contra brucelose na origem', trecho: 'A emissão de GTA para trânsito de bovinos ou bubalinos, qualquer que seja a finalidade, fica condicionada à comprovação de vacinação obrigatória contra a brucelose no estabelecimento de criação de origem dos animais', url: BRU2 },
  { afirmacao: 'a vacina B19 é proibida em fêmeas com mais de oito meses', trecho: 'É proibida a utilização da vacina B19 em fêmeas com idade superior a oito meses', url: IN10 },
  { afirmacao: 'a partir de 1º de janeiro de 2033 fica vedada a movimentação de bovino ou búfalo sem identificação individual e cadastro', trecho: 'Art. 7º A partir de 1º de janeiro de 2033, será vedada a movimentação, em território nacional, de qualquer bovino ou búfalo que não esteja individualmente identificado e cadastrado no sistema', url: PNIB },
];

export default {
  slug: 'criacao-de-bufalos',
  grupo: 'criacoes',
  tipo: 'guia',
  curto: 'Criação de búfalos',
  resumo: 'Raças, leite e carne, brucelose, GTA e o que anotar.',
  title: 'Criação de búfalos: raças, leite, carne e sanidade',
  description: 'Criação de búfalos no Brasil: as quatro raças, leite para queijo, carne mais magra, vacina de brucelose na búfala, GTA e o que anotar por animal e por lote.',
  h1: 'Criação de búfalos: raças, leite, carne e o que a lei pede',
  pergunta: 'Como funciona a criação de búfalos no Brasil?',
  resposta: 'Segundo a Emater/RS, quatro raças se destacam no Brasil: Murrah, Mediterrâneo, Jafarabadi e Carabao. A Embrapa descreve o búfalo como animal de leite, de carne e de trabalho, adaptado a solo fraco e a terreno alagado. Na sanidade, a búfala segue o gado: vacina contra brucelose dos três aos oito meses e GTA (Guia de Trânsito Animal) para sair da fazenda.',
  tela: 'lotes',
  atualizado: '2026-12-19',
  secoes: [
    { h2: 'As raças de búfalo criadas no Brasil', blocos: [
      { p: 'A criação de búfalos começa pela raça, porque é ela que diz se o rebanho vai para o leite, para a carne ou para os dois. A Emater/RS, na Expointer de 2026, listou as quatro que se destacam no país.' },
      { tabela: { colunas: ['Raça', 'Origem e porte', 'Aptidão'], linhas: [
        ['Murrah', 'Indiana', 'Leite, também usada para carne'],
        ['Mediterrâneo', 'Dupla aptidão', 'Leite e carne'],
        ['Jafarabadi', 'Indiana, de porte maior', 'Leite e carne'],
        ['Carabao', 'Búfalo-do-pântano', 'Adaptada a ambiente alagado'],
      ], nota: 'Emater/RS, Expointer 2026.' } },
      { p: 'A Embrapa lembra que Murrah e Mediterrânea estão entre as raças mais usadas por quem cria búfalo no Brasil. Na hora de comprar matriz ou reprodutor, peça o registro da raça e o histórico sanitário do rebanho de origem.' },
    ] },
    { h2: 'Onde o búfalo se cria e quanto rebanho existe', blocos: [
      { p: 'A Embrapa Rondônia descreve o búfalo como animal de leite, de carne e de força de trabalho no campo. Pela rusticidade, pela adaptação a solo de baixa fertilidade e a terreno alagadiço, e por converter alimento fraco em proteína, ele ocupa regiões consideradas inadequadas para o gado.' },
      { p: 'Segundo a Pesquisa da Pecuária Municipal do IBGE, o Brasil tinha cerca de **1,8 milhão de búfalos** em 2025. O Pará tem a maior população do país: em 2018 eram cerca de 600 mil cabeças, segundo dados do IBGE citados pela Embrapa. Por isso a criação de búfalos é tão forte nas várzeas da Amazônia, mas o animal se cria em todo o país.' },
    ] },
    { h2: 'Leite e carne de búfalo', blocos: [
      { p: 'Hoje o mercado de produtos de búfalo no país é muito mais focado no leite, segundo a Embrapa. O motivo está no próprio leite: a Emater/RS explica que o teor alto de sólidos dá maior rendimento na produção de queijos e de outros alimentos.' },
      { p: 'Outra diferença de manejo: segundo a Emater/RS, não é preciso ordenhar todo dia. Dá para deixar a búfala com o bezerro no campo por alguns períodos e retomar a ordenha depois. Quem faz isso precisa anotar as datas, porque a produção do mês muda junto.' },
      { p: 'Na carne, um resultado preliminar divulgado pela Embrapa em 2019, com 50 animais da raça Murrah, apontou carne quase 50% mais magra que a bovina: 1,29% de gordura, contra 2,25% do boi criado a pasto. O rendimento de carcaça ficou parecido com o do boi, perto de 47,7%. O estudo avaliava, desde 2016, carcaças de búfalos abatidos com 27 meses.' },
      { p: 'Para medir se o leite paga a conta, o caminho é o mesmo do gado: litros por animal, preço recebido e custo de cada litro. O [controle leiteiro](/controle-leiteiro) mostra como anotar a ordenha.' },
    ] },
    { h2: 'Reprodução e melhoramento genético', blocos: [
      { p: 'O Promebull, programa de melhoramento genético de búfalos apresentado pela Embrapa no Baixo Amazonas, tem quatro linhas: boas práticas de manejo animal, manejo alimentar e nutricional, manejo sanitário e melhoramento genético. A inseminação artificial com sêmen de qualidade superior é um dos pilares do programa.' },
      { p: 'Seja com touro, seja com inseminação, o que permite escolher as melhores búfalas é a ficha de cada uma: data da cobertura, touro ou sêmen usado, data do parto, sexo da cria e produção da lactação. Sem essa anotação, a búfala que demora a emprenhar passa anos no rebanho sem ninguém perceber.' },
    ] },
    { h2: 'Sanidade, brucelose e GTA na criação de búfalos', blocos: [
      { p: 'Para a lei, a búfala entra junto com a vaca. Pelo programa nacional de controle da brucelose e da tuberculose (PNCEBT) do Ministério da Agricultura (MAPA), é obrigatória a vacinação contra brucelose de todas as fêmeas bovinas e bubalinas de três a oito meses de idade. A vacinação é feita sob a responsabilidade de um veterinário cadastrado no serviço estadual. A Instrução Normativa 10/2017 proíbe a vacina B19 em fêmea com mais de oito meses.' },
      { p: 'A vacina pesa na hora de vender. O MAPA escreve que a emissão de **GTA** (Guia de Trânsito Animal) para trânsito de bovinos ou bubalinos, qualquer que seja a finalidade, depende de comprovar a vacinação contra brucelose na propriedade de origem. O passo a passo da guia está em [como emitir GTA](/como-emitir-gta).' },
      { p: 'Vem mais uma regra pela frente. O Plano Nacional de Identificação Individual de Bovinos e Búfalos (PNIB) prevê que, a partir de 1º de janeiro de 2033, nenhum bovino ou búfalo poderá ser movimentado sem estar identificado um a um e cadastrado no sistema. O cronograma completo está no guia do [PNIB](/pnib).' },
      { destaque: 'As demais vacinas e o vermífugo do búfalo são definidos pelo veterinário, conforme as doenças da sua região. Este guia é informativo e não substitui o veterinário nem a defesa agropecuária do seu estado.' },
    ] },
    { h2: 'O que anotar na criação de búfalos', blocos: [
      { tabela: { colunas: ['O que anotar', 'Quando', 'Para que serve'], linhas: [
        ['Nascimento', 'No dia', 'Mãe, sexo e data para a vacina'],
        ['Brucelose', 'Entre 3 e 8 meses', 'Comprovar na hora da GTA'],
        ['Cobertura', 'Na monta ou inseminação', 'Prever o parto'],
        ['Ordenha', 'Diária ou por controle', 'Litros por búfala e por mês'],
        ['Pesagem', 'Entrada, desmama e venda', 'Ganho de peso do búfalo de corte'],
        ['Venda', 'No dia', 'Leite, queijo ou animal, com o valor'],
      ], nota: 'Cada anotação com a data. É a data que mostra a idade da vacina e o parto previsto.' } },
      { p: 'Quem ainda controla no caderno pode começar pela [planilha de gestão rural](/planilha-de-gestao-rural) e passar depois para o aplicativo.' },
    ] },
  ],
  noFinagro: { h2: 'A criação de búfalos no FINAGRO', itens: [
    'Búfalos é uma criação própria no app, de leite ou de corte, com as raças Murrah, Mediterrâneo, Jafarabadi, Carabao, Baio e mestiço.',
    'Os lotes já trazem as categorias do búfalo: búfalas em leite, búfalas secas, novilhas, bezerros e bezerras, búfalos de engorda e reprodutores.',
    'O app avisa quando há bezerra búfala com ficha, de 3 a 8 meses, sem a vacina de brucelose anotada.',
    'Na búfala com ficha, a cobertura ou a inseminação lançada mostra o parto previsto, contado em 310 dias (reprodução a partir do plano Produtor).',
    'O app não emite GTA: ele guarda as guias que você emitiu, com a validade e o PDF. Leite, queijo e venda de animais entram nas receitas.',
  ] },
  cta: { forte: 'Búfalas, ordenha, vacinas e vendas da criação no celular.', texto: 'Comece grátis: até 50 animais com ficha e lotes sem limite.' },
  faqTitulo: 'Perguntas sobre criação de búfalos',
  faq: [
    ['Quais são as raças de búfalo no Brasil?', 'Segundo a Emater/RS, quatro raças se destacam: Murrah, de leite e também de carne; Mediterrâneo, de dupla aptidão; Jafarabadi, de porte maior e dupla aptidão; e Carabao, o búfalo-do-pântano, adaptado a áreas alagadas.'],
    ['Búfala precisa tomar vacina de brucelose?', 'Sim. Pelo PNCEBT, o programa de brucelose e tuberculose do Ministério da Agricultura (MAPA), é obrigatória a vacinação contra brucelose de todas as fêmeas bovinas e bubalinas de três a oito meses de idade, sob responsabilidade de veterinário cadastrado no serviço estadual.'],
    ['A carne de búfalo é mais magra que a de boi?', 'Em resultado preliminar divulgado pela Embrapa em 2019, sim. Em 50 animais da raça Murrah, a gordura média da carne ficou em 1,29%, contra 2,25% da carne de boi criado a pasto, e o rendimento de carcaça foi parecido com o do boi, perto de 47,7%.'],
    ['Precisa de GTA para transportar búfalo?', 'Sim. E o Ministério da Agricultura (MAPA) condiciona a emissão da GTA (Guia de Trânsito Animal) de bovinos ou bubalinos à comprovação da vacina de brucelose na propriedade de origem. As demais exigências mudam de estado para estado.'],
    ['Onde fica o maior rebanho de búfalos do Brasil?', 'No Pará: em 2018 eram cerca de 600 mil cabeças, segundo dados do IBGE citados pela Embrapa. No país inteiro, a Pesquisa da Pecuária Municipal do IBGE contou cerca de 1,8 milhão de búfalos em 2025.'],
  ],
  fontes: [
    { nome: 'Emater/RS na Expointer 2026, Bubalinocultura mostra potencial produtivo', url: EXPO26 },
    { nome: 'Embrapa Rondônia, Produção leiteira de búfalos', url: LEITE },
    { nome: 'Embrapa, Teor de gordura da carne de búfalo é quase 50% inferior ao da bovina', url: CARNE },
    { nome: 'Embrapa, Programa de melhoramento genético de búfalos (Promebull)', url: PROMEBULL },
    { nome: 'IBGE, Pesquisa da Pecuária Municipal 2025', url: PPM },
    { nome: 'MAPA, Programa Nacional de Controle e Erradicação da Brucelose e da Tuberculose (PNCEBT)', url: BRU2 },
    { nome: 'MAPA, Instrução Normativa nº 10, de 3 de março de 2017', url: IN10 },
    { nome: 'MAPA, atualização do PNIB na Câmara Setorial da Carne Bovina', url: PNIB },
  ],
  relacionados: ['calendario-de-vacinacao-bovina', 'controle-leiteiro', 'como-emitir-gta'],
};
