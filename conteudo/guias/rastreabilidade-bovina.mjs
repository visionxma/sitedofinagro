// Consultas-alvo: "rastreabilidade bovina", "sisbov", "identificação individual de bovinos", "brinco de rastreabilidade", "PNIB"
// (colheita de 08/10/2026). As páginas do Ministério da Agricultura com o texto do plano (PDF e notícia) exigem login no gov.br
// e não abrem para conferência; o cronograma vai com o texto das defesas estaduais que o publicaram (RS e PR) e a página
// do Iagro (MS) sobre o SISBOV (a Adapar, PR, saiu em 18/12/2026: a notícia trazia o cronograma antigo).
// Sem fonte aberta, a afirmação saiu.
// 18/12/2026: o gov.br abriu (apresentação do MAPA de nov/2025 com a Portaria SDA/MAPA nº 1.331). A frase "em 2027 começa
// pelos nascidos" (Adapar, plano de 2024) saiu: pela Portaria, 2027 a 2029 é a vez dos animais em manejo de programa oficial
// de saúde (vacina de brucelose) e de protocolo privado. O detalhe do cronograma mora no guia `pnib`, ligado daqui.
// Revisão de 18/12/2026: em 2027 a identificação COMEÇA; a obrigação fica completa ao fim de cada etapa (31/12/2029 e
// 31/12/2032). A vacina de brucelose é definição do Plano Estratégico, não da Portaria. GTA: o app não avisa mais o
// vencimento desde 05/12/2026 (conferido no código do app em 18/12/2026); guarda a validade e o PDF da guia.
const MS_RASTRO = 'https://www.iagro.ms.gov.br/programas-e-projetos/programa-nacional-de-rastreabilidade-animal/';
const MAPA_SISBOV = 'https://www.gov.br/agricultura/pt-br/assuntos/sanidade-animal-e-vegetal/saude-animal/cgtqa/dpc/sisbov';
const GOV_PNIB = 'https://www.gov.br/agricultura/pt-br/assuntos/sanidade-animal-e-vegetal/saude-animal/rastreabilidade-animal/pnib';
const GOV_PLANO = 'https://www.gov.br/agricultura/pt-br/assuntos/sanidade-animal-e-vegetal/saude-animal/rastreabilidade-animal/PNIBVersofinalsemassinaturas.pdf';
const RS_PNIB = 'https://www.agricultura.rs.gov.br/plano-nacional-trara-rastreabilidade-individual-de-bovinos-e-bubalinos-a-rebanho-brasileiro-ate-2032';
const GOV_APRES = 'https://www.gov.br/agricultura/pt-br/assuntos/camaras-setoriais-tematicas/documentos/camaras-setoriais/carne-bovina/2025/75a-ro-12-11-2025/pnib-atualizacao.pdf';
const RS_GT = 'https://www.agricultura.rs.gov.br/gt-de-rastreabilidade-se-reune-com-representantes-do-ministerio-da-agricultura';

