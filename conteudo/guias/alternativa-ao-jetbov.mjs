// Página de comparação. Consultas-alvo (estudo de demanda de 18/12/2026): "alternativa ao JetBov", "JetBov preço",
// "quanto custa o JetBov". Em português ninguém ocupava a busca (só diretórios em inglês).
// Regra: do JetBov só entra o que o SITE OFICIAL publica, com o trecho em `provas` (empresa: true), lido em 18/12/2026.
// Preço que o site não mostra aparece como "não é público". A página é do FINAGRO e abre e fecha pelo valor dele;
// fato do concorrente entra neutro, com fonte e mês (manual pagina-de-comparacao-valoriza-o-nosso-produto).
const JB_PLANOS = 'https://jetbov.com/planos-e-precos/';
const JB_HOME = 'https://jetbov.com/';

export const provas = [
  { afirmacao: 'JetBov: os quatro níveis de plano aparecem como sob consulta, com pedido de demonstração', trecho: 'Confira as modalidades abaixo, e solicite uma demonstração: Compare os planos 1 Nível Pecuária Digital Sob consulta', url: JB_PLANOS, empresa: true, semNumero: 'o 1 é o número do nível na página' },
  { afirmacao: 'JetBov: o nível Pecuária de Decisão também é sob consulta', trecho: 'Nível Pecuária de Decisão Sob consulta Pecuaristas profissionais que possuem um grande volume de dados', url: JB_PLANOS, empresa: true },
  { afirmacao: 'JetBov: o nível Pecuária Digital vai até 1 fazenda, com usuários ilimitados', trecho: 'Até 01 Fazenda Nº de Usuários Ilimitados Nº de Lotes Ilimitados Área de Pastagem Ilimitada', url: JB_PLANOS, empresa: true, semNumero: 'a página escreve 01' },
  { afirmacao: 'JetBov: financeiro e fluxo de caixa entram a partir do nível Pecuária de Precisão', trecho: 'Tudo do Digital, mais Importação de NF-e Custeio de produção individual por animal Financeiro e Fluxo de Caixa', url: JB_PLANOS, empresa: true },
  { afirmacao: 'JetBov: coleta sem internet pelo aplicativo e automação com RFID e balança eletrônica', trecho: 'Coleta de dados offline (via app) Automação com RFID e balanças eletrônicas (via apps de coleta)', url: JB_PLANOS, empresa: true },
  { afirmacao: 'JetBov: política de descontos para associações, cooperativas e sindicatos rurais', trecho: 'Entre em contato para conhecer nossa política de descontos para associações, cooperativas e sindicatos rurais', url: JB_PLANOS, empresa: true },
  { afirmacao: 'JetBov: teste grátis de 7 dias, com login depois do formulário e sem cartão', trecho: 'Comece seu teste grátis de 7 dias Preencha o formulário e receba o login e a senha para acessar. Não é preciso cartão de crédito', url: JB_HOME, empresa: true },
  { afirmacao: 'JetBov: um especialista entra em contato em até 1 dia útil', trecho: 'especialista da JetBov entra em contato em até 1 dia útil para apresentar a metodologia', url: JB_HOME, empresa: true },
  { afirmacao: 'JetBov: a plataforma se apresenta para fazenda de gado de corte', trecho: 'Será que o JetBov serve para minha fazenda? Depende. Se sua fazenda atua com gado de corte, então sim', url: JB_HOME, empresa: true },
];

