// Consulta-alvo: "diagnóstico de gestão da fazenda", "como saber se minha fazenda dá lucro", "controle de fazenda por
// onde começar" (briefing de 19/12/2026). Ferramenta: 10 perguntas de múltipla escolha (`diag`, ver scripts/guias.mjs),
// nota de 0 a 10 e as 3 prioridades. Teste: node scripts/diagnostico.test.mjs.
const BRU = 'https://www.gov.br/agricultura/pt-br/assuntos/sanidade-animal-e-vegetal/saude-animal/programas-de-saude-animal/pncebt/controle-e-erradicacao-da-brucelose-e-tuberculose-pncebt';
const ARROBA = 'https://cloud.cnpgc.embrapa.br/sac/2012/07/19/454-quais-sao-as-diferencas-entre-peso-expresso-em-quilogramas-e-peso-em-arrobas/';
const IRPF = 'https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/quem';
const LCDPR = 'https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/manuais/orientacao-tributaria/irpf-atividade-rural.pdf';
const LEI = 'https://www.planalto.gov.br/ccivil_03/leis/l8023.htm';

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
  tipo: 'calculadora',
  curto: 'Diagnóstico da fazenda',
  resumo: '10 perguntas, nota de 0 a 10 e por onde começar.',
  title: 'Diagnóstico de gestão da fazenda: sua nota em 2 minutos',
  description: 'Diagnóstico de gestão da fazenda grátis e sem cadastro: 10 perguntas, nota de 0 a 10 e as 3 prioridades para arrumar o controle do gado e do caixa.',
  h1: 'Diagnóstico de gestão da fazenda: sua nota de 0 a 10 em 2 minutos',
  pergunta: 'Como saber se a minha fazenda está bem controlada?',
  resposta: 'Responda as 10 perguntas abaixo sobre pesagem, custo, vacinas, reprodução, lotes, caixa, imposto, estoque, pasto e equipe. Cada resposta vale de 0 a 3 pontos e a página dá uma nota de 0 a 10, com as 3 áreas de pior resposta e o primeiro passo de cada uma. Nada é enviado e não pede cadastro.',
  tela: 'relatorios',
  atualizado: '2026-12-19',
  diag: {
    titulo: 'Faça o diagnóstico: 10 perguntas',
    aviso: 'Marque a resposta mais perto da rotina de hoje, não da que você pretende ter. A conta é feita aqui, no seu aparelho: nada é enviado e não pede cadastro.',
    perguntas: [
      { id: 'pesagem', tema: 'Pesagem e ganho de peso', pergunta: 'Como você acompanha o peso do gado?',
        opcoes: [['Não peso, avalio no olho', 0], ['Peso só na hora de vender', 1], ['Peso o lote às vezes, sem anotar por animal', 2], ['Peso e anoto cada animal, com data', 3]],
        custo: 'Sem duas pesagens anotadas não existe ganho de peso: o boi que não engorda come o mesmo pasto do que engorda, e a venda é negociada no chute. A arroba é de 15 kg de carcaça, então quilo errado na balança vira dinheiro errado no lote.',
        passo: 'Pese hoje uma amostra do lote e anote brinco, peso e data numa folha. Repita daqui a um mês: a diferença dividida pelos dias é o ganho de cada animal.',
        finagro: 'Cada pesagem fica na ficha do animal com o ganho entre uma e outra, e o app avisa os animais sem pesagem há mais de 60 dias. A pesagem pela câmera vem a partir do plano Fazenda.' },
      { id: 'custo', tema: 'Custo por arroba ou por cabeça', pergunta: 'Você sabe quanto custa manter uma cabeça ou produzir uma arroba?',
        opcoes: [['Não sei', 0], ['Tenho uma ideia de cabeça', 1], ['Somo as despesas do ano, sem dividir', 2], ['Sei o custo por cabeça ou por arroba', 3]],
        custo: 'Sem o custo por cabeça ou por arroba, ninguém sabe se a venda deu lucro ou só girou dinheiro, nem qual é o preço mínimo para aceitar uma proposta do comprador.',
        passo: 'Some as despesas do último mês com o gado (sal, ração, vacina, mão de obra, combustível) e divida pelas cabeças. Esse é o custo por cabeça no mês.',
        finagro: 'As despesas entram com centro de custo, e os relatórios em PDF e planilha mostram as despesas por categoria e o resultado por fazenda.' },
      { id: 'sanidade', tema: 'Vacinas e manejo sanitário', pergunta: 'As vacinas e os tratamentos ficam anotados, com data?',
        opcoes: [['Não anoto', 0], ['Fica com o veterinário ou nas notas da loja', 1], ['Anoto no caderno, às vezes sem data', 2], ['Anoto cada vacina por animal ou lote, com data', 3]],
        custo: 'A vacina contra brucelose é obrigatória nas fêmeas bovinas e bubalinas de três a oito meses, e a emissão da GTA depende da comprovação dessa vacina na fazenda de origem. Vacina sem registro pode travar a venda.',
        passo: 'Faça uma folha com data, vacina ou remédio, lote e número de cabeças, e deixe no curral. Comece pela próxima vacinação.',
        finagro: 'Vacinas e tratamentos ficam na ficha do animal ou do lote, a tela O que vence lista as vacinas obrigatórias do seu estado e o app avisa as bezerras na idade da brucelose sem a vacina anotada.' },
      { id: 'reproducao', tema: 'Nascimentos e reprodução', pergunta: 'Você sabe quantas vacas pariram no ano e quais ficaram vazias?',
        opcoes: [['Não sei', 0], ['Sei de cabeça, mais ou menos', 1], ['Anoto os nascimentos, mas não a cobertura', 2], ['Anoto cobertura, diagnóstico e parto de cada vaca', 3]],
        custo: 'Vaca vazia come o ano inteiro sem dar bezerro. Sem anotação não dá para calcular a taxa de prenhez nem a de natalidade, e a vaca que não emprenha continua no rebanho.',
        passo: 'Liste as vacas do lote de cria e marque ao lado de cada uma: pariu este ano, prenhe ou vazia. Leve a lista das vazias na próxima visita do veterinário.',
        finagro: 'Na reprodução, a partir do plano Produtor, você registra a cobertura e o app marca o parto previsto. Nascimento e desmame entram na ficha, e a taxa de prenhez sai do que foi lançado.' },
      { id: 'lotes', tema: 'Compra e venda por lote', pergunta: 'Quando vende um lote, você sabe se ele deu lucro?',
        opcoes: [['Não sei', 0], ['Sei quanto recebi, não quanto gastei', 1], ['Comparo compra e venda, sem as despesas do meio', 2], ['Sei compra, despesas e venda de cada lote', 3]],
        custo: 'Sem fechar a conta de cada lote, o lucro de um esconde o prejuízo de outro, e a decisão de comprar de novo aquela categoria ou daquele fornecedor sai no palpite.',
        passo: 'Pegue o último lote vendido e escreva numa folha: quanto pagou, quanto gastou com ele na fazenda e quanto recebeu. A diferença é o resultado do lote.',
        finagro: 'O lote mostra as cabeças e o peso bruto, a compra entra como despesa, a venda como receita, e o que falta receber cai no fluxo de caixa.' },
      { id: 'caixa', tema: 'Caixa da fazenda separado do pessoal', pergunta: 'O dinheiro da fazenda fica separado do dinheiro da casa?',
        opcoes: [['Tudo junto, na mesma conta', 0], ['Separo de cabeça, sem anotar', 1], ['Conta separada, mas a retirada não é anotada', 2], ['Separado, com cada retirada anotada', 3]],
        custo: 'Com o caixa misturado, a fazenda parece dar lucro quando a família está bancando a lida, ou o contrário. No imposto, o resultado da atividade rural é a diferença entre as receitas recebidas e as despesas pagas no ano, e gasto da casa no meio bagunça essa conta.',
        passo: 'Abra hoje um caderno só da fazenda. Anote toda entrada e saída, e a retirada para a casa numa linha própria, com valor e data.',
        finagro: 'Receitas, despesas, contas a pagar e a receber e o fluxo de caixa com o saldo previsto, com relatório de resultado por fazenda.' },
      { id: 'imposto', tema: 'Livro caixa (LCDPR) e imposto', pergunta: 'Na hora do imposto, as notas e as contas estão organizadas?',
        opcoes: [['Não sei o que preciso declarar', 0], ['Junto as notas numa caixa e entrego ao contador', 1], ['Anoto no caderno e guardo as notas', 2], ['Tenho o livro caixa em dia, com as notas', 3]],
        custo: 'No exercício 2026, receita bruta da atividade rural acima de R$ 177.920 obriga a declarar o imposto de renda, e acima de R$ 4,8 milhões o LCDPR é obrigatório. Juntar tudo no fim do ano é quando a nota se perde.',
        passo: 'Separe uma pasta por mês e guarde ali toda nota de compra e de venda da fazenda. No fim do mês, some as entradas e as saídas numa folha.',
        finagro: 'O app gera o arquivo do LCDPR no leiaute da Receita já no plano Grátis, e o contador completa e valida. Receitas e despesas também saem em PDF e planilha.' },
      { id: 'estoque', tema: 'Estoque de insumos', pergunta: 'Você sabe quanto tem de sal, ração, vacina e remédio no depósito?',
        opcoes: [['Só vejo quando acaba', 0], ['Confiro olhando o depósito', 1], ['Anoto a compra, não o uso', 2], ['Anoto entrada e saída de cada insumo', 3]],
        custo: 'Insumo que acaba no meio do trato vira compra de emergência, sem tempo de pesquisar preço, e remédio vencido no depósito é dinheiro perdido.',
        passo: 'Conte hoje o depósito: produto, quantidade e validade. Na porta, deixe uma folha para anotar cada saco ou frasco que sai.',
        finagro: 'Estoque de insumos com entrada e saída a partir do plano Produtor, que também importa a sua planilha de estoque em .xlsx ou .csv.' },
      { id: 'pasto', tema: 'Lotação e pasto', pergunta: 'Você sabe quantas cabeças cada pasto aguenta?',
        opcoes: [['Não sei', 0], ['Vou pelo olho do capim', 1], ['Sei a área, mas não conto a lotação', 2], ['Sei a área e a lotação de cada pasto', 3]],
        custo: 'Pasto com gado demais perde capim e o gado para de ganhar peso. Com gado de menos, sobra capim que custou e não virou arroba.',
        passo: 'Escolha um pasto e anote a área, quantas cabeças estão nele e o peso médio do lote. Com esses três números a calculadora de taxa de lotação dá as unidades animais por hectare.',
        finagro: 'A área de cada pasto se mede pelo GPS do celular (3 áreas no Grátis, 30 no Produtor e sem limite no Fazenda), e o lote mostra as cabeças e o peso bruto.' },
      { id: 'equipe', tema: 'Quem lança os dados', pergunta: 'Quem anota o que acontece na fazenda?',
        opcoes: [['Ninguém anota', 0], ['Só eu, quando lembro', 1], ['A equipe me avisa e eu anoto depois', 2], ['Quem fez o serviço anota na hora', 3]],
        custo: 'O que se anota dias depois chega com data errada ou não chega. E controle que depende de uma pessoa só para quando ela viaja ou adoece.',
        passo: 'Deixe no curral uma folha com data, serviço, lote e quem fez. Combine com a equipe que anotar faz parte do serviço.',
        finagro: 'Pessoas da equipe entram com papel e permissão (no Grátis, você e mais 1 pessoa), e o que é lançado sem sinal fica no celular e sobe quando a internet volta.' },
    ],
    niveis: [
      [0, 'Controle no começo', 'Quase nada da fazenda fica anotado hoje. Comece pelas prioridades abaixo, uma por semana, no papel mesmo.'],
      [3, 'Controle pela metade', 'Parte da fazenda está anotada e parte vai de cabeça. As prioridades mostram onde o dinheiro escapa sem aparecer.'],
      [6, 'Bem encaminhada', 'A base está feita. Falta fechar as áreas abaixo para saber o resultado de cada lote e de cada mês.'],
      [8.5, 'Fazenda bem controlada', 'Quase tudo está anotado e com data. Mantenha a rotina e use os números para decidir compra, venda e descarte.'],
    ],
    // Cada resposta vale pontos / máximo da pergunta; a nota é a média vezes 10, com uma casa. Prioridades: as perguntas
    // com resposta abaixo do máximo, da pior para a melhor; empate fica na ordem das perguntas.
    calcular: (v) => {
      const k = v.pontos.map((p, i) => p / v.maximos[i]);
      const nota = Math.round(k.reduce((s, x) => s + x, 0) / k.length * 100) / 10;
      const nivel = nota < 3 ? 0 : nota < 6 ? 1 : nota < 8.5 ? 2 : 3;
      const prioridades = k.map((x, i) => [x, i]).filter((par) => par[0] < 1).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 3).map((par) => par[1]);
      return { nota, nivel, prioridades };
    },
    nota: 'A nota mede a rotina de controle, não a qualidade do gado nem o lucro. Os números citados nas prioridades têm a fonte no fim da página.',
    exemplos: [
      { pontos: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], nota: 0, nivel: 0, prioridades: [0, 1, 2] },
      { pontos: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3], nota: 10, nivel: 3, prioridades: [] },
      { pontos: [3, 3, 3, 3, 3, 0, 1, 2, 3, 3], nota: 8, nivel: 2, prioridades: [5, 6, 7] },
      { pontos: [1, 2, 0, 3, 1, 2, 3, 0, 2, 1], nota: 5, nivel: 1, prioridades: [2, 7, 0] },
      { pontos: [2, 2, 2, 2, 2, 2, 2, 2, 2, 3], nota: 7, nivel: 2, prioridades: [0, 1, 2] },
      { pontos: [3, 3, 3, 3, 3, 3, 3, 3, 3, 2], nota: 9.7, nivel: 3, prioridades: [9] },
      { pontos: [1, 1, 0, 1, 1, 0, 1, 1, 1, 1], nota: 2.7, nivel: 0, prioridades: [2, 5, 0] },
    ],
  },
  secoes: [
    { h2: 'Como a nota é calculada', blocos: [
      { p: 'Cada pergunta tem quatro respostas, da rotina sem anotação nenhuma até a rotina com tudo anotado e com data. A pior vale **0 ponto** e a melhor vale **3**. As 10 perguntas somam até 30 pontos.' },
      { p: 'A nota é a soma dividida por 3, com uma casa depois da vírgula. Quem marca a melhor resposta em tudo tira 10. Quem marca a pior em tudo tira 0. Exemplo: 15 pontos dão nota 5.' },
      { p: 'As **3 prioridades** são as perguntas de menor ponto. Quando duas empatam, vem primeiro a que aparece antes na lista. Área que já está com a melhor resposta não entra nas prioridades.' },
      { tabela: { colunas: ['Pontos somados', 'Nota'], linhas: [['0', '0'], ['9', '3'], ['15', '5'], ['18', '6'], ['26', '8,7'], ['30', '10']], nota: 'Conta: pontos somados ÷ 3, com uma casa.' } },
    ] },
    { h2: 'O que cada nível quer dizer', blocos: [
      { tabela: { colunas: ['Nota', 'Nível', 'O que fazer'], linhas: [
        ['0 a 2,9', 'Controle no começo', 'Caderno do caixa e das vacinas'],
        ['3 a 5,9', 'Controle pela metade', 'Fechar custo e resultado por lote'],
        ['6 a 8,4', 'Bem encaminhada', 'Fechar as áreas com nota baixa'],
        ['8,5 a 10', 'Bem controlada', 'Usar os números para decidir'],
      ], nota: 'Os níveis são faixas da própria ferramenta, para orientar por onde começar.' } },
      { p: 'Nota baixa não quer dizer fazenda ruim. Tem fazenda de gado bom que vende bem e não anota nada: ela só não sabe de onde vem o lucro nem para onde vai. O diagnóstico olha a **rotina de controle**, que é o que deixa repetir o que deu certo.' },
      { p: 'Refaça o diagnóstico depois de um ou dois meses arrumando as prioridades. A nota sobe quando a resposta muda de verdade na rotina.' },
    ] },
    { h2: 'As 10 áreas que o diagnóstico olha', blocos: [
      { ul: [
        '**Pesagem:** sem duas pesagens não existe ganho de peso. Faça a conta na [calculadora de GMD](/calculadora-gmd).',
        '**Custo por arroba ou por cabeça:** o preço mínimo para vender. Veja o [custo da arroba produzida](/custo-da-arroba-produzida).',
        '**Vacinas com data:** a brucelose das bezerras de três a oito meses é obrigatória. Veja o [calendário de vacinação](/calendario-de-vacinacao-bovina).',
        '**Reprodução:** prenhez e natalidade só saem com cobertura e parto anotados. Veja os [índices zootécnicos](/indices-zootecnicos).',
        '**Resultado por lote:** compra, despesa do meio e venda do mesmo lote.',
        '**Caixa separado da casa:** a base de tudo. Veja o [fluxo de caixa rural](/fluxo-de-caixa-rural).',
        '**Livro caixa e imposto:** notas guardadas mês a mês. Veja o guia do [LCDPR](/lcdpr).',
        '**Estoque:** o que tem no depósito antes de faltar.',
        '**Lotação:** UA por hectare em cada pasto. Faça a conta da [taxa de lotação](/taxa-de-lotacao).',
        '**Equipe:** quem fez o serviço anota na hora.',
      ] },
    ] },
    { h2: 'Como saber se a fazenda dá lucro', blocos: [
      { p: 'Lucro é o que sobra do que entrou depois de pagar o que saiu, no mesmo período e só da fazenda. Para o imposto de renda, a lei chama isso de resultado da atividade rural: a diferença entre as **receitas recebidas** e as **despesas pagas** no ano.' },
      { p: 'Essa conta só fecha com três coisas anotadas: o caixa da fazenda separado do da casa, toda despesa com nota ou recibo, e toda venda com valor e data. Por isso as perguntas do caixa, do imposto e dos lotes pesam tanto no diagnóstico.' },
      { p: 'Saber o total do ano ainda não diz de onde veio o lucro. O passo seguinte é dividir: custo por cabeça, custo por arroba e resultado de cada lote vendido. Com isso dá para ver qual categoria compensa e qual só ocupa pasto.' },
    ] },
    { h2: 'Controle de fazenda: por onde começar', blocos: [
      { ol: [
        'Faça o diagnóstico acima e anote a nota e as 3 prioridades.',
        'Comece pela primeira prioridade, com o primeiro passo no papel, ainda hoje.',
        'Na semana seguinte, passe para a segunda. Não tente arrumar as 10 áreas de uma vez.',
        'Quando o papel ficar grande demais, leve para uma [planilha de controle de gado](/planilha-de-controle-de-gado) ou para um aplicativo.',
        'Refaça o diagnóstico depois de um ou dois meses e compare a nota.',
      ] },
      { p: 'O caderno resolve no começo. Ele começa a pesar quando são vários lotes, mais de uma pessoa anotando ou mais de uma fazenda: aí o controle no celular, com a equipe lançando na hora, poupa a digitação dobrada.' },
    ] },
    { h2: 'Para quem atende produtores', blocos: [
      { p: 'Veterinário, consultor, técnico de campo e contador podem aplicar o diagnóstico junto com o cliente. São 10 perguntas que cabem numa visita, no celular do produtor ou no seu, sem cadastro e sem enviar nada.' },
      { ul: [
        '**Na primeira visita:** respondam juntos e anotem a nota e as 3 prioridades. Elas viram a pauta da conversa.',
        '**No veterinário:** as perguntas de vacinas, reprodução e pesagem mostram o que falta anotar antes de falar em índice.',
        '**No contador:** as perguntas do caixa e do imposto mostram como as notas vão chegar no fim do ano.',
        '**Na visita seguinte:** refaçam o diagnóstico e comparem. A nota que sobe mostra o trabalho feito.',
      ] },
      { destaque: 'O diagnóstico é uma ferramenta de conversa. Ele não substitui a avaliação do veterinário, do agrônomo ou do contador.' },
    ] },
  ],
  noFinagro: { h2: 'As 10 áreas no FINAGRO', itens: [
    'Pesagens com o ganho entre elas, vacinas e reprodução na ficha de cada animal, e aviso de quem está sem pesagem há mais de 60 dias.',
    'Receitas, despesas, contas a pagar e a receber e fluxo de caixa com o saldo previsto, só da fazenda.',
    'Arquivo do LCDPR no leiaute da Receita, já no plano Grátis, para o contador completar e validar.',
    'Equipe com papel e permissão, lançando sem sinal; o que foi lançado sobe quando a internet volta.',
    'Grátis para sempre com 1 fazenda e 50 animais com ficha. Produtor por R$ 29,90 ao mês ou R$ 299 ao ano, que paga 10 meses e usa 12.',
  ] },
  cta: { forte: 'Comece pela prioridade número 1, já no celular.', texto: 'Grátis para sempre: caixa, vacinas, LCDPR e 50 animais com ficha. Sem cartão.' },
  faqTitulo: 'Perguntas sobre o diagnóstico da fazenda',
  faq: [
    ['Como saber se a minha fazenda dá lucro?', 'Some o que entrou e o que saiu da fazenda no ano, com o caixa separado do da casa. A diferença é o resultado. Para saber de onde ele vem, divida o custo pelas cabeças ou pelas arrobas produzidas e compare com o preço de venda de cada lote.'],
    ['O diagnóstico guarda ou envia minhas respostas?', 'Não. A conta é feita no seu aparelho, na própria página, e nada é enviado. Ao fechar a página as respostas somem. Não pede nome, e-mail nem cadastro.'],
    ['Por onde começar o controle da fazenda?', 'Pela área de pior resposta no diagnóstico, uma de cada vez. O primeiro passo que a página mostra para cada prioridade cabe num caderno e começa no mesmo dia.'],
    ['Veterinário ou consultor pode aplicar o diagnóstico com o cliente?', 'Pode. Respondam juntos, na visita, no celular do produtor ou no seu. A nota e as prioridades servem de pauta, e refazer na visita seguinte mostra o que avançou.'],
    ['Quanto tempo leva o diagnóstico?', 'São 10 perguntas de múltipla escolha, com quatro respostas cada. Quem conhece a rotina da fazenda responde em cerca de 2 minutos.'],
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
