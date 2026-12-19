// Consulta-alvo: "criação de caprinos", "criação de cabras", "cabra de leite", "raças de cabra" e
// "doença de cabra CAE" (guias por tipo de produtor, 19/12/2026).
// O app trata cabras e bodes como criação própria (espécie 'caprino' em src/core/criacoes.js, de carne ou
// de leite de cabra, contada por lote); as raças, as categorias do piquete, os 150 dias da parição prevista,
// o calendário sanitário e as carências do leite e do abate estão em src/core/especiesManejo.js; o leite
// de cabra entra em "Leite" (src/constants/categoriasFinanceiras.js), tudo em origin/no-ar. A Agência
// Embrapa não responde ao servidor: as páginas foram baixadas pelo Mac e ficam no cache do portão
// (scripts/.cache-fontes).
// Consertos da leitura independente (19/12/2026, revisao-guias-ovinos-caprinos-1912.md): a carência é digitada
// pelo produtor em cada aplicação (especiesManejo.js:1022-1026) e o app mostra o dia da liberação
// (especiesManejo.js:1368, SanitarioFormScreen.js:203-209), não traz a carência de cada remédio; a vacina de
// linfadenite só aparece para rebanho com caso (especiesManejo.js:863-867); raças e leite ficam no Território do
// Sisal, como a fonte diz; os 150 dias saíram do texto (nenhuma fonte no cache traz o número).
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
  { afirmacao: 'o esquema estratégico de controle de verminose é o dos pequenos ruminantes, cabra incluída', trecho: 'O esquema estratégico preconizado para o controle de verminose em pequenos ruminantes, vem proporcionando excelentes resultados', url: FAMACHA },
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
  { afirmacao: 'a IN 87/2004 aprovou o regulamento técnico do PNSCO', trecho: 'Aprovar o REGULAMENTO TÉCNICO DO PROGRAMA NACIONAL DE SANIDADE DOS CAPRINOS E OVINOS', url: IN87 },
  { afirmacao: 'quem assina a IN 87/2004 é o secretário de Defesa Agropecuária do MAPA', trecho: 'O SECRETÁRIO DE DEFESA AGROPECUÁRIA, DO MINISTÉRIO DA AGRICULTURA, PECUÁRIA E ABASTECIMENTO', url: IN87 },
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
  resumo: 'Raças, leite de cabra, doenças, verme e o que anotar.',
  title: 'Criação de caprinos: raças, leite de cabra e sanidade',
  description: 'Criação de caprinos no Brasil: rebanho de 2025, raças de leite e de carne, artrite encefalite caprina, verminose, guia de trânsito e o que anotar no lote.',
  h1: 'Criação de caprinos: raças, leite de cabra, doenças e o que a lei pede',
  pergunta: 'Como funciona a criação de caprinos no Brasil?',
  resposta: 'A Pesquisa da Pecuária Municipal contou 13,5 milhões de caprinos em 31 de dezembro de 2025, 96,6% no Nordeste. No Território do Sisal, na Bahia, a Embrapa encontra mestiças de Saanen no leite e reprodutores Boer na carne. Para o verme, ela descreve o método Famacha, que trata só o animal anêmico; para transportar, a GTA (Guia de Trânsito Animal).',
  tela: 'lotes',
  atualizado: '2026-12-19',
  secoes: [
    { h2: 'Quantas cabras existem e onde se criam', blocos: [
      { p: '**13,5 milhões de caprinos**: foi o que o IBGE (Instituto Brasileiro de Geografia e Estatística) contou no Brasil na Pesquisa da Pecuária Municipal, com 31 de dezembro de 2025 como data de referência. É o maior número da série histórica, 1,2% acima de 2024.' },
      { p: 'A criação de caprinos é quase toda nordestina: 96,6% das cabras do país estão no Nordeste. A Bahia tem 34,7% do rebanho, Pernambuco 24,2%, o Piauí 15,5% e o Ceará 8,2%. Os municípios com mais cabras são Casa Nova, Juazeiro e Curaçá, na Bahia, e Floresta e Petrolina, em Pernambuco.' },
      { p: 'Para o IBGE, a cabra vai bem no Nordeste porque o rebanho se adapta, tem maior diversidade na alimentação e serve a mais de um fim: carne, leite e couro.' },
    ] },
    { h2: 'Como a cabra é criada na caatinga', blocos: [
      { p: 'A Embrapa descreve a caprinocultura do Território do Sisal, na Bahia, como criação sobretudo de agricultores familiares, para completar a renda, com a cabra comendo basicamente a vegetação nativa da caatinga. A criação é quase toda extensiva, muitas vezes em fundo de pasto, área de uso coletivo.' },
      { p: 'Na seca, segundo a mesma página, cabritos recém-desmamados e matrizes prenhes vão para áreas cercadas, com resto de cultura ou forragem plantada. Para fazer essa separação, o criador precisa saber quem está prenhe e quem já desmamou.' },
    ] },
    { h2: 'Raças de cabra para leite e para carne', blocos: [
      { p: 'No Território do Sisal, a maior parte do rebanho é **sem raça definida (SRD)**, com traços de Anglo-Nubiana, Mambrina e Canindé. A escolha da raça depende do que a cabra vai produzir.' },
      { tabela: { colunas: ['Objetivo', 'Raças citadas pela Embrapa', 'O que a Embrapa observa'], linhas: [
        ['Leite', 'Saanen, Parda Alpina e Toggenburg', 'Mestiças nos municípios de leite de cabra'],
        ['Carne', 'Boer', 'Reprodutores melhorando a carcaça'],
        ['Rebanho da caatinga', 'Anglo-Nubiana, Mambrina, Canindé e SRD', 'Base do rebanho do Território do Sisal'],
      ], nota: 'Agência Embrapa de Informação Tecnológica, Território do Sisal, caprinocultura.' } },
      { p: 'A Embrapa Caprinos e Ovinos, em Sobral, no Ceará, também trabalha com as raças Saanen, Anglo-Nubiana, Moxotó e Canindé, que a unidade já vendeu em leilão a criadores.' },
    ] },
    { h2: 'CAE e linfadenite: as doenças que derrubam o leite', blocos: [
      { p: 'A **artrite encefalite caprina (CAE)** é uma doença infecciosa e crônica, comum nos rebanhos do país, segundo a Embrapa Caprinos e Ovinos. Ela derruba a produção de leite, encurta a vida útil da cabra e desvaloriza o rebanho. Passa pelo colostro e pelo leite de cabra infectada, e não tem tratamento.' },
      { p: 'A Embrapa indica:' },
      { ul: [
        'Separar o cabrito da mãe positiva logo ao nascer e dar a ele colostro e leite tratados pelo calor.',
        'Cobrir cabra negativa com bode também negativo.',
        'Fazer exame de sangue de rotina no rebanho e limpar as instalações de tempos em tempos.',
      ] },
      { p: 'A **linfadenite caseosa** é outra doença contagiosa crônica: forma abscessos nos gânglios, diminui a carne e o leite e desvaloriza a pele.' },
    ] },
    { h2: 'Verminose, GTA e o programa de sanidade', blocos: [
      { p: 'O controle de verme da cabra segue o mesmo esquema dos outros pequenos ruminantes. A Embrapa alerta que esse esquema, usado por mais de cinco anos, pode deixar toda a população de vermes resistente. Para atrasar a resistência, ela descreve o **método Famacha**: só recebe remédio o animal com anemia, vista pela cor da mucosa. A mesma página diz que isso reduz o resíduo de remédio no leite e na carne.' },
      { p: 'Cabrito levado à feira, matriz de leite vendida a outro criador, bode comprado para a monta: todo caprino em trânsito viaja com a **GTA** (Guia de Trânsito Animal). A exigência é federal e está no regulamento técnico do PNSCO (Programa Nacional de Sanidade dos Caprinos e Ovinos), que a Secretaria de Defesa Agropecuária do MAPA (Ministério da Agricultura, Pecuária e Abastecimento) aprovou em 2004, pela Instrução Normativa 87. O caminhão tem de ser apropriado e estar limpo e desinfetado antes do embarque. Se aparecer suspeita de doença de notificação compulsória no capril, o dono e o veterinário são obrigados a avisar o serviço oficial na hora. Para tirar a guia, veja [como emitir GTA](/como-emitir-gta).' },
      { destaque: 'Exame de CAE, vacina e vermífugo da cabra quem decide é o veterinário, de acordo com as doenças da região, e a GTA tem regras que variam por estado. O texto serve de informação e não toma o lugar do veterinário nem da defesa agropecuária estadual.' },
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
    'No app, a criação "Cabras e bodes" é própria, de carne ou de leite de cabra. O rebanho se conta por lote, sem limite de cabeças, e a ficha por animal é opcional, com raças como Saanen, Parda Alpina, Anglo-Nubiana, Boer, Moxotó e Canindé.',
    'Os lotes, chamados de piquete, já trazem as categorias da cabra: matrizes, cabras em leite, reprodutores, cabritos na cria, recria e engorda.',
    'Quem cria cabra de leite lança a produção de leite no app. Leite, queijo e venda de cabras entram nas receitas, cada um com a sua categoria.',
    'Para a sanidade, o app já traz como sugestão o método Famacha, para vermifugar só a cabra anêmica, a vacina de clostridioses, a de linfadenite se o capril já teve caso e a da raiva onde o estado obriga. Você digita a carência do leite e a do abate de cada aplicação, e o app diz o dia em que o leite volta ao laticínio e o animal pode ir ao abate.',
    'Com a cabra fichada, lançar a cobertura já dá o dia esperado do parto, perto de cinco meses depois, pela duração da gestação de cabra que o app usa (reprodução a partir do plano Produtor). A GTA (Guia de Trânsito Animal) não sai do app: ele arquiva a guia emitida no órgão do estado, com a validade e o PDF.',
  ] },
  cta: { forte: 'Cabras, ordenha, vermífugo e vendas da criação no celular.', texto: 'Comece grátis: até 50 animais com ficha e lotes sem limite.' },
  faqTitulo: 'Perguntas sobre criação de caprinos',
  faq: [
    ['Quantas cabras existem no Brasil?', 'Eram 13,5 milhões em 31 de dezembro de 2025, o maior rebanho da série, pela Pesquisa da Pecuária Municipal do IBGE (Instituto Brasileiro de Geografia e Estatística). Quase todas estão no Nordeste (96,6%); Bahia, Pernambuco e Piauí lideram.'],
    ['Qual a melhor raça de cabra para leite?', 'No Território do Sisal, na Bahia, a Embrapa encontra mestiças de Saanen, Parda Alpina e Toggenburg nos municípios de leite de cabra. Para carne, cita os reprodutores Boer, que vêm melhorando o rendimento de carcaça dos rebanhos de lá.'],
    ['O que é a CAE em cabra?', 'É a artrite encefalite caprina, doença infecciosa e crônica que, segundo a Embrapa, derruba o leite e a vida útil da cabra. Passa pelo colostro e pelo leite de cabra infectada e não tem tratamento; o controle é pela prevenção.'],
    ['Preciso de GTA para vender cabrito ou levar cabra à feira?', 'Sim. A GTA (Guia de Trânsito Animal) acompanha todo caprino em trânsito, seja cabrito vendido, matriz de leite ou bode reprodutor. A regra está na Instrução Normativa 87/2004 do MAPA (Ministério da Agricultura, Pecuária e Abastecimento), e cada estado acrescenta as próprias exigências.'],
    ['Como vermifugar cabras sem criar resistência?', 'A Embrapa Caprinos e Ovinos, na página sobre verme em pequenos ruminantes, descreve o método Famacha: vermífugo só para o animal anêmico, reconhecido pela cor da mucosa. Os vermes dos animais sem remédio continuam sensíveis, a resistência demora a aparecer e sobra menos resíduo no leite. Produto e dose quem escolhe é o veterinário.'],
  ],
  fontes: [
    { nome: 'IBGE (Instituto Brasileiro de Geografia e Estatística), Pesquisa da Pecuária Municipal 2025', url: PPM },
    { nome: 'Agência Embrapa, caprinocultura no Território do Sisal', url: SISAL },
    { nome: 'Embrapa, leilão de caprinos e ovinos em Sobral, no Ceará', url: LEILAO },
    { nome: 'Embrapa Caprinos e Ovinos, método Famacha', url: FAMACHA },
    { nome: 'Embrapa Caprinos e Ovinos, artrite encefalite caprina (CAE)', url: CAE },
    { nome: 'Embrapa Caprinos e Ovinos, linfadenite caseosa', url: LINFA },
    { nome: 'Instrução Normativa nº 87/2004 do MAPA (Ministério da Agricultura, Pecuária e Abastecimento), regulamento do PNSCO (Programa Nacional de Sanidade dos Caprinos e Ovinos), na cópia do INDEA-MT (Instituto de Defesa Agropecuária de Mato Grosso)', url: IN87 },
    { nome: 'IMA-MG (Instituto Mineiro de Agropecuária), PNSCO em Minas Gerais', url: IMA },
  ],
  relacionados: ['criacao-de-ovinos', 'controle-leiteiro', 'como-emitir-gta'],
};
