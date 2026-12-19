// Consulta-alvo: "criação de ovinos", "criação de ovelhas", "raças de ovinos", "ovinos Santa Inês" e
// "vermífugo de ovelha" (guias por tipo de produtor, 19/12/2026).
// O app trata ovelhas e carneiros como criação própria (espécie 'ovino' em src/core/criacoes.js, de carne
// ou de lã, contada por lote); as raças, as categorias do piquete, os 147 dias da parição prevista e o
// calendário sanitário (Famacha, clostridioses, linfadenite, raiva) estão em src/core/especiesManejo.js
// (origin/no-ar). A Agência Embrapa não responde ao servidor: as páginas foram baixadas pelo Mac e ficam
// no cache do portão (scripts/.cache-fontes).
// Consertos da leitura independente (19/12/2026, revisao-guias-ovinos-caprinos-1912.md): os 147 dias saíram
// do texto (nenhuma fonte no cache traz o número; a página diz "cerca de cinco meses" e que o app conta pelo
// prazo da espécie); a vacina de linfadenite só aparece para rebanho com caso (especiesManejo.js:837-841);
// a categoria de lã e esterco existe para todos e só vem primeiro para quem cria ovelha de lã
// (categoriasFinanceiras.js:80 e 283-285).
const PPM = 'https://biblioteca.ibge.gov.br/visualizacao/periodicos/84/ppm_2025_v53_br_informativo.pdf';
const AG = 'https://www.embrapa.br/web/agencia-de-informacao-tecnologica/criacoes/ovinos-de-corte';
const MORADA = `${AG}/pre-producao/caracteristicas/racas/naturalizadas/morada-nova`;
const SANTA = `${AG}/pre-producao/caracteristicas/racas/naturalizadas/santa-ines`;
const DORPER = `${AG}/pre-producao/caracteristicas/racas/comerciais/dorper`;
const ORIGEM = `${AG}/pre-producao/caracteristicas/racas/origem-e-situacao-dos-ovinos-no-brasil`;
const FAMACHA = `${AG}/producao/sanidade/doencas-parasitarias/controle-parasitario/metodo-famacha`;
const LINFA = `${AG}/producao/sanidade/doencas-bacterianas/linfadenite-caseosa`;
const PRENHEZ = `${AG}/producao/reproducao/diagnostico-de-prenhez`;
const IN87 = 'https://www.indea.mt.gov.br/documents/d/indea/in-87-2004-mapa-pdf';
const IMA = 'https://www.ima.mg.gov.br/defesa-animal/programas-sanitarios/pnsco-caprinos-e-ovinos';

