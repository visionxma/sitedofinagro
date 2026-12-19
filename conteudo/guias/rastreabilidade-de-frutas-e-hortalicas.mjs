// Consulta-alvo: "rastreabilidade de frutas e hortaliças", "INC 2/2018", "rastreabilidade vegetal",
// "o que anotar na rastreabilidade" (guias por tipo de produtor, 19/12/2026).
// Fonte única dos números e prazos: a Instrução Normativa Conjunta Anvisa/SDA nº 2/2018, no texto consolidado
// do SISLEGIS do MAPA (já com a INC nº 1/2019, que mudou o Anexo III de prazos). O PDF original do gov.br fica
// nas fontes como cópia da publicação de 2018.
// App (origin/no-ar): o caderno de campo é a tela CadernoAnotacao (src/screens/home/agricultura/CadernoAnotacaoScreen.js):
// tipo, descrição, data gravada sozinha, fotos, ponto do GPS opcional, talhão opcional e fila sem sinal; tipos em
// src/core/agricultura.js:804-811; é grátis (src/core/planos.js:493-503 e :569-571). O app não emite etiqueta,
// código de rastreio nem QR Code, não calcula carência e não avisa prazo: nada disso aparece aqui.
// A página /caderno-de-campo é fixa (FIXAS em scripts/guias.mjs); este guia só liga para ela.
const INC = 'https://sistemasweb.agricultura.gov.br/sislegis/action/detalhaAto.do?method=visualizarAtoPortalMapa&chave=1000872877';
const INC_PDF = 'https://www.gov.br/agricultura/pt-br/assuntos/camaras-setoriais-tematicas/documentos/camaras-setoriais/fruticultura/2018/54aro/inc-02_2018-rastreabilidade.pdf';

