// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaCinetica = {
  'quimica::Termoquímica, Cinética e Equilíbrio::Velocidade de Reação': {
    intro: 'Cinética estuda a rapidez das reações. Medir velocidade é acompanhar o consumo de reagentes ou a formação de produtos ao longo do tempo.',
    article: `
      <section id="conceito"><h2>Definição de velocidade</h2>
      <p>Velocidade de reação é a variação da concentração de um participante por unidade de tempo: v = Δ[ ]/Δt. Como reagentes diminuem, usa-se o módulo ou o sinal negativo.</p>
      <p>Os coeficientes da equação afetam a comparação: em 2H₂ + O₂ → 2H₂O, o hidrogênio é consumido duas vezes mais rápido que o oxigênio, e a água se forma na mesma taxa do consumo de H₂.</p>
      <p>Costuma-se expressar a velocidade média em mol/(L·s) ou mol/(L·min), conforme a duração do experimento.</p>
      <figure class="visual-block"><figcaption>Formas de medir</figcaption><p>Consumo de reagente ao longo do tempo</p><p>Formação de produto</p><p>Variação de pressão (gases)</p><p>Variação de massa, cor ou condutividade</p></figure></section>
      <section id="media"><h2>Velocidade média e instantânea</h2>
      <p>A velocidade média usa o intervalo total: se a concentração de um reagente caiu de 1,0 para 0,4 mol/L em 30 s, v = 0,6/30 = 0,02 mol/(L·s).</p>
      <p>A velocidade instantânea é obtida pela inclinação da tangente à curva de concentração versus tempo em um instante específico, ou experimentalmente por métodos contínuos.</p>
      <p>Na maioria das reações, a velocidade diminui com o tempo porque a concentração dos reagentes cai. Por isso a média não representa o início nem o fim.</p>
      <div class="lesson-note"><strong>Unidades coerentes</strong><p>Se o tempo estiver em minutos e a concentração em mol/L, a velocidade sai em mol/(L·min). Converta antes de comparar resultados de experimentos diferentes.</p></div></section>
      <section id="teoria"><h2>Teoria das colisões</h2>
      <p>Para reagir, as partículas precisam colidir com orientação adequada e energia suficiente. Apenas uma fração das colisões é eficaz.</p>
      <p>Aumentar a concentração eleva o número de colisões por unidade de tempo; aumentar a temperatura eleva a fração de colisões com energia suficiente.</p>
      <p>A velocidade é proporcional à frequência de colisões eficazes, o que conecta a medida macroscópica ao comportamento das partículas.</p></section>
      <section id="aplicacao"><h2>Calculando velocidades</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em 2H₂ + O₂ → 2H₂O, o O₂ cai de 0,50 para 0,30 mol/L em 10 s. Qual a velocidade em relação ao O₂ e ao H₂?</h3><ol><li>Δ[O₂] = 0,20 mol/L em 10 s.</li><li>v(O₂) = 0,20/10 = 0,02 mol/(L·s).</li><li>Pela proporção 2 : 1, o H₂ é consumido ao dobro.</li><li>v(H₂) = 0,04 mol/(L·s); v(H₂O) = 0,04 mol/(L·s).</li></ol><p>A água se forma na mesma taxa em que o hidrogênio é consumido, pois ambos têm coeficiente 2. Já o oxigênio, coeficiente 1, é consumido na metade da taxa.</p></div>
      <p>Em processos industriais, medir velocidade permite otimizar reatores: quanto mais rápido o processo, menor o tempo de residência necessário.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>v = Δ[ ]/Δt, geralmente em mol/(L·s). Ajuste pela estequiometria ao comparar espécies. Velocidade instantânea é a tangente. Depende de colisões eficazes.</p></section>`,
    review: `<h2>Revisão · velocidade</h2><ul><li>v = variação de concentração por tempo.</li><li>Unidade comum: mol/(L·s).</li><li>Compare espécies usando os coeficientes.</li><li>Velocidade cai com o tempo.</li><li>Só colisões eficazes geram produtos.</li></ul><p><strong>Teste rápido:</strong> v(O₂) = 0,02 mol/(L·s) implica v(H₂) = 0,04.</p>`,
    questions: [
      {question:'A velocidade de uma reação é expressa como:',options:['produto de concentrações','variação de concentração por tempo','razão massa/volume','soma de mols','temperatura por mol'],answer:1,explanation:'Mede-se pela variação da concentração de reagente ou produto na unidade de tempo.'},
      {question:'Em 2H₂ + O₂ → 2H₂O, se v(O₂) = 0,02 mol/(L·s), então v(H₂) é:',options:['0,01','0,02','0,04','0,08','0,10'],answer:2,explanation:'O coeficiente do H₂ é o dobro do O₂, então sua velocidade de consumo também é o dobro.'},
      {question:'A velocidade instantânea é obtida pela:',options:['média do experimento','inclinação da tangente à curva','soma das concentrações','diferença de massas','temperatura final'],answer:1,explanation:'A tangente à curva concentração-tempo em um instante fornece a velocidade naquele momento.'},
      {question:'Segundo a teoria das colisões, uma colisão gera produtos quando:',options:['ocorre entre quaisquer partículas','tem orientação adequada e energia suficiente','ocorre em alta pressão sempre','envolve catalisador','ocorre no escuro'],answer:1,explanation:'Apenas colisões com geometria favorável e energia mínima são eficazes.'},
      {question:'Geralmente, a velocidade de uma reação ao longo do tempo:',options:['aumenta','diminui','permanece constante','zera','dobra'],answer:1,explanation:'Com o consumo dos reagentes, a frequência de colisões eficazes cai.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Fatores que Afetam a Velocidade': {
    intro: 'Concentração, temperatura, superfície de contato, pressão e catalisador alteram a rapidez de uma reação. Saber como cada um age evita confusões em provas.',
    article: `
      <section id="concentracao"><h2>Concentração dos reagentes</h2>
      <p>Quanto maior a concentração, mais partículas por unidade de volume e maior a frequência de colisões. A velocidade cresce, em geral, com a concentração.</p>
      <p>Em sistemas gasosos, aumentar a pressão equivale a aumentar a concentração, com efeito semelhante sobre a velocidade.</p>
      <p>Reações com substâncias em excesso podem ter velocidade pouco sensível à variação desse reagente, o que se reflete na ordem da reação.</p>
      <figure class="visual-block"><figcaption>Cinco fatores</figcaption><p>Concentração ↑ → velocidade ↑</p><p>Temperatura ↑ → velocidade ↑</p><p>Superfície de contato ↑ → velocidade ↑</p><p>Catalisador → reduz energia de ativação</p></figure></section>
      <section id="temperatura"><h2>Temperatura</h2>
      <p>O aumento de temperatura eleva a energia cinética média das partículas e, com isso, a fração de colisões com energia superior à de ativação.</p>
      <p>Uma regra empírica diz que, perto da temperatura ambiente, a velocidade aproximadamente dobra a cada 10 °C de aumento. O efeito é exponencial, descrito pela equação de Arrhenius.</p>
      <p>Por isso alimentos são refrigerados: a baixa temperatura retarda as reações de degradação e o crescimento microbiano.</p>
      <div class="lesson-note"><strong>Temperatura não é calor</strong><p>Temperatura é a medida da energia cinética média; calor é energia em trânsito. Aquecer aumenta a temperatura do sistema e, com ela, a velocidade.</p></div></section>
      <section id="superficie"><h2>Superfície de contato e estado físico</h2>
      <p>Quanto menor o tamanho das partículas, maior a área exposta e mais rápida a reação. Pó de ferro queima mais rápido que uma barra; comprimidos efervescentes dissolvem mais rápido triturados.</p>
      <p>O estado físico também importa: reações entre gases e em solução são mais rápidas que entre sólidos, pois as partículas têm mobilidade.</p>
      <p>Agitação renova a superfície de contato e dispersa reagentes, aumentando a velocidade em sistemas heterogêneos.</p></section>
      <section id="aplicacao"><h2>Prevendo efeitos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Explique o efeito sobre a velocidade ao: (a) aquecer; (b) triturar um sólido; (c) diluir um reagente; (d) adicionar catalisador.</h3><ol><li>(a) Aquecer aumenta a fração de colisões eficazes: velocidade maior.</li><li>(b) Triturar amplia a superfície de contato: velocidade maior.</li><li>(c) Diluir reduz a concentração: velocidade menor.</li><li>(d) O catalisador reduz a energia de ativação: velocidade maior.</li></ol><p>Note que diluir diminui a velocidade enquanto os outros fatores a aumentam. Guardar alimentos em recipiente fechado reduz a concentração de O₂ disponível, retardando a oxidação.</p></div>
      <p>Na indústria, esses fatores são ajustados em conjunção: temperatura e pressão elevadas aceleram processos, mas exigem reatores mais resistentes e maior consumo energético.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Aceleram: ↑concentração, ↑temperatura, ↑superfície de contato, ↑pressão (gases), catalisador. Diluir retarda. Temperatura tem efeito exponencial.</p></section>`,
    review: `<h2>Revisão · fatores</h2><ul><li>↑ concentração → ↑ velocidade.</li><li>↑ temperatura → ↑ velocidade (exponencial).</li><li>↑ superfície de contato → ↑ velocidade.</li><li>Diluir reduz a velocidade.</li><li>Catalisador reduz a energia de ativação.</li></ul><p><strong>Teste rápido:</strong> aquecer e triturar aceleram; diluir retarda.</p>`,
    questions: [
      {question:'Aumentar a concentração dos reagentes geralmente:',options:['diminui a velocidade','aumenta a velocidade','não altera','inverte a reação','muda o ΔH'],answer:1,explanation:'Mais partículas por volume aumentam a frequência de colisões eficazes.'},
      {question:'Elevar a temperatura provoca:',options:['menos colisões','mais colisões com energia suficiente','nenhum efeito','redução do ΔH','mudança de catalisador'],answer:1,explanation:'A fração de colisões com energia acima da ativação cresce com a temperatura.'},
      {question:'Triturar um reagente sólido acelera a reação porque:',options:['aumenta a superfície de contato','reduz a massa','muda o produto','reduz a temperatura','aumenta a energia de ativação'],answer:0,explanation:'A maior área exposta permite mais colisões por unidade de tempo.'},
      {question:'Diluir uma solução reagente tende a:',options:['acelerar a reação','retardar a reação','não alterar','mudar o produto','elevar a temperatura'],answer:1,explanation:'A menor concentração reduz a frequência de colisões e a velocidade.'},
      {question:'Comprimir um sistema gasoso sem variar a temperatura:',options:['aumenta a concentração e a velocidade','diminui a velocidade','não afeta a velocidade','muda a estequiometria','impede a reação'],answer:0,explanation:'Com volume menor, a concentração em mol/L aumenta, elevando a velocidade.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Energia de Ativação': {
    intro: 'A energia de ativação é a barreira que separa reagentes e produtos. Entender seu papel explica por que reações favoráveis podem demorar séculos.',
    article: `
      <section id="conceito"><h2>Barreira energética</h2>
      <p>Energia de ativação (Ea) é a energia mínima que as partículas devem possuir para que a colisão resulte em transformação química. Corresponde ao topo do perfil de energia.</p>
      <p>Mesmo em reações exotérmicas, há uma barreira: as ligações dos reagentes precisam ser rompidas antes que as dos produtos se formem.</p>
      <p>A mistura de hidrogênio e oxigênio é estável à temperatura ambiente, embora a reação seja muito exotérmica. Uma faísca fornece a energia inicial, e o calor liberado sustenta a propagação.</p>
      <figure class="visual-block"><figcaption>Relações com Ea</figcaption><p>Ea alta → reação lenta</p><p>Ea baixa → reação rápida</p><p>Catalisador reduz Ea</p><p>ΔH não depende de Ea</p></figure></section>
      <section id="arrhenius"><h2>Equação de Arrhenius</h2>
      <p>A constante de velocidade depende da temperatura e da energia de ativação: k = A·e^(−Ea/RT). A é o fator pré-exponencial, ligado à frequência de colisões e à orientação.</p>
      <p>Linearizando com logaritmo, obtém-se ln k = ln A − Ea/(RT). Um gráfico de ln k contra 1/T é uma reta cuja inclinação permite calcular Ea.</p>
      <p>Por isso, aumentos pequenos de temperatura podem acelerar muito reações com Ea elevada: o efeito é exponencial, não linear.</p>
      <div class="lesson-note"><strong>Ea e espontaneidade</strong><p>Uma reação energeticamente favorável (ΔG negativo) pode ser cineticamente lenta se Ea for grande. Termodinâmica diz se ocorre; cinética diz com que rapidez.</p></div></section>
      <section id="comparacao"><h2>Comparando reações</h2>
      <p>Reações iônicas em solução costumam ter Ea muito baixa e ocorrem quase instantaneamente, como a precipitação de AgCl.</p>
      <p>Reações que rompem muitas ligações covalentes, como a combustão de hidrocarbonetos, têm Ea alta e exigem ignição.</p>
      <p>O corpo controla Ea com enzimas: sem catalisadores biológicos, reações metabólicas seriam lentas demais para sustentar a vida.</p></section>
      <section id="aplicacao"><h2>Aplicando o conceito</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Duas reações têm ΔH = −100 kJ. A primeira tem Ea = 40 kJ e a segunda, Ea = 200 kJ. Qual é mais rápida à mesma temperatura?</h3><ol><li>A velocidade depende de Ea, não de ΔH.</li><li>Ea = 40 kJ representa barreira menor.</li><li>A primeira reação é mais rápida.</li><li>Ambas liberam a mesma energia total.</li></ol><p>O exemplo mostra que favorabilidade termodinâmica e rapidez são independentes. Uma reação pode liberar muita energia e ainda ser lenta por causa da barreira.</p></div>
      <p>Na indústria, conhecer Ea orienta a escolha de temperatura de operação e a necessidade de catalisadores para viabilizar processos em tempo útil.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ea é a energia mínima para reagir. Ea alta = lenta; Ea baixa = rápida. k = A·e^(−Ea/RT). Catalisador reduz Ea. ΔH e Ea são independentes.</p></section>`,
    review: `<h2>Revisão · energia de ativação</h2><ul><li>Energia mínima para a colisão ser eficaz.</li><li>Ea alta torna a reação lenta.</li><li>k = A·e^(−Ea/RT).</li><li>Aumento de T acelera exponencialmente.</li><li>Ea não altera ΔH.</li></ul><p><strong>Teste rápido:</strong> com mesmo ΔH, a reação de menor Ea é mais rápida.</p>`,
    questions: [
      {question:'Energia de ativação é:',options:['a energia liberada na reação','a energia mínima para que a colisão seja eficaz','a entalpia dos produtos','o calor específico','a energia de ligação média'],answer:1,explanation:'É a barreira que as partículas precisam superar para reagir.'},
      {question:'Quanto maior a energia de ativação, a reação tende a ser:',options:['mais rápida','mais lenta','independente','explosiva','reversível'],answer:1,explanation:'Uma barreira maior reduz a fração de colisões com energia suficiente.'},
      {question:'Um catalisador atua:',options:['aumentando ΔH','reduzindo a energia de ativação','aumentando a massa','mudando os produtos','consumindo reagentes'],answer:1,explanation:'Ele oferece um caminho alternativo com barreira menor, sem alterar o balanço energético.'},
      {question:'A equação de Arrhenius relaciona k com:',options:['temperatura e energia de ativação','massa e volume','pH e pOH','pressão e densidade','entalpia e entropia'],answer:0,explanation:'k = A·e^(−Ea/RT) mostra dependência exponencial com T e Ea.'},
      {question:'Uma reação com ΔH muito negativo pode ser lenta porque:',options:['tem Ea elevada','tem Ea nula','não tem produtos','é reversível','não tem reagentes'],answer:0,explanation:'A favorabilidade energética não garante rapidez; a barreira cinética pode ser grande.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Gráficos de Perfil de Reação': {
    intro: 'O perfil de reação mostra a energia ao longo do caminho. Com ele, identifica-se Ea, ΔH e o efeito de catalisadores sem fazer contas.',
    article: `
      <section id="leitura"><h2>Como ler o perfil</h2>
      <p>No eixo vertical está a energia (ou entalpia) e no horizontal, o progresso da reação. A curva sobe até um máximo e desce até os produtos.</p>
      <p>A altura do máximo em relação aos reagentes é a energia de ativação. A diferença entre produtos e reagentes é o ΔH.</p>
      <p>Reações em etapas apresentam vários picos; o mais alto corresponde à etapa determinante da velocidade, a mais lenta do mecanismo.</p>
      <figure class="visual-block"><figcaption>Elementos do perfil</figcaption><p>Máximo: estado de transição</p><p>Subida: Ea direta</p><p>Produtos acima ou abaixo: sinal de ΔH</p><p>Vale intermediário: intermediário de reação</p></figure></section>
      <section id="estado"><h2>Estado de transição</h2>
      <p>No topo da curva está o complexo ativado, ou estado de transição: uma configuração instável em que ligações estão se rompendo e se formando ao mesmo tempo.</p>
      <p>Ele não é um intermediário isolável, pois existe por frações de segundo e corresponde ao ponto de máxima energia do caminho.</p>
      <p>Intermediários, ao contrário, ocupam vales entre picos e podem, em alguns casos, ser detectados por técnicas rápidas.</p>
      <div class="lesson-note"><strong>Dois sentidos</strong><p>A curva descreve o caminho direto e o inverso. A Ea inversa é a diferença entre o máximo e os produtos. A soma da diferença entre as duas Ea resulta no ΔH.</p></div></section>
      <section id="catalisador"><h2>Efeito do catalisador no gráfico</h2>
      <p>Com catalisador, o pico é mais baixo, mas os níveis de reagentes e produtos não mudam. Portanto, Ea diminui e ΔH permanece igual.</p>
      <p>Isso explica por que o catalisador acelera tanto a reação direta quanto a inversa, sem deslocar o equilíbrio — apenas faz o sistema chegar antes a ele.</p>
      <p>Em gráficos com várias etapas, o catalisador pode alterar o mecanismo, introduzindo um caminho com picos menores.</p></section>
      <section id="aplicacao"><h2>Interpretando um perfil</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em um perfil, reagentes em 50 kJ, máximo em 130 kJ e produtos em 20 kJ. Determine Ea direta, Ea inversa e ΔH.</h3><ol><li>Ea direta = 130 − 50 = 80 kJ.</li><li>Ea inversa = 130 − 20 = 110 kJ.</li><li>ΔH = 20 − 50 = −30 kJ.</li><li>Reação exotérmica, com barreira maior no sentido inverso.</li></ol><p>Note que Ea inversa é maior que a direta, coerente com um processo exotérmico: o caminho de volta exige mais energia.</p></div>
      <p>Perfis de reação são centrais em catálise industrial, no estudo de mecanismos enzimáticos e na avaliação de explosivos e combustíveis.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Pico = estado de transição. Altura em relação aos reagentes = Ea direta. ΔH = produtos − reagentes. Catalisador baixa o pico e não muda ΔH.</p></section>`,
    review: `<h2>Revisão · perfil de reação</h2><ul><li>Pico indica estado de transição.</li><li>Ea direta: máximo − reagentes.</li><li>ΔH: produtos − reagentes.</li><li>Etapa mais lenta tem o maior pico.</li><li>Catalisador baixa o pico sem alterar ΔH.</li></ul><p><strong>Teste rápido:</strong> 50 → 130 → 20 kJ: Ea direta 80, inversa 110, ΔH −30.</p>`,
    questions: [
      {question:'No perfil de reação, o ponto de máxima energia corresponde ao:',options:['intermediário','estado de transição','produto','catalisador','reagente'],answer:1,explanation:'É o complexo ativado, configuração instável de máxima energia no caminho.'},
      {question:'A energia de ativação direta é medida entre:',options:['reagentes e produtos','reagentes e o máximo','produtos e o máximo','dois intermediários','dois máximos'],answer:1,explanation:'É a altura do pico em relação ao nível dos reagentes.'},
      {question:'Com reagentes em 100 kJ, máximo em 180 kJ e produtos em 60 kJ, o ΔH é:',options:['−40 kJ','+40 kJ','−80 kJ','+80 kJ','−120 kJ'],answer:0,explanation:'ΔH = 60 − 100 = −40 kJ, reação exotérmica.'},
      {question:'Ao adicionar catalisador, o perfil mostra:',options:['pico mais alto','pico mais baixo, com ΔH igual','produtos mais energéticos','reagentes mais energéticos','desaparecimento do pico'],answer:1,explanation:'O catalisador reduz a barreira sem alterar os níveis inicial e final.'},
      {question:'Em um mecanismo com várias etapas, a etapa determinante é a que tem:',options:['menor pico','maior pico','mais produtos','mais reagentes','catalisador'],answer:1,explanation:'A etapa com maior barreira energética é a mais lenta e limita a velocidade global.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Catalisadores': {
    intro: 'Catalisadores aceleram reações sem serem consumidos. Eles sustentam da produção de amônia à digestão dos alimentos, e são a base de grande parte da indústria química.',
    article: `
      <section id="conceito"><h2>O que é um catalisador</h2>
      <p>Catalisador é a substância que aumenta a velocidade de uma reação sem ser consumida nela. Ele participa do mecanismo, mas é regenerado ao final.</p>
      <p>Age reduzindo a energia de ativação, oferecendo um caminho alternativo. Não altera ΔH nem a posição de equilíbrio, apenas a rapidez com que o equilíbrio é atingido.</p>
      <p>Pode ser homogêneo (mesma fase dos reagentes) ou heterogêneo (fase diferente, geralmente sólido com reagentes gasosos ou líquidos).</p>
      <figure class="visual-block"><figcaption>Tipos</figcaption><p>Homogêneo: mesma fase</p><p>Heterogêneo: fase distinta (catálise de superfície)</p><p>Enzimas: catalisadores biológicos</p><p>Inibidor: reduz a velocidade</p></figure></section>
      <section id="heterogeneo"><h2>Catálise heterogênea</h2>
      <p>Em catalisadores sólidos, os reagentes são adsorvidos na superfície, onde as ligações são enfraquecidas e a reação ocorre mais facilmente.</p>
      <p>Por isso a área superficial é decisiva: catalisadores são finamente divididos ou suportados em materiais porosos, como a platina em conversores catalíticos.</p>
      <p>O conversor catalítico oxida CO e hidrocarbonetos e reduz NOx nos gases de escape, usando platina, paládio e ródio.</p>
      <div class="lesson-note"><strong>Veneno de catalisador</strong><p>Substâncias como enxofre e chumbo podem se adsorver fortemente e bloquear os sítios ativos, desativando o catalisador. Esse é um dos motivos da remoção de enxofre dos combustíveis.</p></div></section>
      <section id="enzimas"><h2>Enzimas e seletividade</h2>
      <p>Enzimas são catalisadores biológicos altamente seletivos: cada uma atua sobre um substrato específico, em condições brandas de temperatura e pH.</p>
      <p>A catalase decompõe peróxido de hidrogênio rapidamente, protegendo as células do estresse oxidativo. A amilase quebra amido na saliva.</p>
      <p>Metais em sítios ativos, como o ferro na catalase e o zinco em várias enzimas, participam diretamente do mecanismo catalítico.</p></section>
      <section id="aplicacao"><h2>Aplicações industriais</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Explique por que o catalisador não aumenta o rendimento final da síntese de amônia, mas aumenta a produção por hora.</h3><ol><li>O catalisador reduz a energia de ativação.</li><li>O equilíbrio é atingido mais rápido.</li><li>A posição do equilíbrio não muda.</li><li>O rendimento final é o mesmo; a taxa de produção cresce.</li></ol><p>Na prática industrial, isso permite operar com menor tempo de residência e menor temperatura, economizando energia — vantagem econômica sem alterar a termodinâmica.</p></div>
      <p>Na indústria, a catálise responde pela maior parte dos processos: craqueamento do petróleo, produção de plásticos, fertilizantes e fármacos.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Catalisador reduz Ea e acelera a reação sem ser consumido. Não altera ΔH nem rendimento de equilíbrio. Homogêneo, heterogêneo e enzimático. Inibidores retardam.</p></section>`,
    review: `<h2>Revisão · catalisadores</h2><ul><li>Aceleram sem serem consumidos.</li><li>Reduzem a energia de ativação.</li><li>Não alteram ΔH nem o equilíbrio.</li><li>Heterogêneo atua na superfície.</li><li>Enzimas são catalisadores biológicos seletivos.</li></ul><p><strong>Teste rápido:</strong> catalisador aumenta a velocidade, não o rendimento final.</p>`,
    questions: [
      {question:'Um catalisador:',options:['é consumido na reação','aumenta a velocidade sem ser consumido','aumenta ΔH','muda os produtos','reduz a temperatura'],answer:1,explanation:'Ele participa do mecanismo, mas é regenerado ao final do processo.'},
      {question:'O catalisador atua reduzindo:',options:['a entalpia dos produtos','a energia de ativação','a massa dos reagentes','o número de colisões','a temperatura'],answer:1,explanation:'Oferece um caminho alternativo com barreira energética menor.'},
      {question:'Sobre o equilíbrio, o catalisador:',options:['desloca para os produtos','desloca para os reagentes','não altera a posição','duplica a constante','impede o equilíbrio'],answer:2,explanation:'Ele apenas faz o sistema atingir o equilíbrio mais rapidamente.'},
      {question:'A catálise heterogênea ocorre:',options:['em fase única','na superfície do catalisador sólido','apenas em gases','apenas em enzimas','sem contato'],answer:1,explanation:'Reagentes são adsorvidos na superfície, onde a reação é facilitada.'},
      {question:'Enzimas são catalisadores que se destacam por:',options:['alta seletividade e condições brandas','serem consumidas','aumentarem ΔH','atuarem só em alta temperatura','não terem estrutura'],answer:0,explanation:'Cada enzima atua sobre substrato específico em condições suaves de pH e temperatura.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Lei da Velocidade': {
    intro: 'A lei da velocidade relaciona a rapidez da reação com as concentrações dos reagentes por meio de constantes e expoentes determinados experimentalmente.',
    article: `
      <section id="expressao"><h2>A expressão da velocidade</h2>
      <p>A lei da velocidade tem a forma v = k[A]^m[B]^n, em que k é a constante de velocidade e m e n são as ordens em relação a cada reagente.</p>
      <p>Os expoentes são determinados experimentalmente, não pelos coeficientes da equação balanceada. Só em reações elementares coincidem com a estequiometria.</p>
      <p>A ordem global é a soma dos expoentes. Uma reação de ordem 1 em A e 2 em B tem ordem global 3.</p>
      <figure class="visual-block"><figcaption>Ordens comuns</figcaption><p>Ordem 0: v não depende de [A]</p><p>Ordem 1: v ∝ [A]</p><p>Ordem 2: v ∝ [A]²</p><p>k depende de T e de Ea</p></figure></section>
      <section id="determinacao"><h2>Determinando as ordens</h2>
      <p>Usam-se experimentos com variação controlada: compare dois ensaios em que só a concentração de um reagente muda e observe o efeito sobre a velocidade.</p>
      <p>Se dobrar [A] dobra a velocidade, a ordem em A é 1. Se quadruplica, é 2. Se não altera, é 0. Se multiplica por 4 ao dobrar, também indica ordem 2.</p>
      <p>Com as ordens determinadas, calcula-se k usando os dados de um experimento, com unidades que dependem da ordem global.</p>
      <div class="lesson-note"><strong>Unidades de k</strong><p>Para ordem global 1, k em s⁻¹; para ordem 2, L/(mol·s); para ordem 0, mol/(L·s). Conferir as unidades é uma forma de detectar erros.</p></div></section>
      <section id="mecanismo"><h2>Lei da velocidade e mecanismo</h2>
      <p>A etapa mais lenta do mecanismo determina a lei da velocidade. Reações em várias etapas não seguem simplesmente os coeficientes globais.</p>
      <p>Por isso, a lei experimental pode incluir substâncias que não aparecem na equação global, como intermediários ou catalisadores.</p>
      <p>Quando a lei coincide com a estequiometria, é indício de que a reação ocorre em etapa única — o que é raro em processos complexos.</p></section>
      <section id="aplicacao"><h2>Dados experimentais</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em ensaios, dobrar [A] quadruplica a velocidade; dobrar [B] não altera. Qual a lei da velocidade?</h3><ol><li>Ordem em A: 2, pois 2² = 4.</li><li>Ordem em B: 0, pois não houve efeito.</li><li>Lei: v = k[A]².</li><li>Ordem global: 2, com k em L/(mol·s).</li></ol><p>A conclusão vem apenas dos dados, não da equação balanceada. Se a reação fosse elementar, os coeficientes coincidiriam, mas o experimento é que decide.</p></div>
      <p>Em reatores industriais, conhecer a lei da velocidade permite projetar o volume necessário e prever o efeito de mudanças de concentração na produção.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>v = k[A]^m[B]^n. Expoentes vêm do experimento. Ordem global é a soma. k depende de T. A etapa lenta define a lei.</p></section>`,
    review: `<h2>Revisão · lei da velocidade</h2><ul><li>v = k[A]^m[B]^n.</li><li>Ordens são experimentais.</li><li>Ordem global = soma dos expoentes.</li><li>Dobrar [A] e quadruplicar v indica ordem 2.</li><li>A etapa lenta comanda a lei.</li></ul><p><strong>Teste rápido:</strong> [A] ao quadrado e [B] de ordem zero → v = k[A]².</p>`,
    questions: [
      {question:'Na lei v = k[A]^m[B]^n, os expoentes m e n são determinados:',options:['pelos coeficientes da equação','experimentalmente','pela massa molar','pela temperatura','pelo catalisador'],answer:1,explanation:'As ordens vêm de dados experimentais, não da estequiometria, exceto em reações elementares.'},
      {question:'A ordem global da reação é:',options:['o maior expoente','a soma dos expoentes','o produto dos expoentes','sempre 1','sempre 2'],answer:1,explanation:'Soma-se a ordem em relação a cada reagente.'},
      {question:'Se dobrar a concentração de A quadruplica a velocidade, a ordem em A é:',options:['0','1','2','3','4'],answer:2,explanation:'2² = 4, indicando dependência quadrática.'},
      {question:'Se a velocidade não muda ao variar [B], a ordem em B é:',options:['0','1','2','negativa','indeterminada'],answer:0,explanation:'Ordem zero significa que a velocidade independe da concentração desse reagente.'},
      {question:'A etapa que determina a lei da velocidade é a:',options:['mais rápida','mais lenta','primeira sempre','última sempre','catalisada'],answer:1,explanation:'A etapa mais lenta do mecanismo limita a velocidade global.'}
    ]
  }
};
