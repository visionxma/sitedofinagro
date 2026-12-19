// Páginas de quem chega pelo Instagram (bio, story, reels e anúncio), 07/12/2026, pedido do Victor.
// Clone de 4 referências escolhidas por ele, trocando só o conteúdo e a marca:
//   copilot.money   → 1ª tela: UMA frase grande no centro e a arte do app (três celulares com as telas reais) subindo do pé;
//   organizze.com.br → abaixo da frase, o ganho concreto e os dois selos de loja logo no topo;
//   irancho.com.br  → a copy na língua do pecuarista (rentabilidade e facilidade) e o bloco de perguntas e respostas;
//   farmbrite.com   → uma página por tipo de criação (as filhas /instagram/gado-de-corte, /gado-de-leite, /custos).
// Tudo aqui é fato do app (conteudo/site.mjs) ou conta à vista; nada de número, prêmio ou depoimento inventado.
// Gera: node scripts/instagram.mjs && node scripts/gerar.mjs
import { ENTIDADE, PERGUNTAS, TESTE_DIAS } from './site.mjs';

// Origem do cadastro (manual captacao-comeca-pela-origem-do-cadastro): todo link ao app leva de onde a pessoa veio.
export const UTM = (pagina, lugar) => `${ENTIDADE.app}?utm_source=instagram&utm_medium=social&utm_campaign=lp-instagram&utm_content=${pagina}-${lugar}`;

const p = (q, a, href, rotulo) => [q, a, href, rotulo];