export const provas = [
  { afirmacao: 'a INC 2/2018 é da Anvisa com a Secretaria de Defesa Agropecuária e foi alterada pela INC 1/2019', trecho: 'INSTRUÇÃO NORMATIVA CONJUNTA ANVISA/SDA Nº 2 DE 07/02/2018 ____________________________________________________________________ ALTERADA PELA INSTRUÇÃO NORMATIVA CONJUNTA Nº 1, DE 15 DE ABRIL DE 2019', url: INC },
  { afirmacao: 'a norma trata da rastreabilidade de produtos vegetais frescos para monitorar resíduos de agrotóxicos', trecho: 'rastreabilidade ao longo da cadeia produtiva de produtos vegetais frescos destinados à alimentação humana, para fins de monitoramento e controle de resíduos de agrotóxicos, em todo o território nacional', url: INC },
  { afirmacao: 'produto vegetal fresco é fruta, hortaliça, raiz, bulbo e tubérculo, embalado ou não', trecho: 'IX - produto vegetal fresco: frutas, hortaliças, raízes, bulbos e tubérculos, embalado ou não, destinado à comercialização para o consumo', url: INC },
  { afirmacao: 'produtor primário é quem produz e vende produto vegetal fresco, pessoa física ou jurídica', trecho: 'X - produtor primário: pessoa física ou jurídica que tem como atividade econômica a produção e comercialização de produtos vegetais frescos', url: INC },
  { afirmacao: 'cada ente da cadeia responde pela rastreabilidade na etapa que é dele', trecho: 'A rastreabilidade deve ser assegurada por cada ente da cadeia produtiva de produtos vegetais frescos em todas as etapas sob sua responsabilidade', url: INC },
  { afirmacao: 'a fiscalização é da Vigilância Sanitária e do MAPA', trecho: 'será fiscalizada pelos serviços de Vigilância Sanitária e pelo Ministério da Agricultura, Pecuária e Abastecimento (MAPA)', url: INC },
  { afirmacao: 'lote é produto da mesma espécie e variedade, do mesmo produtor, num mesmo período e em condições parecidas', trecho: 'VII - lote: conjunto de produtos vegetais frescos de uma mesma espécie botânica e variedade ou cultivar, produzidos pelo mesmo produtor, em um espaço de tempo determinado e sob condições similares', url: INC },
  { afirmacao: 'os registros podem ser impressos ou eletrônicos', trecho: 'XIII - registros: conjunto de elementos informativos e documentais, impressos ou eletrônicos, mantidos pelos entes da cadeia produtiva de produtos vegetais frescos', url: INC },
  { afirmacao: 'o produtor guarda os insumos usados, a data, a recomendação técnica ou o receituário e o lote', trecho: 'utilizados no processo de produção e de tratamento fitossanitário dos produtos vegetais frescos, data de sua utilização, recomendação técnica ou receituário agronômico emitido por profissional competente e a identificação do lote', url: INC },
  { afirmacao: 'cada ente guarda os registros dos Anexos I e II e a nota fiscal', trecho: 'Cada ente deve manter, no mínimo, registros das informações obrigatórias dispostas nos Anexos I e II desta Instrução Normativa Conjunta e a nota fiscal ou documento correspondente', url: INC },
  { afirmacao: 'no registro de quem comprou vão o produto, a variedade, a quantidade, o lote, a data de expedição e os dados do comprador', trecho: '1.1 - Nome do produto: 1.2 - Variedade ou cultivar: 1.3 - Quantidade do produto expedido: 1.4 - Identificação do lote: 1.5 - Data de expedição do produto vegetal: 2 - Informações do Comprador', url: INC },
  { afirmacao: 'o documento do comprador pode ser CPF, inscrição estadual ou CNPJ e, na roça, vale a coordenada ou o CCIR', trecho: '2.2 - CPF, IE ou CNPJ ou CGC/MAPA: 2.3 - Endereço Completo, ou quando localizado em zona rural, coordenada geográfica ou CCIR', url: INC },
  { afirmacao: 'a identificação pode ser etiqueta com letras e números, código de barras, QR Code ou outro sistema que identifique o produto de forma única', trecho: 'etiquetas impressas com caracteres alfanuméricos, código de barras, QR Code, ou qualquer outro sistema que permita identificar os produtos vegetais frescos de forma única e inequívoca', url: INC },
  { afirmacao: 'os registros ficam à disposição das autoridades por 18 meses depois da validade ou da expedição', trecho: 'deverão ser mantidos à disposição das autoridades competentes por um período de 18 (dezoito) meses após o tempo de validade ou de expedição dos produtos vegetais frescos', url: INC },
  { afirmacao: 'quem descumpre responde pelas penalidades da Lei 6.437/1977 e da Lei 9.972/2000', trecho: 'sujeita o infrator às penalidades previstas na Lei nº 6.437, de 20 de agosto de 1977, e na Lei nº 9.972, de 25 de maio de 2000', url: INC },
  { afirmacao: 'citros, maçã e uva estão no primeiro grupo de prazos, e melão, morango, coco, goiaba, caqui, mamão, banana e manga no segundo', trecho: 'Imediata 01/08/2019 01/08/2019 01/08/2020 01/08/2020 01/08/2021 Frutas Citros, Maçã, Uva Melão, Morango, Coco, Goiaba, Caqui, Mamão, Banana, Manga', url: INC },
  { afirmacao: 'nas raízes, a batata está no primeiro grupo, cenoura, batata-doce, beterraba, cebola e alho no segundo e mandioca no terceiro', trecho: 'Raízes, tubérculos e bulbos Batata Cenoura, Batata doce, Beterraba, Cebola, Alho Cará, Gengibre, Inhame, Mandioca, Mandioquinha-salsa, Nabo, Rabanete, Batata yacon', url: INC },
  { afirmacao: 'nas folhosas, alface e repolho estão no primeiro grupo e couve, agrião, almeirão, brócolis, chicória e couve-flor no segundo', trecho: 'Hortaliças folhosas e ervas aromáticas frescas Alface, Repolho Couve, Agrião, Almeirão, Brócolis, Chicórea, Couve-flor Couve chinesa, Couve-de-bruxelas, Espinafre, Rúcula', url: INC },
  { afirmacao: 'nas não folhosas, tomate e pepino estão no primeiro grupo, pimentão, abóbora e abobrinha no segundo e berinjela, chuchu, jiló e quiabo no terceiro', trecho: 'Hortaliças não folhosas Tomate, Pepino Pimentão, Abóbora, Abobrinha Berinjela, Chuchu, Jiló, Maxixe, Pimenta, Quiabo', url: INC },
  { afirmacao: 'as etapas da cadeia são produção, beneficiamento ou manipulação, transporte, armazenamento, consolidação e comercialização', trecho: 'nas demais etapas da cadeia produtiva (transporte, armazenamento, consolidação e comercialização)', url: INC },
  { afirmacao: 'o produto ou a embalagem tem de estar identificado de forma que a autoridade chegue aos registros', trecho: 'Os produtos vegetais frescos, ou seus envoltórios, suas caixas, sacarias e demais embalagens devem estar devidamente identificados de forma a possibilitar o acesso, pelas autoridades competentes, aos registros com as informações obrigatórias', url: INC },
  { afirmacao: 'o Anexo III lista abacate, abacaxi, maracujá, melancia, açaí, acerola e caju', trecho: 'Abacate, Abacaxi, Anonáceas, Cacau, Cupuaçu, Kiwi, Maracujá, Melancia, Romã, Açaí, Acerola, Amora, Ameixa, Caju', url: INC },
  { afirmacao: 'o Anexo III lista cebolinha, coentro e salsa', trecho: 'Alho Porro, Cebolinha, Coentro, Manjericão, Salsa', url: INC },
];

