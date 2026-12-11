// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const fisicaOndulatoria2 = {
  'fisica::Ondulatória II::Ondas Estacionárias': {
    intro: 'Quando duas ondas iguais se propagam em sentidos opostos, formam um padrão que não se desloca: a onda estacionária. Aprenda a identificar nós, ventres e harmônicos.',
    article: `
      <section id="formacao"><h2>Como se formam</h2>
      <p>Uma onda estacionária surge da superposição de duas ondas de mesma frequência e amplitude, propagando-se em sentidos opostos no mesmo meio. Em uma corda fixa nas extremidades, a onda refletida se soma à incidente e cria o padrão.</p>
      <p>O resultado não é uma onda que viaja, mas um padrão com pontos que nunca se movem e pontos que vibram com amplitude máxima. A energia fica confinada entre as extremidades.</p>
      <figure class="visual-block"><figcaption>Onda estacionária</figcaption><p>Nó: ponto sem vibração</p><p>Ventre: ponto de amplitude máxima</p><p>Distância entre nós vizinhos: λ/2</p><p>Corda fixa nas duas pontas: L = n·λ/2</p></figure></section>
      <section id="nos-ventres"><h2>Nós e ventres</h2>
      <p>Os nós são pontos de interferência destrutiva permanente, onde a corda não se move. Os ventres são pontos de interferência construtiva, com amplitude máxima. Entre dois nós consecutivos, a distância é meio comprimento de onda.</p>
      <p>Em uma corda presa nas duas extremidades, as pontas são obrigatoriamente nós. Isso restringe os comprimentos de onda possíveis: L = n·λ/2, com n = 1, 2, 3, … Cada valor de n corresponde a um harmônico.</p></section>
      <section id="harmonicos"><h2>Harmônicos</h2>
      <p>O primeiro harmônico, ou fundamental, tem um único ventre entre as extremidades e o maior comprimento de onda: λ<sub>1</sub> = 2L. O segundo harmônico tem dois ventres e λ<sub>2</sub> = L; o terceiro, três ventres e λ<sub>3</sub> = 2L/3.</p>
      <p>As frequências são múltiplas da fundamental: f<sub>n</sub> = n·f<sub>1</sub>. O timbre de um instrumento depende da combinação de harmônicos presentes, e não apenas da frequência fundamental.</p>
      <div class="lesson-note"><strong>Onda estacionária não transporta energia</strong><p>Diferentemente de uma onda viajante, a estacionária não transporta energia ao longo do meio: a energia oscila entre formas cinética e potencial, ficando confinada entre os nós.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma corda de 1,2 m fixa nas extremidades vibra no segundo harmônico. Qual é o comprimento de onda?</h3><ol><li>n = 2: L = 2·λ/2 = λ.</li><li>λ = L = 1,2 m.</li><li>Há dois ventres e três nós, contando as extremidades.</li></ol><p>No segundo harmônico, o comprimento de onda é igual ao comprimento da corda, pois cabem duas semiondas.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Se a frequência fundamental dessa corda é 100 Hz, quais são as frequências dos três primeiros harmônicos?</h3><ol><li>f<sub>1</sub> = 100 Hz.</li><li>f<sub>2</sub> = 2 × 100 = 200 Hz.</li><li>f<sub>3</sub> = 3 × 100 = 300 Hz.</li></ol><p>Os harmônicos são múltiplos inteiros da fundamental. O som resultante é uma mistura dessas frequências.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ondas estacionárias surgem da superposição de ondas opostas. Nós não vibram; ventres vibram ao máximo. Distância entre nós: λ/2. Corda fixa: L = nλ/2 e f<sub>n</sub> = n·f<sub>1</sub>.</p></section>`,
    review: `<h2>Revisão · ondas estacionárias</h2><ul><li>Superposição de ondas em sentidos opostos.</li><li>Nó: amplitude nula; ventre: amplitude máxima.</li><li>Nós vizinhos distam λ/2.</li><li>Corda fixa: L = nλ/2.</li><li>Harmônicos: f<sub>n</sub> = n·f<sub>1</sub>.</li></ul><p><strong>Teste rápido:</strong> corda de 1,2 m no 2º harmônico → λ = 1,2 m.</p>`,
    questions: [
      {question:'Em uma onda estacionária, os pontos que não vibram são chamados de:',options:['Ventres.','Nós.','Cristas.','Cristas e vales.','Frentes de onda.'],answer:1,explanation:'Nos nós, a interferência é destrutiva permanente e a amplitude é nula. Nos ventres, a amplitude é máxima.'},
      {question:'A distância entre dois nós consecutivos é:',options:['λ','λ/2','λ/4','2λ','3λ/2'],answer:1,explanation:'Entre nós consecutivos há meio comprimento de onda. Entre um nó e um ventre vizinho, λ/4.'},
      {question:'Uma corda de 1,2 m presa nas extremidades vibra no segundo harmônico. O comprimento de onda é:',options:['0,3 m','0,6 m','1,2 m','2,4 m','4,8 m'],answer:2,explanation:'No segundo harmônico, cabem duas semiondas: L = λ, então λ = 1,2 m.'},
      {question:'Se a frequência fundamental é 100 Hz, o terceiro harmônico é:',options:['100 Hz','200 Hz','300 Hz','400 Hz','1 000 Hz'],answer:2,explanation:'f3 = 3 × f1 = 300 Hz. Os harmônicos são múltiplos inteiros da fundamental.'},
      {question:'Uma onda estacionária, comparada a uma onda viajante, caracteriza-se por:',options:['Transportar mais energia.','Não transportar energia ao longo do meio.','Ter amplitude nula em todos os pontos.','Não ter frequência.','Viajar mais rápido.'],answer:1,explanation:'A energia fica confinada entre os nós e oscila entre formas cinética e potencial, sem transporte ao longo do meio.'}
    ]
  },
  'fisica::Ondulatória II::Cordas Vibrantes': {
    intro: 'Cordas de instrumentos produzem som pela vibração em harmônicos. Aprenda a calcular frequências, a relação com tensão e densidade linear e a afinação de instrumentos.',
    article: `
      <section id="frequencias"><h2>Frequências na corda</h2>
      <p>Uma corda de comprimento L fixa nas duas extremidades vibra em frequências f<sub>n</sub> = n·v/(2L), com n = 1, 2, 3, … A fundamental ocorre para n = 1: f<sub>1</sub> = v/(2L).</p>
      <p>A velocidade da onda na corda depende da tensão T e da densidade linear μ (massa por unidade de comprimento): v = √(T/μ). Cordas mais tensionadas vibram mais rápido; cordas mais pesadas, mais devagar.</p>
      <figure class="visual-block"><figcaption>Cordas vibrantes</figcaption><p>f<sub>n</sub> = n·v ÷ (2L)</p><p>v = √(T ÷ μ)</p><p>μ = m ÷ L</p><p>Mais tensão: som mais agudo</p><p>Mais comprimento: som mais grave</p></figure></section>
      <section id="instrumentos"><h2>Instrumentos de corda</h2>
      <p>Em um violão, cada corda tem tensão, comprimento e densidade definidos. Ao pressionar a corda contra o braço, o músico reduz o comprimento vibrante e aumenta a frequência, produzindo notas mais agudas.</p>
      <p>Afinar significa ajustar a tensão. Aumentar a tensão eleva a frequência; diminuir, abaixa. A densidade linear explica por que cordas graves são mais grossas: maior massa por comprimento reduz a velocidade e a frequência.</p></section>
      <section id="modos"><h2>Modos de vibração</h2>
      <p>Uma corda pode vibrar em vários harmônicos simultaneamente. A forma de excitação e as condições de contorno determinam quais modos são mais intensos. Um violão, ao ser pinçado, excita uma mistura de harmônicos que dá timbre ao som.</p>
      <p>Um nó adicional pode ser criado tocando levemente a corda em um ponto específico, técnica usada em instrumentos de corda para produzir harmônicos com som mais puro.</p>
      <div class="lesson-note"><strong>Tensão e afinação</strong><p>A frequência é proporcional à raiz quadrada da tensão. Para dobrar a frequência, é preciso quadruplicar a tensão, o que mostra a sensibilidade da afinação.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma corda de 1 m tem velocidade de onda 100 m/s. Qual é a frequência fundamental?</h3><ol><li>f<sub>1</sub> = v/(2L).</li><li>f<sub>1</sub> = 100/(2 × 1).</li><li>f<sub>1</sub> = 50 Hz.</li></ol><p>A fundamental é 50 Hz e o segundo harmônico, 100 Hz. O comprimento de onda da fundamental é 2 m.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Uma corda de 0,5 m e densidade linear 0,01 kg/m está sob tensão de 100 N. Qual é a velocidade da onda?</h3><ol><li>v = √(T/μ).</li><li>v = √(100/0,01).</li><li>v = √10 000 = 100 m/s.</li></ol><p>A velocidade é 100 m/s. A frequência fundamental seria 100/(2 × 0,5) = 100 Hz.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>f<sub>n</sub> = n·v/(2L). v = √(T/μ). Mais tensão ou menos comprimento aumentam a frequência; mais densidade linear diminui. Afinar é ajustar a tensão.</p></section>`,
    review: `<h2>Revisão · cordas vibrantes</h2><ul><li>f<sub>n</sub> = n·v/(2L).</li><li>Fundamental: f<sub>1</sub> = v/(2L).</li><li>v = √(T/μ).</li><li>Mais tensão: frequência maior.</li><li>Mais comprimento: frequência menor.</li></ul><p><strong>Teste rápido:</strong> L = 1 m e v = 100 m/s → f<sub>1</sub> = 50 Hz.</p>`,
    questions: [
      {question:'Uma corda de 1 m tem v = 100 m/s. A frequência fundamental é:',options:['25 Hz','50 Hz','100 Hz','200 Hz','1 000 Hz'],answer:1,explanation:'f1 = v/(2L) = 100/(2 × 1) = 50 Hz.'},
      {question:'A velocidade da onda em uma corda é dada por:',options:['v = T/μ','v = √(T/μ)','v = T·μ','v = √(μ/T)','v = 2L/f'],answer:1,explanation:'v = √(T/μ). A velocidade cresce com a raiz da tensão e diminui com a raiz da densidade linear.'},
      {question:'Aumentar a tensão de uma corda, mantendo comprimento e densidade, faz a frequência:',options:['Diminuir.','Aumentar.','Permanecer igual.','Tornar-se nula.','Dobrar exatamente.'],answer:1,explanation:'Maior tensão aumenta v e, portanto, a frequência. A relação é com a raiz quadrada da tensão.'},
      {question:'Uma corda de 0,5 m e μ = 0,01 kg/m sob 100 N tem velocidade de:',options:['10 m/s','50 m/s','100 m/s','200 m/s','10 000 m/s'],answer:2,explanation:'v = √(100/0,01) = √10 000 = 100 m/s.'},
      {question:'Pressionar a corda contra o braço do violão produz som mais agudo porque:',options:['A tensão aumenta muito.','O comprimento vibrante diminui.','A densidade linear aumenta.','A corda fica mais pesada.','O ar fica mais denso.'],answer:1,explanation:'Com L menor, f = v/(2L) aumenta. O músico reduz o comprimento vibrante para obter notas mais agudas.'}
    ]
  },
  'fisica::Ondulatória II::Tubos Sonoros': {
    intro: 'Tubos de ar produzem som por ondas estacionárias. Aprenda as frequências em tubos abertos e fechados e por que instrumentos de sopro têm timbres diferentes.',
    article: `
      <section id="aberto"><h2>Tubo aberto nas duas extremidades</h2>
      <p>Em um tubo aberto nas duas pontas, as extremidades são ventres de deslocamento do ar, pois o ar pode oscilar livremente. As frequências naturais são f<sub>n</sub> = n·v/(2L), com n = 1, 2, 3, …</p>
      <p>Assim, um tubo aberto produz todos os harmônicos: fundamental, segundo, terceiro e assim por diante. Flautas e tubos de órgão abertos se comportam dessa forma.</p>
      <figure class="visual-block"><figcaption>Tubos sonoros</figcaption><p>Aberto: f<sub>n</sub> = n·v ÷ (2L)</p><p>Fechado: f<sub>n</sub> = (2n − 1)·v ÷ (4L)</p><p>Aberto: todos os harmônicos</p><p>Fechado: apenas harmônicos ímpares</p></figure></section>
      <section id="fechado"><h2>Tubo fechado em uma extremidade</h2>
      <p>Em um tubo fechado em uma ponta e aberto na outra, a extremidade fechada é um nó e a aberta é um ventre. As frequências são f<sub>n</sub> = (2n − 1)·v/(4L), com n = 1, 2, 3, …</p>
      <p>A fundamental é v/(4L), metade da fundamental de um tubo aberto de mesmo comprimento. Além disso, só aparecem harmônicos ímpares: 1º, 3º, 5º etc. O som é mais “oco” ou nasal.</p></section>
      <section id="instrumentos"><h2>Instrumentos de sopro</h2>
      <p>Clarinetes e tubos fechados produzem apenas harmônicos ímpares, o que contribui para o timbre característico. Flautas e trompetes, aproximadamente abertos, produzem a série completa.</p>
      <p>O músico altera o comprimento efetivo do tubo com válvulas ou chaves, mudando a frequência. A temperatura também afeta a velocidade do som no ar e, portanto, a afinação.</p>
      <div class="lesson-note"><strong>Cuidado com a extremidade</strong><p>Na prática, a extremidade aberta tem um pequeno efeito de borda, como se o tubo fosse um pouco mais longo. Para exercícios, porém, usa-se o comprimento geométrico L.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um tubo aberto de 0,5 m tem velocidade do som 340 m/s. Qual é a frequência fundamental?</h3><ol><li>f<sub>1</sub> = v/(2L).</li><li>f<sub>1</sub> = 340/(2 × 0,5).</li><li>f<sub>1</sub> = 340 Hz.</li></ol><p>A fundamental é 340 Hz. Os harmônicos seguintes são 680 Hz, 1 020 Hz e assim por diante.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um tubo fechado de 0,5 m tem qual frequência fundamental?</h3><ol><li>f<sub>1</sub> = v/(4L).</li><li>f<sub>1</sub> = 340/(4 × 0,5).</li><li>f<sub>1</sub> = 170 Hz.</li></ol><p>A fundamental é metade da do tubo aberto. O próximo harmônico é o triplo: 510 Hz, e não 340 Hz.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Tubo aberto: f<sub>n</sub> = n·v/(2L), todos os harmônicos. Tubo fechado: f<sub>n</sub> = (2n−1)·v/(4L), apenas ímpares. Mesmo comprimento: o fechado soa uma oitava abaixo.</p></section>`,
    review: `<h2>Revisão · tubos sonoros</h2><ul><li>Aberto: f<sub>n</sub> = nv/(2L).</li><li>Fechado: f<sub>n</sub> = (2n−1)v/(4L).</li><li>Aberto: todos os harmônicos.</li><li>Fechado: somente harmônicos ímpares.</li><li>Fechado soa uma oitava abaixo do aberto de mesmo L.</li></ul><p><strong>Teste rápido:</strong> tubo aberto de 0,5 m → 340 Hz.</p>`,
    questions: [
      {question:'Um tubo aberto de 0,5 m, com v = 340 m/s, tem frequência fundamental de:',options:['85 Hz','170 Hz','340 Hz','680 Hz','1 360 Hz'],answer:2,explanation:'f1 = v/(2L) = 340/(2 × 0,5) = 340 Hz.'},
      {question:'Um tubo fechado de 0,5 m, com v = 340 m/s, tem frequência fundamental de:',options:['85 Hz','170 Hz','340 Hz','680 Hz','1 360 Hz'],answer:1,explanation:'f1 = v/(4L) = 340/(4 × 0,5) = 170 Hz, metade da fundamental do tubo aberto.'},
      {question:'Em um tubo fechado, estão presentes:',options:['Todos os harmônicos.','Apenas harmônicos ímpares.','Apenas harmônicos pares.','Apenas a fundamental.','Nenhum harmônico.'],answer:1,explanation:'As condições de contorno do tubo fechado permitem apenas frequências ímpares: 1ª, 3ª, 5ª etc.'},
      {question:'A extremidade aberta de um tubo sonoro corresponde a:',options:['Um nó.','Um ventre.','Um nodo duplo.','Uma parede rígida.','Um ponto fixo.'],answer:1,explanation:'No ar livre, a oscilação é máxima, então a extremidade aberta é um ventre.'},
      {question:'Um tubo fechado de mesmo comprimento que um aberto produz som:',options:['Uma oitava acima.','Uma oitava abaixo.','Na mesma frequência.','Sem harmônicos.','Sempre mais agudo.'],answer:1,explanation:'A fundamental do fechado é v/(4L), metade da do aberto (v/(2L)), o que corresponde a uma oitava abaixo.'}
    ]
  },
  'fisica::Ondulatória II::Acústica': {
    intro: 'O som é uma onda mecânica longitudinal. Aprenda como ele se propaga, o que é intensidade sonora, como se mede em decibéis e quais são os limites da audição.',
    article: `
      <section id="som"><h2>Natureza do som</h2>
      <p>O som é uma onda mecânica longitudinal: as partículas do meio vibram na mesma direção de propagação, formando compressões e rarefações. Por isso não se propaga no vácuo.</p>
      <p>A velocidade do som depende do meio. No ar a 20 °C, é cerca de 343 m/s; na água, cerca de 1 500 m/s; no aço, cerca de 5 000 m/s. Em geral, meios mais rígidos e menos compressíveis transmitem o som mais rápido.</p>
      <figure class="visual-block"><figcaption>Acústica</figcaption><p>Som: onda longitudinal mecânica</p><p>v<sub>ar</sub> ≈ 343 m/s a 20 °C</p><p>Intensidade: I = P ÷ A (W/m²)</p><p>Nível: β = 10·log(I ÷ I<sub>0</sub>)</p><p>I<sub>0</sub> = 10⁻¹² W/m²</p></figure></section>
      <section id="intensidade"><h2>Intensidade e decibéis</h2>
      <p>A intensidade sonora é a potência média por unidade de área: I = P/A, em W/m². Ela diminui com a distância da fonte, pois a mesma potência se distribui por uma área maior.</p>
      <p>Como a audição responde de forma aproximadamente logarítmica, usa-se o nível sonoro β = 10·log(I/I<sub>0</sub>), em decibéis (dB), com I<sub>0</sub> = 10⁻¹² W/m². Cada aumento de 10 dB corresponde a dez vezes mais intensidade.</p></section>
      <section id="audicao"><h2>Audição e faixas</h2>
      <p>O ouvido humano percebe frequências entre cerca de 20 Hz e 20 kHz, com sensibilidade máxima entre 2 kHz e 4 kHz. Sons abaixo de 20 Hz são infrassons; acima de 20 kHz, ultrassons.</p>
      <p>Exposição prolongada a níveis acima de 85 dB pode causar perda auditiva. O limite de dor fica em torno de 120 dB. Protetores auriculares reduzem a intensidade que chega ao ouvido.</p>
      <div class="lesson-note"><strong>Escala logarítmica</strong><p>Dobrar a intensidade acrescenta cerca de 3 dB, não 100%. Para somar 10 dB, a intensidade precisa ser multiplicada por 10. A escala comprime grandes variações em números menores.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual é o nível sonoro de uma intensidade de 10⁻⁵ W/m²?</h3><ol><li>β = 10·log(I/I<sub>0</sub>).</li><li>I/I<sub>0</sub> = 10⁻⁵ ÷ 10⁻¹² = 10⁷.</li><li>β = 10 × 7 = 70 dB.</li></ol><p>O nível é 70 dB, comparável a uma conversa animada ou ao trânsito de uma rua movimentada.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um som de 60 dB tem intensidade 10⁻⁶ W/m². Qual será o nível se a intensidade for 100 vezes maior?</h3><ol><li>100 = 10².</li><li>O nível aumenta 10 × 2 = 20 dB.</li><li>Novo nível: 60 + 20 = 80 dB.</li></ol><p>Multiplicar a intensidade por 100 acrescenta 20 dB. É por isso que pequenas diferenças em dB representam grandes diferenças de energia.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Som é onda longitudinal mecânica; não se propaga no vácuo. Intensidade I = P/A. β = 10 log(I/I<sub>0</sub>), com I<sub>0</sub> = 10⁻¹² W/m². +10 dB = 10× intensidade. Audição: 20 Hz a 20 kHz.</p></section>`,
    review: `<h2>Revisão · acústica</h2><ul><li>Som é onda longitudinal mecânica.</li><li>v ≈ 343 m/s no ar a 20 °C.</li><li>I = P/A, em W/m².</li><li>β = 10 log(I/I<sub>0</sub>), em dB.</li><li>+10 dB corresponde a 10× a intensidade.</li></ul><p><strong>Teste rápido:</strong> 10⁻⁵ W/m² → 70 dB.</p>`,
    questions: [
      {question:'O som é uma onda:',options:['Eletromagnética transversal.','Mecânica longitudinal.','Mecânica transversal.','Eletromagnética longitudinal.','Estacionária no vácuo.'],answer:1,explanation:'O som precisa de meio material e vibra na direção de propagação, caracterizando onda mecânica longitudinal.'},
      {question:'O som não se propaga no vácuo porque:',options:['Sua frequência é baixa demais.','Não há meio material para transmitir a vibração.','Sua velocidade é infinita.','É absorvido pelo vácuo.','Sua amplitude é nula.'],answer:1,explanation:'Ondas mecânicas exigem meio material. Sem partículas, não há compressões e rarefações que constituem o som.'},
      {question:'Uma intensidade de 10⁻⁵ W/m² corresponde a um nível sonoro de:',options:['50 dB','60 dB','70 dB','80 dB','100 dB'],answer:2,explanation:'β = 10 log(10⁻⁵/10⁻¹²) = 10 log 10⁷ = 70 dB.'},
      {question:'Um aumento de 10 dB na intensidade sonora significa que a intensidade:',options:['Dobra.','Triplica.','Fica 10 vezes maior.','Fica 100 vezes maior.','Permanece igual.'],answer:2,explanation:'A escala é logarítmica: 10 dB correspondem a um fator 10 na intensidade. Para 20 dB, o fator é 100.'},
      {question:'A faixa de audição humana vai aproximadamente de:',options:['2 Hz a 2 kHz','20 Hz a 20 kHz','200 Hz a 200 kHz','20 kHz a 200 kHz','0 Hz a 1 kHz'],answer:1,explanation:'O ouvido humano percebe de cerca de 20 Hz a 20 kHz. Abaixo disso há infrassom; acima, ultrassom.'}
    ]
  },
  'fisica::Ondulatória II::Ressonância e Batimento': {
    intro: 'Todo sistema tem frequências naturais de vibração. Aprenda o que é ressonância, como ela pode amplificar movimentos e como dois sons próximos produzem batimentos.',
    article: `
      <section id="ressonancia"><h2>Ressonância</h2>
      <p>Ressonância ocorre quando um sistema é excitado com frequência próxima de uma de suas frequências naturais. A amplitude de vibração aumenta muito, pois a energia é transferida de forma eficiente a cada ciclo.</p>
      <p>Um balanço empurrado no ritmo certo ganha amplitude; uma taça pode vibrar intensamente com som de frequência adequada. Em estruturas, a ressonância pode ser perigosa: pontes e prédios precisam ser projetados para evitar coincidência com frequências de vento ou terremotos.</p>
      <figure class="visual-block"><figcaption>Ressonância e batimento</figcaption><p>Ressonância: f<sub>externa</sub> ≈ f<sub>natural</sub></p><p>Batimento: f<sub>bat</sub> = |f<sub>1</sub> − f<sub>2</sub>|</p><p>Amplitude máxima na ressonância</p><p>Batimentos: variação periódica de intensidade</p></figure></section>
      <section id="batimento"><h2>Batimentos</h2>
      <p>Quando dois sons de frequências próximas se superpõem, a intensidade resultante varia periodicamente. Essa variação é o batimento, com frequência igual ao módulo da diferença: f<sub>bat</sub> = |f<sub>1</sub> − f<sub>2</sub>|.</p>
      <p>Se uma corda vibra a 440 Hz e outra a 444 Hz, ouvem-se quatro pulsos de intensidade por segundo. Afinar um instrumento consiste em ajustar a frequência até o batimento desaparecer.</p></section>
      <section id="aplicacoes"><h2>Aplicações</h2>
      <p>A ressonância é usada em instrumentos musicais, em aparelhos de ressonância magnética e em circuitos elétricos sintonizados. O alto-falante e a caixa acústica exploram ressonâncias para reforçar certas frequências.</p>
      <p>Em arquitetura, salas de concerto evitam ressonâncias indesejadas que reforçam notas específicas. Em engenharia, amortecedores reduzem vibrações ressonantes em prédios e veículos.</p>
      <div class="lesson-note"><strong>Ressonância não cria energia</strong><p>A amplitude aumenta porque a energia é transferida em fase a cada ciclo, mas a fonte continua fornecendo essa energia. Sem fonte, a vibração decai por atrito e dissipação.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Dois diapasões vibram a 440 Hz e 444 Hz. Qual é a frequência de batimento?</h3><ol><li>f<sub>bat</sub> = |f<sub>1</sub> − f<sub>2</sub>|.</li><li>f<sub>bat</sub> = |440 − 444|.</li><li>f<sub>bat</sub> = 4 Hz.</li></ol><p>O ouvinte percebe quatro variações de intensidade por segundo. Ao afinar, a diferença diminui e o batimento fica mais lento.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Por que um cantor consegue quebrar uma taça com a voz?</h3><ol><li>A taça tem frequência natural de vibração.</li><li>O cantor mantém a nota nessa frequência.</li><li>A amplitude cresce por ressonância até a taça vibrar demais e quebrar.</li></ol><p>É preciso frequência correta e intensidade suficiente. A ressonância transfere energia de forma eficiente à taça.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ressonância: excitação na frequência natural gera grande amplitude. Batimento: f<sub>bat</sub> = |f<sub>1</sub> − f<sub>2</sub>|. Afinação busca eliminar batimentos. A ressonância não cria energia, apenas transfere.</p></section>`,
    review: `<h2>Revisão · ressonância e batimento</h2><ul><li>Ressonância ocorre na frequência natural.</li><li>Amplitude máxima quando f<sub>externa</sub> ≈ f<sub>natural</sub>.</li><li>Batimento: f<sub>bat</sub> = |f<sub>1</sub> − f<sub>2</sub>|.</li><li>Batimento lento indica frequências próximas.</li><li>A ressonância não cria energia.</li></ul><p><strong>Teste rápido:</strong> 440 Hz e 444 Hz → 4 batimentos por segundo.</p>`,
    questions: [
      {question:'Ressonância ocorre quando a frequência externa:',options:['É muito maior que a natural.','É próxima da frequência natural do sistema.','É nula.','É metade da natural sempre.','Independe do sistema.'],answer:1,explanation:'Na ressonância, a excitação coincide com uma frequência natural, transferindo energia eficientemente e ampliando a vibração.'},
      {question:'Dois sons de 440 Hz e 444 Hz produzem batimento de:',options:['2 Hz','4 Hz','440 Hz','444 Hz','884 Hz'],answer:1,explanation:'fbat = |444 − 440| = 4 Hz. O ouvinte percebe quatro pulsos de intensidade por segundo.'},
      {question:'Ao afinar uma corda, o músico busca:',options:['Aumentar o batimento.','Eliminar o batimento, igualando as frequências.','Diminuir a amplitude.','Mudar o timbre.','Aumentar a velocidade do som.'],answer:1,explanation:'Quando as frequências se igualam, a diferença é zero e o batimento desaparece, indicando afinação.'},
      {question:'A ressonância pode ser perigosa em estruturas porque:',options:['Aumenta a massa.','Amplifica vibrações e pode levar à ruptura.','Diminui a frequência natural.','Elimina o amortecimento.','Aumenta a gravidade.'],answer:1,explanation:'Vibrações ressonantes acumulam energia e podem produzir amplitudes destrutivas, por isso estruturas são projetadas para evitá-las.'},
      {question:'Na ressonância, a energia da vibração vem:',options:['Do nada.','Da fonte externa que excita o sistema.','Da massa do objeto.','Da gravidade.','Do campo magnético terrestre.'],answer:1,explanation:'A fonte externa fornece energia em fase a cada ciclo. Sem ela, a vibração decai por dissipação.'}
    ]
  },
  'fisica::Ondulatória II::Movimento Harmônico Simples (MHS)': {
    intro: 'O MHS descreve oscilações como pêndulos e molas. Aprenda o período, a frequência, a aceleração e a energia de um oscilador harmônico.',
    article: `
      <section id="mhs"><h2>O que é MHS</h2>
      <p>No movimento harmônico simples, o corpo oscila em torno de uma posição de equilíbrio sob uma força restauradora proporcional ao deslocamento: F = −k·x. A aceleração também é proporcional e oposta ao deslocamento: a = −ω²x.</p>
      <p>A posição varia com o tempo segundo x = A·cos(ωt + φ), em que A é a amplitude, ω é a frequência angular e φ é a fase inicial. O período T é o tempo de uma oscilação completa e a frequência é f = 1/T.</p>
      <figure class="visual-block"><figcaption>MHS</figcaption><p>ω = 2π ÷ T = 2π·f</p><p>Mola: T = 2π·√(m ÷ k)</p><p>Pêndulo: T = 2π·√(L ÷ g)</p><p>a = −ω²·x</p><p>Energia: E = k·A² ÷ 2</p></figure></section>
      <section id="mola"><h2>Sistema massa-mola</h2>
      <p>Para uma massa m presa a uma mola de constante k, o período é T = 2π√(m/k). Massas maiores aumentam o período; molas mais rígidas o diminuem. A amplitude não altera o período no MHS ideal.</p>
      <p>A velocidade é máxima no ponto de equilíbrio e nula nos extremos, onde a aceleração é máxima. A energia oscila entre potencial elástica e cinética, mantendo a soma constante.</p></section>
      <section id="pendulo"><h2>Pêndulo simples</h2>
      <p>Para pequenas oscilações, o período do pêndulo é T = 2π√(L/g). Ele depende do comprimento e da gravidade, mas não da massa nem da amplitude (para ângulos pequenos).</p>
      <p>Essa independência da massa foi observada por Galileu e permite usar pêndulos como relógios e para medir g. Em amplitudes grandes, o movimento deixa de ser harmônico simples e o período aumenta.</p>
      <div class="lesson-note"><strong>Período não depende da amplitude</strong><p>No MHS ideal, a amplitude não altera o período. Aumentar a amplitude aumenta a velocidade máxima, mas o tempo de uma oscilação completa permanece o mesmo.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma massa de 1 kg oscila em uma mola de k = 100 N/m. Qual é o período?</h3><ol><li>T = 2π√(m/k).</li><li>T = 2π√(1/100).</li><li>T = 2π × 0,1 ≈ 0,63 s.</li></ol><p>O período é cerca de 0,63 s e a frequência, aproximadamente 1,6 Hz. A massa maior aumentaria o período.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um pêndulo de 1 m oscila com g = 10 m/s². Qual é o período?</h3><ol><li>T = 2π√(L/g).</li><li>T = 2π√(1/10).</li><li>T ≈ 2π × 0,316 ≈ 2,0 s.</li></ol><p>O período é cerca de 2 s. Um pêndulo de 1 m é a base do “pêndulo de segundos”, que completa uma oscilação em 2 s.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>MHS: a = −ω²x e x = A cos(ωt + φ). ω = 2π/T. Mola: T = 2π√(m/k). Pêndulo: T = 2π√(L/g). A amplitude não altera o período no MHS ideal.</p></section>`,
    review: `<h2>Revisão · MHS</h2><ul><li>Força restauradora proporcional ao deslocamento.</li><li>a = −ω²x.</li><li>ω = 2π/T.</li><li>Mola: T = 2π√(m/k).</li><li>Pêndulo: T = 2π√(L/g).</li></ul><p><strong>Teste rápido:</strong> m = 1 kg e k = 100 N/m → T ≈ 0,63 s.</p>`,
    questions: [
      {question:'No MHS, a aceleração é:',options:['Constante.','Proporcional ao deslocamento e oposta a ele.','Sempre nula.','Máxima no equilíbrio.','Igual à velocidade.'],answer:1,explanation:'A força restauradora aponta para o equilíbrio e é proporcional ao deslocamento, então a = −ω²x.'},
      {question:'Uma massa de 1 kg oscila em mola de k = 100 N/m. O período é aproximadamente:',options:['0,1 s','0,63 s','1 s','2 s','10 s'],answer:1,explanation:'T = 2π√(1/100) = 2π × 0,1 ≈ 0,63 s.'},
      {question:'Um pêndulo de 1 m, com g = 10 m/s², tem período de aproximadamente:',options:['0,5 s','1 s','2 s','3,14 s','10 s'],answer:2,explanation:'T = 2π√(1/10) ≈ 2π × 0,316 ≈ 2,0 s.'},
      {question:'Ao aumentar a amplitude de um MHS ideal, o período:',options:['Aumenta.','Diminui.','Permanece igual.','Dobra.','Torna-se nulo.'],answer:2,explanation:'No MHS ideal, o período depende da massa e da constante (ou do comprimento e g), não da amplitude.'},
      {question:'No ponto de equilíbrio do MHS, a velocidade é:',options:['Nula.','Máxima.','Igual à aceleração.','Negativa sempre.','Constante e nula.'],answer:1,explanation:'A energia potencial é mínima no equilíbrio e a cinética é máxima, então a velocidade atinge seu maior módulo.'}
    ]
  },
  'fisica::Ondulatória II::Ondas Gravitacionais': {
    intro: 'Ondas gravitacionais são ondulações do espaço-tempo previstas por Einstein e detectadas em 2015. Entenda o que são, como se formam e por que sua descoberta é importante.',
    article: `
      <section id="previsao"><h2>A previsão de Einstein</h2>
      <p>A relatividade geral descreve a gravidade como a curvatura do espaço-tempo causada por massas. Quando massas muito grandes se aceleram de forma assimétrica, essa curvatura pode oscilar e se propagar como ondas gravitacionais.</p>
      <p>Einstein previu essas ondas em 1916, mas acreditava que seriam fracas demais para detectar. Elas viajam à velocidade da luz e deformam o espaço de forma minúscula ao passar.</p>
      <figure class="visual-block"><figcaption>Ondas gravitacionais</figcaption><p>Ondulações do espaço-tempo</p><p>Velocidade: c</p><p>Geradas por massas aceleradas assimetricamente</p><p>Detectadas pela primeira vez em 2015 (LIGO)</p></figure></section>
      <section id="deteccao"><h2>A detecção em 2015</h2>
      <p>O detector LIGO usa interferômetros com braços de vários quilômetros. Um feixe de laser é dividido e percorre os braços; ao se recombinar, a interferência revela variações de comprimento menores que um próton.</p>
      <p>Em setembro de 2015, o LIGO registrou o sinal de dois buracos negros coalescendo. A descoberta confirmou uma previsão de um século e inaugurou a astronomia de ondas gravitacionais.</p></section>
      <section id="fontes"><h2>Fontes e importância</h2>
      <p>As fontes mais intensas são fusões de buracos negros e estrelas de nêutrons, além de supernovas e rotações de estrelas assimétricas. As ondas carregam informação sobre esses eventos que a luz não consegue revelar.</p>
      <p>A astronomia de ondas gravitacionais permite estudar objetos invisíveis, como buracos negros, e testar a relatividade geral em regimes extremos. Em 2017, a fusão de estrelas de nêutrons foi observada também em luz.</p>
      <div class="lesson-note"><strong>Ondas gravitacionais não são ondas de gravidade</strong><p>Elas não são variações da força gravitacional no sentido comum, mas deformações do próprio espaço-tempo que se propagam. Ao passar, esticam e comprimem o espaço em direções perpendiculares.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que os detectores de ondas gravitacionais precisam ser tão grandes?</h3><ol><li>O efeito de uma onda é uma variação relativa de comprimento muito pequena.</li><li>Quanto maior o braço do interferômetro, maior a variação absoluta a medir.</li><li>Braços de quilômetros permitem detectar variações submoleculares.</li></ol><p>Com braços longos, a deformação relativa minúscula se traduz em um deslocamento mensurável, ainda assim menor que o tamanho de um próton.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Por que a fusão de dois buracos negros é uma fonte intensa de ondas gravitacionais?</h3><ol><li>As massas são enormes.</li><li>Elas se aceleram intensamente ao orbitar e coalescer.</li><li>A emissão cresce com a massa e a aceleração.</li></ol><p>A coalescência converte parte da energia do sistema em ondas gravitacionais. No primeiro evento detectado, a potência emitida superou temporariamente a de todas as estrelas visíveis juntas.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ondas gravitacionais são ondulações do espaço-tempo previstas pela relatividade geral. Viajam à velocidade da luz e são geradas por massas aceleradas assimetricamente. Foram detectadas pelo LIGO em 2015.</p></section>`,
    review: `<h2>Revisão · ondas gravitacionais</h2><ul><li>Previstas por Einstein em 1916.</li><li>Ondulações do espaço-tempo.</li><li>Viajam à velocidade da luz.</li><li>Geradas por fusões de buracos negros e estrelas de nêutrons.</li><li>Detectadas pelo LIGO em 2015.</li></ul><p><strong>Teste rápido:</strong> a primeira detecção ocorreu em 2015, pelo LIGO.</p>`,
    questions: [
      {question:'Ondas gravitacionais são:',options:['Ondas sonoras no espaço.','Ondulações do espaço-tempo.','Ondas eletromagnéticas de baixa frequência.','Partículas de gravidade.','Correntes de éter.'],answer:1,explanation:'Na relatividade geral, a gravidade é curvatura do espaço-tempo. Ondas gravitacionais são oscilações dessa curvatura que se propagam.'},
      {question:'As ondas gravitacionais viajam com velocidade:',options:['Infinita.','Igual à da luz.','Igual à do som no vácuo.','Metade da luz.','Dependente da massa.'],answer:1,explanation:'A relatividade prevê propagação à velocidade da luz, o que foi confirmado pelas observações.'},
      {question:'A primeira detecção de ondas gravitacionais ocorreu em:',options:['1916','1957','1999','2015','2020'],answer:3,explanation:'O LIGO detectou o sinal em setembro de 2015, resultado anunciado em 2016.'},
      {question:'As fontes mais intensas de ondas gravitacionais incluem:',options:['Terremotos.','Fusões de buracos negros e estrelas de nêutrons.','Vibrações de moléculas.','Marés oceânicas.','Relâmpagos.'],answer:1,explanation:'Massas enormes aceleradas assimetricamente geram sinais mais fortes. Fusões de objetos compactos são as fontes principais.'},
      {question:'Os detectores interferométricos medem ondas gravitacionais por meio de:',options:['Variações de temperatura.','Mudanças minúsculas no comprimento dos braços.','Incremento da massa.','Mudança na cor do laser.','Alterações do campo elétrico.'],answer:1,explanation:'A onda deforma o espaço e altera o comprimento relativo dos braços. A interferência entre os feixes revela essa variação.'}
    ]
  }
};
