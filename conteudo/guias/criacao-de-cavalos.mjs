// Consulta-alvo: "criação de cavalos", "exame de anemia infecciosa equina", "exame de mormo para GTA",
// "GTA de cavalo" e "ficha de cavalo" (guias por tipo de produtor, 19/12/2026).
// O app trata cavalos, burros e mulas como criação própria (espécie 'equino' em src/core/criacoes.js:87-101,
// ficha individual por padrão, finalidades "Lida e trabalho" e "Criação e venda", GTA). Raças, categorias do
// piquete, prazo de gestação e calendário sanitário estão em src/core/especiesManejo.js; o formulário da GTA
// pede a data da coleta dos exames do cavalo em src/screens/home/gta/GtaFormScreen.js:913-933 (origin/no-ar).
// Mormo: a Portaria MAPA 593/2023 reescreveu o art. 18 da IN 6/2018 e tirou o exame de mormo da lista federal
// do trânsito interestadual; o texto do app (especiesManejo.js:781-784) ainda diz que a GTA pede o exame.
// Por isso a seção noFinagro só diz que o formulário tem o campo da data, sem dizer que o exame é exigido.
// Número de equinos: tabela 3939 do SIDRA (Pesquisa da Pecuária Municipal), lida pela API do IBGE.
const SIDRA = 'https://apisidra.ibge.gov.br/values/t/3939/n1/all/v/105/p/2024,2025/c79/2672/f/n';
const IN45 = 'https://www.agricultura.rs.gov.br/upload/arquivos/201607/20162611-sctq-instrucao-normativa-045-2004-mapa-aie.pdf';
const IN6 = 'https://www.gov.br/agricultura/pt-br/assuntos/sanidade-animal-e-vegetal/saude-animal/qualidade-dos-servicos-veterinarios/arquivos/pnse/in_6_2018_diretrizes_prev_contr_mormo.pdf';
const P593 = 'https://www.iagro.ms.gov.br/wp-content/uploads/2023/11/PORTARIA_MAPA_No_593_DE_30_DE_JUNHO_DE_2023_-_NOVA_PORTARIA_MORMO_ALTERA_IN_061.pdf';
const PNSE = 'https://www.gov.br/agricultura/pt-br/assuntos/sanidade-animal-e-vegetal/saude-animal/programas-de-saude-animal/sanidade-de-equideos';
const NOTICIA = 'https://www.gov.br/agricultura/pt-br/assuntos/noticias/2023/mapa-tem-nova-legislacao-para-prevencao-controle-e-erradicacao-do-mormo-no-brasil';

