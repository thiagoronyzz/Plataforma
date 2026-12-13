// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaGeometriaAnalitica = {
  'matematica::Geometria Espacial e Analítica::Plano Cartesiano': {
    intro: 'Na geometria analítica, figuras viram equações. Tudo começa com o plano cartesiano: localizar pontos, ler coordenadas e reconhecer regiões do plano.',
    article: `
      <section id="coordenadas"><h2>Coordenadas e posição</h2>
      <p>Cada ponto do plano é representado por um par ordenado (x, y). A abscissa x indica o deslocamento horizontal e a ordenada y o vertical, ambos a partir da origem (0, 0).</p>
      <p>Os eixos dividem o plano em quatro quadrantes: no primeiro, x e y são positivos; no segundo, x é negativo e y positivo; no terceiro, ambos negativos; no quarto, x positivo e y negativo.</p>
      <figure class="visual-block"><figcaption>Leituras básicas</figcaption><p>(4, 3): 4 à direita, 3 acima — 1º quadrante</p><p>(−4, 3): 2º quadrante</p><p>(−4, −3): 3º quadrante</p><p>(4, −3): 4º quadrante</p><p>(0, 5) está no eixo y; (5, 0) está no eixo x</p></figure></section>
      <section id="bissetrizes"><h2>Bissetrizes e lugares geométricos</h2>
      <p>Os pontos equidistantes dos eixos ficam nas retas y = x (bissetriz dos quadrantes ímpares) ou y = −x (bissetriz dos quadrantes pares). Em y = x, os pontos têm coordenadas iguais, como (2, 2) e (−3, −3).</p>
      <p>Já em y = −x, as coordenadas são opostas, como (2, −2) e (−5, 5). Essas retas determinam regiões e são úteis em problemas de simetria.</p>
      <p>Outros lugares geométricos surgem de condições: pontos com x = 3 formam uma reta vertical; pontos com y &gt; 2 formam um semiplano. Traduzir condições em equações é o coração da geometria analítica.</p></section>
      <section id="simetria"><h2>Simetrias</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual é o simétrico de (3, −5) em relação ao eixo x, ao eixo y e à origem?</h3>
      <p>Em relação ao eixo x, troca-se o sinal de y: (3, 5). Em relação ao eixo y, troca-se o sinal de x: (−3, −5). Em relação à origem, trocam-se os dois sinais: (−3, 5).</p>
      <p>Essas transformações aparecem em figuras simétricas, logotipos e padrões repetidos em malhas.</p></div></section>
      <section id="graficos"><h2>Ler gráficos com escala</h2>
      <p>Cada eixo tem escala própria. Antes de interpretar distâncias ou inclinações, verifique quanto vale cada marcação. Um gráfico com 1 unidade vertical a cada 10 horizontais achata visualmente qualquer curva.</p>
      <div class="lesson-note"><strong>Par ordenado não é conjunto</strong><p>A ordem importa: (2, 5) e (5, 2) são pontos distintos, ao contrário do que ocorre em conjuntos, onde {2, 5} = {5, 2}.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Planilhas, mapas digitais, jogos e sistemas de posicionamento usam coordenadas. Em problemas de logística, a posição de pontos de entrega é dada por pares e as distâncias são calculadas com fórmulas analíticas.</p>      <section id="regioes"><h2>Condições e regiões</h2>
      <p>Uma condição sobre as coordenadas descreve uma região. x &gt; 0 e y &gt; 0 definem o primeiro quadrante; x + y = 4 é a reta que passa por (4, 0) e (0, 4); x + y ≤ 4 é o semiplano abaixo dela.</p>
      <p>Em programação linear e em problemas de restrição, essas desigualdades delimitam a região viável. Um produtor que dispõe de 100 horas e usa 5 horas por peça do tipo A e 2 por peça do tipo B tem a restrição 5A + 2B ≤ 100.</p>
      <p>Explorar regiões do plano é o primeiro passo para entender gráficos de funções e inequações no plano cartesiano.</p></section>
</section>
    `,
    review: `<h2>Revisão · plano cartesiano</h2><ul><li>Par ordenado (x, y): abscissa e ordenada.</li><li>Quadrantes: (+, +), (−, +), (−, −), (+, −).</li><li>Bissetrizes: y = x e y = −x.</li><li>Simetrias trocam sinais de x, de y ou de ambos.</li><li>A escala dos eixos altera a leitura visual.</li></ul><p><strong>Teste rápido:</strong> o simétrico de (3, −5) em relação à origem é (−3, 5).</p>`,
    questions: [
      {question:'O ponto (−4, 3) pertence ao:',options:['primeiro quadrante','segundo quadrante','terceiro quadrante','quarto quadrante','eixo x'],answer:1,explanation:'x negativo e y positivo caracterizam o segundo quadrante.'},
      {question:'Pontos da reta y = −x têm:',options:['coordenadas iguais','coordenadas opostas','abscissa nula','ordenada nula','coordenadas positivas'],answer:1,explanation:'Em y = −x, a ordenada é o oposto da abscissa, como em (2, −2) ou (−5, 5).'},
      {question:'O simétrico de (3, −5) em relação ao eixo x é:',options:['(−3, −5)','(3, 5)','(−3, 5)','(5, 3)','(5, −3)'],answer:1,explanation:'Em relação ao eixo x, apenas o sinal da ordenada muda: (3, 5).'},
      {question:'Um ponto com x = 0 está:',options:['no eixo x','no eixo y','na origem obrigatoriamente','no primeiro quadrante','fora do plano'],answer:1,explanation:'Sem deslocamento horizontal, o ponto fica sobre o eixo vertical, o eixo y.'},
      {question:'Os pontos (2, 5) e (5, 2):',options:['são o mesmo ponto','têm a mesma ordenada','são distintos, pois a ordem importa','estão no mesmo quadrante e são simétricos','têm a mesma abscissa'],answer:2,explanation:'Como o par é ordenado, trocar as coordenadas muda o ponto: (2, 5) e (5, 2) são diferentes.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Distância entre Dois Pontos': {
    intro: 'A distância entre dois pontos vem do teorema de Pitágoras aplicado às diferenças de coordenadas. É a fórmula mais usada da geometria analítica.',
    article: `
      <section id="formula"><h2>A fórmula</h2>
      <p>Dados A(x₁, y₁) e B(x₂, y₂), a distância é d = √((x₂ − x₁)² + (y₂ − y₁)²). A diferença em x é um cateto e a diferença em y é o outro; a distância é a hipotenusa.</p>
      <p>De A(1, 2) a B(4, 6): d = √(3² + 4²) = √25 = 5. O terno 3-4-5 aparece sempre que as diferenças formam um triângulo pitagórico.</p>
      <figure class="visual-block"><figcaption>Casos úteis</figcaption><p>Mesma ordenada: d = |x₂ − x₁|</p><p>Mesma abscissa: d = |y₂ − y₁|</p><p>Origem até (x, y): d = √(x² + y²)</p><p>Diferenças 3 e 4: d = 5</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um drone está em (2, 3) e precisa ir até (10, 9). Qual é a distância em linha reta?</h3>
      <p>As diferenças são 8 e 6. d = √(64 + 36) = √100 = 10. Se cada unidade equivale a 100 m, a distância real é 1 000 m.</p>
      <p>Note que a distância é sempre positiva e independente da ordem dos pontos: trocar A por B não altera o resultado, pois as diferenças são elevadas ao quadrado.</p></div></section>
      <section id="aplicacao"><h2>Distância em problemas reais</h2>
      <p>Em mapas com malha, a distância em linha reta entre dois pontos é calculada pela fórmula. Em rotas urbanas, essa é apenas uma estimativa, pois o trajeto real segue as ruas.</p>
      <p>Na física, a distância entre duas posições no plano é o módulo do vetor deslocamento. Na computação gráfica, é a base para detectar proximidade entre objetos.</p></section>
      <section id="comparacao"><h2>Distância e outras medidas</h2>
      <p>A distância entre dois pontos não é a soma das diferenças nem a média delas. De (0, 0) a (3, 4), a soma é 7, mas a distância é 5.</p>
      <div class="lesson-note"><strong>Sempre eleve ao quadrado</strong><p>Ao calcular (x₂ − x₁)², o sinal negativo desaparece. Erros surgem quando se esquece de elevar ou quando se usa a raiz antes de somar os quadrados.</p></div>      <section id="classificar"><h2>Classificar figuras com distâncias</h2>
      <p>Calculando as três distâncias entre os vértices, é possível classificar um triângulo. Com A(0, 0), B(4, 0) e C(0, 3), os lados medem 4, 3 e 5: o triângulo é retângulo em A.</p>
      <p>Se os três lados são iguais, o triângulo é equilátero; se dois são iguais, isósceles. Para verificar se três pontos são colineares, compare a soma de duas distâncias com a terceira: se forem iguais, não há triângulo.</p>
      <p>Com A(0, 0), B(2, 2) e C(5, 5), as distâncias são 2√2, 3√2 e 5√2, e 2√2 + 3√2 = 5√2 confirma o alinhamento.</p></section>
</section>
    `,
    review: `<h2>Revisão · distância entre pontos</h2><ul><li>d = √((x₂ − x₁)² + (y₂ − y₁)²).</li><li>Vem do teorema de Pitágoras.</li><li>Mesma ordenada ou abscissa: distância é a diferença em módulo.</li><li>A distância é sempre positiva.</li><li>Ordem dos pontos não altera o resultado.</li></ul><p><strong>Teste rápido:</strong> de (1, 2) a (4, 6) a distância é 5.</p>`,
    questions: [
      {question:'A distância entre (1, 2) e (4, 6) é:',options:['3','4','5','7','25'],answer:2,explanation:'d = √(3² + 4²) = √25 = 5.'},
      {question:'A distância da origem ao ponto (6, 8) é:',options:['8','10','12','14','100'],answer:1,explanation:'d = √(36 + 64) = √100 = 10.'},
      {question:'Dois pontos têm a mesma ordenada e abscissas 5 e 12. A distância entre eles é:',options:['5','7','12','17','√119'],answer:1,explanation:'Com a mesma ordenada, a distância é a diferença das abscissas: 12 − 5 = 7.'},
      {question:'A distância entre (2, 3) e (10, 9) é:',options:['8','9','10','14','√73'],answer:2,explanation:'Diferenças 8 e 6: d = √(64 + 36) = 10.'},
      {question:'Sobre a distância entre dois pontos, é correto afirmar:',options:['pode ser negativa','depende da ordem dos pontos','é sempre positiva ou nula','é a soma das diferenças','é sempre inteira'],answer:2,explanation:'A distância é um comprimento, portanto nunca negativa; é nula apenas quando os pontos coincidem.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Ponto Médio': {
    intro: 'O ponto médio é a média das coordenadas. Com ele você encontra centros, divide segmentos e calcula o baricentro de triângulos.',
    article: `
      <section id="formula"><h2>Fórmula do ponto médio</h2>
      <p>O ponto médio M entre A(x₁, y₁) e B(x₂, y₂) tem coordenadas ((x₁ + x₂)/2, (y₁ + y₂)/2). É como calcular duas médias aritméticas, uma para cada eixo.</p>
      <p>Entre (2, 3) e (8, 7), o ponto médio é ((2 + 8)/2, (3 + 7)/2) = (5, 5). Ele fica exatamente no meio do segmento e à mesma distância de A e de B.</p>
      <figure class="visual-block"><figcaption>Propriedades</figcaption><p>M divide o segmento em duas partes iguais</p><p>d(A, M) = d(M, B)</p><p>M pertence ao segmento AB</p><p>Coordenadas: média das abscissas e média das ordenadas</p></figure></section>
      <section id="encontrar"><h2>Encontrar a outra extremidade</h2>
      <p>Se M é o ponto médio e A é conhecido, a outra extremidade B é obtida dobrando M e subtraindo A: B = 2M − A. Com M(4, 5) e A(1, 2), B = (7, 8).</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um poste deve ser instalado no ponto médio entre duas casas em (1, 3) e (9, 7).</h3>
      <p>M = ((1 + 9)/2, (3 + 7)/2) = (5, 5). A distância de cada casa ao poste é √(16 + 4) = √20 ≈ 4,47 unidades.</p>
      <p>Se o poste precisasse ficar mais próximo de uma das casas, o ponto médio já não serviria: ele é a única posição que garante distâncias iguais. Para outras proporções, usa-se a divisão de segmento em razão dada, que generaliza a ideia de média.</p></div></section>
      <section id="baricentro"><h2>Baricentro de um triângulo</h2>
      <p>O baricentro é o encontro das medianas. Suas coordenadas são a média das coordenadas dos três vértices: G = ((x₁ + x₂ + x₃)/3, (y₁ + y₂ + y₃)/3).</p>
      <p>No triângulo de vértices (0, 0), (6, 0) e (3, 9), o baricentro é ((0 + 6 + 3)/3, (0 + 0 + 9)/3) = (3, 3). Ele divide cada mediana na razão 2:1 a partir do vértice.</p>
      <div class="lesson-note"><strong>Média, não soma</strong><p>É comum esquecer de dividir por 2 (ou por 3, no baricentro). Sem a divisão, o resultado cai fora do segmento ou do triângulo.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Pontos médios aparecem em simetria de terrenos, divisão de lotes, centros de mesas de sinuca (a “mosca”) e no cálculo do centro de massa de placas homogêneas.</p>      <section id="medianas"><h2>Medianas e simetria de pontos</h2>
      <p>A mediana de um triângulo liga um vértice ao ponto médio do lado oposto. Com A(0, 0), B(6, 0) e C(2, 8), o ponto médio de BC é (4, 4), e a mediana sai de A até (4, 4).</p>
      <p>O simétrico de um ponto em relação a outro é obtido dobrando o ponto central e subtraindo o original. O simétrico de (1, 3) em relação a (4, 5) é (7, 7).</p>
      <p>Essas operações aparecem em problemas de espelhamento, divisão de terrenos e centralização de elementos em projetos gráficos.</p></section>
</section>
    `,
    review: `<h2>Revisão · ponto médio</h2><ul><li>M = ((x₁ + x₂)/2, (y₁ + y₂)/2).</li><li>M é equidistante das extremidades.</li><li>B = 2M − A permite achar a outra extremidade.</li><li>Baricentro: média das coordenadas dos vértices.</li><li>Não esqueça de dividir por 2 ou por 3.</li></ul><p><strong>Teste rápido:</strong> entre (2, 3) e (8, 7), o ponto médio é (5, 5).</p>`,
    questions: [
      {question:'O ponto médio entre (2, 3) e (8, 7) é:',options:['(3, 2)','(5, 5)','(6, 4)','(10, 10)','(5, 4)'],answer:1,explanation:'Média das abscissas: (2 + 8)/2 = 5; das ordenadas: (3 + 7)/2 = 5. Ponto médio (5, 5).'},
      {question:'Se o ponto médio é (4, 5) e uma extremidade é (1, 2), a outra é:',options:['(2,5; 3,5)','(5, 7)','(7, 8)','(8, 10)','(3, 3)'],answer:2,explanation:'B = 2M − A = (8, 10) − (1, 2) = (7, 8).'},
      {question:'O baricentro do triângulo de vértices (0, 0), (6, 0) e (3, 9) é:',options:['(3, 3)','(3, 4,5)','(4,5; 3)','(9, 9)','(3, 9)'],answer:0,explanation:'G = ((0+6+3)/3, (0+0+9)/3) = (3, 3).'},
      {question:'O ponto médio de um segmento sempre:',options:['está fora do segmento','é equidistante das extremidades','tem coordenadas inteiras','coincide com a origem','tem abscissa nula'],answer:1,explanation:'Por definição, o ponto médio divide o segmento em duas partes de mesma medida.'},
      {question:'A distância do ponto médio de (0, 0) e (8, 6) até a origem é:',options:['3','4','5','10','14'],answer:2,explanation:'O ponto médio é (4, 3) e sua distância à origem é √(16 + 9) = 5.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Equação da Reta': {
    intro: 'Toda reta pode ser descrita por uma equação. Nas formas geral e reduzida, ela informa inclinação, posição e permite prever valores.',
    article: `
      <section id="formas"><h2>Forma geral e forma reduzida</h2>
      <p>A forma geral é ax + by + c = 0, com a e b não simultaneamente nulos. Isolando y, obtemos a forma reduzida y = mx + n, em que m é o coeficiente angular e n o linear.</p>
      <p>Em 2x + 3y − 6 = 0, temos 3y = −2x + 6, então y = −2x/3 + 2. O coeficiente angular é −2/3 e a reta corta o eixo y em 2.</p>
      <figure class="visual-block"><figcaption>Casos especiais</figcaption><p>y = 4: reta horizontal</p><p>x = −2: reta vertical (não tem forma reduzida)</p><p>y = 0: eixo x</p><p>x = 0: eixo y</p></figure></section>
      <section id="dois-pontos"><h2>Reta por dois pontos</h2>
      <p>Com A(1, 2) e B(4, 8), o coeficiente angular é (8 − 2)/(4 − 1) = 2. Usando A na forma reduzida: 2 = 2 · 1 + n, então n = 0. A reta é y = 2x.</p>
      <p>Também é possível usar o determinante com as coordenadas dos pontos, mas o caminho do coeficiente angular costuma ser mais rápido e menos sujeito a erro de sinal.</p></section>
      <section id="ponto-angular"><h2>Ponto e coeficiente angular</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual é a equação da reta que passa por (3, 5) com coeficiente angular −2?</h3>
      <p>Substituindo na forma reduzida: 5 = −2 · 3 + n, então n = 11. A reta é y = −2x + 11, ou 2x + y − 11 = 0 na forma geral.</p>
      <p>Para conferir, substitua outro ponto: se x = 0, y = 11; se x = 5,5, y = 0. A reta é decrescente e corta os eixos em (0, 11) e (5,5; 0).</p></div></section>
      <section id="determinante"><h2>Interpretação geométrica</h2>
      <p>A equação da reta permite testar se um ponto pertence a ela: basta substituir as coordenadas e verificar a igualdade. O ponto (2, 7) pertence a y = 2x + 3, pois 7 = 4 + 3.</p>
      <p>Duas retas se cruzam quando o sistema formado por suas equações tem solução única. Retas paralelas geram sistema impossível; coincidentes, infinitas soluções.</p>
      <div class="lesson-note"><strong>Reta vertical não tem m</strong><p>Em x = k, o coeficiente angular não existe, pois a variação em x é zero. Nesses casos, use a forma geral.</p></div>      <section id="modelo"><h2>A reta como modelo de previsão</h2>
      <p>Quando dois dados experimentais se alinham, a reta que passa por eles permite estimar valores intermediários (interpolação) e extrapolar tendências.</p>
      <p>Se em 2 horas um reservatório tem 500 L e em 6 horas tem 300 L, a taxa é (300 − 500)/(6 − 2) = −50 L/h. A equação é V(t) = −50t + 600, e a previsão para 5 horas é 350 L.</p>
      <p>Extrapolações, porém, exigem cautela: fora do intervalo observado, o modelo pode deixar de valer, como um reservatório que não pode ter volume negativo.</p></section>
</section>
    `,
    review: `<h2>Revisão · equação da reta</h2><ul><li>Geral: ax + by + c = 0; reduzida: y = mx + n.</li><li>m é o coeficiente angular; n é o linear.</li><li>Dois pontos determinam a reta.</li><li>Ponto e coeficiente angular também determinam a reta.</li><li>Reta vertical x = k não tem forma reduzida.</li></ul><p><strong>Teste rápido:</strong> por (1, 2) e (4, 8) passa a reta y = 2x.</p>`,
    questions: [
      {question:'Na equação y = −2x + 5, o coeficiente angular é:',options:['5','−5','2','−2','1'],answer:3,explanation:'Na forma y = mx + n, m é o coeficiente angular. Aqui m = −2.'},
      {question:'A equação da reta que passa por (1, 2) e (4, 8) é:',options:['y = 2x','y = 2x + 1','y = 3x − 1','y = x + 1','y = 6x − 4'],answer:0,explanation:'m = (8 − 2)/(4 − 1) = 2. Com (1, 2): 2 = 2 + n, então n = 0. A reta é y = 2x.'},
      {question:'A reta que passa por (3, 5) com coeficiente angular −2 é:',options:['y = −2x + 11','y = −2x + 5','y = 2x − 1','y = −2x − 11','y = 3x − 2'],answer:0,explanation:'5 = −2 · 3 + n dá n = 11, logo y = −2x + 11.'},
      {question:'O ponto (2, 7) pertence à reta:',options:['y = 2x + 3','y = 3x + 1','y = x + 4','y = 2x − 3','y = 7x'],answer:0,explanation:'Substituindo x = 2 em y = 2x + 3, obtemos y = 7, o que confirma a pertinência.'},
      {question:'A reta x = 4 é:',options:['horizontal','vertical','crescente','decrescente','paralela ao eixo x'],answer:1,explanation:'Todos os pontos têm abscissa 4, formando uma reta vertical, paralela ao eixo y.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Coeficiente Angular e Linear da Reta': {
    intro: 'O coeficiente angular mede a inclinação; o linear, o ponto de partida. Juntos, descrevem completamente qualquer reta não vertical.',
    article: `
      <section id="angular"><h2>Coeficiente angular</h2>
      <p>Na forma y = mx + n, m = Δy/Δx indica quantas unidades y varia para cada unidade de x. Se m = 3, a reta sobe 3 para cada passo horizontal; se m = −0,5, desce meio.</p>
      <p>m &gt; 0 indica reta crescente; m &lt; 0, decrescente; m = 0, reta horizontal. Quanto maior o módulo de m, mais inclinada a reta.</p>
      <figure class="visual-block"><figcaption>Inclinação e forma</figcaption><p>m = 2: sobe 2 por unidade</p><p>m = 0,5: sobe meio por unidade</p><p>m = −1: desce 1 por unidade</p><p>m = 0: horizontal</p></figure></section>
      <section id="linear"><h2>Coeficiente linear</h2>
      <p>n é o valor de y quando x = 0, ou seja, a altura em que a reta corta o eixo vertical. Em y = 4x − 7, a reta corta o eixo y em −7.</p>
      <p>Duas retas com o mesmo m são paralelas; com o mesmo n, cruzam-se no eixo y. Conhecer ambos permite esboçar o gráfico com dois pontos.</p></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma corrida de aplicativo cobra R$ 6,00 de base e R$ 2,50 por quilômetro.</h3>
      <p>O modelo é C(x) = 2,5x + 6. O coeficiente angular 2,5 é o custo por quilômetro; o linear 6 é a taxa fixa. Para 10 km, o custo é 31 reais.</p>
      <p>Se outra empresa cobra C(x) = 1,8x + 12, a comparação depende da distância: até 8,57 km a primeira é mais barata; acima disso, a segunda compensa.</p></div></section>
      <section id="obter"><h2>Obter m a partir da equação geral</h2>
      <p>Em ax + by + c = 0, com b ≠ 0, temos m = −a/b e n = −c/b. Em 4x − 2y + 10 = 0, m = 2 e n = 5, então y = 2x + 5.</p>
      <p>Se b = 0, a reta é vertical e não tem coeficiente angular. Esse caso costuma aparecer em questões de múltipla escolha como pegadinha.</p>
      <div class="lesson-note"><strong>Sinal do coeficiente</strong><p>Confira sempre o sinal: em y = −3x + 2, a reta é decrescente e corta o eixo y acima da origem. Uma troca de sinal inverte todo o comportamento.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Taxa de variação de custos, velocidade em gráficos distância-tempo, dose de medicamento em função do peso e produtividade são interpretados como coeficientes angulares.</p>      <section id="angulo"><h2>Coeficiente angular e inclinação</h2>
      <p>O coeficiente angular é a tangente do ângulo que a reta forma com o eixo x: m = tg α. Para m = 1, α = 45°; para m = √3, α = 60°; para m = 0, α = 0°.</p>
      <p>Retas com m negativo têm inclinação obtusa em relação ao sentido positivo do eixo x. Em problemas de rampas, o coeficiente angular é a própria tangente do ângulo de inclinação, o que conecta geometria analítica e trigonometria.</p>
      <p>A norma de acessibilidade limita a inclinação de rampas a cerca de 8,33% em desníveis maiores, o que corresponde a m ≈ 0,083.</p></section>
</section>
    `,
    review: `<h2>Revisão · coeficientes da reta</h2><ul><li>m = Δy/Δx mede a inclinação.</li><li>m &gt; 0 crescente; m &lt; 0 decrescente; m = 0 horizontal.</li><li>n é o corte no eixo y (valor quando x = 0).</li><li>Na forma geral: m = −a/b e n = −c/b.</li><li>b = 0 na forma geral indica reta vertical.</li></ul><p><strong>Teste rápido:</strong> em 4x − 2y + 10 = 0, m = 2 e n = 5.</p>`,
    questions: [
      {question:'Na reta y = 4x − 7, o coeficiente linear é:',options:['4','−4','7','−7','0'],answer:3,explanation:'O coeficiente linear é o termo independente, com seu sinal: −7.'},
      {question:'Uma reta com coeficiente angular −0,5 é:',options:['crescente','decrescente','horizontal','vertical','paralela ao eixo y'],answer:1,explanation:'Coeficiente angular negativo indica reta decrescente.'},
      {question:'Na equação 4x − 2y + 10 = 0, o coeficiente angular é:',options:['−2','−0,5','0,5','2','5'],answer:3,explanation:'Isolando y: 2y = 4x + 10, então y = 2x + 5. O coeficiente angular é 2.'},
      {question:'Duas retas com o mesmo coeficiente angular e coeficientes lineares diferentes são:',options:['perpendiculares','paralelas','coincidentes','concorrentes na origem','impossíveis'],answer:1,explanation:'Mesma inclinação e alturas iniciais diferentes geram retas paralelas.'},
      {question:'Um serviço custa C(x) = 2,5x + 6. Para 10 unidades, o custo é:',options:['16','25','31','36','62,5'],answer:2,explanation:'C(10) = 2,5 · 10 + 6 = 31.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Paralelismo e Perpendicularidade': {
    intro: 'Duas condições ligam retas: paralelas têm coeficientes angulares iguais; perpendiculares têm produto −1. Com elas você resolve ângulos retos, distâncias e construções.',
    article: `
      <section id="paralelas"><h2>Retas paralelas</h2>
      <p>Duas retas são paralelas quando têm o mesmo coeficiente angular: m₁ = m₂. Elas nunca se encontram e mantêm distância constante.</p>
      <p>Se uma reta é y = 3x + 1, qualquer paralela tem a forma y = 3x + n. A que passa por (2, 4) é y = 3x − 2, pois 4 = 6 + n.</p>
      <figure class="visual-block"><figcaption>Condições algébricas</figcaption><p>Paralelas: m₁ = m₂ e n₁ ≠ n₂</p><p>Coincidentes: m₁ = m₂ e n₁ = n₂</p><p>Perpendiculares: m₁ · m₂ = −1</p><p>Vertical e horizontal são perpendiculares</p></figure></section>
      <section id="perpendiculares"><h2>Retas perpendiculares</h2>
      <p>Duas retas são perpendiculares quando o produto dos coeficientes angulares é −1. Assim, se uma tem m = 2, a perpendicular tem m = −1/2.</p>
      <p>A reta perpendicular a y = 2x + 1 passando por (4, 3) tem m = −1/2 e n obtido por 3 = −2 + n, logo n = 5: y = −x/2 + 5.</p>
      <p>Retas verticais (x = k) e horizontais (y = c) são perpendiculares entre si, mas a regra do produto não se aplica, pois a vertical não tem coeficiente angular.</p></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>O segmento de A(1, 2) a B(5, 10) tem mediatriz com que equação?</h3>
      <p>O ponto médio é (3, 6) e o coeficiente do segmento é (10 − 2)/(5 − 1) = 2. A mediatriz é perpendicular, com m = −1/2, e passa pelo ponto médio: 6 = −1,5 + n, então n = 7,5. A equação é y = −x/2 + 7,5.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Perpendicularismo aparece em ângulos retos de plantas, na altura de triângulos, na mediatriz (pontos equidistantes) e no cálculo da menor distância entre ponto e reta.</p>
      <div class="lesson-note"><strong>Cuidado com a recíproca</strong><p>O coeficiente da perpendicular é o inverso com sinal trocado, não apenas o negativo. Para m = 3, a perpendicular tem m = −1/3, não −3.</p></div></section>
      <section id="sistemas"><h2>Interseção de retas</h2>
      <p>O ponto de encontro de duas retas é a solução do sistema formado por suas equações. Para y = 2x + 1 e y = −x + 7, igualamos: 2x + 1 = −x + 7, então x = 2 e y = 5.</p>
      <p>Se os coeficientes angulares forem iguais e os lineares diferentes, o sistema não tem solução: as retas são paralelas.</p>      <section id="distancia"><h2>Distância entre retas paralelas</h2>
      <p>Para retas y = mx + n₁ e y = mx + n₂, a distância entre elas é |n₂ − n₁|/√(1 + m²). Entre y = 2x + 1 e y = 2x + 6, a distância é 5/√5 = √5 ≈ 2,24.</p>
      <p>Em problemas de faixas de mesma largura, essa fórmula determina espaçamentos. Em projetos, garante paralelismo com afastamento constante.</p>
      <p>Já a distância de um ponto a uma reta usa a reta perpendicular que passa pelo ponto — aplicação direta da condição m₁ · m₂ = −1.</p></section>
</section>
    `,
    review: `<h2>Revisão · paralelismo e perpendicularidade</h2><ul><li>Paralelas: m₁ = m₂.</li><li>Perpendiculares: m₁ · m₂ = −1.</li><li>Perpendicular de m = 3 tem m = −1/3.</li><li>Mediatriz: perpendicular pelo ponto médio.</li><li>Interseção: resolver o sistema das duas equações.</li></ul><p><strong>Teste rápido:</strong> perpendicular a y = 2x + 1 por (4, 3) é y = −x/2 + 5.</p>`,
    questions: [
      {question:'A reta paralela a y = 3x − 5 que passa por (2, 4) é:',options:['y = 3x + 4','y = 3x − 2','y = −3x + 10','y = x + 2','y = 3x + 10'],answer:1,explanation:'Paralela tem m = 3. Com (2, 4): 4 = 6 + n, então n = −2. A reta é y = 3x − 2.'},
      {question:'A reta perpendicular a y = 2x + 1 tem coeficiente angular:',options:['2','−2','0,5','−0,5','−1'],answer:3,explanation:'O produto dos coeficientes deve ser −1, então m = −1/2.'},
      {question:'Duas retas com coeficientes angulares iguais e coeficientes lineares iguais são:',options:['paralelas distintas','perpendiculares','coincidentes','concorrentes','impossíveis'],answer:2,explanation:'Mesmo m e mesmo n descrevem exatamente a mesma reta.'},
      {question:'As retas y = 2x + 1 e y = −x + 7 se cruzam em:',options:['(1, 3)','(2, 5)','(3, 7)','(2, 3)','(4, 9)'],answer:1,explanation:'Igualando: 2x + 1 = −x + 7, então 3x = 6 e x = 2. Substituindo, y = 5.'},
      {question:'A mediatriz de um segmento é:',options:['paralela ao segmento','perpendicular ao segmento pelo ponto médio','a própria reta do segmento','uma reta vertical sempre','a bissetriz do ângulo reto'],answer:1,explanation:'A mediatriz passa pelo ponto médio formando ângulo reto com o segmento e reúne os pontos equidistantes das extremidades.'}
    ]
  },
  'matematica::Geometria Espacial e Analítica::Equação da Circunferência': {
    intro: 'Uma circunferência no plano é descrita por uma equação do segundo grau. Reconhecer centro e raio a partir da equação (e o contrário) resolve posições e interseções.',
    article: `
      <section id="reduzida"><h2>Forma reduzida</h2>
      <p>A circunferência de centro C(a, b) e raio r é o conjunto dos pontos que distam r de C: (x − a)² + (y − b)² = r². Essa é a forma reduzida.</p>
      <p>Com centro (2, −3) e raio 4, a equação é (x − 2)² + (y + 3)² = 16. Note o sinal invertido dentro dos parênteses: y − (−3) vira y + 3.</p>
      <figure class="visual-block"><figcaption>Leituras rápidas</figcaption><p>Centro na origem: x² + y² = r²</p><p>Centro (2, −3), raio 4: (x − 2)² + (y + 3)² = 16</p><p>Tangente ao eixo x: |b| = r</p><p>Tangente ao eixo y: |a| = r</p></figure></section>
      <section id="geral"><h2>Forma geral</h2>
      <p>Desenvolvendo a forma reduzida, obtemos x² + y² + Dx + Ey + F = 0, com centro (−D/2, −E/2) e raio r = √(D²/4 + E²/4 − F).</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual é o centro e o raio de x² + y² − 6x + 4y − 12 = 0?</h3>
      <p>D = −6 e E = 4, então o centro é (3, −2). O raio é √(9 + 4 + 12) = √25 = 5.</p>
      <p>Conferindo pela forma reduzida: (x − 3)² + (y + 2)² = 25. A expansão volta à equação original.</p></div></section>
      <section id="condicoes"><h2>Existência e posições</h2>
      <p>A equação representa circunferência apenas quando o radicando é positivo. Se for zero, há um único ponto; se negativo, não há lugar geométrico real.</p>
      <p>Para saber se um ponto pertence à circunferência, substitua as coordenadas. O ponto (3, 2) pertence a (x − 3)² + (y + 2)² = 16, pois 0 + 16 = 16.</p>
      <div class="lesson-note"><strong>Raio ao quadrado</strong><p>Na forma reduzida, o segundo membro é r², não r. Uma circunferência de equação (x − 1)² + y² = 9 tem raio 3.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Alcance de antenas e torres, áreas de cobertura, órbitas circulares e projetos de praças circulares usam a equação da circunferência. Em problemas de cobertura, o raio indica a distância máxima atendida.</p>      <section id="posicoes"><h2>Reta e circunferência</h2>
      <p>Comparando a distância do centro à reta com o raio, classificamos a posição: se d &gt; r, a reta é externa; se d = r, é tangente; se d &lt; r, é secante e corta a circunferência em dois pontos.</p>
      <p>Na prática, substitui-se a equação da reta na da circunferência e analisa-se o discriminante: Δ &gt; 0 (secante), Δ = 0 (tangente) e Δ &lt; 0 (externa).</p>
      <p>Uma circunferência tangente ao eixo x tem o centro a uma distância igual ao raio desse eixo, ou seja, |b| = r. Se o centro é (3, 4) e o raio é 4, a circunferência toca o eixo x em (3, 0) sem atravessá-lo.</p>
      <p>Um radar com alcance de 10 km em torno de (0, 0) é descrito por x² + y² ≤ 100. Um alvo em (6, 8) está exatamente no limite: 36 + 64 = 100.</p></section>
</section>
    `,
    review: `<h2>Revisão · circunferência</h2><ul><li>Reduzida: (x − a)² + (y − b)² = r².</li><li>Geral: x² + y² + Dx + Ey + F = 0.</li><li>Centro: (−D/2, −E/2).</li><li>Raio: √(D²/4 + E²/4 − F).</li><li>Segundo membro da reduzida é r², não r.</li></ul><p><strong>Teste rápido:</strong> x² + y² − 6x + 4y − 12 = 0 tem centro (3, −2) e raio 5.</p>`,
    questions: [
      {question:'A circunferência de centro (2, −3) e raio 4 tem equação:',options:['(x + 2)² + (y − 3)² = 16','(x − 2)² + (y + 3)² = 16','(x − 2)² + (y − 3)² = 4','(x + 2)² + (y + 3)² = 4','(x − 2)² + (y + 3)² = 8'],answer:1,explanation:'A forma reduzida é (x − a)² + (y − b)² = r². Com a = 2, b = −3 e r = 4: (x − 2)² + (y + 3)² = 16.'},
      {question:'O centro de x² + y² − 6x + 4y − 12 = 0 é:',options:['(3, 2)','(3, −2)','(−3, 2)','(−3, −2)','(6, −4)'],answer:1,explanation:'Centro = (−D/2, −E/2) = (3, −2).'},
      {question:'O raio da circunferência x² + y² − 6x + 4y − 12 = 0 é:',options:['3','4','5','6','12'],answer:2,explanation:'r = √(9 + 4 + 12) = √25 = 5.'},
      {question:'A circunferência x² + y² = 9 tem raio:',options:['3','4,5','9','18','81'],answer:0,explanation:'Na forma reduzida, o segundo membro é r² = 9, então r = 3.'},
      {question:'O ponto (3, 2) pertence à circunferência (x − 3)² + (y + 2)² = 16 porque:',options:['0 + 16 = 16','9 + 4 = 16','3 + 2 = 5','0 + 4 = 16','16 − 4 = 12'],answer:0,explanation:'Substituindo: (3 − 3)² + (2 + 2)² = 0 + 16 = 16, satisfazendo a equação.'}
    ]
  }
};
