// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaGeometriaPlana = {
  'matematica::Geometria Plana e Trigonometria::Conceitos Fundamentais': {
    intro: 'Ponto, reta e plano são as peças básicas da geometria. Reconhecer posições relativas e usar a notação correta é o que permite ler figuras e resolver problemas de medida.',
    article: `
      <section id="entes"><h2>Os entes primitivos</h2>
      <p>Ponto, reta e plano não têm definição formal: são aceitos como ideias iniciais. O ponto indica posição e é nomeado com letra maiúscula. A reta é infinita nos dois sentidos e também recebe letra maiúscula. O plano é infinito em duas direções e costuma ser nomeado com letra grega.</p>
      <p>Quando limitamos uma reta, surgem outros objetos: o segmento tem duas extremidades, e a semirreta tem uma origem e segue indefinidamente em um sentido. O segmento de extremidades A e B é escrito AB; seu comprimento é indicado por AB.</p>
      <figure class="visual-block"><figcaption>Vocabulário mínimo</figcaption><p>Ponto: A, B, C — sem dimensão</p><p>Reta: r, s, t — uma dimensão, infinita</p><p>Segmento: AB — parte da reta entre A e B</p><p>Semirreta: origem A, passa por B e continua</p><p>Plano: α — duas dimensões, infinito</p></figure></section>
      <section id="posicoes"><h2>Posições relativas entre retas</h2>
      <p>Duas retas no plano podem ser paralelas, quando não se encontram, ou concorrentes, quando se cruzam em um único ponto. Entre as concorrentes, o caso mais importante é o das perpendiculares, que formam quatro ângulos retos.</p>
      <p>Três ou mais retas podem ser concorrentes no mesmo ponto ou formar figuras. Quando várias retas paralelas são cortadas por uma transversal, aparecem ângulos com relações especiais — base do Teorema de Tales.</p>
      <p>Já uma reta e um segmento podem se cruzar, ser paralelos ou coincidir. Identificar essas posições ajuda a interpretar desenhos de plantas, mapas e esquemas técnicos.</p></section>
      <section id="medidas"><h2>Medir comprimentos</h2>
      <p>A unidade oficial de comprimento é o metro. Os múltiplos e submúltiplos seguem potências de 10: 1 km = 1 000 m, 1 m = 100 cm, 1 cm = 10 mm. Converter exige multiplicar ou dividir por 10 a cada casa percorrida.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma planta indica um corredor de 2,4 m de comprimento. Quantos centímetros são?</h3>
      <p>De metro para centímetro há duas casas (m → dm → cm), então multiplicamos por 100: 2,4 × 100 = 240 cm. Se quiséssemos milímetros, multiplicaríamos por 1 000 e obteríamos 2 400 mm.</p></div></section>
      <section id="notacao"><h2>Notação e leitura de figuras</h2>
      <p>Em uma figura, marcas iguais em segmentos indicam comprimentos iguais; marcas em ângulos indicam medidas iguais. Um quadradinho no vértice indica ângulo reto, e setas nas retas indicam paralelismo.</p>
      <div class="lesson-note"><strong>Desenho não é medida</strong><p>Uma figura pode estar fora de escala. Nunca conclua que dois lados são iguais apenas porque parecem iguais: use as marcas, os dados do enunciado e as propriedades da figura.</p></div>      <section id="precisao"><h2>Precisão e arredondamento</h2>
      <p>Medidas reais carregam incerteza. Ao converter 2,37 m para centímetros, obtemos 237 cm sem perda; já ao converter 2,375 m para metros com uma casa decimal, o resultado 2,4 m introduz um erro de 2,5 cm.</p>
      <p>Em problemas de prova, a resposta costuma aceitar aproximações declaradas. Escrever “aproximadamente” ao usar π ≈ 3,14 ou √2 ≈ 1,41 evita que o leitor interprete o valor como exato.</p>
      <p>Também é preciso cuidar da coerência: somar 3 m com 40 cm exige converter antes. Misturar unidades é o erro mais frequente em questões de geometria com dados em metros, centímetros e milímetros.</p></section>
</section>
    `,
    review: `<h2>Revisão · conceitos fundamentais</h2><ul><li>Ponto, reta e plano são os entes primitivos da geometria.</li><li>Segmento tem duas extremidades; semirreta, uma origem.</li><li>Retas paralelas não se encontram; concorrentes se cruzam em um ponto.</li><li>Perpendiculares formam quatro ângulos retos.</li><li>1 m = 100 cm = 1 000 mm; 1 km = 1 000 m.</li></ul><p><strong>Teste rápido:</strong> 3,5 m equivalem a 350 cm e a 3 500 mm.</p>`,
    questions: [
      {question:'Uma reta que possui uma origem e continua indefinidamente em um sentido é chamada de:',options:['segmento','semirreta','reta paralela','plano','ponto'],answer:1,explanation:'A semirreta tem origem definida e segue sem fim em um único sentido. O segmento tem duas extremidades e a reta não tem origem.'},
      {question:'Duas retas que se cruzam formando quatro ângulos retos são:',options:['paralelas','concorrentes oblíquas','perpendiculares','coincidentes','transversais'],answer:2,explanation:'Quatro ângulos retos no cruzamento caracterizam retas perpendiculares. Concorrentes oblíquas formam ângulos diferentes de 90 graus.'},
      {question:'Um corredor mede 2,4 m. Esse comprimento em centímetros é:',options:['24 cm','240 cm','2 400 cm','0,24 cm','24 000 cm'],answer:1,explanation:'De metro para centímetro multiplicamos por 100: 2,4 × 100 = 240 cm.'},
      {question:'Em uma figura, dois segmentos com a mesma marca indicam que eles:',options:['são paralelos','têm o mesmo comprimento','formam ângulo reto','são perpendiculares','pertencem a planos diferentes'],answer:1,explanation:'Marcas idênticas em segmentos representam comprimentos iguais. O paralelismo é indicado por setas.'},
      {question:'Sobre retas paralelas é correto afirmar que:',options:['se cruzam em um ponto','formam sempre ângulos retos','não se encontram no plano','têm comprimento limitado','são sempre coincidentes'],answer:2,explanation:'Retas paralelas mantêm sempre a mesma distância e não têm ponto em comum no plano.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Ângulos': {
    intro: 'Ângulo é a abertura entre duas semirretas de mesma origem. Classificar, somar e relacionar ângulos resolve boa parte dos problemas de figuras planas.',
    article: `
      <section id="medida"><h2>Medida e classificação</h2>
      <p>O ângulo é formado por duas semirretas com a mesma origem, chamada vértice. A unidade usual é o grau: uma volta completa tem 360°, meia volta tem 180° e um quarto de volta tem 90°.</p>
      <p>Classificamos em agudo (menor que 90°), reto (igual a 90°), obtuso (entre 90° e 180°) e raso (igual a 180°). Ângulos maiores que 180° são chamados de reentrantes e aparecem em polígonos côncavos.</p>
      <figure class="visual-block"><figcaption>Tipos de ângulo</figcaption><p>Agudo: 35° — abertura menor que o reto</p><p>Reto: 90° — como o canto de uma folha</p><p>Obtuso: 120° — abertura maior que o reto</p><p>Raso: 180° — meia volta</p></figure></section>
      <section id="complementares"><h2>Complementares e suplementares</h2>
      <p>Dois ângulos são complementares quando somam 90° e suplementares quando somam 180°. Se um ângulo mede 37°, seu complemento é 53° e seu suplemento é 143°.</p>
      <p>Essas relações aparecem em problemas com ângulos desconhecidos. Se dois ângulos são complementares e um é o dobro do outro, escrevemos x + 2x = 90° e obtemos x = 30°, com o outro valendo 60°.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>A medida de um ângulo é o triplo do seu suplemento. Qual é o ângulo?</h3>
      <p>Se o ângulo é x, seu suplemento é 180° − x. A condição é x = 3(180° − x), então x = 540° − 3x, ou seja, 4x = 540° e x = 135°.</p>
      <p>Conferindo: o suplemento é 45° e 135° é o triplo de 45°. A resposta faz sentido, pois 135° é um ângulo obtuso.</p></div></section>
      <section id="opostos"><h2>Ângulos opostos pelo vértice</h2>
      <p>Quando duas retas se cruzam, formam quatro ângulos. Os pares que não são adjacentes são opostos pelo vértice e têm sempre a mesma medida; os adjacentes são suplementares.</p>
      <p>Se um dos ângulos mede 70°, o oposto também mede 70° e os outros dois medem 110° cada, pois 70° + 110° = 180°. Essa propriedade permite descobrir todos os ângulos a partir de um só.</p></section>
      <section id="paralelas"><h2>Paralelas cortadas por transversal</h2>
      <p>Uma reta transversal que corta duas paralelas cria oito ângulos. Os correspondentes são iguais, os alternos internos são iguais e os colaterais internos são suplementares.</p>
      <p>É o que permite concluir que, em uma figura com duas retas paralelas, ângulos de 65° e 65° aparecem em posições diferentes. Também fundamenta o resultado de que a soma dos ângulos internos de um triângulo é 180°.</p>
      <div class="lesson-note"><strong>Bissetriz divide ao meio</strong><p>A bissetriz é a semirreta que divide um ângulo em dois iguais. Se um ângulo de 80° é cortado pela bissetriz, surgem dois ângulos de 40°.</p></div>      <section id="soma"><h2>Somar e subtrair medidas</h2>
      <p>Ângulos podem ser somados e subtraídos como números, desde que estejam na mesma unidade. Se dois ângulos medem 38° e 47°, a soma é 85°. Quando o resultado ultrapassa 180° ou 360°, vale reduzir à volta correspondente.</p>
      <p>Em relógios, o ponteiro das horas percorre 30° por hora e o dos minutos 6° por minuto. Às 3 horas, o ângulo entre eles é 90°; às 4 horas e 30 minutos, o menor ângulo é 45°.</p>
      <p>Esse tipo de raciocínio aparece em questões de relógio, hélices e ventiladores, em que a posição dos ponteiros ou pás é descrita por ângulos.</p></section>
</section>
    `,
    review: `<h2>Revisão · ângulos</h2><ul><li>Volta completa: 360°; meia volta: 180°; quarto de volta: 90°.</li><li>Agudo &lt; 90°, reto = 90°, obtuso entre 90° e 180°.</li><li>Complementares somam 90°; suplementares somam 180°.</li><li>Ângulos opostos pelo vértice são iguais.</li><li>Em paralelas cortadas por transversal, correspondentes e alternos internos são iguais.</li></ul><p><strong>Teste rápido:</strong> o complemento de 37° é 53° e o suplemento é 143°.</p>`,
    questions: [
      {question:'O complemento de um ângulo de 37° mede:',options:['43°','53°','63°','143°','323°'],answer:1,explanation:'Complementares somam 90°. Logo, 90° − 37° = 53°.'},
      {question:'O suplemento de um ângulo de 37° mede:',options:['53°','63°','143°','163°','217°'],answer:2,explanation:'Suplementares somam 180°. Assim, 180° − 37° = 143°.'},
      {question:'Dois ângulos são complementares e um é o dobro do outro. O maior deles mede:',options:['30°','45°','60°','90°','120°'],answer:2,explanation:'Se um mede x e o outro 2x, então 3x = 90° e x = 30°. O maior é 2x = 60°.'},
      {question:'Duas retas se cruzam e um dos ângulos formados mede 70°. Os outros três medem:',options:['70°, 70° e 70°','110°, 110° e 110°','70°, 110° e 110°','70°, 70° e 140°','90°, 90° e 110°'],answer:2,explanation:'O ângulo oposto pelo vértice também mede 70°. Os dois adjacentes são suplementares: 180° − 70° = 110° cada.'},
      {question:'A medida cujo suplemento é igual ao triplo do próprio ângulo é:',options:['30°','45°','60°','90°','135°'],answer:1,explanation:'Seja x o ângulo: 180° − x = 3x, então 4x = 180° e x = 45°. O suplemento é 135°, que é o triplo de 45°.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Polígonos': {
    intro: 'Polígonos são figuras fechadas formadas por segmentos. Com duas fórmulas você calcula a soma dos ângulos internos e o número de diagonais de qualquer um deles.',
    article: `
      <section id="definicao"><h2>Definição e nomenclatura</h2>
      <p>Polígono é uma figura plana fechada formada por segmentos de reta que não se cruzam. Os segmentos são os lados; os pontos de encontro, os vértices; os segmentos que unem vértices não consecutivos, as diagonais.</p>
      <p>Os polígonos recebem nome pelo número de lados: triângulo (3), quadrilátero (4), pentágono (5), hexágono (6), heptágono (7), octógono (8), eneágono (9) e decágono (10). Acima disso, é comum dizer “polígono de 12 lados”.</p>
      <p>Um polígono é convexo quando qualquer segmento que une dois de seus pontos fica inteiramente dentro dele. Se existe um “afundamento”, ele é côncavo, e nesse caso aparece um ângulo interno maior que 180°.</p></section>
      <section id="angulos"><h2>Soma dos ângulos internos</h2>
      <p>A soma dos ângulos internos de um polígono convexo de n lados é S = (n − 2) · 180°. A fórmula vem da decomposição em triângulos: de um único vértice saem n − 3 diagonais, que dividem o polígono em n − 2 triângulos.</p>
      <p>Para o pentágono, S = 3 · 180° = 540°. Para o hexágono, S = 4 · 180° = 720°. A soma dos ângulos externos, por sua vez, é sempre 360°, independentemente do número de lados.</p>
      <figure class="visual-block"><figcaption>Somas em polígonos</figcaption><p>Triângulo: 180°</p><p>Quadrilátero: 360°</p><p>Pentágono: 540°</p><p>Hexágono: 720°</p><p>Externos de qualquer convexo: 360°</p></figure></section>
      <section id="diagonais"><h2>Número de diagonais</h2>
      <p>Cada vértice se liga a todos os outros, exceto a si mesmo e aos dois vizinhos. Assim, de cada vértice saem n − 3 diagonais, e o total é d = n(n − 3)/2, pois cada diagonal foi contada duas vezes.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Quantas diagonais tem um polígono de 12 lados?</h3>
      <p>Aplicando a fórmula: d = 12 · (12 − 3)/2 = 12 · 9/2 = 54 diagonais. Para conferir a ordem de grandeza, note que de cada vértice saem 9 diagonais, e 12 · 9 = 108 conta cada uma duas vezes.</p></div></section>
      <section id="regular"><h2>Polígonos regulares</h2>
      <p>Um polígono regular tem todos os lados iguais e todos os ângulos internos iguais. Por isso, cada ângulo interno vale S/n = (n − 2) · 180°/n, e cada externo vale 360°/n.</p>
      <p>No hexágono regular, cada ângulo interno mede 120° e cada externo 60°. No octógono regular, os internos medem 135°. Polígonos regulares aparecem em azulejos, placas e projetos arquitetônicos.</p>
      <div class="lesson-note"><strong>Regular exige as duas condições</strong><p>Ter todos os lados iguais não basta: o losango tem lados iguais, mas ângulos diferentes. Ter todos os ângulos iguais também não basta: o retângulo tem ângulos iguais, mas lados diferentes.</p></div>      <section id="central"><h2>Ângulo central e uso prático</h2>
      <p>Em um polígono regular inscrito em uma circunferência, o ângulo central relativo a cada lado mede 360°/n. No hexágono regular, são 60°; no octógono, 45°.</p>
      <p>Essa relação explica por que o hexágono aparece em colmeias e azulejos: com ângulos de 120°, três hexágonos se encaixam perfeitamente em torno de um vértice, sem deixar espaços. O mesmo ocorre com triângulos equiláteros e quadrados.</p>
      <p>Em projetos de piso, a soma dos ângulos que se encontram em um vértice deve ser 360°. Essa condição decide quais polígonos regulares podem ser usados em ladrilhamento.</p></section>
</section>
    `,
    review: `<h2>Revisão · polígonos</h2><ul><li>Polígono convexo: qualquer segmento interno fica dentro da figura.</li><li>Soma dos internos: (n − 2) · 180°.</li><li>Soma dos externos: 360°.</li><li>Diagonais: n(n − 3)/2.</li><li>Regular: lados e ângulos internos iguais; interno = (n − 2) · 180°/n.</li></ul><p><strong>Teste rápido:</strong> um polígono de 12 lados tem 54 diagonais e soma interna de 1 800°.</p>`,
    questions: [
      {question:'A soma dos ângulos internos de um pentágono é:',options:['360°','450°','540°','720°','900°'],answer:2,explanation:'S = (n − 2) · 180° com n = 5: S = 3 · 180° = 540°.'},
      {question:'Um polígono de 12 lados tem quantas diagonais?',options:['36','44','54','66','108'],answer:2,explanation:'d = n(n − 3)/2 = 12 · 9/2 = 54 diagonais.'},
      {question:'Cada ângulo interno de um hexágono regular mede:',options:['60°','108°','120°','135°','150°'],answer:2,explanation:'A soma interna é 720°. Dividindo por 6 lados, cada ângulo mede 120°.'},
      {question:'A soma dos ângulos externos de um decágono convexo é:',options:['180°','360°','1 080°','1 440°','1 800°'],answer:1,explanation:'A soma dos ângulos externos de qualquer polígono convexo é sempre 360°.'},
      {question:'Um polígono regular cujo ângulo interno mede 135° tem quantos lados?',options:['6','7','8','9','10'],answer:2,explanation:'(n − 2) · 180/n = 135 leva a 180n − 360 = 135n, então 45n = 360 e n = 8. Trata-se do octógono regular.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Quadriláteros e suas Propriedades': {
    intro: 'Quatro lados, quatro ângulos e uma família de figuras com propriedades próprias. Distinguir paralelogramo, retângulo, losango, quadrado e trapézio é decisivo em problemas de área e perímetro.',
    article: `
      <section id="familia"><h2>A família dos quadriláteros</h2>
      <p>Todo quadrilátero convexo tem soma dos ângulos internos igual a 360°. Dentro dessa família, alguns recebem nomes especiais por causa do paralelismo entre lados.</p>
      <p>O paralelogramo tem dois pares de lados paralelos. O retângulo é um paralelogramo com quatro ângulos retos. O losango é um paralelogramo com quatro lados iguais. O quadrado reúne as duas condições: quatro ângulos retos e quatro lados iguais.</p>
      <p>O trapézio tem exatamente um par de lados paralelos, chamados bases. Quando os lados não paralelos são iguais, ele é isósceles; quando um dos lados não paralelos é perpendicular às bases, é retângulo.</p>
      <figure class="visual-block"><figcaption>Hierarquia das figuras</figcaption><p>Paralelogramo: dois pares de lados paralelos</p><p>Retângulo: paralelogramo com 4 ângulos de 90°</p><p>Losango: paralelogramo com 4 lados iguais</p><p>Quadrado: retângulo e losango ao mesmo tempo</p><p>Trapézio: apenas um par de lados paralelos</p></figure></section>
      <section id="propriedades"><h2>Propriedades úteis</h2>
      <p>Em qualquer paralelogramo, os lados opostos são iguais, os ângulos opostos são iguais e os ângulos consecutivos são suplementares. As diagonais se cortam no ponto médio.</p>
      <p>No retângulo, as diagonais são iguais. No losango, as diagonais são perpendiculares e também bissetrizes dos ângulos. No quadrado, valem as duas propriedades ao mesmo tempo.</p>
      <p>No trapézio, os ângulos adjacentes a cada base são suplementares, pois os lados paralelos formam pares de colaterais internos. A base média mede a média aritmética das bases: (B + b)/2.</p></section>
      <section id="exemplo"><h2>Usar as propriedades</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em um paralelogramo, um ângulo interno mede 65°. Quais são os outros três?</h3>
      <p>O ângulo oposto também mede 65°. Os consecutivos são suplementares, então medem 180° − 65° = 115° cada. A soma confere: 65° + 115° + 65° + 115° = 360°.</p>
      <p>Um trapézio com bases 14 cm e 8 cm tem base média igual a (14 + 8)/2 = 11 cm. Esse valor aparece em problemas de terrenos e de reforço estrutural.</p></div></section>
      <section id="perimetro"><h2>Perímetro e casos de prova</h2>
      <p>O perímetro é a soma dos lados. Em um retângulo de base b e altura h, P = 2(b + h). Em um quadrado de lado L, P = 4L. Conhecer o perímetro e uma relação entre os lados permite montar equações.</p>
      <p>Se um retângulo tem perímetro 36 cm e a base é o dobro da altura, então 2(2h + h) = 36, logo h = 6 cm e a base mede 12 cm. A área, nesse caso, seria 72 cm².</p>
      <div class="lesson-note"><strong>Quadrado é caso particular</strong><p>Todo quadrado é retângulo e é losango, mas nem todo retângulo é quadrado. Em questões de “verdadeiro ou falso”, essa hierarquia é cobrada com frequência.</p></div>      <section id="diagonais"><h2>Diagonais e cálculo de lados</h2>
      <p>Todo quadrilátero tem duas diagonais, e a fórmula n(n − 3)/2 confirma: 4 · 1/2 = 2. No paralelogramo, elas se cortam no ponto médio; no losango, são perpendiculares.</p>
      <p>Em um losango de diagonais 8 cm e 6 cm, o encontro das diagonais forma quatro triângulos retângulos de catetos 4 cm e 3 cm. A hipotenusa de cada um é 5 cm, que é o lado do losango — uma aplicação direta de Pitágoras.</p>
      <p>Já em um retângulo de 6 cm por 8 cm, a diagonal mede 10 cm. Comparar essas duas situações mostra como a mesma figura pode exigir estratégias diferentes conforme as propriedades envolvidas.</p></section>
</section>
    `,
    review: `<h2>Revisão · quadriláteros</h2><ul><li>Soma dos ângulos internos: 360°.</li><li>Paralelogramo: lados e ângulos opostos iguais; consecutivos suplementares.</li><li>Retângulo: diagonais iguais. Losango: diagonais perpendiculares.</li><li>Trapézio: um par de bases paralelas; base média = (B + b)/2.</li><li>Quadrado é retângulo e losango simultaneamente.</li></ul><p><strong>Teste rápido:</strong> em um paralelogramo com ângulo de 65°, os outros medem 65°, 115° e 115°.</p>`,
    questions: [
      {question:'Em um paralelogramo, um ângulo interno mede 65°. Os demais medem:',options:['65°, 65° e 65°','115°, 115° e 115°','65°, 115° e 115°','65°, 65° e 130°','90°, 90° e 115°'],answer:2,explanation:'O ângulo oposto é igual (65°) e os consecutivos são suplementares (115° cada). A soma fecha 360°.'},
      {question:'Um trapézio tem bases de 14 cm e 8 cm. Sua base média mede:',options:['6 cm','10 cm','11 cm','12 cm','22 cm'],answer:2,explanation:'A base média é a média aritmética das bases: (14 + 8)/2 = 11 cm.'},
      {question:'Sobre as diagonais de um losango, é correto afirmar que:',options:['são iguais','são perpendiculares','são paralelas entre si','têm o mesmo comprimento dos lados','não se cruzam'],answer:1,explanation:'No losango, as diagonais se cruzam em ângulo reto e dividem os ângulos ao meio. Iguais são as diagonais do retângulo.'},
      {question:'Um retângulo tem perímetro 36 cm e a base é o dobro da altura. A altura mede:',options:['4 cm','6 cm','9 cm','12 cm','18 cm'],answer:1,explanation:'Com altura h e base 2h: 2(2h + h) = 36, então 6h = 36 e h = 6 cm. A base mede 12 cm.'},
      {question:'Qual figura é, ao mesmo tempo, retângulo e losango?',options:['trapézio isósceles','paralelogramo qualquer','quadrado','pentágono regular','retângulo não quadrado'],answer:2,explanation:'O quadrado tem quatro ângulos retos (como o retângulo) e quatro lados iguais (como o losango), reunindo as duas propriedades.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Triângulos': {
    intro: 'O triângulo é a figura mais rígida da geometria: define estruturas, permite calcular ângulos e serve de base para áreas e semelhanças. Aqui você organiza classificação, soma dos ângulos e condições de existência.',
    article: `
      <section id="classificacao"><h2>Classificação por lados e por ângulos</h2>
      <p>Quanto aos lados, o triângulo é equilátero (três lados iguais), isósceles (dois lados iguais) ou escaleno (três lados diferentes). Quanto aos ângulos, é acutângulo (três agudos), retângulo (um ângulo reto) ou obtusângulo (um ângulo obtuso).</p>
      <p>As classificações se combinam: um triângulo isósceles pode ser retângulo, e o equilátero é sempre acutângulo, com três ângulos de 60°.</p>
      <figure class="visual-block"><figcaption>Propriedades por tipo</figcaption><p>Equilátero: 3 lados iguais, 3 ângulos de 60°</p><p>Isósceles: 2 lados iguais, ângulos da base iguais</p><p>Escaleno: lados e ângulos todos diferentes</p><p>Retângulo: um ângulo de 90°, lados chamados catetos e hipotenusa</p></figure></section>
      <section id="angulos"><h2>Soma dos ângulos e ângulo externo</h2>
      <p>A soma dos ângulos internos de qualquer triângulo é 180°. Com isso, dois ângulos determinam o terceiro: se dois medem 50° e 60°, o terceiro mede 70°.</p>
      <p>O ângulo externo é formado pelo prolongamento de um lado e é sempre igual à soma dos dois ângulos internos não adjacentes. No exemplo, o externo relativo ao ângulo de 70° mede 110°.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em um triângulo isósceles, o ângulo do vértice mede 40°. Quanto medem os ângulos da base?</h3>
      <p>Os ângulos da base são iguais. Somando: 40° + 2x = 180°, logo 2x = 140° e x = 70°. Os três ângulos são 40°, 70° e 70°.</p>
      <p>Se o ângulo do vértice fosse 120°, a base teria 30° cada. Se fosse 180°, a figura deixaria de existir — daí a condição de existência.</p></div></section>
      <section id="existencia"><h2>Condição de existência</h2>
      <p>Três segmentos formam triângulo somente se cada um é menor que a soma dos outros dois. Com 3, 4 e 8, por exemplo, 8 &gt; 3 + 4, então não há triângulo.</p>
      <p>Com 5, 7 e 9, todas as condições valem: 9 &lt; 12, 7 &lt; 14 e 5 &lt; 16. A figura existe e é escalena. Essa verificação é o primeiro passo em problemas que fornecem três medidas.</p></section>
      <section id="cevianas"><h2>Cevianas e pontos notáveis</h2>
      <p>A mediana liga um vértice ao ponto médio do lado oposto; a altura é perpendicular ao lado oposto; a bissetriz divide o ângulo ao meio. No triângulo equilátero, as três coincidem.</p>
      <p>O encontro das medianas é o baricentro, que divide cada mediana na razão 2:1 a partir do vértice. O encontro das alturas é o ortocentro, o das bissetrizes é o incentro e o das mediatrizes é o circuncentro.</p>
      <div class="lesson-note"><strong>Altura pode ficar fora</strong><p>No triângulo obtusângulo, duas alturas caem fora da figura. Isso não é erro de desenho: a altura é definida pela reta suporte do lado.</p></div>      <section id="congruencia"><h2>Congruência</h2>
      <p>Dois triângulos são congruentes quando têm lados e ângulos correspondentes iguais — mesma forma e mesmo tamanho. Os critérios de congruência são LLL (três lados), LAL (dois lados e o ângulo entre eles), ALA (dois ângulos e o lado entre eles) e LAAo (lado, ângulo adjacente e ângulo oposto).</p>
      <p>Congruência é mais forte que semelhança: na semelhança, as medidas podem mudar, desde que proporcionais. Dois triângulos equiláteros de lados diferentes são semelhantes, mas não congruentes.</p>
      <p>Em problemas de demonstração, identificar a congruência justifica a igualdade de segmentos e ângulos. É o argumento que sustenta propriedades como a da mediana do triângulo isósceles, que também é altura e bissetriz.</p></section>
</section>
    `,
    review: `<h2>Revisão · triângulos</h2><ul><li>Soma dos ângulos internos: 180°.</li><li>Ângulo externo = soma dos dois internos não adjacentes.</li><li>Equilátero: 60° em cada ângulo; isósceles: ângulos da base iguais.</li><li>Existência: cada lado é menor que a soma dos outros dois.</li><li>Baricentro divide a mediana na razão 2:1.</li></ul><p><strong>Teste rápido:</strong> ângulos de 50° e 60° deixam o terceiro em 70°.</p>`,
    questions: [
      {question:'Um triângulo tem ângulos de 50° e 60°. O terceiro ângulo mede:',options:['60°','70°','80°','90°','110°'],answer:1,explanation:'A soma é 180°: 180° − 50° − 60° = 70°.'},
      {question:'Em um triângulo isósceles, o ângulo do vértice mede 40°. Cada ângulo da base mede:',options:['40°','50°','70°','80°','140°'],answer:2,explanation:'Restam 140° para dois ângulos iguais, então cada um mede 70°.'},
      {question:'Os segmentos de 3 cm, 4 cm e 8 cm:',options:['formam triângulo equilátero','formam triângulo escaleno','formam triângulo retângulo','não formam triângulo','formam triângulo isósceles'],answer:3,explanation:'8 não é menor que 3 + 4 = 7, então a condição de existência falha e não há triângulo.'},
      {question:'O ângulo externo de um triângulo relativo a um vértice mede 110°. A soma dos dois ângulos internos não adjacentes é:',options:['55°','70°','90°','110°','250°'],answer:3,explanation:'O ângulo externo é igual à soma dos dois internos não adjacentes. Portanto, a soma pedida é 110°.'},
      {question:'Em um triângulo equilátero, cada ângulo interno mede:',options:['30°','45°','60°','90°','120°'],answer:2,explanation:'Como os três ângulos são iguais e somam 180°, cada um mede 180°/3 = 60°.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Triângulo Retângulo e Teorema de Pitágoras': {
    intro: 'O teorema de Pitágoras relaciona os três lados do triângulo retângulo e resolve distâncias, alturas e diagonais em situações do dia a dia.',
    article: `
      <section id="relacao"><h2>A relação fundamental</h2>
      <p>No triângulo retângulo, o lado oposto ao ângulo reto é a hipotenusa (o maior lado); os outros dois são os catetos. O teorema afirma que o quadrado da hipotenusa é a soma dos quadrados dos catetos: a² = b² + c².</p>
      <p>Assim, um triângulo com catetos 3 e 4 tem hipotenusa 5, pois 3² + 4² = 9 + 16 = 25 e √25 = 5. Ternos como 3-4-5, 5-12-13, 6-8-10 e 8-15-17 aparecem com frequência e economizam contas.</p>
      <figure class="visual-block"><figcaption>Ternos pitagóricos comuns</figcaption><p>3, 4, 5 (e múltiplos: 6, 8, 10)</p><p>5, 12, 13</p><p>8, 15, 17</p><p>7, 24, 25</p></figure></section>
      <section id="aplicacao"><h2>Aplicações diretas</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma escada de 5 m está apoiada em uma parede, com a base a 3 m dela. A que altura a escada toca a parede?</h3>
      <p>A escada é a hipotenusa e a distância da base é um cateto. Então 25 = 9 + h², o que dá h² = 16 e h = 4 m.</p>
      <p>O mesmo raciocínio resolve diagonais de retângulos: um retângulo de 6 m por 8 m tem diagonal 10 m, pois 36 + 64 = 100.</p></div></section>
      <section id="inverso"><h2>Reconhecer um triângulo retângulo</h2>
      <p>A recíproca também vale: se em um triângulo o quadrado do maior lado é igual à soma dos quadrados dos outros dois, então ele é retângulo. Com lados 9, 12 e 15, temos 225 = 81 + 144, confirmando o ângulo reto.</p>
      <p>Se o quadrado do maior lado for maior que a soma, o triângulo é obtusângulo; se for menor, é acutângulo. Com 4, 5 e 6: 36 &lt; 16 + 25 = 41, então é acutângulo.</p>
      <div class="lesson-note"><strong>Identifique a hipotenusa primeiro</strong><p>A hipotenusa é sempre o lado oposto ao ângulo reto e o maior lado. Errar essa identificação é a causa mais comum de resultado incorreto.</p></div></section>
      <section id="altura"><h2>Relações métricas auxiliares</h2>
      <p>Quando traçamos a altura relativa à hipotenusa, surgem duas projeções m e n. Valem as relações h² = m · n, b² = a · m e c² = a · n, além de bc = a · h.</p>
      <p>Em um triângulo de hipotenusa 10 e altura 4,8, as projeções satisfazem m · n = 23,04 e m + n = 10. No caso do triângulo 6-8-10, as projeções são 3,6 e 6,4, e a altura é 4,8.</p>      <section id="distancia"><h2>Distância no plano e diagonal do quadrado</h2>
      <p>A distância entre dois pontos de coordenadas (x₁, y₁) e (x₂, y₂) vem de Pitágoras: d = √((x₂ − x₁)² + (y₂ − y₁)²). De (1, 2) a (4, 6), a distância é √(9 + 16) = 5.</p>
      <p>A diagonal do quadrado de lado L é L√2, pois o triângulo formado tem catetos iguais. Com L = 5, a diagonal é 5√2 ≈ 7,07.</p>
      <p>Em terrenos retangulares, a diagonal é usada para conferir se os cantos estão em ângulo reto: se as medidas dos lados e da diagonal formam um terno pitagórico, o esquadro está correto. É o princípio do “3-4-5” usado em obras.</p></section>
</section>
    `,
    review: `<h2>Revisão · Pitágoras</h2><ul><li>a² = b² + c², com a como hipotenusa.</li><li>Ternos comuns: 3-4-5, 5-12-13, 8-15-17.</li><li>Diagonal do retângulo: √(b² + h²).</li><li>Recíproca: quadrado do maior lado igual à soma dos outros dois indica ângulo reto.</li><li>Altura relativa à hipotenusa: h² = m · n.</li></ul><p><strong>Teste rápido:</strong> catetos 6 e 8 dão hipotenusa 10.</p>`,
    questions: [
      {question:'Um triângulo retângulo tem catetos 6 cm e 8 cm. A hipotenusa mede:',options:['9 cm','10 cm','12 cm','14 cm','48 cm'],answer:1,explanation:'a² = 6² + 8² = 36 + 64 = 100, então a = 10 cm. É o terno 6-8-10.'},
      {question:'Uma escada de 5 m está com a base a 3 m da parede. A altura atingida é:',options:['2 m','3 m','4 m','5 m','8 m'],answer:2,explanation:'25 = 9 + h², logo h² = 16 e h = 4 m.'},
      {question:'A diagonal de um retângulo de 6 m por 8 m mede:',options:['7 m','10 m','12 m','14 m','48 m'],answer:1,explanation:'A diagonal é a hipotenusa de um triângulo de catetos 6 e 8: √(36 + 64) = 10 m.'},
      {question:'Um triângulo tem lados 9, 12 e 15. Ele é:',options:['acutângulo','retângulo','obtusângulo','equilátero','inexistente'],answer:1,explanation:'225 = 81 + 144. Como o quadrado do maior lado é igual à soma dos outros dois, o triângulo é retângulo.'},
      {question:'Em um triângulo retângulo, a altura relativa à hipotenusa mede 6 e uma projeção mede 4. A outra projeção mede:',options:['3','6','9','12','16'],answer:2,explanation:'Pela relação h² = m · n: 36 = 4n, então n = 9.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Teorema de Tales e Semelhança de Triângulos': {
    intro: 'Proporcionalidade é o elo entre figuras semelhantes. Com Tales e os critérios de semelhança, você calcula alturas inacessíveis, amplia mapas e resolve plantas em escala.',
    article: `
      <section id="tales"><h2>O Teorema de Tales</h2>
      <p>Quando retas paralelas cortam duas transversais, os segmentos formados em uma delas são proporcionais aos correspondentes na outra. Se as paralelas determinam 4 cm e 6 cm em uma transversal e 6 cm e x na outra, então 4/6 = 6/x, o que dá x = 9 cm.</p>
      <p>O resultado vale para qualquer número de paralelas e é a base do cálculo de distâncias inacessíveis: medindo sombras e réguas, é possível obter a altura de um prédio ou a largura de um rio.</p>
      <figure class="visual-block"><figcaption>Proporção entre transversais</figcaption><p>AB/BC = A'B'/B'C'</p><p>4/6 = 6/x → x = 9</p><p>Quanto maior o segmento em uma transversal, maior o correspondente na outra</p></figure></section>
      <section id="semelhanca"><h2>Semelhança de triângulos</h2>
      <p>Dois triângulos são semelhantes quando têm os três ângulos iguais e os lados correspondentes proporcionais. A razão entre lados correspondentes é a razão de semelhança k.</p>
      <p>Para provar semelhança, não é preciso verificar tudo: basta um dos critérios. Ângulo-Ângulo (AA): dois ângulos iguais. Lado-Ângulo-Lado (LAL): dois lados proporcionais e o ângulo entre eles igual. Lado-Lado-Lado (LLL): os três lados proporcionais.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma pessoa de 1,8 m projeta sombra de 2,4 m, e um poste próximo projeta sombra de 8 m. Qual é a altura do poste?</h3>
      <p>Os raios solares são paralelos, então os triângulos formados são semelhantes por AA. Assim, 1,8/2,4 = h/8. Multiplicando em cruz: 2,4h = 14,4, logo h = 6 m.</p>
      <p>O mesmo raciocínio resolve plantas em escala: um cômodo de 4 cm por 3 cm em escala 1:100 mede 4 m por 3 m na realidade.</p></div></section>
      <section id="razoes"><h2>Razões de perímetro e área</h2>
      <p>Se a razão de semelhança entre dois triângulos é k, a razão entre os perímetros também é k, mas a razão entre as áreas é k². Dobrar os lados multiplica o perímetro por 2 e a área por 4.</p>
      <p>Um triângulo com lados 3, 4 e 5 tem área 6. Outro semelhante com lados 6, 8 e 10 tem área 24 — quatro vezes maior, confirmando a razão k² = 4.</p>
      <div class="lesson-note"><strong>Identifique os lados correspondentes</strong><p>Lados correspondentes são opostos a ângulos iguais. Montar a proporção com pares trocados é o erro mais frequente neste conteúdo.</p></div></section>
      <section id="escalas"><h2>Escalas e mapas</h2>
      <p>Escala é a razão entre a medida no desenho e a medida real, na mesma unidade. Em escala 1:50 000, 1 cm no mapa corresponde a 50 000 cm, ou 500 m, ou 0,5 km.</p>
      <p>Se dois pontos estão a 6 cm no mapa, a distância real é 3 km. Converter unidades antes de calcular é essencial para não misturar centímetros com quilômetros.</p>      <section id="sobrepostos"><h2>Triângulos sobrepostos e bissetriz</h2>
      <p>Uma configuração comum em provas é a de dois triângulos que compartilham um vértice, com lados paralelos. Eles são semelhantes, e a razão entre os lados permite achar medidas desconhecidas.</p>
      <p>Outro resultado útil é o teorema da bissetriz interna: em um triângulo, a bissetriz de um ângulo divide o lado oposto em segmentos proporcionais aos lados adjacentes. Se os lados medem 6 e 9 e o lado oposto mede 10, os segmentos são 4 e 6.</p>
      <p>Ambos os resultados derivam da proporcionalidade entre segmentos e são aplicados em problemas de mapas, ampliações e projetos em escala.</p></section>
</section>
    `,
    review: `<h2>Revisão · Tales e semelhança</h2><ul><li>Tales: paralelas cortam transversais em segmentos proporcionais.</li><li>Semelhança: ângulos iguais e lados correspondentes proporcionais.</li><li>Critérios: AA, LAL e LLL.</li><li>Razão de perímetros = k; razão de áreas = k².</li><li>Escala 1:n significa que 1 unidade no desenho equivale a n unidades reais.</li></ul><p><strong>Teste rápido:</strong> 4/6 = 6/x leva a x = 9.</p>`,
    questions: [
      {question:'Duas retas paralelas cortam transversais formando 4 cm e 6 cm em uma delas e 6 cm e x na outra. O valor de x é:',options:['4','6','8','9','12'],answer:3,explanation:'Pela proporção de Tales: 4/6 = 6/x. Multiplicando em cruz, 4x = 36, logo x = 9 cm.'},
      {question:'Uma pessoa de 1,8 m projeta sombra de 2,4 m e um poste projeta 8 m. A altura do poste é:',options:['4 m','4,8 m','5,4 m','6 m','10,6 m'],answer:3,explanation:'1,8/2,4 = h/8, então 2,4h = 14,4 e h = 6 m.'},
      {question:'Dois triângulos semelhantes têm razão de semelhança 3. A razão entre suas áreas é:',options:['3','6','9','12','27'],answer:2,explanation:'A razão entre áreas é o quadrado da razão de semelhança: 3² = 9.'},
      {question:'Em um mapa na escala 1:50 000, 6 cm correspondem a:',options:['300 m','500 m','1,5 km','3 km','30 km'],answer:3,explanation:'6 cm × 50 000 = 300 000 cm, que equivalem a 3 000 m ou 3 km.'},
      {question:'Dois triângulos têm dois ângulos iguais. Pelo critério AA, eles são:',options:['congruentes','semelhantes','equiláteros','retângulos','impossíveis de comparar'],answer:1,explanation:'Dois ângulos iguais garantem o terceiro também igual (soma 180°), o que caracteriza semelhança pelo critério AA.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Circunferência e Círculo': {
    intro: 'Circunferência é a linha; círculo é a região. Distinguir os dois e dominar raio, diâmetro, arcos e ângulos resolve problemas de rodas, relógios, pizzas e pistas.',
    article: `
      <section id="elementos"><h2>Elementos da circunferência</h2>
      <p>A circunferência é o conjunto de pontos que estão à mesma distância de um ponto central. Essa distância é o raio r. O diâmetro é o dobro do raio e passa pelo centro; a corda é qualquer segmento com extremidades na circunferência.</p>
      <p>A corda máxima é o diâmetro. O arco é a parte da circunferência entre dois pontos, e a região limitada por ela é o círculo. Uma volta completa corresponde a 360° ou a 2π radianos.</p>
      <figure class="visual-block"><figcaption>Medidas principais</figcaption><p>Raio: r</p><p>Diâmetro: d = 2r</p><p>Comprimento da circunferência: C = 2πr</p><p>Área do círculo: A = πr²</p></figure></section>
      <section id="comprimento"><h2>Comprimento e área</h2>
      <p>Com raio 5 cm, o comprimento é C = 2π · 5 = 10π ≈ 31,4 cm e a área é A = π · 25 ≈ 78,5 cm². Dobrar o raio dobra o comprimento e quadruplica a área.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma roda tem 40 cm de raio. Quantos metros ela percorre em 10 voltas?</h3>
      <p>Uma volta equivale ao comprimento: 2π · 40 = 80π ≈ 251,2 cm. Em 10 voltas, percorre 2 512 cm, ou aproximadamente 25,1 m.</p>
      <p>Se a roda girasse 100 vezes, a distância seria de cerca de 251 m. Esse é o princípio do odômetro de bicicletas e do velocímetro.</p></div></section>
      <section id="arcos"><h2>Arcos, setores e ângulos</h2>
      <p>O ângulo central tem vértice no centro e sua medida é igual à do arco correspondente. O ângulo inscrito tem vértice na circunferência e mede metade do ângulo central que determina o mesmo arco.</p>
      <p>Um setor circular é a “fatia” do círculo. Sua área e seu arco são frações do total, proporcionais ao ângulo central: um setor de 90° é um quarto do círculo, com área πr²/4 e arco 2πr/4.</p>
      <div class="lesson-note"><strong>Ângulo inscrito de 90°</strong><p>Se o arco correspondente é um diâmetro (180°), o ângulo inscrito mede 90°. É o Teorema de Tales para a circunferência: todo triângulo inscrito em uma semicircunferência é retângulo.</p></div></section>
      <section id="posicoes"><h2>Posições relativas</h2>
      <p>Uma reta pode ser externa (nenhum ponto em comum), tangente (um ponto) ou secante (dois pontos) à circunferência. A tangente é perpendicular ao raio no ponto de contato.</p>
      <p>Duas circunferências podem ser externas, tangentes externas, secantes, tangentes internas ou internas, dependendo da distância entre centros comparada a r₁ + r₂ e |r₁ − r₂|.</p>      <section id="setor"><h2>Setor, coroa e comprimento de arco</h2>
      <p>O comprimento de um arco de ângulo central α é (α/360°) · 2πr. Com r = 10 cm e α = 90°, o arco mede um quarto de 62,8 cm, ou seja, 15,7 cm. A área do setor correspondente é um quarto de 314 cm²: 78,5 cm².</p>
      <p>A coroa circular é a região entre dois círculos concêntricos. Sua área é π(R² − r²). Com R = 5 e r = 3, a área é π(25 − 9) = 16π ≈ 50,3 cm².</p>
      <p>Esses cálculos aparecem em piscinas com borda, rodas com pneu, anéis e praças com fonte central — situações em que subtrair áreas é parte do problema.</p></section>
</section>
    `,
    review: `<h2>Revisão · circunferência e círculo</h2><ul><li>Circunferência é a linha; círculo é a região.</li><li>d = 2r; C = 2πr; A = πr².</li><li>Ângulo central = medida do arco; inscrito = metade do central.</li><li>Setor: fração do círculo proporcional ao ângulo.</li><li>Tangente é perpendicular ao raio no ponto de contato.</li></ul><p><strong>Teste rápido:</strong> raio 5 cm dá C ≈ 31,4 cm e A ≈ 78,5 cm².</p>`,
    questions: [
      {question:'Uma circunferência tem raio 5 cm. Seu comprimento é aproximadamente:',options:['15,7 cm','25 cm','31,4 cm','78,5 cm','157 cm'],answer:2,explanation:'C = 2πr = 2 · 3,14 · 5 ≈ 31,4 cm.'},
      {question:'A área de um círculo de raio 5 cm é aproximadamente:',options:['31,4 cm²','50 cm²','78,5 cm²','157 cm²','314 cm²'],answer:2,explanation:'A = πr² = 3,14 · 25 ≈ 78,5 cm².'},
      {question:'Uma roda de 40 cm de raio percorre, em uma volta, aproximadamente:',options:['125,6 cm','251,2 cm','502,4 cm','1 256 cm','2 512 cm'],answer:1,explanation:'Uma volta corresponde ao comprimento: 2 · 3,14 · 40 ≈ 251,2 cm.'},
      {question:'Um ângulo inscrito mede 35°. O ângulo central correspondente mede:',options:['17,5°','35°','70°','105°','145°'],answer:2,explanation:'O ângulo inscrito é metade do central. Logo, o central mede 2 · 35° = 70°.'},
      {question:'Dobrando o raio de uma circunferência, sua área:',options:['dobra','triplica','fica quatro vezes maior','fica oito vezes maior','não muda'],answer:2,explanation:'A área depende do quadrado do raio. Ao dobrar r, a área é multiplicada por 2² = 4.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Áreas de Figuras Planas': {
    intro: 'Cada figura tem sua fórmula, mas todas derivam de uma ideia simples: área é a medida da superfície. Organize as fórmulas e evite os erros de unidade mais comuns.',
    article: `
      <section id="formulas"><h2>Fórmulas essenciais</h2>
      <p>Retângulo: A = b · h. Quadrado: A = L². Paralelogramo: A = b · h, com h perpendicular à base. Triângulo: A = b · h/2. Trapézio: A = (B + b) · h/2. Losango: A = D · d/2.</p>
      <p>Círculo: A = πr². A área do triângulo equilátero de lado L é L²√3/4, resultado útil quando aparecem figuras com ângulos de 60°.</p>
      <figure class="visual-block"><figcaption>Resumo das fórmulas</figcaption><p>Retângulo e paralelogramo: base × altura</p><p>Triângulo: metade de base × altura</p><p>Trapézio: média das bases × altura</p><p>Losango: metade do produto das diagonais</p><p>Círculo: π × raio²</p></figure></section>
      <section id="altura"><h2>Altura é sempre perpendicular</h2>
      <p>Em qualquer fórmula com h, a altura é a distância perpendicular entre a base e o lado oposto. Em um paralelogramo inclinado, o lado oblíquo não é altura: usar o lado em vez da altura é um erro clássico.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um terreno tem a forma de trapézio com bases 20 m e 12 m e altura 8 m. Qual é sua área?</h3>\n      <p>A = (20 + 12) · 8/2 = 32 · 4 = 128 m². Se o metro quadrado custa R$ 150,00, o terreno vale R$ 19 200,00.</p></div></section>
      <section id="unidades"><h2>Unidades de área</h2>
      <p>As unidades de área crescem de 100 em 100: 1 m² = 100 dm² = 10 000 cm². Já 1 km² = 1 000 000 m². Converter área exige multiplicar ou dividir por 100 a cada casa.</p>
      <p>Um hectare (ha) equivale a 10 000 m², e um alqueire paulista equivale a 24 200 m². Essas unidades aparecem em questões agrárias e imobiliárias.</p></section>
      <section id="aplicacao"><h2>Escolher a fórmula certa</h2>
      <p>Identifique a figura, escreva a fórmula e substitua apenas depois de converter todas as medidas para a mesma unidade. Em problemas de custo, multiplique a área pelo valor unitário.</p>
      <div class="lesson-note"><strong>Perímetro não é área</strong><p>Perímetro mede o contorno em unidades lineares; área mede a superfície em unidades quadradas. Cercar um terreno usa perímetro; calcular o piso usa área.</p></div>      <section id="triangulo-lados"><h2>Área do triângulo por outros caminhos</h2>
      <p>Quando a altura não é dada, mas os três lados são conhecidos, a fórmula de Heron resolve: com lados a, b e c e semiperímetro p = (a + b + c)/2, a área é √(p(p − a)(p − b)(p − c)). Com lados 3, 4 e 5, p = 6 e a área é √(6 · 3 · 2 · 1) = 6.</p>
      <p>Outra alternativa é usar dois lados e o ângulo entre eles: A = (1/2) · b · c · sen A. Com lados 6 e 8 formando 30°, a área é 0,5 · 6 · 8 · 0,5 = 12.</p>
      <p>Escolher entre as fórmulas depende dos dados disponíveis. Em provas, a fórmula com seno costuma aparecer quando o enunciado fornece um ângulo notável.</p></section>
</section>
    `,
    review: `<h2>Revisão · áreas planas</h2><ul><li>Retângulo: b · h; quadrado: L².</li><li>Triângulo: b · h/2; trapézio: (B + b) · h/2.</li><li>Losango: D · d/2; círculo: πr².</li><li>h é sempre perpendicular à base.</li><li>Unidades de área variam de 100 em 100.</li></ul><p><strong>Teste rápido:</strong> trapézio de bases 20 e 12 com altura 8 tem área 128 m².</p>`,
    questions: [
      {question:'A área de um trapézio com bases 20 m e 12 m e altura 8 m é:',options:['96 m²','112 m²','128 m²','144 m²','256 m²'],answer:2,explanation:'A = (20 + 12) · 8/2 = 32 · 4 = 128 m².'},
      {question:'Um losango tem diagonais 10 cm e 6 cm. Sua área é:',options:['16 cm²','30 cm²','32 cm²','60 cm²','120 cm²'],answer:1,explanation:'A = D · d/2 = 10 · 6/2 = 30 cm².'},
      {question:'Um triângulo tem base 12 cm e altura 7 cm. Sua área é:',options:['19 cm²','21 cm²','42 cm²','84 cm²','168 cm²'],answer:2,explanation:'A = b · h/2 = 12 · 7/2 = 42 cm².'},
      {question:'Uma área de 3 m² corresponde a quantos centímetros quadrados?',options:['300 cm²','3 000 cm²','30 000 cm²','300 000 cm²','3 000 000 cm²'],answer:2,explanation:'1 m² = 10 000 cm². Portanto, 3 m² = 30 000 cm².'},
      {question:'Um terreno retangular de 15 m por 8 m será coberto com grama. A área a cobrir é:',options:['23 m²','46 m²','60 m²','120 m²','240 m²'],answer:3,explanation:'A = 15 · 8 = 120 m². O perímetro seria 46 m, mas a grama depende da superfície.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Composição e Decomposição de Figuras': {
    intro: 'Poucas figuras aparecem isoladas em provas. O caminho é decompor a figura em partes conhecidas ou somar e subtrair áreas para obter a medida pedida.',
    article: `
      <section id="estrategia"><h2>Somar e subtrair áreas</h2>
      <p>Figuras compostas são formadas pela união de figuras simples. A área total é a soma das áreas das partes quando não há sobreposição, e a diferença quando uma região é retirada de outra.</p>
      <p>Um terreno em forma de L, por exemplo, pode ser dividido em dois retângulos. Outra opção é envolvê-lo em um retângulo maior e subtrair o pedaço que falta. Os dois caminhos devem levar ao mesmo resultado.</p>
      <figure class="visual-block"><figcaption>Dois caminhos para a mesma área</figcaption><p>Decompor: dividir em retângulos e somar</p><p>Completar: usar o retângulo maior e subtrair</p><p>Sempre converta as medidas para a mesma unidade antes de calcular</p></figure></section>
      <section id="exemplo"><h2>Um exemplo completo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma sala retangular de 10 m por 6 m tem um palco quadrado de 3 m de lado em um dos cantos. Qual é a área livre?</h3>
      <p>A área total é 10 · 6 = 60 m² e a do palco é 3² = 9 m². A área livre é 60 − 9 = 51 m².</p>
      <p>Se a sala tivesse também um pilar circular de 1 m de raio, descontaríamos π · 1² ≈ 3,14 m², restando cerca de 47,86 m².</p></div></section>
      <section id="malha"><h2>Malhas quadriculadas</h2>
      <p>Em figuras desenhadas sobre malha, cada quadradinho é uma unidade de área. Contar quadradinhos inteiros e estimar as frações é uma estratégia eficiente em questões com figuras irregulares.</p>
      <p>Outra técnica é calcular a área do polígono por decomposição em triângulos e retângulos, usando as coordenadas dos vértices quando a malha é numerada.</p>
      <div class="lesson-note"><strong>Desconte as aberturas</strong><p>Portas, janelas, piscinas e pilares reduzem a área útil. Em problemas de revestimento, subtraia essas regiões antes de multiplicar pelo custo unitário.</p></div></section>
      <section id="aplicacao"><h2>Aplicações práticas</h2>
      <p>Plantas de imóveis, cálculo de pisos e forros, pintura de paredes com recortes e projetos de jardins usam composição de áreas. Saber escolher a decomposição mais simples economiza tempo na prova.</p>
      <p>Em paredes, a área é a soma dos retângulos, descontando portas e janelas. Em piscinas com bordas curvas, combine retângulo e semicírculo.</p>      <section id="perimetro-composto"><h2>Perímetro de figuras compostas</h2>
      <p>Ao contrário da área, o perímetro de uma figura composta é o contorno externo: os segmentos internos usados na decomposição não entram na conta. Um terreno em L tem perímetro formado apenas pelos lados que limitam a região com o exterior.</p>
      <p>Em figuras com arcos, some os trechos retos e os comprimentos de arco. Uma pista com duas semicircunferências nas pontas tem perímetro igual a dois lados retos mais uma circunferência completa.</p>
      <p>Esse cuidado evita o erro clássico de somar o perímetro das partes decompostas como se fossem figuras separadas. Área e perímetro exigem raciocínios diferentes sobre a mesma figura.</p></section>
</section>
    `,
    review: `<h2>Revisão · figuras compostas</h2><ul><li>Decomponha em figuras conhecidas e some as áreas.</li><li>Alternativa: completar um retângulo e subtrair o que falta.</li><li>Desconte aberturas como portas, janelas e pilares.</li><li>Malhas quadriculadas ajudam em figuras irregulares.</li><li>Confira sempre a unidade antes de somar áreas.</li></ul><p><strong>Teste rápido:</strong> sala de 60 m² com palco de 9 m² deixa 51 m² livres.</p>`,
    questions: [
      {question:'Uma sala retangular de 10 m por 6 m tem um palco quadrado de 3 m de lado. A área livre é:',options:['42 m²','48 m²','51 m²','54 m²','60 m²'],answer:2,explanation:'Área total 60 m² menos a do palco (9 m²) resulta em 51 m².'},
      {question:'Uma figura em L é formada por dois retângulos: um de 8 m² e outro de 12 m², sem sobreposição. A área total é:',options:['10 m²','16 m²','20 m²','24 m²','96 m²'],answer:2,explanation:'Sem sobreposição, basta somar: 8 + 12 = 20 m².'},
      {question:'Uma parede de 4 m por 3 m tem uma janela de 2 m². A área a pintar é:',options:['8 m²','10 m²','12 m²','14 m²','18 m²'],answer:1,explanation:'A área da parede é 12 m². Descontando a janela, restam 10 m².'},
      {question:'Em uma malha quadriculada, uma figura ocupa 6 quadrados inteiros e 4 metades. Sua área é:',options:['6 unidades','7 unidades','8 unidades','10 unidades','12 unidades'],answer:2,explanation:'Quatro metades equivalem a 2 quadrados inteiros. Assim, 6 + 2 = 8 unidades de área.'},
      {question:'A melhor estratégia para a área de um terreno retangular com um canteiro circular interno é:',options:['somar a área do círculo','subtrair a área do círculo da área do retângulo','multiplicar as duas áreas','dividir a área do retângulo por π','usar apenas o perímetro'],answer:1,explanation:'O canteiro ocupa parte do terreno, então a área restante é a do retângulo menos a do círculo.'}
    ]
  }
};