export const provas = [
  { afirmacao: 'a Pesquisa da Pecuária Municipal contou 5.563.326 equinos no Brasil em 2025', trecho: 'NN Brasil MN Cabeças V 5563326 D1N Brasil D2N Efetivo dos rebanhos D3N 2025 D4N Equino', url: SIDRA },
  { afirmacao: 'a Pesquisa da Pecuária Municipal contou 5.704.151 equinos no Brasil em 2024', trecho: 'NN Brasil MN Cabeças V 5704151 D1N Brasil D2N Efetivo dos rebanhos D3N 2024 D4N Equino', url: SIDRA },
  { afirmacao: 'a IN 45/2004 é da Secretaria de Defesa Agropecuária do MAPA', trecho: 'NORMATIVA Nº 45, DE 15 DE JUNHO DE 2004 O SECRETÁRIO DE DEFESA AGROPECUÁRIA, DO MI- NISTÉRIO DA AGRICULTURA, PECUÁRIA E ABASTECIMEN TO', url: IN45 },
  { afirmacao: 'para a norma, equídeo é cavalo, jumento e mula', trecho: 'Eqüídeo: qualquer animal da Família Equidae, incluindo eqüinos, asininos e muares', url: IN45 },
  { afirmacao: 'o trânsito interestadual de equídeos exige documento oficial de trânsito e exame negativo de anemia infecciosa equina', trecho: 'Art. 32. Somente será permitido o trânsito interestadual de eqüídeos quando acompanhados de documento oficial de trânsito e do resultado negativo no exame laboratorial para diagnóstico de A.I.E.', url: IN45 },
  { afirmacao: 'o resultado negativo vale 180 dias para propriedade controlada e 60 dias nos demais casos, contados da colheita', trecho: 'Art. 12. A validade do resultado negativo para o exame laboratorial da A.I.E. será de 180 (cento e oitenta) dias para propriedade controlada e de 60 (sessenta) dias para os demais casos, a contar da data da colheita da amostra', url: IN45 },
  { afirmacao: 'animal de propriedade controlada que passa por propriedade não controlada ou fica nela tem a validade reduzida de 180 para 60 dias da coleta', trecho: 'Art. 34. A validade do resultado negativo do exame para A.I.E. de eqüídeo originário de propriedade controlada sofrerá redução de 180 (cento e oitenta) dias para 60 (sessenta) dias, a contar da data da colheita da amostra, quando transitarem por propriedade não controlada ou nela permanecerem', url: IN45 },
  { afirmacao: 'evento agropecuário só aceita equídeo com exame negativo que cubra todo o evento', trecho: 'A participação de eqüídeos em eventos agropecuários somente será permitida com exame negativo para A.I.E. Parágrafo único. O prazo de validade do resultado negativo para A.I.E. deverá cobrir todo o período do evento', url: IN45 },
  { afirmacao: 'o potro com menos de 6 meses, junto da mãe com exame negativo, fica dispensado do exame', trecho: 'Fica dispensado do exame de A.I.E. o eqüídeo com idade inferior a 6 (seis) meses, desde que esteja acompanhado da mãe e esta apresente resultado laboratorial negativo', url: IN45 },
  { afirmacao: 'o MAPA lista a IN 45/2004 como a norma da anemia infecciosa equina e a IN 6/2018, alterada pela Portaria 593/2023, como a do mormo', trecho: 'Instrução Normativa SDA nº 45, de 15 de junho de 2004 : Aprova as Normas para a Prevenção e o Controle da Anemia Infecciosa Equina - AIE. Instrução Normativa Mapa nº 06, de 17 de janeiro de 2018, alterada pela Portaria 593, de 30 de junho de 2023', url: PNSE },
  { afirmacao: 'na versão de 2018, o trânsito interestadual pedia resultado negativo para mormo', trecho: 'O trânsito interestadual de equídeos está condicionado à apresentação de: I - documento oficial de trânsito animal, aprovado pelo MAPA ; II - resultado negativo para mormo dentro do prazo de validade', url: IN6 },
  { afirmacao: 'desde a Portaria 593/2023, o trânsito interestadual de equídeos pede o documento oficial de trânsito e as demais exigências sanitárias', trecho: 'Art. 18. O trânsito interestadual de equídeos ficará condicionado à apresentação de: I - documento oficial de trânsito animal, aprovado pelo Ministério da Agricultura e Pecuária; e II - demais exigências sanitárias, observada a legislação específica', url: P593 },
  { afirmacao: 'a Portaria 593/2023 altera a IN 6/2018 do mormo', trecho: 'Altera a Instrução Normativa nº 6, de 16 de janeiro de 2018, que aprova as Diretrizes Gerais para Prevenção, Controle e Erradicação do Mormo no Território Nacional', url: P593 },
  { afirmacao: 'suspeita de mormo se notifica ao serviço veterinário oficial em até 24 horas', trecho: 'Qualquer caso suspeito de mormo é de notificação obrigatória ao SVO da UF onde se encontra o animal, em prazo não superior a 24 (vinte e quatro) horas', url: IN6 },
  { afirmacao: 'o mormo é causado pela bactéria Burkholderia mallei e afeta principalmente equídeos', trecho: 'O mormo é uma enfermidade infecciosa causada pela bactéria Burkholderia mallei, que afeta principalmente equídeos', url: NOTICIA },
];

