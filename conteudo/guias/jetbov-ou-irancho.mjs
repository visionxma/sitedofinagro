// Página de comparação. Consultas-alvo (estudo de demanda de 18/12/2026): "JetBov ou iRancho", "iRancho preço",
// "iRancho ou JetBov qual o melhor". Regra: de cada concorrente só entra o que o SITE OFICIAL publica, com o trecho em
// `provas` (empresa: true), lido em 18/12/2026. O quadro "Compare os Planos" do iRancho é imagem (faixas de 1 a 500 e
// acima de 501 animais, sem valor em reais): imagem não se confere por texto, então a página diz só o que o texto prova.
// Revisão de 18/12/2026: a FAQ do iRancho ("ainda não está disponível para IOS") ficou velha; a App Store brasileira lista
// iRancho Campo, iRancho Confinamento e iRancho RePro (Rancho Soluções em Tecnologia) e, do JetBov, JetBov de Curral, de
// pasto e gestor (itunes.apple.com/search, 18/12/2026). O preço do JetBov Digital (R$ 109,90/mês, até 100 animais) foi
// lido na tela de pay.jetbov.com; ver o comentário em alternativa-ao-jetbov.mjs.
// A página é do FINAGRO e abre e fecha pelo valor dele; concorrente entra com fato neutro, fonte e data
// (manual pagina-de-comparacao-valoriza-o-nosso-produto), e a página diz o que o FINAGRO não faz.
import { provas as provasJetbov } from './alternativa-ao-jetbov.mjs';

const IR_HOME = 'https://www.irancho.com.br/';
const IR_FAQ = 'https://www.irancho.com.br/perguntas-frequentes/';
const JB_PLANOS = 'https://jetbov.com/planos-e-precos/';
const JB_HOME = 'https://jetbov.com/';
const JB_PAGAMENTO = 'https://pay.jetbov.com/';
const IR_APP = 'https://apps.apple.com/br/app/irancho-campo/id6755485151';
const JB_APP = 'https://apps.apple.com/br/app/jetbov-de-curral/id6749086703';

export const provas = [
  ...provasJetbov.filter((p) => /[Ss]ob consulta|01 Fazenda|Financeiro e Fluxo|offline|teste grátis de 7 dias|1 dia útil|gado de corte|Comprar|lojas da Apple/.test(p.trecho)),
  { afirmacao: 'iRancho: planos divididos por faixa de rebanho, pagos pela quantidade de animais', trecho: 'Os nossos planos são divididos por faixa de rebanho, desta forma, você paga de acordo com a quantidade de animais existentes em sua fazenda', url: IR_FAQ, empresa: true },
  { afirmacao: 'iRancho: acima de 10 mil animais o plano é por contato', trecho: 'A iRancho tem um plano pra você! Planos acima de 10 mil animais, fale conosco', url: IR_HOME, empresa: true },
  { afirmacao: 'iRancho: cadastro de fazendas ilimitado, preço por faixa de animais', trecho: 'No iRancho, o cadastro de fazendas é ilimitado. Nossos planos e preços funcionam por faixa de animais e não por quantidades de fazendas', url: IR_FAQ, empresa: true },
  { afirmacao: 'iRancho: multiusuário, com quantos colaboradores o produtor quiser', trecho: 'O iRancho é multiusuário. Você pode cadastrar todos ou quantos colaboradores julgar necessário', url: IR_FAQ, empresa: true },
  { afirmacao: 'iRancho: apresentação e teste gratuito depois do formulário', trecho: 'Informe seus dados para receber a apresentação do sistema e o teste gratuito', url: IR_HOME, empresa: true },
  { afirmacao: 'iRancho: app iRancho Campo na App Store, para iPhone', trecho: 'O iRancho Campo é a ferramenta ideal para registrar informações diretamente no pasto', url: IR_APP, empresa: true },
  { afirmacao: 'iRancho: aplicativo para Android', trecho: 'para smartphones com sistema operacional Android', url: IR_FAQ, empresa: true },
  { afirmacao: 'JetBov: app JetBov de Curral na App Store, para iPhone', trecho: 'O JetBov de Curral é o aplicativo ideal para transformar a coleta de dados da sua fazenda', url: JB_APP, empresa: true },
  { afirmacao: 'iRancho: gestão financeira da propriedade, segundo a página inicial', trecho: 'Realize a gestão financeira da propriedade; Controle o estoque de produtos e insumos', url: IR_HOME, empresa: true },
  { afirmacao: 'iRancho: curral e aplicativo funcionam sem internet', trecho: 'Toda a parte do curral (manejos) e o Aplicativo iRancho funcionam sem internet', url: IR_FAQ, empresa: true },
  { afirmacao: 'iRancho: conecta brincos, bastões, balanças e leitores RFID', trecho: 'O iRancho faz conexão com brincos, bastões, balanças e leitores RFID de diferentes marcas', url: IR_FAQ, empresa: true },
  { afirmacao: 'iRancho: confinamento é módulo contratado à parte', trecho: 'Uma de nossas soluções é o iRancho Confinamento, módulo que pode ser contratado à parte', url: IR_FAQ, empresa: true },
  { afirmacao: 'iRancho: atendimento de domingo a domingo', trecho: 'Nossa equipe presta um atendimento personalizado, estando disponível de domingo a domingo', url: IR_FAQ, empresa: true },
  { afirmacao: 'iRancho: feito para cria, recria, engorda ou ciclo completo', trecho: 'O iRancho é para quem faz cria, recria, engorda ou ciclo completo', url: IR_FAQ, empresa: true },
];

