// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaEletroquimica = {
  'quimica::Eletroquímica e Radioatividade::Reações de Oxirredução': {
    intro: 'Eletroquímica nasce da transferência de elétrons. Relembrar oxidação, redução e agentes é o ponto de partida para entender pilhas e eletrólise.',
    article: `
      <section id="conceito"><h2>Oxidação e redução</h2>
      <p>Oxidação é a perda de elétrons, com aumento do NOX. Redução é o ganho de elétrons, com diminuição do NOX. Os dois processos ocorrem juntos.</p>
      <p>Quem perde elétrons é o agente redutor (sofre oxidação); quem ganha é o agente oxidante (sofre redução). A confusão é clássica, mas a regra é: o oxidante oxida o outro.</p>
      <p>Em Zn + Cu²⁺ → Zn²⁺ + Cu, o zinco passa de 0 para +2 e o cobre de +2 para 0. Dois elétrons são transferidos por átomo.</p>
      <figure class="visual-block"><figcaption>Contabilidade</figcaption><p>Oxidação: perde elétrons, NOX ↑</p><p>Redução: ganha elétrons, NOX ↓</p><p>Redutor: sofre oxidação</p><p>Oxidante: sofre redução</p></figure></section>
      <section id="balanceamento"><h2>Balanceamento por elétrons</h2>
      <p>Igualam-se os elétrons perdidos e ganhos, multiplicando as semi-reações. Em meio ácido, completam-se H⁺ e H₂O; em meio básico, usa-se OH⁻.</p>
      <p>Exemplo: Fe²⁺ → Fe³⁺ + e⁻ e MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O. Multiplicando a primeira por 5, os elétrons se igualam.</p>
      <p>O método é essencial em química analítica e no estudo de pilhas, em que as semi-reações ocorrem em compartimentos separados.</p>
      <div class="lesson-note"><strong>Transferência de elétrons em separado</strong><p>Quando a transferência ocorre em compartimentos separados, com elétrons fluindo por um fio, gera-se corrente elétrica. É a diferença entre uma reação comum e uma pilha.</p></div></section>
      <section id="exemplos"><h2>Onde aparecem</h2>
      <p>Combustão, corrosão, respiração celular, fotossíntese e funcionamento de baterias são processos de oxirredução.</p>
      <p>A corrosão do ferro envolve a oxidação do metal a Fe²⁺ e posterior formação de óxidos hidratados. A presença de água e oxigênio acelera o processo.</p>
      <p>A galvanização protege o ferro com zinco, que oxida preferencialmente, preservando a estrutura metálica.</p></section>
      <section id="aplicacao"><h2>Identificando agentes</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em 2Al + 3CuSO₄ → Al₂(SO₄)₃ + 3Cu, identifique oxidação, redução e os agentes.</h3><ol><li>Al passa de 0 para +3: oxida e perde 3 elétrons por átomo.</li><li>Cu passa de +2 para 0: reduz e ganha 2 elétrons por íon.</li><li>Al é o agente redutor.</li><li>Cu²⁺ é o agente oxidante.</li></ol><p>Balanceando por elétrons: 2 alumínios perdem 6 elétrons; 3 cátions de cobre ganham 6. A proporção 2 : 3 é exatamente a da equação.</p></div>
      <p>Em eletroquímica, essa separação em semi-reações permite prever a diferença de potencial entre dois eletrodos e projetar pilhas.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Oxidação: perde elétrons, NOX aumenta. Redução: ganha elétrons, NOX diminui. Redutor oxida; oxidante reduz. Iguale elétrons para balancear.</p></section>`,
    review: `<h2>Revisão · oxirredução</h2><ul><li>Oxidação: perda de elétrons.</li><li>Redução: ganho de elétrons.</li><li>Redutor sofre oxidação.</li><li>Oxidante sofre redução.</li><li>Elétrons transferidos devem se igualar no balanceamento.</li></ul><p><strong>Teste rápido:</strong> em Al + Cu²⁺, o alumínio é o redutor.</p>`,
    questions: [
      {question:'A oxidação envolve:',options:['ganho de elétrons','perda de elétrons','ganho de prótons','perda de oxigênio','redução do NOX'],answer:1,explanation:'Perder elétrons aumenta o NOX da espécie oxidada.'},
      {question:'O agente oxidante é a espécie que:',options:['sofre oxidação','sofre redução','não participa','perde elétrons','aumenta NOX'],answer:1,explanation:'Ao reduzir, o oxidante provoca a oxidação da outra espécie.'},
      {question:'Em Zn + Cu²⁺ → Zn²⁺ + Cu, o zinco:',options:['reduz','oxida','não muda','atua como oxidante','ganha prótons'],answer:1,explanation:'O zinco passa de NOX 0 para +2, perdendo elétrons.'},
      {question:'Para balancear uma oxirredução, é fundamental:',options:['igualar as massas','igualar o número de elétrons perdidos e ganhos','igualar os volumes','usar apenas H₂O','aquecer'],answer:1,explanation:'A conservação de elétrons determina os coeficientes das semi-reações.'},
      {question:'A corrosão do ferro é um processo de:',options:['redução do ferro','oxidação do ferro','neutralização','hidrólise','precipitação'],answer:1,explanation:'O ferro metálico perde elétrons formando íons e óxidos hidratados.'}
    ]
  },
  'quimica::Eletroquímica e Radioatividade::Pilhas Eletroquímicas': {
    intro: 'Pilhas transformam energia química em elétrica separando as semi-reações. Conhecer ânodo, cátodo e ponte salina é indispensável.',
    article: `
      <section id="estrutura"><h2>Estrutura de uma pilha</h2>
      <p>Uma pilha tem dois eletrodos imersos em soluções, ligados por um fio condutor. As semi-reações ocorrem separadas: oxidação no ânodo, redução no cátodo.</p>
      <p>Na pilha de Daniell, o zinco oxida no ânodo (Zn → Zn²⁺ + 2e⁻) e o cobre reduz no cátodo (Cu²⁺ + 2e⁻ → Cu). Os elétrons fluem do ânodo para o cátodo pelo fio.</p>
      <p>Uma ponte salina, ou uma membrana, fecha o circuito permitindo migração de íons e mantendo a eletroneutralidade das soluções.</p>
      <figure class="visual-block"><figcaption>Termos-chave</figcaption><p>Ânodo: oxidação (polo negativo)</p><p>Cátodo: redução (polo positivo)</p><p>Elétrons: ânodo → cátodo</p><p>Cátions: para o cátodo</p></figure></section>
      <section id="funcionamento"><h2>Como o circuito funciona</h2>
      <p>No eletrodo de zinco, átomos se oxidam e liberam elétrons no metal, que migram pelo fio até o eletrodo de cobre, onde reduzem os íons Cu²⁺.</p>
      <p>Com o tempo, a solução anódica acumula cátions e a catódica perde cátions. A ponte salina repõe essas cargas e mantém a corrente.</p>
      <p>Sem a ponte, o fluxo cessa rapidamente por acúmulo de carga. É o que diferencia uma pilha funcional de um par de metais imersos.</p>
      <div class="lesson-note"><strong>Ânodo é o polo negativo</strong><p>Na pilha, o ânodo (oxidação) é o polo negativo, pois libera elétrons. Na eletrólise, a convenção é invertida. Guardar essa diferença evita erros em prova.</p></div></section>
      <section id="exemplos"><h2>Pilhas do cotidiano</h2>
      <p>Pilhas alcalinas usam zinco e dióxido de manganês; baterias de chumbo-ácido, comuns em carros, usam chumbo e óxido de chumbo em ácido sulfúrico.</p>
      <p>Baterias de íons de lítio funcionam com intercalação de Li⁺ em materiais como óxidos de cobalto, oferecendo alta densidade energética.</p>
      <p>Células a combustível convertem hidrogênio e oxigênio em água, gerando eletricidade continuamente enquanto houver combustível.</p></section>
      <section id="aplicacao"><h2>Analisando uma pilha</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em uma pilha de Daniell, qual eletrodo perde massa e qual ganha?</h3><ol><li>O zinco oxida: Zn(s) → Zn²⁺ + 2e⁻.</li><li>O eletrodo de zinco perde massa (ânodo).</li><li>O cobre recebe elétrons e deposita Cu(s).</li><li>O eletrodo de cobre ganha massa (cátodo).</li></ol><p>A variação de massa é um indicativo experimental do funcionamento da pilha. Também é possível observar o azul do Cu²⁺ diminuir na solução catódica.</p></div>
      <p>Pilhas recarregáveis funcionam porque as reações são reversíveis: aplicando tensão externa, o processo se inverte e regenera os reagentes.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ânodo: oxidação e polo negativo; cátodo: redução e polo positivo. Elétrons fluem do ânodo ao cátodo. Ponte salina mantém a neutralidade e o circuito.</p></section>`,
    review: `<h2>Revisão · pilhas</h2><ul><li>Oxidação no ânodo (negativo).</li><li>Redução no cátodo (positivo).</li><li>Elétrons fluem do ânodo ao cátodo.</li><li>Ponte salina fecha o circuito.</li><li>Pilha de Daniell: Zn e Cu.</li></ul><p><strong>Teste rápido:</strong> o eletrodo de zinco perde massa; o de cobre ganha.</p>`,
    questions: [
      {question:'Em uma pilha, a oxidação ocorre no:',options:['cátodo','ânodo','eletrólito','ponte salina','fio condutor'],answer:1,explanation:'O ânodo é o eletrodo onde a espécie perde elétrons.'},
      {question:'Os elétrons fluem, no circuito externo, do:',options:['cátodo para o ânodo','ânodo para o cátodo','eletrólito para o fio','cátodo para a ponte','ânodo para a solução'],answer:1,explanation:'O ânodo libera elétrons, que migram pelo fio até o cátodo.'},
      {question:'A função da ponte salina é:',options:['produzir elétrons','manter a eletroneutralidade das soluções','aumentar a temperatura','separar os metais','gerar gás'],answer:1,explanation:'Ela permite migração iônica, equilibrando as cargas e mantendo a corrente.'},
      {question:'Na pilha de Daniell, quem sofre redução é:',options:['Zn','Cu²⁺','SO₄²⁻','a água','a ponte salina'],answer:1,explanation:'O Cu²⁺ ganha elétrons e se deposita como cobre metálico no cátodo.'},
      {question:'Na pilha, o polo positivo corresponde ao:',options:['ânodo','cátodo','eletrólito','ponte salina','fio'],answer:1,explanation:'O cátodo recebe elétrons e é o polo positivo da pilha.'}
    ]
  },
  'quimica::Eletroquímica e Radioatividade::Potencial de Redução e FEM da Pilha': {
    intro: 'Potenciais padrão de redução permitem prever quem oxida, quem reduz e qual a voltagem de uma pilha antes de montá-la.',
    article: `
      <section id="potencial"><h2>Potencial padrão de redução</h2>
      <p>Cada semi-reação tem um potencial padrão de redução (E°), medido em volts, em condições padrão: 1 mol/L, 1 atm e 25 °C.</p>
      <p>O eletrodo padrão de hidrogênio (H₂/H⁺) tem E° = 0,00 V por convenção e serve de referência para todos os demais.</p>
      <p>Quanto maior o E°, maior a tendência a ganhar elétrons e sofrer redução. Valores negativos indicam maior tendência a oxidar.</p>
      <figure class="visual-block"><figcaption>Potenciais úteis</figcaption><p>Li⁺/Li: −3,04 V</p><p>Zn²⁺/Zn: −0,76 V</p><p>H⁺/H₂: 0,00 V</p><p>Cu²⁺/Cu: +0,34 V</p><p>Ag⁺/Ag: +0,80 V</p></figure></section>
      <section id="fem"><h2>Cálculo da força eletromotriz</h2>
      <p>A fem da pilha é a diferença entre os potenciais: ΔE° = E°(cátodo) − E°(ânodo), com o cátodo sendo o de maior potencial de redução.</p>
      <p>Na pilha de Daniell: E°(Cu²⁺/Cu) = +0,34 V e E°(Zn²⁺/Zn) = −0,76 V, resultando em ΔE° = 0,34 − (−0,76) = 1,10 V.</p>
      <p>Uma pilha só funciona espontaneamente com ΔE° positivo. Se o valor calculado for negativo, a reação ocorre no sentido inverso.</p>
      <div class="lesson-note"><strong>Intensivo e extensivo</strong><p>O potencial é propriedade intensiva: não se multiplica pelo coeficiente ao balancear. Já a carga e a energia envolvidas são extensivas e dependem da quantidade de matéria.</p></div></section>
      <section id="espontaneidade"><h2>Espontaneidade e reatividade</h2>
      <p>Metais com menor E° deslocam os de maior E° de suas soluções. O zinco desloca o cobre; o cobre não desloca o zinco.</p>
      <p>Essa ordem coincide com a fila de reatividade: metais mais reativos têm potenciais de redução mais negativos.</p>
      <p>A relação com a energia livre é ΔG° = −nFE°, em que n é o número de mols de elétrons e F, a constante de Faraday (96 485 C/mol).</p></section>
      <section id="aplicacao"><h2>Prevendo uma pilha</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Monte a pilha entre Ag⁺/Ag (+0,80 V) e Zn²⁺/Zn (−0,76 V) e calcule a fem.</h3><ol><li>Cátodo: prata, por ter maior potencial.</li><li>Ânodo: zinco, que oxida.</li><li>ΔE° = 0,80 − (−0,76) = 1,56 V.</li><li>A reação espontânea é Zn + 2Ag⁺ → Zn²⁺ + 2Ag.</li></ol><p>Os coeficientes não alteram os potenciais: mesmo com 2 Ag⁺, o valor de E° da prata permanece +0,80 V. Multiplica-se apenas a carga total e a energia.</p></div>
      <p>Baterias comerciais combinam materiais com grande diferença de potencial para maximizar a voltagem e a densidade energética por célula.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>E° mede tendência à redução. ΔE° = E°cátodo − E°ânodo. Maior E° reduz. ΔE° positivo indica espontaneidade. Potencial não se multiplica por coeficientes.</p></section>`,
    review: `<h2>Revisão · potenciais</h2><ul><li>E° do H₂/H⁺ é 0,00 V.</li><li>Maior E° sofre redução.</li><li>ΔE° = E°cátodo − E°ânodo.</li><li>Daniell: 0,34 − (−0,76) = 1,10 V.</li><li>ΔG° = −nFE°.</li></ul><p><strong>Teste rápido:</strong> Ag/Zn: 0,80 − (−0,76) = 1,56 V.</p>`,
    questions: [
      {question:'O potencial padrão do eletrodo de hidrogênio é:',options:['+1,00 V','0,00 V','−0,76 V','+0,34 V','−3,04 V'],answer:1,explanation:'Por convenção, o eletrodo padrão de hidrogênio tem potencial zero.'},
      {question:'Em uma pilha, o cátodo é o eletrodo de:',options:['menor potencial de redução','maior potencial de redução','potencial nulo','maior massa','menor área'],answer:1,explanation:'O maior potencial de redução indica maior tendência a ganhar elétrons.'},
      {question:'Para Cu (+0,34 V) e Zn (−0,76 V), a fem da pilha é:',options:['0,42 V','1,10 V','−1,10 V','0,34 V','−0,42 V'],answer:1,explanation:'ΔE° = 0,34 − (−0,76) = 1,10 V.'},
      {question:'Uma pilha é espontânea quando ΔE° é:',options:['negativo','zero','positivo','igual a 1','indiferente'],answer:2,explanation:'ΔE° positivo corresponde a ΔG° negativo, ou seja, processo espontâneo.'},
      {question:'Ao balancear uma semi-reação com coeficiente 2, o potencial E°:',options:['dobra','cai à metade','não se altera','troca de sinal','zera'],answer:2,explanation:'O potencial é propriedade intensiva e não depende da quantidade de matéria.'}
    ]
  },
  'quimica::Eletroquímica e Radioatividade::Eletrólise': {
    intro: 'Na eletrólise, a corrente elétrica força uma reação não espontânea. É o processo por trás da obtenção de metais, do cromado e da água sanitária.',
    article: `
      <section id="conceito"><h2>Eletrólise e eletrólise ígnea</h2>
      <p>Eletrólise é a decomposição de uma substância pela passagem de corrente elétrica, usando energia externa para forçar uma reação não espontânea.</p>
      <p>Pode ocorrer com a substância fundida (eletrólise ígnea) ou em solução aquosa. Na ígnea, não há água para competir nas semi-reações, o que simplifica os produtos.</p>
      <p>A eletrólise ígnea do NaCl produz sódio metálico e cloro gasoso: 2NaCl → 2Na + Cl₂. Foi o método que permitiu obter sódio em escala.</p>
      <figure class="visual-block"><figcaption>Convenções na eletrólise</figcaption><p>Ânodo: oxidação (polo positivo)</p><p>Cátodo: redução (polo negativo)</p><p>Elétrons saem do ânodo para a fonte</p><p>Cátions migram para o cátodo</p></figure></section>
      <section id="aquosa"><h2>Eletrólise em solução aquosa</h2>
      <p>Em solução de NaCl, competem água e íons. No cátodo, a água reduz mais facilmente que o Na⁺: 2H₂O + 2e⁻ → H₂ + 2OH⁻. No ânodo, o Cl⁻ oxida: 2Cl⁻ → Cl₂ + 2e⁻.</p>
      <p>O resultado é hidrogênio, cloro e hidróxido de sódio em solução — a base da produção de soda e cloro (processo cloro-álcali).</p>
      <p>Em solução de sulfato de cobre com eletrodos inertes, deposita-se cobre no cátodo e libera-se oxigênio no ânodo, consumindo água e acidificando o meio.</p>
      <div class="lesson-note"><strong>Eletrodos ativos</strong><p>Se o ânodo é metálico e oxidável, ele próprio se dissolve em vez de oxidar a água. É a base da galvanoplastia e do polimento eletrolítico.</p></div></section>
      <section id="aplicacoes"><h2>Aplicações industriais</h2>
      <p>Metais como alumínio são obtidos por eletrólise do óxido fundido (processo Hall-Héroult), com consumo intenso de energia elétrica.</p>
      <p>A galvanoplastia deposita camadas de metal para proteção e estética: cromagem, niquelagem e douramento. A peça é o cátodo, e o metal a depositar, o ânodo.</p>
      <p>A eletrólise da salmoura produz cloro e soda cáustica; a da água gera hidrogênio e oxigênio; a de soluções de cloreto produz água sanitária.</p></section>
      <section id="aplicacao"><h2>Analisando uma eletrólise</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Na eletrólise ígnea de 2 mols de NaCl, quais as quantidades de Na e Cl₂ obtidas?</h3><ol><li>Equação: 2NaCl → 2Na + Cl₂.</li><li>2 mols de NaCl produzem 2 mols de Na.</li><li>Produzem 1 mol de Cl₂.</li><li>Massas: 46 g de Na e 71 g de Cl₂.</li></ol><p>A proporção vem da estequiometria, e a carga necessária é calculada pelas leis de Faraday. Em processos industriais, o custo energético é o fator dominante.</p></div>
      <p>A eletrólise também é usada no tratamento de efluentes, na recuperação de metais e na produção de hidrogênio verde a partir da água.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Eletrólise: corrente força reação não espontânea. Ânodo oxida (positivo), cátodo reduz (negativo). Em solução aquosa, a água compete. Aplicações: metais, galvanoplastia, cloro-soda.</p></section>`,
    review: `<h2>Revisão · eletrólise</h2><ul><li>Processo não espontâneo, forçado por corrente.</li><li>Ígnea: sem água; aquosa: água compete.</li><li>Ânodo: oxidação; cátodo: redução.</li><li>NaCl ígneo: Na e Cl₂.</li><li>Galvanoplastia usa a peça como cátodo.</li></ul><p><strong>Teste rápido:</strong> 2NaCl → 2Na + Cl₂ em eletrólise ígnea.</p>`,
    questions: [
      {question:'A eletrólise é um processo:',options:['espontâneo','não espontâneo forçado por corrente','exclusivamente biológico','sem transferência de elétrons','térmico'],answer:1,explanation:'É necessário fornecer energia elétrica para que a reação ocorra.'},
      {question:'Na eletrólise, o cátodo é o polo:',options:['positivo, onde ocorre oxidação','negativo, onde ocorre redução','positivo, onde ocorre redução','negativo, onde ocorre oxidação','neutro'],answer:1,explanation:'Na eletrólise, o cátodo é negativo e nele ocorre a redução.'},
      {question:'Na eletrólise ígnea do NaCl, os produtos são:',options:['H₂ e O₂','Na e Cl₂','NaOH e H₂','Na e O₂','Cl₂ e H₂O'],answer:1,explanation:'Sem água, o sódio é reduzido no cátodo e o cloreto oxidado no ânodo.'},
      {question:'Na eletrólise aquosa de NaCl, no cátodo forma-se:',options:['sódio metálico','hidrogênio','cloro','oxigênio','NaOH sólido'],answer:1,explanation:'A água se reduz mais facilmente que o íon sódio, liberando H₂.'},
      {question:'A galvanoplastia usa a peça a ser revestida como:',options:['ânodo','cátodo','eletrólito','fonte','membrana'],answer:1,explanation:'No cátodo ocorre a redução dos íons metálicos, que se depositam sobre a peça.'}
    ]
  },
  'quimica::Eletroquímica e Radioatividade::Leis de Faraday': {
    intro: 'As leis de Faraday relacionam a quantidade de carga elétrica com a massa de substância transformada na eletrólise.',
    article: `
      <section id="primeira"><h2>Primeira lei de Faraday</h2>
      <p>A massa de substância depositada ou liberada em um eletrodo é proporcional à quantidade de carga elétrica que atravessa o circuito: m = k·Q.</p>
      <p>A carga é o produto da corrente pelo tempo: Q = i·t, com i em ampères e t em segundos, resultando em coulombs.</p>
      <p>A constante de proporcionalidade relaciona a massa molar e o número de elétrons envolvidos: m = (M·Q)/(n·F), com F = 96 485 C/mol.</p>
      <figure class="visual-block"><figcaption>Fórmulas</figcaption><p>Q = i · t</p><p>m = (M · Q) / (n · F)</p><p>F = 96 485 C/mol</p><p>1 mol de elétrons = 96 485 C</p></figure></section>
      <section id="segunda"><h2>Segunda lei de Faraday</h2>
      <p>Para a mesma carga, as massas depositadas de diferentes substâncias são proporcionais às suas massas molares divididas pelo número de elétrons envolvidos.</p>
      <p>A razão M/n é o equivalente-grama. Assim, 96 485 C depositam 1 equivalente-grama de qualquer espécie.</p>
      <p>Isso permite comparar células eletrolíticas em série, em que a mesma corrente passa por todas.</p>
      <div class="lesson-note"><strong>Rendimento de corrente</strong><p>Em processos reais, parte da carga pode ser consumida em reações paralelas, como a produção de hidrogênio. O rendimento de corrente compara a massa obtida com a prevista.</p></div></section>
      <section id="calculo"><h2>Cálculos eletrolíticos</h2>
      <p>Para depositar prata (M = 108 g/mol, n = 1) com 1 A por 1 000 s: Q = 1 000 C; m = 108 × 1 000/96 485 ≈ 1,12 g.</p>
      <p>Para cobre (M = 63,5 g/mol, n = 2): a mesma carga deposita cerca de 0,33 g, pois são necessários dois elétrons por átomo.</p>
      <p>Para liberar 1 mol de H₂ (2 g) são necessários 2 mols de elétrons, ou 192 970 C.</p></section>
      <section id="aplicacao"><h2>Aplicando Faraday</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma corrente de 5 A passa por uma solução de CuSO₄ por 1 930 s. Qual a massa de cobre depositada? (M = 63,5; n = 2)</h3><ol><li>Q = 5 × 1 930 = 9 650 C.</li><li>m = (63,5 × 9 650)/(2 × 96 485).</li><li>m ≈ 612 775/192 970.</li><li>m ≈ 3,18 g de cobre.</li></ol><p>Note que 9 650 C correspondem a 0,1 mol de elétrons, o que deposita 0,05 mol de Cu — exatamente 3,18 g. Conferir por mols é uma boa forma de validar.</p></div>
      <p>Faraday também é usado no controle de processos de niquelagem e cromagem, garantindo espessura uniforme e economia de material.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Q = i·t. m = M·Q/(n·F). F = 96 485 C/mol. 96 485 C depositam 1 equivalente-grama. Mesma carga, massas proporcionais a M/n.</p></section>`,
    review: `<h2>Revisão · Faraday</h2><ul><li>massa proporcional à carga.</li><li>Q = i × t.</li><li>m = M·Q/(n·F).</li><li>F = 96 485 C/mol.</li><li>5 A por 1 930 s depositam 3,18 g de Cu.</li></ul><p><strong>Teste rápido:</strong> 1 000 C depositam cerca de 1,12 g de prata.</p>`,
    questions: [
      {question:'A primeira lei de Faraday afirma que a massa depositada é proporcional:',options:['à temperatura','à carga elétrica','ao volume','à pressão','à área do eletrodo'],answer:1,explanation:'Quanto maior a carga que passa, maior a massa transformada.'},
      {question:'A carga elétrica é calculada por:',options:['Q = i/t','Q = i·t','Q = t/i','Q = i²','Q = F·i'],answer:1,explanation:'Carga é corrente multiplicada pelo tempo, com t em segundos.'},
      {question:'O valor da constante de Faraday é aproximadamente:',options:['96 485 C/mol','22,4 C/mol','1 000 C/mol','6,02 × 10²³ C/mol','8,314 C/mol'],answer:0,explanation:'Um mol de elétrons corresponde a 96 485 coulombs.'},
      {question:'Para depositar 1 mol de cobre (n = 2), são necessários:',options:['1 mol de elétrons','2 mols de elétrons','0,5 mol de elétrons','96 485 C','1 C'],answer:1,explanation:'Cada íon Cu²⁺ recebe dois elétrons, então 1 mol de cobre exige 2 mols de elétrons.'},
      {question:'Com a mesma carga, a massa depositada de diferentes metais é proporcional a:',options:['M × n','M/n','n/M','1/M','n'],answer:1,explanation:'A razão massa molar por número de elétrons é o equivalente-grama.'}
    ]
  },
  'quimica::Eletroquímica e Radioatividade::Aplicações (eletroquímica)': {
    intro: 'Da bateria do celular à proteção de tubulações, a eletroquímica sustenta tecnologias do dia a dia e decisões ambientais importantes.',
    article: `
      <section id="baterias"><h2>Baterias e acumuladores</h2>
      <p>Baterias de íons de lítio dominam eletrônicos portáteis e veículos elétricos por sua alta densidade energética e baixa taxa de autodescarga.</p>
      <p>Na descarga, o lítio migra do ânodo (grafita) para o cátodo (óxido metálico). Na recarga, a corrente externa inverte o fluxo.</p>
      <p>Baterias de chumbo-ácido ainda equipam a maioria dos veículos a combustão, por custo baixo e capacidade de fornecer alta corrente na partida.</p>
      <figure class="visual-block"><figcaption>Aplicações</figcaption><p>Baterias e pilhas</p><p>Galvanização e cromagem</p><p>Proteção catódica</p><p>Tratamento de efluentes e hidrogênio</p></figure></section>
      <section id="corrosao"><h2>Proteção contra corrosão</h2>
      <p>A galvanização reveste o aço com zinco, que tem potencial de redução menor e oxida primeiro, protegendo o ferro mesmo em pontos de falha do revestimento.</p>
      <p>A proteção catódica usa ânodos de sacrifício, como magnésio, em tubulações enterradas e cascos de navios.</p>
      <p>Já a pintura e o uso de inibidores reduzem o contato com água e oxigênio, retardando a corrosão sem atuar eletroquimicamente.</p>
      <div class="lesson-note"><strong>Metais e ambiente</strong><p>Rejeitos de baterias contêm metais pesados e eletrólitos. A logística reversa e a reciclagem evitam contaminação do solo e da água e recuperam materiais valiosos.</p></div></section>
      <section id="industria"><h2>Indústria e ambiente</h2>
      <p>A eletrólise produz cloro e soda, alumínio, hidrogênio e metais refinados. O consumo energético é elevado, o que torna a matriz elétrica limpa um diferencial.</p>
      <p>Na remoção de poluentes, processos eletroquímicos oxidam compostos orgânicos e recuperam metais de efluentes galvânicos.</p>
      <p>Células a combustível de hidrogênio oferecem alta eficiência e emissão de apenas água, sendo estudadas para transporte pesado e geração estacionária.</p></section>
      <section id="aplicacao"><h2>Analisando aplicações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que o zinco protege o ferro na galvanização, mesmo com o revestimento riscado?</h3><ol><li>E° do Zn²⁺/Zn = −0,76 V; do Fe²⁺/Fe = −0,44 V.</li><li>O zinco tem potencial menor e oxida antes.</li><li>Ele atua como ânodo de sacrifício.</li><li>O ferro permanece catódico e protegido.</li></ol><p>Se o revestimento fosse de estanho, cujo potencial é maior que o do ferro, um risco aceleraria a corrosão do ferro. A escolha do metal depende da posição na série eletroquímica.</p></div>
      <p>Em projetos de engenharia, a seleção de materiais e revestimentos considera potenciais de eletrodo, agressividade do meio e vida útil esperada.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Baterias: energia química em elétrica, recarregáveis invertem o processo. Zinco protege ferro por ser mais reativo (ânodo de sacrifício). Eletrólise industrial: cloro, alumínio, hidrogênio.</p></section>`,
    review: `<h2>Revisão · aplicações</h2><ul><li>Lítio: alta densidade energética.</li><li>Chumbo-ácido: partida de veículos.</li><li>Zinco protege ferro por ser mais reativo.</li><li>Eletrólise produz cloro, alumínio e hidrogênio.</li><li>Baterias exigem logística reversa.</li></ul><p><strong>Teste rápido:</strong> Zn (−0,76 V) oxida antes do Fe (−0,44 V).</p>`,
    questions: [
      {question:'Na galvanização, o metal que protege o ferro é:',options:['cobre','estanho','zinco','prata','ouro'],answer:2,explanation:'O zinco tem menor potencial de redução e oxida preferencialmente, atuando como ânodo de sacrifício.'},
      {question:'A proteção catódica com ânodos de sacrifício baseia-se em:',options:['isolar o metal','usar metal mais reativo que oxida primeiro','pintar a superfície','aquecer o metal','usar corrente alternada'],answer:1,explanation:'O metal mais reativo se oxida no lugar do material protegido.'},
      {question:'Baterias de íons de lítio são preferidas em veículos elétricos por:',options:['baixo custo apenas','alta densidade energética','não serem recarregáveis','usarem chumbo','produzirem CO₂'],answer:1,explanation:'Armazenam mais energia por massa, o que reduz peso e aumenta autonomia.'},
      {question:'Reciclar baterias é importante principalmente para:',options:['aumentar a voltagem','evitar contaminação e recuperar metais','reduzir a corrente','mudar o potencial padrão','produzir hidrogênio'],answer:1,explanation:'Metais pesados e eletrólitos podem contaminar o ambiente, e a recuperação reduz a demanda por mineração.'},
      {question:'Células a combustível de hidrogênio têm como principal emissão:',options:['CO₂','SO₂','água','NOx','fuligem'],answer:2,explanation:'A reação entre hidrogênio e oxigênio gera apenas água como produto.'}
    ]
  }
};
