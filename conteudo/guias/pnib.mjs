// Guia prático do PNIB. Consultas-alvo (estudo de demanda de 18/12/2026): "PNIB", "PNIB 2027", "brinco obrigatório bovino",
// "identificação individual de bovinos cronograma". Fonte: só o que se leu no gov.br em 18/12/2026 (página do PNIB, a
// apresentação do MAPA de novembro de 2025 que reproduz a Portaria SDA/MAPA nº 1.331 e o Plano Estratégico 2025-2032).
// O Diário Oficial (in.gov.br) recusa conexão do servidor de trabalho: a Portaria é citada pelo texto que o MAPA publicou.
// A página `rastreabilidade-bovina` (SISBOV e visão geral) liga para esta e esta liga para ela; nenhuma se funde.
const GOV_PNIB = 'https://www.gov.br/agricultura/pt-br/assuntos/sanidade-animal-e-vegetal/saude-animal/rastreabilidade-animal/pnib';
const GOV_APRES = 'https://www.gov.br/agricultura/pt-br/assuntos/camaras-setoriais-tematicas/documentos/camaras-setoriais/carne-bovina/2025/75a-ro-12-11-2025/pnib-atualizacao.pdf';
const GOV_PLANO = 'https://www.gov.br/agricultura/pt-br/assuntos/sanidade-animal-e-vegetal/saude-animal/rastreabilidade-animal/PNIBVersofinalsemassinaturas.pdf';

export const provas = [
  { afirmacao: 'a partir de 1º de janeiro de 2033 fica vedada a movimentação de bovino ou búfalo sem identificação individual e cadastro', trecho: 'Art. 7º A partir de 1º de janeiro de 2033, será vedada a movimentação, em território nacional, de qualquer bovino ou búfalo que não esteja individualmente identificado e cadastrado no sistema', url: GOV_APRES },
  { afirmacao: 'o cronograma está na Portaria SDA/MAPA nº 1.331, de 21 de julho de 2025, em quatro etapas', trecho: 'Portaria SDA/MAPA N° 1.331, 21 julho 2025 ● Cronograma de Implementação: ○ Quatro etapas', url: GOV_APRES },
  { afirmacao: 'Etapa 1 a partir de 01/08/2025 e Etapa 2 até 31/12/2026', trecho: 'Etapa 1 A partir de 01/08/2025 Etapa 2 Até 31/12/2026', url: GOV_APRES },
  { afirmacao: 'Etapa 3 de 01/01/2027 a 31/12/2029 e Etapa 4 de 01/01/2030 a 31/12/2032', trecho: 'Etapa 3 01/01/2027 a 31/12/2029 Etapa 4 01/01/2030 a 31/12/2032', url: GOV_APRES },
  { afirmacao: 'ao fim da Etapa 2 os estados ajustam seus sistemas', trecho: 'Ao fim da Etapa 2: • Estados devem ajustar seus sistemas informatizados', url: GOV_APRES, semNumero: 'o 2 é o número da etapa na apresentação' },
  { afirmacao: 'ao fim da Etapa 3 a identificação é obrigatória para animais em manejo de programa oficial de saúde animal e de protocolo privado homologado', trecho: 'Ao fim da Etapa 3: Identificação Individual Obrigatória de: • Animais submetidos a manejo relacionado a programas oficiais de saúde animal • Animais pertencentes a Protocolos Privados homologados pelo MAPA', url: GOV_APRES, semNumero: 'o 3 é o número da etapa na apresentação' },
  { afirmacao: 'ao fim da Etapa 4 a identificação é obrigatória para todos os animais que transitarem, antes da primeira movimentação', trecho: 'Ao fim da Etapa 4: Identificação Individual Obrigatória de: • Todos os animais que transitarem em todo o território nacional, independentemente do motivo • Identificação obrigatória antes da primeira movimentação', url: GOV_APRES, semNumero: 'o 4 é o número da etapa na apresentação' },
  { afirmacao: 'os estados podem antecipar o cronograma depois das etapas 1 e 2', trecho: 'Art. 8º Este cronograma poderá ser antecipado pelos OESAs dos estados, desde que as Etapas 1 e 2 estejam devidamente concluídas e implementadas', url: GOV_APRES },
  { afirmacao: 'a lei estadual pode somar exigências, até mais restritivas', trecho: 'poderão, de forma complementar, adicionar requisitos específicos de acordo com as necessidades locais, mesmo que de forma mais restritiva', url: GOV_APRES },
  { afirmacao: 'o número é ISO 076 de 15 dígitos e não se repete', trecho: 'Amarelo Pantone, entre 100 e 102C ISO 076 15 dígitos irrepetível', url: GOV_APRES },
  { afirmacao: 'na Etapa 3, de 01/01/2027 a 31/12/2029, começa a identificação individual', trecho: 'Na Etapa 3, que terá duração de 3 anos (01/01/2027 – 31/12/2029), inicia-se a identificação individual dos bovinos e búfalos', url: GOV_PLANO },
  { afirmacao: 'o Plano Estratégico inclui protocolo privado homologado ou não pelo Ministério', trecho: 'que forem incluídos em Protocolos Privados homologados, ou não, pelo Ministério da Agricultura', url: GOV_PLANO },
  { afirmacao: 'o Plano Estratégico (e não a Portaria) define manejo sanitário como a vacina contra brucelose do PNCEBT', trecho: 'entende-se como Manejo Sanitário a aplicação de vacinas contra Brucelose conforme estabelecido no Programa Nacional de Controle e Erradicação de Brucelose e Tuberculose Animal', url: GOV_PLANO },
  { afirmacao: 'a identificação deve ocorrer no máximo antes da primeira movimentação', trecho: 'A identificação individual de bovinos e búfalos deverá ocorrer, no máximo, antes da primeira movimentação', url: GOV_PLANO },
  { afirmacao: 'são quatro opções: brinco bandeira eletrônico, botton eletrônico, ou brinco e botton com um ou nenhum eletrônico', trecho: 'um Brinco auricular eletrônico do tipo bandeira padrão PNIB; ou um Botton auricular eletrônico padrão PNIB; ou um Brinco auricular do tipo bandeira padrão PNIB em uma das orelhas e um Botton auricular padrão PNIB, sendo pelo menos um dos dispositivos eletrônico', url: GOV_PLANO, semNumero: 'a página escreve as quatro opções por extenso' },
  { afirmacao: 'o elemento de identificação é amarelo Pantone de 100 a 102 C e inviolável', trecho: 'O elemento de identificação padrão PNIB será confeccionado na cor amarelo pantone, entre 100 e 102 C e deverá ser inviolável, impossibilitando a sua reutilização', url: GOV_PLANO },
  { afirmacao: 'o produtor pede a numeração na Base de Dados Central de graça', trecho: 'Poderão solicitar a numeração, diretamente na Base de Dados Central e de forma gratuita por ser gerada em base informatizada pública, os produtores rurais e os Centros de Distribuição', url: GOV_PLANO },
  { afirmacao: 'a base central guarda de cada animal espécie, sexo e nascimento em mês e ano', trecho: 'com relação aos animais devidamente identificados: espécie; sexo; data de nascimento (mês/ano)', url: GOV_PLANO },
  { afirmacao: 'o sistema atual é por lote e o PNIB propõe a identificação individual do nascimento ao abate', trecho: 'Frente às limitações do sistema atual, baseado em lotes, o PNIB propõe a identificação individual de animais, permitindo um monitoramento mais detalhado desde o nascimento até o abate', url: GOV_PNIB },
];

