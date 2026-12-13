// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaInorganica = {
  'quimica::Ligações, Reações e Funções Inorgânicas::Teoria Ácido-Base de Arrhenius': {
    intro: 'A primeira teoria ácido-base da química moderna define ácidos e bases pela liberação de íons em água. Entenda o modelo e seus limites.',
    article: `
      <section id="acidos"><h2>Ácidos segundo Arrhenius</h2>
      <p>Arrhenius propôs, no fim do século XIX, que <strong>ácido</strong> é toda substância que, dissolvida em água, libera íons H⁺ (prótons) como único cátion. O HCl em água forma H⁺ e Cl⁻; o HNO₃ forma H⁺ e NO₃⁻.</p>
      <p>O H⁺ liberado não existe isolado por muito tempo: associa-se à água formando H₃O⁺, o íon hidrônio. Por isso é comum escrever HCl + H₂O → H₃O⁺ + Cl⁻, embora a forma simplificada HCl → H⁺ + Cl⁻ seja aceita.</p>
      <p>Ácidos de Arrhenius têm sabor azedo, conduzem corrente em solução aquosa e reagem com metais ativos liberando hidrogênio. São exemplos o ácido clorídrico (HCl), o sulfúrico (H₂SO₄) e o acético (CH₃COOH).</p>
      <figure class="visual-block"><figcaption>Modelo de Arrhenius</figcaption><p>Ácido: libera H⁺ em água</p><p>Base: libera OH⁻ em água</p><p>Neutralização: H⁺ + OH⁻ → H₂O</p><p>Exige meio aquoso</p></figure></section>
      <section id="bases"><h2>Bases segundo Arrhenius</h2>
      <p><strong>Base</strong> é a substância que libera OH⁻ como único ânion em solução aquosa. O NaOH forma Na⁺ e OH⁻; o Ca(OH)₂ forma Ca²⁺ e 2OH⁻.</p>
      <p>Bases têm sabor adstringente, são escorregadias ao tato e neutralizam ácidos. Os hidróxidos de metais alcalinos são muito solúveis; os de metais alcalino-terrosos são pouco solúveis, com exceção do hidróxido de bário.</p>
      <p>A reação entre ácido e base produz sal e água: HCl + NaOH → NaCl + H₂O. Esse é o processo de neutralização, base de aplicações que vão de antiácidos à correção de solos.</p>
      <div class="lesson-note"><strong>Uma limitação do modelo</strong><p>A amônia (NH₃) é uma base conhecida, mas não possui OH⁻ em sua fórmula. O modelo de Arrhenius não explica esse caso — foi preciso esperar Brønsted-Lowry, que trata a transferência de prótons.</p></div></section>
      <section id="forca"><h2>Força dos ácidos e das bases</h2>
      <p>A força depende do grau de ionização em água. Ácidos fortes ionizam quase totalmente (HCl, HBr, HI, HNO₃, H₂SO₄ e HClO₄); ácidos fracos ionizam pouco (acético, carbônico, cianídrico).</p>
      <p>Bases fortes são os hidróxidos de metais alcalinos e alcalino-terrosos solúveis, como NaOH, KOH e Ca(OH)₂. A amônia é uma base fraca, com ionização parcial em água.</p>
      <p>Em ácidos com mais de um hidrogênio ionizável, a ionização é por etapas. O H₂SO₄ é forte na primeira etapa e fraco na segunda; o H₂CO₃ é fraco em ambas.</p></section>
      <section id="aplicacao"><h2>Aplicando a teoria</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Classifique como ácido ou base de Arrhenius e escreva a ionização: (a) HBr; (b) KOH; (c) H₃PO₄.</h3><ol><li>HBr começa com H e libera H⁺: ácido. HBr → H⁺ + Br⁻, forte.</li><li>KOH contém OH⁻ e cátion metálico: base. KOH → K⁺ + OH⁻, forte e solúvel.</li><li>H₃PO₄ tem três hidrogênios ionizáveis: ácido fraco, ionização parcial em três etapas.</li></ol><p>Note que a presença de H na fórmula não garante acidez: o NaOH tem hidrogênio, mas é base, porque o H está ligado ao oxigênio do grupo OH⁻.</p></div>
      <p>Em solução aquosa, a condutividade elétrica confirma a ionização: ácidos e bases fortes conduzem mais corrente que os fracos, na mesma concentração.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Arrhenius: ácido libera H⁺ e base libera OH⁻ em água. Neutralização gera sal e água. Força depende do grau de ionização. O modelo não cobre a amônia nem reações sem água.</p></section>`,
    review: `<h2>Revisão · Arrhenius</h2><ul><li>Ácido: libera H⁺ em água.</li><li>Base: libera OH⁻ em água.</li><li>Neutralização: sal + água.</li><li>Fortes ionizam quase totalmente.</li><li>NH₃ é base sem OH⁻: limite do modelo.</li></ul><p><strong>Teste rápido:</strong> HCl → H⁺ + Cl⁻ (ácido forte); KOH → K⁺ + OH⁻ (base forte).</p>`,
    questions: [
      {question:'Para Arrhenius, ácido é a substância que em água libera:',options:['OH⁻','H⁺','elétrons','O²⁻','NH₃'],answer:1,explanation:'O ácido de Arrhenius libera íons hidrogênio (H⁺) como único cátion em solução aquosa.'},
      {question:'Uma base de Arrhenius libera em água o ânion:',options:['H⁺','OH⁻','Cl⁻','SO₄²⁻','O²⁻'],answer:1,explanation:'A base de Arrhenius tem o íon hidróxido (OH⁻) como único ânion em solução.'},
      {question:'A reação HCl + NaOH → NaCl + H₂O é uma:',options:['oxidação','neutralização','análise','síntese de óxido','precipitação'],answer:1,explanation:'Ácido + base formam sal e água: neutralização.'},
      {question:'A amônia (NH₃) não se enquadra bem no modelo de Arrhenius porque:',options:['não é solúvel','não possui OH⁻ em sua fórmula','é um ácido forte','não reage com ácidos','é um óxido'],answer:1,explanation:'A amônia atua como base sem conter OH⁻, o que levou ao modelo de Brønsted-Lowry.'},
      {question:'Entre os ácidos abaixo, é considerado forte:',options:['CH₃COOH','H₂CO₃','HCN','HCl','H₃PO₄'],answer:3,explanation:'O HCl é um hidrácido forte, com ionização praticamente completa em água.'}
    ]
  },
  'quimica::Ligações, Reações e Funções Inorgânicas::Óxidos': {
    intro: 'Óxidos são compostos binários com oxigênio. Classificá-los em básicos, ácidos, anfóteros e neutros é o primeiro passo para prever seu comportamento.',
    article: `
      <section id="conceito"><h2>O que são óxidos</h2>
      <p>Óxido é um composto binário em que o oxigênio é o elemento mais eletronegativo. O oxigênio aparece com NOX −2. Exemplos: CaO, CO₂, SO₃, Al₂O₃, H₂O e Fe₂O₃.</p>
      <p>Compostos com oxigênio e flúor, como OF₂, não são óxidos, porque o flúor é mais eletronegativo que o oxigênio. Compostos com grupos OH também não contam: são hidróxidos.</p>
      <p>Óxidos estão por toda parte: a ferrugem (Fe₂O₃·nH₂O), a areia (SiO₂), o gás carbônico da respiração e a cal usada na construção, obtida de CaO.</p>
      <figure class="visual-block"><figcaption>Classificação dos óxidos</figcaption><p>Básicos: óxidos de metais (CaO, Na₂O)</p><p>Ácidos: óxidos de ametais (CO₂, SO₃)</p><p>Anfóteros: Al₂O₃, ZnO</p><p>Neutros: CO, NO, N₂O</p></figure></section>
      <section id="tipos"><h2>Óxidos básicos, ácidos e anfóteros</h2>
      <p><strong>Óxidos básicos</strong> são formados por metais e reagem com água produzindo hidróxidos: CaO + H₂O → Ca(OH)₂. Também reagem com ácidos formando sal e água.</p>
      <p><strong>Óxidos ácidos</strong> (anidridos) são formados por ametais e reagem com água produzindo ácidos: CO₂ + H₂O → H₂CO₃; SO₃ + H₂O → H₂SO₄. Reagem com bases formando sal e água.</p>
      <p><strong>Óxidos anfóteros</strong> comportam-se como ácidos ou bases conforme o meio: Al₂O₃ e ZnO. Já os <strong>neutros</strong> não reagem com água, ácidos nem bases comuns: CO, NO e N₂O.</p>
      <div class="lesson-note"><strong>Poluição e chuva ácida</strong><p>SO₂ e NO₂ liberados na queima de combustíveis reagem com água na atmosfera formando H₂SO₃, H₂SO₄ e HNO₃. Esses ácidos abaixam o pH da chuva e corroem monumentos e vegetação.</p></div></section>
      <section id="nomenclatura"><h2>Nomenclatura</h2>
      <p>Para óxidos de metais com NOX fixo, usa-se “óxido de” + nome do metal: Na₂O é óxido de sódio; CaO é óxido de cálcio; Al₂O₃ é óxido de alumínio.</p>
      <p>Quando o metal tem NOX variável, usa-se a notação de Stock com algarismos romanos: FeO é óxido de ferro(II); Fe₂O₃ é óxido de ferro(III). A nomenclatura antiga usa sufixos: óxido ferroso e óxido férrico.</p>
      <p>Para ametais, há prefixos que indicam a quantidade de oxigênio: CO é monóxido de carbono; CO₂, dióxido de carbono; SO₂, dióxido de enxofre; SO₃, trióxido de enxofre.</p></section>
      <section id="aplicacao"><h2>Prevendo reações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Classifique e preveja o produto da reação com água: (a) Na₂O; (b) SO₂; (c) CO; (d) Al₂O₃.</h3><ol><li>Na₂O é óxido básico de metal: com água forma 2NaOH.</li><li>SO₂ é óxido ácido de ametal: com água forma H₂SO₃.</li><li>CO é óxido neutro: não reage com água em condições comuns.</li><li>Al₂O₃ é anfótero: não dá reação simples com água; reage com ácidos e com bases fortes.</li></ol><p>A classificação vem do caráter do elemento: metais típicos formam óxidos básicos, ametais formam óxidos ácidos, e elementos de transição com propriedades intermediárias podem formar anfóteros.</p></div>
      <p>Na indústria, o CaO é obtido pela decomposição térmica do calcário (CaCO₃ → CaO + CO₂) e usado na fabricação de cimento, cal e correção de solos.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Óxido: binário com oxigênio como elemento mais eletronegativo. Básicos (metais) formam hidróxidos; ácidos (ametais) formam ácidos; anfóteros reagem com ambos; neutros não reagem. Nomenclatura com prefixos ou NOX em romanos.</p></section>`,
    review: `<h2>Revisão · óxidos</h2><ul><li>Binários com oxigênio em NOX −2.</li><li>Básicos: metais; reagem com água formando hidróxidos.</li><li>Ácidos: ametais; formam ácidos com água.</li><li>Anfóteros: Al₂O₃ e ZnO.</li><li>Neutros: CO, NO e N₂O.</li></ul><p><strong>Teste rápido:</strong> CaO + H₂O → Ca(OH)₂; SO₃ + H₂O → H₂SO₄.</p>`,
    questions: [
      {question:'O CaO é classificado como óxido:',options:['ácido','básico','anfótero','neutro','duplo'],answer:1,explanation:'Óxido de metal que reage com água formando hidróxido: CaO + H₂O → Ca(OH)₂.'},
      {question:'O SO₃, ao reagir com água, produz:',options:['H₂SO₃','H₂SO₄','H₂S','SO₂','NaOH'],answer:1,explanation:'SO₃ + H₂O → H₂SO₄: o trióxido de enxofre é o anidrido do ácido sulfúrico.'},
      {question:'Um exemplo de óxido anfótero é:',options:['Na₂O','CO₂','Al₂O₃','CO','MgO'],answer:2,explanation:'Al₂O₃ reage tanto com ácidos quanto com bases, comportamento anfótero.'},
      {question:'O óxido de ferro(III) tem fórmula:',options:['FeO','Fe₂O₃','Fe₃O₄','FeO₂','Fe₂O'],answer:1,explanation:'Ferro com NOX +3 forma Fe₂O₃, para equilibrar a carga: 2(+3) + 3(−2) = 0.'},
      {question:'O CO é considerado óxido neutro porque:',options:['não tem oxigênio','não reage com água, ácidos ou bases comuns','é um ácido forte','é um metal','reage apenas com água'],answer:1,explanation:'Óxidos neutros como CO, NO e N₂O não apresentam caráter ácido nem básico nas condições usuais.'}
    ]
  },
  'quimica::Ligações, Reações e Funções Inorgânicas::Ácidos': {
    intro: 'Ácidos são substâncias que doam prótons e têm papel central em processos industriais e biológicos. Veja classificação, nomenclatura e força.',
    article: `
      <section id="definicao"><h2>Definição e propriedades</h2>
      <p>Ácido é toda substância que, em solução aquosa, libera H⁺ (Arrhenius) ou doa prótons a uma base (Brønsted-Lowry). Em água, o próton se associa formando H₃O⁺.</p>
      <p>Propriedades típicas: sabor azedo, condutividade elétrica em solução, coloração de indicadores (azul de bromotimol fica amarelo; tornassol, vermelho), reação com carbonatos liberando CO₂ e com metais ativos liberando H₂.</p>
      <p>Ácidos têm pH inferior a 7 em solução aquosa. Quanto maior a ionização, menor o pH para uma mesma concentração.</p>
      <figure class="visual-block"><figcaption>Classificações</figcaption><p>Hidrácidos: HCl, HBr, H₂S</p><p>Oxácidos: HNO₃, H₂SO₄, H₃PO₄</p><p>Fortes: HCl, HNO₃, H₂SO₄</p><p>Fracos: H₂CO₃, CH₃COOH, HCN</p></figure></section>
      <section id="classificacao"><h2>Classificação</h2>
      <p>Quanto à presença de oxigênio, há <strong>hidrácidos</strong> (sem oxigênio: HCl, H₂S) e <strong>oxácidos</strong> (com oxigênio: H₂SO₄, HNO₃). Quanto ao número de hidrogênios ionizáveis, são monoácidos (HCl), diácidos (H₂SO₄) ou triácidos (H₃PO₄).</p>
      <p>Quanto à força, são fortes (ionização acima de 95%), moderados (entre 5% e 95%) e fracos (abaixo de 5%). HBr e HI são fortes; H₃PO₄ é moderado; H₂CO₃ e HCN são fracos.</p>
      <p>Para oxácidos, uma regra prática: número de oxigênios menos número de hidrogênios ionizáveis. Resultado 2 ou 3 indica ácido forte (HNO₃, H₂SO₄); 1 indica moderado (H₃PO₄); 0 indica fraco (HClO).</p>
      <div class="lesson-note"><strong>Ácido não é sinônimo de perigo</strong><p>O ácido acético do vinagre e o ácido cítrico das frutas são ácidos fracos e seguros em alimentos. O risco depende da concentração, da força e do ácido específico.</p></div></section>
      <section id="nomenclatura"><h2>Nomenclatura</h2>
      <p>Hidrácidos: “ácido” + nome do elemento com terminação <em>-ídrico</em>. HCl é ácido clorídrico; H₂S, ácido sulfídrico; HI, ácido iodídrico.</p>
      <p>Oxácidos: “ácido” + nome do elemento com sufixos conforme o NOX. Para o enxofre: +4 → ácido sulfuroso (H₂SO₃); +6 → ácido sulfúrico (H₂SO₄). Para o nitrogênio: +3 → nitroso (HNO₂); +5 → nítrico (HNO₃).</p>
      <p>Para halogênios e manganês, usam-se prefixos: HClO (hipocloroso), HClO₂ (cloroso), HClO₃ (clórico), HClO₄ (perclórico); HMnO₄ é o ácido permangânico.</p></section>
      <section id="aplicacao"><h2>Reações típicas</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Complete e classifique: (a) HCl + Zn →; (b) H₂SO₄ + CaCO₃ →; (c) HCl + Mg(OH)₂ →.</h3><ol><li>(a) Zn + 2HCl → ZnCl₂ + H₂↑ (ácido com metal ativo).</li><li>(b) H₂SO₄ + CaCO₃ → CaSO₄ + H₂O + CO₂↑ (ácido com carbonato).</li><li>(c) 2HCl + Mg(OH)₂ → MgCl₂ + 2H₂O (neutralização).</li></ol><p>Três padrões aparecem: deslocamento de hidrogênio, liberação de gás carbônico e formação de sal com água. Reconhecê-los resolve a maioria das questões de ácidos.</p></div>
      <p>Na indústria, o ácido sulfúrico é o mais produzido do mundo, usado em fertilizantes, baterias e refino. O ácido clorídrico é o componente do suco gástrico, essencial à digestão.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ácidos liberam H⁺/doam prótons. Classificação: hidrácidos e oxácidos, mono/di/trirácidos, fortes e fracos. Nomenclatura com -ídrico e sufixos -oso/-ico. Reagem com metais, carbonatos e bases.</p></section>`,
    review: `<h2>Revisão · ácidos</h2><ul><li>Liberam H⁺ em água; doam prótons.</li><li>HCl, HBr, HI, HNO₃ e H₂SO₄ são fortes.</li><li>Nomenclatura: -ídrico (hidrácidos), -oso/-ico (oxácidos).</li><li>Com metais ativos: liberam H₂.</li><li>Com carbonatos: liberam CO₂.</li></ul><p><strong>Teste rápido:</strong> HCl + Zn → ZnCl₂ + H₂; H₂SO₄ + CaCO₃ → CaSO₄ + H₂O + CO₂.</p>`,
    questions: [
      {question:'O ácido presente no suco gástrico é o:',options:['sulfúrico','nítrico','clorídrico','acético','fosfórico'],answer:2,explanation:'O HCl do estômago cria o pH ácido necessário à digestão e à ativação de enzimas.'},
      {question:'A fórmula do ácido sulfúrico é:',options:['H₂SO₃','H₂SO₄','HSO₄','H₂S','HNO₃'],answer:1,explanation:'Enxofre no NOX +6 forma H₂SO₄; o H₂SO₃ corresponde ao ácido sulfuroso.'},
      {question:'Que gás se forma na reação entre ácido clorídrico e carbonato de cálcio?',options:['H₂','O₂','CO₂','Cl₂','SO₂'],answer:2,explanation:'Carbonatos com ácidos liberam gás carbônico, além de sal e água.'},
      {question:'O ácido cloroso tem fórmula:',options:['HClO','HClO₂','HClO₃','HClO₄','HCl'],answer:1,explanation:'A terminação -oso corresponde ao NOX intermediário +3, portanto HClO₂.'},
      {question:'Um ácido que ioniza cerca de 1% em água é classificado como:',options:['forte','moderado','fraco','neutro','anfótero'],answer:2,explanation:'Grau de ionização abaixo de 5% caracteriza ácido fraco, como o acético e o carbônico.'}
    ]
  },
  'quimica::Ligações, Reações e Funções Inorgânicas::Bases': {
    intro: 'Bases neutralizam ácidos e estão em produtos do cotidiano, do sabão ao antiácido. Aprenda a nomeá-las, classificá-las e prever suas reações.',
    article: `
      <section id="definicao"><h2>Definição e propriedades</h2>
      <p>Base é a substância que libera OH⁻ em solução aquosa (Arrhenius) ou recebe prótons (Brønsted-Lowry). Em água, os hidróxidos solúveis se dissociam em cátion metálico e ânion hidróxido.</p>
      <p>Propriedades: sabor adstringente, sensação escorregadia, condução elétrica em solução, pH acima de 7 e mudança de cor de indicadores (tornassol fica azul; fenolftaleína, rosa).</p>
      <p>Bases de metais alcalinos são muito solúveis; as de alcalino-terrosos são pouco solúveis, exceto Ba(OH)₂. Hidróxidos de metais pesados são praticamente insolúveis.</p>
      <figure class="visual-block"><figcaption>Exemplos e usos</figcaption><p>NaOH: soda cáustica, sabão</p><p>Ca(OH)₂: cal hidratada, argamassa</p><p>Mg(OH)₂: antiácido</p><p>NH₄OH: produtos de limpeza</p></figure></section>
      <section id="nomenclatura"><h2>Nomenclatura e classificação</h2>
      <p>Nomeia-se “hidróxido de” + nome do elemento. NaOH é hidróxido de sódio; Ca(OH)₂, hidróxido de cálcio; Al(OH)₃, hidróxido de alumínio.</p>
      <p>Com metais de NOX variável, usa-se romanos: Fe(OH)₂ é hidróxido de ferro(II) e Fe(OH)₃ é hidróxido de ferro(III). A nomenclatura antiga diz ferroso e férrico.</p>
      <p>Quanto à força: bases fortes são os hidróxidos solúveis de metais alcalinos e alcalino-terrosos (NaOH, KOH, Ca(OH)₂, Ba(OH)₂). Bases fracas incluem NH₄OH e os hidróxidos pouco solúveis, como Mg(OH)₂ e Al(OH)₃.</p>
      <div class="lesson-note"><strong>Antiácidos</strong><p>O excesso de HCl no estômago é neutralizado por bases como Mg(OH)₂, Al(OH)₃ e NaHCO₃. A escolha considera a formação de gases e o efeito laxante ou constipante de cada composto.</p></div></section>
      <section id="reacoes"><h2>Reações das bases</h2>
      <p>Com ácidos, produzem sal e água: NaOH + HCl → NaCl + H₂O. Com óxidos ácidos, também formam sal e água: 2NaOH + CO₂ → Na₂CO₃ + H₂O.</p>
      <p>Bases reagem com sais solúveis formando hidróxido insolúvel quando possível: 2NaOH + CuSO₄ → Cu(OH)₂↓ + Na₂SO₄, precipitado azul característico.</p>
      <p>Quando aquecidos, hidróxidos pouco solúveis se decompõem em óxido e água: Cu(OH)₂ → CuO + H₂O. Os hidróxidos alcalinos são estáveis ao calor.</p></section>
      <section id="aplicacao"><h2>Resolvendo com bases</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual massa de NaOH neutraliza completamente 0,1 mol de H₂SO₄? (NaOH = 40 g/mol)</h3><ol><li>Equação: H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O.</li><li>Proporção: 1 mol de ácido reage com 2 mols de base.</li><li>0,1 mol de H₂SO₄ exige 0,2 mol de NaOH.</li><li>Massa: 0,2 × 40 = 8 g de NaOH.</li></ol><p>A proporção vem dos dois hidrogênios ionizáveis do ácido sulfúrico. Esquecer o coeficiente 2 é o erro mais comum nesse tipo de cálculo.</p></div>
      <p>Na construção civil, a cal hidratada Ca(OH)₂ reage com CO₂ do ar e forma CaCO₃, endurecendo a argamassa. É um exemplo de base reagindo com óxido ácido.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Bases liberam OH⁻/recebem prótons. Nomenclatura “hidróxido de…”, com romanos para NOX variável. Fortes: alcalinos e alcalino-terrosos solúveis. Reagem com ácidos, óxidos ácidos e sais.</p></section>`,
    review: `<h2>Revisão · bases</h2><ul><li>Liberam OH⁻ em água; recebem prótons.</li><li>NaOH, KOH e Ca(OH)₂ são bases fortes.</li><li>Nomenclatura: hidróxido de + elemento.</li><li>Com ácidos: sal + água.</li><li>Mg(OH)₂ e Al(OH)₃ atuam como antiácidos.</li></ul><p><strong>Teste rápido:</strong> H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O.</p>`,
    questions: [
      {question:'Segundo Arrhenius, base é a substância que em água libera:',options:['H⁺','OH⁻','elétrons','O₂','CO₂'],answer:1,explanation:'A base libera o ânion hidróxido (OH⁻) como único ânion em solução aquosa.'},
      {question:'A fórmula do hidróxido de cálcio é:',options:['CaOH','Ca(OH)₂','Ca₂OH','CaO','CaH₂'],answer:1,explanation:'O cálcio tem NOX +2, exigindo dois hidróxidos: Ca(OH)₂.'},
      {question:'O hidróxido de ferro(III) corresponde a:',options:['Fe(OH)₂','Fe(OH)₃','FeOH','Fe₂O₃','FeO'],answer:1,explanation:'Ferro com NOX +3 forma Fe(OH)₃; Fe(OH)₂ é o hidróxido de ferro(II).'},
      {question:'Na reação 2NaOH + CuSO₄ → Cu(OH)₂ + Na₂SO₄, forma-se:',options:['um gás','um precipitado','apenas água','um ácido','nenhum produto'],answer:1,explanation:'O hidróxido de cobre(II) é pouco solúvel e precipita como sólido azul.'},
      {question:'Um antiácido comum que neutraliza o HCl do estômago é:',options:['HCl','NaCl','Mg(OH)₂','H₂SO₄','CH₄'],answer:2,explanation:'O hidróxido de magnésio é uma base fraca que neutraliza o excesso de ácido gástrico.'}
    ]
  },
  'quimica::Ligações, Reações e Funções Inorgânicas::Sais': {
    intro: 'Sais resultam da reação entre ácido e base e estão em tudo: do sal de cozinha ao fertilizante. Aprenda a nomeá-los e a prever sua solubilidade.',
    article: `
      <section id="conceito"><h2>O que é um sal</h2>
      <p>Sal é um composto iônico formado por um cátion diferente de H⁺ e por um ânion diferente de OH⁻. O cloreto de sódio (NaCl) tem Na⁺ e Cl⁻; o sulfato de cálcio (CaSO₄) tem Ca²⁺ e SO₄²⁻.</p>
      <p>A reação de neutralização total gera sal e água: HCl + NaOH → NaCl + H₂O. Quando a neutralização é parcial, sobra um sal ácido ou básico, como NaHCO₃ ou Ca(OH)Cl.</p>
      <p>Sais solúveis em água conduzem corrente e são eletrólitos; os insolúveis formam precipitados, critério importante para prever reações de dupla troca.</p>
      <figure class="visual-block"><figcaption>Origem dos sais</figcaption><p>Ácido + base → sal + água</p><p>Ácido + óxido básico → sal + água</p><p>Ácido + carbonato → sal + água + CO₂</p><p>Metal + ácido → sal + H₂</p></figure></section>
      <section id="nomenclatura"><h2>Nomenclatura</h2>
      <p>O nome do sal combina o ânion (com sufixo modificado) e o cátion. Ânions com sufixo -eto viram -eto: cloreto, brometo, iodeto, sulfeto, nitreto. Ânions com -ato e -ito mantêm a forma: sulfato, nitrato, carbonato, sulfito, nitrito.</p>
      <p>Quando o cátion tem NOX variável, usa-se romanos: FeCl₂ é cloreto de ferro(II); FeCl₃ é cloreto de ferro(III). A forma antiga seria cloreto ferroso e cloreto férrico.</p>
      <p>Há também sais hidratados, que carregam água na estrutura: CuSO₄·5H₂O é o sulfato de cobre(II) penta-hidratado, responsável pela cor azul.</p>
      <div class="lesson-note"><strong>Solubilidade como regra prática</strong><p>Nitratos, acetatos e sais de sódio, potássio e amônio são solúveis. Cloretos são solúveis, exceto AgCl e PbCl₂. Sulfatos são solúveis, exceto BaSO₄, PbSO₄ e CaSO₄ (pouco solúvel).</p></div></section>
      <section id="obtencao"><h2>Como os sais são obtidos</h2>
      <p>Além da neutralização, há vários caminhos: metal com ácido (Zn + 2HCl → ZnCl₂ + H₂), ácido com carbonato (CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂) e dupla troca entre soluções (AgNO₃ + NaCl → AgCl↓ + NaNO₃).</p>
      <p>Na indústria, o NaCl é extraído da água do mar e de minas; o carbonato de sódio vem do processo Solvay; fertilizantes como o NPK combinam sais de nitrogênio, fósforo e potássio.</p>
      <p>Sais também participam de equilíbrios biológicos: o NaCl mantém a pressão osmótica do sangue, e o CaCO₃ forma conchas, corais e ossos.</p></section>
      <section id="aplicacao"><h2>Aplicando em reações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Escreva a equação balanceada entre Ca(OH)₂ e H₃PO₄ e nomeie o sal formado.</h3><ol><li>Cátion Ca²⁺ e ânion PO₄³⁻ exigem 3 Ca²⁺ para 2 PO₄³⁻.</li><li>Sal: Ca₃(PO₄)₂, fosfato de cálcio.</li><li>Balanceamento: 3Ca(OH)₂ + 2H₃PO₄ → Ca₃(PO₄)₂ + 6H₂O.</li><li>Conferência: Ca 3=3; P 2=2; O 14=8+6; H 12=12.</li></ol><p>A troca de cargas define a fórmula do sal e os coeficientes da água. Esse padrão se aplica a qualquer neutralização.</p></div>
      <p>O fosfato de cálcio é a principal componente mineral dos ossos e dentes. Em solução, sua baixa solubilidade é essencial para manter a estrutura óssea.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Sal: cátion (≠ H⁺) + ânion (≠ OH⁻). Vem de neutralização, ácido + carbonato, metal + ácido ou dupla troca. Nomenclatura com sufixos do ânion e romanos para NOX variável. Solubilidade segue regras.</p></section>`,
    review: `<h2>Revisão · sais</h2><ul><li>Composto iônico de cátion e ânion.</li><li>Neutralização total: sal + água.</li><li>FeCl₃: cloreto de ferro(III).</li><li>Nitratos e sais de Na, K e NH₄ são solúveis.</li><li>AgCl, BaSO₄ e CaCO₃ são pouco solúveis.</li></ul><p><strong>Teste rápido:</strong> 3Ca(OH)₂ + 2H₃PO₄ → Ca₃(PO₄)₂ + 6H₂O.</p>`,
    questions: [
      {question:'Um sal é formado por:',options:['H⁺ e OH⁻','cátion diferente de H⁺ e ânion diferente de OH⁻','apenas ametais','apenas metais','óxido e água'],answer:1,explanation:'Por definição, o sal tem cátion que não é H⁺ e ânion que não é OH⁻.'},
      {question:'O nome do sal FeCl₃ é:',options:['cloreto de ferro(II)','cloreto de ferro(III)','cloreto ferroso','cloreto de ferro','tricloreto de ferro'],answer:1,explanation:'O ferro está no NOX +3, indicado pelo algarismo romano: cloreto de ferro(III).'},
      {question:'A reação entre ácido e base que forma apenas sal e água é chamada de:',options:['neutralização total','análise','síntese de óxido','oxirredução','precipitação'],answer:0,explanation:'Na neutralização total, todos os H⁺ e OH⁻ se combinam formando água, restando apenas o sal.'},
      {question:'Qual sal é praticamente insolúvel em água?',options:['NaCl','KNO₃','AgCl','NH₄Cl','Na₂SO₄'],answer:2,explanation:'O cloreto de prata é um dos cloretos insolúveis, junto com o PbCl₂.'},
      {question:'O sal formado na reação entre NaOH e H₂CO₃ em proporção 2:1 é:',options:['NaHCO₃','Na₂CO₃','Na₂O','NaOH','CO₂'],answer:1,explanation:'2NaOH + H₂CO₃ → Na₂CO₃ + 2H₂O: o carbonato de sódio é o sal de neutralização total.'}
    ]
  },
  'quimica::Ligações, Reações e Funções Inorgânicas::Teorias de Brønsted-Lowry e Lewis': {
    intro: 'Modelos mais amplos de ácido-base: Brønsted-Lowry trata da doação de prótons; Lewis, do compartilhamento de elétrons. Eles explicam o que Arrhenius não alcança.',
    article: `
      <section id="bronsted"><h2>Brønsted-Lowry: prótons</h2>
      <p>Em 1923, Brønsted e Lowry propuseram que <strong>ácido</strong> é a espécie doadora de prótons (H⁺) e <strong>base</strong> é a receptora de prótons. A definição não exige água como solvente.</p>
      <p>Na reação HCl + NH₃ → NH₄⁺ + Cl⁻, o HCl doa um próton e é ácido; a amônia recebe o próton e é base — mesmo sem OH⁻ em sua fórmula.</p>
      <p>Ácidos e bases aparecem em pares conjugados, que diferem por um próton. NH₄⁺/NH₃ é um par; H₃O⁺/H₂O é outro. Quanto mais forte o ácido, mais fraca sua base conjugada.</p>
      <figure class="visual-block"><figcaption>Três modelos</figcaption><p>Arrhenius: H⁺ e OH⁻ em água</p><p>Brønsted-Lowry: doa e recebe prótons</p><p>Lewis: recebe e doa pares de elétrons</p><p>Cada modelo amplia o anterior</p></figure></section>
      <section id="lewis"><h2>Lewis: elétrons</h2>
      <p>Lewis definiu <strong>ácido</strong> como receptor de par de elétrons e <strong>base</strong> como doador de par de elétrons. Isso permite classificar espécies sem hidrogênio, como o BF₃ (ácido) e o NH₃ (base).</p>
      <p>A reação BF₃ + NH₃ → F₃B–NH₃ forma uma ligação covalente coordenada, em que a amônia fornece o par de elétrons. Cátions metálicos também funcionam como ácidos de Lewis.</p>
      <p>O modelo é essencial em química orgânica: carbocátions e o AlCl₃ atuam como ácidos de Lewis em reações de substituição e de Friedel-Crafts.</p>
      <div class="lesson-note"><strong>Qual modelo usar</strong><p>Para soluções aquosas simples, Arrhenius resolve. Para reações com transferência de prótons em qualquer meio, Brønsted-Lowry é o mais prático. Para química de coordenação e orgânica, Lewis é o mais abrangente.</p></div></section>
      <section id="forca"><h2>Força e pares conjugados</h2>
      <p>Um ácido forte tem base conjugada fraca: o Cl⁻ é base desprezível. Já o ácido acético, fraco, tem base conjugada (acetato) capaz de reagir com água e gerar hidrólise.</p>
      <p>A água é anfiprótica: pode doar ou receber prótons. Em HCl + H₂O → H₃O⁺ + Cl⁻, a água é base; em NH₃ + H₂O ⇌ NH₄⁺ + OH⁻, é ácido.</p>
      <p>Espécies anfóteras de Lewis, como Al(OH)₃, também reagem com ácidos e bases. A palavra “anfótero” descreve o comportamento dual, não a definição de Brønsted.</p></section>
      <section id="aplicacao"><h2>Identificando pares</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Na reação H₂PO₄⁻ + H₂O ⇌ HPO₄²⁻ + H₃O⁺, identifique ácido, base e pares conjugados.</h3><ol><li>H₂PO₄⁻ doa um próton: é ácido de Brønsted.</li><li>H₂O recebe o próton: é base de Brønsted.</li><li>Par 1: H₂PO₄⁻ (ácido) e HPO₄²⁻ (base conjugada).</li><li>Par 2: H₃O⁺ (ácido conjugado) e H₂O (base).</li></ol><p>O íon H₂PO₄⁻ é anfiprótico: em outro contexto pode receber próton e atuar como base, formando H₃PO₄. O meio decide o papel.</p></div>
      <p>Em sistemas biológicos, tampões como o par H₂PO₄⁻/HPO₄²⁻ e o par H₂CO₃/HCO₃⁻ resistem a variações de pH — aplicação direta do conceito de pares conjugados.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Brønsted-Lowry: ácido doa próton, base recebe. Pares conjugados diferem por H⁺. Lewis: ácido recebe par de elétrons, base doa. Água é anfiprótica; modelos se ampliam em alcance.</p></section>`,
    review: `<h2>Revisão · Brønsted-Lowry e Lewis</h2><ul><li>Brønsted: ácido doa H⁺; base recebe.</li><li>Pares conjugados diferem por um próton.</li><li>Lewis: ácido recebe par de elétrons.</li><li>NH₃ é base nos dois modelos.</li><li>Água é anfiprótica.</li></ul><p><strong>Teste rápido:</strong> HCl + NH₃ → NH₄⁺ + Cl⁻: HCl é ácido, NH₃ é base.</p>`,
    questions: [
      {question:'Para Brønsted-Lowry, base é a espécie que:',options:['libera OH⁻','recebe prótons','doa elétrons','recebe elétrons','libera H⁺'],answer:1,explanation:'A base de Brønsted-Lowry é receptora de prótons, o que explica a amônia.'},
      {question:'Em NH₄⁺/NH₃, temos um par:',options:['isótopo','conjugado ácido-base','redox','de elétrons apenas','de sais'],answer:1,explanation:'As duas espécies diferem por um próton: NH₄⁺ é o ácido conjugado de NH₃.'},
      {question:'Para Lewis, ácido é a espécie que:',options:['doa par de elétrons','recebe par de elétrons','doa prótons','recebe prótons','libera OH⁻'],answer:1,explanation:'O ácido de Lewis aceita um par de elétrons para formar ligação coordenada.'},
      {question:'Na reação BF₃ + NH₃ → F₃B–NH₃, o BF₃ atua como:',options:['base de Lewis','ácido de Lewis','base de Arrhenius','sal','óxido'],answer:1,explanation:'O BF₃ recebe o par de elétrons da amônia, comportando-se como ácido de Lewis.'},
      {question:'A água é chamada de anfiprótica porque:',options:['não reage','pode doar ou receber prótons','é um sal','é apolar','só atua como ácido'],answer:1,explanation:'Dependendo do meio, a água doa um próton (ácido) ou recebe um (base).'}
    ]
  }
};