export const provas = [
  { afirmacao: 'o objetivo do SISBOV é assegurar a rastreabilidade de bovinos e bubalinos', trecho: 'O principal objetivo do SISBOV é assegurar a rastreabilidade de bovinos e bubalinos, promovendo a transparência e a confiança nos produtos de origem animal', url: MS_RASTRO },
  { afirmacao: 'no SISBOV cada animal é identificado individualmente com dispositivo eletrônico ou brinco', trecho: 'Identificação dos Animais: Cada animal é identificado individualmente com dispositivos eletrônicos ou brincos', url: MS_RASTRO },
  { afirmacao: 'manejo e movimentação dos animais são registrados na Base Nacional de Dados', trecho: 'Dados detalhados sobre o manejo e a movimentação dos animais são registrados na Base Nacional de Dados (BND)', url: MS_RASTRO },
  { afirmacao: 'propriedades que atendem à rastreabilidade recebem certificação de entidades credenciadas', trecho: 'Propriedades que atendem aos requisitos de rastreabilidade recebem certificação de entidades governamentais ou privadas credenciadas', url: MS_RASTRO },
  { afirmacao: 'a adesão ao SISBOV é voluntária, mas é obrigatória para o gado destinado à exportação a países que exigem rastreabilidade', trecho: 'A adesão ao sistema é voluntária, porém, todos os bovinos e bubalinos destinados à exportação para países que exigem um sistema de rastreabilidade devem ser inscritos no SISBOV', url: MS_RASTRO },
  { afirmacao: 'a IN MAPA nº 51/2018 embasa a certificação oficial para países que exigem rastreabilidade individual', trecho: 'a norma operacional que é utilizada para embasar a certificação oficial brasileira para países que exijam a rastreabilidade individual de bovinos e búfalos', url: MAPA_SISBOV },
  { afirmacao: 'o PNIB vale de 2025 a 2032', trecho: 'PLANO ESTRATÉGICO 2025 - 2032 – Plano Nacional de Identificação Individual de Bovinos e Búfalos - PNIB', url: GOV_PLANO },
  { afirmacao: 'o PNIB troca o controle por lote pela identificação individual, do nascimento ao abate', trecho: 'Frente às limitações do sistema atual, baseado em lotes, o PNIB propõe a identificação individual de animais, permitindo um monitoramento mais detalhado desde o nascimento até o abate', url: GOV_PNIB },
  { afirmacao: 'na primeira etapa o Ministério cria o sistema federal e a base central de dados', trecho: 'Ao fim da Etapa 1: • Criação de um sistema informatizado federal • Implementação da Base Central de Dados', url: GOV_APRES, semNumero: 'o 1 é o número da etapa na apresentação' },
  { afirmacao: 'Etapa 3 de 01/01/2027 a 31/12/2029 e Etapa 4 de 01/01/2030 a 31/12/2032', trecho: 'Etapa 3 01/01/2027 a 31/12/2029 Etapa 4 01/01/2030 a 31/12/2032', url: GOV_APRES },
  { afirmacao: 'Etapa 1 a partir de 01/08/2025 e Etapa 2 até 31/12/2026', trecho: 'Etapa 1 A partir de 01/08/2025 Etapa 2 Até 31/12/2026', url: GOV_APRES },
  { afirmacao: 'na Etapa 3, de 01/01/2027 a 31/12/2029, começa a identificação individual', trecho: 'Na Etapa 3, que terá duração de 3 anos (01/01/2027 – 31/12/2029), inicia-se a identificação individual dos bovinos e búfalos', url: GOV_PLANO },
  { afirmacao: 'o Plano Estratégico (e não a Portaria) define manejo sanitário como a vacina contra brucelose do PNCEBT', trecho: 'entende-se como Manejo Sanitário a aplicação de vacinas contra Brucelose conforme estabelecido no Programa Nacional de Controle e Erradicação de Brucelose e Tuberculose Animal', url: GOV_PLANO },
  { afirmacao: 'ao fim da Etapa 3 a identificação é obrigatória para animais em manejo de programa oficial de saúde animal e de protocolo privado homologado', trecho: 'Ao fim da Etapa 3: Identificação Individual Obrigatória de: • Animais submetidos a manejo relacionado a programas oficiais de saúde animal • Animais pertencentes a Protocolos Privados homologados pelo MAPA', url: GOV_APRES, semNumero: 'o 3 é o número da etapa na apresentação' },
  { afirmacao: 'ao fim da Etapa 4 a identificação é obrigatória para todos os animais que transitarem, antes da primeira movimentação', trecho: 'Ao fim da Etapa 4: Identificação Individual Obrigatória de: • Todos os animais que transitarem em todo o território nacional, independentemente do motivo • Identificação obrigatória antes da primeira movimentação', url: GOV_APRES, semNumero: 'o 4 é o número da etapa na apresentação' },
  { afirmacao: 'a partir de 1º de janeiro de 2033 fica vedada a movimentação de bovino ou búfalo sem identificação individual e cadastro', trecho: 'Art. 7º A partir de 1º de janeiro de 2033, será vedada a movimentação, em território nacional, de qualquer bovino ou búfalo que não esteja individualmente identificado e cadastrado no sistema', url: GOV_APRES },
  { afirmacao: 'entre 2027 e 2029 começa a identificação individual, com previsão de atingir todo o rebanho até 2032', trecho: 'Entre 2027 e 2029, terá início a identificação individual dos animais, com a previsão de atingir todo o rebanho até 2032', url: RS_PNIB },
  { afirmacao: 'o plano tem oito anos de adaptação até a adoção obrigatória a partir de 2033', trecho: 'tem escalonamento de prazos que totalizam oito anos de adaptação até a adoção obrigatória, a partir de 2033', url: RS_GT },
];

