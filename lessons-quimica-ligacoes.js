// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaLigacoes = {
  'quimica::Ligações Químicas, Propriedades dos Compostos e Polaridade::Ligação Iônica': {
    intro: 'Na ligação iônica, elétrons são transferidos de um metal para um ametal, gerando íons que se atraem. Entenda a formação, a fórmula e as propriedades dos compostos iônicos.',
    article: `
      <section id="formacao"><h2>Transferência de elétrons</h2>
      <p>A ligação iônica ocorre entre elementos com grande diferença de eletronegatividade, tipicamente metais e ametais. O metal perde elétrons e forma um cátion; o ametal ganha elétrons e forma um ânion.</p>
      <p>O sódio (1s² 2s² 2p⁶ 3s¹) perde o elétron 3s e fica com a configuração do neônio: Na⁺. O cloro (…3s² 3p⁵) ganha um elétron e fica como o argônio: Cl⁻. Os íons se atraem eletrostaticamente e formam o composto NaCl.</p>
      <p>As cargas determinam a proporção. O magnésio forma Mg²⁺ e o cloro Cl⁻, então são necessários dois cloretos por magnésio: MgCl₂. No óxido de alumínio, Al³⁺ e O²⁻ se combinam na proporção 2:3, resultando em Al₂O₃.</p>
      <figure class="visual-block"><figcaption>Formação do NaCl</figcaption><p>Na → Na⁺ + 1e⁻</p><p>Cl + 1e⁻ → Cl⁻</p><p>Na⁺ e Cl⁻ se atraem eletrostaticamente</p><p>Fórmula iônica resultante: NaCl</p></figure></section>
      <section id="retículo"><h2>Retículo cristalino</h2>
      <p>Compostos iônicos não formam moléculas isoladas: organizam-se em um retículo cristalino, com cada íon cercado por vários íons de carga oposta. No NaCl, cada Na⁺ tem seis Cl⁻ ao redor, e vice-versa, em arranjo cúbico.</p>
      <p>A fórmula indica apenas a proporção entre os íons, e não o número de átomos em uma molécula. NaCl significa que há um Na⁺ para cada Cl⁻ no cristal.</p>
      <p>A energia liberada na formação do retículo é a energia de rede; quanto maior, mais forte a ligação e mais alto o ponto de fusão. Compostos com íons duplamente carregados, como MgO, têm energia de rede maior que o NaCl.</p>
      <div class="lesson-note"><strong>Por que não conduzem sólidos</strong><p>No cristal, os íons estão fixos e não podem se deslocar. Ao fundir ou dissolver em água, os íons ficam livres e o material passa a conduzir eletricidade — é o caso da água salgada.</p></div></section>
      <section id="propriedades"><h2>Propriedades dos compostos iônicos</h2>
      <p>Compostos iônicos têm pontos de fusão e ebulição altos, porque é preciso vencer a atração entre muitos íons. São sólidos cristalinos, duros e quebradiços: um impacto desloca camadas e coloca íons de mesma carga frente a frente, provocando ruptura.</p>
      <p>São solúveis em água, um solvente polar que estabiliza os íons, e insolúveis em solventes apolares. Em solução aquosa ou fundidos, conduzem eletricidade.</p>
      <p>Muitos são solúveis, mas há exceções importantes: cloretos de prata e de chumbo são pouco solúveis, e o carbonato de cálcio é praticamente insolúvel em água — o que explica a formação de calcário e conchas.</p></section>
      <section id="aplicacao"><h2>Prevendo fórmulas iônicas</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Escreva a fórmula do composto formado por cálcio (Z = 20) e flúor (Z = 9).</h3><ol><li>Cálcio: metal do grupo 2, forma Ca²⁺ ao perder dois elétrons.</li><li>Flúor: halogênio do grupo 17, forma F⁻ ao ganhar um elétron.</li><li>Para neutralizar 2+ e 1−, são necessários dois fluoretos.</li><li>Fórmula: CaF₂, a fluorita.</li></ol><p>O mesmo raciocínio dá Al₂O₃ (Al³⁺ e O²⁻) e K₂S (K⁺ e S²⁻). As cargas se compensam na proporção final, e o composto é eletricamente neutro.</p></div>
      <p>Compostos iônicos estão por toda parte: sal de cozinha, calcário, gesso, fertilizantes e muitos medicamentos. Sua solubilidade e condutividade em solução sustentam funções importantes, como a condução de impulsos nervosos.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ligação iônica: transferência de elétrons entre metal e ametal, formando cátions e ânions em retículo cristalino. Propriedades: altos PF/PE, duros e quebradiços, conduzem quando fundidos ou dissolvidos.</p></section>`,
    review: `<h2>Revisão · ligação iônica</h2><ul><li>Ocorre entre metal e ametal, com grande diferença de eletronegatividade.</li><li>Cátions e ânions se atraem formando retículo cristalino.</li><li>Fórmula indica proporção, não molécula.</li><li>Altos pontos de fusão e ebulição; duros e quebradiços.</li><li>Conduzem eletricidade fundidos ou em solução.</li></ul><p><strong>Teste rápido:</strong> Ca²⁺ com F⁻ forma CaF₂; Al³⁺ com O²⁻ forma Al₂O₃.</p>`,
    questions: [
      {question:'A ligação iônica ocorre tipicamente entre:',options:['dois ametais','dois metais','um metal e um ametal','um gás nobre e um metal','dois gases nobres'],answer:2,explanation:'O metal perde elétrons e o ametal ganha, gerando íons de cargas opostas que se atraem.'},
      {question:'A fórmula do composto formado por Al³⁺ e O²⁻ é:',options:['AlO','Al₂O₃','Al₃O₂','AlO₂','Al₂O'],answer:1,explanation:'Para equilibrar 3+ e 2−, usam-se dois alumínios e três oxigênios: Al₂O₃.'},
      {question:'Sólidos iônicos não conduzem eletricidade porque:',options:['não têm íons','os íons estão fixos no retículo','têm ligações covalentes','são apolares','não têm elétrons'],answer:1,explanation:'No estado sólido, os íons ocupam posições fixas; quando o composto funde ou se dissolve, eles ficam livres para conduzir.'},
      {question:'Compostos iônicos costumam apresentar:',options:['baixos pontos de fusão','altos pontos de fusão e serem quebradiços','condução no estado sólido','solubilidade em solventes apolares','estrutura molecular discreta'],answer:1,explanation:'A forte atração eletrostática no retículo exige muita energia para fundir e torna o material duro e quebradiço.'},
      {question:'No cristal de NaCl, cada íon Na⁺ está rodeado por:',options:['um Cl⁻','dois Cl⁻','quatro Cl⁻','seis Cl⁻','oito Cl⁻'],answer:3,explanation:'A estrutura cúbica de face centrada do NaCl tem coordenação 6: cada íon tem seis vizinhos de carga oposta.'}
    ]
  },
  'quimica::Ligações Químicas, Propriedades dos Compostos e Polaridade::Ligação Covalente': {
    intro: 'Na ligação covalente, átomos compartilham elétrons. Entenda ligações simples, duplas e triplas, a estrutura de Lewis e as propriedades dos compostos moleculares.',
    article: `
      <section id="compartilhamento"><h2>Compartilhar elétrons</h2>
      <p>A ligação covalente ocorre quando dois átomos compartilham um ou mais pares de elétrons. É típica entre ametais, que têm tendência semelhante de atrair elétrons e, por isso, não ganham nem perdem com facilidade.</p>
      <p>Na molécula de H₂, cada hidrogênio contribui com um elétron e ambos passam a compartilhar o par, completando o nível 1s. No Cl₂, cada cloro contribui com um elétron e completa o octeto.</p>
      <p>O número de ligações depende dos elétrons desemparelhados: o oxigênio forma duas ligações (O₂ tem ligação dupla), o nitrogênio forma três (N₂ tem ligação tripla), e o carbono, quatro.</p>
      <figure class="visual-block"><figcaption>Ordens de ligação</figcaption><p>Simples: H–H, H–Cl (1 par)</p><p>Dupla: O=O, CO₂ (2 pares)</p><p>Tripla: N≡N (3 pares)</p><p>Cada traço representa um par compartilhado</p></figure></section>
      <section id="lewis"><h2>Estruturas de Lewis</h2>
      <p>Na notação de Lewis, os elétrons de valência são representados por pontos e as ligações por traços. Para montar a estrutura, conte os elétrons de valência de todos os átomos e distribua-os de modo a completar o octeto (dois para o hidrogênio).</p>
      <p>Na água, o oxigênio tem seis elétrons de valência e o hidrogênio um; o oxigênio compartilha um elétron com cada hidrogênio e fica com dois pares livres. Daí a fórmula H₂O e o ângulo de cerca de 104,5°.</p>
      <p>No CO₂, o carbono compartilha dois pares com cada oxigênio, formando duas ligações duplas: O=C=O. Já o nitrogênio molecular é N≡N, com ligação tripla e grande estabilidade.</p>
      <div class="lesson-note"><strong>Exceções ao octeto</strong><p>Boro e berílio podem ter menos de oito elétrons (BF₃, BeCl₂), e elementos do 3º período em diante podem expandir o octeto (SF₆, PCl₅). O hidrogênio completa apenas dois elétrons.</p></div></section>
      <section id="propriedades"><h2>Propriedades dos compostos moleculares</h2>
      <p>Substâncias covalentes formam moléculas discretas, unidas entre si por forças intermoleculares fracas. Por isso, em geral, têm pontos de fusão e ebulição baixos e são gases, líquidos ou sólidos moles à temperatura ambiente.</p>
      <p>Não conduzem eletricidade no estado puro, pois não há íons nem elétrons livres. Algumas, como o HCl em água, conduzem porque se ionizam em solução — mas isso é consequência da solução, não da molécula.</p>
      <p>Há exceções notáveis: o diamante e o quartzo são redes covalentes contínuas, com pontos de fusão altíssimos. Nesses casos não existem moléculas isoladas, e sim uma rede tridimensional de ligações fortes.</p></section>
      <section id="aplicacao"><h2>Montando estruturas</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Determine a estrutura de Lewis do NH₃ e o número de pares livres no nitrogênio.</h3><ol><li>Elétrons de valência: N = 5 e 3 H = 3, total 8.</li><li>O nitrogênio usa três elétrons para ligações com os hidrogênios.</li><li>Sobram dois elétrons no nitrogênio, formando um par livre.</li><li>O octeto do N fica completo (6 em ligações + 2 no par livre) e cada H tem 2.</li></ol><p>O par livre empurra as ligações, resultando em geometria piramidal e ângulo de cerca de 107°. O mesmo raciocínio explica a forma angular da água.</p></div>
      <p>Para conferir qualquer estrutura, some os elétrons usados: cada átomo deve terminar com o octeto completo (ou dueto, no caso do hidrogênio), salvo as exceções conhecidas.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ligação covalente: compartilhamento de elétrons entre ametais. Simples, dupla ou tripla; Lewis representa pontos e traços. Compostos moleculares têm baixos PF/PE e não conduzem; redes covalentes são exceção.</p></section>`,
    review: `<h2>Revisão · ligação covalente</h2><ul><li>Compartilhamento de pares de elétrons entre ametais.</li><li>Ligações simples, duplas e triplas.</li><li>Lewis: pontos para elétrons e traços para ligações.</li><li>Compostos moleculares: baixos PF/PE, maus condutores.</li><li>Exceções ao octeto: BF₃, BeCl₂, SF₆.</li></ul><p><strong>Teste rápido:</strong> N₂ tem ligação tripla; CO₂ tem duas duplas; NH₃ tem um par livre no N.</p>`,
    questions: [
      {question:'A ligação covalente caracteriza-se por:',options:['transferência de elétrons','compartilhamento de elétrons','atração entre íons','mar de elétrons','forças de London'],answer:1,explanation:'Na covalente, os átomos compartilham pares de elétrons, em vez de transferi-los.'},
      {question:'A molécula de N₂ apresenta ligação:',options:['simples','dupla','tripla','iônica','metálica'],answer:2,explanation:'Cada nitrogênio tem três elétrons desemparelhados, formando ligação tripla N≡N.'},
      {question:'Compostos covalentes moleculares geralmente têm:',options:['altos pontos de fusão','baixos pontos de fusão e ebulição','condução no estado sólido','estrutura iônica','elevada dureza'],answer:1,explanation:'As forças intermoleculares fracas exigem pouca energia para serem vencidas, resultando em baixos PF e PE.'},
      {question:'No NH₃, o nitrogênio possui quantos pares de elétrons livres?',options:['0','1','2','3','4'],answer:1,explanation:'Dos 5 elétrons de valência, 3 são usados nas ligações com H e 2 formam um par livre.'},
      {question:'Qual composto apresenta expansão do octeto?',options:['H₂O','CH₄','SF₆','NH₃','CO₂'],answer:2,explanation:'O enxofre, do 3º período, pode acomodar mais de oito elétrons, como no SF₆, com seis ligações.'}
    ]
  },
  'quimica::Ligações Químicas, Propriedades dos Compostos e Polaridade::Ligação Metálica': {
    intro: 'Nos metais, os cátions ficam fixos em uma rede e os elétrons circulam livremente. Esse “mar de elétrons” explica brilho, condutividade e maleabilidade.',
    article: `
      <section id="modelo"><h2>O mar de elétrons</h2>
      <p>No modelo da ligação metálica, os átomos perdem seus elétrons de valência, que passam a se movimentar livremente por todo o metal. Forma-se uma rede de cátions imersa em um “mar” de elétrons deslocalizados.</p>
      <p>A atração entre os cátions fixos e os elétrons móveis mantém a coesão do material. Não há ligação direcionada entre pares de átomos: cada cátion interage com muitos elétrons ao redor.</p>
      <p>Esse modelo explica por que os metais são bons condutores: os elétrons livres transportam carga elétrica e energia térmica com facilidade. Também explica o brilho, pois os elétrons refletem a luz incidente.</p>
      <figure class="visual-block"><figcaption>Modelo e consequências</figcaption><p>Cátions fixos + elétrons livres</p><p>Condutividade elétrica e térmica</p><p>Maleabilidade e ductilidade</p><p>Brilho metálico</p></figure></section>
      <section id="propriedades"><h2>Maleabilidade, ductilidade e dureza</h2>
      <p>Como a ligação não é direcionada, camadas de cátions podem deslizar umas sobre as outras sem quebrar o material: é a maleabilidade (formar lâminas) e a ductilidade (formar fios).</p>
      <p>Os pontos de fusão variam muito: o mercúrio é líquido à temperatura ambiente (−39 °C), enquanto o tungstênio funde acima de 3 400 °C. A força da ligação metálica depende do número de elétrons e do tamanho dos cátions.</p>
      <p>Os metais também são, em geral, densos e têm altos pontos de fusão quando a ligação é forte. Já o sódio e o potássio, com apenas um elétron de valência e cátions grandes, são moles e fundem a temperaturas baixas.</p>
      <div class="lesson-note"><strong>Por que o vidro não é metal</strong><p>O vidro é quebradiço porque suas ligações são covalentes e direcionadas; ao sofrer tensão, as ligações se rompem em vez de deslizar. Isso contrasta com a mobilidade das camadas metálicas.</p></div></section>
      <section id="ligas"><h2>Ligas metálicas</h2>
      <p>Ligas são misturas de dois ou mais elementos, com predominância de metal, que mantêm a estrutura metálica. O aço é ferro com carbono; o bronze, cobre com estanho; o latão, cobre com zinco.</p>
      <p>Adicionar átomos de tamanhos diferentes distorce a rede e dificulta o deslizamento das camadas: por isso as ligas costumam ser mais duras e menos maleáveis que o metal puro.</p>
      <p>O ouro de 18 quilates tem 75% de ouro e 25% de outros metais; o de 24 quilates é praticamente puro e muito mole para joias. A composição é escolhida conforme a aplicação.</p></section>
      <section id="aplicacao"><h2>Explicando comportamentos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que um fio de cobre conduz eletricidade e um fio de plástico não?</h3><ol><li>O cobre é metálico: tem elétrons deslocalizados e livres para se mover.</li><li>Ao aplicar uma diferença de potencial, esses elétrons migram e formam corrente elétrica.</li><li>O plástico é covalente: seus elétrons estão presos em ligações localizadas.</li><li>Sem portadores livres, a corrente não circula.</li></ol><p>O mesmo raciocínio explica a condução térmica: os elétrons livres transferem energia rapidamente, por isso uma colher de metal esquenta mais rápido que uma de madeira.</p></div>
      <p>Quando um metal é aquecido até fundir, a condutividade cai, porque a agitação atrapalha o movimento ordenado dos elétrons. A estrutura metálica, porém, permanece no estado líquido.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ligação metálica: cátions fixos em rede de elétrons livres. Explica condução, brilho, maleabilidade e ductilidade. Ligas alteram dureza e resistência.</p></section>`,
    review: `<h2>Revisão · ligação metálica</h2><ul><li>Modelo do mar de elétrons: cátions fixos, elétrons livres.</li><li>Condutividade elétrica e térmica.</li><li>Maleabilidade e ductilidade por camadas que deslizam.</li><li>Brilho pela reflexão de luz pelos elétrons.</li><li>Ligas: aço, bronze, latão, ouro 18k.</li></ul><p><strong>Teste rápido:</strong> cobre conduz por elétrons livres; plástico não, pois é covalente.</p>`,
    questions: [
      {question:'O modelo que explica a ligação metálica é o de:',options:['pares compartilhados','transferência de elétrons','mar de elétrons','dipolo induzido','ponte de hidrogênio'],answer:2,explanation:'Os cátions ficam fixos na rede e os elétrons de valência circulam livremente, como um mar de elétrons.'},
      {question:'A maleabilidade dos metais se explica porque:',options:['as camadas de cátions deslizam sem quebrar a ligação','há ligações covalentes fortes','os íons são fixos','as moléculas são discretas','há pontes de hidrogênio'],answer:0,explanation:'Como a ligação metálica não é direcionada, as camadas podem se deslocar mantendo a coesão.'},
      {question:'O aço é uma liga de:',options:['cobre e estanho','cobre e zinco','ferro e carbono','ouro e prata','alumínio e magnésio'],answer:2,explanation:'O aço é ferro com pequena porcentagem de carbono, o que aumenta a dureza.'},
      {question:'Uma característica que NÃO é típica dos metais é:',options:['brilho','condutividade elétrica','ductilidade','fragilidade ao impacto','maleabilidade'],answer:3,explanation:'Metais são maleáveis e dúcteis; a fragilidade é típica de materiais iônicos e de vidros.'},
      {question:'Ao fundir um metal, sua condutividade elétrica:',options:['aumenta','diminui','não se altera','dobra','vira zero instantaneamente'],answer:1,explanation:'A agitação térmica no estado líquido dificulta o movimento ordenado dos elétrons, reduzindo a condutividade.'}
    ]
  },
  'quimica::Ligações Químicas, Propriedades dos Compostos e Polaridade::Geometria Molecular': {
    intro: 'A forma das moléculas depende dos pares de elétrons ao redor do átomo central. Aprenda a prever geometrias lineares, angulares, piramidais e tetraédricas.',
    article: `
      <section id="vsepr"><h2>Repulsão entre pares de elétrons</h2>
      <p>A geometria molecular é prevista pela teoria da repulsão dos pares de elétrons da camada de valência (VSEPR): os pares ao redor do átomo central se afastam o máximo possível, minimizando a repulsão.</p>
      <p>Pares ligantes e pares livres ocupam espaço. Os pares livres são mais “volumosos” e empurram as ligações, reduzindo os ângulos em relação ao valor ideal.</p>
      <p>Para prever, conte os pares ao redor do átomo central: dois pares → linear; três → trigonal plana; quatro → tetraédrica. Depois, desconte os pares livres para obter a forma final.</p>
      <figure class="visual-block"><figcaption>Geometrias principais</figcaption><p>Linear: CO₂, BeCl₂ (180°)</p><p>Angular: H₂O (~104,5°)</p><p>Trigonal plana: BF₃ (120°)</p><p>Piramidal: NH₃ (~107°); tetraédrica: CH₄ (109,5°)</p></figure></section>
      <section id="casos"><h2>Os casos mais cobrados</h2>
      <p>O <strong>CO₂</strong> tem duas ligações duplas e nenhum par livre no carbono: é linear, com ângulo de 180°. Já o <strong>SO₂</strong> tem um par livre no enxofre e é angular.</p>
      <p>O <strong>BF₃</strong> tem três ligações e nenhum par livre: trigonal plana, 120°. O <strong>NH₃</strong> tem três ligações e um par livre: a base é tetraédrica, mas a forma é piramidal, com ângulo de cerca de 107°.</p>
      <p>O <strong>CH₄</strong> tem quatro ligações iguais e nenhum par livre: tetraédrica, 109,5°. A água tem dois pares livres, o que comprime o ângulo para cerca de 104,5° — daí a forma angular.</p>
      <div class="lesson-note"><strong>Geometria não é o desenho de Lewis</strong><p>Na estrutura de Lewis, as ligações aparecem no plano do papel. A geometria real é tridimensional: a molécula de metano é um tetraedro, e não uma cruz plana. Confundir os dois é o erro mais comum.</p></div></section>
      <section id="mais"><h2>Outras geometrias</h2>
      <p>Com cinco pares ao redor do átomo central, a geometria de referência é a bipiramidal trigonal, como no PCl₅. Com seis, é a octaédrica, como no SF₆.</p>
      <p>Quando há pares livres nessas estruturas, a forma observada muda: no SF₄ há um par livre e a forma é “gangorra”; no XeF₄ há dois, resultando em geometria quadrada plana.</p>
      <p>Esses casos aparecem menos em provas, mas o raciocínio é o mesmo: conte pares, distribua no espaço e verifique como os pares livres deformam a estrutura.</p></section>
      <section id="aplicacao"><h2>Prevendo geometrias</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Determine a geometria do H₂S (enxofre com dois hidrogênios).</h3><ol><li>O enxofre tem 6 elétrons de valência; cada hidrogênio contribui com 1.</li><li>São duas ligações S–H, usando 2 elétrons do enxofre.</li><li>Restam 4 elétrons no enxofre: dois pares livres.</li><li>A base é tetraédrica (4 pares), mas com 2 ligações e 2 pares livres a forma é angular.</li></ol><p>O ângulo é próximo de 92°, menor que o da água, porque o enxofre é maior e os pares livres se distribuem de modo diferente. A forma angular, porém, é a mesma.</p></div>
      <p>A geometria determina propriedades: moléculas angulares como a água são polares, enquanto lineares e simétricas como o CO₂ são apolares, mesmo tendo ligações polares.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Pares de elétrons se repelem e se afastam ao máximo. 2 pares: linear; 3: trigonal plana; 4: tetraédrica. Pares livres deformam e mudam a forma (angular, piramidal).</p></section>`,
    review: `<h2>Revisão · geometria molecular</h2><ul><li>VSEPR: pares de elétrons se afastam ao máximo.</li><li>CO₂: linear; BF₃: trigonal plana.</li><li>CH₄: tetraédrica (109,5°).</li><li>NH₃: piramidal (~107°); H₂O: angular (~104,5°).</li><li>Pares livres reduzem ângulos.</li></ul><p><strong>Teste rápido:</strong> H₂O é angular; CO₂ é linear; CH₄ é tetraédrica.</p>`,
    questions: [
      {question:'A geometria da molécula de CH₄ é:',options:['linear','angular','trigonal plana','piramidal','tetraédrica'],answer:4,explanation:'Quatro ligações iguais e nenhum par livre no carbono resultam em tetraedro, com ângulos de 109,5°.'},
      {question:'A molécula de CO₂ é linear porque:',options:['o carbono não tem pares livres e há duas ligações','há dois pares livres','é uma molécula iônica','o oxigênio é pequeno','tem ligações simples'],answer:0,explanation:'Dois pares ligantes e nenhum par livre no carbono levam à disposição linear, com 180°.'},
      {question:'A forma da molécula de NH₃ é piramidal devido à presença de:',options:['três pares livres','um par livre no nitrogênio','ligações iônicas','duas ligações duplas','geometria tetraédrica completa'],answer:1,explanation:'Com três ligações e um par livre, a base tetraédrica se deforma em piramidal, com ângulo de cerca de 107°.'},
      {question:'O ângulo da água (≈104,5°) é menor que o do metano porque:',options:['a água tem ligações duplas','os pares livres do oxigênio comprimem as ligações','o oxigênio é maior','a água é linear','o metano tem pares livres'],answer:1,explanation:'Dois pares livres no oxigênio ocupam mais espaço e empurram as ligações, reduzindo o ângulo.'},
      {question:'Uma molécula com cinco pares de elétrons ao redor do átomo central tem geometria de referência:',options:['linear','tetraédrica','bipiramidal trigonal','octaédrica','angular'],answer:2,explanation:'Cinco pares se organizam em bipirâmide trigonal, como no PCl₅.'}
    ]
  },
  'quimica::Ligações Químicas, Propriedades dos Compostos e Polaridade::Polaridade de Ligações e Moléculas': {
    intro: 'Ligações podem ser polares e moléculas podem ser apolares. A diferença está na geometria: os dipolos podem se cancelar. Aprenda a prever solubilidade e interações.',
    article: `
      <section id="ligacao"><h2>Polaridade da ligação</h2>
      <p>Uma ligação é polar quando os átomos têm eletronegatividades diferentes, gerando polos parciais: um lado fica com carga parcial negativa (δ−) e o outro, positiva (δ+). Quanto maior a diferença, mais polar.</p>
      <p>Ligações entre átomos iguais, como H–H ou Cl–Cl, são apolares. Ligações como H–Cl, O–H e C–F são polares, com o elétron mais atraído pelo átomo mais eletronegativo.</p>
      <p>Em uma escala prática, diferenças acima de cerca de 1,7 indicam caráter iônico predominante; abaixo disso, a ligação é covalente polar ou apolar. A fronteira não é rígida, mas ajuda a classificar.</p>
      <figure class="visual-block"><figcaption>Molécula polar ou apolar?</figcaption><p>Ligações polares + geometria assimétrica → polar</p><p>Ligações polares + geometria simétrica → apolar</p><p>H₂O: polar; CO₂: apolar</p><p>NH₃: polar; CCl₄: apolar</p></figure></section>
      <section id="molecula"><h2>Polaridade da molécula</h2>
      <p>A polaridade da molécula é a soma vetorial dos dipolos das ligações. Se os vetores se cancelam, a molécula é apolar, mesmo tendo ligações polares.</p>
      <p>O CO₂ é linear e tem duas ligações C=O iguais e opostas: os dipolos se cancelam e a molécula é apolar. Já a água é angular, os dipolos não se cancelam e a molécula é polar.</p>
      <p>O CCl₄ é tetraédrico e simétrico: apolar. O NH₃ é piramidal: polar. O SO₂ é angular: polar. A geometria é, portanto, tão importante quanto a diferença de eletronegatividade.</p>
      <div class="lesson-note"><strong>Ligação polar, molécula apolar</strong><p>O CO₂ e o CCl₄ têm ligações polares, mas moléculas apolares. Já o O₂ tem ligação apolar e molécula apolar. Nunca conclua a polaridade da molécula apenas olhando uma ligação.</p></div></section>
      <section id="solubilidade"><h2>Solubilidade e interações</h2>
      <p>A regra “semelhante dissolve semelhante” resume a solubilidade: solventes polares dissolvem solutos polares ou iônicos; solventes apolares dissolvem solutos apolares.</p>
      <p>A água, polar, dissolve sais e açúcares, mas não dissolve óleo, gasolina ou gordura. Por isso o óleo forma gotas na água em vez de se misturar.</p>
      <p>Substâncias anfifílicas, como sabões e detergentes, têm uma parte polar e uma apolar: a parte apolar se liga à gordura e a polar à água, permitindo remover sujeira oleosa.</p></section>
      <section id="aplicacao"><h2>Prevendo polaridade</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Classifique como polar ou apolar: H₂O, CO₂, NH₃, CCl₄ e CHCl₃.</h3><ol><li>H₂O: angular, dipolos não se cancelam → polar.</li><li>CO₂: linear e simétrica → apolar.</li><li>NH₃: piramidal → polar.</li><li>CCl₄: tetraédrica e simétrica → apolar.</li><li>CHCl₃: tetraédrica, mas com átomos diferentes → polar.</li></ol><p>O CHCl₃ mostra que a simetria é decisiva: substituir um cloro por hidrogênio quebra a simetria e torna a molécula polar.</p></div>
      <p>Essa análise explica pontos de ebulição, solubilidade e até a ação de detergentes e de membranas celulares, que são organizadas por interações hidrofílicas e hidrofóbicas.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ligação polar: diferença de eletronegatividade. Molécula polar: dipolos não se cancelam. Geometria simétrica → apolar. Semelhante dissolve semelhante.</p></section>`,
    review: `<h2>Revisão · polaridade</h2><ul><li>Ligação polar: átomos com eletronegatividades diferentes.</li><li>Molécula polar: soma dos dipolos não nula.</li><li>CO₂ e CCl₄: ligações polares, moléculas apolares.</li><li>H₂O, NH₃, SO₂: polares.</li><li>Semelhante dissolve semelhante.</li></ul><p><strong>Teste rápido:</strong> H₂O polar, CO₂ apolar, CCl₄ apolar, NH₃ polar.</p>`,
    questions: [
      {question:'Uma ligação covalente é polar quando:',options:['os átomos são iguais','há diferença de eletronegatividade entre os átomos','há transferência total de elétrons','é uma ligação metálica','os átomos têm o mesmo raio'],answer:1,explanation:'A diferença de eletronegatividade cria polos parciais δ+ e δ−, caracterizando a ligação polar.'},
      {question:'O CO₂ é apolar porque:',options:['suas ligações são apolares','é linear e os dipolos se cancelam','é angular','tem pares livres','é uma molécula iônica'],answer:1,explanation:'As duas ligações C=O são polares, mas, por estarem em lados opostos em uma molécula linear, os dipolos se anulam.'},
      {question:'A molécula de CCl₄ é apolar, apesar das ligações polares, porque:',options:['o carbono é pouco eletronegativo','a geometria tetraédrica é simétrica','tem dois pares livres','é linear','as ligações são iônicas'],answer:1,explanation:'Na geometria tetraédrica simétrica, os dipolos se cancelam e a molécula resulta apolar.'},
      {question:'O óleo não se mistura com água porque:',options:['é iônico','é apolar e a água é polar','é mais denso','reage com a água','tem pontes de hidrogênio'],answer:1,explanation:'A regra “semelhante dissolve semelhante” explica a imiscibilidade entre substâncias apolares e o solvente polar.'},
      {question:'Qual molécula é polar?',options:['CO₂','CCl₄','BF₃','NH₃','CH₄'],answer:3,explanation:'O NH₃ é piramidal e assimétrico, com dipolos que não se cancelam; as demais são simétricas e apolares.'}
    ]
  },
  'quimica::Ligações Químicas, Propriedades dos Compostos e Polaridade::Forças Intermoleculares': {
    intro: 'Entre moléculas atuam forças mais fracas que as ligações, mas decisivas para pontos de ebulição e solubilidade. Conheça dipolo-dipolo, ligações de hidrogênio e dispersão de London.',
    article: `
      <section id="tipos"><h2>Três tipos de força</h2>
      <p>As <strong>ligações de hidrogênio</strong> ocorrem quando o hidrogênio está ligado a um átomo muito eletronegativo (F, O, N) e interage com outro átomo desses. São as forças intermoleculares mais intensas.</p>
      <p>As forças <strong>dipolo-dipolo</strong> atuam entre moléculas polares: o polo positivo de uma atrai o negativo de outra. São de intensidade intermediária.</p>
      <p>As forças de <strong>dispersão de London</strong> (dipolo instantâneo induzido) existem entre todas as moléculas, inclusive apolares, geradas por flutuações momentâneas na distribuição eletrônica. São as mais fracas, mas crescem com o tamanho da molécula.</p>
      <figure class="visual-block"><figcaption>Intensidade relativa</figcaption><p>Ligação de hidrogênio &gt; dipolo-dipolo &gt; London</p><p>H₂O, NH₃, HF: ligações de hidrogênio</p><p>HCl, SO₂: dipolo-dipolo</p><p>CH₄, CO₂, O₂: London</p></figure></section>
      <section id="propriedades"><h2>Efeito nos pontos de ebulição</h2>
      <p>Quanto mais intensas as forças intermoleculares, mais energia é necessária para separar as moléculas — e maior o ponto de ebulição. A água ferve a 100 °C, enquanto o H₂S, com forças mais fracas, ferve a −60 °C.</p>
      <p>O metano (CH₄) é apolar e ferve a −161 °C. Já o decano (C₁₀H₂₂), também apolar, ferve a 174 °C: com mais elétrons e maior superfície de contato, as forças de London crescem.</p>
      <p>O etanol (78 °C) tem ponto de ebulição menor que o da água, porque faz menos ligações de hidrogênio por molécula; o glicerol, com três grupos OH, ferve a 290 °C.</p>
      <div class="lesson-note"><strong>Não confunda com ligação covalente</strong><p>Ligação de hidrogênio é uma interação entre moléculas, cerca de vinte vezes mais fraca que uma ligação covalente. Rompê-la é fácil; romper a ligação O–H da água exigiria muito mais energia.</p></div></section>
      <section id="agua"><h2>O caso da água</h2>
      <p>Cada molécula de água pode fazer até quatro ligações de hidrogênio, o que explica seu ponto de ebulição elevado, seu calor específico alto e sua tensão superficial.</p>
      <p>Essas mesmas forças estabilizam a estrutura do gelo, que é menos denso que a água líquida: as moléculas se organizam em uma rede aberta, com espaços vazios.</p>
      <p>Em proteínas e no DNA, ligações de hidrogênio mantêm a estrutura de hélices e as fitas pareadas. Elas também são responsáveis pela solubilidade de açúcares e álcoois em água.</p></section>
      <section id="aplicacao"><h2>Comparando substâncias</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Ordene em ordem crescente de ponto de ebulição: CH₄, H₂O, H₂S e HCl.</h3><ol><li>CH₄ é apolar e só tem forças de London: menor ponto de ebulição.</li><li>H₂S e HCl são polares, com dipolo-dipolo: valores intermediários.</li><li>Entre eles, o H₂S tem massa próxima e interações um pouco mais fracas que o HCl.</li><li>H₂O faz ligações de hidrogênio: maior ponto de ebulição.</li></ol><p>Ordem: CH₄ &lt; H₂S &lt; HCl &lt; H₂O. O ponto de ebulição cresce conforme a intensidade das forças intermoleculares, e não apenas com a massa molar.</p></div>
      <p>Em misturas, as forças intermoleculares explicam a solubilidade, a formação de azeótropos e a separação por destilação: componentes com interações muito diferentes tendem a se separar mais facilmente.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ligações de hidrogênio: H ligado a F, O ou N. Dipolo-dipolo: moléculas polares. London: todas as moléculas, mais fracas. Forças mais intensas → maiores pontos de ebulição.</p></section>`,
    review: `<h2>Revisão · forças intermoleculares</h2><ul><li>Hidrogênio: H–F, H–O, H–N; as mais fortes.</li><li>Dipolo-dipolo: entre moléculas polares.</li><li>London: dipolos instantâneos; todas as moléculas.</li><li>Forças mais fortes → maior ponto de ebulição.</li><li>Água: até 4 ligações de hidrogênio por molécula.</li></ul><p><strong>Teste rápido:</strong> ordem de ebulição CH₄ &lt; H₂S &lt; HCl &lt; H₂O.</p>`,
    questions: [
      {question:'As ligações de hidrogênio ocorrem quando o hidrogênio está ligado a:',options:['carbono, nitrogênio ou oxigênio','flúor, oxigênio ou nitrogênio','cloro, bromo ou iodo','metais','enxofre e fósforo'],answer:1,explanation:'São os três átomos mais eletronegativos (F, O, N) que geram interações fortes com o hidrogênio.'},
      {question:'As forças de dispersão de London estão presentes:',options:['apenas em moléculas polares','apenas em moléculas apolares','em todas as moléculas','apenas em íons','apenas na água'],answer:2,explanation:'Dipolos instantâneos surgem em qualquer molécula, ainda que sua intensidade seja maior nas maiores.'},
      {question:'A água tem ponto de ebulição elevado principalmente por causa das:',options:['ligações covalentes fortes','ligações de hidrogênio','forças de London','ligações iônicas','interações metálicas'],answer:1,explanation:'Cada molécula de água pode fazer até quatro ligações de hidrogênio, o que exige muita energia para separá-las.'},
      {question:'Qual par está corretamente associado?',options:['CH₄ — ligações de hidrogênio','HCl — dispersão de London apenas','H₂O — ligações de hidrogênio','CO₂ — dipolo-dipolo','O₂ — ligações de hidrogênio'],answer:2,explanation:'A água forma ligações de hidrogênio; o CH₄, CO₂ e O₂ são apolares (London) e o HCl é polar (dipolo-dipolo).'},
      {question:'Comparando metano e decano, ambos apolares, o decano tem ponto de ebulição maior porque:',options:['faz ligações de hidrogênio','é polar','tem mais elétrons e maior superfície, aumentando as forças de London','é iônico','tem menor massa molar'],answer:2,explanation:'Com mais elétrons e maior área de contato, as forças de dispersão se intensificam e o ponto de ebulição sobe.'}
    ]
  },
  'quimica::Ligações Químicas, Propriedades dos Compostos e Polaridade::Propriedades dos Compostos': {
    intro: 'A forma de ligação determina ponto de fusão, condutividade, dureza e solubilidade. Compare compostos iônicos, moleculares, metálicos e redes covalentes.',
    article: `
      <section id="panorama"><h2>Quatro famílias de materiais</h2>
      <p>Compostos <strong>iônicos</strong> (NaCl, MgO) formam retículos de íons, com altos pontos de fusão, dureza e condutividade quando fundidos ou dissolvidos. Compostos <strong>moleculares</strong> (H₂O, CO₂, açúcar) têm moléculas discretas e baixos pontos de fusão.</p>
      <p>Materiais <strong>metálicos</strong> (Fe, Cu, Al) têm elétrons livres: conduzem bem, são maleáveis e dúcteis. <strong>Redes covalentes</strong> (diamante, quartzo, carbeto de silício) formam estruturas contínuas de ligações fortes e são extremamente duros e refratários.</p>
      <p>Essas quatro categorias explicam a maior parte das questões de propriedades comparadas: identificar o tipo de ligação é o primeiro passo para prever o comportamento.</p>
      <figure class="visual-block"><figcaption>Comparando propriedades</figcaption><p>Iônicos: alto PF, conduzem em solução, solúveis em água</p><p>Moleculares: baixo PF, não conduzem, variam em solubilidade</p><p>Metálicos: conduzem, maleáveis, brilho</p><p>Redes covalentes: dureza e PF altíssimos, isolantes</p></figure></section>
      <section id="condutividade"><h2>Condutividade elétrica</h2>
      <p>Para conduzir eletricidade, o material precisa de portadores de carga livres: elétrons ou íons. Metais conduzem por elétrons livres; soluções iônicas, por íons em movimento.</p>
      <p>Sólidos iônicos não conduzem porque os íons estão presos no retículo; fundidos ou dissolvidos, conduzem. Compostos moleculares não conduzem, exceto quando se ionizam em água, como o HCl.</p>
      <p>A grafita é um caso especial: é covalente, mas conduz devido aos elétrons deslocalizados entre as camadas. Já o diamante, com a mesma composição, é isolante.</p>
      <div class="lesson-note"><strong>Dureza não é o mesmo que resistência</strong><p>Dureza é a resistência ao risco; tenacidade é a resistência ao impacto. O diamante é duríssimo, mas pode se clivar com um golpe bem dado. Já o aço é tenaz e resiste a impactos, embora seja menos duro que o diamante.</p></div></section>
      <section id="solubilidade"><h2>Solubilidade e pontos de fusão</h2>
      <p>Compostos iônicos dissolvem-se bem em água, que estabiliza os íons, e mal em solventes apolares. Compostos moleculares polares dissolvem-se em água; os apolares, em solventes apolares.</p>
      <p>Os pontos de fusão seguem a mesma lógica: quanto mais forte a interação entre as unidades, mais calor é necessário. Redes covalentes e iônicos têm os maiores valores; moleculares, os menores.</p>
      <p>O açúcar (sacarose) é molecular e funde a 186 °C, formando caramelo; o sal de cozinha funde a 801 °C. Ambos são solúveis em água, mas por mecanismos diferentes: um por interações com grupos polares, outro por atração iônica.</p></section>
      <section id="aplicacao"><h2>Comparando materiais</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Compare NaCl, açúcar, cobre e diamante quanto a condutividade, ponto de fusão e solubilidade em água.</h3><ol><li>NaCl: conduz em solução, PF 801 °C, solúvel em água.</li><li>Açúcar: não conduz, funde a 186 °C, muito solúvel em água.</li><li>Cobre: conduz no estado sólido, PF 1 085 °C, insolúvel em água.</li><li>Diamante: não conduz, dureza máxima, insolúvel, sublima em alta temperatura.</li></ol><p>Cada comportamento decorre do tipo de ligação: iônica, molecular, metálica e covalente em rede. Comparar os quatro evidencia que composição e estrutura atuam juntas.</p></div>
      <p>Em aplicações, essa leitura orienta escolhas: condutores elétricos são metais; isolantes, polímeros e cerâmicas; materiais refratários, redes covalentes ou óxidos metálicos.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Iônicos: alto PF, conduzem em solução. Moleculares: baixo PF, não conduzem. Metálicos: conduzem e são maleáveis. Redes covalentes: dureza e refratariedade máximas.</p></section>`,
    review: `<h2>Revisão · propriedades dos compostos</h2><ul><li>Iônicos: retículo, alto PF, conduzem fundidos/dissolvidos.</li><li>Moleculares: moléculas discretas, baixo PF, não conduzem.</li><li>Metálicos: elétrons livres, condução, maleabilidade.</li><li>Redes covalentes: duras e refratárias, isolantes.</li><li>Solubilidade segue “semelhante dissolve semelhante”.</li></ul><p><strong>Teste rápido:</strong> NaCl conduz em solução e funde a 801 °C; açúcar não conduz e funde a 186 °C.</p>`,
    questions: [
      {question:'Um sólido iônico conduz eletricidade quando:',options:['está seco','é fundido ou dissolvido','é resfriado','é triturado','é aquecido a 100 °C apenas'],answer:1,explanation:'Fundido ou em solução, os íons ficam livres para se deslocar e transportar carga.'},
      {question:'Diamante e quartzo são exemplos de:',options:['compostos iônicos','redes covalentes','metais','compostos moleculares','ligas'],answer:1,explanation:'Formam redes tridimensionais contínuas de ligações covalentes, o que lhes confere altíssima dureza e refratariedade.'},
      {question:'A condutividade elétrica do cobre se deve a:',options:['íons livres','elétrons deslocalizados','ligações de hidrogênio','dipolos','prótons móveis'],answer:1,explanation:'Na ligação metálica, os elétrons de valência circulam livremente pela rede de cátions.'},
      {question:'Qual composto apresenta maior ponto de fusão?',options:['açúcar (186 °C)','água (0 °C)','cloreto de sódio (801 °C)','metano (−182 °C)','etanol (−114 °C)'],answer:2,explanation:'Entre os exemplos, o NaCl é iônico e exige muito mais energia para fundir que compostos moleculares.'},
      {question:'A grafita conduz eletricidade enquanto o diamante não conduz porque:',options:['têm composições diferentes','na grafita há elétrons deslocalizados entre as camadas','o diamante é iônico','a grafita é metálica','o diamante tem íons livres'],answer:1,explanation:'Ambos são carbono, mas a estrutura em camadas da grafita deixa elétrons livres; no diamante, todos participam das ligações.'}
    ]
  }
};
