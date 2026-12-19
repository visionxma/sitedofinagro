// Consulta-alvo: "quantos hectares tem um alqueire" e variações regionais.
export const provas = [
  { afirmacao: 'o alqueire paulista tem 24.200 m² ou 2,42 hectares', trecho: 'No Paraná, se adotou o alqueire paulista, que equivale a 24.200 metros quadrados ou 2,42 hectares (ha)', url: 'https://www.agricultura.pr.gov.br/Pagina/A' },
  { afirmacao: 'o alqueire do norte tem 27.225 m² e o mineiro tem 48.400 m²', trecho: 'O alqueire do norte equivale a 27.225 m² (2,72 ha), o alqueire mineiro equivale a 48.400 m² (4,84 ha)', url: 'https://www.agricultura.pr.gov.br/Pagina/A' },
  { afirmacao: 'o alqueire baiano tem 96.800 m² ou 9,68 hectares', trecho: 'o alqueire mineiro equivale a 48.400 m² (4,84 ha) e o alqueire baiano mede 96.800 m² (9,68 ha)', url: 'https://www.agricultura.pr.gov.br/Pagina/A' },
  { afirmacao: 'o alqueire goiano tem 48.400 m² ou 4,84 hectares', trecho: '1 hectare = 10000m2 1 alqueire goiano = 48400m2 = 4,84 hectare', url: 'https://sme.goiania.go.gov.br/conexaoescola/eaja/matematica-unidades-de-medidas/' },
];

