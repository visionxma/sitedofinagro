// Consulta-alvo: "criação de caprinos", "criação de cabras", "cabra de leite", "raças de cabra" e
// "doença de cabra CAE" (guias por tipo de produtor, 19/12/2026).
// O app trata cabras e bodes como criação própria (espécie 'caprino' em src/core/criacoes.js, de carne ou
// de leite de cabra, contada por lote); as raças, as categorias do piquete, os 150 dias da parição prevista,
// o calendário sanitário e as carências do leite e do abate estão em src/core/especiesManejo.js; o leite
// de cabra entra em "Leite" (src/constants/categoriasFinanceiras.js), tudo em origin/no-ar. A Agência
// Embrapa não responde ao servidor: as páginas foram baixadas pelo Mac e ficam no cache do portão
// (scripts/.cache-fontes).
const PPM = 'https://biblioteca.ibge.gov.br/visualizacao/periodicos/84/ppm_2025_v53_br_informativo.pdf';
const SISAL = 'https://www.embrapa.br/web/agencia-de-informacao-tecnologica/territorios/territorio-sisal/atividades-economicas/criacoes/caprinocultura';
const LEILAO = 'https://www.embrapa.br/busca-de-noticias/-/noticia/18959177/criadores-adquirem-caprinos-e-ovinos-em-leilao-da-embrapa-em-sobral-ce';
const AG = 'https://www.embrapa.br/web/agencia-de-informacao-tecnologica/criacoes/ovinos-de-corte/producao/sanidade';
const FAMACHA = `${AG}/doencas-parasitarias/controle-parasitario/metodo-famacha`;
const CAE = `${AG}/doencas-virais/principais-doencas-virais/artrite-encefalite-caprina`;
const LINFA = `${AG}/doencas-bacterianas/linfadenite-caseosa`;
const IN87 = 'https://www.indea.mt.gov.br/documents/d/indea/in-87-2004-mapa-pdf';
const IMA = 'https://www.ima.mg.gov.br/defesa-animal/programas-sanitarios/pnsco-caprinos-e-ovinos';

