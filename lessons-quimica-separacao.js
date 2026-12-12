// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaSeparacao = {
  'quimica::Processos de Separação de Misturas::Separação de Misturas Heterogêneas': {
    intro: 'Em misturas heterogêneas, as fases podem ser vistas ou detectadas — e é por isso que os métodos de separação são mecânicos. Conheça os processos e saiba escolher o mais adequado.',
    article: `
      <section id="solido-solido"><h2>Sólido + sólido</h2>
      <p>A <strong>catação</strong> é a separação manual, usada na coleta seletiva e na escolha de grãos. A <strong>peneiração</strong> (ou tamisação) usa malhas de aberturas diferentes para separar sólidos de granulometrias distintas, como areia fina e pedrisco.</p>
      <p>A <strong>separação magnética</strong> retira materiais ferromagnéticos com um ímã: limalha de ferro misturada à areia, ou sucata ferrosa em uma recicladora. A <strong>ventilação</strong> usa corrente de ar para separar componentes de densidades diferentes, como grãos e cascas.</p>
      <p>A <strong>levigação</strong> usa água corrente: a corrente arrasta o componente menos denso e deixa o mais denso, técnica histórica do garimpo. A <strong>flotação</strong> adiciona bolhas de ar (ou óleo) para que partículas específicas sejam arrastadas à superfície — base da separação de minérios.</p>
      <figure class="visual-block"><figcaption>Métodos por tipo de mistura</figcaption><p>Sólido + sólido: catação, peneiração, ímã, ventilação, levigação</p><p>Sólido + líquido: filtração, decantação, centrifugação</p><p>Líquidos imiscíveis: funil de separação</p><p>Sólido dissolvido: evaporação, destilação, cristalização</p></figure></section>
      <section id="solido-liquido"><h2>Sólido + líquido</h2>
      <p>A <strong>filtração</strong> retém o sólido em um meio poroso (papel de filtro, areia, membrana) e deixa passar o líquido. É o que acontece no coador de café e no filtro de água. A filtração a vácuo acelera o processo em laboratório.</p>
      <p>A <strong>decantação</strong> deixa a mistura em repouso para que o sólido se deposite no fundo; depois, o líquido é transferido com cuidado. A <strong>centrifugação</strong> acelera essa deposição girando a amostra em alta velocidade.</p>
      <p>A <strong>sifonação</strong> transfere o líquido sobrenadante por um tubo, usando a diferença de pressão. É útil quando o sólido é fino e demoraria muito para decantar sozinho.</p>
      <div class="lesson-note"><strong>Filtração não separa soluto</strong><p>Se o sal está dissolvido, ele passa pelo filtro junto com a água: a mistura é homogênea. Filtração separa fases, não componentes de uma solução. Para recuperar o sal, é preciso evaporação ou destilação.</p></div></section>
      <section id="liquidos"><h2>Líquidos imiscíveis</h2>
      <p>Água e óleo formam duas fases líquidas que não se misturam. A separação é feita por <strong>decantação em funil de separação</strong> (funil de bromo): abre-se a torneira e o líquido mais denso escoa primeiro.</p>
      <p>O mesmo princípio aparece na separação de água e gasolina em laboratório e na recuperação de solventes em indústrias. Antes de escolher o método, é essencial saber qual fase é mais densa.</p>
      <p>Quando uma das fases é uma emulsão estável, como leite e gordura, a simples decantação não funciona bem: é necessário centrifugação ou quebra da emulsão por aquecimento ou aditivos.</p></section>
      <section id="aplicacao"><h2>Escolhendo o método</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Como separar: (a) areia e limalha de ferro; (b) areia e água; (c) água e óleo; (d) sal e areia?</h3><ol><li>(a) Separação magnética: o ímã atrai a limalha.</li><li>(b) Decantação seguida de filtração, ou filtração direta.</li><li>(c) Decantação em funil de separação.</li><li>(d) Dissolução fracionada: dissolve-se o sal em água, filtra-se a areia e depois se evapora a água.</li></ol><p>O caso (d) mostra que muitas separações reais combinam métodos. A escolha depende das propriedades específicas: densidade, solubilidade, magnetismo e tamanho de partícula.</p></div>
      <p>Em uma estação de tratamento, esses mesmos princípios aparecem em escala industrial: grades retêm sólidos grandes, a decantação remove partículas suspensas e a filtração final poliu a água.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Misturas heterogêneas se separam por métodos mecânicos: catação, peneiração, ímã, ventilação, levigação, flotação, filtração, decantação, centrifugação e funil de separação. Escolha o método pela propriedade que diferencia as fases.</p></section>`,
    review: `<h2>Revisão · misturas heterogêneas</h2><ul><li>Sólido + sólido: catação, peneiração, ímã, ventilação, levigação.</li><li>Sólido + líquido: filtração, decantação, centrifugação.</li><li>Líquidos imiscíveis: funil de separação.</li><li>Sal + areia: dissolução fracionada.</li><li>Filtração não retém soluto dissolvido.</li></ul><p><strong>Teste rápido:</strong> limalha + areia → ímã; água + óleo → funil de separação.</p>`,
    questions: [
      {question:'Para separar limalha de ferro de areia, o método mais adequado é:',options:['filtração','separação magnética','destilação','decantação','cromatografia'],answer:1,explanation:'O ferro é ferromagnético; um ímã atrai a limalha e deixa a areia.'},
      {question:'A separação de água e óleo é feita por:',options:['filtração simples','destilação fracionada','decantação em funil de separação','evaporação','sublimação'],answer:2,explanation:'São líquidos imiscíveis, que formam duas fases; no funil de separação, o mais denso escoa primeiro.'},
      {question:'Para separar sal e areia, o procedimento correto é:',options:['catação','dissolução fracionada seguida de filtração e evaporação','destilação simples','centrifugação','peneiração'],answer:1,explanation:'Dissolve-se o sal (que passa pelo filtro com a água), retém-se a areia e recupera-se o sal por evaporação.'},
      {question:'Um coador de café realiza, principalmente, uma:',options:['destilação','decantação','filtração','levigação','flotação'],answer:2,explanation:'O papel retém o pó (fase sólida) e deixa passar o líquido: filtração simples.'},
      {question:'A levigação, usada no garimpo, baseia-se na diferença de:',options:['solubilidade','densidade','temperatura de ebulição','magnetismo','cor'],answer:1,explanation:'A corrente de água arrasta o material menos denso e deixa o mais denso (ouro, por exemplo) no fundo da bateia.'}
    ]
  },
  'quimica::Processos de Separação de Misturas::Separação de Misturas Homogêneas': {
    intro: 'Em misturas homogêneas não há fases para separar mecanicamente: é preciso usar diferenças de ponto de ebulição, solubilidade ou volatilidade.',
    article: `
      <section id="destilacao"><h2>Destilação simples</h2>
      <p>A destilação simples separa um soluto não volátil de um solvente volátil. A mistura é aquecida, o componente mais volátil vaporiza, o vapor é condensado em um condensador e recolhido em outro recipiente.</p>
      <p>Água com sal: a água ferve a 100 °C, vaporiza, condensa e é recolhida como água destilada; o sal permanece no balão de destilação. É o processo usado para obter água destilada em laboratório.</p>
      <p>O termômetro deve ficar na altura do ramo lateral do balão, medindo a temperatura do vapor que está sendo destilado. Se ficar imerso no líquido, lê a temperatura da mistura, e não a do vapor.</p>
      <figure class="visual-block"><figcaption>Destilações</figcaption><p>Simples: solvente volátil + soluto fixo</p><p>Fracionada: dois ou mais líquidos miscíveis</p><p>Exemplos: água destilada, álcool, petróleo</p><p>Coluna de fracionamento separa por faixas de ebulição</p></figure></section>
      <section id="fracionada"><h2>Destilação fracionada</h2>
      <p>Quando dois ou mais líquidos são miscíveis e têm pontos de ebulição diferentes, usa-se a destilação fracionada. A coluna de fracionamento promove repetidas vaporizações e condensações, e cada fração é recolhida na sua faixa de temperatura.</p>
      <p>Álcool (78 °C) e água (100 °C) podem ser parcialmente separados assim. No petróleo, a destilação fracionada separa gases, gasolina, querosene, diesel, lubrificantes e resíduos, conforme a faixa de ebulição.</p>
      <p>A eficiência depende do número de pratos da coluna: quanto mais etapas, melhor a separação. Em escala industrial, refinarias usam colunas com dezenas de pratos.</p>
      <div class="lesson-note"><strong>Mistura azeotrópica</strong><p>Etanol e água formam um azeótropo com cerca de 96% de etanol que ferve a temperatura constante, como se fosse substância pura. Por isso a destilação simples não produz etanol anidro: é preciso desidratação com agentes químicos ou peneiras moleculares.</p></div></section>
      <section id="evaporacao"><h2>Evaporação e cristalização</h2>
      <p>A evaporação remove o solvente por aquecimento ao ar livre ou em estufa, recuperando o soluto sólido. É o princípio das salinas, onde a água do mar evapora ao sol e o sal é obtido.</p>
      <p>A cristalização é semelhante, mas controlada: evapora-se parte do solvente ou resfria-se a solução para que o soluto cristalize de forma purificada. É usada na purificação de açúcar, sal e muitos fármacos.</p>
      <p>A diferença prática é que a evaporação simplesmente seca a solução, carregando impurezas solúveis; a cristalização busca obter cristais puros, separando-os da água-mãe.</p></section>
      <section id="extracao"><h2>Extração com solvente</h2>
      <p>A extração por solvente usa a diferença de solubilidade: um soluto dissolve-se melhor em um segundo solvente imiscível com o primeiro. O iodo, pouco solúvel em água, passa facilmente para o éter ou o hexano.</p>
      <p>Depois da extração, as duas fases são separadas em funil de separação e o solvente é removido por evaporação ou destilação. É o método usado para extrair óleos essenciais, cafeína e princípios ativos de plantas.</p>
      <p>Uma variante é a extração por arraste de vapor, em que o vapor de água carrega substâncias voláteis — usada na obtenção de essências como a de eucalipto e a de lavanda.</p></section>
      <section id="aplicacao"><h2>Escolhendo o processo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Como obter água potável a partir de água do mar e como recuperar álcool de uma solução alcoólica?</h3><ol><li>Água do mar: destilação (ou osmose reversa, na prática industrial).</li><li>Na destilação, a água vaporiza, condensa e é recolhida; os sais ficam no resíduo.</li><li>Solução alcoólica: destilação fracionada, recolhendo o álcool na faixa próxima de 78 °C.</li><li>Se a concentração for alta, o azeótropo limita a pureza obtida.</li></ol><p>O critério de escolha é a diferença de volatilidade: quanto maior, mais eficiente a destilação. Quando não há diferença significativa, usam-se métodos como extração ou troca iônica.</p></div>
      <p>Em laboratório, a destilação simples é suficiente para separar água de sais; na indústria, a destilação fracionada é a base do refino de petróleo e da produção de bebidas destiladas.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Destilação simples: solvente volátil + soluto fixo. Fracionada: líquidos miscíveis com pontos de ebulição diferentes. Evaporação e cristalização recuperam sólidos. Extração usa solubilidade em outro solvente.</p></section>`,
    review: `<h2>Revisão · misturas homogêneas</h2><ul><li>Destilação simples: água + sal.</li><li>Fracionada: álcool + água, petróleo.</li><li>Evaporação: salinas; cristalização: purificação.</li><li>Extração: diferença de solubilidade entre solventes.</li><li>Azeótropo limita a separação por destilação.</li></ul><p><strong>Teste rápido:</strong> água do mar → destilação ou osmose reversa; álcool + água → destilação fracionada.</p>`,
    questions: [
      {question:'Para obter água destilada a partir de água com sal, usa-se:',options:['filtração','destilação simples','decantação','peneiração','flotação'],answer:1,explanation:'A água vaporiza, é condensada e recolhida; o sal, não volátil, permanece no balão.'},
      {question:'A destilação fracionada é indicada para separar:',options:['sólido e líquido','líquidos miscíveis com pontos de ebulição diferentes','líquidos imiscíveis','sólidos de tamanhos diferentes','gás de sólido'],answer:1,explanation:'A coluna de fracionamento separa líquidos miscíveis por faixas de ebulição, como no refino do petróleo.'},
      {question:'Nas salinas, o sal é obtido por:',options:['destilação fracionada','evaporação da água','filtração a vácuo','centrifugação','sublimação'],answer:1,explanation:'O sol e o vento evaporam a água do mar, e o sal cristaliza e é recolhido.'},
      {question:'Na destilação simples, o termômetro deve medir a temperatura:',options:['do líquido no balão','do vapor que está sendo destilado','da água do condensador','do ambiente','do resíduo'],answer:1,explanation:'O que importa é a temperatura do vapor que passa pelo ramo lateral, pois é ela que indica o componente destilado.'},
      {question:'A extração por solvente se baseia na diferença de:',options:['densidade','ponto de fusão','solubilidade','condutividade','dureza'],answer:2,explanation:'O soluto migra para o solvente em que é mais solúvel, desde que os dois solventes sejam imiscíveis.'}
    ]
  },
  'quimica::Processos de Separação de Misturas::Métodos Especiais': {
    intro: 'Alguns métodos separam misturas muito finas ou de composição complexa: cromatografia, destilação do petróleo, liquefação do ar, osmose reversa e troca iônica.',
    article: `
      <section id="cromatografia"><h2>Cromatografia</h2>
      <p>A cromatografia separa componentes por diferenças de afinidade entre uma <strong>fase estacionária</strong> (papel, sílica, gel) e uma <strong>fase móvel</strong> (líquido ou gás que percorre o sistema). Quem interage mais com a fase móvel avança mais rápido.</p>
      <p>Na cromatografia em papel, uma gota da amostra é aplicada e o solvente sobe por capilaridade: os pigmentos de uma tinta ou de uma folha se separam em manchas distintas, cada uma com seu fator de retenção (Rf).</p>
      <p>Na cromatografia gasosa, a amostra é vaporizada e arrastada por um gás inerte por uma coluna. É usada para detectar drogas, analisar aromas, identificar poluentes e no controle antidoping.</p>
      <figure class="visual-block"><figcaption>Métodos especiais</figcaption><p>Cromatografia: afinidade pelas fases</p><p>Destilação fracionada: refino do petróleo</p><p>Liquefação fracionada: separação dos gases do ar</p><p>Osmose reversa e troca iônica: água purificada</p></figure></section>
      <section id="petroleo"><h2>Petróleo e frações</h2>
      <p>O petróleo é uma mistura complexa de hidrocarbonetos. Na destilação fracionada, as frações são separadas por faixa de ebulição: gases (até 40 °C), gasolina (40–175 °C), querosene (175–235 °C), diesel (235–400 °C) e resíduos acima disso.</p>
      <p>Cada fração tem aplicações específicas: gases para o GLP, gasolina para motores a explosão, querosene para aviação, diesel para transporte pesado e resíduos para asfalto e lubrificantes.</p>
      <p>Como a demanda por gasolina costuma superar a fração obtida diretamente, refinarias usam craqueamento (quebra de moléculas maiores) e reforma para converter frações pesadas em leves.</p>
      <div class="lesson-note"><strong>Destilação não cria substâncias</strong><p>Separar frações do petróleo é processo físico. Já o craqueamento, que rompe ligações e forma novas moléculas, é processo químico. Distinguir os dois é essencial em questões de refinaria.</p></div></section>
      <section id="ar"><h2>Liquefação fracionada do ar</h2>
      <p>O ar é resfriado e comprimido até liquefazer. Depois, na destilação fracionada, os componentes são separados por seus pontos de ebulição: nitrogênio (−196 °C) antes do oxigênio (−183 °C) e do argônio (−186 °C).</p>
      <p>Esse processo produz oxigênio e nitrogênio com alto grau de pureza, usados em hospitais, siderurgia, conservação de alimentos e na indústria química.</p>
      <p>Para separar gases de propriedades muito próximas, usam-se colunas com muitos pratos e controle rigoroso de temperatura — a diferença de ebulição entre N₂ e Ar é de apenas cerca de 10 °C.</p></section>
      <section id="membranas"><h2>Osmose reversa e troca iônica</h2>
      <p>Na <strong>osmose reversa</strong>, a água é pressionada contra uma membrana semipermeável que retém sais e impurezas. É o processo das dessalinizadoras modernas e de purificadores domésticos.</p>
      <p>Na <strong>troca iônica</strong>, a água atravessa resinas que trocam íons de cálcio e magnésio por sódio ou hidrogênio, reduzindo a dureza. É a base dos amaciadores de água e da produção de água ultrapura em laboratórios.</p>
      <p>A <strong>filtração por membranas</strong> (ultrafiltração e nanofiltração) retém partículas e moléculas de tamanhos específicos e é usada no tratamento de água e na indústria de alimentos.</p></section>
      <section id="aplicacao"><h2>Aplicando métodos especiais</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma amostra de tinta preta é analisada por cromatografia em papel e aparecem três manchas em alturas diferentes. O que isso indica? Qual a relação com a solubilidade?</h3><ol><li>A tinta é uma mistura de três pigmentos.</li><li>Cada pigmento tem afinidade diferente pela fase móvel (solvente) e pela fase estacionária (papel).</li><li>O pigmento mais solúvel no solvente sobe mais; o menos solúvel fica mais retido no papel.</li><li>As manchas se separam porque os deslocamentos são diferentes.</li></ol><p>A cromatografia não destrói a amostra e permite comparar padrões: é assim que se identificam corantes em alimentos e adulterantes em combustíveis.</p></div>
      <p>Em análise de combustíveis, a cromatografia gasosa detecta a proporção de etanol na gasolina; no controle de qualidade de água, identifica traços de solventes industriais.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Cromatografia usa afinidades diferentes pelas fases. Destilação fracionada separa frações do petróleo. Liquefação fracionada separa N₂, O₂ e Ar. Osmose reversa e troca iônica purificam água.</p></section>`,
    review: `<h2>Revisão · métodos especiais</h2><ul><li>Cromatografia: fase estacionária × fase móvel.</li><li>Petróleo: frações por faixa de ebulição.</li><li>Ar: N₂ (−196 °C) antes de O₂ (−183 °C).</li><li>Osmose reversa: pressão sobre membrana semipermeável.</li><li>Troca iônica: resinas removem Ca²⁺ e Mg²⁺.</li></ul><p><strong>Teste rápido:</strong> tinta com três manchas = três pigmentos com solubilidades diferentes.</p>`,
    questions: [
      {question:'Na cromatografia, a separação ocorre devido à diferença de:',options:['densidade','ponto de fusão','afinidade pelas fases estacionária e móvel','condutividade','magnetismo'],answer:2,explanation:'Os componentes se distribuem de modo diferente entre as fases e por isso percorrem distâncias distintas.'},
      {question:'No refino do petróleo, as frações são separadas por:',options:['filtração','faixa de ebulição','peneiração','densidade','solubilidade em água'],answer:1,explanation:'A destilação fracionada separa os hidrocarbonetos conforme a temperatura de ebulição de cada fração.'},
      {question:'Na separação dos gases do ar, o primeiro a destilar é:',options:['oxigênio','nitrogênio','argônio','gás carbônico','vapor de água'],answer:1,explanation:'O nitrogênio tem o menor ponto de ebulição (−196 °C) e por isso vaporiza primeiro.'},
      {question:'A osmose reversa é usada principalmente para:',options:['separar sólidos','dessalinizar e purificar água','separar gases nobres','produzir gasolina','identificar isótopos'],answer:1,explanation:'A pressão força a água através de uma membrana que retém sais e impurezas dissolvidas.'},
      {question:'O craqueamento do petróleo, que quebra moléculas grandes em menores, é um processo:',options:['físico de separação','químico','de filtração','de decantação','de sublimação'],answer:1,explanation:'Romper ligações e formar novas moléculas é transformação química, ao contrário da destilação, que apenas separa.'}
    ]
  },
  'quimica::Processos de Separação de Misturas::Aplicações Cotidianas': {
    intro: 'Tratamento de água, salinas, café, leite e mineração usam os mesmos métodos de separação estudados em laboratório. Veja como a química explica o dia a dia.',
    article: `
      <section id="eta"><h2>Estação de tratamento de água</h2>
      <p>A água captada de rios passa por uma sequência de etapas. Primeiro, grades e peneiras retiram sólidos grandes (separação por tamanho). Em seguida, adiciona-se sulfato de alumínio, que aglutina partículas finas (coagulação e floculação).</p>
      <p>Na decantação, os flocos se depositam no fundo dos tanques. A água segue para a filtração em leitos de areia e carvão ativado, que retêm partículas e parte das substâncias que dão cor e odor.</p>
      <p>Por fim, a desinfecção com cloro (ou ozônio, ou luz ultravioleta) elimina microrganismos, e o flúor é adicionado para prevenção de cáries. A água tratada é então distribuída.</p>
      <figure class="visual-block"><figcaption>Etapas do tratamento</figcaption><p>Gradeamento e peneiração</p><p>Coagulação e floculação</p><p>Decantação e filtração</p><p>Desinfecção e fluoretação</p></figure></section>
      <section id="esgoto"><h2>Tratamento de esgoto</h2>
      <p>No tratamento primário, sólidos grosseiros são retirados por grades e a areia decanta em desarenadores. No tratamento secundário, microrganismos consomem a matéria orgânica dissolvida, formando lodo.</p>
      <p>O lodo é adensado, digerido e pode ser usado como fertilizante ou para gerar biogás. O tratamento terciário remove nutrientes (nitrogênio e fósforo) e poluentes específicos, evitando a eutrofização dos rios.</p>
      <p>Muitas etapas são físicas (gradeamento, decantação, filtração) e outras biológicas ou químicas (digestão, desinfecção, precipitação). Reconhecer a natureza de cada etapa é o que a prova costuma pedir.</p>
      <div class="lesson-note"><strong>Desinfecção não é filtração</strong><p>Filtrar remove partículas; desinfetar elimina organismos vivos. A água pode estar visualmente limpa e ainda conter patógenos — por isso as duas etapas são necessárias e complementares.</p></div></section>
      <section id="cotidiano"><h2>Do café ao leite</h2>
      <p>O café coado é uma extração seguida de filtração: a água quente dissolve compostos do pó e o papel retém os sólidos. A cafeteira de prensa francesa usa uma malha metálica para separar o pó, sem papel.</p>
      <p>O leite integral é submetido à centrifugação para separar a nata (gordura) e depois homogeneizado para que a gordura não se separe novamente. A manteiga é obtida ao bater o creme até a inversão de fases.</p>
      <p>No preparo de alimentos, a decantação aparece ao deixar o caldo de feijão em repouso, e a evaporação, ao reduzir molhos. A culinária é, em boa parte, um conjunto de operações de separação.</p></section>
      <section id="mineracao"><h2>Mineração e reciclagem</h2>
      <p>No garimpo, a bateia usa levigação: a água arrasta o cascalho leve e deixa o ouro, mais denso. Na mineração industrial, a flotação separa o minério da ganga com espuma e reagentes.</p>
      <p>Na reciclagem, a separação magnética retira o aço, enquanto correntes de ar e tanques de densidade separam plásticos e alumínio. Sensores ópticos identificam polímeros por cor e espectroscopia.</p>
      <p>Na produção de sal marinho, a evaporação solar concentra a salmoura em tanques sucessivos, e o sal cristaliza. A salmoura restante pode ser processada para obter outros sais, como o cloreto de magnésio.</p></section>
      <section id="aplicacao"><h2>Analisando o cotidiano</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma pessoa quer preparar café e, depois, reutilizar o pó usado. Que processos estão envolvidos em cada etapa?</h3><ol><li>Água quente sobre o pó: extração de compostos solúveis.</li><li>Passagem pelo filtro de papel: filtração dos sólidos suspensos.</li><li>O pó úmido retido pode ser seco ao sol ou em estufa: evaporação.</li><li>Se o objetivo fosse recuperar a cafeína, seria possível usar extração com solvente.</li></ol><p>O exemplo mostra que os processos se encadeiam conforme o objetivo: separar sólido de líquido, recuperar soluto ou purificar um componente específico.</p></div>
      <p>Da mesma forma, o soro caseiro é uma mistura homogênea de água, sal e açúcar; se evapora, o sal e o açúcar são recuperados juntos, e a separação exigiria métodos adicionais.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>ETA: gradeamento, coagulação, decantação, filtração, desinfecção. ETE: etapas físicas, biológicas e químicas. Café: extração e filtração. Garimpo: levigação. Sal: evaporação solar.</p></section>`,
    review: `<h2>Revisão · aplicações cotidianas</h2><ul><li>ETA: coagulação, decantação, filtração, desinfecção.</li><li>ETE: tratamento primário, secundário e terciário.</li><li>Café: extração + filtração.</li><li>Garimpo: levigação; mineração: flotação.</li><li>Sal marinho: evaporação solar.</li></ul><p><strong>Teste rápido:</strong> desinfecção mata microrganismos; filtração retém partículas.</p>`,
    questions: [
      {question:'Na estação de tratamento de água, o sulfato de alumínio é usado para:',options:['desinfetar','aglutinar partículas finas (coagulação)','fluoretar','filtrar gases','aumentar a densidade'],answer:1,explanation:'O coagulante agrega as partículas em flocos maiores, que decantam com mais facilidade.'},
      {question:'A etapa que elimina microrganismos na ETA é a:',options:['decantação','filtração','desinfecção','floculação','peneiração'],answer:2,explanation:'A desinfecção, com cloro, ozônio ou UV, elimina organismos patogênicos; a filtração apenas retém partículas.'},
      {question:'No garimpo, a bateia utiliza o processo de:',options:['flotação','levigação','destilação','peneiração','cristalização'],answer:1,explanation:'A corrente de água arrasta o material leve e concentra o mais denso (ouro) no fundo.'},
      {question:'A separação da nata do leite na indústria é feita por:',options:['destilação','centrifugação','cromatografia','sublimação','troca iônica'],answer:1,explanation:'A força centrífuga separa a gordura (menos densa) do restante do leite.'},
      {question:'O sal marinho é obtido, principalmente, por:',options:['destilação fracionada','evaporação da água em salinas','filtração a vácuo','osmose reversa','flotação'],answer:1,explanation:'O sol e o vento evaporam a água, e o sal cristaliza nos tanques de evaporação.'}
    ]
  }
};