export const provas = [
  { afirmacao: 'em 2025 o rebanho de ovinos bateu recorde na série histórica do IBGE', trecho: 'Em 2025, os efetivos de caprinos e o de ovinos alcançaram novos recordes na série histórica', url: PPM },
  { afirmacao: 'o rebanho de ovinos cresceu 1,6% e chegou a 22,3 milhões de animais em 2025', trecho: 'e a de ovinos, com uma adição de 341,3 mil cabeças, ou 1,6%, chegou a 22,3 milhões de animais', url: PPM },
  { afirmacao: 'o Nordeste se destaca pela adaptação e pela múltipla aptidão dos rebanhos, para carne, leite e couro', trecho: 'o Nordeste se destaca na atividade devido à adaptabilidade e à múltipla aptidão desses rebanhos, com uma maior diversidade na alimentação, para produção de carne, leite e couro', url: PPM },
  { afirmacao: 'o Nordeste tem 75,8% dos ovinos do país', trecho: 'A Região Nordeste, com 96,6% do total de caprinos e 75,8% de ovinos, foi a principal responsável pelo aumento nacional', url: PPM },
  { afirmacao: 'o Sul mantém 15,6% do rebanho ovino nacional', trecho: 'a Região Sul ocupa lugar de destaque por manter 15,6% do efetivo nacional', url: PPM },
  { afirmacao: 'o Rio Grande do Sul é o maior produtor de lã e deu 94,8% da lã do país em 2025', trecho: 'Grande do Sul, maior Estado produtor de lã do País, sendo origem de 94,8% da produção nacional de 2025', url: PPM },
  { afirmacao: 'a Bahia tem 26,8% do rebanho ovino e Pernambuco 17,3%', trecho: 'a Bahia é responsável por 34,7% do rebanho caprino e 26,8% do rebanho ovino; enquanto 24,2% e 17,3% desses efetivos, nessa ordem, estão em Pernambuco', url: PPM },
  { afirmacao: 'Casa Nova, na Bahia, é o município com mais ovinos', trecho: 'Para ovinos, Casa Nova (Bahia) também se destaca como o principal Município produtor', url: PPM },
  { afirmacao: 'a Morada Nova é uma das principais raças naturalizadas de ovinos deslanados do Nordeste', trecho: 'A raça Morada Nova é uma das principais raças naturalizadas de ovinos deslanados do Nordeste do Brasil', url: MORADA },
  { afirmacao: 'a Morada Nova tem peso adulto baixo, muitas crias por parto, cria o ano todo, é boa mãe e tem pele excelente', trecho: 'a raça se destaca pelo baixo peso adulto, elevada prolificidade (número de crias por parto), não estacionalidade reprodutiva, boa habilidade materna e excelente qualidade de pele', url: MORADA },
  { afirmacao: 'a Morada Nova ganha pouco peso e tem carcaça de baixa qualidade', trecho: 'Por outro lado, apresenta baixo ganho de peso e baixa qualidade de carcaça', url: MORADA },
  { afirmacao: 'a Santa Inês é deslanada, de grande porte, adaptada, mas exigente na comida', trecho: 'A raça Santa Inês, deslanada e de grande porte, encerra alto valor adaptativo (embora seja exigente nutricionalmente) e reprodutivo', url: SANTA },
  { afirmacao: 'a Santa Inês serve para carne em quase todas as regiões do Brasil', trecho: 'excelente alternativa para a produção de carne em quase todas as regiões do Brasil', url: SANTA },
  { afirmacao: 'a Santa Inês tem baixa prolificidade e limites de carcaça', trecho: 'A baixa prolificidade e limitações em algumas características de carcaça são atributos restritivos', url: SANTA },
  { afirmacao: 'a Dorper é raça de corte desenvolvida na África do Sul nos anos 30', trecho: 'A Dorper é uma raça ovina de corte desenvolvida na África do Sul, nos anos 30', url: DORPER },
  { afirmacao: 'a Dorper pode ser importante em cruzamentos', trecho: 'a Dorper pode ser uma raça de grande importância no uso em cruzamentos', url: DORPER },
  { afirmacao: 'nenhuma raça reúne todas as características desejáveis', trecho: 'Nenhuma raça consegue reunir, em sua plenitude, todas as características econômicas e produtivas desejáveis', url: ORIGEM },
  { afirmacao: 'a escolha considera a adaptação da raça à região', trecho: 'Deve-se considerar, além da aptidão própria de cada raça, sua capacidade de adaptação ao Brasil, Estado ou região', url: ORIGEM },
  { afirmacao: 'a cor da mucosa acompanha a anemia, e o Famacha dispensa exame de laboratório', trecho: 'o que possibilita o tratamento de forma seletiva, sem a necessidade de recorrer a exames laboratoriais. Neste método existe uma correlação significativa entre a coloração das mucosas aparentes e o volume globular', url: FAMACHA },
  { afirmacao: 'o Famacha identifica clinicamente os animais com diferentes graus de anemia', trecho: 'foi desenvolvido o método Famacha, que tem como objetivo identificar clinicamente animais que apresentem diferentes graus de anemia', url: FAMACHA },
  { afirmacao: 'no Famacha só recebe vermífugo o animal com anemia', trecho: 'Neste método recebem tratamento anti-helmíntico apenas os animais que apresentam anemia clínica', url: FAMACHA },
  { afirmacao: 'o mesmo esquema de vermífugo usado por mais de cinco anos pode deixar os vermes resistentes', trecho: 'quando utilizado por período prolongado (mais de cinco anos), toda a população de parasitos, poderá se tornar resistente', url: FAMACHA },
  { afirmacao: 'animal que precisa de vermífugo repetidas vezes deve sair do rebanho', trecho: 'devendo ser descartados do rebanho, quando identificados ou tratados repetidas vezes', url: FAMACHA },
  { afirmacao: 'a linfadenite caseosa é uma doença contagiosa crônica que forma abscessos', trecho: 'Doença infecciosa e contagiosa crônica com distribuição mundial causada pela bactéria Corynebacterium pseudotuberculosis , caracterizada por aumento e formação de abscessos nos linfonodos', url: LINFA },
  { afirmacao: 'a linfadenite entra por ferida, castração, descorna e umbigo', trecho: 'A transmissão ocorre através da contaminação de ferimentos, castração, descorna, cordão umbilical', url: LINFA },
  { afirmacao: 'vacina e medidas sanitárias juntas são o caminho para controlar a linfadenite', trecho: 'a associação de programas de vacinas e medidas sanitárias poderá ser a chave para o sucesso no controle da LC', url: LINFA },
  { afirmacao: 'o ultrassom dá diagnóstico preciso de prenhez no primeiro mês', trecho: 'a ultrassonografia diagnóstica viabiliza resultados precisos no primeiro mês de gestação', url: PRENHEZ },
  { afirmacao: 'saber da gestação de gêmeos ajuda a ajustar a comida da ovelha prenhe', trecho: 'o reconhecimento de gestações gemelares é importante para ajustes na nutrição das ovelhas prenhes ao longo da gestação', url: PRENHEZ },
  { afirmacao: 'a IN 87/2004 é da Secretaria de Defesa Agropecuária do MAPA e aprovou o regulamento técnico do PNSCO', trecho: 'Aprovar o REGULAMENTO TÉCNICO DO PROGRAMA NACIONAL DE SANIDADE DOS CAPRINOS E OVINOS', url: IN87 },
  { afirmacao: 'quem assina a IN 87/2004 é o secretário de Defesa Agropecuária do MAPA', trecho: 'O SECRETÁRIO DE DEFESA AGROPECUÁRIA, DO MINISTÉRIO DA AGRICULTURA, PECUÁRIA E ABASTECIMENTO', url: IN87 },
  { afirmacao: 'ovinos só transitam acompanhados da GTA', trecho: 'Caprinos e ovinos só poderão transitar quando acompanhados da GTA, observadas as exigências normativas vigentes', url: IN87 },
  { afirmacao: 'o transporte é em veículo apropriado, limpo e desinfetado', trecho: 'Caprinos e ovinos deverão ser transportados em veículos apropriados, limpos e desinfectados antes do embarque', url: IN87 },
  { afirmacao: 'veterinários e proprietários são obrigados a avisar o serviço oficial de suspeita de doença de notificação compulsória', trecho: 'médicos veterinários, públicos ou privados, proprietários ou seus prepostos obrigam-se a informar, imediatamente, ao Serviço Oficial, qualquer suspeita de doenças de caprinos e ovinos de notificação compulsória', url: IN87 },
  { afirmacao: 'o PNSCO visa prevenir, controlar e erradicar as principais doenças de ovinos e caprinos', trecho: 'visa a prevenção, o controle e a erradicação das principais doenças que acometem os ovinos e os caprinos', url: IMA },
  { afirmacao: 'as doenças de notificação obrigatória de ovinos e caprinos estão na IN 50/2013 do MAPA', trecho: 'As principais doenças que acometem os ovinos e caprinos e que são de notificação obrigatória estão listadas na Instrução Normativa nº 50, do Ministério da Agricultura, de 24 de setembro de 2013', url: IMA },
];

