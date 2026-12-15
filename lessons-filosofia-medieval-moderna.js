// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const filosofiaMedievalModerna = {
  'filosofia::Filosofia Medieval e Renascentista::Contexto e Características (Patrística e Escolástica)': {
    intro: 'Entre os séculos II e XV, a filosofia se tornou serva da teologia — e, nesse encontro, criou instituições, métodos e problemas que duram até hoje.',
    article: `
      <section id="encontro"><h2>Fé e razão</h2>
      <p>A filosofia grega foi apropriada pelo cristianismo. O problema central passa a ser conciliar revelação e razão: até onde a razão pode ir sem a fé?</p>
      <p>Agostinho e Tomás representam duas soluções: iluminação interior e síntese aristotélica.</p></section>
      <section id="periodos"><h2>Dois períodos</h2>
      <p>Patrística (séc. II-VIII): Padres da Igreja, defesa da fé, influência platônica. Escolástica (séc. IX-XV): universidades, método da disputa, influência aristotélica via árabes.</p>
      <p>A transmissão passou por traduções árabes e judaicas, com Averróis e Maimônides.</p></section>
      <section id="questoes"><h2>Questões típicas</h2>
      <p>Existência de Deus, relação alma-corpo, livre-arbítrio e presciência, universais, ética das virtudes e lei natural.</p>
      <p>O método escolástico (quaestio) organiza objeções, resposta e réplicas — ancestral do artigo científico.</p></section>`,
    review: `<h2>Revisão · patrística e escolástica</h2><ul><li>Tema: fé e razão.</li><li>Patrística: platônica; Escolástica: aristotélica.</li><li>Universidades e método da disputa.</li><li>Problema dos universais.</li></ul><p><strong>Teste rápido:</strong> Tomás de Aquino é escolástico; Agostinho, patrístico.</p>`,
    questions: [
      {question:'O problema central da filosofia medieval é:',options:['a física quântica','conciliar fé e razão','a democracia','o capitalismo','a arte'],answer:1,explanation:'Relação entre revelação e argumento racional.'},
      {question:'A patrística caracteriza-se por:',options:['influência aristotélica','defesa da fé com forte influência platônica','ateísmo','empirismo','ceticismo'],answer:1,explanation:'Padres da Igreja nos primeiros séculos.'},
      {question:'A escolástica desenvolveu-se sobretudo:',options:['nos mosteiros rurais','nas universidades medievais','nas cortes','nas guildas','no parlamento'],answer:1,explanation:'Com o método da disputa e da quaestio.'},
      {question:'O método escolástico organiza:',options:['experimentos','objeções, resposta e réplicas','poemas','leis','cânones artísticos'],answer:1,explanation:'Estrutura das questões disputadas.'},
      {question:'A filosofia árabe foi importante porque:',options:['criou a Bíblia','preservou e comentou Aristóteles','inventou a imprensa','fundou universidades','traduziu Platão apenas'],answer:1,explanation:'Averróis e outros transmitiram Aristóteles ao Ocidente.'}
    ]
  },
  'filosofia::Filosofia Medieval e Renascentista::Patrística': {
    intro: 'Agostinho de Hipona converteu a filosofia platônica em ferramenta para pensar o pecado, a graça e o tempo.',
    article: `
      <section id="vida"><h2>Trajetória</h2>
      <p>Viveu entre 354 e 430, passou pelo maniqueísmo e pelo ceticismo antes da conversão. "Confissões" narra essa busca; "Cidade de Deus" pensa a história à luz da fé.</p>
      <p>Foi bispo de Hipona e testemunhou a queda de Roma.</p></section>
      <section id="temas"><h2>Temas</h2>
      <p>Iluminação divina: conhecer verdades eternas exige luz de Deus. Interioridade: "não saia para fora, volte-se para dentro". Tempo: presente do passado (memória), do presente (atenção) e do futuro (expectativa).</p>
      <p>Livre-arbítrio e graça: o mal é privação do bem, não substância criada por Deus.</p></section>
      <section id="politica"><h2>Política</h2>
      <p>Duas cidades — de Deus e dos homens — se entrelaçam na história. A justiça verdadeira pertence à cidade celestial.</p>
      <p>Sua influência marcou a teologia ocidental por mil anos.</p></section>`,
    review: `<h2>Revisão · Agostinho</h2><ul><li>Iluminação e interioridade.</li><li>Tempo como distensão da alma.</li><li>Mal = privação do bem.</li><li>Cidade de Deus × cidade dos homens.</li></ul><p><strong>Teste rápido:</strong> Agostinho é platônico cristão.</p>`,
    questions: [
      {question:'A iluminação divina, em Agostinho, explica:',options:['a visão física','o conhecimento de verdades eternas','a política','o pecado','a história'],answer:1,explanation:'Deus ilumina o intelecto humano.'},
      {question:'Para Agostinho, o mal é:',options:['uma substância criada','privação do bem','obra de um deus maligno','ilusão','necessidade'],answer:1,explanation:'Não tem existência própria.'},
      {question:'O tempo, para Agostinho, é:',options:['ciclo eterno','distensão da alma (memória, atenção, expectativa)','medida astronômica apenas','ilusão','criação humana'],answer:1,explanation:'Passado, presente e futuro existem na alma.'},
      {question:'"Cidade de Deus" trata de:',options:['urbanismo','história e duas cidades','guerra','astronomia','ética'],answer:1,explanation:'Reflete sobre história e salvação.'},
      {question:'Agostinho dialoga principalmente com:',options:['Aristóteles','Platão e o neoplatonismo','os sofistas','Epicuro','Descartes'],answer:1,explanation:'Sua síntese é platônico-cristã.'}
    ]
  },
  'filosofia::Filosofia Medieval e Renascentista::Escolástica': {
    intro: 'Tomás de Aquino mostrou que fé e razão não se contradizem: a razão pode provar algumas verdades e preparar o terreno da fé.',
    article: `
      <section id="sintese"><h2>Síntese tomista</h2>
      <p>Tomás (1225-1274) integrou Aristóteles ao cristianismo. Distingue verdades de razão (Deus existe, alma imortal) e de fé (Trindade, encarnação), sem conflito real, pois ambas vêm de Deus.</p>
      <p>A "Suma Teológica" usa o método da quaestio.</p></section>
      <section id="cinco"><h2>Cinco vias</h2>
      <p>Argumentos cosmológicos e teleológicos: movimento, causa eficiente, contingência, graus de perfeição e finalidade. Não são provas matemáticas, mas caminhos de inferência a partir da experiência.</p>
      <p>A crítica moderna (Kant) dirá que extrapolam os limites da razão.</p></section>
      <section id="etica"><h2>Ética e lei</h2>
      <p>Lei eterna, natural, divina e humana. A lei natural é a participação da razão humana na ordem divina; as virtudes (fé, esperança, caridade e as aristotélicas) orientam ao bem.</p>
      <p>Livre-arbítrio convive com presciência divina, que não determina a escolha.</p></section>`,
    review: `<h2>Revisão · Tomás de Aquino</h2><ul><li>Fé e razão em harmonia.</li><li>Cinco vias.</li><li>Lei natural e virtudes.</li><li>Aristóteles cristianizado.</li></ul><p><strong>Teste rápido:</strong> as cinco vias partem da experiência.</p>`,
    questions: [
      {question:'Tomás de Aquino integrou ao cristianismo a filosofia de:',options:['Platão','Aristóteles','Epicuro','Pirro','Plotino'],answer:1,explanation:'Sua síntese é aristotélico-cristã.'},
      {question:'As cinco vias são:',options:['provas matemáticas','argumentos sobre a existência de Deus','virtudes','leis','sacramentos'],answer:1,explanation:'Partem do movimento, causa, contingência, graus e finalidade.'},
      {question:'A lei natural, para Tomás, é:',options:['instinto animal','participação da razão humana na lei eterna','costume local','lei positiva','lei divina revelada'],answer:1,explanation:'Conhecível pela razão prática.'},
      {question:'Verdades de fé e de razão:',options:['se contradizem','harmonizam-se por vir de Deus','são idênticas','não existem','são opostas'],answer:1,explanation:'A fé completa o que a razão não alcança.'},
      {question:'A crítica kantiana às provas da existência de Deus é que:',options:['são heréticas','extrapolam os limites da experiência possível','são matemáticas','usam Aristóteles','são recentes'],answer:1,explanation:'A razão teórica não pode afirmar o suprassensível.'}
    ]
  },
  'filosofia::Filosofia Medieval e Renascentista::Contexto e Características (Renascimento)': {
    intro: 'O Renascimento desloca o olhar do além para o mundo: o humano, a natureza e a política ganham autonomia.',
    article: `
      <section id="contexto"><h2>Contexto</h2>
      <p>Séculos XV-XVI: cidades italianas, imprensa de Gutenberg, grandes navegações, mecenato e redescoberta dos clássicos. O heliocentrismo de Copérnico e Galileu rompe com o cosmos aristotélico.</p>
      <p>Reforma Protestante (1517) e Contrarreforma fragmentam a unidade religiosa.</p></section>
      <section id="caracteristicas"><h2>Características</h2>
      <p>Humanismo (dignidade humana, filologia), individualismo, naturalismo, experimentalismo e utopia política. A arte usa perspectiva e proporção.</p>
      <p>A natureza passa a ser lida como livro matemático.</p></section>
      <section id="tensoes"><h2>Tensões</h2>
      <p>Convive com a Inquisição, a censura e a caça às bruxas. O otimismo humanista é atravessado por guerras de religião.</p>
      <p>Do Renascimento nasce a ciência moderna e a política realista de Maquiavel.</p></section>`,
    review: `<h2>Revisão · Renascimento</h2><ul><li>Humanismo e retorno aos clássicos.</li><li>Imprensa, navegações, heliocentrismo.</li><li>Experimentalismo e utopia.</li><li>Convivência com censura e guerra.</li></ul><p><strong>Teste rápido:</strong> Renascimento prepara a ciência moderna.</p>`,
    questions: [
      {question:'O humanismo renascentista valoriza:',options:['a vida monástica apenas','a dignidade e a capacidade humana','a escolástica','o feudalismo','a censura'],answer:1,explanation:'Coloca o humano no centro da reflexão.'},
      {question:'Um fator técnico decisivo foi:',options:['a bússola','a imprensa de tipos móveis','o telescópio','o relógio mecânico','a pólvora'],answer:1,explanation:'A imprensa multiplicou a circulação de textos.'},
      {question:'O heliocentrismo foi defendido por:',options:['Tomás de Aquino','Copérnico e Galileu','Agostinho','Maquiavel','Erasmo'],answer:1,explanation:'Deslocou a Terra do centro do cosmos.'},
      {question:'Utopia, de Thomas More, é:',options:['um relato de viagem','uma crítica social por meio de uma sociedade imaginária','um tratado de física','um poema','uma lei'],answer:1,explanation:'Gênero que imagina sociedades alternativas.'},
      {question:'Uma tensão do período é:',options:['ausência de conflitos','convivência entre humanismo e censura religiosa','fim da Igreja','inexistência de guerras','ausência de arte'],answer:1,explanation:'Inquisição e guerras de religião marcaram a época.'}
    ]
  },
  'filosofia::Filosofia Medieval e Renascentista::Maquiavel': {
    intro: 'Maquiavel separou política de moral: descreveu como o poder funciona, não como deveria funcionar.',
    article: `
      <section id="realismo"><h2>Realismo político</h2>
      <p>Em "O Príncipe" (1513), analisa a conquista e a manutenção do Estado. A pergunta é "como se governa de fato", não "como se deveria governar".</p>
      <p>A fortuna (acaso) pode ser contida pela virtù (habilidade política).</p></section>
      <section id="moral"><h2>Moral e política</h2>
      <p>O príncipe deve parecer virtuoso, mas usar os meios necessários: "o fim justifica os meios" é uma síntese imprecisa, mas capta a separação entre ética privada e razão de Estado.</p>
      <p>Ser temido ou amado? Melhor ambos; se impossível, temido — desde que não odiado.</p></section>
      <section id="republica"><h2>República</h2>
      <p>Nos "Discursos sobre Tito Lívio", defende a república e o conflito social como motor da liberdade. A leitura republicana corrige a imagem de puro cinismo.</p>
      <p>Maquiavel inaugura a ciência política moderna.</p></section>`,
    review: `<h2>Revisão · Maquiavel</h2><ul><li>Realismo político.</li><li>Virtù × fortuna.</li><li>Moral privada ≠ razão de Estado.</li><li>Leitura republicana nos Discursos.</li></ul><p><strong>Teste rápido:</strong> Maquiavel descreve, não prescreve moral.</p>`,
    questions: [
      {question:'"O Príncipe" analisa:',options:['a vida virtuosa','como conquistar e manter o poder','a salvação','a ciência','a arte'],answer:1,explanation:'Foco na eficácia política.'},
      {question:'Virtù, em Maquiavel, significa:',options:['virtude moral cristã','habilidade e energia política','sorte','riqueza','lei'],answer:1,explanation:'Capacidade de agir diante da fortuna.'},
      {question:'Segundo Maquiavel, é preferível ser:',options:['amado sempre','temido, mas não odiado','neutro','pobre','religioso'],answer:1,explanation:'O temor é mais seguro, desde que não gere ódio.'},
      {question:'Nos Discursos, Maquiavel defende:',options:['a tirania','a república e o conflito social produtivo','o feudalismo','a teocracia','o pacifismo'],answer:1,explanation:'Tensão entre classes pode fortalecer a liberdade.'},
      {question:'Maquiavel é considerado fundador da:',options:['metafísica','ciência política moderna','lógica','estética','teologia'],answer:1,explanation:'Analisa o poder sem pressupostos morais.'}
    ]
  },
  'filosofia::Filosofia Medieval e Renascentista::Pensadores do Renascimento': {
    intro: 'Erasmo, Montaigne, Bruno e Galileu mostram a diversidade do Renascimento: do humanismo cristão ao martírio científico.',
    article: `
      <section id="erasmo"><h2>Erasmo</h2>
      <p>Criticou abusos do clero em "Elogio da Loucura" e defendeu tolerância e educação. Recusou aderir à Reforma, mantendo posição de reforma interna.</p>
      <p>Seu humanismo filológico recuperou o texto grego do Novo Testamento.</p></section>
      <section id="montaigne"><h2>Montaigne</h2>
      <p>Nos "Ensaios", cultiva a dúvida e o autoconhecimento: "que sei eu?". Ceticismo moderado, tolerância e crítica ao etnocentrismo, como no ensaio sobre canibais.</p>
      <p>É precursor da escrita ensaística e do relativismo cultural.</p></section>
      <section id="ciencia"><h2>Bruno e Galileu</h2>
      <p>Giordano Bruno propôs universo infinito e mundos múltiplos; foi queimado em 1600. Galileu defendeu o heliocentrismo com observações telescópicas e foi condenado em 1633.</p>
      <p>Galileu formula a ideia de que a natureza é escrita em linguagem matemática.</p></section>`,
    review: `<h2>Revisão · renascentistas</h2><ul><li>Erasmo: crítica e tolerância.</li><li>Montaigne: dúvida e ensaio.</li><li>Bruno: infinito; queimado em 1600.</li><li>Galileu: heliocentrismo e matemática.</li></ul><p><strong>Teste rápido:</strong> "Que sei eu?" é de Montaigne.</p>`,
    questions: [
      {question:'"Elogio da Loucura" é de:',options:['Montaigne','Erasmo','Galileu','Maquiavel','Bruno'],answer:1,explanation:'Sátira aos abusos do clero e da sociedade.'},
      {question:'A pergunta "que sei eu?" resume o pensamento de:',options:['Descartes','Montaigne','Tomás','Agostinho','Aristóteles'],answer:1,explanation:'Ceticismo moderado e autoconhecimento.'},
      {question:'Giordano Bruno foi condenado por defender:',options:['o geocentrismo','universo infinito e mundos múltiplos','a monarquia','a escravidão','o atomismo'],answer:1,explanation:'Morreu na fogueira em 1600.'},
      {question:'Galileu afirmou que a natureza é escrita em:',options:['versos','linguagem matemática','símbolos religiosos','latim','hieróglifos'],answer:1,explanation:'Base do método científico moderno.'},
      {question:'Montaigne é precursor do:',options:['romance','ensaio e do relativismo cultural','teatro','tratado matemático','código legal'],answer:1,explanation:'Os Ensaios inauguram o gênero.'}
    ]
  },
  'filosofia::Filosofia Moderna::Racionalismo': {
    intro: 'Para os racionalistas, a razão bem conduzida é a fonte segura do conhecimento — os sentidos enganam.',
    article: `
      <section id="traços"><h2>Traços</h2>
      <p>Confiança na razão, busca de fundamentos indubitáveis, uso do método matemático e teorias inatas (ideias que não vêm da experiência).</p>
      <p>Principais nomes: Descartes, Espinosa, Leibniz.</p></section>
      <section id="descartes"><h2>Descartes</h2>
      <p>Dúvida metódica: suspender tudo que possa ser posto em dúvida até chegar ao indubitável — "penso, logo existo". Deus garante a veracidade das ideias claras e distintas.</p>
      <p>Divide realidade em res cogitans e res extensa.</p></section>
      <section id="desdobramentos"><h2>Desdobramentos</h2>
      <p>Espinosa deduz uma ética "more geometrico", com Deus identificado à natureza (Deus sive natura). Leibniz propõe mônadas e a harmonia preestabelecida.</p>
      <p>O racionalismo será desafiado pelo empirismo e por Kant.</p></section>`,
    review: `<h2>Revisão · racionalismo</h2><ul><li>Razão como fonte segura.</li><li>Descartes: dúvida metódica e cogito.</li><li>Espinosa: Deus sive natura.</li><li>Leibniz: mônadas.</li></ul><p><strong>Teste rápido:</strong> ideias inatas são típicas do racionalismo.</p>`,
    questions: [
      {question:'O racionalismo valoriza:',options:['a experiência sensível','a razão e o método matemático','a tradição','a revelação','a retórica'],answer:1,explanation:'Busca fundamentos seguros no intelecto.'},
      {question:'O cogito cartesiano expressa:',options:['duvidar de tudo','a certeza do eu pensante','a existência de Deus','o empirismo','a moral'],answer:1,explanation:'Primeira verdade indubitável.'},
      {question:'A dúvida metódica serve para:',options:['negar a ciência','encontrar um fundamento indubitável','defender o ceticismo final','criticar a Igreja','fundar a política'],answer:1,explanation:'É instrumento, não conclusão.'},
      {question:'"Deus sive natura" é de:',options:['Descartes','Espinosa','Leibniz','Locke','Hume'],answer:1,explanation:'Identificação panteísta entre Deus e natureza.'},
      {question:'As mônadas são de:',options:['Leibniz','Descartes','Espinosa','Berkeley','Kant'],answer:0,explanation:'Unidades simples e indivisíveis da realidade.'}
    ]
  },
  'filosofia::Filosofia Moderna::Empirismo': {
    intro: 'Para os empiristas, nada está no intelecto sem antes ter passado pelos sentidos: a mente nasce como folha em branco.',
    article: `
      <section id="tese"><h2>Tese central</h2>
      <p>Todo conhecimento deriva da experiência. Locke compara a mente a uma tábula rasa; as ideias simples vêm da sensação e da reflexão.</p>
      <p>Negação das ideias inatas e do método puramente dedutivo.</p></section>
      <section id="hume"><h2>Hume</h2>
      <p>Distinguem-se impressões (vivazes) e ideias (cópias). A causalidade não é percebida: é hábito mental gerado pela conjunção constante. Isso abala a ciência e a metafísica dogmática.</p>
      <p>A indução não tem justificação racional — problema que permanece aberto.</p></section>
      <section id="berkeley"><h2>Berkeley e a virada idealista</h2>
      <p>"Ser é ser percebido": não há matéria independente da percepção; Deus sustenta as ideias. O empirismo radical desemboca em idealismo.</p>
      <p>Locke, Berkeley e Hume formam a tríade clássica britânica.</p></section>`,
    review: `<h2>Revisão · empirismo</h2><ul><li>Experiência como origem do conhecimento.</li><li>Locke: tábula rasa.</li><li>Hume: causalidade como hábito.</li><li>Berkeley: idealismo empirista.</li></ul><p><strong>Teste rápido:</strong> para Hume, causa não é percebida.</p>`,
    questions: [
      {question:'A tábula rasa de Locke significa:',options:['ideias inatas','mente sem conteúdo antes da experiência','alma imortal','dúvida radical','método matemático'],answer:1,explanation:'Todo conteúdo vem da experiência.'},
      {question:'Para Hume, a causalidade é:',options:['uma necessidade observada','um hábito gerado pela conjunção constante','uma ideia inata','uma lei divina','uma forma a priori'],answer:1,explanation:'Não percebemos a conexão necessária, apenas sucessão.'},
      {question:'"Ser é ser percebido" é de:',options:['Hume','Berkeley','Locke','Descartes','Kant'],answer:1,explanation:'Idealismo empirista.'},
      {question:'Impressões e ideias, em Hume, distinguem-se por:',options:['origem divina','vivacidade e força','gênero','tempo','lugar'],answer:1,explanation:'Impressões são mais vivas; ideias são cópias.'},
      {question:'O problema da indução consiste em:',options:['deduzir mal','justificar generalizações a partir de casos','negar a lógica','usar matemática','duvidar de Deus'],answer:1,explanation:'Casos passados não garantem o futuro.'}
    ]
  },
  'filosofia::Filosofia Moderna::Racionalismo × Empirismo': {
    intro: 'Racionalistas e empiristas concordam que há conhecimento objetivo — discordam sobre sua origem e seu alcance.',
    article: `
      <section id="origem"><h2>Origem do conhecimento</h2>
      <p>Racionalistas: a razão, com ideias inatas e método dedutivo, alcança verdades necessárias. Empiristas: os sentidos fornecem o material; a mente associa e generaliza.</p>
      <p>O debate opõe necessidade e contingência, dedução e indução.</p></section>
      <section id="ciencia"><h2>Consequências para a ciência</h2>
      <p>Sem inatismo, como justificar a matemática? Sem experiência, como justificar a física? Newton tentou unir matemática e observação.</p>
      <p>Kant responde com o criticismo: há formas a priori da sensibilidade e do entendimento que organizam a experiência.</p></section>
      <section id="sintese"><h2>Síntese</h2>
      <p>"Pensamentos sem conteúdo são vazios; intuições sem conceitos são cegas." Conhecimento exige ambos.</p>
      <p>O debate continua na filosofia da mente e da ciência.</p></section>`,
    review: `<h2>Revisão · racionalismo × empirismo</h2><ul><li>Razão × experiência.</li><li>Dedução × indução.</li><li>Kant: síntese a priori.</li><li>Conhecimento exige conceito e intuição.</li></ul><p><strong>Teste rápido:</strong> Kant busca superar a oposição.</p>`,
    questions: [
      {question:'A principal divergência é sobre:',options:['a existência de Deus','a origem e o alcance do conhecimento','a política','a arte','a moral'],answer:1,explanation:'Razão versus experiência.'},
      {question:'Para os empiristas, a matemática é problemática porque:',options:['é falsa','parece não depender da experiência','é empírica','não existe','é teológica'],answer:1,explanation:'Verdades necessárias não parecem vir dos sentidos.'},
      {question:'A solução kantiana envolve:',options:['negar a ciência','formas a priori que organizam a experiência','voltar a Platão','ceticismo total','fé'],answer:1,explanation:'Espaço, tempo e categorias estruturam o dado.'},
      {question:'"Intuições sem conceitos são cegas" significa:',options:['os sentidos bastam','sem conceitos não há conhecimento articulado','a razão é inútil','a experiência é falsa','a lógica é dispensável'],answer:1,explanation:'Conceito e intuição se complementam.'},
      {question:'A indução é típica do método:',options:['dedutivo','empirista','matemático','teológico','metafísico'],answer:1,explanation:'Generaliza a partir de casos observados.'}
    ]
  },
  'filosofia::Filosofia Moderna::O Contrato Social': {
    intro: 'Como legitimar o poder sem recorrer a Deus nem à tradição? A resposta moderna é o pacto entre indivíduos livres.',
    article: `
      <section id="ideia"><h2>A ideia</h2>
      <p>Estado de natureza é uma hipótese sobre a vida sem governo. Pelo contrato, os indivíduos transferem ou delegam poder para instituir a sociedade civil e a autoridade legítima.</p>
      <p>Contrapõe-se ao direito divino dos reis e ao poder patriarcal.</p></section>
      <section id="variantes"><h2>Variantes</h2>
      <p>Hobbes: contrato de submissão ao soberano para escapar da guerra de todos. Locke: governo limitado para proteger direitos naturais, com direito de resistência. Rousseau: pacto de associação que constitui a vontade geral e a liberdade civil.</p>
      <p>Três respostas ao mesmo problema.</p></section>
      <section id="legado"><h2>Legado</h2>
      <p>Constituições, declarações de direitos e a ideia de soberania popular derivam desse debate. Críticas apontam o caráter fictício do estado de natureza e a exclusão de mulheres e não proprietários.</p>
      <p>O contrato social é ficção reguladora, não relato histórico.</p></section>`,
    review: `<h2>Revisão · contrato social</h2><ul><li>Legitimação imanente do poder.</li><li>Hobbes: submissão.</li><li>Locke: direitos e resistência.</li><li>Rousseau: vontade geral.</li></ul><p><strong>Teste rápido:</strong> estado de natureza é hipótese, não história.</p>`,
    questions: [
      {question:'O contrato social busca:',options:['provar a existência de Deus','legitimar o poder político','explicar a natureza','fundar a ciência','regular o comércio'],answer:1,explanation:'Justifica a autoridade a partir dos indivíduos.'},
      {question:'Para Hobbes, o estado de natureza é:',options:['pacífico','guerra de todos contra todos','comunista','inexistente','divino'],answer:1,explanation:'O medo leva à submissão ao soberano.'},
      {question:'Locke defende:',options:['tirania','governo limitado e direito de resistência','despotismo','vontade geral','absolutismo'],answer:1,explanation:'O governo existe para proteger direitos naturais.'},
      {question:'A vontade geral é conceito de:',options:['Hobbes','Rousseau','Locke','Montesquieu','Kant'],answer:1,explanation:'Expressa o interesse comum do corpo político.'},
      {question:'Uma crítica ao contratualismo é:',options:['ser histórico demais','partir de uma ficção e excluir grupos','negar direitos','ser religioso','negar o Estado'],answer:1,explanation:'O estado de natureza é hipótese, e o sujeito era o proprietário masculino.'}
    ]
  },
  'filosofia::Filosofia Moderna::Thomas Hobbes': {
    intro: '"O homem é o lobo do homem": sem poder comum, o medo domina — por isso Hobbes justifica o Leviatã.',
    article: `
      <section id="natureza"><h2>Estado de natureza</h2>
      <p>Igualdade de capacidades gera igualdade de esperanças e, com recursos escassos, competição. Não há lei, propriedade nem justiça; há guerra de todos contra todos.</p>
      <p>O medo da morte violenta é a paixão que impulsiona a razão a buscar a paz.</p></section>
      <section id="leis"><h2>Leis naturais e pacto</h2>
      <p>Leis naturais mandam buscar a paz e renunciar ao direito a tudo. O pacto institui o soberano (pessoa artificial) que concentra a força: Leviatã.</p>
      <p>O poder é absoluto, mas o súdito preserva o direito de resistir à ameaça à própria vida.</p></section>
      <section id="politica"><h2>Política</h2>
      <p>Defende a unidade do poder contra a divisão civil e a guerra religiosa. A soberania pode ser monárquica ou assemblear, desde que indivisível.</p>
      <p>É contratualista, mas justifica o absolutismo.</p></section>`,
    review: `<h2>Revisão · Hobbes</h2><ul><li>Estado de natureza: guerra de todos.</li><li>Medo da morte move a razão.</li><li>Pacto institui soberano absoluto.</li><li>Direito de resistir à morte.</li></ul><p><strong>Teste rápido:</strong> Hobbes é contratualista absolutista.</p>`,
    questions: [
      {question:'No estado de natureza hobbesiano há:',options:['paz','guerra de todos contra todos','propriedade garantida','justiça','governo'],answer:1,explanation:'Sem poder comum, não há segurança.'},
      {question:'O Leviatã é:',options:['um tratado','o Estado soberano personificado','um partido','uma lei','um contrato'],answer:1,explanation:'Pessoa artificial que concentra o poder.'},
      {question:'A paixão que leva ao pacto é:',options:['ambição','medo da morte violenta','amor','religião','riqueza'],answer:1,explanation:'Impulsiona a razão a buscar a paz.'},
      {question:'Hobbes justifica:',options:['democracia direta','soberania absoluta e indivisível','anarquia','divisão de poderes','teocracia'],answer:1,explanation:'Unidade do poder evita a guerra civil.'},
      {question:'O súdito conserva o direito de:',options:['votar','resistir a ameaça à própria vida','derrubar o rei','fazer justiça privada','guerra'],answer:1,explanation:'A autopreservação é inalienável.'}
    ]
  },
  'filosofia::Filosofia Moderna::John Locke': {
    intro: 'Locke funda o liberalismo: governo limitado, propriedade como direito natural e tolerância religiosa.',
    article: `
      <section id="natureza"><h2>Estado de natureza</h2>
      <p>Sociável, com direitos naturais à vida, liberdade e propriedade. A propriedade nasce do trabalho: quem transforma a natureza com seu esforço adquire direito sobre ela.</p>
      <p>Faltam juiz imparcial e executor — daí o pacto.</p></section>
      <section id="governo"><h2>Governo</h2>
      <p>O poder é fiduciário: existe para proteger direitos. Se o governo viola o pacto, o povo pode resistir. Separa poderes em legislativo, executivo e federativo.</p>
      <p>Base para Montesquieu e para as revoluções liberais.</p></section>
      <section id="outros"><h2>Outros temas</h2>
      <p>Empirista da tábula rasa; defensor da tolerância religiosa, exceto para ateus e católicos em seu contexto. Participou da Constituição da Carolina e de investimentos coloniais — contradição frequentemente apontada.</p>
      <p>Liberdade e propriedade caminham juntas em sua obra.</p></section>`,
    review: `<h2>Revisão · Locke</h2><ul><li>Direitos naturais: vida, liberdade, propriedade.</li><li>Propriedade pelo trabalho.</li><li>Governo limitado e resistência.</li><li>Empirismo e tolerância.</li></ul><p><strong>Teste rápido:</strong> para Locke, o poder é fiduciário.</p>`,
    questions: [
      {question:'Os direitos naturais, para Locke, são:',options:['concedidos pelo rei','vida, liberdade e propriedade','só propriedade','criados pela lei','divinos apenas'],answer:1,explanation:'Anteriores ao Estado.'},
      {question:'A propriedade se origina, para Locke, do:',options:['título nobiliárquico','trabalho','pacto','direito divino','comércio'],answer:1,explanation:'O esforço sobre a natureza gera direito.'},
      {question:'Se o governo viola os direitos, o povo pode:',options:['nada fazer','resistir','migrar','votar apenas','recorrer a Deus'],answer:1,explanation:'Direito de resistência ao tirano.'},
      {question:'Locke é associado a:',options:['absolutismo','liberalismo','socialismo','anarquismo','positivismo'],answer:1,explanation:'Defensor do governo limitado.'},
      {question:'Na epistemologia, Locke é:',options:['racionalista','empirista','cético','idealista','kantiano'],answer:1,explanation:'Mente como tábula rasa.'}
    ]
  },
  'filosofia::Filosofia Moderna::Jean-Jacques Rousseau': {
    intro: '"O homem nasce livre, e por todo lugar encontra-se sob ferros": para Rousseau, a sociedade corrompe e pode também emancipar.',
    article: `
      <section id="natureza"><h2>Estado de natureza</h2>
      <p>O homem natural é bom, movido por amor de si e piedade; a desigualdade surge com a propriedade e a comparação social (amour-propre).</p>
      <p>O "bom selvagem" é hipótese filosófica, não elogio ingênuo.</p></section>
      <section id="contrato"><h2>Contrato e vontade geral</h2>
      <p>Cada um se submete à vontade geral, que visa o interesse comum — e assim permanece livre. A liberdade civil substitui a natural, agora regulada pela lei que o próprio cidadão ajuda a fazer.</p>
      <p>Soberania é inalienável e indivisível; o governo é apenas comissário.</p></section>
      <section id="educacao"><h2>Educação e legado</h2>
      <p>Em "Emílio", propõe educação conforme a natureza, respeitando fases do desenvolvimento. Influenciou a pedagogia moderna e a Revolução Francesa.</p>
      <p>Críticas: a vontade geral pode ser invocada contra dissidentes.</p></section>`,
    review: `<h2>Revisão · Rousseau</h2><ul><li>Homem naturalmente bom.</li><li>Propriedade gera desigualdade.</li><li>Vontade geral e liberdade civil.</li><li>Emílio: educação natural.</li></ul><p><strong>Teste rápido:</strong> obedecer à lei que se fez é liberdade civil.</p>`,
    questions: [
      {question:'Para Rousseau, a desigualdade surge com:',options:['a natureza','a propriedade e a comparação social','a religião','o clima','a linguagem'],answer:1,explanation:'A vida social corrompe o amor de si.'},
      {question:'Vontade geral é:',options:['soma dos interesses particulares','vontade orientada ao bem comum','opinião da maioria sempre','vontade do rei','consenso impossível'],answer:1,explanation:'Distingue-se da mera soma de vontades.'},
      {question:'A liberdade civil consiste em:',options:['fazer tudo','obedecer à lei que se ajudou a criar','fugir da sociedade','ter propriedade','votar'],answer:1,explanation:'Autonomia política.'},
      {question:'"Emílio" trata de:',options:['política','educação','economia','religião','guerra'],answer:1,explanation:'Romance pedagógico.'},
      {question:'Uma crítica ao pensamento de Rousseau é:',options:['negar a liberdade','a vontade geral pode legitimar coerção','ser conservador','defender reis','negar a educação'],answer:1,explanation:'Risco de tirania da maioria.'}
    ]
  },
  'filosofia::Filosofia Moderna::Montesquieu': {
    intro: 'Montesquieu explicou as leis pelas condições sociais e propôs dividir o poder para limitá-lo.',
    article: `
      <section id="metodo"><h2>Método</h2>
      <p>Em "O Espírito das Leis" (1748), analisa como leis se relacionam com clima, religião, costumes e economia — precursora da sociologia e do direito comparado.</p>
      <p>Não busca a melhor forma abstrata, mas a adequada a cada povo.</p></section>
      <section id="poderes"><h2>Separação dos poderes</h2>
      <p>Legislativo, executivo e judiciário devem ser exercidos por órgãos distintos, com freios recíprocos. "Todo homem que tem poder tende a abusar dele."</p>
      <p>A liberdade política é segurança contra o arbítrio.</p></section>
      <section id="legado"><h2>Legado</h2>
      <p>Base das constituições modernas, especialmente a dos EUA e a brasileira. Também escreveu sobre a monarquia e o despotismo, com tipologia influente.</p>
      <p>Crítica atual: determinismo climático excessivo em algumas passagens.</p></section>`,
    review: `<h2>Revisão · Montesquieu</h2><ul><li>Leis relacionadas a condições sociais.</li><li>Três poderes com freios.</li><li>Liberdade como segurança.</li><li>Influência constitucional.</li></ul><p><strong>Teste rápido:</strong> freios e contrapesos vêm de Montesquieu.</p>`,
    questions: [
      {question:'"O Espírito das Leis" analisa:',options:['apenas a moral','a relação das leis com clima, costumes e economia','a física','a arte','a teologia'],answer:1,explanation:'Compara sistemas jurídicos e suas condições.'},
      {question:'A separação dos poderes visa:',options:['concentrar poder','limitar o poder e garantir liberdade','fortalecer o rei','acelerar leis','agradar a nobreza'],answer:1,explanation:'Divisão evita o arbítrio.'},
      {question:'Os três poderes são:',options:['legislativo, executivo e judiciário','militar, civil e religioso','federal, estadual e municipal','rei, clero e povo','econômico, social e político'],answer:0,explanation:'Formulação clássica da divisão.'},
      {question:'Para Montesquieu, liberdade política é:',options:['fazer o que quiser','segurança contra o arbítrio','riqueza','democracia direta','igualdade de renda'],answer:1,explanation:'Depende de leis e poderes limitados.'},
      {question:'Uma crítica ao autor é:',options:['negar a política','determinismo climático excessivo','ser anarquista','ignorar a lei','negar a liberdade'],answer:1,explanation:'Atribui peso excessivo ao clima em certas passagens.'}
    ]
  },
  'filosofia::Filosofia Moderna::Contexto e Projeto Filosófico': {
    intro: 'Kant quis responder a três perguntas: o que posso saber, o que devo fazer, o que me é permitido esperar.',
    article: `
      <section id="criticismo"><h2>Criticismo</h2>
      <p>Em vez de dogmatismo ou ceticismo, investigar as condições e os limites do conhecimento. "Crítica" é exame do tribunal da razão.</p>
      <p>Iluminismo: saída da menoridade intelectual, com uso público da razão.</p></section>
      <section id="revolucao"><h2>Revolução copernicana</h2>
      <p>Não é o sujeito que se ajusta ao objeto: são as formas a priori do sujeito que tornam a experiência possível. Conhecemos fenômenos, não coisas em si (noumenos).</p>
      <p>Espaço e tempo são formas da sensibilidade; as categorias, do entendimento.</p></section>
      <section id="arquitetura"><h2>Arquitetura da obra</h2>
      <p>Crítica da Razão Pura (conhecimento), Crítica da Razão Prática (moral) e Crítica da Faculdade do Juízo (estética e teleologia).</p>
      <p>O projeto unifica natureza e liberdade.</p></section>`,
    review: `<h2>Revisão · projeto kantiano</h2><ul><li>Três perguntas fundamentais.</li><li>Crítica = exame dos limites.</li><li>Revolução copernicana.</li><li>Três Críticas.</li></ul><p><strong>Teste rápido:</strong> conhecemos fenômenos, não coisas em si.</p>`,
    questions: [
      {question:'O criticismo kantiano é:',options:['dogmático','exame das condições e limites do conhecimento','cético radical','empirista puro','teológico'],answer:1,explanation:'Investiga o tribunal da razão.'},
      {question:'A "revolução copernicana" de Kant afirma que:',options:['o Sol é o centro','o sujeito estrutura a experiência','os objetos determinam a mente','a ciência é impossível','a razão é passiva'],answer:1,explanation:'Formas a priori tornam a experiência possível.'},
      {question:'Espaço e tempo, para Kant, são:',options:['coisas em si','formas a priori da sensibilidade','conceitos empíricos','ilusões','categorias'],answer:1,explanation:'Estruturas do sujeito, não propriedades do mundo em si.'},
      {question:'Noumeno é:',options:['fenômeno','a coisa em si, incognoscível','a aparência','a intuição','a categoria'],answer:1,explanation:'Não acessível ao conhecimento teórico.'},
      {question:'Iluminismo, para Kant, é:',options:['obediência','saída da menoridade pelo uso da razão','revolução armada','religião','ciência aplicada'],answer:1,explanation:'Ousar saber.'}
    ]
  },
  'filosofia::Filosofia Moderna::Epistemologia Kantiana': {
    intro: 'Conhecimento é síntese de conceito e intuição: sem experiência não há conteúdo; sem categorias, não há objeto.',
    article: `
      <section id="juizos"><h2>Juízos</h2>
      <p>Analíticos (o predicado já está no sujeito, universais mas não ampliam) e sintéticos (ampliam, mas dependem da experiência). A ciência precisa de juízos sintéticos a priori: universais e informativos.</p>
      <p>Matemática e física pura são exemplos.</p></section>
      <section id="estrutura"><h2>Estrutura do conhecer</h2>
      <p>Sensibilidade (espaço/tempo) → entendimento (categorias como causalidade e substância) → razão (ideias de alma, mundo e Deus, que não têm objeto na experiência).</p>
      <p>A metafísica dogmática é impossível como ciência; resta a crítica.</p></section>
      <section id="limites"><h2>Limites</h2>
      <p>"Pensamentos sem conteúdo são vazios; intuições sem conceitos são cegas." O conhecimento exige ambos.</p>
      <p>Assim Kant responde ao empirismo de Hume sem cair no racionalismo dogmático.</p></section>`,
    review: `<h2>Revisão · epistemologia kantiana</h2><ul><li>Analítico × sintético.</li><li>Sintético a priori fundamenta a ciência.</li><li>Categorias estruturam a experiência.</li><li>Metafísica dogmática é impossível.</li></ul><p><strong>Teste rápido:</strong> causalidade é categoria do entendimento.</p>`,
    questions: [
      {question:'Juízos sintéticos a priori são:',options:['empíricos e particulares','universais e informativos','analíticos','impossíveis','teológicos'],answer:1,explanation:'Fundamentam a matemática e a física.'},
      {question:'As categorias são:',options:['dados dos sentidos','conceitos puros do entendimento','ideias da razão','ilusões','formas da sensibilidade'],answer:1,explanation:'Como causalidade e substância.'},
      {question:'Espaço e tempo são:',options:['categorias','formas da sensibilidade','ideias da razão','noumenos','fenômenos'],answer:1,explanation:'Condições de toda intuição.'},
      {question:'A metafísica, para Kant, é possível como:',options:['ciência dogmática','crítica dos limites da razão','teologia','psicologia empírica','matemática'],answer:1,explanation:'Não há conhecimento teórico do suprassensível.'},
      {question:'Kant responde a Hume sobre a causalidade mostrando que:',options:['é hábito','é condição a priori da experiência','não existe','é divina','é indução'],answer:1,explanation:'Sem ela não haveria experiência objetiva.'}
    ]
  },
  'filosofia::Filosofia Moderna::Ética Kantiana': {
    intro: 'Agir moralmente é agir por dever, segundo uma máxima universalizável — não por inclinação nem por cálculo de consequências.',
    article: `
      <section id="imperativo"><h2>Imperativo categórico</h2>
      <p>"Age apenas segundo a máxima pela qual possas ao mesmo tempo querer que ela se torne lei universal." Outra formulação: tratar a humanidade sempre como fim, nunca apenas como meio.</p>
      <p>É formal, universal e incondicional, distinto dos imperativos hipotéticos.</p></section>
      <section id="autonomia"><h2>Autonomia</h2>
      <p>A vontade boa é a que age por dever, por respeito à lei que ela própria se dá. A liberdade é a capacidade de se determinar pela razão prática.</p>
      <p>Dignidade é o valor absoluto dos seres racionais.</p></section>
      <section id="criticas"><h2>Críticas</h2>
      <p>Rigidez diante de conflitos (mentir para salvar alguém), formalismo e dificuldade de lidar com emoções. Mill contrapõe o utilitarismo; autores contemporâneos reformulam o dever.</p>
      <p>A ética do dever sustenta direitos humanos e a ideia de dignidade.</p></section>`,
    review: `<h2>Revisão · ética kantiana</h2><ul><li>Agir por dever.</li><li>Imperativo categórico e universalização.</li><li>Humanidade como fim.</li><li>Autonomia e dignidade.</li></ul><p><strong>Teste rápido:</strong> imperativo hipotético é condicional; categórico, não.</p>`,
    questions: [
      {question:'Uma ação tem valor moral, para Kant, quando é feita:',options:['por inclinação','por dever','por medo','por interesse','por costume'],answer:1,explanation:'Só o dever dá valor moral à ação.'},
      {question:'O imperativo categórico exige:',options:['calcular consequências','universalizar a máxima','buscar a felicidade','obedecer ao rei','seguir a tradição'],answer:1,explanation:'Teste de universalização.'},
      {question:'Tratar a humanidade como fim significa:',options:['usar pessoas','nunca usar pessoas apenas como meio','ignorar pessoas','buscar utilidade','evitar contato'],answer:1,explanation:'Cada ser racional tem dignidade.'},
      {question:'Autonomia é:',options:['fazer o que quiser','dar-se a própria lei racional','obedecer à natureza','seguir impulsos','depender do outro'],answer:1,explanation:'Liberdade como autolegislação.'},
      {question:'Uma crítica clássica à ética kantiana é:',options:['ser consequencialista','rigidez em conflitos e formalismo','negar a razão','ser religiosa','negar a liberdade'],answer:1,explanation:'O dever pode colidir com situações concretas.'}
    ]
  },
  'filosofia::Filosofia Moderna::Utilitarismo (Bentham e Mill)': {
    intro: 'O utilitarismo julga ações por suas consequências: vale o que produz a maior felicidade para o maior número.',
    article: `
      <section id="bentham"><h2>Bentham</h2>
      <p>Princípio da utilidade: prazer e dor governam a conduta. O cálculo felicífico mede intensidade, duração, certeza, proximidade, fecundidade e extensão.</p>
      <p>Defensor de reformas: prisões, código penal e direitos animais embrionários.</p></section>
      <section id="mill"><h2>Mill</h2>
      <p>Refina a doutrina: há prazeres superiores (intelectuais) e inferiores; "melhor ser Sócrates insatisfeito do que um tolo satisfeito". Formula o princípio da liberdade (dano a terceiros) e defende a igualdade das mulheres.</p>
      <p>Distingue utilitarismo do ato e da regra.</p></section>
      <section id="debate"><h2>Debate</h2>
      <p>Vantagens: consequências importam e todos contam igualmente. Críticas: pode justificar sacrifícios individuais, é difícil calcular e ignora direitos e intenções.</p>
      <p>O trolley problem popularizou o dilema.</p></section>`,
    review: `<h2>Revisão · utilitarismo</h2><ul><li>Maior felicidade para o maior número.</li><li>Bentham: cálculo felicífico.</li><li>Mill: prazeres superiores e liberdade.</li><li>Críticas: direitos e cálculo.</li></ul><p><strong>Teste rápido:</strong> utilitarismo é consequencialista.</p>`,
    questions: [
      {question:'O critério utilitarista é:',options:['a intenção','a maior felicidade para o maior número','o dever','a virtude','a tradição'],answer:1,explanation:'Avalia consequências e bem-estar agregado.'},
      {question:'O cálculo felicífico é de:',options:['Mill','Bentham','Kant','Aristóteles','Hume'],answer:1,explanation:'Propõe medir prazeres e dores.'},
      {question:'Para Mill, há prazeres:',options:['todos iguais','superiores e inferiores','apenas físicos','inexistentes','proibidos'],answer:1,explanation:'Qualidade, não só quantidade.'},
      {question:'O princípio da liberdade de Mill limita a intervenção quando:',options:['há risco à própria pessoa','há dano a terceiros','há desobediência','há opinião impopular','há lucro'],answer:1,explanation:'Só o dano a outros justifica coerção.'},
      {question:'Uma crítica ao utilitarismo é:',options:['ignorar consequências','poder justificar sacrifício de direitos individuais','ser religioso','negar o prazer','ser kantiano'],answer:1,explanation:'O cálculo agregado pode desconsiderar o indivíduo.'}
    ]
  },
  'filosofia::Filosofia Moderna::Filosofia Política de Kant': {
    intro: 'Kant pensa a política a partir da liberdade: o direito deve garantir a coexistência das liberdades externas.',
    article: `
      <section id="direito"><h2>Direito</h2>
      <p>O direito é o conjunto das condições sob as quais a liberdade de cada um pode coexistir com a de todos, segundo uma lei universal. A coerção legítima garante essa coexistência.</p>
      <p>Distingue legalidade (agir conforme a lei) de moralidade (agir por dever).</p></section>
      <section id="contrato"><h2>Contrato e república</h2>
      <p>O contrato originário é ideia da razão: a república baseada em liberdade, igualdade e independência dos cidadãos, com separação de poderes e publicidade das leis.</p>
      <p>A paz perpétua exige federação de Estados, direito cosmopolita e hospitalidade universal.</p></section>
      <section id="limites"><h2>Limites</h2>
      <p>Kant nega direito de resistência ao soberano e exclui do voto quem não é independente economicamente — contradições apontadas por críticos.</p>
      <p>Ainda assim, funda o idealismo político e a ONU em inspiração.</p></section>`,
    review: `<h2>Revisão · política kantiana</h2><ul><li>Direito: coexistência das liberdades.</li><li>Legalidade ≠ moralidade.</li><li>República e paz perpétua.</li><li>Limites: sem direito de resistência.</li></ul><p><strong>Teste rápido:</strong> paz perpétua exige federação e cosmopolitismo.</p>`,
    questions: [
      {question:'Para Kant, o direito garante:',options:['a felicidade geral','a coexistência das liberdades','a riqueza','a fé','a tradição'],answer:1,explanation:'Liberdade externa compatível com a de todos.'},
      {question:'Legalidade difere de moralidade porque:',options:['é a mesma coisa','cumprir a lei não implica agir por dever','a lei é imoral','a moral é pública','não há leis'],answer:1,explanation:'O valor moral exige intenção pelo dever.'},
      {question:'A república kantiana baseia-se em:',options:['tradição','liberdade, igualdade e independência','religião','nobreza','clima'],answer:1,explanation:'Princípios racionais do contrato originário.'},
      {question:'"Paz perpétua" propõe:',options:['guerra justa','federação de Estados e direito cosmopolita','monarquia universal','isolamento','imperialismo'],answer:1,explanation:'Projeto de ordem internacional pacífica.'},
      {question:'Uma contradição apontada em Kant é:',options:['defender a liberdade e negar resistência ao soberano','negar a razão','ser empirista','negar o direito','defender a guerra'],answer:0,explanation:'Tensão entre autonomia e obediência.'}
    ]
  }
};