export default {
  slug: 'criacao-de-cavalos',
  grupo: 'criacoes',
  tipo: 'guia',
  curto: 'Criação de cavalos',
  resumo: 'Rebanho, exame de anemia, mormo, GTA e a ficha.',
  title: 'Criação de cavalos: exame de anemia, mormo e GTA',
  description: 'Criação de cavalos no Brasil: rebanho de 2025, exame de anemia infecciosa equina, o que mudou no mormo em 2023, GTA de equídeo e a ficha de cada animal.',
  h1: 'Criação de cavalos: rebanho, exames, GTA e a ficha de cada animal',
  pergunta: 'O que a lei pede de quem cria cavalo no Brasil?',
  resposta: 'Para viajar entre estados, cavalo, burro e mula precisam da GTA (Guia de Trânsito Animal) e do exame negativo de anemia infecciosa equina, que vale 60 dias da coleta, ou 180 se o animal fica só em propriedade controlada. Desde 2023, o mormo saiu da lista federal do trânsito. Eram 5.563.326 equinos em 2025, pela Pesquisa da Pecuária Municipal.',
  tela: 'animais',
  atualizado: '2026-12-19',
  secoes: [
    { h2: 'Quantos cavalos existem no Brasil', blocos: [
      { p: 'A Pesquisa da Pecuária Municipal do IBGE (Instituto Brasileiro de Geografia e Estatística) contou **5.563.326 equinos** no Brasil em 2025, na tabela de efetivo dos rebanhos do SIDRA (Sistema IBGE de Recuperação Automática). Em 2024 eram 5.704.151, pela mesma pesquisa.' },
      { p: 'A defesa agropecuária usa outra palavra, mais larga: **equídeo**. Na Instrução Normativa 45/2004, equídeo é qualquer animal da família dos cavalos, com equinos, asininos e muares. Ou seja, a regra de trânsito vale igual para o cavalo, o jumento, o burro e a mula.' },
    ] },
    { h2: 'Anemia infecciosa equina: o exame que a GTA pede', blocos: [
      { p: 'A anemia infecciosa equina segue a Instrução Normativa 45/2004, da Secretaria de Defesa Agropecuária do Ministério da Agricultura, Pecuária e Abastecimento (MAPA). O MAPA ainda lista essa norma como a da doença no Programa Nacional de Sanidade dos Equídeos (PNSE). Pelo artigo 32, o equídeo só viaja de um estado a outro com documento oficial de trânsito e com resultado negativo no exame de laboratório.' },
      { tabela: { colunas: ['Situação', 'Quanto vale o exame negativo'], linhas: [
        ['Animal de propriedade controlada, só em propriedade controlada', '180 dias da coleta'],
        ['Animal de propriedade controlada que passa por propriedade não controlada ou fica nela', '60 dias da coleta'],
        ['Demais casos', '60 dias da coleta'],
        ['Evento agropecuário', 'O exame tem de cobrir todo o evento (artigo 33)'],
        ['Potro com menos de 6 meses, junto da mãe negativa', 'Dispensado do exame'],
      ], nota: 'Instrução Normativa 45/2004 do MAPA, artigos 12, 33, 34 e 35. Propriedade controlada é a que cumpre as condições do capítulo VII da norma.' } },
      { p: 'Os 180 dias só valem enquanto o animal fica em propriedade controlada. Pelo artigo 34, se ele passa por propriedade não controlada ou fica nela, num pouso, numa venda ou num evento, o exame cai para 60 dias da coleta.' },
      { p: 'A conta começa no dia da coleta do sangue, não no dia em que o resultado chega. Quem vai a uma prova de três dias com exame que vence no segundo dia fica de fora, porque a validade tem de cobrir o evento inteiro.' },
    ] },
    { h2: 'Mormo: o que mudou em 2023', blocos: [
      { p: 'O mormo é uma doença infecciosa causada pela bactéria Burkholderia mallei, que afeta principalmente equídeos, segundo o MAPA. As regras estão na Instrução Normativa 6/2018, que na versão original exigia resultado negativo para mormo no trânsito interestadual.' },
      { p: 'A Portaria 593/2023 do MAPA reescreveu o artigo 18, o do trânsito interestadual. Desde então, a regra federal pede o documento oficial de trânsito e as **demais exigências sanitárias** da legislação específica. O exame de mormo saiu desse texto federal. O estado de destino ou a organização do evento podem pedir o exame: confira com a defesa agropecuária e com o evento antes de embarcar.' },
      { p: 'O que não mudou: qualquer suspeita de mormo tem de ser avisada ao serviço veterinário oficial do estado em até 24 horas.' },
    ] },
    { h2: 'GTA de cavalo, burro e mula', blocos: [
      { p: 'A GTA é o documento oficial de trânsito animal. Para cavalo, burro e mula, na prática, tenha em mãos antes de pedir a guia:' },
      { ul: [
        'O resultado negativo do exame de anemia infecciosa equina, dentro da validade e cobrindo a viagem.',
        'A identificação do animal igual à do exame, seja nome, marca ou resenha (o desenho das marcas e da pelagem do animal).',
        'A finalidade da viagem, como prova, exposição, leilão, venda, reprodução ou trabalho.',
        'O que o estado de origem e o de destino pedirem a mais, como vacina ou o exame de mormo.',
      ] },
      { p: 'O passo a passo da emissão está em [como emitir GTA](/como-emitir-gta), e o que trava a guia está em [GTA](/gta).' },
      { destaque: 'As exigências de trânsito de equídeos mudam de estado para estado, e as vacinas do plantel são definidas pelo veterinário. Este guia é informativo e não substitui o veterinário nem a defesa agropecuária do seu estado.' },
    ] },
    { h2: 'A ficha individual do cavalo: o que anotar', blocos: [
      { p: 'Cavalo se controla um por um. Cada animal tem nome, marca, exame com data e vacina com reforço, e é a ficha que junta tudo no dia da viagem ou da venda.' },
      { tabela: { colunas: ['O que anotar', 'Quando', 'Para que serve'], linhas: [
        ['Nome, marca e raça', 'Na chegada do animal', 'Bater com o exame e a GTA'],
        ['Coleta da anemia', 'No dia da coleta', 'Saber até quando o exame vale'],
        ['Vacina', 'No dia da aplicação', 'Reforço do ano seguinte'],
        ['Vermífugo', 'No dia', 'Quem recebeu e qual produto'],
        ['Cobertura e parto', 'Na monta e no dia', 'Prever o potro e ver a égua que falhou'],
        ['GTA', 'Na emissão', 'Validade e destino de cada viagem'],
      ], nota: 'Cada anotação com a data. É a data da coleta que mostra se o exame ainda serve para a próxima viagem.' } },
      { p: 'Quem ainda usa caderno pode começar pela [planilha de gestão rural](/planilha-de-gestao-rural) e passar depois para o aplicativo.' },
    ] },
  ],
  noFinagro: { h2: 'A criação de cavalos no FINAGRO', itens: [
    'No app, "Cavalos, burros e mulas" é uma criação própria, para lida e trabalho ou para criação e venda. Cada animal tem ficha individual, com nome ou marca, sexo e raça, como Mangalarga Marchador, Quarto de Milha, Crioulo, Campolina, jumento, burro ou mula.',
    'Os lotes, chamados de piquete, já trazem as categorias da tropa: éguas de cria, garanhões, potros e potras, cavalos de lida, burros e mulas e cavalos de esporte.',
    'O app não emite a GTA (Guia de Trânsito Animal): ele guarda as guias que você emitiu, com a validade e o PDF. Na guia de cavalo, burro e mula, o formulário guarda a data da coleta de cada exame e calcula 60 dias a partir dela, o prazo mais curto da norma.',
    'No manejo sanitário, o app lista o exame de anemia infecciosa equina, as vacinas de raiva, tétano, influenza e encefalomielite e o vermífugo pelo exame de fezes, com quem precisa de cada um.',
    'Na égua com ficha, a cobertura lançada mostra o parto previsto pelo prazo de gestação da espécie (reprodução a partir do plano Produtor). No dinheiro, a venda de cavalos, burros e mulas e o gasto com casco e selaria têm categoria própria.',
  ] },
  cta: { forte: 'Ficha de cada cavalo, exames, GTA e vendas da tropa no celular.', texto: 'Comece grátis: até 50 animais com ficha e lotes sem limite.' },
  faqTitulo: 'Perguntas sobre criação de cavalos',
  faq: [
    ['Quantos cavalos existem no Brasil?', 'A Pesquisa da Pecuária Municipal do IBGE (Instituto Brasileiro de Geografia e Estatística) contou 5.563.326 equinos em 2025. Em 2024 eram 5.704.151, pela mesma pesquisa.'],
    ['Quanto tempo vale o exame de anemia infecciosa equina?', 'Pela Instrução Normativa 45/2004 do Ministério da Agricultura, Pecuária e Abastecimento (MAPA), o resultado negativo vale 60 dias da coleta. Animal de propriedade controlada tem 180 dias enquanto ficar só em propriedade controlada; se passar por propriedade não controlada ou ficar nela, cai para 60 dias da coleta (artigo 34). Em evento, a validade tem de cobrir o evento inteiro.'],
    ['Precisa de exame de mormo para tirar a GTA?', 'A Portaria 593/2023 do MAPA (Ministério da Agricultura, Pecuária e Abastecimento) tirou o exame de mormo do texto federal do trânsito interestadual. Mesmo assim, o estado de destino ou o evento podem pedir o exame: confira com a defesa agropecuária e com a organização antes de viajar.'],
    ['Potro precisa de exame para viajar?', 'O potro com menos de 6 meses fica dispensado do exame de anemia infecciosa equina se viajar junto da mãe e ela tiver resultado negativo, pela Instrução Normativa 45/2004 do MAPA (Ministério da Agricultura, Pecuária e Abastecimento).'],
    ['Burro e mula também precisam de GTA e exame?', 'Sim. Para a Instrução Normativa 45/2004, equídeo é qualquer animal da família dos cavalos, com equinos, asininos e muares. Burro, mula e jumento seguem a mesma regra do cavalo no trânsito entre estados, com GTA (Guia de Trânsito Animal) e exame negativo de anemia infecciosa equina.'],
  ],
  fontes: [
    { nome: 'IBGE (Instituto Brasileiro de Geografia e Estatística), Pesquisa da Pecuária Municipal, tabela 3939 do SIDRA, equinos em 2024 e 2025', url: SIDRA },
    { nome: 'MAPA (Ministério da Agricultura, Pecuária e Abastecimento), Instrução Normativa nº 45, de 15 de junho de 2004, anemia infecciosa equina, cópia do Diário Oficial publicada pela Secretaria da Agricultura do Rio Grande do Sul', url: IN45 },
    { nome: 'MAPA, Instrução Normativa nº 6, de 16 de janeiro de 2018, diretrizes do mormo (versão original)', url: IN6 },
    { nome: 'MAPA, Portaria nº 593, de 30 de junho de 2023, que altera a IN 6/2018, cópia do Diário Oficial publicada pela IAGRO-MS (Agência Estadual de Defesa Sanitária Animal e Vegetal de Mato Grosso do Sul)', url: P593 },
    { nome: 'MAPA, Sanidade de Equídeos e principais atos normativos do PNSE', url: PNSE },
    { nome: 'MAPA, notícia sobre a nova legislação do mormo (2023)', url: NOTICIA },
  ],
  relacionados: ['como-emitir-gta', 'criacao-de-bufalos', 'planilha-de-gestao-rural'],
};
