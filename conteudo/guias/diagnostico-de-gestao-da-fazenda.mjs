// Consulta-alvo: "diagnóstico de gestão da fazenda", "como saber se minha fazenda dá lucro", "controle de fazenda por
// onde começar" (briefing de 19/12/2026). Ferramenta: 10 perguntas de múltipla escolha (`diag`, ver scripts/guias.mjs e
// conteudo/guias/LEIA.md), nota de 0 a 10 e as 3 prioridades; mais duas perguntas que NÃO entram na nota (o que a
// fazenda produz e quantas cabeças tem), que ajustam o "Não se aplica" e indicam o plano. Teste:
// node scripts/diagnostico.test.mjs.
// REVISAR quando a Receita publicar os limites do exercício 2027 (costuma ser em março): o limite de R$ 177.920 da
// pergunta do imposto e as duas provas do IRPF abaixo valem para o exercício 2026.
import { PLANOS, TESTE_DIAS } from '../site.mjs';

const BRU = 'https://www.gov.br/agricultura/pt-br/assuntos/sanidade-animal-e-vegetal/saude-animal/programas-de-saude-animal/pncebt/controle-e-erradicacao-da-brucelose-e-tuberculose-pncebt';
const ARROBA = 'https://cloud.cnpgc.embrapa.br/sac/2012/07/19/454-quais-sao-as-diferencas-entre-peso-expresso-em-quilogramas-e-peso-em-arrobas/';
const IRPF = 'https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/quem';
const LCDPR = 'https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/manuais/orientacao-tributaria/irpf-atividade-rural.pdf';
const LEI = 'https://www.planalto.gov.br/ccivil_03/leis/l8023.htm';