export const PAGINAS_IG = [
  {
    caminho: '/instagram', slug: 'instagram', curto: 'Início',
    titulo: 'FINAGRO: o app do produtor rural, grátis no celular',
    descricao: 'Rebanho, vacinas, GTA e o dinheiro da fazenda no celular, até sem sinal no curral. Grátis para sempre, sem cartão. Baixe no iPhone ou no Android.',
    resumo: 'Para quem chega pelo Instagram: o que o FINAGRO faz, as telas reais, uma página por criação e as perguntas frequentes.',
    kicker: 'Gestão rural no celular · grátis para sempre',
    h1: ['Saiba quanto a sua', 'fazenda <em>lucra.</em>'],
    sub: 'Rebanho, vacinas, GTA e dinheiro no mesmo app, até sem sinal no curral.',
    telas: [['animais', 'Rebanho: a lista dos animais com brinco, raça e peso'], ['fluxo', 'Fluxo de caixa: entradas, saídas e saldo da fazenda no mês'], ['tarefas', 'Tarefas do dia: vacina que vence e o que fazer hoje']],
    dor: {
      titulo: ['O que a caderneta', '<em>não soma</em> custa caro.'],
      itens: [
        ['18', 'arrobas', 'é o que leva um boi de 540 kg que morre por uma vacina esquecida (rendimento de 50%).'],
        ['1', 'vacina vencida', 'trava a GTA do lote inteiro na hora de vender.'],
        ['0', 'reais', 'para começar: o plano Grátis não tem prazo nem pede cartão.'],
      ],
    },
    recursos: [
      ['animais', 'Rebanho', 'Cada boi com <em>ficha e peso.</em>', 'Brinco, raça, lote, pesagem e ganho de peso. A ficha do animal fica no bolso, no curral e no escritório.'],
      ['fluxo', 'Dinheiro', 'O lucro do mês, <em>sem planilha.</em>', 'Venda de gado, compra de ração e conta a pagar no mesmo lugar, com o saldo previsto e o relatório em PDF.'],
      ['tarefas', 'Sanidade', 'A vacina <em>avisa antes</em> de vencer.', 'O app avisa a vacina antes de vencer e mostra o que fazer hoje na fazenda. A GTA emitida fica guardada, com a validade e o PDF. Sem limite, inclusive no Grátis.'],
    ],
    faqTitulo: 'Perguntas de quem está começando',
    faq: [],
  },
  {
    caminho: '/instagram/gado-de-corte', slug: 'gado-de-corte', curto: 'Gado de corte',
    titulo: 'App para gado de corte: peso, arroba e lucro por lote',
    descricao: 'Pesagem, ganho de peso, vacinas, GTA e o custo de cada lote de gado de corte no celular. Plano grátis para sempre, com 50 animais com ficha.',
    resumo: 'Para quem cria gado de corte: pesagem e ganho de peso, lote, vacina, GTA, cotação do boi e o lucro de cada lote no app.',
    kicker: 'Gado de corte · cria, recria e engorda',
    h1: ['Quanto cada lote', 'te dá de <em>lucro?</em>'],
    sub: 'Pesagem, ganho de peso, vacina e GTA do gado de corte no celular, com a cotação do boi ao lado do seu custo.',
    telas: [['lotes', 'Lotes do rebanho com a quantidade de cabeças de cada um'], ['animais', 'Rebanho: a lista dos animais com brinco, raça e peso'], ['cotacoes', 'Cotação do boi gordo da semana, pela CONAB']],
    dor: {
      titulo: ['Vender no escuro', 'é <em>perder arroba.</em>'],
      itens: [
        ['18', 'arrobas', 'num boi de 540 kg (rendimento de 50%): é o que vai embora com um animal perdido por descuido.'],
        ['1', 'pesagem', 'por lote já mostra o ganho de peso de cada período, sem conta à mão.'],
        ['50', 'animais', 'com ficha no plano Grátis, e lote sem limite de cabeças em qualquer plano.'],
      ],
    },
    recursos: [
      ['lotes', 'Lotes', 'Lote de qualquer tamanho, <em>sem limite.</em>', 'Separe cria, recria e engorda. O lote não tem limite de cabeças em nenhum plano, nem no Grátis.'],
      ['animais', 'Pesagem', 'O ganho de peso <em>na ficha.</em>', 'Cada pesagem fica na ficha do animal e no lote, com a evolução do peso. No plano Fazenda, dá para pesar pela câmera.'],
      ['cotacoes', 'Mercado', 'A arroba do dia <em>ao lado do custo.</em>', 'A cotação da semana pela CONAB para vender e comprar com o número na mão.'],
    ],
    faqTitulo: 'Perguntas de quem cria gado de corte',
    faq: [
      p('O FINAGRO serve para cria, recria e engorda?', 'Serve para as três fases. Você separa os animais em lotes (bezerros, garrotes, boi de engorda), pesa o lote ou o animal e vê o ganho de peso de cada período. O lote não tem limite de cabeças em nenhum plano, e cada animal pode ter ficha com brinco, raça e peso.', '/cria-recria-e-engorda', 'Ler o guia de cria, recria e engorda'),
      p('Como eu calculo o GMD do gado no app?', 'Lançando as pesagens. Cada pesagem fica na ficha do animal e no lote, e o app mostra a evolução do peso e o ganho de cada período. Para uma conta rápida fora do app, a calculadora de GMD do site recebe o peso de entrada, o de saída e os dias.', '/calculadora-gmd', 'Abrir a calculadora de GMD'),
      p('Quanto vale o meu lote em arrobas?', 'A calculadora de arroba do site recebe o peso vivo, o rendimento de carcaça e o preço e mostra quanto o lote vale. Dentro do app, a cotação do boi gordo da semana, pela CONAB, aparece ao lado do seu custo, para você vender com o número na mão.', '/calculadora-de-arroba', 'Abrir a calculadora de arroba'),
    ],
  },
  {
    caminho: '/instagram/gado-de-leite', slug: 'gado-de-leite', curto: 'Gado de leite',
    titulo: 'App para gado de leite: litros, vacas e custo do litro',
    descricao: 'Produção de leite, vacas, reprodução, vacinas e o custo do litro no celular. Plano grátis para sempre, do sítio com 12 vacas à fazenda leiteira.',
    resumo: 'Para quem tira leite: produção do dia, vacas, reprodução com parto previsto, vacinas e o custo do litro no app.',
    kicker: 'Gado de leite · do sítio à fazenda leiteira',
    h1: ['Quanto custa', 'cada <em>litro</em> de leite?'],
    sub: 'A produção do dia, as vacas, a reprodução e as contas do leite no celular, até sem sinal no curral.',
    telas: [['tarefas', 'Tarefas do dia: vacina que vence e o que fazer hoje'], ['producao', 'Produção da fazenda registrada por dia'], ['animais', 'Rebanho: a lista dos animais com brinco, raça e peso']],
    dor: {
      titulo: ['Leite sem conta', 'vira <em>prejuízo calado.</em>'],
      itens: [
        ['12', 'vacas', 'já pedem controle: o painel do leiteiro mostra o leite do dia e a reprodução.'],
        ['1', 'parto previsto', 'perdido é uma lactação que atrasa. O app lembra a data.'],
        ['0', 'reais', 'para começar: o plano Grátis não tem prazo nem pede cartão.'],
      ],
    },
    recursos: [
      ['producao', 'Produção', 'O leite do dia <em>anotado na hora.</em>', 'Lance a produção no curral, mesmo sem sinal: sobe sozinha quando a internet volta.'],
      ['animais', 'Vacas', 'Cada vaca com <em>ficha e histórico.</em>', 'Brinco, raça, vacinas e reprodução com o parto previsto. A reprodução e os índices entram no plano Produtor.'],
      ['fluxo', 'Custo do litro', 'O que entra e o que sai <em>do leite.</em>', 'Ração, mão de obra e o pagamento do laticínio no fluxo de caixa, para saber quanto sobra por litro.'],
    ],
    faqTitulo: 'Perguntas de quem tira leite',
    faq: [
      p('O FINAGRO serve para quem tira leite?', 'Serve. Você conta que produz leite e quantas vacas tem, e o painel abre no que importa: o leite do dia, as vacas e a reprodução com o parto previsto. Vacinas, dinheiro e tarefas não têm limite em nenhum plano, inclusive no Grátis.', '/controle-leiteiro', 'Ler o guia de controle leiteiro'),
      p('Como eu calculo o custo do litro de leite?', 'Somando o que a atividade gasta no mês (ração, sal, mão de obra, energia, sanidade) e dividindo pelos litros produzidos. No app, as despesas do leite ficam no fluxo de caixa e a produção no registro do dia; o guia do site mostra a conta passo a passo.', '/custo-do-litro-de-leite', 'Ver a conta do custo do litro'),
      p('O app lembra o parto e o cio das vacas?', 'Lembra o parto. Na reprodução, você lança a cobertura ou a inseminação e o app calcula o parto previsto e avisa a data. A reprodução e os índices do rebanho entram no plano Produtor, ou saem avulsos por R$ 9,90 por mês.', '/calculadora-de-gestacao-bovina', 'Abrir a calculadora de gestação'),
    ],
  },
  {
    caminho: '/instagram/custos', slug: 'custos', curto: 'Custos da fazenda',
    titulo: 'Custo de produção da fazenda no celular, grátis',
    descricao: 'Receitas, despesas, contas a pagar e o custo da arroba e do litro no celular. Fluxo de caixa da fazenda e LCDPR, com plano grátis para sempre.',
    resumo: 'Para quem quer saber quanto a fazenda gasta e lucra: receitas, despesas, contas, fluxo de caixa, custo por atividade e LCDPR no app.',
    kicker: 'Custos e lucro da fazenda',
    h1: ['Onde vai o dinheiro', 'da sua <em>fazenda?</em>'],
    sub: 'Receitas, despesas e contas a pagar no celular, com o saldo do mês e o custo de cada atividade.',
    telas: [['contas', 'Contas a pagar e a receber da fazenda'], ['fluxo', 'Fluxo de caixa: entradas, saídas e saldo da fazenda no mês'], ['relatorios', 'Relatórios da fazenda em PDF e planilha']],
    dor: {
      titulo: ['Quem não anota o custo', '<em>vende no prejuízo.</em>'],
      itens: [
        ['12', 'meses', 'de despesas viram o arquivo do LCDPR no leiaute da Receita, pronto para o contador.'],
        ['1', 'lugar só', 'para a venda do gado, a compra de ração e a conta que vence.'],
        ['0', 'planilha', 'para manter: o app soma sozinho e mostra o saldo previsto.'],
      ],
    },
    recursos: [
      ['contas', 'Contas', 'A conta que vence <em>avisa antes.</em>', 'Contas a pagar e a receber com data e valor, para nada vencer no esquecimento.'],
      ['fluxo', 'Fluxo de caixa', 'O saldo do mês <em>na palma da mão.</em>', 'Entradas e saídas por atividade e por fazenda, com o saldo previsto e o centro de custo.'],
      ['relatorios', 'Relatórios', 'PDF e planilha <em>para o contador.</em>', 'Relatório em PDF e CSV e o arquivo do LCDPR no leiaute da Receita, com os lançamentos do ano.'],
    ],
    faqTitulo: 'Perguntas sobre custos e dinheiro da fazenda',
    faq: [
      p('Como eu sei o custo de produção da fazenda?', 'Lançando cada despesa na atividade certa (gado, leite, lavoura) e cada venda como receita. O app soma por atividade e por fazenda e mostra o saldo. O guia do site explica o custo por hectare e a calculadora de custo da arroba faz a conta do gado.', '/custo-de-producao-por-hectare', 'Ler o guia de custo por hectare'),
      p('Quanto custa produzir uma arroba?', 'É a soma do que o gado gastou no período (ração, sal, sanidade, mão de obra, arrendamento) dividida pelas arrobas produzidas. A calculadora do site faz essa conta, e no app as despesas do rebanho ficam separadas das outras atividades.', '/custo-da-arroba-produzida', 'Calcular o custo da arroba'),
      p('O fluxo de caixa do app serve para o banco e o contador?', 'Serve de base. O app tira relatórios em PDF e planilha e gera o arquivo do LCDPR no leiaute da Receita Federal; o contador confere, completa os dados e valida no programa da Receita. Para crédito, o simulador do Pronaf mostra as taxas de referência.', '/fluxo-de-caixa-rural', 'Ler o guia de fluxo de caixa rural'),
    ],
  },
];

// FAQ de cada página: as do assunto primeiro e, depois, as perguntas gerais do site (sem repetir), para ter 20 ou mais.
for (const pg of PAGINAS_IG) {
  const ja = new Set(pg.faq.map((x) => x[0]));
  pg.faq = [...pg.faq, ...PERGUNTAS.filter((x) => !ja.has(x[0]))];
}

export { ENTIDADE, TESTE_DIAS };