export default {
  slug: 'rastreabilidade-bovina',
  grupo: 'corte',
  tipo: 'guia',
  curto: 'Rastreabilidade bovina',
  resumo: 'SISBOV, PNIB e o que muda a partir de 2027.',
  title: 'Rastreabilidade bovina: SISBOV, PNIB e o cronograma',
  description: 'Rastreabilidade bovina: o que é o SISBOV, o que é o PNIB, quando começa a identificação individual com brinco e o que o produtor faz até lá.',
  h1: 'Rastreabilidade bovina: SISBOV, PNIB e o que o produtor precisa fazer',
  pergunta: 'O que é rastreabilidade bovina e quando o brinco passa a ser obrigatório?',
  resposta: 'Rastreabilidade bovina é identificar cada animal e registrar sua trajetória. O SISBOV existe e é voluntário, mas obrigatório para o gado que vai à exportação. O PNIB, plano nacional de 2025 a 2032, começa a identificação em 2027 e, até 31/12/2032, todo animal que for transitar deve estar identificado; a partir de 2033, sem identificação não há movimentação.',
  tela: 'animais',
  atualizado: '2026-12-18',
  secoes: [
    { h2: 'O que é rastreabilidade bovina', blocos: [
      { p: 'É conseguir dizer, de cada boi, onde nasceu, por onde passou, o que tomou de vacina e para onde foi. Para isso cada animal leva uma identificação individual, e os dados dele ficam registrados em um sistema oficial.' },
      { p: 'No Brasil, dois nomes aparecem nessa conversa: o SISBOV, que já existe, e o PNIB, o plano que vai tornar a identificação individual regra para todo mundo.' },
    ] },
    { h2: 'SISBOV: o que é e quem precisa estar nele', blocos: [
      { p: 'O SISBOV é o sistema do Ministério da Agricultura para rastrear bovinos e bubalinos. Cada animal é identificado individualmente com dispositivo eletrônico ou brinco, e os dados de manejo e de movimentação ficam na BND (Base Nacional de Dados). A propriedade que cumpre as exigências recebe certificação de entidades credenciadas.' },
      { p: 'A adesão é voluntária. A exceção é o gado destinado à exportação para países que exigem um sistema de rastreabilidade: esses animais precisam ser inscritos no SISBOV. Hoje a certificação oficial para esses países se apoia na Instrução Normativa MAPA nº 51, de 2018.' },
      { ul: [
        'Se o seu comprador exporta para país que exige rastreabilidade, pergunte a ele e à certificadora se o seu lote precisa estar no SISBOV.',
        'Quem não vende para esse mercado não é obrigado a entrar hoje, mas vai precisar identificar o gado com a chegada do PNIB.',
      ] },
    ] },
    { h2: 'PNIB: o plano nacional de identificação individual', blocos: [
      { p: 'O PNIB (Plano Nacional de Identificação Individual de Bovinos e Búfalos) vale de 2025 a 2032. Ele troca o controle por lote, feito hoje na GTA, pela identificação de cada animal, acompanhado do nascimento até o abate.' },
      { tabela: { colunas: ['Período', 'O que acontece', 'O que o produtor faz'], linhas: [
        ['ago/2025 a 2026', 'Sistema federal, base central de dados e ajuste dos sistemas dos estados', 'Nada novo para o brinco; acompanhar as portarias'],
        ['2027 a 2029', 'Começa a identificação dos animais em manejo de programa oficial de saúde e em protocolo privado homologado; até 31/12/2029, todos eles identificados', 'Identificar esses animais; o Plano Estratégico aponta a vacina de brucelose'],
        ['2030 a 2032', 'Até 31/12/2032, todo animal que for transitar, identificado antes da primeira movimentação', 'Identificar o resto do rebanho antes de ele sair da fazenda'],
        ['A partir de 2033', 'Fica vedada a movimentação de animal sem identificação e cadastro', 'Gado identificado e registrado'],
      ], nota: 'Datas da Portaria SDA/MAPA nº 1.331, de 21/07/2025, como o Ministério da Agricultura apresentou em novembro de 2025 (gov.br, lido em 18/12/2026). O estado pode antecipar as datas e somar exigências.' } },
      { p: 'Pela Portaria, 2027 não começa pelos bezerros nascidos: em 2027 começa a identificação dos animais em manejo de programa oficial de saúde animal e dos de protocolo privado homologado, que devem estar identificados até 31/12/2029. A Portaria fala em programas oficiais de saúde animal; o Plano Estratégico define esse manejo como a vacina contra brucelose. Até 31/12/2032 entra todo animal que for transitar, e a partir de 01/01/2033 sem identificação não há movimentação. O passo a passo, com o brinco aceito, está no [guia prático do PNIB](/pnib).' },
    ] },
    { h2: 'O que o produtor precisa fazer e quando', blocos: [
      { ol: [
        'Agora: mantenha o cadastro e a contagem do rebanho em dia. A [declaração de rebanho](/declaracao-de-rebanho) e a [GTA](/como-emitir-gta) seguem valendo como sempre.',
        'Se você vende para exportação: confira com o comprador e a certificadora se o seu gado precisa estar no SISBOV.',
        'De 2027 a 2029: identifique os animais da etapa 3, com brinco no padrão PNIB; o Plano Estratégico aponta a vacina de brucelose, e a defesa do seu estado diz como aplicar.',
        'Até 31/12/2032: identifique todo animal antes de ele sair da fazenda pela primeira vez.',
        'A partir de 2033: animal sem identificação e cadastro não pode ser movimentado.',
      ] },
      { p: 'A defesa agropecuária do seu estado pode ter regra própria. Veja sempre o que ela exige e em que prazo.' },
    ] },
    { h2: 'O FINAGRO não é certificadora', blocos: [
      { p: 'O FINAGRO não certifica propriedade, não emite brinco e não substitui o SISBOV nem o sistema do PNIB. Quem identifica o animal e registra no sistema oficial é o produtor, com o dispositivo certo e a defesa agropecuária. O app não lê brinco eletrônico.' },
      { p: 'O que o app faz é o controle em volta: guardar a ficha de cada animal com o número do brinco, as pesagens, as vacinas e as GTAs emitidas, para você ter o histórico na mão quando a defesa, o comprador ou a certificadora pedir.' },
      { destaque: 'O cronograma e as regras são do Ministério da Agricultura e da defesa do seu estado, e mudam por portaria. Este texto é informativo e não substitui o veterinário nem a defesa agropecuária. O FINAGRO não envia dados ao sistema oficial.' },
    ] },
  ],
  noFinagro: { h2: 'O histórico de cada animal no FINAGRO', itens: [
    'Cada animal tem ficha com brinco, raça, sexo, nascimento, peso e foto.',
    'As pesagens ficam na ficha, com o ganho entre uma e outra.',
    'As vacinas e a sanidade ficam registradas por animal ou por lote, e o app avisa de bezerras na idade da vacina de brucelose sem a vacina anotada.',
    'As GTAs emitidas no sistema da defesa ficam registradas no app, por fazenda, com a validade e o PDF da guia.',
  ] },
  cta: { forte: 'A ficha de cada animal pronta para o dia do brinco.', texto: 'Grátis para sempre, sem cartão: 50 animais com ficha e lote sem limite de cabeças.' },
  faqTitulo: 'Perguntas sobre rastreabilidade bovina',
  faq: [
    ['O brinco de rastreabilidade já é obrigatório?', 'Ainda não. Pela Portaria nº 1.331, em 2027 começa a identificação dos animais em manejo de programa oficial de saúde animal e de protocolo privado, que devem estar identificados até 31/12/2029; todo animal que for transitar, até 31/12/2032; e a partir de 2033 animal sem identificação não pode ser movimentado. Hoje o SISBOV é voluntário, exceto na exportação.'],
    ['O que é o SISBOV?', 'É o sistema do Ministério da Agricultura para rastrear bovinos e bubalinos. Cada animal é identificado individualmente e os dados de manejo e de movimentação vão para a Base Nacional de Dados.'],
    ['O que é o PNIB?', 'É o Plano Nacional de Identificação Individual de Bovinos e Búfalos, que vale de 2025 a 2032. Troca o controle por lote pela identificação de cada animal, do nascimento até o abate.'],
    ['Preciso estar no SISBOV para vender o boi?', 'Só se o gado for para exportação a países que exigem rastreabilidade. Nesse caso, os animais precisam estar inscritos no SISBOV. Para as demais vendas, hoje a inscrição é voluntária.'],
    ['O FINAGRO faz a rastreabilidade oficial?', 'Não. O FINAGRO não é certificadora nem substitui o sistema oficial. Ele guarda a ficha de cada animal, com brinco, pesagens, vacinas e GTAs registradas.'],
  ],
  fontes: [
    { nome: 'Iagro (MS), Programa Nacional de Rastreabilidade Animal, SISBOV', url: MS_RASTRO },
    { nome: 'Ministério da Agricultura, SISBOV', url: MAPA_SISBOV },
    { nome: 'Ministério da Agricultura, PNIB: atualização, nov/2025, com a Portaria SDA/MAPA nº 1.331 (PDF)', url: GOV_APRES },
    { nome: 'Ministério da Agricultura, página do PNIB (lida em 18/12/2026)', url: GOV_PNIB },
    { nome: 'Ministério da Agricultura, Plano Estratégico PNIB 2025 a 2032 (PDF)', url: GOV_PLANO },
    { nome: 'Secretaria da Agricultura do RS, plano nacional de rastreabilidade individual até 2032', url: RS_PNIB },
    { nome: 'Secretaria da Agricultura do RS, GT de rastreabilidade com o Ministério da Agricultura', url: RS_GT },
  ],
  relacionados: ['pnib', 'como-emitir-gta', 'declaracao-de-rebanho'],
};