export const provas = [
  { afirmacao: 'em 2025 o rebanho de caprinos bateu recorde na série histórica do IBGE', trecho: 'Em 2025, os efetivos de caprinos e o de ovinos alcançaram novos recordes na série histórica', url: PPM },
  { afirmacao: 'o rebanho de caprinos cresceu 1,2% e chegou a 13,5 milhões de animais em 2025', trecho: 'A criação de caprinos apresentou um aumento de 1,2%, resultando na marca de 13,5 milhões de animais', url: PPM },
  { afirmacao: 'o Nordeste tem 96,6% dos caprinos do país', trecho: 'A Região Nordeste, com 96,6% do total de caprinos e 75,8% de ovinos, foi a principal responsável pelo aumento nacional', url: PPM },
  { afirmacao: 'o Nordeste se destaca pela adaptação e pela múltipla aptidão dos rebanhos, para carne, leite e couro', trecho: 'o Nordeste se destaca na atividade devido à adaptabilidade e à múltipla aptidão desses rebanhos, com uma maior diversidade na alimentação, para produção de carne, leite e couro', url: PPM },
  { afirmacao: 'a Bahia tem 34,7% do rebanho caprino e Pernambuco 24,2%', trecho: 'a Bahia é responsável por 34,7% do rebanho caprino e 26,8% do rebanho ovino; enquanto 24,2% e 17,3% desses efetivos, nessa ordem, estão em Pernambuco', url: PPM },
  { afirmacao: 'o Piauí tem o terceiro maior rebanho caprino, com 15,5%', trecho: 'O terceiro maior rebanho caprino está no Piauí (15,5% do efetivo nacional)', url: PPM },
  { afirmacao: 'o Ceará tem o quarto maior rebanho caprino, com 8,2%', trecho: 'O Ceará detém o quarto maior rebanho para as duas espécies: 8,2% dos caprinos', url: PPM },
  { afirmacao: 'os municípios com mais caprinos são Casa Nova, Juazeiro, Floresta, Curaçá e Petrolina', trecho: 'os maiores efetivos de caprinos estão localizados em Casa Nova (Bahia), Juazeiro (Bahia), Floresta (Pernambuco), Curaçá (Bahia) e Petrolina (Pernambuco)', url: PPM },
  { afirmacao: 'no Território do Sisal a cabra é criada sobretudo por agricultores familiares, com a vegetação da caatinga', trecho: 'Esses animais são criados em sua maioria por agricultores familiares como forma de complementação da renda familiar, utilizando como alimentação basicamente a vegetação nativa da caatinga', url: SISAL },
  { afirmacao: 'a maioria do rebanho é sem raça definida, com traços de anglo-nubiana, mambrina e canindé', trecho: 'A maioria do rebanho é formado por animais sem raça definida – SRD, porém com traços de raças como anglo nubiana, manbrina, canindé', url: SISAL },
  { afirmacao: 'onde se produz leite de cabra há mestiças de Saanen, Parda Alpina e Toggenburg', trecho: 'Nos municípios produtores de leite de cabra, são encontrados animais mestiços de saanen, parda alpina e toggemburg', url: SISAL },
  { afirmacao: 'reprodutores Boer estão melhorando o rendimento de carcaça', trecho: 'os pecuaristas de maior poder aquisitivo tem adquirido reprodutores da raça bôer, com isso, aos poucos os animais oriundos desses planteis estão melhorando em termos de rendimento de carcaça', url: SISAL },
  { afirmacao: 'na seca, cabritos desmamados e matrizes prenhes vão para área cercada com resto de cultura ou forragem cultivada', trecho: 'No período mais seco, algumas categorias animais como cabritos recém desmamados ou matrizes prenhes, por exemplo, são postas em áreas cercadas, aproveitando restos de cultivo ou utilizando forragem cultivada', url: SISAL },
  { afirmacao: 'a Embrapa Caprinos e Ovinos leiloou cabras Saanen, Anglo Nubiana, Moxotó e Canindé em Sobral', trecho: 'entre caprinos das raças Saanen, Anglo Nubiana, Moxotó e Canindé e ovinos das raças Santa Inês, Somalis e Morada Nova', url: LEILAO },
  { afirmacao: 'o controle de verminose vale para os pequenos ruminantes', trecho: 'O esquema estratégico preconizado para o controle de verminose em pequenos ruminantes, vem proporcionando excelentes resultados', url: FAMACHA },
  { afirmacao: 'o mesmo esquema de vermífugo usado por mais de cinco anos pode deixar os vermes resistentes', trecho: 'quando utilizado por período prolongado (mais de cinco anos), toda a população de parasitos, poderá se tornar resistente', url: FAMACHA },
  { afirmacao: 'no Famacha só recebe vermífugo o animal com anemia', trecho: 'Neste método recebem tratamento anti-helmíntico apenas os animais que apresentam anemia clínica', url: FAMACHA },
  { afirmacao: 'o Famacha reduz o resíduo de remédio no leite e na carne', trecho: 'reduz a contaminação por resíduos químicos no leite, na carne e no meio ambiente', url: FAMACHA },
  { afirmacao: 'a CAE é infecciosa, crônica e comum nos rebanhos do país', trecho: 'A artrite encefalite caprina (CAE) é uma enfermidade infecciosa, degenerativa, crônica e de alta prevalência nos rebanhos nacionais', url: CAE },
  { afirmacao: 'a CAE derruba a produção de leite e a vida útil da cabra', trecho: 'incluindo queda na produção de leite, diminuição da vida útil, aumento da mortalidade e desvalorização do rebanho e dos seus produtos', url: CAE },
  { afirmacao: 'a CAE passa pelo colostro e pelo leite de cabra infectada', trecho: 'pela ingestão de colostro e leite de cabras infectadas e mais recentemente foi comprovada a transmissão sexual', url: CAE },
  { afirmacao: 'a CAE não tem tratamento e se controla pela prevenção', trecho: 'Não existe tratamento, as medidas profiláticas são consideradas extremamente importantes para que se tenha um bom controle da doença', url: CAE },
  { afirmacao: 'separar o cabrito da mãe positiva ao nascer e dar colostro e leite tratados pelo calor reduz a CAE', trecho: 'separar os cabritos das mães positivas logo após o nascimento e a esses fornecer colostro e leite termicamente tratados', url: CAE },
  { afirmacao: 'exame sorológico de rotina e limpeza periódica das instalações ajudam a controlar a CAE', trecho: 'Exames sorológicos de rotina nos animais, realizar limpeza periódica das instalações', url: CAE },
  { afirmacao: 'cabra negativa deve ser coberta por bode também negativo', trecho: 'cabras soronegativas serem cobertas por bodes também soronegativos, pode reduzir a ocorrência de soroconversão', url: CAE },
  { afirmacao: 'a linfadenite caseosa é uma doença contagiosa crônica que forma abscessos', trecho: 'Doença infecciosa e contagiosa crônica com distribuição mundial causada pela bactéria Corynebacterium pseudotuberculosis , caracterizada por aumento e formação de abscessos nos linfonodos', url: LINFA },
  { afirmacao: 'a linfadenite derruba carne e leite e desvaloriza a pele', trecho: 'O animal apresenta debilidade geral, diminuição de carne e leite, desvalorização na pele, transtornos reprodutivos', url: LINFA },
  { afirmacao: 'caprinos só transitam acompanhados da GTA', trecho: 'Caprinos e ovinos só poderão transitar quando acompanhados da GTA, observadas as exigências normativas vigentes', url: IN87 },
  { afirmacao: 'o transporte é em veículo apropriado, limpo e desinfetado', trecho: 'Caprinos e ovinos deverão ser transportados em veículos apropriados, limpos e desinfectados antes do embarque', url: IN87 },
  { afirmacao: 'veterinários e proprietários são obrigados a avisar o serviço oficial de suspeita de doença de notificação compulsória', trecho: 'médicos veterinários, públicos ou privados, proprietários ou seus prepostos obrigam-se a informar, imediatamente, ao Serviço Oficial, qualquer suspeita de doenças de caprinos e ovinos de notificação compulsória', url: IN87 },
  { afirmacao: 'o PNSCO visa prevenir, controlar e erradicar as principais doenças de ovinos e caprinos', trecho: 'visa a prevenção, o controle e a erradicação das principais doenças que acometem os ovinos e os caprinos', url: IMA },
];