export default {
  slug: 'jetbov-ou-irancho',
  grupo: 'escolha',
  tipo: 'comparativo',
  curto: 'JetBov ou iRancho',
  resumo: 'JetBov e iRancho lado a lado, e o FINAGRO de preço aberto.',
  title: 'JetBov ou iRancho: preço, teste e qual escolher',
  description: 'JetBov ou iRancho: o que cada site publica sobre preço, teste, balança e celular, e o FINAGRO, de preço aberto: plano Grátis e pagos de R$ 29,90 a R$ 199,90.',
  h1: 'JetBov ou iRancho: qual escolher e o que comparar antes de contratar',
  pergunta: 'JetBov ou iRancho: qual escolher para a fazenda de gado de corte?',
  resposta: 'Os dois são sistemas de pecuária de corte que ligam balança e leitor RFID. O iRancho cobra por faixa de rebanho, sem valor no site; o JetBov mostrava, em 18/12/2026, R$ 109,90 por mês no nível Digital, até 100 animais; os outros níveis, sob consulta. O FINAGRO não liga balança e tem Grátis para sempre e pagos de R$ 29,90 a R$ 199,90.',
  tela: 'animais',
  atualizado: '2026-12-18',
  secoes: [
    { h2: 'Quanto custam o JetBov e o iRancho?', blocos: [
      { p: 'O iRancho não mostra o valor em reais no site, e o JetBov mostra só o do nível Pecuária Digital, na página de pagamento. Nos outros casos, o produtor preenche um formulário e espera o contato; no JetBov, o site fala em até 1 dia útil. Até lá, a conta do ano não fecha.' },
      { ul: [
        '**JetBov:** a página de planos, lida em 18/12/2026, mostra quatro níveis (Pecuária Digital, de Precisão, de Decisão e Corporativo), todos **sob consulta**. No Pecuária Digital, o botão Comprar leva à [página de pagamento](https://pay.jetbov.com/), que mostrava **R$ 109,90 por mês** para até 100 animais, com faixas até 2.000 animais.',
        '**iRancho:** o site informa que os planos são divididos por faixa de rebanho e que o produtor paga pela quantidade de animais; acima de 10 mil animais, o caminho é falar com a empresa. O quadro de planos do site não traz valor.',
        '**FINAGRO:** o preço está no site. Grátis para sempre; Produtor a R$ 29,90 por mês, Fazenda a R$ 69,90 e Grande a R$ 199,90, e no anual cada um sai pelo preço de dez meses.',
      ] },
    ] },
    { h2: 'O que cada um publica, lado a lado?', blocos: [
      { tabela: { colunas: ['O que se compara', 'JetBov', 'iRancho', 'FINAGRO'], linhas: [
        ['Preço no site', 'Digital: R$ 109,90 por mês até 100 animais; os outros sob consulta', 'Não é público (por faixa de rebanho)', 'Grátis; pagos de R$ 29,90 a R$ 199,90 por mês'],
        ['Como testar', 'Teste grátis de 7 dias, sem cartão, depois do formulário', 'Teste gratuito depois do formulário', '14 dias com tudo liberado, sem cartão, direto no app'],
        ['Fazendas', 'Até 1 no nível Pecuária Digital', 'Ilimitadas; o preço vem pelos animais', '1 no Grátis, 2 no Produtor, 5 no Fazenda e 20 no Grande'],
        ['Pessoas na conta', 'Ilimitadas no Pecuária Digital', 'Quantos colaboradores quiser', 'Você e mais 1 no Grátis, até você e mais 50 no Grande'],
        ['Balança e RFID', 'Sim, pelos apps de coleta', 'Sim: brincos, bastões, balanças e leitores RFID', 'Não integra; o peso é digitado'],
        ['Sem internet', 'Coleta offline pelo app', 'Curral e app sem internet', 'Lança sem sinal e sobe depois'],
        ['iPhone e Android', 'Apps na App Store e na loja do Android', 'Apps na App Store e app no Android', 'App na App Store, no Android (Google Play ou APK) e navegador'],
        ['Financeiro e fluxo de caixa', 'A partir do nível Pecuária de Precisão', 'Gestão financeira, segundo o site', 'Já no plano Grátis'],
      ], nota: 'JetBov: página de planos, página inicial e página de pagamento; iRancho: página inicial e perguntas frequentes; App Store do Brasil; tudo lido em 18/12/2026. FINAGRO: preços e limites do site finagro.app. Condições mudam: confirme no site de cada um.' } },
    ] },
    { h2: 'Qual escolher para o tamanho da sua fazenda?', blocos: [
      { p: 'Depende do que manda no seu curral. Pelo que os sites publicam:' },
      { ul: [
        'Se a rotina depende de balança, bastão e leitor RFID ligados ao sistema, JetBov e iRancho fazem isso, e o iRancho cita brincos, bastões, balanças e leitores de diferentes marcas.',
        'Se você tem muitas fazendas e quer pagar pelos animais, e não pelo número de propriedades, o iRancho informa fazendas ilimitadas e preço por faixa de rebanho. Confinamento é módulo à parte.',
        'Se a equipe usa iPhone no campo, os três têm app na App Store: o iRancho com o iRancho Campo, o Confinamento e o RePro, e o JetBov com os apps de curral, de pasto e do gestor.',
        'Se você quer saber o preço antes de falar com alguém e começar hoje, o FINAGRO tem plano Grátis sem prazo e planos pagos com valor no site, mensal ou anual.',
      ] },
      { p: 'Quer ver só o JetBov contra uma opção de preço aberto? Leia a página [alternativa ao JetBov](/alternativa-ao-jetbov). Para mais sistemas lado a lado, veja [os melhores aplicativos de gestão rural](/melhores-aplicativos-de-gestao-rural).' },
    ] },
    { h2: 'O que o FINAGRO não faz', blocos: [
      { p: 'Comparação séria diz os dois lados. O FINAGRO não integra balança, bastão nem leitor de brinco eletrônico: o peso é digitado na ficha do animal ou do lote, e o app calcula o ganho entre as pesagens. No plano Fazenda dá para pesar pela câmera do celular, sem balança, mas nada se liga a equipamento de curral.' },
      { p: 'O FINAGRO também não certifica rastreabilidade e não emite nota fiscal nem GTA dentro do app. Se a fazenda precisa de alguma dessas coisas, peça para ver funcionando na demonstração do JetBov ou do iRancho.' },
      { destaque: 'Esta página compara informação pública dos sites. O FINAGRO é nosso. Antes de contratar qualquer sistema, teste com os dados da sua fazenda e peça o preço por escrito.' },
    ] },
    { h2: 'O que perguntar na demonstração', blocos: [
      { ol: [
        'Quanto custa por mês e por ano para o meu número de animais e de fazendas, com o valor por escrito?',
        'Há taxa de implantação, treinamento ou módulo cobrado à parte?',
        'O aplicativo funciona no celular que a minha equipe usa, inclusive iPhone, e lança sem sinal?',
        'Consigo tirar meus dados em planilha e em PDF se eu quiser sair?',
      ] },
      { p: 'No FINAGRO essas respostas estão no site: preço aberto, anual pelo preço de dez meses, app no iPhone e no Android, lançamento sem sinal e relatórios em PDF e em planilha em qualquer plano.' },
    ] },
  ],
  noFinagro: { h2: 'O que o FINAGRO entrega na fazenda de corte', itens: [
    'Ficha de cada animal com brinco, raça, sexo, nascimento, peso e foto, e lote de qualquer tamanho.',
    'Pesagens com o ganho entre elas, vacinas, reprodução com parto previsto e registro das GTAs emitidas.',
    'Receitas, despesas, contas a pagar e a receber e fluxo de caixa, já no plano Grátis.',
    'App no iPhone e no Android, lançamento sem sinal e a mesma conta no navegador do computador.',
  ] },
  cta: { forte: 'Preço aberto e teste sem formulário: comece hoje.', texto: '14 dias com tudo liberado, sem cartão. Depois, Grátis ou planos desde R$ 29,90 por mês.' },
  faqTitulo: 'Perguntas sobre JetBov, iRancho e alternativas',
  faq: [
    ['Quanto custa o iRancho?', 'O site do iRancho não mostra o valor. Ele informa que os planos são por faixa de rebanho, pagos pela quantidade de animais, e que acima de 10 mil animais o plano é combinado com a empresa.'],
    ['Quanto custa o JetBov?', 'Na página de planos, lida em 18/12/2026, os quatro níveis aparecem como sob consulta. No Pecuária Digital, o botão Comprar leva à página de pagamento, que mostrava R$ 109,90 por mês para até 100 animais, com faixas até 2.000 animais.'],
    ['O iRancho funciona no iPhone?', 'Funciona. A App Store do Brasil lista o iRancho Campo, o iRancho Confinamento e o iRancho RePro, da Rancho Soluções em Tecnologia, consultada em 18/12/2026. As perguntas frequentes do site ainda dizem que o app é só para Android.'],
    ['JetBov e iRancho funcionam sem internet?', 'Sim. O JetBov informa coleta offline pelo aplicativo, e o iRancho informa que o curral e o aplicativo funcionam sem internet. O FINAGRO também lança sem sinal e sobe quando a internet volta.'],
    ['O FINAGRO liga com balança eletrônica?', 'Não. O FINAGRO não integra balança, bastão nem leitor de brinco eletrônico. O peso é digitado na ficha ou no lote, e o app calcula o ganho entre as pesagens.'],
  ],
  fontes: [
    { nome: 'JetBov, planos e preços (lido em 18/12/2026)', url: JB_PLANOS },
    { nome: 'JetBov, página inicial (lida em 18/12/2026)', url: JB_HOME },
    { nome: 'iRancho, página inicial (lida em 18/12/2026)', url: IR_HOME },
    { nome: 'iRancho, perguntas frequentes (lidas em 18/12/2026)', url: IR_FAQ },
    { nome: 'JetBov, página de pagamento do nível Pecuária Digital (aberta em 18/12/2026)', url: JB_PAGAMENTO },
    { nome: 'App Store do Brasil, iRancho Campo (consultada em 18/12/2026)', url: IR_APP },
    { nome: 'App Store do Brasil, JetBov de Curral (consultada em 18/12/2026)', url: JB_APP },
  ],
  relacionados: ['alternativa-ao-jetbov', 'melhores-aplicativos-de-gestao-rural', 'software-de-gestao-rural'],
};