export default {
  slug: 'rastreabilidade-de-frutas-e-hortalicas',
  grupo: 'lavoura',
  tipo: 'guia',
  curto: 'Rastreabilidade vegetal',
  resumo: 'O que anotar, o lote na caixa e 18 meses de guarda.',
  title: 'Rastreabilidade de frutas e hortaliças: o que a lei exige',
  description: 'O que a Instrução Normativa Conjunta 2/2018 exige de quem produz fruta e hortaliça fresca: o que anotar, o lote na caixa, 18 meses de guarda e prazos.',
  h1: 'Rastreabilidade de frutas e hortaliças: o que anotar e quanto tempo guardar',
  pergunta: 'O que a rastreabilidade exige de quem produz fruta e hortaliça?',
  resposta: 'Pela Instrução Normativa Conjunta 2/2018, da Anvisa (Agência Nacional de Vigilância Sanitária) e do Ministério da Agricultura, quem produz e vende fruta, hortaliça, raiz, bulbo ou tubérculo fresco tem de anotar os insumos usados em cada lote, com data e receituário, e guardar os registros por 18 meses depois da validade ou da expedição.',
  tela: 'producao',
  atualizado: '2026-12-19',
  secoes: [
    { h2: 'O que é e quem é obrigado', blocos: [
      { p: 'A rastreabilidade de frutas e hortaliças está na Instrução Normativa Conjunta (INC) 2/2018, assinada pela Anvisa (Agência Nacional de Vigilância Sanitária) e pela Secretaria de Defesa Agropecuária do Ministério da Agricultura, Pecuária e Abastecimento (MAPA), e alterada pela INC 1/2019. O objetivo escrito na norma é monitorar e controlar resíduos de agrotóxicos nos produtos vegetais frescos vendidos para consumo.' },
      { p: 'Produto vegetal fresco, para a norma, é **fruta, hortaliça, raiz, bulbo e tubérculo, embalado ou não**. Produtor primário é a pessoa física ou jurídica que produz e vende esses produtos. Cada elo da cadeia responde pela rastreabilidade da etapa que é dele: a produção, o beneficiamento ou a manipulação e as demais etapas (transporte, armazenamento, consolidação e comercialização).' },
      { p: 'A fiscalização é feita pela Vigilância Sanitária e pelo MAPA.' },
    ] },
    { h2: 'O que o produtor tem de anotar', blocos: [
      { p: 'O artigo 8 é o que pesa na roça. O produtor tem de guardar o registro de cada insumo usado na produção e no tratamento fitossanitário (controle de praga e doença), com:' },
      { ul: [
        'O produto usado, seja adubo, defensivo ou outro insumo.',
        'A data em que foi aplicado.',
        'A recomendação técnica ou o receituário agronômico, emitido por profissional habilitado.',
        'A identificação do lote que recebeu a aplicação.',
      ] },
      { p: 'Além disso, cada elo guarda a nota fiscal ou documento equivalente e os dados de quem vendeu para ele e de quem comprou dele. Os registros podem ser **impressos ou eletrônicos**: caderno de papel, planilha ou aplicativo valem, desde que tenham as informações obrigatórias. A anotação do dia a dia da roça, com praga, doença e chuva, é o [caderno de campo](/caderno-de-campo).' },
      { tabela: { colunas: ['Campo do registro de venda', 'Exemplo'], linhas: [
        ['Nome do produto', 'Tomate'],
        ['Variedade ou cultivar', 'Italiano'],
        ['Quantidade expedida', '120 caixas'],
        ['Identificação do lote', 'TOM-T2-1912'],
        ['Data de expedição', '19/12/2026'],
        ['Comprador', 'Nome, CPF, inscrição estadual ou CNPJ e endereço'],
      ], nota: 'Anexo II da INC 2/2018: informações de quem comprou. O Anexo I pede os mesmos campos de quem vendeu para você, com a data de recebimento. Na roça, o endereço pode ser a coordenada geográfica ou o CCIR (Certificado de Cadastro de Imóvel Rural). Valores de exemplo.' } },
    ] },
    { h2: 'O lote e a identificação na caixa', blocos: [
      { p: 'Lote, pela norma, é o produto da mesma espécie e variedade, do mesmo produtor, colhido num mesmo período e em condições parecidas. Tomate italiano de um talhão colhido na mesma semana pode ser um lote.' },
      { p: 'A caixa, a sacaria ou o próprio produto tem de levar uma identificação que leve a fiscalização até os registros daquele lote. A norma aceita etiqueta com letras e números, código de barras, QR Code (o código quadrado que o celular lê) ou outro sistema que identifique o produto de forma única.' },
      { destaque: 'O código do lote é o elo entre a caixa e o caderno: se a etiqueta diz TOM-T2-1912, o registro de aplicações daquele lote tem de dizer o mesmo.' },
    ] },
    { h2: 'Por quanto tempo guardar e o que acontece se faltar', blocos: [
      { p: 'Os registros ficam à disposição da fiscalização por **18 meses depois da validade ou da expedição** do produto. A caixa de alface que saiu em dezembro de 2026 tem de ter o registro guardado pelo menos até junho de 2028, 18 meses depois.' },
      { p: 'Quem descumpre a norma responde pelas penalidades da Lei 6.437/1977, das infrações sanitárias, e da Lei 9.972/2000, da classificação de produtos vegetais, além de outras infrações administrativas, civis e penais.' },
    ] },
    { h2: 'Desde quando vale para cada produto', blocos: [
      { p: 'A INC 1/2019 escalonou a entrada em vigor por grupo de produto. Todos os prazos já passaram: hoje a norma vale inteira para todos os grupos da tabela.' },
      { tabela: { colunas: ['Grupo', 'Exemplos', 'Vigência plena'], linhas: [
        ['1', 'Citros, maçã, uva, batata, alface, repolho, tomate, pepino', '1º/8/2019'],
        ['2', 'Melão, morango, coco, goiaba, caqui, mamão, banana, manga, cenoura, batata-doce, beterraba, cebola, alho, couve, agrião, almeirão, brócolis, chicória, couve-flor, pimentão, abóbora, abobrinha', '1º/8/2020'],
        ['3', 'Abacate, abacaxi, maracujá, melancia, açaí, acerola, caju, mandioca, inhame, cará, espinafre, rúcula, cebolinha, coentro, salsa, berinjela, chuchu, jiló, maxixe, pimenta, quiabo', '1º/8/2021'],
      ], nota: 'Anexo III da INC 2/2018, na redação da INC 1/2019. Em cada grupo, o registro de insumos do artigo 8 entrou na data da vigência plena; o resto da rastreabilidade começou antes (no grupo 1, já na publicação da norma; nos grupos 2 e 3, um ano antes da vigência plena).' } },
      { p: 'Para conferir se o seu produto está na lista, abra o Anexo III no texto consolidado do MAPA, nas fontes abaixo.' },
    ] },
  ],
  noFinagro: { h2: 'O caderno de campo no FINAGRO', itens: [
    'O caderno de campo do app é grátis: você escolhe o tipo (ocorrência, praga, doença, planta daninha, observação ou chuva), escreve o que viu e o app grava a data do registro sozinho.',
    'Cada anotação leva fotos da câmera ou da galeria e, se você quiser, o ponto do GPS (Sistema de Posicionamento Global) de onde você está.',
    'Sem sinal na roça, a anotação fica guardada no celular e sobe quando a internet volta.',
    'Quem usa a Lavoura (plano Produtor ou adicional de R$ 9,90 por mês) liga a anotação ao talhão. Safras, talhões, aplicações e colheita ficam na Lavoura.',
    'O app não emite etiqueta, código de rastreio nem QR Code para a caixa: o caderno guarda o que você viu na roça, com data, foto e local, e o registro de lote da norma continua com você.',
  ] },
  cta: { forte: 'Anote praga, doença e chuva na hora, com foto e local.', texto: 'Comece grátis: o caderno de campo é livre e não pede cartão.' },
  faqTitulo: 'Perguntas sobre rastreabilidade de frutas e hortaliças',
  faq: [
    ['Quem é obrigado a fazer a rastreabilidade de frutas e hortaliças?', 'Pela Instrução Normativa Conjunta 2/2018, da Anvisa (Agência Nacional de Vigilância Sanitária) e do Ministério da Agricultura, todo elo da cadeia de fruta, hortaliça, raiz, bulbo e tubérculo fresco vendido para consumo, do produtor ao varejo, cada um na etapa que é dele.'],
    ['Por quanto tempo tenho de guardar os registros?', 'Por 18 meses depois da validade ou da expedição do produto, à disposição da Vigilância Sanitária e do Ministério da Agricultura, pela Instrução Normativa Conjunta 2/2018.'],
    ['O que o produtor rural tem de anotar?', 'Cada insumo usado na produção e no controle de praga e doença, a data da aplicação, a recomendação técnica ou o receituário agronômico e o lote que recebeu o produto. Além disso, a nota fiscal e os dados de quem comprou.'],
    ['Preciso de etiqueta com QR Code na caixa?', 'Não necessariamente. A Instrução Normativa Conjunta 2/2018 aceita etiqueta com letras e números, código de barras, QR Code (o código quadrado que o celular lê) ou outro sistema que identifique o lote de forma única.'],
    ['Caderno de papel vale para a rastreabilidade?', 'Vale. A Instrução Normativa Conjunta 2/2018 aceita registros impressos ou eletrônicos, desde que tragam as informações obrigatórias e fiquem guardados por 18 meses.'],
  ],
  fontes: [
    { nome: 'MAPA (Ministério da Agricultura, Pecuária e Abastecimento), SISLEGIS: Instrução Normativa Conjunta Anvisa/SDA nº 2, de 7 de fevereiro de 2018, texto consolidado com a INC nº 1, de 15 de abril de 2019', url: INC },
    { nome: 'MAPA, Instrução Normativa Conjunta nº 2/2018, publicação original (Diário Oficial da União de 8/2/2018)', url: INC_PDF },
  ],
  relacionados: ['caderno-de-campo', 'custo-de-producao-por-hectare', 'rastreabilidade-bovina'],
};