export default {
  slug: 'alqueire-em-hectare',
  grupo: 'terra',
  tipo: 'calculadora',
  curto: 'Alqueire em hectare',
  resumo: 'Converta alqueire paulista, mineiro, goiano e baiano.',
  title: 'Um alqueire tem quantos hectares? Tabela até 1.000',
  description: 'Tabela de alqueire em hectare de 1 a 1.000, a inversa de hectare para alqueire e calculadora de mão dupla: paulista, mineiro, goiano e baiano em ha e m².',
  h1: 'Um alqueire tem quantos hectares? Tabela até 1.000 e conversão de volta',
  pergunta: 'Quantos hectares dá um alqueire?',
  resposta: 'Um alqueire paulista tem **2,42 hectares** (24.200 m²); o mineiro e o goiano, **4,84 hectares**; o baiano, 9,68 hectares; e o do norte, 2,7225 hectares. O tamanho muda pela região. Escolha o tipo na calculadora e diga se a medida está em alqueires, hectares ou metros quadrados: ela converte para os outros dois.',
  tela: 'inicio',
  publicado: '2026-11-02',
  atualizado: '2026-12-19',
  calc: {
    titulo: 'Converta alqueire, hectare e m²',
    campos: [
      { id: 'tipo', rotulo: 'Tipo de alqueire', valor: '24200', opcoes: [['24200', 'Paulista'], ['48400', 'Mineiro'], ['48400', 'Goiano'], ['96800', 'Baiano'], ['27225', 'Do norte']] },
      { id: 'de', rotulo: 'A medida que você tem está em', valor: '1', opcoes: [['1', 'Alqueires'], ['2', 'Hectares'], ['3', 'm²']] },
      { id: 'quantidade', rotulo: 'Quantidade', valor: 1, min: 0, passo: 0.01 },
    ],
    saidas: [
      { id: 'hectares', rotulo: 'hectares', casas: 4 },
      { id: 'alqueires', rotulo: 'alqueires do tipo escolhido', casas: 4 },
      { id: 'metros', rotulo: 'metros quadrados', casas: 2 },
    ],
    calcular: (v) => {
      const m2 = v.de === 2 ? v.quantidade * 10000 : v.de === 3 ? v.quantidade : v.quantidade * v.tipo;
      return { hectares: m2 / 10000, alqueires: m2 / v.tipo, metros: m2 };
    },
    nota: 'A conta passa tudo para metros quadrados e volta: 1 hectare tem 10.000 m², e o alqueire tem o tamanho do tipo escolhido. Confirme qual alqueire está escrito na matrícula, no contrato ou no cadastro antes de fechar negócio.',
    exemplos: [
      { entrada: { tipo: 24200, de: 1, quantidade: 50 }, saida: { hectares: 121, alqueires: 50, metros: 1210000 } },
      { entrada: { tipo: 48400, de: 2, quantidade: 12 }, saida: { hectares: 12, alqueires: 2.479339, metros: 120000 } },
      { entrada: { tipo: 96800, de: 3, quantidade: 193600 }, saida: { hectares: 19.36, alqueires: 2, metros: 193600 } },
    ],
  },
  secoes: [
    { h2: 'O tamanho do alqueire muda conforme a região', blocos: [
      { p: 'Alqueire não é uma medida única no Brasil. A Secretaria da Agricultura do Paraná registra cinco usos: paulista, do norte, mineiro e baiano; Goiás também usa o padrão goiano. Por isso, perguntar apenas “quanto mede um alqueire” deixa a conta pela metade.' },
      { p: 'No padrão **paulista**, 1 alqueire tem 24.200 m², ou 2,42 ha. O **mineiro** e o **goiano** têm 48.400 m², ou 4,84 ha. O **baiano** tem 96.800 m², ou 9,68 ha. O **do norte** tem 27.225 m², ou 2,7225 ha.' },
      { destaque: 'Antes de comprar, vender, arrendar ou dividir terra, confirme no cartório qual alqueire foi usado no documento.' },
    ] },
    { h2: 'Como transformar alqueire em hectare', blocos: [
      { ol: ['Escolha o tipo de alqueire usado na sua região ou no documento.', 'Multiplique a quantidade de alqueires pelo tamanho daquele tipo em metros quadrados.', 'Divida o resultado por 10.000 para chegar aos hectares.'] },
      { p: 'Exemplo paulista: 5 alqueires × 24.200 m² = 121.000 m². Depois, 121.000 ÷ 10.000 = **12,1 hectares**. Para fazer o caminho contrário, divida os hectares pelo tamanho do alqueire em hectares. Assim, 12,1 ha ÷ 2,42 = 5 alqueires paulistas.' },
      { p: 'Na calculadora, o caminho de volta é só trocar a unidade de entrada para hectares ou metros quadrados. Exemplo mineiro: 12 ha ÷ 4,84 = **2,48 alqueires**. Exemplo baiano: 193.600 m² ÷ 96.800 = **2 alqueires**.' },
    ] },
    { h2: 'Tabela de alqueire em hectare de 1 a 100', blocos: [
      { p: 'Ache a linha da sua área. O alqueire mineiro e o goiano têm o mesmo tamanho, então dividem a coluna. Para o baiano, dobre a coluna do mineiro; ele está também na tabela mais abaixo.' },
      { tabela: { colunas: ['Alqueires', 'Paulista', 'Mineiro e goiano'], linhas: [['1','2,42 ha','4,84 ha'],['2','4,84 ha','9,68 ha'],['3','7,26 ha','14,52 ha'],['4','9,68 ha','19,36 ha'],['5','12,10 ha','24,20 ha'],['6','14,52 ha','29,04 ha'],['7','16,94 ha','33,88 ha'],['8','19,36 ha','38,72 ha'],['9','21,78 ha','43,56 ha'],['10','24,20 ha','48,40 ha'],['11','26,62 ha','53,24 ha'],['12','29,04 ha','58,08 ha'],['13','31,46 ha','62,92 ha'],['14','33,88 ha','67,76 ha'],['15','36,30 ha','72,60 ha'],['16','38,72 ha','77,44 ha'],['17','41,14 ha','82,28 ha'],['18','43,56 ha','87,12 ha'],['19','45,98 ha','91,96 ha'],['20','48,40 ha','96,80 ha'],['21','50,82 ha','101,64 ha'],['22','53,24 ha','106,48 ha'],['23','55,66 ha','111,32 ha'],['24','58,08 ha','116,16 ha'],['25','60,50 ha','121,00 ha'],['26','62,92 ha','125,84 ha'],['27','65,34 ha','130,68 ha'],['28','67,76 ha','135,52 ha'],['29','70,18 ha','140,36 ha'],['30','72,60 ha','145,20 ha'],['31','75,02 ha','150,04 ha'],['32','77,44 ha','154,88 ha'],['33','79,86 ha','159,72 ha'],['34','82,28 ha','164,56 ha'],['35','84,70 ha','169,40 ha'],['36','87,12 ha','174,24 ha'],['37','89,54 ha','179,08 ha'],['38','91,96 ha','183,92 ha'],['39','94,38 ha','188,76 ha'],['40','96,80 ha','193,60 ha'],['41','99,22 ha','198,44 ha'],['42','101,64 ha','203,28 ha'],['43','104,06 ha','208,12 ha'],['44','106,48 ha','212,96 ha'],['45','108,90 ha','217,80 ha'],['46','111,32 ha','222,64 ha'],['47','113,74 ha','227,48 ha'],['48','116,16 ha','232,32 ha'],['49','118,58 ha','237,16 ha'],['50','121,00 ha','242,00 ha'],['51','123,42 ha','246,84 ha'],['52','125,84 ha','251,68 ha'],['53','128,26 ha','256,52 ha'],['54','130,68 ha','261,36 ha'],['55','133,10 ha','266,20 ha'],['56','135,52 ha','271,04 ha'],['57','137,94 ha','275,88 ha'],['58','140,36 ha','280,72 ha'],['59','142,78 ha','285,56 ha'],['60','145,20 ha','290,40 ha'],['61','147,62 ha','295,24 ha'],['62','150,04 ha','300,08 ha'],['63','152,46 ha','304,92 ha'],['64','154,88 ha','309,76 ha'],['65','157,30 ha','314,60 ha'],['66','159,72 ha','319,44 ha'],['67','162,14 ha','324,28 ha'],['68','164,56 ha','329,12 ha'],['69','166,98 ha','333,96 ha'],['70','169,40 ha','338,80 ha'],['71','171,82 ha','343,64 ha'],['72','174,24 ha','348,48 ha'],['73','176,66 ha','353,32 ha'],['74','179,08 ha','358,16 ha'],['75','181,50 ha','363,00 ha'],['76','183,92 ha','367,84 ha'],['77','186,34 ha','372,68 ha'],['78','188,76 ha','377,52 ha'],['79','191,18 ha','382,36 ha'],['80','193,60 ha','387,20 ha'],['81','196,02 ha','392,04 ha'],['82','198,44 ha','396,88 ha'],['83','200,86 ha','401,72 ha'],['84','203,28 ha','406,56 ha'],['85','205,70 ha','411,40 ha'],['86','208,12 ha','416,24 ha'],['87','210,54 ha','421,08 ha'],['88','212,96 ha','425,92 ha'],['89','215,38 ha','430,76 ha'],['90','217,80 ha','435,60 ha'],['91','220,22 ha','440,44 ha'],['92','222,64 ha','445,28 ha'],['93','225,06 ha','450,12 ha'],['94','227,48 ha','454,96 ha'],['95','229,90 ha','459,80 ha'],['96','232,32 ha','464,64 ha'],['97','234,74 ha','469,48 ha'],['98','237,16 ha','474,32 ha'],['99','239,58 ha','479,16 ha'],['100','242,00 ha','484,00 ha']], nota: 'Paulista com 2,42 ha e mineiro e goiano com 4,84 ha por alqueire, os tamanhos das fontes oficiais citadas.' } },
    ] },
    { h2: 'De 100 a 1.000 alqueires, e o baiano e o do norte', blocos: [
      { tabela: { colunas: ['Alqueires', 'Paulista', 'Mineiro e goiano'], linhas: [['100','242,00 ha','484,00 ha'],['200','484,00 ha','968,00 ha'],['300','726,00 ha','1.452,00 ha'],['400','968,00 ha','1.936,00 ha'],['500','1.210,00 ha','2.420,00 ha'],['600','1.452,00 ha','2.904,00 ha'],['700','1.694,00 ha','3.388,00 ha'],['800','1.936,00 ha','3.872,00 ha'],['900','2.178,00 ha','4.356,00 ha'],['1.000','2.420,00 ha','4.840,00 ha']], nota: 'De 100 em 100 alqueires.' } },
      { tabela: { colunas: ['Alqueires', 'Baiano', 'Do norte'], linhas: [['1','9,68 ha','2,7225 ha'],['2','19,36 ha','5,4450 ha'],['5','48,40 ha','13,6125 ha'],['10','96,80 ha','27,2250 ha'],['20','193,60 ha','54,4500 ha'],['50','484,00 ha','136,1250 ha'],['100','968,00 ha','272,2500 ha'],['200','1.936,00 ha','544,5000 ha'],['500','4.840,00 ha','1.361,2500 ha'],['1.000','9.680,00 ha','2.722,5000 ha']], nota: 'Baiano com 9,68 ha e do norte com 2,7225 ha por alqueire.' } },
    ] },
    { h2: 'Hectare em alqueire: a tabela inversa', blocos: [
      { p: 'Quem tem a área em hectares, do CAR, do CCIR ou de uma medição por GPS, divide pelo tamanho do alqueire. 12 hectares dão 4,96 alqueires paulistas ou 2,48 mineiros. Para o baiano, divida a coluna do mineiro por 2.' },
      { tabela: { colunas: ['Hectares', 'Alqueires paulistas', 'Alqueires mineiros e goianos'], linhas: [['1 ha','0,41','0,21'],['2 ha','0,83','0,41'],['3 ha','1,24','0,62'],['5 ha','2,07','1,03'],['10 ha','4,13','2,07'],['12 ha','4,96','2,48'],['15 ha','6,20','3,10'],['20 ha','8,26','4,13'],['25 ha','10,33','5,17'],['30 ha','12,40','6,20'],['50 ha','20,66','10,33'],['100 ha','41,32','20,66'],['200 ha','82,64','41,32'],['500 ha','206,61','103,31'],['1.000 ha','413,22','206,61']], nota: 'Arredondado a duas casas. Para outros valores, use a calculadora no topo.' } },
    ] },
    { h2: 'Qual alqueire usar na conta', blocos: [
      { p: 'Use o nome que aparece no título, na matrícula, no contrato de arrendamento ou na conversa registrada com quem negociou a área. “Alqueire da região” não basta quando há dinheiro, divisão de herança ou limite de propriedade envolvido.' },
      { ul: ['São Paulo e Paraná costumam usar o alqueire paulista de 2,42 ha.', 'Minas Gerais usa com frequência o mineiro de 4,84 ha.', 'Goiás usa o goiano de 4,84 ha.', 'Bahia pode usar o baiano de 9,68 ha.', 'O nome popular pode mudar dentro do mesmo estado; o documento da área é o que precisa mandar na conta.'] },
      { p: 'Quando a dúvida é o tamanho real do pasto ou da roça, e não o que diz o papel, um [aplicativo para medir área rural pelo GPS](/aplicativo-para-medir-area-rural) mede o contorno em hectares e a conta para alqueire sai daqui.' },
      { p: 'A calculadora converte o padrão escolhido, mas não identifica sozinha qual alqueire está no seu papel. Se o documento disser apenas “alqueire”, peça a equivalência em hectares ao cartório ou ao profissional que fez a medição.' },
    ] },
  ],
  noFinagro: { h2: 'A área da fazenda no FINAGRO', itens: [
    'Meça pastos e talhões pelo GPS do celular e guarde 3 áreas no plano grátis, ou sem limite no Fazenda.',
    'Cadastre safras e talhões com a área em hectares.',
    'Acompanhe o custo por hectare de cada lavoura.',
    'O lançamento feito sem sinal fica no aparelho e sobe quando a internet volta.',
  ] },
  cta: { forte: 'Leve a área do papel para a lida da fazenda.', texto: 'Meça pelo GPS, organize os talhões e acompanhe o custo por hectare.' },
  faqTitulo: 'Perguntas sobre alqueire e hectare',
  faq: [
    ['Quantos hectares tem um alqueire paulista?', 'Um alqueire paulista tem 2,42 hectares, o mesmo que 24.200 metros quadrados.'],
    ['Quantos hectares tem um alqueire mineiro ou goiano?', 'Tanto o alqueire mineiro quanto o goiano têm 4,84 hectares, equivalentes a 48.400 metros quadrados.'],
    ['Quantos hectares tem um alqueire baiano?', 'Um alqueire baiano tem 9,68 hectares, equivalentes a 96.800 metros quadrados.'],
    ['12 hectares equivalem a quantos alqueires?', 'Divida os hectares pelo tamanho regional: 12 ÷ 2,42 dá cerca de 4,96 alqueires paulistas e 12 ÷ 4,84 dá cerca de 2,48 alqueires mineiros ou goianos.'],
    ['Quantos hectares são 50 alqueires?', 'São 121 hectares no alqueire paulista, 242 hectares no mineiro ou goiano e 484 hectares no baiano. O tipo precisa acompanhar todo valor em alqueires.'],
  ],
  fontes: [
    { nome: 'Secretaria da Agricultura do Paraná, glossário de alqueire', url: 'https://www.agricultura.pr.gov.br/Pagina/A' },
    { nome: 'Secretaria Municipal de Educação de Goiânia, unidades de medidas', url: 'https://sme.goiania.go.gov.br/conexaoescola/eaja/matematica-unidades-de-medidas/' },
  ],
  relacionados: ['quantos-metros-tem-um-hectare', 'tarefa-e-linha-de-terra', 'aplicativo-para-medir-area-rural'],
};
