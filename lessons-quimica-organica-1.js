// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaOrganica1 = {
  'quimica::Química Orgânica e Polímeros::Introdução à Química Orgânica': {
    intro: 'A química orgânica estuda os compostos de carbono. Entender por que o carbono forma tantas substâncias é o primeiro passo do módulo.',
    article: `
      <section id="historia"><h2>De “orgânica” a química do carbono</h2>
      <p>O termo nasceu da ideia de que compostos de seres vivos só poderiam ser produzidos por organismos. Em 1828, Wöhler sintetizou ureia a partir de cianato de amônio, derrubando essa visão.</p>
      <p>Hoje, química orgânica é o estudo dos compostos de carbono, sejam naturais ou sintéticos: plásticos, medicamentos, combustíveis, proteínas e DNA.</p>
      <p>Alguns compostos de carbono, como carbonatos, CO, CO₂ e cianetos, são tratados como inorgânicos por suas propriedades.</p>
      <figure class="visual-block"><figcaption>Por que tantos compostos</figcaption><p>Carbono forma 4 ligações</p><p>Encadeia-se com outros carbonos</p><p>Forma ligações simples, duplas e triplas</p><p>Combina-se com H, O, N, S, halogênios</p></figure></section>
      <section id="carbono"><h2>Propriedades do carbono</h2>
      <p>Com quatro elétrons de valência, o carbono forma quatro ligações covalentes, em geometria tetraédrica quando simples. Isso permite cadeias longas e ramificadas.</p>
      <p>A capacidade de formar ligações múltiplas gera compostos com propriedades distintas: etano (simples), eteno (dupla) e etino (tripla).</p>
      <p>A tetravalência e a capacidade de encadeamento explicam a existência de milhões de compostos catalogados.</p>
      <div class="lesson-note"><strong>Isomeria</strong><p>Mesma fórmula molecular pode gerar compostos diferentes — os isômeros. É uma consequência direta da versatilidade do carbono e será explorada em Orgânica II.</p></div></section>
      <section id="representacao"><h2>Representações estruturais</h2>
      <p>Há várias formas de representar moléculas: fórmula molecular (C₂H₆O), estrutural condensada (CH₃CH₂OH), estrutural de traços e modelos tridimensionais.</p>
      <p>A fórmula de traços mostra as ligações entre carbonos e omite os hidrogênios ligados a eles, o que facilita a leitura de moléculas grandes.</p>
      <p>Cada carbono deve ter quatro ligações. Conferir isso é a forma mais rápida de detectar estruturas inválidas.</p></section>
      <section id="aplicacao"><h2>Lendo uma estrutura</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Quantos carbonos e hidrogênios há em CH₃–CH₂–CH₂–CH₃?</h3><ol><li>Quatro carbonos na cadeia.</li><li>Carbonos das pontas têm 3 hidrogênios cada.</li><li>Carbonos internos têm 2 hidrogênios cada.</li><li>Total: C₄H₁₀, o butano.</li></ol><p>A contagem direta confirma a tetravalência: cada carbono completa quatro ligações. Esse cuidado evita erros de fórmula em cadeias maiores.</p></div>
      <p>A química orgânica está na base de combustíveis, polímeros, fármacos, agrotóxicos e materiais do cotidiano, com impactos ambientais que exigem gestão cuidadosa.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Orgânica = compostos de carbono. Carbono é tetravalente e encadeia-se. Ligações simples, duplas e triplas. Verifique sempre quatro ligações por carbono.</p></section>`,
    review: `<h2>Revisão · introdução</h2><ul><li>Orgânica estuda compostos de carbono.</li><li>Carbono forma quatro ligações.</li><li>Encadeamento gera milhões de compostos.</li><li>CO₂ e carbonatos são inorgânicos.</li><li>Isomeria decorre da versatilidade do carbono.</li></ul><p><strong>Teste rápido:</strong> CH₃CH₂CH₂CH₃ tem 4 carbonos e 10 hidrogênios.</p>`,
    questions: [
      {question:'A química orgânica estuda principalmente compostos de:',options:['nitrogênio','carbono','enxofre','fósforo','silício'],answer:1,explanation:'O carbono é o elemento central dos compostos orgânicos.'},
      {question:'O carbono é tetravalente, ou seja, forma:',options:['2 ligações','3 ligações','4 ligações','5 ligações','1 ligação'],answer:2,explanation:'Com quatro elétrons de valência, forma quatro ligações covalentes.'},
      {question:'A síntese de ureia por Wöhler, em 1828, mostrou que:',options:['compostos orgânicos só vêm de seres vivos','compostos orgânicos podem ser sintetizados em laboratório','o carbono é inorgânico','a ureia é um metal','não existem isômeros'],answer:1,explanation:'Foi a primeira síntese de um composto orgânico a partir de um inorgânico.'},
      {question:'O composto CH₃CH₂CH₂CH₃ é o:',options:['etano','propano','butano','pentano','metano'],answer:2,explanation:'Quatro carbonos em cadeia linear: butano, C₄H₁₀.'},
      {question:'Qual composto é normalmente tratado como inorgânico?',options:['etanol','ácido acético','CO₂','metano','glicose'],answer:2,explanation:'O dióxido de carbono é classificado como inorgânico apesar de conter carbono.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Cadeias Carbônicas': {
    intro: 'Classificar cadeias carbônicas é classificar moléculas. Aberta ou fechada, saturada ou insaturada, homogênea ou heterogênea: cada critério revela propriedades.',
    article: `
      <section id="aberta"><h2>Cadeias abertas e fechadas</h2>
      <p>Cadeias abertas (acíclicas) têm extremidades livres: propano, butano, etanol. Cadeias fechadas (cíclicas) formam anéis: cicloexano, benzeno.</p>
      <p>As cíclicas podem ser homocíclicas, só com carbonos no anel, ou heterocíclicas, com outro elemento, como o piridina (nitrogênio) e o furano (oxigênio).</p>
      <p>Aromaticidade é um caso especial de anel com elétrons deslocalizados, responsável por propriedades próprias, como estabilidade e reatividade característica.</p>
      <figure class="visual-block"><figcaption>Critérios de classificação</figcaption><p>Aberta ou fechada</p><p>Normal ou ramificada</p><p>Saturada ou insaturada</p><p>Homogênea ou heterogênea</p></figure></section>
      <section id="ramificacao"><h2>Normal, ramificada e saturada</h2>
      <p>Cadeia normal é linear, sem ramificações; ramificada apresenta ramos laterais, como o isobutano.</p>
      <p>Cadeia saturada contém apenas ligações simples; insaturada apresenta duplas ou triplas ligações.</p>
      <p>Quanto maior a ramificação, menor a área de contato e menores as forças intermoleculares. Por isso o isobutano ferve a −12 °C, e o butano a −0,5 °C.</p>
      <div class="lesson-note"><strong>Homogênea e heterogênea</strong><p>Na cadeia homogênea, não há heteroátomo entre carbonos. Se um átomo diferente (O, N, S) interrompe a sequência carbônica, a cadeia é heterogênea.</p></div></section>
      <section id="insaturacao"><h2>Insaturações e propriedades</h2>
      <p>Alcenos têm dupla ligação e são mais reativos que alcanos; alcinos têm tripla e são ainda mais reativos em adição.</p>
      <p>Insaturações alteram a geometria: a dupla ligação impede rotação livre e pode gerar isomeria cis-trans.</p>
      <p>Óleos vegetais, ricos em insaturações, são líquidos à temperatura ambiente; gorduras saturadas são sólidas.</p></section>
      <section id="aplicacao"><h2>Classificando cadeias</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Classifique a cadeia de CH₃–CH=CH–CH₂–OH.</h3><ol><li>Aberta: não há anel.</li><li>Normal: sem ramificações.</li><li>Insaturada: há uma dupla ligação.</li><li>Heterogênea: o oxigênio interrompe a sequência carbônica.</li></ol><p>A classificação combina os critérios, não os escolhe. Uma cadeia pode ser, ao mesmo tempo, aberta, normal, insaturada e heterogênea.</p></div>
      <p>Esses critérios ajudam a prever solubilidade, ponto de ebulição e reatividade, além de orientar a nomenclatura oficial.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Aberta/fechada, normal/ramificada, saturada/insaturada, homogênea/heterogênea. Ramificação reduz ponto de ebulição. Insaturação aumenta reatividade.</p></section>`,
    review: `<h2>Revisão · cadeias</h2><ul><li>Aberta ou fechada.</li><li>Normal ou ramificada.</li><li>Saturada ou insaturada.</li><li>Homogênea ou heterogênea.</li><li>Ramificação reduz ponto de ebulição.</li></ul><p><strong>Teste rápido:</strong> CH₃CH=CHCH₂OH é aberta, normal, insaturada e heterogênea.</p>`,
    questions: [
      {question:'Uma cadeia fechada que contém apenas carbonos no anel é chamada de:',options:['heterocíclica','homocíclica','ramificada','insaturada','normal'],answer:1,explanation:'Homocíclica tem apenas átomos de carbono no ciclo.'},
      {question:'Cadeia saturada é aquela que apresenta:',options:['apenas ligações simples','uma dupla ligação','uma tripla ligação','anel aromático','heteroátomo'],answer:0,explanation:'Saturada significa sem insaturações entre carbonos.'},
      {question:'O composto CH₃–CH(CH₃)–CH₃ possui cadeia:',options:['normal','ramificada','cíclica','aromática','heterogênea'],answer:1,explanation:'Há um ramo metila ligado ao carbono central.'},
      {question:'Uma cadeia heterogênea é caracterizada por:',options:['anel aromático','heteroátomo entre carbonos','apenas duplas','apenas simples','ramificação'],answer:1,explanation:'Um átomo diferente de carbono interrompe a sequência carbônica.'},
      {question:'Comparando butano e isobutano, o de menor ponto de ebulição é:',options:['butano','isobutano','ambos iguais','depende da cor','não se pode dizer'],answer:1,explanation:'A ramificação reduz a área de contato e enfraquece as forças intermoleculares.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Funções Orgânicas Oxigenadas': {
    intro: 'Álcool, fenol, éter, aldeído, cetona, ácido carboxílico e éster são as funções oxigenadas mais cobradas. Reconhecê-las é meio caminho da questão.',
    article: `
      <section id="alcool"><h2>Álcool e fenol</h2>
      <p>Álcool tem o grupo OH ligado a carbono saturado: etanol (CH₃CH₂OH), glicerol, mentol. Fenol tem OH ligado diretamente ao anel aromático: fenol, cresóis.</p>
      <p>Álcoois são classificados em primários, secundários e terciários conforme o carbono que sustenta o OH. Isso afeta a reatividade em oxidação.</p>
      <p>Fenóis são mais ácidos que álcoois, pois o ânion formado é estabilizado pela ressonância do anel.</p>
      <figure class="visual-block"><figcaption>Grupos funcionais</figcaption><p>Álcool: R–OH</p><p>Éter: R–O–R'</p><p>Aldeído: R–CHO</p><p>Cetona: R–CO–R'</p><p>Ácido: R–COOH; Éster: R–COO–R'</p></figure></section>
      <section id="carbonilas"><h2>Aldeído, cetona e ácido</h2>
      <p>Aldeído tem carbonila ligada a hidrogênio (R–CHO): metanal (formol), etanal. Cetona tem carbonila entre carbonos: propanona (acetona), butanona.</p>
      <p>Ácido carboxílico tem o grupo COOH: ácido acético (vinagre), ácido cítrico, ácido fórmico. Éster resulta da reação entre ácido e álcool: acetato de etila, óleos e gorduras.</p>
      <p>Aldeídos são oxidados a ácidos carboxílicos com facilidade; cetonas resistem à oxidação branda. Esse é um teste clássico de diferenciação.</p>
      <div class="lesson-note"><strong>Éter</strong><p>Éter tem oxigênio entre dois carbonos: etóxi-etano (éter etílico), usado historicamente como anestésico. É pouco reativo e muito volátil.</p></div></section>
      <section id="propriedades"><h2>Propriedades e solubilidade</h2>
      <p>Álcoois de cadeia curta são solúveis em água por formarem ligações de hidrogênio. A solubilidade cai com o aumento da cadeia carbônica apolar.</p>
      <p>Ácidos carboxílicos têm pontos de ebulição altos, pois formam dímeros por ligações de hidrogênio. Já os ésteres, sem OH, são mais voláteis e responsáveis por aromas de frutas.</p>
      <p>Aldeídos e cetonas são polares e têm pontos de ebulição intermediários entre alcanos e álcoois de massa semelhante.</p></section>
      <section id="aplicacao"><h2>Identificando funções</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Identifique as funções: (a) CH₃CH₂OH; (b) CH₃CHO; (c) CH₃COCH₃; (d) CH₃COOH; (e) CH₃COOCH₃.</h3><ol><li>(a) Álcool (OH em carbono saturado).</li><li>(b) Aldeído (carbonila com H).</li><li>(c) Cetona (carbonila entre carbonos).</li><li>(d) Ácido carboxílico (COOH).</li><li>(e) Éster (COO entre carbonos).</li></ol><p>A leitura começa pela carbonila: se tem H ligado, é aldeído; se tem dois carbonos, cetona; se tem OH, ácido; se tem O–R, éster.</p></div>
      <p>Essas funções estão em alimentos, medicamentos, solventes e materiais, e sua identificação orienta desde análises laboratoriais até a formulação de produtos.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Álcool: OH em carbono saturado. Fenol: OH no anel. Éter: O entre carbonos. Aldeído: CHO. Cetona: CO entre carbonos. Ácido: COOH. Éster: COO.</p></section>`,
    review: `<h2>Revisão · funções oxigenadas</h2><ul><li>Álcool: R–OH.</li><li>Fenol: OH no anel aromático.</li><li>Aldeído: R–CHO; cetona: R–CO–R'.</li><li>Ácido: R–COOH; éster: R–COO–R'.</li><li>Aldeídos oxidam; cetonas resistem.</li></ul><p><strong>Teste rápido:</strong> CH₃CHO é aldeído; CH₃COCH₃ é cetona.</p>`,
    questions: [
      {question:'O grupo funcional dos álcoois é:',options:['COOH','OH ligado a carbono saturado','CHO','CO entre carbonos','COO'],answer:1,explanation:'A hidroxila precisa estar ligada a carbono saturado para caracterizar álcool.'},
      {question:'O composto CH₃CHO pertence à função:',options:['álcool','cetona','aldeído','ácido carboxílico','éster'],answer:2,explanation:'Carbonila ligada a hidrogênio caracteriza aldeído.'},
      {question:'A acetona (propanona) é uma:',options:['aldeído','cetona','ácido','éster','éter'],answer:1,explanation:'A carbonila está entre dois carbonos, sem hidrogênio ligado a ela.'},
      {question:'O ácido acético pertence à função:',options:['álcool','fenol','ácido carboxílico','éster','aldeído'],answer:2,explanation:'Contém o grupo carboxila (COOH).'},
      {question:'Ésteres são responsáveis por:',options:['acidez de frutas','aromas característicos de frutas','sabor salgado','cor dos alimentos','alcalinidade'],answer:1,explanation:'Muitos ésteres voláteis têm odores agradáveis e compõem aromas naturais e artificiais.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Funções Orgânicas Nitrogenadas': {
    intro: 'Aminas, amidas, nitrilas e nitrocompostos reúnem as funções nitrogenadas mais comuns, presentes de fármacos a explosivos.',
    article: `
      <section id="aminas"><h2>Aminas</h2>
      <p>Amina é o nitrogênio ligado a hidrogênio ou a carbonos, como a metilamina (CH₃NH₂) e a anilina (C₆H₅NH₂). São bases orgânicas, pois o par de elétrons do nitrogênio aceita prótons.</p>
      <p>Classificam-se em primárias, secundárias e terciárias conforme o número de carbonos ligados ao nitrogênio. Aminas alifáticas são mais básicas que a amônia; a anilina é menos básica por causa da ressonância com o anel.</p>
      <p>Aminas estão em neurotransmissores (dopamina, serotonina), em corantes e em fármacos. Têm odor forte e são usadas em síntese.</p>
      <figure class="visual-block"><figcaption>Funções nitrogenadas</figcaption><p>Amina: R–NH₂</p><p>Amida: R–CO–NH₂</p><p>Nitrila: R–C≡N</p><p>Nitrocomposto: R–NO₂</p></figure></section>
      <section id="amidas"><h2>Amidas e nitrilas</h2>
      <p>Amida tem o grupo carbonila ligado a nitrogênio (R–CO–NH₂): a ureia, a acetamida e o paracetamol são exemplos. São pouco básicas porque o par de elétrons é deslocalizado para a carbonila.</p>
      <p>Nitrila tem o grupo C≡N: acetonitrila, usada como solvente; o famoso “nylon” é uma poliamida.</p>
      <p>Amidas são abundantes em proteínas, nas ligações peptídicas entre aminoácidos, e em medicamentos analgésicos e antitérmicos.</p>
      <div class="lesson-note"><strong>Nitrocompostos</strong><p>O grupo NO₂ ligado a carbono caracteriza nitrocompostos, como a nitroglicerina e o TNT. Não confundir com nitrato (NO₃⁻), que é um ânion inorgânico.</p></div></section>
      <section id="propriedades"><h2>Propriedades e comportamento</h2>
      <p>Aminas são básicas e reagem com ácidos formando sais, o que permite sua extração em meio ácido. Essa propriedade é explorada na purificação de fármacos.</p>
      <p>Amidas são neutras ou muito fracamente básicas e têm pontos de ebulição altos por formarem ligações de hidrogênio.</p>
      <p>Nitrilas são polares e boas solventes; hidrolisam em meio ácido ou básico formando ácidos carboxílicos e amônia.</p></section>
      <section id="aplicacao"><h2>Identificando funções</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Classifique: (a) CH₃NH₂; (b) CH₃CONH₂; (c) CH₃CN; (d) C₆H₅NO₂.</h3><ol><li>(a) Amina primária.</li><li>(b) Amida, com carbonila ligada a nitrogênio.</li><li>(c) Nitrila, com C≡N.</li><li>(d) Nitrocomposto, com NO₂ ligado ao anel.</li></ol><p>A chave é olhar a vizinhança do nitrogênio: ligado só a carbono e hidrogênio é amina; ligado a carbonila é amida; ligado por tripla é nitrila.</p></div>
      <p>Essas funções aparecem em cafeína, nicotina, aminoácidos e muitos fármacos, além de explosives e corantes industriais.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Amina: N com H ou C. Amida: CO–N. Nitrila: C≡N. Nitro: NO₂. Aminas são básicas; amidas são neutras; nitrilas hidrolisam.</p></section>`,
    review: `<h2>Revisão · funções nitrogenadas</h2><ul><li>Amina: R–NH₂, básica.</li><li>Amida: R–CO–NH₂, neutra.</li><li>Nitrila: R–C≡N.</li><li>Nitrocomposto: R–NO₂.</li><li>Ligação peptídica é uma amida.</li></ul><p><strong>Teste rápido:</strong> CH₃CONH₂ é amida; CH₃NH₂ é amina.</p>`,
    questions: [
      {question:'O grupo funcional das aminas é caracterizado por:',options:['COOH','nitrogênio ligado a carbono ou hidrogênio','C≡N','NO₂','COO'],answer:1,explanation:'A amina tem o nitrogênio ligado a carbonos e/ou hidrogênios.'},
      {question:'O composto CH₃CONH₂ pertence à função:',options:['amina','amida','nitrila','nitrocomposto','éster'],answer:1,explanation:'Carbonila ligada a nitrogênio caracteriza amida.'},
      {question:'A ligação peptídica entre aminoácidos é do tipo:',options:['éster','amida','amina','nitrila','éter'],answer:1,explanation:'É uma ligação amídica formada entre o grupo carboxila e o amino.'},
      {question:'As aminas são básicas porque:',options:['liberam OH⁻','o nitrogênio possui par de elétrons disponível','têm carbonila','têm dupla ligação','possuem oxigênio'],answer:1,explanation:'O par de elétrons livre do nitrogênio aceita prótons.'},
      {question:'O composto CH₃CN pertence à função:',options:['amina','amida','nitrila','nitrocomposto','ácido'],answer:2,explanation:'O grupo C≡N caracteriza as nitrilas.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Propriedades Físicas e Químicas dos Compostos Orgânicos': {
    intro: 'Ponto de ebulição, solubilidade e reatividade decorrem da estrutura. Polaridade e forças intermoleculares explicam o comportamento dos compostos orgânicos.',
    article: `
      <section id="intermoleculares"><h2>Forças intermoleculares</h2>
      <p>Alcanos são apolares e interagem por forças de dispersão, fracas e crescentes com a massa molar. Por isso os primeiros são gases, os intermediários líquidos e os maiores sólidos.</p>
      <p>Álcoois e ácidos carboxílicos formam ligações de hidrogênio, elevando pontos de ebulição. O etanol ferve a 78 °C; o etano, de massa próxima, a −89 °C.</p>
      <p>Aldeídos, cetonas, ésteres e éteres têm dipolos moderados e pontos de ebulição intermediários.</p>
      <figure class="visual-block"><figcaption>Tendências</figcaption><p>Mais carbono → maior ponto de ebulição</p><p>Mais ramificação → menor ponto de ebulição</p><p>Ligação de hidrogênio → maior ponto de ebulição</p><p>Polar dissolve polar</p></figure></section>
      <section id="solubilidade"><h2>Solubilidade</h2>
      <p>Compostos apolares dissolvem-se em solventes apolares; polares, em polares. A água dissolve álcoois de cadeia curta, mas não alcanos.</p>
      <p>A parte apolar da molécula (cadeia carbônica) é hidrofóbica; a parte polar (OH, COOH) é hidrofílica. O equilíbrio entre elas define a solubilidade.</p>
      <p>Surfactantes têm as duas porções e formam micelas, o que explica a ação de sabões e detergentes na remoção de gorduras.</p>
      <div class="lesson-note"><strong>Ácido vs álcool</strong><p>Ácidos carboxílicos são mais ácidos que álcoois porque o ânion carboxilato é estabilizado por ressonância entre dois oxigênios.</p></div></section>
      <section id="quimicas"><h2>Propriedades químicas</h2>
      <p>Alcanos são pouco reativos, reagindo principalmente em combustão e substituição. Alcenos e alcinos sofrem adição, por causa das insaturações.</p>
      <p>Álcoois podem ser oxidados a aldeídos, cetonas ou ácidos, conforme a estrutura e o oxidante. Ácidos carboxílicos reagem com álcoois formando ésteres (esterificação).</p>
      <p>Essas reações são a base da produção de plásticos, combustíveis, aromas, medicamentos e biodiesel.</p></section>
      <section id="aplicacao"><h2>Comparando propriedades</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Ordene em ordem crescente de ponto de ebulição: propano, etanol e butano.</h3><ol><li>Propano (C₃H₈): apolar, menor massa.</li><li>Butano (C₄H₁₀): apolar, massa maior.</li><li>Etanol (C₂H₅OH): ligações de hidrogênio.</li><li>Ordem: propano < butano < etanol.</li></ol><p>O etanol tem massa menor que o butano, mas ferve muito mais alto por causa das ligações de hidrogênio. Isso mostra que a natureza das forças intermoleculares supera a massa.</p></div>
      <p>Na indústria, essas tendências orientam a escolha de solventes, o projeto de destilações e a formulação de combustíveis e lubrificantes.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Alcanos: dispersão. Álcoois e ácidos: ligação de hidrogênio. Ramificação reduz ponto de ebulição. Polar dissolve polar. Insaturação aumenta reatividade.</p></section>`,
    review: `<h2>Revisão · propriedades</h2><ul><li>Alcanos interagem por dispersão.</li><li>Álcoois e ácidos formam ligação de hidrogênio.</li><li>Ramificação reduz ponto de ebulição.</li><li>Semelhante dissolve semelhante.</li><li>Alcenos reagem por adição.</li></ul><p><strong>Teste rápido:</strong> propano < butano < etanol em ponto de ebulição.</p>`,
    questions: [
      {question:'Os alcanos interagem principalmente por:',options:['ligações de hidrogênio','forças de dispersão','ligações iônicas','pontes de sulfeto','dipolo-dipolo forte'],answer:1,explanation:'São apolares e interagem por forças de London, fracas.'},
      {question:'O alto ponto de ebulição do etanol se deve a:',options:['sua alta massa molar','ligações de hidrogênio','ser apolar','ter dupla ligação','ser iônico'],answer:1,explanation:'O grupo OH permite ligações de hidrogênio entre moléculas.'},
      {question:'Aumentar a ramificação de uma cadeia tende a:',options:['aumentar o ponto de ebulição','reduzir o ponto de ebulição','não alterar','aumentar a massa','tornar a molécula iônica'],answer:1,explanation:'Menor área de contato reduz as forças intermoleculares.'},
      {question:'Alcenos são mais reativos que alcanos devido a:',options:['maior massa','presença de dupla ligação','serem apolares','terem oxigênio','serem iônicos'],answer:1,explanation:'A insaturação permite reações de adição.'},
      {question:'Ácidos carboxílicos são mais ácidos que álcoois porque:',options:['têm mais carbono','o ânion é estabilizado por ressonância','têm maior massa','formam gases','são apolares'],answer:1,explanation:'A carga negativa do carboxilato é distribuída entre dois oxigênios.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Outras Funções': {
    intro: 'Haletos, compostos sulfurados, organometálicos e derivados de ácido completam o quadro funcional da química orgânica.',
    article: `
      <section id="haletos"><h2>Haletos orgânicos</h2>
      <p>Haletos têm halogênio ligado a carbono: clorometano, triclorometano (clorofórmio), tetracloreto de carbono, CFCs.</p>
      <p>São usados como solventes, refrigerantes e intermediários de síntese. Muitos são tóxicos e os CFCs foram banidos por destruírem a camada de ozônio.</p>
      <p>Em haletos de alquila, o halogênio é substituível por outros grupos, o que os torna blocos de construção em síntese orgânica.</p>
      <figure class="visual-block"><figcaption>Outras funções</figcaption><p>Haleto: R–X</p><p>Tiocomposto: R–SH, R–S–R'</p><p>Derivados de ácido: cloretos, anidridos</p><p>Organometálicos: R–Mg–X</p></figure></section>
      <section id="sulfurados"><h2>Compostos sulfurados</h2>
      <p>Tioálcoois (R–SH) e tioéteres (R–S–R') contêm enxofre. Tióis têm odor forte e aparecem em substâncias como o gás de cozinha odorizado.</p>
      <p>Dissulfetos (R–S–S–R') são importantes em proteínas: pontes dissulfeto mantêm a estrutura de queratinas e insulina.</p>
      <p>Compostos sulfurados também aparecem no petróleo e exigem remoção para evitar emissões de SO₂ e envenenamento de catalisadores.</p>
      <div class="lesson-note"><strong>Derivados de ácido</strong><p>Cloretos de acila (R–COCl), anidridos e amidas derivam de ácidos carboxílicos e são muito reativos. A aspirina, por exemplo, é um éster obtido de um derivado de ácido.</p></div></section>
      <section id="organometalicos"><h2>Organometálicos</h2>
      <p>Compostos organometálicos têm ligação carbono-metal, como os reagentes de Grignard (R–MgX). São muito reativos e usados para formar novas ligações carbono-carbono.</p>
      <p>O tetraetilchumbo foi usado como antidetonante na gasolina e banido por seus efeitos tóxicos, especialmente em crianças.</p>
      <p>Metalocenos e complexos organometálicos catalisam polimerizações, como a produção de polietileno de alta densidade.</p></section>
      <section id="aplicacao"><h2>Reconhecendo outras funções</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Classifique: (a) CH₃Cl; (b) CH₃SH; (c) CH₃COCl.</h3><ol><li>(a) Haleto de alquila (clorometano).</li><li>(b) Tioálcool (metanotiol).</li><li>(c) Cloreto de acila, derivado de ácido.</li></ol><p>Basta identificar o heteroátomo e sua vizinhança: halogênio ligado a carbono, enxofre com hidrogênio, carbonila com cloro. A nomenclatura acompanha a função.</p></div>
      <p>Essas funções aparecem em solventes, polímeros, fármacos e aditivos, com atenção crescente a toxicidade e impacto ambiental.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Haletos: R–X. Tióis: R–SH. Tioéteres: R–S–R'. Cloretos de acila: R–COCl. Organometálicos: ligação C–metal, muito reativos.</p></section>`,
    review: `<h2>Revisão · outras funções</h2><ul><li>Haletos: R–X, solventes e intermediários.</li><li>Tioálcoois: R–SH, odor forte.</li><li>Dissulfetos estabilizam proteínas.</li><li>Cloretos de acila são muito reativos.</li><li>Grignard: R–MgX.</li></ul><p><strong>Teste rápido:</strong> CH₃SH é tioálcool; CH₃COCl é cloreto de acila.</p>`,
    questions: [
      {question:'O composto CH₃Cl pertence à função:',options:['álcool','haleto orgânico','amida','nitrila','éter'],answer:1,explanation:'Halogênio ligado a carbono caracteriza haleto orgânico.'},
      {question:'Os CFCs foram banidos principalmente por:',options:['serem caros','destruírem a camada de ozônio','terem odor forte','serem inflamáveis','serem radioativos'],answer:1,explanation:'A liberação de cloro na estratosfera catalisa a destruição do ozônio.'},
      {question:'O grupo R–SH caracteriza:',options:['tioálcool','tioéter','amida','haleto','éster'],answer:0,explanation:'Enxofre ligado a hidrogênio e carbono caracteriza tiol ou tioálcool.'},
      {question:'As pontes dissulfeto em proteínas são importantes para:',options:['colorir a proteína','manter a estrutura tridimensional','aumentar a massa','tornar a proteína ácida','formar gases'],answer:1,explanation:'Ligações S–S estabilizam a conformação de proteínas como queratina e insulina.'},
      {question:'Reagentes de Grignard são utilizados para:',options:['formar ligações carbono-carbono','purificar água','medir pH','tingir tecidos','produzir oxigênio'],answer:0,explanation:'São organometálicos reativos que constroem novas ligações C–C.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Nomenclatura IUPAC': {
    intro: 'A nomenclatura oficial permite nomear qualquer composto orgânico a partir da estrutura. Prefixo, infixo e sufixo contam a história da molécula.',
    article: `
      <section id="estrutura"><h2>Estrutura do nome</h2>
      <p>O nome IUPAC tem três partes: prefixo (número de carbonos e ramificações), infixo (tipo de ligação) e sufixo (função química).</p>
      <p>Prefixos de quantidade: met (1), et (2), prop (3), but (4), pent (5), hex (6), hept (7), oct (8), non (9), dec (10).</p>
      <p>Infixos: an (ligações simples), en (dupla), in (tripla). Sufixos: ol (álcool), al (aldeído), ona (cetona), oico (ácido), oato de ... ila (éster).</p>
      <figure class="visual-block"><figcaption>Exemplos</figcaption><p>CH₄: metano</p><p>C₂H₅OH: etanol</p><p>CH₃CHO: etanal</p><p>CH₃COCH₃: propanona</p><p>CH₃COOH: ácido etanoico</p></figure></section>
      <section id="regras"><h2>Regras de escolha da cadeia</h2>
      <p>Escolhe-se a maior cadeia que contém o grupo funcional e o maior número de insaturações. A numeração começa pela extremidade mais próxima do grupo funcional ou da insaturação.</p>
      <p>Ramificações são indicadas por prefixos (metil, etil, propil) com suas posições numéricas. Posições iguais se separam por vírgula; número e letra, por hífen.</p>
      <p>Em compostos cíclicos, usa-se o prefixo ciclo: cicloexano, cicloexeno. Em aromáticos, o núcleo benzênico é a base do nome.</p>
      <div class="lesson-note"><strong>Ordem alfabética</strong><p>Ramificações diferentes são listadas em ordem alfabética, independentemente da posição numérica: etil antes de metil.</p></div></section>
      <section id="exemplos"><h2>Nomeando passo a passo</h2>
      <p>Para CH₃–CH(CH₃)–CH₂–OH: cadeia principal com 3 carbonos e OH na posição 1; ramificação metil no carbono 2. Nome: 2-metil-propan-1-ol.</p>
      <p>Para CH₃–CH₂–COOH: três carbonos com ácido carboxílico. Nome: ácido propanoico.</p>
      <p>Para CH₃–CH=CH–CH₃: quatro carbonos com dupla entre 2 e 3. Nome: but-2-eno.</p></section>
      <section id="aplicacao"><h2>Aplicando as regras</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Dê o nome IUPAC de CH₃–CH₂–CO–CH₃.</h3><ol><li>Cadeia principal: 4 carbonos (but).</li><li>Função cetona: sufixo -ona.</li><li>Carbonila na posição 2 (numerando pelo lado mais próximo).</li><li>Nome: butan-2-ona.</li></ol><p>A numeração pelo lado que dá o menor localizador para o grupo funcional é obrigatória. Sem essa regra, o nome indicaria posição incorreta.</p></div>
      <p>Em provas, a nomenclatura costuma vir associada à identificação de funções, o que torna o treino conjunto mais eficiente.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Prefixo (carbonos) + infixo (ligação) + sufixo (função). Menor localizador para função e insaturação. Ramificações em ordem alfabética. Ciclo para anéis.</p></section>`,
    review: `<h2>Revisão · nomenclatura</h2><ul><li>Prefixo: met, et, prop, but…</li><li>Infixo: an, en, in.</li><li>Sufixo: ol, al, ona, oico.</li><li>Menor localizador para a função.</li><li>Ramificações em ordem alfabética.</li></ul><p><strong>Teste rápido:</strong> CH₃CH₂COCH₃ é butan-2-ona.</p>`,
    questions: [
      {question:'O prefixo “prop” indica uma cadeia com:',options:['1 carbono','2 carbonos','3 carbonos','4 carbonos','5 carbonos'],answer:2,explanation:'Prop corresponde a três carbonos na cadeia principal.'},
      {question:'O sufixo “-ol” indica a função:',options:['aldeído','álcool','cetona','ácido','éster'],answer:1,explanation:'-ol é o sufixo dos álcoois.'},
      {question:'O composto CH₃COOH é denominado:',options:['metanal','etanol','ácido etanoico','etanoato de etila','propanona'],answer:2,explanation:'Dois carbonos com ácido carboxílico: ácido etanoico.'},
      {question:'O nome do CH₃CH₂CHO é:',options:['propanal','propanona','propanol','ácido propanoico','propano'],answer:0,explanation:'Três carbonos com aldeído: propanal.'},
      {question:'A numeração da cadeia deve começar pela extremidade que:',options:['tem maior massa','dá o menor localizador ao grupo funcional','tem mais hidrogênios','é mais ramificada','é mais longa'],answer:1,explanation:'A regra busca os menores números possíveis para função e insaturação.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Biomoléculas': {
    intro: 'Carboidratos, lipídios, proteínas e ácidos nucleicos são as moléculas da vida. Suas estruturas repetem as funções orgânicas estudadas.',
    article: `
      <section id="carboidratos"><h2>Carboidratos</h2>
      <p>Carboidratos são poli-hidroxialdeídos ou poli-hidroxicetonas. A glicose (C₆H₁₂O₆) é uma aldo-hexose; a frutose é uma ceto-hexose.</p>
      <p>Monossacarídeos se unem por ligações glicosídicas formando dissacarídeos (sacarose, lactose) e polissacarídeos (amido, celulose, glicogênio).</p>
      <p>Amido e glicogênio são reservas energéticas; a celulose é estrutural em plantas e não é digerida por humanos, atuando como fibra.</p>
      <figure class="visual-block"><figcaption>Quatro classes</figcaption><p>Carboidratos: energia e estrutura</p><p>Lipídios: reserva e membranas</p><p>Proteínas: catalisadores e estrutura</p><p>Ácidos nucleicos: informação genética</p></figure></section>
      <section id="lipideos"><h2>Lipídios</h2>
      <p>Gorduras e óleos são triacilgliceróis: ésteres de glicerol com ácidos graxos. Saturados têm cadeias sem duplas e são sólidos; insaturados são líquidos.</p>
      <p>Fosfolipídios formam bicamadas de membrana, com cabeça polar e caudas apolares — estrutura ditada por interações intermoleculares.</p>
      <p>O colesterol é precursor de hormônios esteroides e componente de membranas; o excesso de LDL está associado a doenças cardiovasculares.</p>
      <div class="lesson-note"><strong>Hidrogenação</strong><p>A hidrogenação de óleos insaturados produz gorduras semissólidas, usadas em margarinas. Pode gerar gorduras trans, hoje restringidas por regulamentação.</p></div></section>
      <section id="proteinas"><h2>Proteínas</h2>
      <p>Aminoácidos têm grupo amino e carboxila no mesmo carbono. Unem-se por ligações peptídicas (amida) formando cadeias.</p>
      <p>A estrutura da proteína tem níveis: primária (sequência), secundária (alfa-hélice, folha beta), terciária (dobramento) e quaternária (associação de cadeias).</p>
      <p>Enzimas são proteínas catalisadoras; anticorpos, hemoglobina e queratina ilustram funções estruturais e de transporte.</p></section>
      <section id="acidos"><h2>Ácidos nucleicos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que a celulose não é digerida por humanos, mas o amido é?</h3><ol><li>Ambos são polímeros de glicose.</li><li>Diferem no tipo de ligação glicosídica e na ramificação.</li><li>As enzimas humanas hidrolisam as ligações do amido.</li><li>A celulose tem ligações que nossas enzimas não quebram.</li></ol><p>A diferença é estrutural, não de composição. Ruminantes possuem microrganismos capazes de digerir celulose, por isso se alimentam de pasto.</p></div>
      <p>DNA e RNA são polímeros de nucleotídeos, com base nitrogenada, açúcar e fosfato. O DNA guarda a informação genética; o RNA participa da síntese de proteínas.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Carboidratos: glicose, amido, celulose. Lipídios: ésteres de glicerol e ácidos graxos. Proteínas: aminoácidos unidos por ligação peptídica. Ácidos nucleicos: nucleotídeos.</p></section>`,
    review: `<h2>Revisão · biomoléculas</h2><ul><li>Glicose: aldo-hexose.</li><li>Gorduras: triacilgliceróis.</li><li>Proteínas: ligações peptídicas.</li><li>Celulose não é digerida por humanos.</li><li>DNA e RNA: polímeros de nucleotídeos.</li></ul><p><strong>Teste rápido:</strong> amido e celulose diferem no tipo de ligação glicosídica.</p>`,
    questions: [
      {question:'A glicose é classificada como:',options:['lipídio','carboidrato','proteína','ácido nucleico','vitamina'],answer:1,explanation:'É um monossacarídeo, classe dos carboidratos.'},
      {question:'As gorduras e óleos são:',options:['ésteres de glicerol e ácidos graxos','amidas de aminoácidos','polímeros de glicose','nucleotídeos','aminas'],answer:0,explanation:'Triacilgliceróis são ésteres, o que relaciona lipídios às funções oxigenadas.'},
      {question:'A ligação entre aminoácidos em proteínas é do tipo:',options:['glicosídica','peptídica (amida)','éster','iônica','dissulfeto apenas'],answer:1,explanation:'A ligação peptídica é uma amida formada entre carboxila e amino.'},
      {question:'A celulose não é digerida por humanos porque:',options:['não contém glicose','nossas enzimas não hidrolisam suas ligações','é tóxica','é um lipídio','não é polímero'],answer:1,explanation:'O tipo de ligação glicosídica e a estrutura impedem a ação das enzimas digestivas humanas.'},
      {question:'O DNA é um polímero de:',options:['aminoácidos','nucleotídeos','monossacarídeos','ácidos graxos','aminas'],answer:1,explanation:'Nucleotídeos, formados por base nitrogenada, açúcar e fosfato.'}
    ]
  }
};