export default {
  slug: 'alternativa-ao-jetbov',
  grupo: 'escolha',
  tipo: 'comparativo',
  curto: 'Alternativa ao JetBov',
  resumo: 'Quanto custa o JetBov e o FINAGRO com preço aberto.',
  title: 'Alternativa ao JetBov: preço, teste e o que comparar',
  description: 'Quanto custa o JetBov, o que o site publica e o FINAGRO, alternativa de preço aberto: grátis até 1.000 animais com ficha e planos de R$ 59,90 a R$ 299,90.',
  h1: 'Alternativa ao JetBov: quanto custa e o que comparar antes de contratar',
  pergunta: 'Quanto custa o JetBov e qual é uma alternativa com preço aberto?',
  resposta: 'O JetBov não publica preço: os quatro níveis de plano aparecem como sob consulta e o valor vem depois da demonstração. O FINAGRO mostra o preço no site: grátis para sempre até 3 fazendas, 5 pessoas e 1.000 animais com ficha, e planos pagos de R$ 59,90 a R$ 299,90 por mês.',
  tela: 'animais',
  atualizado: '2026-12-18',
  secoes: [
    { h2: 'Quanto custa o JetBov?', blocos: [
      { p: 'O preço do JetBov não é público. Na página de planos, lida em 18 de dezembro de 2026, os quatro níveis (Pecuária Digital, Pecuária de Precisão, Pecuária de Decisão e Corporativo) aparecem como **sob consulta**, com botões para pedir demonstração e orçamento. A página também cita uma política de descontos para associações, cooperativas e sindicatos rurais.' },
      { p: 'Para saber quanto a fazenda vai pagar, o caminho é preencher o formulário. O site informa que um especialista entra em contato em até 1 dia útil e que o teste grátis é de **7 dias**, com login enviado depois do formulário, sem cartão de crédito.' },
      { destaque: 'Quem compara sistema para 500 cabeças ou mais decide melhor depois de ver pelo menos duas pesagens do mesmo lote lançadas no aplicativo, com o ganho calculado.' },
    ] },
    { h2: 'Qual alternativa ao JetBov mostra o preço?', blocos: [
      { p: 'O FINAGRO publica o preço no site e não pede conversa com vendedor para começar. O plano Campo é grátis para sempre, sem cartão: até 3 fazendas, 5 pessoas e 1.000 animais com ficha, com lote sem limite de cabeças e todas as funções. Quem precisa de mais fazendas, mais gente ou mais fichas tem planos pagos de R$ 59,90 a R$ 299,90 por mês, e pessoa extra custa R$ 14,90 por mês.' },
      { tabela: { colunas: ['O que se compara', 'FINAGRO', 'JetBov'], linhas: [
        ['Preço no site', 'Grátis; pagos de R$ 59,90 a R$ 299,90 por mês', 'Não é público (sob consulta)'],
        ['Como começar', 'Cadastro no app, sem vendedor', 'Formulário e demonstração'],
        ['Tempo para testar', 'Sem prazo: o plano Campo é grátis para sempre', 'Teste de 7 dias'],
        ['Fazendas no plano de entrada', 'Até 3 no plano grátis', 'Até 1 no nível Pecuária Digital'],
        ['Financeiro e fluxo de caixa', 'No plano grátis', 'A partir do nível Pecuária de Precisão'],
      ], nota: 'JetBov: página de planos e página inicial do site oficial, lidas em 18/12/2026. FINAGRO: preços do site finagro.app. Condições mudam: confirme no site de cada um.' } },
    ] },
    { h2: 'O que o JetBov informa e o FINAGRO não faz', blocos: [
      { p: 'Comparação séria diz os dois lados. O site do JetBov informa automação com RFID (identificação por radiofrequência) e balança eletrônica pelos aplicativos de coleta, e o nível Corporativo traz integração por API com outros sistemas.' },
      { p: 'O FINAGRO não integra balança nem leitor de brinco eletrônico: o peso é digitado na ficha do animal ou do lote, e o app calcula o ganho entre uma pesagem e outra. Se a sua rotina de curral depende de balança ligada ao sistema, pergunte isso na demonstração de qualquer fornecedor e peça para ver funcionando.' },
    ] },
    { h2: 'Fazenda grande: o que muda na conta do sistema?', blocos: [
      { p: 'Com 500, 1.000 ou 3.000 cabeças, o que pesa no preço do sistema costuma ser o número de animais, de fazendas e de pessoas lançando. Antes de assinar qualquer contrato anual, ponha no papel:' },
      { ol: [
        'Quanto custa por mês para o meu número de animais e de fazendas, com o valor por escrito?',
        'Há taxa de implantação, treinamento ou licença à parte?',
        'Quantas pessoas da equipe podem lançar e quanto custa cada acesso a mais?',
        'Consigo tirar meus dados em planilha e em PDF se eu quiser sair?',
        'O aplicativo lança sem sinal no curral e no pasto?',
      ] },
      { p: 'No FINAGRO as respostas estão no site: lote sem limite de cabeças em todos os planos, 5 pessoas no grátis, relatórios em PDF e em planilha (CSV), e lançamento sem sinal que sobe quando a internet volta. Para ver outras opções lado a lado, leia [os melhores aplicativos de gestão rural](/melhores-aplicativos-de-gestao-rural).' },
    ] },
    { h2: 'Como trocar de sistema sem parar o curral', blocos: [
      { ol: [
        'Exporte do sistema atual a lista de animais em planilha.',
        'Salve a planilha como CSV e importe no FINAGRO: animais, despesas, receitas, fornecedores e estoque entram por arquivo CSV.',
        'Monte os lotes e lance a primeira pesagem de cada um.',
        'Chame a equipe com o papel e a permissão de cada pessoa.',
      ] },
      { destaque: 'Esta página compara informação pública dos dois sites. O FINAGRO é nosso. Antes de contratar qualquer sistema, teste com os dados da sua fazenda e peça o preço por escrito.' },
    ] },
  ],
  noFinagro: { h2: 'O que o FINAGRO entrega na fazenda de corte', itens: [
    'Ficha de cada animal com brinco, raça, sexo, nascimento, peso e foto, e lote de qualquer tamanho.',
    'Pesagens com o ganho entre elas, vacinas, reprodução com parto previsto e registro das GTAs emitidas.',
    'Receitas, despesas, contas a pagar e a receber e fluxo de caixa com saldo previsto, já no plano grátis.',
    'Aplicativo no iPhone e no Android, lançamento sem sinal e a mesma conta no navegador do computador.',
  ] },
  cta: { forte: 'O preço do FINAGRO está aberto: comece hoje, sem vendedor.', texto: 'Grátis até 3 fazendas, 5 pessoas e 1.000 animais com ficha. Sem cartão.' },
  faqTitulo: 'Perguntas sobre o JetBov e alternativas',
  faq: [
    ['Quanto custa o JetBov por mês?', 'O JetBov não publica o valor. Na página de planos, lida em 18/12/2026, os quatro níveis aparecem como sob consulta, e o preço vem depois do formulário e da demonstração.'],
    ['O JetBov tem teste grátis?', 'Sim. O site oficial informa teste grátis de 7 dias, com login e senha enviados depois do formulário, sem cartão de crédito.'],
    ['Qual sistema de gestão pecuária tem plano grátis?', 'O FINAGRO tem o plano Campo, grátis para sempre e sem cartão, com até 3 fazendas, 5 pessoas e 1.000 animais com ficha, e lote sem limite de cabeças.'],
    ['O FINAGRO funciona com balança eletrônica?', 'Não. O FINAGRO não integra balança nem leitor de brinco eletrônico. O peso é digitado na ficha ou no lote, e o app calcula o ganho entre as pesagens.'],
    ['Consigo levar meus animais de outro sistema para o FINAGRO?', 'Sim, por planilha em CSV. O FINAGRO importa animais, despesas, receitas, fornecedores e estoque; arquivo do Excel precisa ser salvo como CSV antes.'],
  ],
  fontes: [
    { nome: 'JetBov, planos e preços (lido em 18/12/2026)', url: JB_PLANOS },
    { nome: 'JetBov, página inicial (lida em 18/12/2026)', url: JB_HOME },
  ],
  relacionados: ['melhores-aplicativos-de-gestao-rural', 'software-de-gestao-rural', 'aplicativo-para-controle-de-gado'],
};