// Preço do plano indicado pelo porte: copiado da página de planos do próprio site (conteudo/site.mjs, Planos v3), nunca
// escrito à mão aqui. Faixas de cabeças = animais com ficha de cada plano (50, 300, 1.500, sem limite).
const reais = (v) => `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const PLANO = Object.fromEntries(PLANOS.map((p) => [p.id, p]));
// O anual lidera (19/12/2026): o preço do ano vem primeiro, com o selo ao lado, e o mensal entre parênteses.
const plano = (id, lugar, texto) => {
  const p = PLANO[id];
  const ano = p.mes ? `${reais(p.ano)} no ano` : '', mes = p.mes ? `(ou ${reais(p.mes)} por mês)` : '';
  return { id, nome: p.nome, lugar, ano, mes,
    preco: p.mes ? `${ano} ${mes}` : 'Grátis para sempre, sem cartão',
    anual: p.mes > 0 && Math.abs(p.ano - p.mes * 10) < 0.01, texto, botao: p.mes ? 'Criar conta grátis' : 'Começar grátis' };
};
// Produção que só existe a partir de um plano: a lavoura está nos itens do Produtor em conteudo/site.mjs ("Estoque,
// lavoura e importar KMZ"), então o id vem de lá, nunca digitado. Leite e outra criação cabem no Grátis (lote sem
// limite, vacinas e dinheiro; reprodução e estoque já dizem "a partir do plano Produtor" no texto da prioridade).
const LAVOURA = PLANOS.find((p) => p.itens.some((i) => /\blavoura\b/i.test(i))).id;

export const provas = [
  { afirmacao: 'a arroba equivale a 14,788 kg e é arredondada para 15 kg', trecho: 'Equivale a 14,788 kg, mas habitualmente é arredondada para 15 kg', url: ARROBA },
  { afirmacao: 'a vacinação contra brucelose é obrigatória em todas as fêmeas bovinas e bubalinas de 3 a 8 meses', trecho: 'É obrigatória a vacinação de todas as fêmeas bovina e bubalina, de três a oito meses de idade, contra a brucelose', url: BRU, semNumero: 'a página escreve "de três a oito meses de idade"' },
  { afirmacao: 'a GTA de bovinos e bubalinos exige comprovação da vacina de brucelose na origem', trecho: 'A emissão de GTA para trânsito de bovinos ou bubalinos, qualquer que seja a finalidade, fica condicionada à comprovação de vacinação obrigatória contra a brucelose no estabelecimento de criação de origem dos animais', url: BRU },
  { afirmacao: 'os limites de obrigatoriedade são os do exercício 2026', trecho: 'Limites de valor para o exercício 2026 Veja a seguir os limites de valor que obrigam à entrega da declaração', url: IRPF },
  { afirmacao: 'no exercício 2026 a receita bruta da atividade rural acima de R$ 177.920 obriga a declarar', trecho: 'Motivo Limite Rendimentos tributáveis R$ 35.584,00 Rendimentos isentos* R$ 200.000,00 Receita bruta da atividade rural R$ 177.920,00', url: IRPF },
  { afirmacao: 'o LCDPR só é obrigatório com receita bruta acima de R$ 4,8 milhões', trecho: 'Atualmente somente está obrigado entregar o LCDPR o produtor rural que tenha auferido receita bruta total da atividade rural superior a R$ 4,8 milhões', url: LCDPR },
  { afirmacao: 'o resultado da atividade rural é a diferença entre as receitas recebidas e as despesas pagas no ano', trecho: 'Considera-se resultado da atividade rural a diferença entre os valores das receitas recebidas e das despesas pagas no ano-base', url: LEI },
];

export default {
  slug: 'diagnostico-de-gestao-da-fazenda',
  grupo: 'dinheiro',
  tipo: 'diagnostico',
  curto: 'Diagnóstico da fazenda',
  resumo: '10 perguntas, nota de 0 a 10 e por onde começar.',
  title: 'Diagnóstico de gestão da fazenda: sua nota em 2 minutos',
  description: 'Diagnóstico de gestão da fazenda grátis e sem cadastro: 10 perguntas, nota de 0 a 10 e as 3 prioridades para arrumar o controle do gado e do caixa.',
  h1: 'Diagnóstico de gestão da fazenda: sua nota de 0 a 10 em 2 minutos',
  pergunta: 'Como saber se a minha fazenda está bem controlada?',
  resposta: 'Responda as 10 perguntas sobre caixa, imposto, custo, estoque, equipe, pesagem, vacinas, reprodução, lotes e pasto. Cada resposta vale de 0 a 3 pontos, a pergunta que não vale para a sua fazenda sai da conta, e a página dá a nota de 0 a 10 com as 3 áreas mais fracas e o primeiro passo de cada uma.',
  tela: 'relatorios',
  atualizado: '2026-12-19',
  diag: {
    titulo: 'Faça o diagnóstico: 10 perguntas',
    aviso: 'Marque a rotina de hoje, não a que você pretende ter. A conta é feita aqui, no seu aparelho.',
    // Duas perguntas que NÃO entram na nota. `produz`: quem não marca a criação de uma pergunta (campo `vale`) recebe a
    // pergunta já em "Não se aplica" e pode mudar. `porte`: escolhe o bloco do plano no resultado (valor = id do plano).
    perfil: {
      produz: { pergunta: 'O que a fazenda produz?', dica: 'Marque quantas quiser. O que não for da sua fazenda já vem em Não se aplica.',
        opcoes: [['corte', 'Gado de corte'], ['leite', 'Gado de leite'], ['lavoura', 'Lavoura'], ['outra', 'Outra criação']],
        // Produção marcada → plano mínimo (id de PLANOS) e a frase que aparece no bloco do plano quando ela sobe o plano.
        minimo: { lavoura: LAVOURA },
        motivo: { lavoura: `Com lavoura, o plano começa no ${PLANO[LAVOURA].nome}: a lavoura entra a partir dele.` } },
      porte: { pergunta: 'Quantas cabeças a fazenda tem hoje?', dica: 'Serve só para indicar o plano que cabe.',
        opcoes: [['campo', 'Até 50'], ['essencial', '51 a 300'], ['profissional', '301 a 1.500'], ['avancado', 'Acima de 1.500']] },
    },
    planos: [
      plano('campo', 'resultado-plano-gratis', '1 fazenda, você e mais 1 pessoa e 50 animais com ficha, com caixa, vacinas, GTA e LCDPR.'),
      plano('essencial', 'resultado-plano-produtor', 'Até 300 animais com ficha, 2 fazendas e você e mais 3 pessoas, com reprodução e estoque.'),
      plano('profissional', 'resultado-plano-fazenda', 'Até 1.500 animais com ficha, 5 fazendas e você e mais 10 pessoas, com pesagem pela câmera.'),
      plano('avancado', 'resultado-plano-grande', 'Animais com ficha sem limite, 20 fazendas e você e mais 50 pessoas, com a planilha importada por nós.'),
    ],
    // Fica junto do botão do plano, à vista com qualquer porte (TESTE_DIAS e "sem cartão" vêm de conteudo/site.mjs).
    teste: `Toda conta nova ganha ${TESTE_DIAS} dias com tudo liberado, sem cartão.`,
    // Plano indicado: o do porte (sem porte, o 1º da lista) e, se alguma produção marcada pede plano maior
    // (`perfil.produz.minimo`), esse plano, com a produção que subiu em `motivo`. Função PURA, copiada como texto
    // para a página, como `calcular`. v = { produz: ['lavoura'], porte: 'campo' | null, ordem: [ids], minimo: {} }.
    indicar: (v) => {
      const i = v.ordem.indexOf(v.porte);
      let k = i < 0 ? 0 : i, motivo = null;
      v.produz.forEach((x) => { const m = v.ordem.indexOf(v.minimo[x]); if (m > k) { k = m; motivo = x; } });
      return { id: v.ordem[k], motivo };
    },
    semScript: 'Sem JavaScript a nota não aparece sozinha. Faça à mão: a primeira resposta de cada pergunta vale 0, a segunda 1, a terceira 2 e a quarta 3. Some os pontos, divida por 3 vezes o número de perguntas que valem para a sua fazenda e multiplique por 10.',
    perguntas: [
      { id: 'pesagem', tema: 'Pesagem e ganho de peso', pergunta: 'Como você acompanha o peso do gado?', vale: ['corte'], na: 'Não crio gado de corte',
        opcoes: [['Não peso, avalio no olho', 0], ['Peso só na hora de vender', 1], ['Peso o lote às vezes, sem anotar por animal', 2], ['Peso e anoto cada animal, com data', 3]],
        custo: 'Ganho de peso só existe com duas pesagens anotadas: o boi que não engorda come o mesmo pasto do que engorda, e a venda é negociada no chute. A arroba é de 15 kg, então quilo errado na balança vira arroba errada na hora de vender.',
        passo: 'Pese hoje uma amostra do lote e anote brinco, peso e data. Repita daqui a um mês: a diferença dividida pelos dias é o ganho de cada animal.',
        finagro: 'Cada pesagem fica na ficha do animal com o ganho entre uma e outra, e o app avisa os animais sem pesagem há mais de 60 dias. A pesagem pela câmera vem a partir do plano Fazenda.' },
      { id: 'custo', tema: 'Custo de produção', pergunta: 'Você sabe quanto custa produzir o que a fazenda vende?',
        opcoes: [['Não sei', 0], ['Tenho uma ideia, sem conta feita', 1], ['Somo as despesas do ano, sem dividir', 2], ['Sei o custo por cabeça, arroba ou hectare', 3]],
        custo: 'Quem não sabe o custo por unidade não sabe se a venda deu lucro ou só girou dinheiro, nem qual é o preço mínimo para aceitar a proposta do comprador.',
        passo: 'Some as despesas do último mês com a atividade (sal, ração, vacina, semente, adubo, mão de obra, combustível) e divida pelo que ela produz: cabeças, arrobas ou hectares.',
        finagro: 'Cada despesa e cada receita entram com o centro de custo, e os relatórios mostram o total de cada um. Na lavoura, a partir do plano Produtor, o custo por hectare sai pronto.' },
      { id: 'sanidade', tema: 'Vacinas e manejo sanitário', pergunta: 'As vacinas e os tratamentos ficam anotados, com data?', vale: ['corte', 'leite'], na: 'Não crio gado',
        opcoes: [['Não anoto', 0], ['Fica com o veterinário ou nas notas da loja', 1], ['Anoto no caderno, às vezes sem data', 2], ['Anoto cada vacina por animal ou lote, com data', 3]],
        custo: 'A vacina contra brucelose é obrigatória nas fêmeas bovinas e bubalinas de três a oito meses, e a GTA só é emitida com essa vacina comprovada na fazenda de origem. Prazo e forma de comprovar mudam de estado para estado: quem diz é a defesa agropecuária do seu. A dose anotada com data é o que evita perder o prazo.',
        passo: 'Na próxima vacinação, anote data, vacina, lote e número de cabeças num caderno que fica no curral.',
        finagro: 'Vacinas e tratamentos ficam na ficha do animal ou do lote, a tela O que vence lista as vacinas obrigatórias do seu estado e o app avisa as bezerras na idade da brucelose sem a vacina anotada.' },
      { id: 'reproducao', tema: 'Nascimentos e reprodução', pergunta: 'Você sabe quantas vacas pariram no ano e quais ficaram vazias?', vale: ['corte', 'leite'], na: 'Não tenho cria',
        opcoes: [['Não sei', 0], ['Sei de memória, mais ou menos', 1], ['Anoto os nascimentos, mas não a cobertura', 2], ['Anoto cobertura, diagnóstico e parto de cada vaca', 3]],
        custo: 'Vaca vazia come o ano inteiro sem dar bezerro. Taxa de prenhez e de natalidade só saem da anotação, e a vaca que não emprenha continua no rebanho.',
        passo: 'Liste as vacas de cria e marque ao lado de cada uma: pariu este ano, prenhe ou vazia. Leve a lista das vazias na próxima visita do veterinário.',
        finagro: 'Na reprodução, a partir do plano Produtor, você registra a cobertura e o app marca o parto previsto. Nascimento e desmame entram na ficha, e a taxa de prenhez sai do que foi lançado.' },
      { id: 'lotes', tema: 'Compra e venda por lote', pergunta: 'Quando vende um lote, você sabe se ele deu lucro?', vale: ['corte'], na: 'Não vendo gado em lote',
        opcoes: [['Não sei', 0], ['Sei quanto recebi, não quanto gastei', 1], ['Comparo compra e venda, sem as despesas do meio', 2], ['Sei compra, despesas e venda de cada lote', 3]],
        custo: 'Quando cada lote não fecha a própria conta, o lucro de um esconde o prejuízo de outro, e comprar de novo aquela categoria ou daquele fornecedor vira palpite.',
        passo: 'Pegue o último lote vendido e escreva quanto pagou, quanto gastou com ele na fazenda e quanto recebeu. A diferença é o resultado do lote.',
        finagro: 'Dê ao lote um centro de custo e lance nele a compra, as despesas e a venda: o relatório por centro de custo mostra o que entrou e o que saiu daquele lote.' },
      { id: 'caixa', tema: 'Caixa da fazenda separado do pessoal', pergunta: 'O dinheiro da fazenda fica separado do dinheiro da casa?',
        opcoes: [['Tudo junto, na mesma conta', 0], ['Separo de memória, sem anotar', 1], ['Conta separada, mas a retirada não é anotada', 2], ['Separado, com cada retirada anotada', 3]],
        custo: 'Com o caixa misturado, a fazenda parece dar lucro quando a família está bancando a lida, ou o contrário, e a conta do imposto sai torta.',
        passo: 'Abra hoje um caderno só da fazenda. Toda entrada e saída vai nele, e a retirada para a casa ganha linha própria, com valor e data.',
        finagro: 'Receitas, despesas, contas a pagar e a receber e o fluxo de caixa com o saldo previsto, e o relatório do mês de cada fazenda.' },
      { id: 'imposto', tema: 'Livro caixa (LCDPR) e imposto', pergunta: 'Na hora do imposto, as notas e as contas estão organizadas?',
        opcoes: [['Não sei o que preciso declarar', 0], ['Junto as notas numa caixa e entrego ao contador', 1], ['Anoto no caderno e guardo as notas', 2], ['Tenho o livro caixa em dia, com as notas', 3]],
        custo: 'No exercício 2026, receita bruta da atividade rural acima de R$ 177.920 obriga a declarar o imposto de renda, e acima de R$ 4,8 milhões o LCDPR é obrigatório. Juntar tudo no fim do ano é quando a nota se perde.',
        passo: 'Separe uma pasta por mês para as notas de compra e de venda. No fim do mês, some as entradas e as saídas.',
        finagro: 'O app gera o arquivo do LCDPR no leiaute da Receita já no plano Grátis, e o contador completa e valida. Receitas e despesas também saem em PDF e planilha.' },
      { id: 'estoque', tema: 'Estoque de insumos', pergunta: 'Você sabe quanto tem de sal, ração, vacina e remédio no depósito?',
        opcoes: [['Só vejo quando acaba', 0], ['Confiro olhando o depósito', 1], ['Anoto a compra, não o uso', 2], ['Anoto entrada e saída de cada insumo', 3]],
        custo: 'Insumo que acaba no meio do trato vira compra de emergência, sem tempo de pesquisar preço, e remédio vencido no depósito é dinheiro perdido.',
        passo: 'Conte o depósito hoje: produto, quantidade e validade. Na porta, uma folha recebe cada saco ou frasco que sai.',
        finagro: 'Estoque de insumos com entrada e saída a partir do plano Produtor, que também importa a sua planilha de estoque em .xlsx ou .csv.' },
      { id: 'pasto', tema: 'Lotação e pasto', pergunta: 'Você sabe quantas cabeças cada pasto aguenta?', vale: ['corte', 'leite'], na: 'Não tenho gado no pasto',
        opcoes: [['Não sei', 0], ['Vou pelo olho do capim', 1], ['Sei a área, mas não conto a lotação', 2], ['Sei a área e a lotação de cada pasto', 3]],
        custo: 'Pasto com gado demais perde capim e o gado para de ganhar peso. Com gado de menos, sobra capim que custou e não virou arroba.',
        passo: 'Escolha um pasto e anote a área, as cabeças que estão nele e o peso médio do lote. Com esses três números, a calculadora de taxa de lotação dá as unidades animais por hectare.',
        finagro: 'A área de cada pasto se mede pelo GPS do celular (3 áreas no Grátis, 30 no Produtor e sem limite no Fazenda), e o lote mostra as cabeças e o peso bruto.' },
      { id: 'equipe', tema: 'Quem lança os dados', pergunta: 'A equipe anota o serviço que faz na fazenda?', na: 'Trabalho sozinho',
        opcoes: [['A equipe não anota', 0], ['Anota quando lembra', 1], ['A equipe me avisa e eu anoto depois', 2], ['Cada um anota no dia o serviço que fez', 3]],
        custo: 'O que se anota dias depois chega com data errada ou não chega. E controle que depende de uma pessoa só para quando ela viaja ou adoece.',
        passo: 'Combine com a equipe que anotar faz parte do serviço: data, serviço, lote e quem fez, no caderno do curral.',
        finagro: 'Pessoas da equipe entram com papel e permissão (no Grátis, você e mais 1 pessoa), e o que é lançado sem sinal fica no celular e sobe quando a internet volta.' },
    ],
    niveis: [
      [0, 'Controle no começo', 'Quase nada da fazenda fica anotado hoje. Comece pelas prioridades abaixo, uma por semana, no papel mesmo.'],
      [3, 'Controle pela metade', 'Parte da fazenda está anotada e parte fica na memória. As prioridades mostram onde o dinheiro escapa sem aparecer.'],
      [6, 'Bem encaminhada', 'A base está feita. Falta fechar as áreas abaixo para saber o resultado de cada lote e de cada mês.'],
      [8.5, 'Fazenda bem controlada', 'Quase tudo está anotado e com data. Mantenha a rotina e use os números para decidir compra, venda e descarte.'],
    ],
    // Cada resposta vale pontos / máximo da pergunta; "Não se aplica" chega como null e SAI da média (e nunca vira
    // prioridade). A nota é a média das perguntas que valem vezes 10, com uma casa; nenhuma valendo = sem nota (null).
    // Prioridades: as perguntas que valem com resposta abaixo do máximo, da pior para a melhor. Empate: ORDEM FIXA DE
    // IMPORTÂNCIA para o dinheiro da fazenda (índices das perguntas): caixa (5), vacinas (2, travam a GTA), resultado
    // por lote (4), custo (1), pesagem (0), imposto (6), reprodução (3), estoque (7), pasto (8), equipe (9).
    calcular: (v) => {
      const ordem = [5, 2, 4, 1, 0, 6, 3, 7, 8, 9];
      const k = v.pontos.map((p, i) => (p === null || p === undefined || !(v.maximos[i] > 0) ? null : p / v.maximos[i]));
      const valem = k.filter((x) => x !== null);
      if (!valem.length) return { nota: null, nivel: null, prioridades: [], valem: 0 };
      const nota = Math.round(valem.reduce((s, x) => s + x, 0) / valem.length * 100) / 10;
      const nivel = nota < 3 ? 0 : nota < 6 ? 1 : nota < 8.5 ? 2 : 3;
      const posicao = (i) => (ordem.indexOf(i) < 0 ? 99 + i : ordem.indexOf(i));
      const prioridades = k.map((x, i) => [x, i]).filter((par) => par[0] !== null && par[0] < 1).sort((a, b) => a[0] - b[0] || posicao(a[1]) - posicao(b[1])).slice(0, 3).map((par) => par[1]);
      return { nota, nivel, prioridades, valem: valem.length };
    },
    nota: 'A nota mede a rotina de controle, não a qualidade do gado nem o lucro. Os números citados nas prioridades têm a fonte no fim da página.',
    exemplos: [
      { pontos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], nota: 0, nivel: 0, prioridades: [5, 2, 4] },
      { pontos: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3], nota: 10, nivel: 3, prioridades: [] },
      { pontos: [3, 3, 3, 3, 3, 0, 1, 2, 3, 3], nota: 8, nivel: 2, prioridades: [5, 6, 7] },
      { pontos: [1, 2, 0, 3, 1, 2, 3, 0, 2, 1], nota: 5, nivel: 1, prioridades: [2, 7, 4] },
      { pontos: [2, 2, 2, 2, 2, 2, 2, 2, 2, 3], nota: 7, nivel: 2, prioridades: [5, 2, 4] },
      { pontos: [3, 3, 3, 3, 3, 3, 3, 3, 3, 2], nota: 9.7, nivel: 3, prioridades: [9] },
      { pontos: [1, 1, 0, 1, 1, 0, 1, 1, 1, 1], nota: 2.7, nivel: 0, prioridades: [5, 2, 4] },
      { pontos: [3, 3, 3, null, 3, 3, 3, 3, 3, null], nota: 10, nivel: 3, prioridades: [] },
      { pontos: [null, 0, null, null, null, 3, 2, 1, null, 2], nota: 5.3, nivel: 1, prioridades: [1, 7, 6] },
    ],
  },
  secoes: [
    { h2: 'Como a nota é calculada', blocos: [
      { p: 'Cada pergunta tem quatro respostas, da rotina sem anotação nenhuma até a rotina com tudo anotado e com data. A pior vale **0 ponto** e a melhor vale **3**. Com as 10 perguntas valendo, o máximo é 30 pontos.' },
      { p: 'A nota é a soma dividida pelo máximo, vezes 10, com uma casa. Pergunta marcada como **Não se aplica** sai da conta: com 8 perguntas valendo, o máximo é 24, e 18 pontos dão nota 7,5.' },
      { p: 'As **3 prioridades** são as perguntas de menor ponto. No empate, vence a de mais peso no dinheiro da fazenda, nesta ordem: caixa, vacinas, resultado por lote, custo, pesagem, imposto, reprodução, estoque, pasto e equipe. Área com a melhor resposta ou fora da conta não entra.' },
      { tabela: { colunas: ['Pontos somados', 'Nota'], linhas: [['0', '0'], ['9', '3'], ['15', '5'], ['18', '6'], ['26', '8,7'], ['30', '10']], nota: 'Com as 10 perguntas valendo: pontos somados ÷ 3, com uma casa.' } },
    ] },
    { h2: 'O que cada nível quer dizer', blocos: [
      { tabela: { colunas: ['Nota', 'Nível', 'O que fazer'], linhas: [
        ['0 a 2,9', 'Controle no começo', 'Caderno do caixa e das vacinas'],
        ['3 a 5,9', 'Controle pela metade', 'Fechar o resultado de cada atividade'],
        ['6 a 8,4', 'Bem encaminhada', 'Fechar as áreas com nota baixa'],
        ['8,5 a 10', 'Fazenda bem controlada', 'Usar os números para decidir'],
      ] } },
      { p: 'Nota baixa não quer dizer fazenda ruim. Tem fazenda de gado bom que vende bem e não anota nada: ela só não sabe de onde vem o lucro nem para onde vai. O diagnóstico olha a **rotina de controle**, que é o que deixa repetir o que deu certo.' },
    ] },
    { h2: 'As 10 áreas que o diagnóstico olha', blocos: [
      { ul: [
        '**Pesagem:** a conta do ganho está na [calculadora de GMD](/calculadora-gmd).',
        '**Custo:** o passo a passo no [custo da arroba produzida](/custo-da-arroba-produzida) e no [custo por hectare](/custo-de-producao-por-hectare).',
        '**Vacinas:** o mês de cada dose no [calendário de vacinação](/calendario-de-vacinacao-bovina).',
        '**Reprodução:** prenhez e natalidade explicadas nos [índices zootécnicos](/indices-zootecnicos).',
        '**Lotes:** compra, despesa do meio e venda do mesmo lote, na mesma conta.',
        '**Caixa:** entradas, saídas e saldo previsto no [fluxo de caixa rural](/fluxo-de-caixa-rural).',
        '**Imposto:** quem precisa do livro caixa, no guia do [LCDPR](/lcdpr).',
        '**Estoque:** o que tem no depósito antes de faltar.',
        '**Pasto:** UA por hectare na [taxa de lotação](/taxa-de-lotacao).',
        '**Equipe:** o controle continua quando o dono viaja.',
      ] },
    ] },
    { h2: 'Como saber se a fazenda dá lucro', blocos: [
      { p: 'Lucro é o que sobra do que entrou depois de pagar o que saiu, no mesmo período e só da fazenda. Para o imposto de renda, a lei chama isso de resultado da atividade rural: a diferença entre as **receitas recebidas** e as **despesas pagas** no ano.' },
      { p: 'Essa conta só fecha com três coisas anotadas: o caixa da fazenda separado do da casa, toda despesa com nota ou recibo, e toda venda com valor e data.' },
      { p: 'Saber o total do ano ainda não diz de onde veio o lucro. O passo seguinte é dividir: custo por cabeça, custo por arroba e resultado de cada lote vendido. Com isso dá para ver qual categoria compensa e qual só ocupa pasto.' },
    ] },
    { h2: 'Controle de fazenda: por onde começar', blocos: [
      { ol: [
        'Faça o diagnóstico acima e anote a nota e as 3 prioridades.',
        'Ataque a primeira prioridade ainda hoje, com o passo que a página mostra.',
        'Na semana seguinte, passe para a segunda. Arrumar as 10 áreas de uma vez não funciona.',
        'Quando o caderno ficar grande demais, leve para uma [planilha de controle de gado](/planilha-de-controle-de-gado) ou para um aplicativo.',
        'Depois de um ou dois meses, refaça o diagnóstico e compare a nota.',
      ] },
      { p: 'O caderno resolve no começo. Ele começa a pesar quando são vários lotes, mais de uma pessoa anotando ou mais de uma fazenda: aí o controle no celular, com a equipe lançando na hora, poupa a digitação dobrada.' },
    ] },
    { h2: 'Para quem atende produtores', blocos: [
      { p: 'Veterinário, consultor, técnico de campo e contador podem usar a página na visita, no celular do produtor ou no seu. Ela não guarda carteira de clientes: o registro é o resultado impresso ou salvo em PDF.' },
      { ul: [
        '**Na visita:** respondam juntos. As 3 prioridades viram a pauta da conversa e o que conferir na volta.',
        '**Para guardar:** toque em **Imprimir** no resultado e escolha salvar em PDF, junto da ficha do cliente.',
        '**Na volta:** refaçam e comparem com o PDF. A nota que sobe mostra o trabalho feito.',
        '**Para seguir:** a [planilha de gestão rural](/planilha-de-gestao-rural) organiza o que as prioridades pediram, e o guia de [gestão rural](/gestao-rural) explica cada controle.',
      ] },
      { destaque: 'O diagnóstico é uma ferramenta de conversa. Ele não substitui a avaliação do veterinário, do agrônomo ou do contador.' },
    ] },
  ],
  noFinagro: { h2: 'As 10 áreas no FINAGRO', itens: [
    'O painel se monta pelo que a fazenda cria: gado de corte, leite, aves, suínos, peixes, abelhas, horta ou grãos.',
    'Quem já anota em planilha importa o arquivo .xlsx ou .csv sem converter: animais, despesas, receitas e fornecedores.',
    'Relatórios em PDF e em planilha para levar ao contador ou ao sócio.',
    'No iPhone, no Android e no navegador do computador, com a mesma conta.',
    'Grátis para sempre com 1 fazenda e 50 animais com ficha. Conta nova ganha 14 dias com tudo liberado.',
  ] },
  cta: { forte: 'Comece pela prioridade número 1, já no celular.', texto: 'Grátis para sempre: caixa, vacinas, LCDPR e 50 animais com ficha. Sem cartão.' },
  faqTitulo: 'Perguntas sobre o diagnóstico da fazenda',
  faq: [
    ['Como saber se a minha fazenda dá lucro?', 'Some o que entrou e o que saiu da fazenda no ano, com o caixa separado do da casa. A diferença é o resultado. Para saber de onde ele vem, divida o custo pelas cabeças ou pelas arrobas produzidas e compare com o preço de venda de cada lote.'],
    ['O diagnóstico guarda ou envia minhas respostas?', 'Não. A conta é feita no seu aparelho, na própria página, e nada é enviado. Ao fechar a página as respostas somem. Não pede nome, e-mail nem cadastro.'],
    ['Minha fazenda não tem gado de corte. O diagnóstico serve?', 'Serve. Marque o que a fazenda produz na primeira pergunta: as perguntas que só valem para gado já vêm em Não se aplica e saem da conta. A nota sai do caixa, do imposto, do custo, do estoque e da equipe.'],
    ['Veterinário ou consultor pode aplicar o diagnóstico com o cliente?', 'Pode. Respondam juntos, na visita, no celular do produtor ou no seu. A nota e as prioridades servem de pauta, e o botão Imprimir guarda o resultado em PDF para comparar depois.'],
    ['Quanto tempo leva o diagnóstico?', 'São 10 perguntas de múltipla escolha, com quatro respostas cada, e duas sobre a fazenda que não entram na nota. Quem conhece a rotina responde em cerca de 2 minutos.'],
  ],
  fontes: [
    { nome: 'Embrapa Gado de Corte, peso em quilogramas e em arrobas', url: ARROBA },
    { nome: 'Ministério da Agricultura, controle e erradicação da brucelose e tuberculose (PNCEBT)', url: BRU },
    { nome: 'Receita Federal, quem deve declarar o imposto de renda', url: IRPF },
    { nome: 'Receita Federal, orientação tributária da atividade rural (LCDPR)', url: LCDPR },
    { nome: 'Lei 8.023/1990, resultado da atividade rural', url: LEI },
  ],
  relacionados: ['gestao-rural', 'fluxo-de-caixa-rural', 'indices-zootecnicos'],
};