export default {
  slug: 'criacao-de-ovinos',
  grupo: 'criacoes',
  tipo: 'guia',
  curto: 'Criação de ovinos',
  resumo: 'Raças, verminose, guia de trânsito e o que anotar.',
  title: 'Criação de ovinos: raças, vermífugo e guia de trânsito',
  description: 'Criação de ovinos no Brasil: rebanho de 2025, raças Santa Inês, Morada Nova e Dorper, verminose, linfadenite, guia de trânsito e o que anotar no lote.',
  h1: 'Criação de ovinos: raças, verminose, sanidade e o que a lei pede',
  pergunta: 'Como começar uma criação de ovinos no Brasil?',
  resposta: 'Monte o rebanho com raça adaptada à região, como Santa Inês, Morada Nova ou Dorper. Contra o verme, a Embrapa indica o método Famacha, que vermifuga só o animal anêmico. Anote cobertura e parição e tire a GTA (Guia de Trânsito Animal) para transportar. Eram 22,3 milhões de ovinos em 31 de dezembro de 2025, pela Pesquisa da Pecuária Municipal.',
  tela: 'lotes',
  atualizado: '2026-12-19',
  secoes: [
    { h2: 'Quantas ovelhas existem e onde se criam', blocos: [
      { p: 'A Pesquisa da Pecuária Municipal do IBGE (Instituto Brasileiro de Geografia e Estatística), com dados de 31 de dezembro de 2025, contou **22,3 milhões de ovinos** no Brasil, recorde da série histórica. O rebanho cresceu 1,6% sobre 2024, com 341,3 mil cabeças a mais.' },
      { p: 'O Nordeste concentra 75,8% dos ovinos do país. A Bahia tem 26,8% do rebanho e Pernambuco 17,3%. O município com mais ovelhas é Casa Nova, na Bahia. O Sul guarda 15,6% do rebanho e o Rio Grande do Sul produziu 94,8% da lã do país em 2025, segundo a mesma pesquisa.' },
      { p: 'O IBGE atribui a força do Nordeste à adaptação e à múltipla aptidão desses rebanhos, com maior diversidade na alimentação, para carne, leite e couro. No Sul, a lã ainda pesa na criação de ovinos.' },
    ] },
    { h2: 'As raças de ovinos mais usadas no Brasil', blocos: [
      { p: 'A Embrapa lembra que nenhuma raça reúne todas as qualidades que o criador quer. A escolha leva em conta a aptidão da raça, a adaptação à região e o objetivo de quem cria. A tabela compara três raças descritas pela Embrapa na parte de ovinos de corte.' },
      { tabela: { colunas: ['Raça', 'Ponto forte', 'Ponto fraco'], linhas: [
        ['Santa Inês', 'Deslanada, grande porte, carne em quase todo o país', 'Exigente na comida, poucas crias por parto'],
        ['Morada Nova', 'Muitas crias por parto, cria o ano todo, boa mãe', 'Ganha pouco peso, carcaça fraca'],
        ['Dorper', 'Raça de corte da África do Sul, boa em cruzamento', 'Pouco dado de produção no Brasil'],
      ], nota: 'Agência Embrapa de Informação Tecnológica, árvore Ovinos de Corte.' } },
      { p: 'A Morada Nova é uma das principais raças naturalizadas de ovinos deslanados do Nordeste e se adapta bem ao semiárido. A Santa Inês, também deslanada, é a alternativa para carne em quase todas as regiões, mas pede comida melhor. A Dorper foi desenvolvida na África do Sul, nos anos 30, e a Embrapa aponta seu valor nos cruzamentos.' },
    ] },
    { h2: 'Verminose: o vermífugo pelo método Famacha', blocos: [
      { p: 'A Embrapa Caprinos e Ovinos alerta que o mesmo esquema de vermífugo usado por mais de cinco anos pode deixar toda a população de vermes resistente ao remédio.' },
      { p: 'Para isso a Embrapa indica o **método Famacha**, que mede a anemia pela cor da mucosa de cada animal, sem exame de laboratório. Nele, só recebe vermífugo quem está anêmico. O resto do lote fica sem remédio, e os vermes que continuam sensíveis atrasam a resistência.' },
      { p: 'Na revisão do lote, o método fica assim:' },
      { ol: [
        'Prender o lote no curral, com calma.',
        'Olhar a cor da mucosa de cada animal.',
        'Vermifugar só os animais com sinal de anemia, com o produto que o veterinário indicar.',
        'Anotar o brinco ou a marca de quem recebeu o remédio.',
      ] },
      { p: 'A anotação conta porque, segundo a Embrapa, o animal que precisa de vermífugo repetidas vezes deve sair do rebanho. É a ficha que mostra quantas vezes cada um foi tratado.' },
    ] },
    { h2: 'Doenças, linfadenite e GTA na criação de ovinos', blocos: [
      { p: 'A **linfadenite caseosa** é uma doença contagiosa crônica que forma abscessos nos gânglios. Segundo a Embrapa, ela entra por ferida, castração, descorna e umbigo, e o controle depende de juntar vacina e medidas de higiene.' },
      { p: 'A Instrução Normativa 87/2004, da Secretaria de Defesa Agropecuária do Ministério da Agricultura, Pecuária e Abastecimento (MAPA), aprovou o regulamento técnico do Programa Nacional de Sanidade dos Caprinos e Ovinos (PNSCO). Pela norma, ovinos e caprinos só podem transitar acompanhados da **GTA** (Guia de Trânsito Animal), em veículo apropriado, limpo e desinfetado antes do embarque. O passo a passo está em [como emitir GTA](/como-emitir-gta).' },
      { p: 'A mesma norma obriga veterinário e proprietário a avisar o serviço oficial, na hora, de qualquer suspeita de doença de notificação compulsória. A lista dessas doenças está na Instrução Normativa 50/2013 do MAPA, segundo o IMA-MG (Instituto Mineiro de Agropecuária).' },
      { destaque: 'As vacinas e o vermífugo da ovelha são definidos pelo veterinário, conforme as doenças da sua região, e as exigências da GTA mudam de estado para estado. Este guia é informativo e não substitui o veterinário nem a defesa agropecuária do seu estado.' },
    ] },
    { h2: 'Reprodução: cobertura, prenhez e parição', blocos: [
      { p: 'Quem sabe a data da cobertura sabe quando separar as ovelhas prenhes e reforçar a comida. A Embrapa explica que o ultrassom dá diagnóstico preciso já no primeiro mês de gestação, e que saber da gestação de gêmeos ajuda a ajustar a comida da ovelha ao longo da prenhez.' },
      { p: 'Na prática, a ficha da matriz é o que mostra quem cria bem: data da cobertura, carneiro usado, data da parição, número de cordeiros e peso na desmama. Com essas datas anotadas, você enxerga a ovelha que falhou duas estações.' },
    ] },
    { h2: 'O que anotar na criação de ovinos', blocos: [
      { tabela: { colunas: ['O que anotar', 'Quando', 'Para que serve'], linhas: [
        ['Famacha', 'Na revisão do lote', 'Saber quem recebeu vermífugo'],
        ['Cobertura', 'Na monta', 'Prever a parição'],
        ['Parição', 'No dia', 'Quantos cordeiros cada ovelha deu e a mãe de cada um'],
        ['Pesagem', 'Nascimento, desmama e venda', 'Ganho de peso do cordeiro'],
        ['Vacina', 'No dia da aplicação', 'Reforço do ano seguinte'],
        ['Venda', 'No dia', 'Cordeiro, lã ou esterco, com o valor'],
      ], nota: 'Cada anotação com a data e o lote. É a data que mostra a parição prevista e o reforço da vacina.' } },
      { p: 'Quem ainda controla no caderno pode começar pela [planilha de gestão rural](/planilha-de-gestao-rural) e passar depois para o aplicativo.' },
    ] },
  ],
  noFinagro: { h2: 'A criação de ovinos no FINAGRO', itens: [
    'No app, a criação "Ovelhas e carneiros" é própria, de carne ou de lã. O rebanho se conta por lote, sem limite de cabeças, e a ficha por animal é opcional, com raças como Santa Inês, Morada Nova, Dorper e Texel.',
    'Os lotes, chamados de piquete, já trazem as categorias da ovelha: matrizes, reprodutores, cordeiros na cria, borregos e borregas, cordeiros de engorda e ovelhas de lã.',
    'No manejo sanitário, o app sugere o vermífugo pelo método Famacha, só para o animal anêmico, a vacina de clostridioses, a de linfadenite para o rebanho que já teve caso e a da raiva onde o estado exige.',
    'Na ovelha com ficha, a cobertura lançada mostra a data prevista da parição, cerca de cinco meses depois, calculada pelo prazo de gestação da espécie (reprodução a partir do plano Produtor).',
    'O app não emite a GTA (Guia de Trânsito Animal): ele guarda as guias que você emitiu, com a validade e o PDF. Nas receitas, a venda de ovelhas tem categoria própria, e lã e esterco entram em "Venda de Lã, Esterco e Outros".',
  ] },
  cta: { forte: 'Ovelhas, piquetes, vermífugo e vendas da criação no celular.', texto: 'Comece grátis: até 50 animais com ficha e lotes sem limite.' },
  faqTitulo: 'Perguntas sobre criação de ovinos',
  faq: [
    ['Quantos ovinos existem no Brasil?', 'Segundo a Pesquisa da Pecuária Municipal do IBGE (Instituto Brasileiro de Geografia e Estatística), eram 22,3 milhões de ovinos em 31 de dezembro de 2025, recorde da série. O Nordeste tem 75,8% do rebanho, e Bahia e Pernambuco são os dois maiores estados criadores.'],
    ['Qual a melhor raça de ovelha para carne?', 'Não há uma só. A Embrapa diz que nenhuma raça reúne todas as qualidades: a Santa Inês serve para carne em quase todo o país, a Morada Nova dá muitas crias no semiárido e a Dorper, de corte, é boa em cruzamento.'],
    ['O que é o método Famacha?', 'É o jeito, indicado pela Embrapa Caprinos e Ovinos, de vermifugar só o animal anêmico. Olha-se a cor da mucosa; quem não mostra anemia fica sem remédio, o que atrasa a resistência dos vermes. O produto e a dose ficam com o veterinário.'],
    ['Precisa de GTA para transportar ovelha?', 'Sim. Pela Instrução Normativa 87/2004 do Ministério da Agricultura, Pecuária e Abastecimento (MAPA), ovinos e caprinos só podem transitar acompanhados da GTA (Guia de Trânsito Animal). As demais exigências mudam de estado para estado.'],
    ['O que é a linfadenite caseosa?', 'É uma doença contagiosa crônica que forma abscessos nos gânglios. Segundo a Embrapa, ela entra por ferida, castração, descorna e umbigo, e o controle junta vacina e higiene no manejo.'],
  ],
  fontes: [
    { nome: 'IBGE (Instituto Brasileiro de Geografia e Estatística), Pesquisa da Pecuária Municipal 2025', url: PPM },
    { nome: 'Agência Embrapa, raça Morada Nova', url: MORADA },
    { nome: 'Agência Embrapa, raça Santa Inês', url: SANTA },
    { nome: 'Agência Embrapa, raça Dorper', url: DORPER },
    { nome: 'Agência Embrapa, origem e situação dos ovinos no Brasil', url: ORIGEM },
    { nome: 'Embrapa Caprinos e Ovinos, método Famacha', url: FAMACHA },
    { nome: 'Embrapa Caprinos e Ovinos, linfadenite caseosa', url: LINFA },
    { nome: 'Agência Embrapa, diagnóstico de prenhez em ovinos', url: PRENHEZ },
    { nome: 'MAPA (Ministério da Agricultura, Pecuária e Abastecimento), Instrução Normativa nº 87, de 10 de dezembro de 2004, do Programa Nacional de Sanidade dos Caprinos e Ovinos (PNSCO), cópia publicada pelo INDEA-MT (Instituto de Defesa Agropecuária de Mato Grosso)', url: IN87 },
    { nome: 'IMA-MG (Instituto Mineiro de Agropecuária), PNSCO em Minas Gerais', url: IMA },
  ],
  relacionados: ['criacao-de-caprinos', 'como-emitir-gta', 'planilha-de-gestao-rural'],
};