export default {
  slug: 'criacao-de-caprinos',
  grupo: 'criacoes',
  tipo: 'guia',
  curto: 'Criação de caprinos',
  resumo: 'Raças de leite e de carne, CAE, Famacha, GTA e anotação.',
  title: 'Criação de caprinos: raças, leite de cabra e sanidade',
  description: 'Criação de caprinos no Brasil: rebanho de 2025 pelo IBGE, raças de leite e de carne, CAE no leite de cabra, vermífugo pelo Famacha, GTA e o que anotar no lote.',
  h1: 'Criação de caprinos: raças, leite de cabra, doenças e o que a lei pede',
  pergunta: 'Como funciona a criação de caprinos no Brasil?',
  resposta: 'Em 2025, segundo a Pesquisa da Pecuária Municipal do IBGE (Instituto Brasileiro de Geografia e Estatística), o Brasil tinha 13,5 milhões de caprinos, 96,6% no Nordeste. A cabra dá carne, leite e couro. No leite aparecem mestiças de Saanen; na carne, bodes Boer. Controle a verminose pelo método Famacha e tire a GTA (Guia de Trânsito Animal) para transportar.',
  tela: 'lotes',
  atualizado: '2026-12-19',
  secoes: [
    { h2: 'Quantas cabras existem e onde se criam', blocos: [
      { p: 'A Pesquisa da Pecuária Municipal do IBGE, com dados de 31 de dezembro de 2025, contou **13,5 milhões de caprinos** no Brasil, recorde da série histórica. O rebanho cresceu 1,2% sobre 2024.' },
      { p: 'A criação de caprinos é quase toda nordestina: 96,6% das cabras do país estão no Nordeste. A Bahia tem 34,7% do rebanho, Pernambuco 24,2%, o Piauí 15,5% e o Ceará 8,2%. Os municípios com mais cabras são Casa Nova, Juazeiro e Curaçá, na Bahia, e Floresta e Petrolina, em Pernambuco.' },
      { p: 'O IBGE explica a força do Nordeste pela adaptação e pela múltipla aptidão desses rebanhos, que comem de tudo e dão carne, leite e couro.' },
    ] },
    { h2: 'Como a cabra é criada no sertão', blocos: [
      { p: 'A Embrapa descreve a caprinocultura do Território do Sisal, na Bahia, como criação sobretudo de agricultores familiares, para completar a renda, com a cabra comendo basicamente a vegetação nativa da caatinga. A criação é quase toda extensiva, muitas vezes em fundo de pasto, área de uso coletivo.' },
      { p: 'Na seca, segundo a mesma página, cabritos recém-desmamados e matrizes prenhes vão para áreas cercadas, com resto de cultura ou forragem plantada. É nesse aperto que a anotação de quem está prenhe e de quem desmamou separa o lote certo.' },
    ] },
    { h2: 'Raças de cabra para leite e para carne', blocos: [
      { p: 'No Território do Sisal, a maior parte do rebanho é **sem raça definida (SRD)**, com traços de Anglo-Nubiana, Mambrina e Canindé, raças típicas do Nordeste. A escolha da raça depende do que a cabra vai produzir.' },
      { tabela: { colunas: ['Objetivo', 'Raças citadas pela Embrapa', 'O que a Embrapa observa'], linhas: [
        ['Leite', 'Saanen, Parda Alpina e Toggenburg', 'Mestiças nos municípios de leite de cabra'],
        ['Carne', 'Boer', 'Reprodutores melhorando a carcaça'],
        ['Rebanho do sertão', 'Anglo-Nubiana, Mambrina, Canindé e SRD', 'Base do rebanho do Território do Sisal'],
      ], nota: 'Agência Embrapa de Informação Tecnológica, Território do Sisal, caprinocultura.' } },
      { p: 'A Embrapa Caprinos e Ovinos, em Sobral (CE), também trabalha com as raças Saanen, Anglo-Nubiana, Moxotó e Canindé, que a unidade já vendeu em leilão a criadores.' },
    ] },
    { h2: 'CAE e linfadenite: as doenças que derrubam o leite', blocos: [
      { p: 'A **artrite encefalite caprina (CAE)** é uma doença infecciosa e crônica, comum nos rebanhos do país, segundo a Embrapa Caprinos e Ovinos. Ela derruba a produção de leite, encurta a vida útil da cabra e desvaloriza o rebanho. Passa pelo colostro e pelo leite de cabra infectada, e não tem tratamento.' },
      { ul: [
        'Separe o cabrito da mãe positiva logo ao nascer e dê colostro e leite tratados pelo calor.',
        'Cubra cabra negativa só com bode também negativo.',
        'Faça exame de sangue de rotina no rebanho e limpe as instalações de tempos em tempos.',
      ] },
      { p: 'A **linfadenite caseosa** é outra doença contagiosa crônica: forma abscessos nos gânglios, diminui a carne e o leite e desvaloriza a pele.' },
    ] },
    { h2: 'Verminose, GTA e o programa de sanidade', blocos: [
      { p: 'O controle de verme da cabra segue o dos outros pequenos ruminantes. A Embrapa alerta que o mesmo esquema de vermífugo usado por mais de cinco anos pode deixar toda a população de vermes resistente. No **método Famacha**, só recebe remédio o animal com anemia, vista pela cor da mucosa do olho. Isso também reduz o resíduo de remédio no leite e na carne.' },
      { p: 'A Instrução Normativa 87/2004 do Ministério da Agricultura (MAPA) criou o regulamento do Programa Nacional de Sanidade dos Caprinos e Ovinos (PNSCO). Pela norma, caprinos e ovinos só podem transitar acompanhados da **GTA** (Guia de Trânsito Animal), em veículo apropriado, limpo e desinfetado. A mesma norma obriga veterinário e proprietário a avisar o serviço oficial de qualquer suspeita de doença de notificação compulsória. O passo a passo da guia está em [como emitir GTA](/como-emitir-gta).' },
      { destaque: 'As vacinas, os exames e o vermífugo da cabra são definidos pelo veterinário, conforme as doenças da sua região, e as exigências da GTA mudam de estado para estado. Este guia é informativo e não substitui o veterinário nem a defesa agropecuária do seu estado.' },
    ] },
    { h2: 'O que anotar na criação de caprinos', blocos: [
      { tabela: { colunas: ['O que anotar', 'Quando', 'Para que serve'], linhas: [
        ['Parição', 'No dia', 'Mãe de cada cabrito, para a CAE'],
        ['Exame de CAE', 'Quando o veterinário pedir', 'Separar mães positivas'],
        ['Famacha', 'Na revisão do lote', 'Saber quem recebeu vermífugo'],
        ['Ordenha', 'Diária ou por controle', 'Litros por cabra e por mês'],
        ['Remédio', 'No dia da aplicação', 'Carência do leite e do abate'],
        ['Venda', 'No dia', 'Leite, queijo ou animal, com o valor'],
      ], nota: 'Cada anotação com a data e o lote. É a data que mostra quando o leite volta a ser vendido depois do remédio.' } },
      { p: 'Para medir se o leite de cabra paga a conta, o [controle leiteiro](/controle-leiteiro) mostra como anotar a ordenha por animal.' },
    ] },
  ],
  noFinagro: { h2: 'A criação de caprinos no FINAGRO', itens: [
    'Cabras e bodes é uma criação própria no app, de carne ou de leite de cabra. O rebanho se conta por lote, sem limite de cabeças, e a ficha por animal é opcional, com raças como Saanen, Parda Alpina, Anglo-Nubiana, Boer, Moxotó e Canindé.',
    'Os lotes, chamados de piquete, já trazem as categorias da cabra: matrizes, cabras em leite, reprodutores, cabritos na cria, recria e engorda.',
    'Quem cria cabra de leite lança a produção de leite no app. Leite, queijo e venda de cabras entram nas receitas, cada um com a sua categoria.',
    'No manejo sanitário, o app sugere o vermífugo pelo Famacha, as vacinas de clostridioses e de linfadenite como recomendadas e a da raiva onde o estado exige, com a carência do leite e a do abate de cada remédio.',
    'Na cabra com ficha, a cobertura lançada mostra a parição prevista, contada em 150 dias (reprodução a partir do plano Produtor). O app não emite GTA: guarda as guias que você emitiu, com a validade e o PDF.',
  ] },
  cta: { forte: 'Cabras, ordenha, vermífugo e vendas da criação no celular.', texto: 'Comece grátis: até 50 animais com ficha e lotes sem limite.' },
  faqTitulo: 'Perguntas sobre criação de caprinos',
  faq: [
    ['Quantas cabras existem no Brasil?', 'Segundo a Pesquisa da Pecuária Municipal do IBGE, eram 13,5 milhões de caprinos em 2025, recorde da série. O Nordeste tem 96,6% do rebanho; Bahia, Pernambuco e Piauí são os três maiores estados criadores.'],
    ['Qual a melhor raça de cabra para leite?', 'A Embrapa encontra mestiças de Saanen, Parda Alpina e Toggenburg nos municípios que produzem leite de cabra. Para carne, cita os reprodutores Boer, que vêm melhorando o rendimento de carcaça dos rebanhos.'],
    ['O que é a CAE em cabra?', 'É a artrite encefalite caprina, doença infecciosa e crônica que, segundo a Embrapa, derruba o leite e a vida útil da cabra. Passa pelo colostro e pelo leite de cabra infectada e não tem tratamento; o controle é pela prevenção.'],
    ['Precisa de GTA para transportar cabra?', 'Sim. Pela Instrução Normativa 87/2004 do Ministério da Agricultura (MAPA), caprinos e ovinos só podem transitar acompanhados da GTA (Guia de Trânsito Animal). As demais exigências mudam de estado para estado.'],
    ['Como vermifugar cabras sem criar resistência?', 'A Embrapa recomenda o método Famacha: só recebe vermífugo o animal com anemia, vista pela cor da mucosa do olho. O resto do lote fica sem remédio, o que atrasa a resistência dos vermes e reduz o resíduo no leite.'],
  ],
  fontes: [
    { nome: 'IBGE, Pesquisa da Pecuária Municipal 2025', url: PPM },
    { nome: 'Agência Embrapa, caprinocultura no Território do Sisal', url: SISAL },
    { nome: 'Embrapa, leilão de caprinos e ovinos em Sobral (CE)', url: LEILAO },
    { nome: 'Embrapa Caprinos e Ovinos, método Famacha', url: FAMACHA },
    { nome: 'Embrapa Caprinos e Ovinos, artrite encefalite caprina (CAE)', url: CAE },
    { nome: 'Embrapa Caprinos e Ovinos, linfadenite caseosa', url: LINFA },
    { nome: 'MAPA, Instrução Normativa nº 87, de 10 de dezembro de 2004 (PNSCO), cópia do INDEA-MT', url: IN87 },
    { nome: 'IMA-MG, Programa Nacional de Sanidade dos Caprinos e Ovinos', url: IMA },
  ],
  relacionados: ['criacao-de-ovinos', 'controle-leiteiro', 'como-emitir-gta'],
};
