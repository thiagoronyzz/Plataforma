// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaExponencial = {
  'matematica::Funções Exponencial, Logarítmica e Trigonométrica::Função Exponencial': {
    intro: 'Na função exponencial, a variável está no expoente. Entenda o domínio, a imagem e por que o gráfico cresce (ou decai) cada vez mais rápido.',
    article: `
      <section id="definicao"><h2>A variável no expoente</h2>
      <p>Uma função exponencial tem a forma f(x) = aˣ, com a &gt; 0 e a ≠ 1. A base a é constante e o expoente é a variável. São exemplos f(x) = 2ˣ, g(x) = (1/3)ˣ e h(x) = eˣ, com e ≈ 2,718.</p>
      <p>A restrição a &gt; 0 evita raízes de índice par com base negativa; a ≠ 1 evita a função constante 1ˣ = 1. A base 0 também é excluída porque 0ˣ não está definido para x ≤ 0.</p>
      <p>O domínio é o conjunto dos reais: qualquer expoente é permitido, inclusive negativos e fracionários. Já a imagem é sempre positiva, pois uma potência de base positiva nunca é zero nem negativa.</p>
      <figure class="visual-block"><figcaption>Comportamento de aˣ</figcaption><p>f(0) = a⁰ = 1 para toda base válida</p><p>a &gt; 1 → crescente; 0 &lt; a &lt; 1 → decrescente</p><p>Imagem: (0, +∞); nunca toca o eixo x</p><p>2³ = 8; 2⁻² = 1/4; (1/2)² = 1/4</p></figure>
      <p>Note a simetria entre bases recíprocas: (1/2)ˣ = 2⁻ˣ. Por isso o gráfico de (1/2)ˣ é o espelho de 2ˣ em relação ao eixo vertical.</p></section>
      <section id="grafico"><h2>Leitura do gráfico</h2>
      <p>O gráfico de f(x) = aˣ passa sempre pelo ponto (0, 1), porque a⁰ = 1. Para a &gt; 1, a curva sobe à direita e se aproxima do eixo x à esquerda, sem tocá-lo: o eixo horizontal é uma assíntota.</p>
      <p>Para 0 &lt; a &lt; 1, a curva desce: os valores diminuem quando x aumenta. Quanto menor a base, mais rápido o decaimento. Quanto maior a base acima de 1, mais inclinada é a subida.</p>
      <p>Comparar uma função linear com uma exponencial mostra a diferença de ritmo: 2x e 2ˣ valem 2 e 2 em x = 1, mas em x = 10 valem 20 e 1 024. A exponencial ultrapassa qualquer reta a partir de certo ponto.</p>
      <div class="lesson-note"><strong>Não confunda com potência</strong><p>Em x², a base é a variável e o expoente é fixo (parábola). Em 2ˣ, a base é fixa e o expoente é a variável (curva exponencial). As duas crescem, mas com formas e velocidades muito diferentes.</p></div></section>
      <section id="transformacoes"><h2>Transformações simples</h2>
      <p>Somar uma constante ao expoente desloca o gráfico na horizontal: 2^(x−1) é 2ˣ deslocada uma unidade para a direita. Multiplicar a função por uma constante muda a escala vertical; somar uma constante fora desloca na vertical.</p>
      <p>Em modelos aplicados, é comum encontrar f(t) = P · aᵗ, em que P é o valor inicial (t = 0) e a é o fator de crescimento por período. Se P = 500 e a = 1,2, a população começa em 500 e cresce 20% a cada período.</p>
      <p>Essa forma é a ponte entre a função exponencial e os problemas de juros compostos, crescimento populacional e decaimento radioativo, em que o tempo é a variável do expoente.</p></section>
      <section id="aplicacao"><h2>Calculando valores</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Dada f(x) = 3ˣ, calcule f(2), f(−1), f(0) e f(1/2) e indique a imagem da função.</h3><ol><li>f(2) = 3² = 9.</li><li>f(−1) = 3⁻¹ = 1/3.</li><li>f(0) = 3⁰ = 1.</li><li>f(1/2) = √3 ≈ 1,732.</li></ol><p>A imagem é (0, +∞): todos os valores calculados são positivos, e a função se aproxima de zero sem atingi-lo quando x tende a −∞. Como a base 3 é maior que 1, a função é crescente.</p></div>
      <p>Se a pergunta fosse “para que x se tem f(x) = 81?”, a resposta viria de 3ˣ = 81 = 3⁴, ou seja, x = 4. Resolver esse tipo de equação é o tema das equações exponenciais.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>f(x) = aˣ tem domínio real, imagem (0, +∞) e passa por (0, 1). É crescente se a &gt; 1 e decrescente se 0 &lt; a &lt; 1. A variável está no expoente, não na base.</p></section>`,
    review: `<h2>Revisão · função exponencial</h2><ul><li>f(x) = aˣ, com a &gt; 0 e a ≠ 1.</li><li>Domínio ℝ; imagem (0, +∞); f(0) = 1.</li><li>Crescente para a &gt; 1; decrescente para 0 &lt; a &lt; 1.</li><li>O eixo x é assíntota horizontal.</li><li>(1/a)ˣ = a⁻ˣ: gráficos espelhados.</li></ul><p><strong>Teste rápido:</strong> 3² = 9, 3⁻¹ = 1/3, 3⁰ = 1 e 3^(1/2) ≈ 1,73.</p>`,
    questions: [
      {question:'Em f(x) = 2ˣ, o valor de f(5) é:',options:['10','16','25','32','64'],answer:3,explanation:'2⁵ = 2 × 2 × 2 × 2 × 2 = 32. Cuidado para não confundir com 2 × 5 = 10.'},
      {question:'O gráfico de toda função f(x) = aˣ (a > 0, a ≠ 1) passa pelo ponto:',options:['(0, 0)','(0, 1)','(1, 0)','(1, 1)','(−1, 0)'],answer:1,explanation:'a⁰ = 1 para qualquer base válida; por isso o ponto (0, 1) pertence a todos os gráficos.'},
      {question:'A função f(x) = (1/3)ˣ é:',options:['crescente','decrescente','constante','definida apenas para x > 0','negativa para x negativo'],answer:1,explanation:'A base está entre 0 e 1, então a função decresce: quanto maior x, menor o valor.'},
      {question:'A imagem da função f(x) = 5ˣ é:',options:['ℝ','[0, +∞)','(0, +∞)','(1, +∞)','[5, +∞)'],answer:2,explanation:'Potências de base positiva são sempre positivas e nunca iguais a zero; a imagem é o intervalo aberto (0, +∞).'},
      {question:'Em x = 10, qual é maior: 2x ou 2ˣ?',options:['2x, pois 20 > 8','são iguais','2ˣ, pois 1 024 > 20','depende da base','não é possível comparar'],answer:2,explanation:'2 · 10 = 20 e 2¹⁰ = 1 024. O crescimento exponencial supera o linear rapidamente.'}
    ]
  },
  'matematica::Funções Exponencial, Logarítmica e Trigonométrica::Equações e Inequações Exponenciais': {
    intro: 'Resolver equações exponenciais é reduzir tudo à mesma base. Quando isso não é possível, entra a substituição de variável. Nas inequações, atenção à base.',
    article: `
      <section id="mesma-base"><h2>Reduzir à mesma base</h2>
      <p>A ideia central é usar a propriedade de que aˣ = aʸ implica x = y para a &gt; 0 e a ≠ 1. Então escrevemos os dois lados como potências da mesma base e igualamos os expoentes.</p>
      <p>Em 2ˣ = 32, como 32 = 2⁵, temos x = 5. Em 3^(x+1) = 27 = 3³, vem x + 1 = 3 e x = 2. Em 9ˣ = 27, escrevemos 9 = 3² e 27 = 3³: 3^(2x) = 3³, logo 2x = 3 e x = 3/2.</p>
      <p>Com expoentes negativos, o raciocínio é o mesmo: 4ˣ = 1/8 vira 2^(2x) = 2⁻³, então 2x = −3 e x = −3/2. Frações pedem atenção redobrada ao sinal.</p>
      <figure class="visual-block"><figcaption>Redução à mesma base</figcaption><p>2ˣ = 32 → 2ˣ = 2⁵ → x = 5</p><p>9ˣ = 27 → 3^(2x) = 3³ → x = 3/2</p><p>4ˣ = 1/8 → 2^(2x) = 2⁻³ → x = −3/2</p><p>aˣ = aʸ ⟺ x = y (a &gt; 0, a ≠ 1)</p></figure></section>
      <section id="substituicao"><h2>Substituição de variável</h2>
      <p>Quando aparecem termos como 4ˣ, 2ˣ e uma constante, a substituição transforma a equação em uma do segundo grau. Em 4ˣ − 3 · 2ˣ + 2 = 0, fazemos t = 2ˣ, e como 4ˣ = (2²)ˣ = t², obtemos t² − 3t + 2 = 0.</p>
      <p>As raízes são t = 1 e t = 2. Voltando à variável original: 2ˣ = 1 dá x = 0; 2ˣ = 2 dá x = 1. As soluções são x = 0 e x = 1.</p>
      <p>É fundamental descartar valores de t que não sejam positivos. Se uma das raízes fosse t = −4, ela não corresponderia a nenhum x real, porque 2ˣ &gt; 0 sempre.</p></section>
      <section id="inequacoes"><h2>Inequações e o sentido da desigualdade</h2>
      <p>Em uma inequação exponencial, o comportamento da base decide o sinal. Se a &gt; 1, a função é crescente e o sentido da desigualdade se mantém. Se 0 &lt; a &lt; 1, a função é decrescente e o sentido se inverte.</p>
      <p>Assim, 2ˣ &gt; 8 = 2³ dá x &gt; 3. Já (1/2)ˣ &gt; 8 dá 2⁻ˣ &gt; 2³, logo −x &gt; 3 e x &lt; −3. Também poderíamos escrever (1/2)ˣ &gt; (1/2)⁻³ e, invertendo o sentido, x &lt; −3.</p>
      <div class="lesson-note"><strong>Confira sempre</strong><p>Teste um valor da solução na inequação original. Em (1/2)ˣ &gt; 8, tomar x = −4 dá 16 &gt; 8, verdadeiro; x = 0 dá 1 &gt; 8, falso. A conferência revela rapidamente se o sentido foi invertido por engano.</p></div></section>
      <section id="aplicacao"><h2>Resolvendo passo a passo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Resolva 5^(2x−1) = 125 e 25ˣ ≤ 5.</h3><ol><li>125 = 5³, então 5^(2x−1) = 5³ e 2x − 1 = 3, o que dá x = 2.</li><li>25ˣ = 5^(2x) e 5 = 5¹, então 5^(2x) ≤ 5¹.</li><li>Como a base 5 é maior que 1, mantemos o sentido: 2x ≤ 1 e x ≤ 1/2.</li><li>Conferência: x = 0 → 25⁰ = 1 ≤ 5, verdadeiro; x = 1 → 25 ≤ 5, falso.</li></ol><p>A solução da equação é x = 2; a da inequação é o intervalo (−∞, 1/2].</p></div>
      <p>Alguns casos não se reduzem a bases comuns, como 2ˣ = 3. Aí a solução é expressa com logaritmos: x = log₂3. Esse é o assunto da função logarítmica, que completa o estudo das exponenciais.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Reduza à mesma base e iguale expoentes. Use substituição quando houver termos quadráticos. Em inequações, a base maior que 1 mantém o sentido; entre 0 e 1, inverte.</p></section>`,
    review: `<h2>Revisão · equações e inequações exponenciais</h2><ul><li>aˣ = aʸ ⟺ x = y, com a &gt; 0 e a ≠ 1.</li><li>32 = 2⁵, 27 = 3³, 1/8 = 2⁻³.</li><li>Substituição t = 2ˣ transforma em equação do 2º grau.</li><li>Base &gt; 1: mantém o sentido; base entre 0 e 1: inverte.</li><li>Descarte valores de t ≤ 0 na substituição.</li></ul><p><strong>Teste rápido:</strong> 2ˣ = 32 → x = 5; (1/2)ˣ &gt; 8 → x &lt; −3.</p>`,
    questions: [
      {question:'A solução de 2ˣ = 32 é:',options:['3','4','5','6','16'],answer:2,explanation:'32 = 2⁵, então x = 5.'},
      {question:'A solução de 9ˣ = 27 é:',options:['1','1,5','2','2,5','3'],answer:1,explanation:'9ˣ = 3^(2x) e 27 = 3³; logo 2x = 3 e x = 1,5.'},
      {question:'A solução de 4ˣ = 1/8 é:',options:['−1,5','−0,5','0,5','1,5','−2'],answer:0,explanation:'4ˣ = 2^(2x) e 1/8 = 2⁻³, então 2x = −3 e x = −1,5.'},
      {question:'A solução de (1/2)ˣ > 8 é:',options:['x > 3','x > −3','x < −3','x < 3','x = −3'],answer:2,explanation:'(1/2)ˣ = 2⁻ˣ e 8 = 2³; como a base 2 é maior que 1, −x > 3, logo x < −3.'},
      {question:'Na equação 4ˣ − 3 · 2ˣ + 2 = 0, as soluções são:',options:['x = 0 e x = 1','x = 1 e x = 2','x = −1 e x = 0','x = 2 e x = 4','apenas x = 0'],answer:0,explanation:'Com t = 2ˣ, t² − 3t + 2 = 0 dá t = 1 ou t = 2; então 2ˣ = 1 → x = 0 e 2ˣ = 2 → x = 1.'}
    ]
  },
  'matematica::Funções Exponencial, Logarítmica e Trigonométrica::Crescimento e Decrescimento Exponencial': {
    intro: 'Crescer 2% ao ano não é somar 2: é multiplicar por 1,02. Entenda como taxas fixas geram curvas exponenciais e como modelar o decaimento.',
    article: `
      <section id="taxa"><h2>Taxa constante, valor variável</h2>
      <p>No crescimento exponencial, o valor aumenta sempre pela mesma porcentagem por período. Se uma população de 10 000 habitantes cresce 2% ao ano, a cada ano ela é multiplicada por 1,02: 10 000 · 1,02ᵗ.</p>
      <p>No primeiro ano, o aumento é de 200 habitantes; no décimo, o aumento anual já é maior, porque 2% incidem sobre um total maior. O acréscimo absoluto cresce, embora a taxa percentual permaneça a mesma.</p>
      <p>Depois de 10 anos, a população é 10 000 × 1,02¹⁰ ≈ 12 190. A diferença em relação ao modelo linear (10 000 + 200 × 10 = 12 000) parece pequena no início, mas aumenta muito com o tempo.</p>
      <figure class="visual-block"><figcaption>Modelo exponencial</figcaption><p>f(t) = P · (1 + i)ᵗ</p><p>P = valor inicial; i = taxa por período</p><p>10 000 com i = 2% → 10 000 × 1,02ᵗ</p><p>t = 10 → ≈ 12 190</p></figure></section>
      <section id="decaimento"><h2>Decaimento e meia-vida</h2>
      <p>Quando 0 &lt; base &lt; 1, a função decresce. O caso mais importante é o da meia-vida: o tempo necessário para que uma quantidade se reduza à metade. O modelo é m(t) = m₀ · (1/2)^(t/T), em que T é a meia-vida.</p>
      <p>Com 80 mg de uma substância de meia-vida 5 horas, após 20 horas passaram-se 4 meias-vidas: restam 80 ÷ 2⁴ = 5 mg.</p>
      <p>O mesmo modelo descreve o valor de um equipamento que se desvaloriza 15% ao ano (fator 0,85), o resfriamento de um corpo em relação ao ambiente e a eliminação de medicamentos pelo organismo.</p>
      <div class="lesson-note"><strong>Porcentagem não é fator</strong><p>Aumento de 30% → fator 1,30. Redução de 30% → fator 0,70. Aumentos sucessivos multiplicam fatores: 1,30 × 1,30 = 1,69, e não 1,60. Esse é o mesmo raciocínio das variações percentuais sucessivas.</p></div></section>
      <section id="comparar"><h2>Linear ou exponencial?</h2>
      <p>Um crescimento é linear quando a diferença entre valores consecutivos é constante (+200 por ano). É exponencial quando a razão entre valores consecutivos é constante (×1,02 por ano).</p>
      <p>Para identificar o modelo a partir de uma tabela, calcule as diferenças e depois as razões. Diferenças constantes indicam função afim; razões constantes indicam função exponencial.</p>
      <p>Em problemas com “dobra a cada período”, a base é 2; com “triplica”, é 3; com “reduz à metade”, é 1/2. Reconhecer a base é o passo que liga o texto à fórmula.</p></section>
      <section id="aplicacao"><h2>Modelando situações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma cultura de bactérias começa com 500 unidades e dobra a cada 30 minutos. Quantas bactérias haverá após 3 horas? E após quanto tempo haverá 16 000?</h3><ol><li>3 horas = 180 minutos = 6 períodos de 30 minutos.</li><li>N(6) = 500 × 2⁶ = 500 × 64 = 32 000 bactérias.</li><li>Para 16 000: 500 × 2ⁿ = 16 000 → 2ⁿ = 32 = 2⁵, logo n = 5 períodos.</li><li>5 períodos de 30 minutos são 2 horas e 30 minutos.</li></ol><p>Observe que dobrar o tempo não dobra a quantidade: em 6 períodos há 32 000, o dobro dos 16 000 de 5 períodos — mas isso ocorre porque a quantidade dobra a cada período, e não porque o tempo dobrou.</p></div>
      <p>Outro exemplo clássico é o da datação por carbono-14, com meia-vida de aproximadamente 5 730 anos. Se restam 25% do carbono original, passaram-se 2 meias-vidas, ou cerca de 11 460 anos.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Crescimento com taxa fixa: f(t) = P(1 + i)ᵗ. Decaimento: f(t) = P(1 − i)ᵗ ou m₀(1/2)^(t/T). Diferenças constantes indicam linear; razões constantes, exponencial.</p></section>`,
    review: `<h2>Revisão · crescimento e decrescimento</h2><ul><li>f(t) = P(1 + i)ᵗ, com i em decimal por período.</li><li>A taxa percentual é constante; o acréscimo absoluto cresce.</li><li>Meia-vida: m(t) = m₀(1/2)^(t/T).</li><li>Razões constantes → exponencial; diferenças constantes → linear.</li><li>Fator 1,30 é aumento de 30%; 0,70 é redução de 30%.</li></ul><p><strong>Teste rápido:</strong> 10 000 × 1,02¹⁰ ≈ 12 190 e 80 mg com T = 5 h em 20 h → 5 mg.</p>`,
    questions: [
      {question:'Uma população de 10 000 cresce 2% ao ano. A expressão que dá a população após t anos é:',options:['10 000 + 200t','10 000 × 1,02ᵗ','10 000 × 2ᵗ','10 000 × 1,2ᵗ','10 000 × 0,98ᵗ'],answer:1,explanation:'Crescer 2% ao ano é multiplicar por 1,02 a cada ano; o modelo exponencial é 10 000 × 1,02ᵗ.'},
      {question:'Uma cultura com 500 bactérias dobra a cada 30 minutos. Após 3 horas haverá:',options:['3 000','8 000','16 000','32 000','64 000'],answer:3,explanation:'3 horas têm 6 períodos de 30 minutos; 500 × 2⁶ = 500 × 64 = 32 000.'},
      {question:'Restam 25% do carbono-14 de uma amostra. A meia-vida é 5 730 anos; a idade estimada é:',options:['2 865 anos','5 730 anos','11 460 anos','17 190 anos','22 920 anos'],answer:2,explanation:'25% = 1/4 = (1/2)², ou seja, duas meias-vidas: 2 × 5 730 = 11 460 anos.'},
      {question:'Em uma tabela, os valores 4, 12, 36, 108 indicam:',options:['crescimento linear','crescimento exponencial de fator 3','crescimento exponencial de fator 12','decaimento exponencial','padrão quadrático'],answer:1,explanation:'As razões entre termos consecutivos são sempre 3 (12/4 = 36/12 = 108/36), o que caracteriza crescimento exponencial.'},
      {question:'Um equipamento se desvaloriza 15% ao ano. O fator anual usado no modelo é:',options:['0,15','1,15','0,85','1,85','0,015'],answer:2,explanation:'Desvalorizar 15% significa manter 85% do valor: fator 1 − 0,15 = 0,85.'}
    ]
  },
  'matematica::Funções Exponencial, Logarítmica e Trigonométrica::Aplicações': {
    intro: 'Juros, populações, epidemias, radioatividade e tecnologia: a exponencial descreve fenômenos em que a variação depende do valor atual. Veja como montar e interpretar modelos.',
    article: `
      <section id="montagem"><h2>Os quatro elementos de um modelo</h2>
      <p>Quase todo problema de exponencial aplicada pede quatro definições: o valor inicial, o fator de multiplicação por período, a variável tempo e a unidade de tempo. Escrever esses quatro itens antes de calcular evita erros de escala.</p>
      <p>O modelo geral é Q(t) = Q₀ · k^(t/T), em que Q₀ é o valor inicial, k é o fator aplicado a cada intervalo T. Se o crescimento é de 8% ao ano, k = 1,08 e T = 1 ano; se dobra a cada 6 horas, k = 2 e T = 6 horas.</p>
      <div class="lesson-note"><strong>Unidade de tempo é tudo</strong><p>Se a taxa é anual e o tempo pedido em meses, converta antes de calcular. Meia-vida em horas com tempo em dias exige dividir ou multiplicar por 24. O erro de unidade é o mais comum nas aplicações de exponencial.</p></div>
      <p>Depois de montar, responda à pergunta do enunciado: calcular um valor, encontrar um tempo ou comparar dois cenários. Cada tipo de pergunta usa uma manipulação diferente do mesmo modelo.</p>
      <figure class="visual-block"><figcaption>Modelos frequentes</figcaption><p>Juros: M = C(1 + i)ⁿ</p><p>População: P(t) = P₀(1 + i)ᵗ</p><p>Bactérias: N(t) = N₀ · 2^(t/T)</p><p>Meia-vida: m(t) = m₀(1/2)^(t/T)</p></figure></section>
      <section id="financeira"><h2>Aplicações financeiras</h2>
      <p>Juros compostos são o exemplo mais direto: um capital C a taxa i por período gera montante M = C(1 + i)ⁿ. Com R$ 2 000 a 1% ao mês por 12 meses, M = 2 000 × 1,01¹² ≈ R$ 2 253,65.</p>
      <p>A diferença em relação aos juros simples é pequena no primeiro mês e cresce com o tempo. Em prazos longos, a diferença se torna enorme: é o efeito dos juros sobre juros.</p>
      <p>Para comparar investimentos, transforme tudo para a mesma unidade de tempo. Uma taxa de 0,8% ao mês e outra de 10% ao ano não são comparáveis diretamente.</p></section>
      <section id="biologicas"><h2>Populações, doenças e decaimento</h2>
      <p>Em modelos populacionais, a taxa de crescimento é aplicada ao total existente. Uma cidade de 50 000 habitantes que cresce 1,5% ao ano leva cerca de 47 anos para dobrar de tamanho, pois 1,015⁴⁷ ≈ 2,01.</p>
      <p>Em epidemias, o número de casos pode crescer exponencialmente no início, quando há poucos infectados e muitos suscetíveis; depois, a curva desacelera. Reconhecer que o modelo exponencial vale apenas em uma fase evita conclusões equivocadas.</p>
      <p>No decaimento radioativo e na eliminação de fármacos, a meia-vida resume o processo: a cada T unidades de tempo, a quantidade cai pela metade, independentemente de quanto havia.</p></section>
      <section id="aplicacao"><h2>Resolvendo aplicações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um investimento de R$ 5 000 rende 0,8% ao mês. Qual é o montante após 6 meses? E após quanto tempo o capital dobra?</h3><ol><li>M = 5 000 × 1,008⁶.</li><li>1,008⁶ ≈ 1,0490, então M ≈ R$ 5 245,00.</li><li>Para dobrar: 1,008ⁿ = 2; testando, 1,008⁸⁷ ≈ 2,00, logo cerca de 87 meses.</li><li>Conferência: 87 meses são aproximadamente 7 anos e 3 meses.</li></ol><p>O tempo de dobra depende da taxa: quanto menor a taxa, mais tempo. Esse é o mesmo raciocínio da regra dos 72, que estima o tempo de dobra dividindo 72 pela taxa percentual (72 ÷ 0,8 = 90 meses, próximo dos 87 reais).</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Uma máquina custa R$ 120 000 e perde 12% do valor por ano. Quanto valerá em 5 anos?</h3><ol><li>Fator anual: 1 − 0,12 = 0,88.</li><li>V = 120 000 × 0,88⁵.</li><li>0,88⁵ ≈ 0,5277.</li><li>V ≈ R$ 63 324.</li></ol><p>Perder 12% ao ano não é perder 60% em 5 anos: a cada ano a perda incide sobre um valor menor, e o total é de cerca de 47%.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Defina valor inicial, fator, tempo e unidade antes de calcular. Juros, populações e bactérias crescem; desvalorização e meia-vida decaem. Compare taxas sempre na mesma unidade de tempo.</p></section>`,
    review: `<h2>Revisão · aplicações da exponencial</h2><ul><li>Q(t) = Q₀ · k^(t/T): inicial, fator, período e tempo.</li><li>Juros compostos: M = C(1 + i)ⁿ.</li><li>Dobra a cada período: fator 2; meia-vida: fator 1/2.</li><li>Desvalorização de 12% ao ano: fator 0,88.</li><li>Compare taxas na mesma unidade de tempo.</li></ul><p><strong>Teste rápido:</strong> 5 000 a 0,8% ao mês por 6 meses ≈ R$ 5 245; 120 000 com fator 0,88 em 5 anos ≈ R$ 63 324.</p>`,
    questions: [
      {question:'R$ 2 000 a 1% ao mês por 12 meses, em juros compostos, resultam em aproximadamente:',options:['R$ 2 240','R$ 2 253,65','R$ 2 300','R$ 2 400','R$ 2 120'],answer:1,explanation:'M = 2 000 × 1,01¹² ≈ 2 000 × 1,1268 = R$ 2 253,65.'},
      {question:'Um capital a 0,8% ao mês dobra em aproximadamente:',options:['60 meses','72 meses','87 meses','120 meses','150 meses'],answer:2,explanation:'1,008⁸⁷ ≈ 2,0; a regra dos 72 estima 72 ÷ 0,8 = 90 meses, próximo do valor real.'},
      {question:'Uma máquina de R$ 120 000 perde 12% do valor por ano. Após 5 anos, seu valor aproximado é:',options:['R$ 48 000','R$ 63 324','R$ 72 000','R$ 84 000','R$ 105 600'],answer:1,explanation:'120 000 × 0,88⁵ ≈ 120 000 × 0,5277 ≈ R$ 63 324. A perda acumulada é de cerca de 47%, não de 60%.'},
      {question:'Uma cidade de 50 000 habitantes cresce 1,5% ao ano. Para dobrar de tamanho, são necessários aproximadamente:',options:['30 anos','47 anos','50 anos','67 anos','100 anos'],answer:1,explanation:'1,015⁴⁷ ≈ 2,01. Um raciocínio aproximado: 72 ÷ 1,5 = 48 anos.'},
      {question:'Em um modelo de meia-vida, a quantidade de substância:',options:['cai pela metade a cada período fixo','cai sempre a mesma quantidade absoluta','cresce exponencialmente','permanece constante','cai 50% apenas no primeiro período'],answer:0,explanation:'A meia-vida é o tempo fixo para a quantidade cair à metade, independentemente do valor de partida.'}
    ]
  }
};