export default {
  slug: 'pnib',
  grupo: 'corte',
  tipo: 'guia',
  curto: 'PNIB, guia prático',
  resumo: 'O que o PNIB exige em 2027, 2030 e 2033 e o que fazer agora.',
  title: 'PNIB: o que muda em 2027, 2030 e 2033 para o seu gado',
  description: 'PNIB, guia prático: quem identifica o gado de 2027 a 2029, o que vale de 2030 a 2032, o brinco aceito e por que boi sem brinco não sai da fazenda em 2033.',
  h1: 'PNIB: guia prático do brinco obrigatório para bovinos e búfalos',
  pergunta: 'O que é o PNIB e quando o brinco passa a ser obrigatório?',
  resposta: 'O PNIB é o plano do Ministério da Agricultura que identifica cada bovino e búfalo com brinco ou botton amarelo de 15 dígitos. Em 2027 começa a identificação dos animais de programa oficial de saúde animal e de protocolo privado, que devem estar identificados até 31/12/2029; quem transita, até 31/12/2032. A partir de 2033, sem identificação não há movimentação.',
  tela: 'animais',
  atualizado: '2026-12-18',
  secoes: [
    { h2: 'O que acontece com o boi sem brinco em 2033?', blocos: [
      { p: 'Ele não sai da fazenda. A Portaria SDA/MAPA nº 1.331, de 21 de julho de 2025, diz no artigo 7º que, **a partir de 1º de janeiro de 2033**, fica vedada a movimentação em todo o país de qualquer bovino ou búfalo que não esteja identificado individualmente e cadastrado no sistema. Sem movimentação, o animal não vai para o frigorífico, para o leilão nem para a recria em outra propriedade.' },
      { p: 'Hoje o controle oficial é feito por lote, na GTA. O PNIB (Plano Nacional de Identificação Individual de Bovinos e Búfalos) troca isso pela ficha de cada animal, acompanhada do nascimento até o abate.' },
      { destaque: 'Quem deixa tudo para 2032 identifica de uma vez todo animal que precisa sair da fazenda. Quem começa em 2027 pelos animais da etapa 3 divide o trabalho em seis anos, de 2027 a 2032.' },
    ] },
    { h2: 'Quando cada etapa do PNIB começa?', blocos: [
      { p: 'O cronograma oficial tem quatro etapas. As datas abaixo são as da Portaria nº 1.331, como o Ministério da Agricultura apresentou em novembro de 2025.' },
      { tabela: { colunas: ['Etapa', 'Período', 'O que muda na fazenda'], linhas: [
        ['1', 'A partir de 01/08/2025', 'Nada no curral: o Ministério monta o sistema federal e a base central de dados'],
        ['2', 'Até 31/12/2026', 'Nada no curral: os estados ajustam os sistemas das defesas agropecuárias'],
        ['3', '01/01/2027 a 31/12/2029', 'Começa a identificação dos animais em manejo de programa oficial de saúde animal e em protocolo privado homologado; ao fim da etapa, todos eles identificados'],
        ['4', '01/01/2030 a 31/12/2032', 'Ao fim da etapa, todo animal que for transitar, por qualquer motivo, identificado antes da primeira movimentação'],
        ['Depois', 'A partir de 01/01/2033', 'Animal sem identificação e cadastro não pode ser movimentado'],
      ], nota: 'Fonte: Ministério da Agricultura, apresentação do PNIB de novembro de 2025 (Portaria SDA/MAPA nº 1.331) e Plano Estratégico 2025 a 2032, lidos no gov.br em 18/12/2026. O estado pode antecipar as datas e somar exigências: confira na defesa agropecuária do seu estado.' } },
    ] },
    { h2: 'Quem precisa identificar o gado em 2027?', blocos: [
      { p: 'Não é o rebanho inteiro, nem todo bezerro que nasce. Na etapa 3, de 2027 a 2029, **começa** a identificação individual dos animais que passam por manejo de programa oficial de saúde animal e dos que estão em protocolo privado homologado. A obrigação fica completa ao fim da etapa: até 31/12/2029, todos eles identificados.' },
      { p: 'A Portaria fala em programas oficiais de saúde animal. É o Plano Estratégico que define esse manejo sanitário como **a vacina contra brucelose** do PNCEBT (Programa Nacional de Controle e Erradicação de Brucelose e Tuberculose Animal) e que inclui protocolo privado homologado ou não pelo Ministério. Confira na defesa agropecuária do seu estado como ela vai aplicar.' },
      { p: 'Os outros animais entram na etapa 4, de 2030 a 2032: ao fim dela, até 31/12/2032, todo bovino ou búfalo que for transitar precisa estar identificado antes da primeira movimentação. A partir de 01/01/2033, sem identificação não há movimentação. Para o SISBOV e a visão geral do tema, leia o guia de [rastreabilidade bovina](/rastreabilidade-bovina).' },
    ] },
    { h2: 'Que brinco vale no PNIB?', blocos: [
      { p: 'O Plano Estratégico aceita quatro opções, e só elas, sempre no padrão PNIB:' },
      { ul: [
        'Um brinco do tipo bandeira eletrônico.',
        'Um botton eletrônico.',
        'Um brinco bandeira numa orelha e um botton na outra, com pelo menos um deles eletrônico.',
        'Um brinco bandeira numa orelha e um botton na outra, sem nenhum eletrônico.',
      ] },
      { p: 'O elemento é amarelo (Pantone 100 a 102 C), inviolável e não se reaproveita. O número segue o padrão ISO 076, com 15 dígitos, e não se repete. O produtor pede a numeração direto na Base Central de Dados, de graça; o preço do brinco depende do fornecedor. As especificações técnicas saem em ato próprio da Secretaria de Defesa Agropecuária: antes de comprar, peça ao fornecedor a prova de que o brinco é padrão PNIB.' },
    ] },
    { h2: 'O que a fazenda faz agora, ainda em 2026?', blocos: [
      { ol: [
        'Conte o rebanho por animal: a base central guarda de cada um a espécie, o sexo e o nascimento em mês e ano. Quem já tem isso anotado só copia.',
        'Liste as bezerras que serão vacinadas contra brucelose em 2027 e pergunte à defesa do seu estado se a identificação delas começa nessa vacina, como define o Plano Estratégico.',
        'Pergunte à defesa agropecuária do seu estado se ela vai antecipar o cronograma ou exigir algo a mais, como a Portaria permite.',
        'Peça orçamento de brinco padrão PNIB para o número de animais de cada ano, e não para o rebanho todo de uma vez.',
        'Mantenha a [declaração de rebanho](/declaracao-de-rebanho) e a [GTA](/como-emitir-gta) em dia: elas continuam valendo.',
      ] },
    ] },
    { h2: 'O que o FINAGRO faz e o que não faz no PNIB', blocos: [
      { p: 'O FINAGRO não é certificadora, não vende nem emite brinco, não lê brinco eletrônico e não envia dados à Base Central de Dados nem à defesa do seu estado. O cadastro oficial é feito pelo produtor, no sistema do governo.' },
      { p: 'O que o app faz é deixar pronto o que o cadastro pede: a ficha de cada animal com número do brinco, sexo, nascimento, peso e foto, as vacinas por animal ou por lote e as GTAs emitidas registradas. Quando o brinco chegar, o número entra na ficha que já existe.' },
      { destaque: 'Texto informativo, feito com a página do PNIB e os documentos do Ministério da Agricultura lidos no gov.br em 18/12/2026. O texto da Portaria no Diário Oficial não abriu para conferência; o cronograma vem da apresentação oficial que o reproduz. Regra muda por portaria: confirme com a defesa agropecuária e o veterinário.' },
    ] },
  ],
  noFinagro: { h2: 'O rebanho pronto para o cadastro do PNIB', itens: [
    'Ficha de cada animal com número do brinco, raça, sexo, nascimento, peso e foto.',
    'Vacinas registradas por animal ou por lote, com aviso de bezerras na idade da vacina de brucelose sem a vacina anotada.',
    'GTAs emitidas no sistema da defesa registradas no app, por fazenda, com a validade e o PDF da guia guardados.',
    'Relatório do rebanho em PDF e em planilha, no celular e no computador, até sem sinal no curral.',
  ] },
  cta: { forte: 'Cada animal com ficha antes de o brinco do PNIB chegar.', texto: '14 dias com tudo liberado, sem cartão. Depois, Grátis com 50 animais com ficha.' },
  faqTitulo: 'Perguntas sobre o PNIB',
  faq: [
    ['O brinco do PNIB é obrigatório a partir de quando?', 'Em 2027 começa a identificação dos animais em manejo de programa oficial de saúde animal e dos de protocolo privado homologado, que devem estar identificados até 31/12/2029. Todo animal que for transitar, até 31/12/2032. A partir de 1º de janeiro de 2033, bovino ou búfalo sem identificação e cadastro não pode ser movimentado.'],
    ['Em 2027 tenho que pôr brinco em todo bezerro que nascer?', 'Não pelo cronograma da Portaria nº 1.331. Em 2027 começa a identificação dos animais em manejo de programa oficial de saúde, que o Plano Estratégico define como a vacina contra brucelose, e dos de protocolo privado. O estado pode antecipar, então confira na defesa agropecuária.'],
    ['Qual brinco vale no PNIB?', 'Brinco bandeira eletrônico, botton eletrônico, ou brinco e botton juntos, um em cada orelha, com um eletrônico ou nenhum. Amarelo, inviolável, com número ISO 076 de 15 dígitos.'],
    ['Quanto custa a numeração do PNIB?', 'A numeração é pedida direto na Base Central de Dados e é gratuita, segundo o Plano Estratégico. O preço do brinco depende do fornecedor.'],
    ['O FINAGRO cadastra meus animais no PNIB?', 'Não. O FINAGRO não envia dados ao sistema oficial nem emite brinco. Ele guarda a ficha de cada animal, com brinco, sexo, nascimento, vacinas e GTAs, pronta para o cadastro.'],
  ],
  fontes: [
    { nome: 'Ministério da Agricultura, página do PNIB (lida em 18/12/2026)', url: GOV_PNIB },
    { nome: 'Ministério da Agricultura, PNIB: atualização, nov/2025, com a Portaria SDA/MAPA nº 1.331 (PDF)', url: GOV_APRES },
    { nome: 'Ministério da Agricultura, Plano Estratégico PNIB 2025 a 2032 (PDF)', url: GOV_PLANO },
  ],
  relacionados: ['rastreabilidade-bovina', 'calendario-de-vacinacao-bovina', 'como-emitir-gta'],
};
