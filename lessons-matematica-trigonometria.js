// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaTrigonometria = {
  'matematica::Geometria Plana e Trigonometria::Razões Trigonométricas no Triângulo Retângulo': {
    intro: 'Seno, cosseno e tangente relacionam lados e ângulos do triângulo retângulo. São a ponte entre medidas que você consegue fazer e distâncias que não consegue alcançar.',
    article: `
      <section id="razoes"><h2>As três razões</h2>
      <p>Fixado um ângulo agudo de um triângulo retângulo, as razões entre os lados dependem apenas desse ângulo. Em relação ao ângulo θ, chamamos de cateto oposto o lado à frente dele e de cateto adjacente o lado que forma o ângulo com a hipotenusa.</p>
      <p>Definimos: sen θ = cateto oposto / hipotenusa; cos θ = cateto adjacente / hipotenusa; tg θ = cateto oposto / cateto adjacente.</p>
      <figure class="visual-block"><figcaption>Memorização simples</figcaption><p>seno: oposto sobre hipotenusa</p><p>cosseno: adjacente sobre hipotenusa</p><p>tangente: oposto sobre adjacente</p><p>tg θ = sen θ / cos θ</p></figure></section>
      <section id="exemplo"><h2>Calcular lados</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma rampa tem 30° de inclinação e 10 m de comprimento. Qual é a altura alcançada?</h3>
      <p>A altura é o cateto oposto ao ângulo de 30° e o comprimento da rampa é a hipotenusa. Assim, sen 30° = h/10, e como sen 30° = 0,5, temos h = 5 m.</p>
      <p>O deslocamento horizontal seria cos 30° · 10 ≈ 0,866 · 10 = 8,66 m. Note que a altura é sempre menor que a rampa, pois o seno é menor que 1.</p></div></section>
      <section id="angulo"><h2>Encontrar o ângulo</h2>
      <p>Se conhecemos dois lados, obtemos a razão e depois o ângulo. Em um triângulo com cateto oposto 3 e hipotenusa 6, sen θ = 0,5, então θ = 30°. Não é preciso decorar tabelas grandes: ângulos notáveis cobrem a maior parte das questões.</p>
      <p>Quando a razão não corresponde a um ângulo notável, o enunciado costuma fornecer a tabela ou pede apenas a razão. Em provas do ENEM, o foco é montar a razão correta, não calcular arcos complicados.</p>
      <div class="lesson-note"><strong>Identifique o ângulo de referência</strong><p>Antes de escolher a razão, marque qual ângulo está sendo usado. O mesmo lado pode ser oposto em relação a um ângulo e adjacente em relação ao outro.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Altura de prédios pela sombra, inclinação de rampas acessíveis, distância de barcos à costa e posição de escadas são problemas de razões trigonométricas. Rampas de acessibilidade, por exemplo, têm inclinação limitada por norma técnica, o que exige cálculo de tangente.</p>      <section id="inversas"><h2>Razões inversas e tabelas</h2>
      <p>Além de seno, cosseno e tangente, existem as razões inversas: cossecante (hipotenusa sobre oposto), secante (hipotenusa sobre adjacente) e cotangente (adjacente sobre oposto). Em questões do ENEM, elas aparecem pouco, mas o conceito ajuda a entender as identidades.</p>
      <p>Quando o enunciado fornece uma tabela de valores, use-a diretamente: a questão quer testar a montagem da razão, não a memorização. Identifique o ângulo, classifique os lados e substitua.</p>
      <p>Uma verificação útil: em um triângulo retângulo, a hipotenusa é sempre o maior lado, então seno e cosseno ficam entre 0 e 1. Se o cálculo produziu 1,4, a razão foi montada invertida.</p></section>
</section>
    `,
    review: `<h2>Revisão · razões no triângulo retângulo</h2><ul><li>sen θ = oposto/hipotenusa.</li><li>cos θ = adjacente/hipotenusa.</li><li>tg θ = oposto/adjacente = sen θ/cos θ.</li><li>As razões dependem do ângulo, não do tamanho do triângulo.</li><li>Marque o ângulo de referência antes de escolher a razão.</li></ul><p><strong>Teste rápido:</strong> rampa de 10 m a 30° atinge 5 m de altura.</p>`,
    questions: [
      {question:'Em um triângulo retângulo, o seno de um ângulo agudo é a razão entre:',options:['cateto oposto e hipotenusa','cateto adjacente e hipotenusa','cateto oposto e cateto adjacente','hipotenusa e cateto oposto','os dois catetos'],answer:0,explanation:'Por definição, sen θ = cateto oposto / hipotenusa.'},
      {question:'Uma rampa de 10 m tem inclinação de 30°. A altura alcançada é:',options:['2 m','5 m','8,66 m','10 m','20 m'],answer:1,explanation:'sen 30° = h/10 e sen 30° = 0,5, então h = 5 m.'},
      {question:'Se o cateto oposto mede 3 e a hipotenusa 6, o ângulo agudo correspondente é:',options:['15°','30°','45°','60°','90°'],answer:1,explanation:'sen θ = 3/6 = 0,5. O ângulo cujo seno vale 0,5 é 30°.'},
      {question:'Em um triângulo retângulo com cateto oposto 4 e cateto adjacente 4, a tangente do ângulo é:',options:['0,5','1','2','4','8'],answer:1,explanation:'tg θ = oposto/adjacente = 4/4 = 1, o que corresponde a 45°.'},
      {question:'O deslocamento horizontal de uma rampa de 10 m com 30° de inclinação é aproximadamente:',options:['5 m','8,66 m','10 m','17,3 m','20 m'],answer:1,explanation:'cos 30° = d/10 e cos 30° ≈ 0,866, então d ≈ 8,66 m.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Ângulos Notáveis': {
    intro: 'Trinta, quarenta e cinco e sessenta graus aparecem em quase toda questão de trigonometria. Conhecer os valores e saber de onde eles vêm resolve o problema sem tabela.',
    article: `
      <section id="tabela"><h2>A tabela essencial</h2>
      <p>Para 30°: sen = 1/2, cos = √3/2, tg = √3/3. Para 45°: sen = cos = √2/2, tg = 1. Para 60°: sen = √3/2, cos = 1/2, tg = √3.</p>
      <figure class="visual-block"><figcaption>Valores dos ângulos notáveis</figcaption><p>30°: 0,5 | 0,866 | 0,577</p><p>45°: 0,707 | 0,707 | 1</p><p>60°: 0,866 | 0,5 | 1,732</p><p>Note a simetria: sen 30° = cos 60° e sen 60° = cos 30°</p></figure></section>
      <section id="origem"><h2>De onde vêm esses valores</h2>
      <p>Os valores de 30° e 60° saem do triângulo equilátero de lado 1: a altura divide a base em duas partes de 0,5 e vale √3/2. Assim, em metade do triângulo, sen 30° = 0,5/1 = 1/2.</p>
      <p>Os valores de 45° vêm do quadrado de lado 1: a diagonal vale √2, e o triângulo isósceles formado tem catetos iguais a 1, o que dá sen 45° = 1/√2 = √2/2.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um cabo de 20 m forma 60° com o solo. Qual é a altura do ponto de fixação?</h3>
      <p>A altura é o cateto oposto: h = 20 · sen 60° = 20 · √3/2 = 10√3 ≈ 17,3 m. A distância horizontal seria 20 · cos 60° = 10 m.</p></div></section>
      <section id="complementares"><h2>Ângulos complementares</h2>
      <p>Para ângulos que somam 90°, o seno de um é o cosseno do outro: sen θ = cos(90° − θ). Isso explica sen 30° = cos 60° e sen 45° = cos 45°.</p>
      <p>A relação também vale para a tangente: tg θ = 1/tg(90° − θ). Em 30° e 60°, tg 30° = √3/3 e tg 60° = √3, um é o inverso do outro.</p></section>
      <section id="aplicacao"><h2>Resolver sem calculadora</h2>
      <p>Quando o enunciado envolve 30°, 45° ou 60°, os valores exatos permitem resposta precisa. Guarde as raízes aproximadas — √2 ≈ 1,41 e √3 ≈ 1,73 — para checar se a resposta faz sentido.</p>
      <div class="lesson-note"><strong>Não troque seno e cosseno</strong><p>Em 30°, o seno é o menor valor (0,5) e o cosseno o maior (0,866). Em 60°, ocorre o contrário. Confira a coerência: o cateto oposto ao menor ângulo é o menor lado.</p></div>      <section id="triangulos"><h2>Os triângulos de referência</h2>
      <p>O triângulo 30-60-90 tem lados proporcionais a 1, √3 e 2: o menor cateto é oposto a 30°, o maior a 60° e a hipotenusa é o dobro do menor cateto. O triângulo 45-45-90 tem catetos iguais e hipotenusa igual ao cateto vezes √2.</p>
      <p>Essas proporções permitem resolver sem calcular seno e cosseno. Em um triângulo 30-60-90 com hipotenusa 12, o cateto menor mede 6 e o maior 6√3 ≈ 10,4.</p>
      <p>Já no triângulo isósceles retângulo com catetos 7, a hipotenusa é 7√2 ≈ 9,9. Reconhecer o formato antes de aplicar fórmulas economiza tempo e reduz erros.</p></section>
</section>
    `,
    review: `<h2>Revisão · ângulos notáveis</h2><ul><li>30°: 1/2, √3/2, √3/3.</li><li>45°: √2/2, √2/2, 1.</li><li>60°: √3/2, 1/2, √3.</li><li>sen θ = cos(90° − θ).</li><li>√2 ≈ 1,41 e √3 ≈ 1,73.</li></ul><p><strong>Teste rápido:</strong> cabo de 20 m a 60° atinge 10√3 ≈ 17,3 m.</p>`,
    questions: [
      {question:'O valor de sen 60° é:',options:['1/2','√2/2','√3/2','√3','1'],answer:2,explanation:'Na tabela dos ângulos notáveis, sen 60° = √3/2 ≈ 0,866.'},
      {question:'O valor de tg 45° é:',options:['1/2','√2/2','1','√3','√3/3'],answer:2,explanation:'Em 45°, os catetos são iguais, então a tangente é 1.'},
      {question:'Um cabo de 20 m forma 60° com o solo. A altura atingida é aproximadamente:',options:['10 m','14,1 m','17,3 m','20 m','34,6 m'],answer:2,explanation:'h = 20 · sen 60° = 20 · 0,866 ≈ 17,3 m.'},
      {question:'Sabendo que cos 30° = √3/2, o valor de sen 60° é:',options:['1/2','√3/2','√2/2','√3','1'],answer:1,explanation:'30° e 60° são complementares, então sen 60° = cos 30° = √3/2.'},
      {question:'Uma escada de 8 m apoia-se em uma parede formando 45° com o solo. A altura atingida é aproximadamente:',options:['4 m','5,66 m','6,93 m','8 m','11,3 m'],answer:1,explanation:'h = 8 · sen 45° = 8 · 0,707 ≈ 5,66 m, o mesmo valor do afastamento horizontal.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Lei dos Senos': {
    intro: 'Quando o triângulo não é retângulo, a lei dos senos permite calcular lados e ângulos a partir de pares opostos. É a ferramenta para triângulos quaisquer com ângulos conhecidos.',
    article: `
      <section id="enunciado"><h2>O enunciado da lei</h2>
      <p>Em qualquer triângulo, os lados são proporcionais aos senos dos ângulos opostos: a/sen A = b/sen B = c/sen C. Essa razão constante é igual a 2R, em que R é o raio da circunferência circunscrita.</p>
      <p>A lei funciona em triângulos retângulos também, mas nesse caso as razões do triângulo retângulo já resolvem. Ela brilha quando aparecem dois ângulos e um lado, ou dois lados e um ângulo oposto.</p>
      <figure class="visual-block"><figcaption>Como usar</figcaption><p>Monte o par conhecido e o par com a incógnita</p><p>Cuidado: cada lado deve estar com o seno do ângulo oposto</p><p>Se faltar um ângulo, use a soma 180°</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em um triângulo, A = 45°, B = 60° e o lado a mede 10 cm. Qual é o lado b?</h3>
      <p>Pela lei: 10/sen 45° = b/sen 60°. Como sen 45° = √2/2 ≈ 0,707 e sen 60° = √3/2 ≈ 0,866, temos 10/0,707 ≈ 14,14 e b ≈ 14,14 · 0,866 ≈ 12,25 cm.</p>
      <p>O lado b é maior que a porque o ângulo B é maior que A — em um triângulo, ao maior ângulo opõe-se o maior lado. Essa conferência é rápida e revela erros de proporção.</p></div></section>
      <section id="quando"><h2>Quando usar cada lei</h2>
      <p>Use a lei dos senos quando a informação envolve um lado e o ângulo oposto. Use a lei dos cossenos quando aparecem dois lados e o ângulo entre eles, ou os três lados.</p>
      <p>Se o triângulo é retângulo, as razões diretas são mais simples. Reconhecer o formato dos dados economiza contas e reduz o risco de aplicar a fórmula errada.</p>
      <div class="lesson-note"><strong>Ângulos obtusos</strong><p>O seno de um ângulo obtuso é positivo e igual ao seno do seu suplemento. Ao usar a lei dos senos, pode haver duas soluções possíveis — verifique se a soma dos ângulos não ultrapassa 180°.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Topografia, navegação e medição de distâncias inacessíveis usam a lei dos senos. Em problemas de triangulação, dois ângulos medidos de pontos diferentes determinam a posição do terceiro.</p>      <section id="area"><h2>Área e raio circunscrito</h2>
      <p>A mesma razão constante da lei dos senos é igual a 2R, o diâmetro da circunferência circunscrita. Isso permite calcular o raio a partir de um lado e do ângulo oposto: R = a/(2 sen A).</p>
      <p>A lei também se combina com a fórmula de área A = (1/2) · b · c · sen A. Com dois lados e o ângulo entre eles, a área sai direto; com a lei dos senos, obtém-se o lado que falta.</p>
      <p>Em problemas de triangulação, mede-se uma base e dois ângulos; a lei dos senos fornece as outras distâncias. É o método usado em levantamentos topográficos desde o século XVI.</p></section>
</section>
    `,
    review: `<h2>Revisão · lei dos senos</h2><ul><li>a/sen A = b/sen B = c/sen C = 2R.</li><li>Cada lado fica com o seno do ângulo oposto.</li><li>Use quando há um lado e seu ângulo oposto.</li><li>O maior lado é oposto ao maior ângulo.</li><li>Se faltar um ângulo, aplique a soma 180°.</li></ul><p><strong>Teste rápido:</strong> com a = 10, A = 45° e B = 60°, b ≈ 12,25 cm.</p>`,
    questions: [
      {question:'A lei dos senos afirma que, em um triângulo, os lados são proporcionais:',options:['aos ângulos opostos','aos senos dos ângulos opostos','aos cossenos dos ângulos opostos','às áreas','aos perímetros'],answer:1,explanation:'A relação é a/sen A = b/sen B = c/sen C, ou seja, proporcionalidade com os senos dos ângulos opostos.'},
      {question:'Em um triângulo com A = 45°, B = 60° e a = 10 cm, o lado b mede aproximadamente:',options:['8,16 cm','10 cm','12,25 cm','14,14 cm','17,3 cm'],answer:2,explanation:'10/sen 45° = b/sen 60°. Assim b = 10 · 0,866/0,707 ≈ 12,25 cm.'},
      {question:'A lei dos senos é mais indicada quando se conhece:',options:['os três lados','dois lados e o ângulo entre eles','um lado e o ângulo oposto a ele','apenas a área','apenas o perímetro'],answer:2,explanation:'O par lado-ângulo oposto é exatamente o que a lei dos senos relaciona com outro par do triângulo.'},
      {question:'Em um triângulo, o maior lado é sempre oposto:',options:['ao menor ângulo','ao maior ângulo','ao ângulo reto, se existir','ao vértice de maior altura','à hipotenusa'],answer:1,explanation:'Lados e ângulos opostos crescem juntos. Por isso, o maior lado é oposto ao maior ângulo.'},
      {question:'Se A = 30°, B = 80° e C = 70°, a razão a/sen A é:',options:['maior que b/sen B','menor que b/sen B','igual a b/sen B','igual a zero','impossível de determinar'],answer:2,explanation:'Pela lei dos senos, todas as razões lado/seno do ângulo oposto são iguais à mesma constante 2R.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Lei dos Cossenos': {
    intro: 'A lei dos cossenos generaliza Pitágoras para qualquer triângulo. É a ferramenta certa quando se conhecem dois lados e o ângulo entre eles, ou os três lados.',
    article: `
      <section id="formula"><h2>A fórmula</h2>
      <p>Em um triângulo com lados a, b e c, sendo A o ângulo oposto ao lado a: a² = b² + c² − 2bc · cos A. Quando A = 90°, cos A = 0 e a fórmula se reduz a Pitágoras.</p>
      <p>Por isso dizemos que a lei dos cossenos é uma generalização. O termo −2bc · cos A ajusta o resultado conforme o ângulo: se A é agudo, cos A &gt; 0 e o lado a é menor que o previsto por Pitágoras; se é obtuso, cos A &lt; 0 e o termo soma.</p>
      <figure class="visual-block"><figcaption>Sinais e consequências</figcaption><p>A = 90°: cos = 0 → a² = b² + c²</p><p>A = 60°: cos = 0,5 → desconta bc</p><p>A = 120°: cos = −0,5 → soma bc</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Dois lados medem 8 cm e 5 cm e formam 60° entre si. Qual é o terceiro lado?</h3>
      <p>a² = 8² + 5² − 2 · 8 · 5 · cos 60° = 64 + 25 − 80 · 0,5 = 89 − 40 = 49. Logo, a = 7 cm.</p>
      <p>Sem o desconto, Pitágoras daria √89 ≈ 9,4 cm. O ângulo agudo aproxima as extremidades e o lado oposto fica menor.</p></div></section>
      <section id="tres-lados"><h2>Com os três lados</h2>
      <p>Conhecendo os três lados, isolamos o cosseno: cos A = (b² + c² − a²)/(2bc). Esse caminho permite classificar o triângulo: se cos A &gt; 0, o ângulo é agudo; se cos A = 0, é reto; se cos A &lt; 0, é obtuso.</p>
      <p>Com lados 5, 6 e 9, o maior é 9 e o ângulo oposto A satisfaz cos A = (25 + 36 − 81)/(2 · 5 · 6) = −20/60 ≈ −0,33. O cosseno negativo indica ângulo obtuso, logo o triângulo é obtusângulo.</p>
      <div class="lesson-note"><strong>Identifique o ângulo entre os lados</strong><p>Na fórmula, o ângulo usado é o formado pelos dois lados que aparecem no termo 2bc. Usar o ângulo errado inverte o sinal do ajuste.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Distância entre dois pontos a partir de dois deslocamentos com ângulo conhecido, resultante de forças e comprimento de componentes estruturais são problemas típicos. Também aparece em navegação, ao calcular a distância entre duas posições após mudanças de rumo.</p>      <section id="vetores"><h2>Resultante e problemas de deslocamento</h2>
      <p>Quando dois deslocamentos formam um ângulo, a distância resultante é calculada com a lei dos cossenos. Dois vetores de 6 e 8 unidades com 60° entre si geram resultante ao quadrado igual a 36 + 64 − 96 · 0,5 = 52, ou seja, cerca de 7,2 unidades.</p>
      <p>Com 120° entre eles, o termo se torna positivo e a resultante cresce: 36 + 64 + 48 = 148, cerca de 12,2 unidades. O ângulo entre os deslocamentos muda completamente o resultado.</p>
      <p>É o mesmo raciocínio usado em navegação, ao calcular a distância entre a posição inicial e a final após dois trechos com rumos diferentes.</p></section>
</section>
    `,
    review: `<h2>Revisão · lei dos cossenos</h2><ul><li>a² = b² + c² − 2bc · cos A.</li><li>Com A = 90°, reduz-se ao teorema de Pitágoras.</li><li>Use com dois lados e o ângulo entre eles.</li><li>Com três lados, isole o cosseno para achar o ângulo.</li><li>Cosseno negativo indica ângulo obtuso.</li></ul><p><strong>Teste rápido:</strong> lados 8 e 5 com 60° entre eles dão terceiro lado 7 cm.</p>`,
    questions: [
      {question:'A lei dos cossenos é uma generalização de qual resultado?',options:['Teorema de Tales','Teorema de Pitágoras','Lei dos senos','Soma dos ângulos internos','Fórmula da área do círculo'],answer:1,explanation:'Com ângulo de 90°, o cosseno é zero e a lei se reduz a a² = b² + c².'},
      {question:'Dois lados de 8 cm e 5 cm formam 60° entre si. O terceiro lado mede:',options:['6 cm','7 cm','9 cm','10 cm','13 cm'],answer:1,explanation:'a² = 64 + 25 − 2 · 8 · 5 · 0,5 = 89 − 40 = 49, então a = 7 cm.'},
      {question:'Se em um triângulo de lados 5, 6 e 9 o cosseno do ângulo oposto ao lado 9 é negativo, então esse ângulo é:',options:['agudo','reto','obtuso','nulo','raso'],answer:2,explanation:'Cosseno negativo corresponde a ângulo maior que 90°, ou seja, obtuso.'},
      {question:'Em um triângulo com lados 3, 4 e 5, o ângulo oposto ao lado 5 é:',options:['30°','45°','60°','90°','120°'],answer:3,explanation:'5² = 3² + 4², então o triângulo é retângulo e o ângulo oposto à hipotenusa mede 90°.'},
      {question:'Dois deslocamentos de 10 km e 10 km formam 120° entre si. A distância entre os pontos final e inicial é:',options:['10 km','10√3 km','17,3 km','20 km','20√3 km'],answer:1,explanation:'d² = 100 + 100 − 2 · 10 · 10 · (−0,5) = 200 + 100 = 300, então d = √300 = 10√3 ≈ 17,3 km.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Ciclo Trigonométrico': {
    intro: 'O ciclo trigonométrico amplia seno e cosseno para qualquer ângulo. Com ele você lê sinais, converte graus em radianos e encontra arcos equivalentes.',
    article: `
      <section id="construcao"><h2>O ciclo de raio 1</h2>
      <p>O ciclo trigonométrico é uma circunferência de raio 1 centrada na origem do plano cartesiano. Um ângulo é medido a partir do eixo x positivo, no sentido anti-horário, e cada ponto do ciclo tem coordenadas (cos θ, sen θ).</p>
      <p>Como o raio é 1, o seno e o cosseno ficam sempre entre −1 e 1. Uma volta completa corresponde a 360° ou 2π radianos; meia volta a 180° ou π.</p>
      <figure class="visual-block"><figcaption>Pontos notáveis</figcaption><p>0° (0 rad): (1, 0)</p><p>90° (π/2): (0, 1)</p><p>180° (π): (−1, 0)</p><p>270° (3π/2): (0, −1)</p><p>360° (2π): volta à origem do ciclo</p></figure></section>
      <section id="sinais"><h2>Sinais por quadrante</h2>
      <p>No primeiro quadrante, seno e cosseno são positivos. No segundo, o seno é positivo e o cosseno negativo. No terceiro, ambos negativos. No quarto, o cosseno positivo e o seno negativo.</p>
      <p>Essa leitura dispensa cálculos em questões de sinal. Um ângulo de 200° está no terceiro quadrante, então seu seno e seu cosseno são negativos; já 300° está no quarto, com seno negativo e cosseno positivo.</p></section>
      <section id="radianos"><h2>Graus e radianos</h2>\n      <p>A conversão usa 180° = π rad. Para passar de graus para radianos, multiplicamos por π/180; no sentido inverso, por 180/π. Assim, 30° = π/6, 45° = π/4 e 60° = π/3.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Quantos radianos correspondem a 150°?</h3>
      <p>Multiplicando: 150 · π/180 = 5π/6. O ângulo está no segundo quadrante, então sen 150° = 0,5 e cos 150° = −√3/2.</p></div></section>
      <section id="congruos"><h2>Arcos côngruos e redução</h2>
      <p>Ângulos que diferem por uma volta completa têm o mesmo seno e o mesmo cosseno. Assim, 30°, 390° e 750° são côngruos; para reduzir, subtraímos múltiplos de 360° até cair entre 0° e 360°.</p>
      <p>Depois da redução, aplicamos a simetria: o seno de 180° − θ é igual ao de θ, e o cosseno troca de sinal. Isso permite calcular qualquer ângulo a partir dos notáveis.</p>
      <div class="lesson-note"><strong>Tangente tem outra leitura</strong><p>A tangente é a razão sen/cos e não existe quando o cosseno é zero (90°, 270° e seus côngruos). Por isso o gráfico da tangente tem assíntotas.</p></div>      <section id="arcos"><h2>Comprimento de arco em radianos</h2>
      <p>Com o ângulo em radianos, o comprimento do arco é s = θ · r. Um arco de π/3 rad em uma circunferência de raio 6 mede 2π ≈ 6,28 unidades. Em graus, a conta equivalente seria (60/360) · 2π · 6.</p>
      <p>Essa relação explica por que os radianos são a unidade natural em cálculo e física: a fórmula do arco fica sem fatores de conversão. Em movimento circular, a velocidade angular é medida em radianos por segundo.</p>
      <p>Em problemas de rodas e polias, a relação entre arco percorrido e raio determina quantas voltas um mecanismo executa. Manter o ângulo em radianos simplifica as contas.</p></section>
</section>
    `,
    review: `<h2>Revisão · ciclo trigonométrico</h2><ul><li>Raio 1, ponto (cos θ, sen θ).</li><li>360° = 2π rad; 180° = π rad.</li><li>Sinais: 1º (+, +), 2º (+, −), 3º (−, −), 4º (−, +) para (sen, cos).</li><li>Arcos côngruos diferem por 360°.</li><li>Redução com 180° − θ preserva o seno e inverte o cosseno.</li></ul><p><strong>Teste rápido:</strong> 150° = 5π/6, com seno 0,5 e cosseno −√3/2.</p>`,
    questions: [
      {question:'O ângulo de 150° equivale, em radianos, a:',options:['π/6','π/4','2π/3','5π/6','7π/6'],answer:3,explanation:'Multiplicando por π/180: 150π/180 = 5π/6.'},
      {question:'Um ângulo de 200° está no terceiro quadrante. Seu seno e seu cosseno são:',options:['positivo e positivo','positivo e negativo','negativo e positivo','negativo e negativo','nulos'],answer:3,explanation:'No terceiro quadrante, tanto o seno quanto o cosseno são negativos.'},
      {question:'O ângulo de 390° é côngruo de:',options:['30°','60°','90°','180°','270°'],answer:0,explanation:'390° − 360° = 30°. Arcos que diferem por uma volta têm as mesmas razões trigonométricas.'},
      {question:'O valor de cos 120° é:',options:['1/2','−1/2','√3/2','−√3/2','0'],answer:1,explanation:'120° está no segundo quadrante. Como cos 60° = 1/2, o cosseno de 120° é o simétrico: −1/2.'},
      {question:'A tangente não está definida em:',options:['0°','45°','60°','90°','180°'],answer:3,explanation:'tg θ = sen θ/cos θ. Em 90°, o cosseno é zero, então a tangente não existe.'}
    ]
  },
  'matematica::Geometria Plana e Trigonometria::Relações Trigonométricas Fundamentais': {
    intro: 'As identidades trigonométricas conectam seno, cosseno e tangente. Com a relação fundamental, você obtém uma razão a partir da outra sem calcular ângulos.',
    article: `
      <section id="fundamental"><h2>A relação fundamental</h2>
      <p>Para qualquer ângulo θ, vale sen²θ + cos²θ = 1. A identidade vem do ciclo trigonométrico: o ponto (cos θ, sen θ) está a uma unidade da origem, então a soma dos quadrados das coordenadas é 1 — exatamente o teorema de Pitágoras.</p>
      <p>Com ela, conhecendo o seno, obtemos o módulo do cosseno: cos²θ = 1 − sen²θ. O sinal depende do quadrante.</p>
      <figure class="visual-block"><figcaption>Identidades essenciais</figcaption><p>sen²θ + cos²θ = 1</p><p>tg θ = sen θ / cos θ</p><p>cotg θ = cos θ / sen θ</p><p>sec θ = 1/cos θ; cossec θ = 1/sen θ</p></figure></section>
      <section id="exemplo"><h2>Calcular a partir de uma razão</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Se sen θ = 0,6 e θ está no primeiro quadrante, quais são cos θ e tg θ?</h3>
      <p>cos²θ = 1 − 0,36 = 0,64, então cos θ = 0,8 (positivo no primeiro quadrante). A tangente é 0,6/0,8 = 0,75.</p>
      <p>Se o ângulo estivesse no segundo quadrante, o seno continuaria 0,6, mas o cosseno seria −0,8 e a tangente −0,75. O quadrante define os sinais.</p></div></section>
      <section id="complemento"><h2>Relações complementares</h2>
      <p>Para ângulos complementares, sen θ = cos(90° − θ) e tg θ = cotg(90° − θ). Essas relações explicam por que sen 30° = cos 60° e por que a tangente de 30° é o inverso da de 60°.</p>
      <p>Também é possível escrever tudo em função de seno e cosseno. Ao simplificar expressões, essa estratégia reduz o número de identidades envolvidas e diminui a chance de erro.</p>
      <div class="lesson-note"><strong>Quadrante decide o sinal</strong><p>A relação fundamental fornece apenas o valor absoluto. Sem a informação do quadrante, existem duas respostas possíveis para o cosseno.</p></div></section>
      <section id="simplificar"><h2>Simplificar expressões</h2>
      <p>Expressões como (1 − sen²θ)/cos θ se simplificam usando cos²θ = 1 − sen²θ, resultando em cos θ (para cos θ ≠ 0). Já (sen θ/cos θ) · cos θ resulta em sen θ.</p>
      <p>Em provas, a simplificação costuma aparecer em questões de múltipla escolha com alternativas equivalentes. Trabalhar com a identidade fundamental resolve rapidamente.</p>      <section id="suplementares"><h2>Suplementares e sinais</h2>
      <p>Para ângulos suplementares, sen(180° − θ) = sen θ e cos(180° − θ) = −cos θ. Por isso sen 150° = sen 30° = 0,5 e cos 150° = −cos 30° = −√3/2.</p>
      <p>Com a relação fundamental, esses resultados geram todas as razões dos ângulos de 120°, 135°, 150° e seus correspondentes no terceiro e quarto quadrantes. Não é preciso decorar uma tabela extensa.</p>
      <p>Verificar uma identidade é aplicar essas substituições até os dois lados ficarem iguais. Trabalhar apenas com um dos lados, transformando-o no outro, é a estratégia mais segura em demonstrações.</p></section>
</section>
    `,
    review: `<h2>Revisão · relações fundamentais</h2><ul><li>sen²θ + cos²θ = 1.</li><li>tg θ = sen θ/cos θ; cotg = 1/tg.</li><li>sec = 1/cos; cossec = 1/sen.</li><li>O quadrante determina os sinais.</li><li>sen θ = cos(90° − θ).</li></ul><p><strong>Teste rápido:</strong> se sen θ = 0,6 no 1º quadrante, cos θ = 0,8 e tg θ = 0,75.</p>`,
    questions: [
      {question:'A relação fundamental da trigonometria é:',options:['sen θ + cos θ = 1','sen²θ + cos²θ = 1','sen²θ − cos²θ = 1','tg θ = sen θ · cos θ','sen θ = cos θ'],answer:1,explanation:'A identidade fundamental é sen²θ + cos²θ = 1, válida para qualquer ângulo.'},
      {question:'Se sen θ = 0,6 e θ está no primeiro quadrante, o valor de cos θ é:',options:['0,4','0,6','0,8','−0,8','1,0'],answer:2,explanation:'cos²θ = 1 − 0,36 = 0,64. No primeiro quadrante o cosseno é positivo, então cos θ = 0,8.'},
      {question:'Com sen θ = 0,6 e cos θ = 0,8, a tangente de θ é:',options:['0,48','0,6','0,75','1,33','1,66'],answer:2,explanation:'tg θ = sen θ/cos θ = 0,6/0,8 = 0,75.'},
      {question:'Se sen θ = 0,6 e θ está no segundo quadrante, então:',options:['cos θ = 0,8 e tg θ = 0,75','cos θ = −0,8 e tg θ = −0,75','cos θ = −0,8 e tg θ = 0,75','cos θ = 0,8 e tg θ = −0,75','cos θ = 0'],answer:1,explanation:'O módulo do cosseno é 0,8, mas no segundo quadrante ele é negativo. A tangente fica −0,6/0,8 = −0,75.'},
      {question:'A expressão (1 − sen²θ)/cos θ, para cos θ ≠ 0, é equivalente a:',options:['sen θ','cos θ','tg θ','1','sen²θ'],answer:1,explanation:'Como 1 − sen²θ = cos²θ, a expressão fica cos²θ/cos θ = cos θ.'}
    ]
  }
};
