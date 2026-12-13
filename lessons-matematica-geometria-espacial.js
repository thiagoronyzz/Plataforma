// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaGeometriaEspacial = {
  'matematica::Geometria Espacial e Analítica::Conceitos Fundamentais': {
    intro: 'Sólidos geométricos ocupam espaço e têm faces, arestas e vértices. Reconhecer poliedros, corpos redondos e a relação de Euler é o ponto de partida para calcular áreas e volumes.',
    article: `
      <section id="solidos"><h2>Poliedros e corpos redondos</h2>
      <p>Um sólido geométrico é uma região do espaço com três dimensões. Os poliedros têm faces planas poligonais; os corpos redondos têm superfícies curvas, como cilindros, cones e esferas.</p>
      <p>Nos poliedros, chamamos de face cada polígono da superfície, de aresta cada segmento de encontro entre duas faces e de vértice cada ponto de encontro de arestas. Uma caixa de sapatos tem 6 faces, 12 arestas e 8 vértices.</p>
      <figure class="visual-block"><figcaption>Elementos de um sólido</figcaption><p>Face: polígono da superfície</p><p>Aresta: encontro de duas faces</p><p>Vértice: encontro de arestas</p><p>Volume: espaço ocupado</p><p>Área total: soma das áreas das faces</p></figure></section>
      <section id="euler"><h2>A relação de Euler</h2>
      <p>Em todo poliedro convexo vale V − A + F = 2, em que V é o número de vértices, A o de arestas e F o de faces. Na caixa de sapatos: 8 − 12 + 6 = 2.</p>
      <p>A relação permite descobrir um elemento quando os outros dois são conhecidos. Um poliedro com 12 vértices e 30 arestas tem 20 faces, pois 12 − 30 + F = 2, então F = 20.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um poliedro tem 8 faces e 12 arestas. Quantos vértices ele possui?</h3>
      <p>Usando Euler: V − 12 + 8 = 2, logo V = 2 + 12 − 8 = 6. É o caso do octaedro, formado por oito faces triangulares.</p></div></section>
      <section id="unidades"><h2>Unidades de volume e capacidade</h2>
      <p>O volume é medido em unidades cúbicas: 1 m³ é o espaço de um cubo de 1 m de aresta. As conversões vão de 1 000 em 1 000: 1 m³ = 1 000 dm³ = 1 000 000 cm³.</p>
      <p>A capacidade usa litros: 1 dm³ = 1 L e 1 m³ = 1 000 L. Uma caixa-d’água de 1 m³ comporta mil litros; um copo de 250 mL equivale a 250 cm³.</p>
      <div class="lesson-note"><strong>Área e volume não se confundem</strong><p>Pintar uma parede usa área (m²); encher uma piscina usa volume (m³). Misturar as unidades é o erro mais comum em problemas de sólidos.</p></div></section>
      <section id="planificacao"><h2>Planificação</h2>
      <p>Planificar é “abrir” o sólido em uma figura plana. A planificação do cubo tem seis quadrados; a do cilindro tem dois círculos e um retângulo cuja base é o comprimento da circunferência.</p>
      <p>A planificação explica de onde vêm as fórmulas de área: somamos as áreas das figuras planas que formam a superfície do sólido. É um caminho visual para não decorar fórmulas soltas.</p>      <section id="platonicos"><h2>Os cinco poliedros de Platão</h2>
      <p>Existem apenas cinco poliedros convexos regulares: tetraedro (4 faces triangulares), cubo (6 faces quadradas), octaedro (8 faces triangulares), dodecaedro (12 faces pentagonais) e icosaedro (20 faces triangulares).</p>
      <p>Em cada um deles, todas as faces são polígonos regulares congruentes e todos os vértices recebem o mesmo número de arestas. A relação de Euler é satisfeita: no icosaedro, 12 − 30 + 20 = 2.</p>
      <p>Esses sólidos aparecem em dados, cristais e estruturas geodésicas. Reconhecê-los ajuda a contar elementos sem desenhar: o dodecaedro tem 20 vértices e 30 arestas.</p></section>
</section>
    `,
    review: `<h2>Revisão · conceitos de geometria espacial</h2><ul><li>Poliedros têm faces planas; corpos redondos têm superfícies curvas.</li><li>Face, aresta e vértice são os elementos dos poliedros.</li><li>Euler: V − A + F = 2 em poliedros convexos.</li><li>1 m³ = 1 000 dm³ = 1 000 L.</li><li>Planificar ajuda a entender as fórmulas de área.</li></ul><p><strong>Teste rápido:</strong> caixa com 6 faces, 12 arestas e 8 vértices satisfaz Euler.</p>`,
    questions: [
      {question:'Um poliedro convexo tem 8 faces e 12 arestas. O número de vértices é:',options:['4','6','8','10','12'],answer:1,explanation:'Pela relação de Euler: V − 12 + 8 = 2, então V = 6.'},
      {question:'Em um poliedro com 12 vértices e 30 arestas, o número de faces é:',options:['18','20','22','24','30'],answer:2,explanation:'12 − 30 + F = 2, logo F = 2 + 30 − 12 = 20.'},
      {question:'Uma caixa-d’água cúbica de 1 m³ comporta quantos litros?',options:['10 L','100 L','1 000 L','10 000 L','1 000 000 L'],answer:2,explanation:'1 m³ = 1 000 dm³ e 1 dm³ = 1 L, então a capacidade é 1 000 litros.'},
      {question:'São exemplos de corpos redondos:',options:['cubo e paralelepípedo','pirâmide e prisma','cilindro, cone e esfera','tetraedro e octaedro','prisma e esfera'],answer:2,explanation:'Corpos redondos têm superfícies curvas: cilindro, cone e esfera. Os demais citados são poliedros.'},
      {question:'A planificação de um cilindro é formada por:',options:['seis quadrados','dois círculos e um retângulo','quatro triângulos','um círculo e um triângulo','dois retângulos e um quadrado'],answer:1,explanation:'O cilindro tem duas bases circulares e uma superfície lateral que, aberta, forma um retângulo de base igual ao comprimento da circunferência.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Prismas': {
    intro: 'Prismas são sólidos com duas bases paralelas e faces laterais retangulares. Com três fórmulas — área da base, área lateral e volume — você resolve caixas, blocos e reservatórios.',
    article: `
      <section id="elementos"><h2>Estrutura do prisma</h2>
      <p>Um prisma é formado por duas bases paralelas e congruentes e por faces laterais que são paralelogramos. Quando as arestas laterais são perpendiculares às bases, o prisma é reto; caso contrário, é oblíquo.</p>
      <p>O prisma recebe o nome da base: triangular, quadrangular, pentagonal e assim por diante. A altura h é a distância entre as bases, medida perpendicularmente a elas.</p>
      <figure class="visual-block"><figcaption>Fórmulas do prisma</figcaption><p>Área da base: depende do polígono da base</p><p>Área lateral: A_l = 2p · h (perímetro da base × altura)</p><p>Área total: A_t = A_l + 2 · A_b</p><p>Volume: V = A_b · h</p></figure></section>
      <section id="volume"><h2>Volume e capacidade</h2>
      <p>O volume de um prisma é sempre área da base vezes altura. Um prisma de base triangular com área 12 cm² e altura 10 cm tem volume 120 cm³.</p>
      <p>Em problemas de capacidade, converta o resultado para litros quando o enunciado pedir. Um reservatório prismático de 2 m² de base e 1,5 m de altura tem volume 3 m³, ou 3 000 litros.</p></section>
      <section id="exemplo"><h2>Calcular área total</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um prisma reto de base quadrada com 3 cm de lado e 8 cm de altura.</h3>
      <p>A área da base é 3² = 9 cm², e há duas bases: 18 cm². O perímetro da base é 12 cm, então a área lateral é 12 · 8 = 96 cm². A área total é 96 + 18 = 114 cm² e o volume é 9 · 8 = 72 cm³.</p>
      <p>Observe que a área lateral corresponde a quatro retângulos de 3 por 8. Planificar o prisma ajuda a visualizar cada parcela antes de somar.</p></div></section>
      <section id="diagonal"><h2>Diagonais</h2>
      <p>Em um prisma reto, a diagonal da base é calculada por Pitágoras, e a diagonal do prisma usa a altura: d² = (diagonal da base)² + h². Em um prisma de base quadrada de lado 3 e altura 8, a diagonal da base é 3√2 e a do prisma é √(18 + 64) = √82.</p>
      <div class="lesson-note"><strong>Cuidado com a altura</strong><p>No prisma oblíquo, a aresta lateral é maior que a altura. Usar a aresta como altura infla o volume: a altura é sempre a distância perpendicular entre as bases.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Caixas de papelão, tijolos, vigas, piscinas retangulares e reservatórios de água são prismas. Embalagens otimizadas buscam maximizar volume com o mínimo de material, reduzindo a área total.</p>      <section id="cotidiano"><h2>Cubagem e transporte</h2>
      <p>Em transporte e armazenamento, o volume define quantas unidades cabem em um caminhão ou contêiner. Um contêiner de 12 m por 2,4 m por 2,6 m tem cerca de 74,9 m³, e caixas de 0,6 m³ permitem acomodar 124 unidades se o encaixe for perfeito.</p>
      <p>Na prática, sobra espaço entre as caixas, então se usa um fator de ocupação. Se apenas 80% do volume é aproveitado, cabem cerca de 99 caixas.</p>
      <p>Em obras, a cubagem de terra ou concreto segue a mesma lógica: área da seção vezes comprimento. Uma viga de 0,2 m por 0,3 m e 5 m de comprimento consome 0,3 m³ de concreto.</p></section>
</section>
    `,
    review: `<h2>Revisão · prismas</h2><ul><li>Duas bases congruentes e paralelas; faces laterais retangulares no prisma reto.</li><li>A_l = 2p · h; A_t = A_l + 2A_b.</li><li>V = A_b · h.</li><li>No oblíquo, a aresta lateral não é a altura.</li><li>Prisma de base 9 cm² e altura 8 cm tem volume 72 cm³.</li></ul><p><strong>Teste rápido:</strong> base quadrada de 3 cm com altura 8 cm dá área total 114 cm².</p>`,
    questions: [
      {question:'O volume de um prisma com área da base 12 cm² e altura 10 cm é:',options:['22 cm³','60 cm³','120 cm³','240 cm³','1 200 cm³'],answer:2,explanation:'V = A_b · h = 12 · 10 = 120 cm³.'},
      {question:'Um prisma reto de base quadrada com lado 3 cm e altura 8 cm tem área lateral de:',options:['24 cm²','48 cm²','72 cm²','96 cm²','114 cm²'],answer:3,explanation:'O perímetro da base é 12 cm e a área lateral é 12 · 8 = 96 cm².'},
      {question:'Um reservatório prismático tem base de 2 m² e altura 1,5 m. Sua capacidade em litros é:',options:['300 L','1 500 L','2 000 L','3 000 L','30 000 L'],answer:3,explanation:'V = 2 · 1,5 = 3 m³. Como 1 m³ = 1 000 L, a capacidade é 3 000 litros.'},
      {question:'A área total do prisma de base quadrada (lado 3 cm, altura 8 cm) é:',options:['96 cm²','105 cm²','114 cm²','123 cm²','132 cm²'],answer:2,explanation:'Área lateral 96 cm² mais duas bases de 9 cm²: 96 + 18 = 114 cm².'},
      {question:'Em um prisma oblíquo, a altura é:',options:['igual à aresta lateral','maior que a aresta lateral','a distância perpendicular entre as bases','o perímetro da base','a diagonal da base'],answer:2,explanation:'A altura é sempre medida perpendicularmente às bases, e no prisma oblíquo ela é menor que a aresta lateral.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Cubo e Paralelepípedo': {
    intro: 'Cubo e paralelepípedo são os sólidos mais presentes em provas: caixas, blocos, reservatórios e embalagens. As fórmulas são poucas e derivam do prisma.',
    article: `
      <section id="formulas"><h2>Fórmulas essenciais</h2>
      <p>Paralelepípedo retângulo de dimensões a, b e c: volume V = a · b · c; área total A_t = 2(ab + ac + bc); diagonal D = √(a² + b² + c²).</p>
      <p>Cubo de aresta a: volume V = a³; área total A_t = 6a²; diagonal D = a√3. O cubo é o caso particular em que a = b = c.</p>
      <figure class="visual-block"><figcaption>Cubo: leituras rápidas</figcaption><p>Aresta a: 6 faces quadradas</p><p>Área total: 6a²</p><p>Volume: a³</p><p>Diagonal: a√3</p><p>Dobrar a aresta multiplica a área por 4 e o volume por 8</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma caixa tem 40 cm, 30 cm e 20 cm. Qual é seu volume em litros?</h3>
      <p>V = 40 · 30 · 20 = 24 000 cm³. Como 1 000 cm³ = 1 L, a caixa comporta 24 litros. A área total é 2(1 200 + 800 + 600) = 5 200 cm².</p>
      <p>Se o material da caixa custa R$ 0,02 por cm², o custo seria 5 200 · 0,02 = R$ 104,00. Note como área e volume respondem a perguntas diferentes.</p></div></section>
      <section id="escala"><h2>Efeito de escala</h2>
      <p>Dobrar todas as dimensões de um paralelepípedo multiplica a área por 4 e o volume por 8. É por isso que uma caixa grande não gasta o dobro de material da pequena, mas gasta quatro vezes, e cabe oito vezes mais.</p>
      <p>Em problemas de razão, essa relação aparece como: se dois cubos têm arestas na razão 2:1, seus volumes estão na razão 8:1 e suas áreas na razão 4:1.</p></section>
      <section id="diagonal"><h2>A diagonal e suas aplicações</h2>
      <p>A diagonal do paralelepípedo é o maior segmento interno entre dois vértices. Em uma sala de 6 m por 8 m por 2,5 m, a diagonal é √(36 + 64 + 6,25) = √106,25 ≈ 10,3 m.</p>
      <p>Em um cubo de aresta 5, a diagonal mede 5√3 ≈ 8,66. Esse valor aparece na relação entre cubo e esfera circunscrita, tratada adiante.</p>
      <div class="lesson-note"><strong>Unidades antes da conta</strong><p>Converta todas as dimensões para a mesma unidade antes de multiplicar. Misturar centímetros e metros produz volumes mil vezes maiores ou menores.</p></div>      <section id="otimizacao"><h2>Embalagens e economia de material</h2>
      <p>Entre todos os paralelepípedos de mesmo volume, o cubo é o que tem a menor área superficial. Por isso, quando não há restrições de formato, o cubo economiza material.</p>
      <p>Uma caixa cúbica de 1 m³ tem aresta 1 m e área 6 m². Já uma caixa de 2 m por 1 m por 0,5 m tem o mesmo volume, mas área 2(2 + 1 + 0,5) = 7 m². A diferença de 1 m² representa quase 17% mais material.</p>
      <p>Em projetos reais, o formato é ajustado ao pallet, à prateleira ou ao transporte, e o cubo deixa de ser viável. Ainda assim, a comparação com o cubo serve de referência de eficiência.</p></section>
</section>
    `,
    review: `<h2>Revisão · cubo e paralelepípedo</h2><ul><li>Paralelepípedo: V = abc; A_t = 2(ab + ac + bc).</li><li>Cubo: V = a³; A_t = 6a²; D = a√3.</li><li>Diagonal do paralelepípedo: √(a² + b² + c²).</li><li>Dobrar dimensões: área ×4, volume ×8.</li><li>1 000 cm³ = 1 L.</li></ul><p><strong>Teste rápido:</strong> caixa 40 × 30 × 20 cm tem 24 L e 5 200 cm² de área.</p>`,
    questions: [
      {question:'Um cubo de aresta 4 cm tem volume:',options:['12 cm³','16 cm³','48 cm³','64 cm³','96 cm³'],answer:3,explanation:'V = a³ = 4³ = 64 cm³.'},
      {question:'A área total de um cubo de aresta 4 cm é:',options:['16 cm²','48 cm²','64 cm²','96 cm²','128 cm²'],answer:3,explanation:'A_t = 6a² = 6 · 16 = 96 cm².'},
      {question:'Um paralelepípedo de 40 cm, 30 cm e 20 cm comporta:',options:['2,4 L','12 L','24 L','240 L','2 400 L'],answer:2,explanation:'V = 40 · 30 · 20 = 24 000 cm³ = 24 L.'},
      {question:'A diagonal de um paralelepípedo com dimensões 6 m, 8 m e 2,5 m é aproximadamente:',options:['8,5 m','9,2 m','10,3 m','12,6 m','16,5 m'],answer:2,explanation:'D² = 36 + 64 + 6,25 = 106,25, então D ≈ 10,3 m.'},
      {question:'Se as arestas de um cubo forem dobradas, seu volume fica:',options:['o dobro','o triplo','quatro vezes maior','seis vezes maior','oito vezes maior'],answer:4,explanation:'O volume depende do cubo da aresta: 2³ = 8. A área ficaria 4 vezes maior.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Cilindro': {
    intro: 'O cilindro aparece em latas, canos, tanques e copos. Suas fórmulas vêm da planificação: um retângulo enrolado e dois círculos.',
    article: `
      <section id="formulas"><h2>Fórmulas do cilindro reto</h2>
      <p>Com raio r e altura h: área da base A_b = πr²; área lateral A_l = 2πrh; área total A_t = 2πr(h + r); volume V = πr²h.</p>
      <p>A área lateral é a de um retângulo cuja base é o comprimento da circunferência (2πr) e cuja altura é h. É a planificação que justifica a fórmula.</p>
      <figure class="visual-block"><figcaption>Cilindro: relação entre medidas</figcaption><p>A_l = 2πrh</p><p>A_t = 2πr² + 2πrh</p><p>V = πr²h</p><p>Dobrar o raio quadruplica o volume</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma lata tem raio 5 cm e altura 12 cm. Qual é sua capacidade?</h3>
      <p>V = π · 25 · 12 = 300π ≈ 942 cm³, ou cerca de 942 mL. A área lateral é 2π · 5 · 12 = 120π ≈ 377 cm²; somando as duas bases (2 · 25π = 50π), a área total é 170π ≈ 534 cm².</p>
      <p>Arredondar π para 3,14 é comum em provas. Declarar a aproximação evita divergências com o gabarito.</p></div></section>
      <section id="tanque"><h2>Tanques e volume em litros</h2>
      <p>Um tanque cilíndrico de 1 m de raio e 2 m de altura tem volume π · 1 · 2 = 2π ≈ 6,28 m³, o que corresponde a 6 280 litros.</p>
      <p>Para descobrir a altura necessária para certo volume, isole h: h = V/(πr²). Se um tanque de raio 0,5 m deve conter 1 000 L (1 m³), então h = 1/(π · 0,25) ≈ 1,27 m.</p></section>
      <section id="equivalencia"><h2>Cilindro e prisma</h2>
      <p>Todo prisma e todo cilindro têm volume igual a área da base vezes altura. Essa unidade de raciocínio permite comparar sólidos diferentes: um cilindro e um prisma com a mesma base e a mesma altura têm o mesmo volume.</p>
      <div class="lesson-note"><strong>Raio, não diâmetro</strong><p>Enunciados frequentemente fornecem o diâmetro. Use r = d/2 antes de aplicar qualquer fórmula — trocar um pelo outro erra o volume por um fator 4.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Latas de refrigerante, caixas-d’água, canos, silos e copos são cilindros. A otimização de latas busca minimizar o material para um volume fixo, o que ocorre quando a altura é o dobro do raio.</p>      <section id="oco"><h2>Cilindro oco e espessura</h2>
      <p>Canos e tubos são cilindros vazados. O volume de material é a diferença entre o cilindro externo e o interno: V = πh(R² − r²), em que R é o raio externo e r o interno.</p>
      <p>Um tubo de 1 m de comprimento, raio externo 5 cm e interno 4 cm, tem volume π · 100 · (25 − 16) = 900π ≈ 2 827 cm³ de material.</p>
      <p>Para a capacidade interna, usa-se apenas o raio interno. Distinguir os dois cálculos é essencial em problemas de tubulação, reservatórios com parede e peças industriais.</p></section>
</section>
    `,
    review: `<h2>Revisão · cilindro</h2><ul><li>A_b = πr²; A_l = 2πrh; A_t = 2πr(h + r).</li><li>V = πr²h.</li><li>A área lateral vem da planificação em retângulo.</li><li>1 m³ = 1 000 L.</li><li>Use o raio, nunca o diâmetro diretamente.</li></ul><p><strong>Teste rápido:</strong> lata de raio 5 cm e altura 12 cm tem cerca de 942 mL.</p>`,
    questions: [
      {question:'O volume de um cilindro de raio 5 cm e altura 12 cm é aproximadamente:',options:['188 cm³','377 cm³','471 cm³','942 cm³','1 884 cm³'],answer:3,explanation:'V = π · 25 · 12 = 300π ≈ 942 cm³.'},
      {question:'A área lateral de um cilindro de raio 5 cm e altura 12 cm é aproximadamente:',options:['120 cm²','188 cm²','377 cm²','534 cm²','942 cm²'],answer:2,explanation:'A_l = 2πrh = 2 · 3,14 · 5 · 12 ≈ 377 cm².'},
      {question:'Um tanque cilíndrico de raio 1 m e altura 2 m tem capacidade aproximada de:',options:['628 L','1 256 L','3 140 L','6 280 L','12 560 L'],answer:3,explanation:'V = π · 1 · 2 ≈ 6,28 m³, que equivalem a 6 280 L.'},
      {question:'Se o raio de um cilindro dobra e a altura permanece igual, o volume:',options:['dobra','triplica','quadruplica','fica oito vezes maior','não muda'],answer:2,explanation:'O volume depende de r². Dobrando o raio, o volume é multiplicado por 2² = 4.'},
      {question:'Um cilindro tem diâmetro 10 cm. Seu raio é:',options:['2,5 cm','5 cm','10 cm','20 cm','31,4 cm'],answer:1,explanation:'O raio é metade do diâmetro: 10/2 = 5 cm.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Pirâmide': {
    intro: 'A pirâmide tem uma base poligonal e faces triangulares que se encontram em um vértice. O volume é um terço do prisma de mesma base e altura — relação que resolve muitos problemas.',
    article: `
      <section id="elementos"><h2>Elementos da pirâmide</h2>
      <p>A base é um polígono e as faces laterais são triângulos com um vértice comum. A altura h é a distância do vértice ao plano da base; o apótema da pirâmide é a altura de uma face lateral.</p>
      <p>Quando a base é um polígono regular e o pé da altura é o centro da base, a pirâmide é regular. Nesse caso, as faces laterais são triângulos isósceles congruentes.</p>
      <figure class="visual-block"><figcaption>Fórmulas da pirâmide</figcaption><p>Volume: V = A_b · h/3</p><p>Área lateral: soma das áreas dos triângulos</p><p>Área total: A_l + A_b</p><p>Aresta lateral: obtida por Pitágoras com altura e apótema/raio</p></figure></section>
      <section id="volume"><h2>Volume e comparação com o prisma</h2>
      <p>Uma pirâmide ocupa exatamente um terço do prisma de mesma base e mesma altura. Com base de 30 cm² e altura 9 cm, a pirâmide tem 90 cm³, enquanto o prisma correspondente teria 270 cm³.</p>
      <p>Essa relação é útil em problemas de comparação de capacidades: três pirâmides iguais preenchem um prisma. Também explica por que funis cônicos enchem mais rápido que recipientes cilíndricos equivalentes.</p></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma pirâmide de base quadrada tem lado 6 cm e altura 10 cm. Qual é seu volume?</h3>
      <p>A área da base é 36 cm². O volume é 36 · 10/3 = 120 cm³. A área lateral depende do apótema da face: com metade do lado (3 cm) e altura 10 cm, a altura da face é √(9 + 100) ≈ 10,44 cm.</p>
      <p>Cada face triangular tem área 6 · 10,44/2 ≈ 31,3 cm². As quatro faces somam cerca de 125,3 cm²; com a base, a área total é aproximadamente 161,3 cm².</p></div></section>
      <section id="regular"><h2>Pirâmide regular e tetraedro</h2>
      <p>Em uma pirâmide regular de base quadrada, a aresta lateral é obtida por Pitágoras usando a altura e a metade da diagonal da base. Com lado 6 e altura 10, a metade da diagonal é 3√2 ≈ 4,24 e a aresta lateral é √(18 + 100) ≈ 10,86 cm.</p>
      <p>O tetraedro regular, formado por quatro triângulos equiláteros, é a pirâmide triangular regular. Seu volume, com aresta a, é a³√2/12.</p>
      <div class="lesson-note"><strong>Altura da pirâmide não é altura da face</strong><p>A altura h vai do vértice ao centro da base; a altura da face lateral é maior. Confundir as duas distorce área e volume.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Pirâmides aparecem em arquitetura, em telhados de quatro águas e em embalagens. Em problemas de telhado, o cálculo da área lateral indica a quantidade de telhas necessária.</p>      <section id="euler-piramide"><h2>Contagem de elementos</h2>
      <p>Em uma pirâmide de base com n lados, há n + 1 vértices (os n da base mais o ápice), 2n arestas (n da base e n laterais) e n + 1 faces (n triangulares mais a base).</p>
      <p>Uma pirâmide hexagonal tem, portanto, 7 vértices, 12 arestas e 7 faces, o que confirma Euler: 7 − 12 + 7 = 2.</p>
      <p>Essas contagens resolvem questões que pedem quantas arestas ou faces tem determinado sólido, sem necessidade de desenho — basta identificar o polígono da base.</p></section>
</section>
    `,
    review: `<h2>Revisão · pirâmide</h2><ul><li>Base poligonal e faces triangulares com vértice comum.</li><li>V = A_b · h/3.</li><li>Uma pirâmide equivale a um terço do prisma de mesma base e altura.</li><li>Altura da pirâmide ≠ altura da face lateral.</li><li>Pirâmide regular: faces laterais isósceles congruentes.</li></ul><p><strong>Teste rápido:</strong> base 36 cm² com altura 10 cm dá volume 120 cm³.</p>`,
    questions: [
      {question:'Uma pirâmide tem base de área 30 cm² e altura 9 cm. Seu volume é:',options:['60 cm³','90 cm³','180 cm³','270 cm³','810 cm³'],answer:1,explanation:'V = A_b · h/3 = 30 · 9/3 = 90 cm³.'},
      {question:'O volume de uma pirâmide em relação ao prisma de mesma base e altura é:',options:['o mesmo','o dobro','a metade','um terço','um sexto'],answer:3,explanation:'A pirâmide ocupa exatamente um terço do volume do prisma correspondente.'},
      {question:'Uma pirâmide de base quadrada com lado 6 cm e altura 10 cm tem volume:',options:['60 cm³','90 cm³','120 cm³','180 cm³','360 cm³'],answer:2,explanation:'A_b = 36 cm², então V = 36 · 10/3 = 120 cm³.'},
      {question:'A altura de uma pirâmide é medida:',options:['ao longo de uma aresta lateral','do vértice ao plano da base, perpendicularmente','ao longo de uma face','pela diagonal da base','pela aresta da base'],answer:1,explanation:'A altura é sempre a distância perpendicular entre o vértice e o plano que contém a base.'},
      {question:'O sólido formado por quatro triângulos equiláteros é chamado de:',options:['octaedro','tetraedro regular','prisma triangular','tronco de pirâmide','cubo'],answer:1,explanation:'O tetraedro regular tem quatro faces triangulares equiláteras e é a pirâmide triangular regular.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Cone': {
    intro: 'O cone aparece em funis, casquinhas, silos e chapéus. Suas fórmulas combinam o círculo da base, a geratriz e o volume de um terço do cilindro.',
    article: `
      <section id="formulas"><h2>Fórmulas do cone reto</h2>
      <p>Com raio r, altura h e geratriz g (a distância do vértice a um ponto da borda da base): g² = r² + h²; área lateral A_l = πrg; área total A_t = πr(g + r); volume V = πr²h/3.</p>
      <p>A área lateral vem da planificação em setor circular: o raio do setor é a geratriz e o arco é o comprimento da circunferência da base.</p>
      <figure class="visual-block"><figcaption>Cone reto</figcaption><p>g² = r² + h²</p><p>A_l = πrg</p><p>A_t = πr(g + r)</p><p>V = πr²h/3</p><p>Três cones iguais preenchem um cilindro de mesmo raio e altura</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um cone tem raio 3 cm e altura 4 cm. Qual é seu volume e sua área lateral?</h3>
      <p>A geratriz é √(9 + 16) = 5 cm. O volume é π · 9 · 4/3 = 12π ≈ 37,7 cm³. A área lateral é π · 3 · 5 = 15π ≈ 47,1 cm².</p>
      <p>A área total soma a base (9π ≈ 28,3 cm²): 24π ≈ 75,4 cm². Note o terno 3-4-5 aparecendo entre raio, altura e geratriz.</p></div></section>
      <section id="comparacao"><h2>Cone e cilindro</h2>
      <p>Assim como a pirâmide em relação ao prisma, o cone tem um terço do volume do cilindro de mesma base e altura. Encher um funil cônico e despejar em um copo cilíndrico equivalente exige três viagens.</p>
      <p>Em problemas de comparação, a razão 1:3 resolve rápido. Se o cilindro tem 900 mL, o cone de mesmas dimensões tem 300 mL.</p>
      <div class="lesson-note"><strong>Geratriz não é altura</strong><p>A geratriz é a hipotenusa do triângulo formado por raio e altura. Em um cone de raio 3 e altura 4, a geratriz é 5, não 4.</p></div></section>
      <section id="tronco"><h2>Do cone ao tronco</h2>
      <p>Cortando o cone por um plano paralelo à base, obtêm-se dois sólidos: um cone menor, semelhante ao original, e um tronco de cone. A razão de semelhança entre as alturas define a razão entre raios e entre volumes (ao cubo).</p>
      <p>Esse é o princípio dos copos descartáveis e dos baldes truncados. O volume do tronco será tratado no subtópico específico.</p></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Casquinhas de sorvete, funis, silos, coberturas de torres e chapéus de festa são cones. Em problemas de armazenamento, a capacidade é o volume interno, não o externo.</p>      <section id="equilatero"><h2>Cone equilátero e ângulo do setor</h2>
      <p>O cone equilátero tem geratriz igual ao diâmetro da base: g = 2r. Nesse caso, a secção meridiana é um triângulo equilátero e a altura vale r√3.</p>
      <p>O setor circular da planificação tem ângulo central α dado por 360° · r/g. Com r = 3 e g = 6, α = 180°: a lateral do cone equilátero é um semicírculo.</p>
      <p>Esse resultado ajuda a visualizar a área lateral e a comparar cones com o mesmo volume, mas aberturas diferentes.</p></section>
</section>
    `,
    review: `<h2>Revisão · cone</h2><ul><li>g² = r² + h².</li><li>A_l = πrg; A_t = πr(g + r).</li><li>V = πr²h/3.</li><li>O cone é um terço do cilindro de mesma base e altura.</li><li>Geratriz é maior que a altura.</li></ul><p><strong>Teste rápido:</strong> raio 3 e altura 4 dão geratriz 5 e volume 12π.</p>`,
    questions: [
      {question:'Um cone tem raio 3 cm e altura 4 cm. Sua geratriz mede:',options:['3,5 cm','4 cm','5 cm','7 cm','12 cm'],answer:2,explanation:'g² = 3² + 4² = 25, então g = 5 cm.'},
      {question:'O volume do cone de raio 3 cm e altura 4 cm é aproximadamente:',options:['12 cm³','37,7 cm³','75,4 cm³','113 cm³','150,8 cm³'],answer:1,explanation:'V = π · 9 · 4/3 = 12π ≈ 37,7 cm³.'},
      {question:'A área lateral do cone de raio 3 cm e geratriz 5 cm é aproximadamente:',options:['15 cm²','31,4 cm²','47,1 cm²','75,4 cm²','94,2 cm²'],answer:2,explanation:'A_l = πrg = 3,14 · 3 · 5 ≈ 47,1 cm².'},
      {question:'Um cilindro tem 900 mL. Um cone de mesmo raio e altura tem:',options:['100 mL','300 mL','450 mL','900 mL','2 700 mL'],answer:1,explanation:'O cone tem um terço do volume do cilindro: 900/3 = 300 mL.'},
      {question:'A planificação da superfície lateral de um cone é:',options:['um retângulo','um triângulo','um setor circular','um círculo','um trapézio'],answer:2,explanation:'Ao abrir a lateral do cone, obtém-se um setor circular cujo raio é a geratriz e cujo arco é o comprimento da circunferência da base.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Esfera': {
    intro: 'A esfera é perfeitamente simétrica: seu volume e sua área dependem apenas do raio. Bolas, planetas, gotas e bolhas são modelados por ela.',
    article: `
      <section id="formulas"><h2>Volume e área</h2>
      <p>Para uma esfera de raio r: volume V = 4πr³/3 e área da superfície A = 4πr². O diâmetro é 2r e o círculo máximo (a maior seção plana) tem área πr².</p>
      <p>Uma esfera de raio 3 cm tem volume 4π · 27/3 = 36π ≈ 113 cm³ e área 4π · 9 = 36π ≈ 113 cm². A coincidência numérica ocorre porque r = 3.</p>
      <figure class="visual-block"><figcaption>Fórmulas da esfera</figcaption><p>V = 4πr³/3</p><p>A = 4πr²</p><p>Seção máxima: círculo de área πr²</p><p>Dobrar o raio multiplica a área por 4 e o volume por 8</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma bola tem 20 cm de diâmetro. Quantos litros de ar ela comporta?</h3>
      <p>O raio é 10 cm. V = 4π · 1 000/3 ≈ 4 189 cm³, ou aproximadamente 4,19 litros.</p>
      <p>Se a bola fosse inflada ao dobro do raio (40 cm de diâmetro), o volume seria 8 vezes maior: cerca de 33,5 litros. É por isso que pequenas diferenças de diâmetro mudam muito a capacidade.</p></div></section>
      <section id="secao"><h2>Seções e distâncias</h2>
      <p>Qualquer corte plano em uma esfera produz um círculo. Se o plano passa pelo centro, o círculo tem raio r (círculo máximo); se está a uma distância d do centro, o raio da seção é √(r² − d²).</p>
      <p>Essa relação é uma aplicação de Pitágoras no espaço e aparece em problemas de bolas cortadas, calotas e tanques esféricos.</p>
      <div class="lesson-note"><strong>Área não é volume</strong><p>A superfície de uma esfera de raio 3 mede 36π cm², e o volume 36π cm³. Os números coincidem apenas porque r = 3, mas as unidades são diferentes.</p></div></section>
      <section id="aplicacao"><h2>Aplicações e comparações</h2>
      <p>Entre todos os sólidos de mesmo volume, a esfera é a que tem menor área superficial — razão pela qual gotas e bolhas assumem forma esférica. Em embalagens, isso significa economia de material.</p>
      <p>Planetas e satélites são modelados como esferas, e o volume permite estimar densidades e massas quando a densidade é conhecida.</p>      <section id="fuso"><h2>Fusos e coordenadas</h2>
      <p>A superfície da esfera pode ser dividida em fusos, como os gomos de uma laranja. A área de um fuso de ângulo α é 4πr² · α/360°.</p>
      <p>Com 24 fusos de 15° cada, a área de um deles em uma esfera de raio 6 é 144π/24 = 6π ≈ 18,85 cm². É a mesma ideia usada para dividir a Terra em 24 fusos horários.</p>
      <p>Em problemas de geografia matemática, a distância entre dois pontos no equador é um arco de circunferência: 1° corresponde a cerca de 111 km.</p></section>
</section>
    `,
    review: `<h2>Revisão · esfera</h2><ul><li>A = 4πr²; V = 4πr³/3.</li><li>Diâmetro = 2r.</li><li>Seção a distância d do centro tem raio √(r² − d²).</li><li>Dobrar r: área ×4 e volume ×8.</li><li>Entre sólidos de mesmo volume, a esfera tem a menor área.</li></ul><p><strong>Teste rápido:</strong> bola de 20 cm de diâmetro comporta cerca de 4,19 L.</p>`,
    questions: [
      {question:'O volume de uma esfera de raio 3 cm é aproximadamente:',options:['28,3 cm³','37,7 cm³','113 cm³','339 cm³','904 cm³'],answer:2,explanation:'V = 4π · 27/3 = 36π ≈ 113 cm³.'},
      {question:'A área da superfície de uma esfera de raio 3 cm é aproximadamente:',options:['28,3 cm²','56,5 cm²','113 cm²','226 cm²','339 cm²'],answer:2,explanation:'A = 4πr² = 4 · 3,14 · 9 ≈ 113 cm².'},
      {question:'Uma bola tem 20 cm de diâmetro. Seu volume aproximado, em litros, é:',options:['2,09 L','4,19 L','8,38 L','16,7 L','33,5 L'],answer:1,explanation:'r = 10 cm. V = 4π · 1 000/3 ≈ 4 189 cm³ ≈ 4,19 L.'},
      {question:'Dobrando o raio de uma esfera, seu volume fica:',options:['o dobro','o triplo','quatro vezes maior','seis vezes maior','oito vezes maior'],answer:4,explanation:'O volume depende de r³. Com o dobro do raio, o volume é multiplicado por 8.'},
      {question:'Um plano corta uma esfera de raio 5 a 3 unidades do centro. O raio da seção é:',options:['2','3','4','5','8'],answer:2,explanation:'Relação pitagórica: √(25 − 9) = √16 = 4.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Troncos': {
    intro: 'Troncos surgem quando um sólido é cortado por um plano paralelo à base. São a forma de baldes, copos, torres e silos — e têm fórmulas próprias.',
    article: `
      <section id="tronco-piramide"><h2>Tronco de pirâmide</h2>
      <p>Ao cortar uma pirâmide por um plano paralelo à base, a parte de baixo é o tronco. Suas bases são polígonos semelhantes, com áreas A e a, e a altura é a distância entre os planos das bases.</p>
      <p>O volume é V = h/3 · (A + √(A · a) + a). A raiz do produto aparece porque as áreas são proporcionais ao quadrado da razão de semelhança.</p>
      <figure class="visual-block"><figcaption>Fórmulas dos troncos</figcaption><p>Tronco de pirâmide: V = h/3 · (A + √(A·a) + a)</p><p>Tronco de cone: V = πh/3 · (R² + Rr + r²)</p><p>Tronco de cone: A_l = πg(R + r)</p></figure></section>
      <section id="tronco-cone"><h2>Tronco de cone</h2>
      <p>Com raios R (base maior) e r (base menor) e altura h, o volume é πh/3 · (R² + Rr + r²). A área lateral usa a geratriz do tronco: A_l = πg(R + r).</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um copo tem a forma de tronco de cone com raios 4 cm e 3 cm e altura 9 cm.</h3>
      <p>V = π · 9/3 · (16 + 12 + 9) = 3π · 37 = 111π ≈ 349 cm³, o que corresponde a cerca de 349 mL.</p>
      <p>Se a altura fosse 6 cm, o volume seria 74π ≈ 232 mL. A relação não é linear com a altura porque os raios também influenciam.</p></div></section>
      <section id="semelhanca"><h2>Razão de semelhança</h2>
      <p>O tronco é a diferença entre dois cones semelhantes: o maior, de altura H, e o menor, retirado do topo. A razão entre raios é igual à razão entre alturas, e os volumes variam com o cubo dessa razão.</p>
      <p>Se um cone de altura 12 é cortado a 4 do vértice, o cone menor tem um terço da altura e 1/27 do volume do original. O tronco fica com 26/27 do volume.</p>
      <div class="lesson-note"><strong>Não é a média das áreas</strong><p>O volume do tronco não é a média aritmética das áreas multiplicada pela altura. A fórmula com √(A·a) corrige essa aproximação.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Baldes, copos, torres de resfriamento, vasos e silos truncados são troncos. Em problemas de capacidade, é comum comparar o tronco com o cone completo para descobrir a altura do corte.</p>      <section id="comparacao"><h2>Tronco e cilindro equivalente</h2>
      <p>Um tronco de cone com raios 4 e 3 e altura 9 tem cerca de 349 mL. O cilindro de raio 4 e altura 9 teria 452 mL, e o de raio 3 teria 254 mL. O tronco fica entre os dois, mais próximo do maior.</p>
      <p>Essa comparação é útil para estimar capacidades sem decorar a fórmula: o volume do tronco é maior que o do cilindro de raio menor e menor que o do cilindro de raio maior.</p>
      <p>Em baldes e copos, a estimativa rápida ajuda a checar se o resultado calculado é razoável antes de apresentar a resposta.</p></section>
</section>
    `,
    review: `<h2>Revisão · troncos</h2><ul><li>Tronco de pirâmide: V = h/3 · (A + √(A·a) + a).</li><li>Tronco de cone: V = πh/3 · (R² + Rr + r²).</li><li>Área lateral do tronco de cone: πg(R + r).</li><li>A razão entre raios é igual à razão entre alturas.</li><li>O tronco é a diferença entre dois sólidos semelhantes.</li></ul><p><strong>Teste rápido:</strong> tronco de cone com R = 4, r = 3 e h = 9 tem cerca de 349 mL.</p>`,
    questions: [
      {question:'O volume de um tronco de cone de raios 4 cm e 3 cm e altura 9 cm é aproximadamente:',options:['232 mL','279 mL','349 mL','377 mL','471 mL'],answer:2,explanation:'V = π · 3 · (16 + 12 + 9) = 111π ≈ 349 cm³ ≈ 349 mL.'},
      {question:'Na fórmula do volume do tronco de pirâmide aparece o termo:',options:['A + a','√(A · a)','A − a','2A + 2a','A · a'],answer:1,explanation:'A fórmula é h/3 · (A + √(A·a) + a), pois as áreas são proporcionais ao quadrado da razão de semelhança.'},
      {question:'Um cone de altura 12 é cortado a 4 unidades do vértice. A razão entre as alturas do cone menor e do maior é:',options:['1/2','1/3','1/4','2/3','3/4'],answer:1,explanation:'O cone menor tem altura 4 e o maior 12, então a razão é 4/12 = 1/3.'},
      {question:'Um balde tem forma de tronco de cone com bases de raios 10 cm e 8 cm. A área lateral usa:',options:['πg(R − r)','πg(R + r)','2πg(R + r)','πg(R² + r²)','π(R² − r²)'],answer:1,explanation:'A área lateral do tronco de cone é A_l = πg(R + r), em que g é a geratriz do tronco.'},
      {question:'Cortando um cone de altura 6 a 3 unidades do vértice, o volume do cone menor em relação ao original é:',options:['1/2','1/3','1/6','1/8','1/27'],answer:3,explanation:'A razão entre alturas é 1/2 e o volume varia com o cubo: (1/2)³ = 1/8.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Sólidos de Revolução': {
    intro: 'Girar uma figura plana em torno de um eixo gera cilindros, cones e esferas. Entender essa origem ajuda a deduzir fórmulas e resolver problemas de torneamento e vasos.',
    article: `
      <section id="geracao"><h2>Como os sólidos nascem do giro</h2>
      <p>Ao girar um retângulo em torno de um de seus lados, obtemos um cilindro. Girando um triângulo retângulo em torno de um cateto, obtemos um cone. Girando um semicírculo em torno do diâmetro, obtemos uma esfera.</p>
      <figure class="visual-block"><figcaption>Figura que gira e sólido gerado</figcaption><p>Retângulo em torno de um lado → cilindro</p><p>Triângulo retângulo em torno de um cateto → cone</p><p>Semicírculo em torno do diâmetro → esfera</p><p>Trapézio retângulo em torno do lado reto → tronco de cone</p></figure></section>
      <section id="medidas"><h2>Identificar raio e altura</h2>
      <p>O eixo de rotação determina a altura; a distância do eixo à borda da figura é o raio. Um retângulo de 4 cm por 7 cm girado em torno do lado de 7 cm gera um cilindro de raio 4 e altura 7, com volume 112π ≈ 352 cm³.</p>
      <p>Se o mesmo retângulo girasse em torno do lado de 4 cm, o cilindro teria raio 7 e altura 4, com volume 196π ≈ 616 cm³. O sólido muda porque o eixo muda.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um triângulo retângulo de catetos 3 cm e 4 cm gira em torno do cateto de 3 cm.</h3>
      <p>O sólido é um cone de raio 4 e altura 3. O volume é π · 16 · 3/3 = 16π ≈ 50,3 cm³ e a geratriz é 5 cm (terno 3-4-5).</p></div></section>
      <section id="vasos"><h2>Vasos e peças torneadas</h2>
      <p>Peças de torno, taças, garrafas e pinos combinam trechos cilíndricos, cônicos e esféricos. O volume total é a soma (ou a diferença) dos volumes de cada trecho.</p>
      <p>Em problemas de capacidade, calcule o volume interno, descontando a espessura das paredes. Uma taça formada por um cone e uma haste cilíndrica tem capacidade igual apenas ao volume interno do cálice.</p></section>
      <section id="secao"><h2>Seções e vistas</h2>
      <p>Um corte longitudinal de um cilindro gera um retângulo; de um cone, um triângulo isósceles; de uma esfera, um círculo. Essas seções aparecem em desenhos técnicos e em questões sobre “vista de corte”.</p>
      <div class="lesson-note"><strong>O eixo define tudo</strong><p>Antes de calcular, localize o eixo de rotação. Ele determina qual dimensão é a altura e qual é o raio — a maior fonte de erro nesse conteúdo.</p></div>      <section id="vazadas"><h2>Peças vazadas e volumes por diferença</h2>
      <p>Peças torneadas frequentemente têm furos. O volume de material é o volume externo menos o volume removido. Um cilindro de raio 3 e altura 10 com um furo central de raio 1 tem volume π · 9 · 10 − π · 1 · 10 = 80π ≈ 251 cm³.</p>
      <p>O mesmo raciocínio vale para tubos, buchas e anéis. Quando o furo é cônico ou esférico, calcula-se separadamente cada parte removida.</p>
      <p>Em problemas de massa, multiplica-se o volume de material pela densidade. Um anel de alumínio com 251 cm³ e densidade 2,7 g/cm³ pesa cerca de 678 g.</p></section>
</section>
    `,
    review: `<h2>Revisão · sólidos de revolução</h2><ul><li>Retângulo girando gera cilindro; triângulo retângulo, cone; semicírculo, esfera.</li><li>Eixo de rotação = altura; distância ao eixo = raio.</li><li>Trapézio retângulo girando gera tronco de cone.</li><li>Peças compostas: somar volumes dos trechos.</li><li>Corte longitudinal do cilindro: retângulo.</li></ul><p><strong>Teste rápido:</strong> retângulo 4 × 7 girando em torno do lado 7 gera cilindro de volume 112π.</p>`,
    questions: [
      {question:'Um retângulo girando em torno de um de seus lados gera:',options:['um cone','um cilindro','uma esfera','uma pirâmide','um tronco de cone'],answer:1,explanation:'O giro de um retângulo em torno de um lado produz um cilindro, com raio igual ao outro lado e altura igual ao lado que serve de eixo.'},
      {question:'Um triângulo retângulo girando em torno de um cateto gera:',options:['cilindro','cone','esfera','prisma','tronco de pirâmide'],answer:1,explanation:'O giro em torno de um cateto descreve um cone de altura igual a esse cateto e raio igual ao outro cateto.'},
      {question:'Um retângulo de 4 cm por 7 cm gira em torno do lado de 7 cm. O volume gerado é aproximadamente:',options:['112 cm³','352 cm³','616 cm³','1 232 cm³','1 960 cm³'],answer:1,explanation:'O cilindro tem raio 4 e altura 7: V = π · 16 · 7 = 112π ≈ 352 cm³.'},
      {question:'Um triângulo retângulo de catetos 3 cm e 4 cm gira em torno do cateto de 3 cm. O sólido gerado tem raio:',options:['2 cm','3 cm','4 cm','5 cm','7 cm'],answer:2,explanation:'O eixo é o cateto de 3 (altura) e o raio é o outro cateto, 4 cm.'},
      {question:'O corte longitudinal de uma esfera produz:',options:['um retângulo','um triângulo','um trapézio','um círculo','um losango'],answer:3,explanation:'Qualquer seção plana de uma esfera é um círculo; no corte pelo centro, o círculo tem raio igual ao da esfera.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Transferência de Volumes entre Sólidos': {
    intro: 'Muitos problemas pedem para despejar um líquido de um recipiente para outro. Igualar volumes e converter unidades resolve a maior parte deles.',
    article: `
      <section id="principio"><h2>Conservação do volume</h2>
      <p>Se um líquido é transferido de um recipiente para outro sem perda, o volume permanece o mesmo. A estratégia é calcular o volume no primeiro sólido e usá-lo como dado no segundo.</p>
      <p>Um tanque cilíndrico de raio 2 m e altura 1,5 m tem volume π · 4 · 1,5 = 6π ≈ 18,85 m³, ou 18 850 litros. Despejando tudo em um reservatório de base 10 m², a altura resultante é 18,85/10 ≈ 1,89 m.</p>
      <figure class="visual-block"><figcaption>Roteiro de resolução</figcaption><p>1. Calcule o volume do sólido de origem</p><p>2. Converta para a unidade pedida (m³, dm³, L)</p><p>3. Use o volume como dado no sólido de destino</p><p>4. Isole a medida procurada</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um cubo de gelo de aresta 4 cm derrete completamente em um copo cilíndrico de raio 2 cm. Qual é a altura da água?</h3>
      <p>O volume do gelo é 4³ = 64 cm³. No cilindro, 64 = π · 4 · h, então h = 64/(4π) ≈ 5,09 cm.</p>
      <p>Se o gelo fosse uma esfera de raio 2, o volume seria 33,5 cm³ e a altura cerca de 2,67 cm. A forma de origem muda o resultado mesmo com o mesmo raio.</p></div></section>
      <section id="tempo"><h2>Vazão e tempo</h2>
      <p>Quando a transferência ocorre com vazão constante, o tempo é volume dividido pela vazão. Uma bomba de 200 L/min enche um tanque de 6 000 L em 30 minutos.</p>
      <p>Se o recipiente tem forma cônica, a altura não cresce linearmente com o tempo: o fundo estreito faz o nível subir rápido no início e devagar depois. Isso aparece em gráficos de enchimento.</p>
      <div class="lesson-note"><strong>Desconte o que já estava lá</strong><p>Ao adicionar líquido a um recipiente parcialmente cheio, o novo volume é a soma. Em problemas de transbordamento, compare o volume total com a capacidade máxima.</p></div></section>
      <section id="comparacao"><h2>Comparar recipientes</h2>
      <p>Um prisma e um cilindro com a mesma base e altura têm volumes iguais; um cone ou pirâmide têm um terço. Com essas relações, é possível resolver comparações sem calcular π ou raízes.</p>
      <p>Um copo cônico e um copo cilíndrico de mesmas dimensões: três copos cônicos enchem o cilíndrico. Essa razão 3:1 aparece constantemente em questões de prova.</p>      <section id="graficos"><h2>Gráficos de enchimento</h2>
      <p>Ao encher recipientes com vazão constante, o gráfico da altura em função do tempo depende da forma. Em um cilindro, a altura cresce linearmente; em um cone com o vértice para baixo, cresce rápido no início e desacelera; com o vértice para cima, ocorre o contrário.</p>
      <p>Em recipientes compostos, como uma garrafa com corpo cilíndrico e gargalo estreito, o gráfico tem trechos com inclinações diferentes. Interpretar esse gráfico é uma habilidade cobrada com frequência.</p>
      <p>Para calcular, divida o recipiente em trechos, calcule o tempo de cada um pela vazão e some. O tempo total é a soma dos tempos parciais.</p></section>
</section>
    `,
    review: `<h2>Revisão · transferência de volumes</h2><ul><li>Sem perda, o volume se conserva entre recipientes.</li><li>Calcule o volume de origem e use no destino.</li><li>Tempo = volume ÷ vazão.</li><li>Cone e pirâmide têm um terço do volume do cilindro e do prisma equivalentes.</li><li>Atenção à conversão entre m³, dm³ e litros.</li></ul><p><strong>Teste rápido:</strong> cubo de 4 cm derretido em cilindro de raio 2 sobe cerca de 5,09 cm.</p>`,
    questions: [
      {question:'Um tanque cilíndrico de raio 2 m e altura 1,5 m tem volume aproximado de:',options:['6,28 m³','9,42 m³','12,56 m³','18,85 m³','37,7 m³'],answer:3,explanation:'V = π · 4 · 1,5 = 6π ≈ 18,85 m³.'},
      {question:'Um cubo de gelo de aresta 4 cm derrete em um cilindro de raio 2 cm. A altura da água é aproximadamente:',options:['3,18 cm','4,0 cm','5,09 cm','6,37 cm','8,0 cm'],answer:2,explanation:'V = 64 cm³ e 64 = π · 4 · h, então h = 64/(4π) ≈ 5,09 cm.'},
      {question:'Uma bomba de 200 L/min enche um tanque de 6 000 L em:',options:['15 min','20 min','30 min','40 min','60 min'],answer:2,explanation:'Tempo = volume/vazão = 6 000/200 = 30 minutos.'},
      {question:'Três copos cônicos de mesmas dimensões enchem um copo cilíndrico porque:',options:['o cone tem o mesmo volume','o cone tem um terço do volume','o cilindro tem metade do volume','o cone tem o dobro do volume','as áreas são iguais'],answer:1,explanation:'Para mesma base e altura, o volume do cone é um terço do volume do cilindro.'},
      {question:'Transferindo 2 m³ de água para um reservatório de base 4 m², a altura atingida é:',options:['0,25 m','0,5 m','0,8 m','1,2 m','2 m'],answer:1,explanation:'V = A_b · h implica 2 = 4 · h, logo h = 0,5 m.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Projeção Ortogonal e Perspectivas 3D': {
    intro: 'Desenhos técnicos representam sólidos por vistas. Saber ler planta, vista frontal e lateral é essencial para interpretar figuras de prova e plantas de imóveis.',
    article: `
      <section id="vistas"><h2>As três vistas principais</h2>
      <p>A vista frontal mostra o objeto de frente; a vista lateral mostra de lado; a vista superior (planta) mostra de cima. Juntas, elas descrevem a forma do sólido.</p>
      <p>Um cilindro em pé tem vista frontal retangular, vista lateral retangular e vista superior circular. Deitado, a vista superior passa a ser retangular e a frontal circular.</p>
      <figure class="visual-block"><figcaption>Vistas de sólidos comuns</figcaption><p>Cilindro em pé: retângulo, retângulo, círculo</p><p>Cone em pé: triângulo, triângulo, círculo com centro</p><p>Esfera: círculo nas três vistas</p><p>Cubo: quadrado nas três vistas</p></figure></section>
      <section id="perspectiva"><h2>Perspectiva e isometria</h2>
      <p>Desenhos em perspectiva mostram três dimensões ao mesmo tempo, com arestas paralelas representadas por linhas paralelas. Na perspectiva isométrica, as três direções formam ângulos de 120°.</p>
      <p>Nesses desenhos, medidas não são lidas diretamente: a escala é distorcida. Use as cotas indicadas ou as vistas ortogonais para obter valores reais.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma peça tem planta retangular de 6 cm por 4 cm e altura 3 cm.</h3>
      <p>A vista frontal mede 6 por 3 e a lateral 4 por 3. A peça é um paralelepípedo de volume 72 cm³. As três vistas permitem reconstruir o sólido.</p></div></section>
      <section id="planificacao"><h2>Planificação e montagem</h2>
      <p>Além das vistas, a planificação mostra a superfície aberta. A planificação do cubo tem seis quadrados dispostos em cruz ou em outros arranjos válidos; nem toda disposição de seis quadrados dobra um cubo.</p>
      <p>Questões de “qual planificação forma o cubo” exigem imaginar a dobra. Um método é escolher uma face como base e verificar se as vizinhas dobram sem sobreposição.</p>
      <div class="lesson-note"><strong>Vistas não bastam sozinhas</strong><p>Objetos diferentes podem ter as mesmas vistas em casos especiais. Em geral, porém, as três vistas ortogonais identificam o sólido com segurança.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Plantas de casas, projetos de móveis, manuais de montagem e desenhos de engenharia usam vistas ortogonais. Interpretar essas representações é uma habilidade cobrada em questões interdisciplinares.</p>      <section id="pilhas"><h2>Pilhas de cubos e contagem</h2>
      <p>Um exercício comum mostra pilhas de cubos em perspectiva e pede o volume. A estratégia é contar por camadas: quantos cubos há na base, na segunda camada e assim por diante.</p>
      <p>Se a base tem 5 cubos, a segunda camada 3 e a terceira 1, o total é 9 cubos. Se cada cubo tem 1 cm de aresta, o volume é 9 cm³ e a área exposta depende das faces visíveis.</p>
      <p>Na vista superior, cada quadrado corresponde a uma coluna; o número escrito em cada um indica a altura da pilha. Somar esses números dá o total de cubos.</p></section>
</section>
    `,
    review: `<h2>Revisão · projeções e vistas</h2><ul><li>Vistas: frontal, lateral e superior (planta).</li><li>Cilindro em pé: duas vistas retangulares e uma circular.</li><li>Na perspectiva, medidas não são lidas diretamente.</li><li>Planificação mostra a superfície aberta.</li><li>As três vistas geralmente identificam o sólido.</li></ul><p><strong>Teste rápido:</strong> esfera tem círculo nas três vistas.</p>`,
    questions: [
      {question:'A vista superior de um cilindro em pé é:',options:['um retângulo','um triângulo','um círculo','um quadrado','um trapézio'],answer:2,explanation:'Olhando de cima, vê-se a base circular do cilindro.'},
      {question:'As vistas de uma esfera são:',options:['três retângulos','três círculos','um círculo e dois retângulos','três quadrados','um triângulo e dois círculos'],answer:1,explanation:'Por sua simetria, a esfera projeta um círculo em qualquer das três vistas ortogonais.'},
      {question:'Uma peça tem planta 6 cm por 4 cm e altura 3 cm, com forma de paralelepípedo. Seu volume é:',options:['36 cm³','54 cm³','72 cm³','96 cm³','144 cm³'],answer:2,explanation:'V = 6 · 4 · 3 = 72 cm³.'},
      {question:'Na perspectiva isométrica, as três direções principais formam ângulos de:',options:['45°','60°','90°','120°','180°'],answer:3,explanation:'Na isometria, os três eixos aparecem igualmente inclinados, formando 120° entre si.'},
      {question:'A planificação de um cubo é formada por:',options:['quatro quadrados','seis quadrados','oito quadrados','seis retângulos iguais','dois quadrados e quatro retângulos'],answer:1,explanation:'O cubo tem seis faces quadradas, então sua planificação é composta por seis quadrados.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Sólidos Inscritos e Circunscritos': {
    intro: 'Quando uma esfera está dentro de um cubo, ou um cilindro dentro de uma esfera, as medidas se relacionam por diagonais, raios e alturas. Esses vínculos resolvem questões de aparência difícil.',
    article: `
      <section id="inscrito"><h2>Inscrito e circunscrito</h2>
      <p>Um sólido está inscrito em outro quando fica totalmente dentro dele, tocando suas faces ou superfícies. Dizemos que o maior está circunscrito ao menor. A relação entre as medidas vem do ponto de contato.</p>
      <figure class="visual-block"><figcaption>Relações clássicas</figcaption><p>Esfera inscrita no cubo: r = a/2</p><p>Esfera circunscrita ao cubo: R = a√3/2</p><p>Cilindro inscrito no cubo: r = a/2 e h = a</p><p>Cone inscrito em cilindro: mesmo raio e altura</p></figure></section>
      <section id="esfera-cubo"><h2>Esfera e cubo</h2>
      <p>Na esfera inscrita, o diâmetro é igual à aresta: 2r = a. Na esfera circunscrita, o diâmetro é a diagonal do cubo: 2R = a√3.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um cubo tem aresta 6 cm. Quais são os volumes da esfera inscrita e da circunscrita?</h3>
      <p>Inscrita: r = 3, V = 4π · 27/3 = 36π ≈ 113 cm³. Circunscrita: R = 3√3, V = 4π · (3√3)³/3 = 4π · 81√3/3 = 108π√3 ≈ 588 cm³.</p>
      <p>A razão entre os volumes é (√3)³ = 3√3 ≈ 5,2, independentemente da aresta do cubo.</p></div></section>
      <section id="cilindro-esfera"><h2>Cilindro e esfera</h2>
      <p>Um cilindro inscrito em uma esfera de raio R tem altura h e raio r relacionados por h² + 4r² = 4R². Quando o cilindro é equilátero (h = 2r), a relação fica 8r² = 4R², ou r = R/√2.</p>
      <p>Já a esfera inscrita em um cilindro tem raio igual ao do cilindro e altura igual ao diâmetro. Nesse caso, o volume da esfera é 2/3 do volume do cilindro — resultado atribuído a Arquimedes.</p>
      <div class="lesson-note"><strong>Procure o ponto de contato</strong><p>A relação entre os sólidos vem sempre de onde eles se tocam: uma face, uma aresta ou um vértice. Desenhar a seção que contém esse ponto costuma revelar um triângulo retângulo.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Bolas dentro de caixas, cápsulas esféricas em tubos, gelo esférico em copos e peças de rolamento são casos de sólidos inscritos. Em problemas de embalagem, a razão entre volumes indica o espaço desperdiçado.</p>      <section id="razoes"><h2>Razões que não dependem da medida</h2>
      <p>Algumas razões entre volumes de sólidos inscritos e circunscritos são constantes. A esfera inscrita no cubo ocupa π/6 ≈ 52,4% do volume do cubo; no cilindro, ocupa 2/3.</p>
      <p>Esses percentuais permitem responder rapidamente questões sobre desperdício de espaço em embalagens, sem calcular raios.</p>
      <p>Um cubo de aresta 10 tem volume 1 000 cm³; a esfera inscrita tem 523,6 cm³, deixando cerca de 476 cm³ de espaço vazio nos cantos.</p></section>
</section>
    `,
    review: `<h2>Revisão · sólidos inscritos</h2><ul><li>Esfera inscrita no cubo: r = a/2.</li><li>Esfera circunscrita ao cubo: R = a√3/2.</li><li>Cilindro inscrito no cubo: r = a/2 e h = a.</li><li>Esfera inscrita em cilindro: V_esfera = (2/3)V_cilindro.</li><li>Use a seção que contém o ponto de contato.</li></ul><p><strong>Teste rápido:</strong> cubo de aresta 6 tem esfera inscrita de raio 3 e volume 36π.</p>`,
    questions: [
      {question:'Uma esfera está inscrita em um cubo de aresta 10 cm. Seu raio é:',options:['2,5 cm','5 cm','10 cm','5√3 cm','10√3 cm'],answer:1,explanation:'Na esfera inscrita, o diâmetro é igual à aresta: 2r = 10, então r = 5 cm.'},
      {question:'A esfera circunscrita a um cubo de aresta a tem raio:',options:['a/2','a','a√2/2','a√3/2','a√3'],answer:3,explanation:'O diâmetro da esfera circunscrita é a diagonal do cubo, a√3. Logo R = a√3/2.'},
      {question:'Uma esfera de raio 3 cm está inscrita em um cubo. A aresta do cubo é:',options:['3 cm','4,5 cm','6 cm','9 cm','12 cm'],answer:2,explanation:'A aresta é igual ao diâmetro da esfera: 2 · 3 = 6 cm.'},
      {question:'A razão entre o volume da esfera inscrita em um cilindro e o volume do cilindro é:',options:['1/3','1/2','2/3','3/4','1'],answer:2,explanation:'A esfera tem raio r e o cilindro altura 2r: V_esfera/V_cilindro = (4πr³/3)/(2πr³) = 2/3.'},
      {question:'Um cilindro equilátero (altura igual ao diâmetro) está inscrito em uma esfera de raio R. Seu raio é:',options:['R/2','R/√2','R','R√2','2R'],answer:1,explanation:'Para o cilindro inscrito vale h² + 4r² = 4R². Com h = 2r, fica 4r² + 4r² = 4R², ou seja, r² = R²/2 e r = R/√2.'}
    ]
  }
};
