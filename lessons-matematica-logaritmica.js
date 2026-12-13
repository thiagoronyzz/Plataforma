// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaLogaritmica = {
  'matematica::Funções Exponencial, Logarítmica e Trigonométrica::Logaritmo': {
    intro: 'Logaritmo é o expoente que responde “a que potência devo elevar a base?”. Entenda a definição, as condições de existência e as notações usuais.',
    article: `
      <section id="definicao"><h2>Definição: um expoente</h2>
      <p>O logaritmo de b na base a é o expoente x ao qual se eleva a para obter b: logₐ b = x significa aˣ = b. Assim, log₂8 = 3 porque 2³ = 8.</p>
      <p>Essa definição é a chave de todo o assunto: logaritmo e exponencial são operações inversas. Se 3⁴ = 81, então log₃81 = 4. Se 10⁻² = 0,01, então log 0,01 = −2.</p>
      <p>As condições de existência são base a &gt; 0, a ≠ 1 e logaritmando b &gt; 0. Não existe logaritmo de número negativo nem de zero, e bases negativas não são permitidas.</p>
      <figure class="visual-block"><figcaption>Definição e casos básicos</figcaption><p>logₐ b = x ⟺ aˣ = b</p><p>log₂ 8 = 3, pois 2³ = 8</p><p>log₃ (1/9) = −2, pois 3⁻² = 1/9</p><p>logₐ 1 = 0 e logₐ a = 1</p></figure>
      <p>Dois resultados saem direto da definição: logₐ1 = 0, porque a⁰ = 1, e logₐa = 1, porque a¹ = a. Eles aparecem com frequência e economizam contas.</p></section>
      <section id="notacoes"><h2>Notações: log, ln e base qualquer</h2>
      <p>Quando a base é 10, escreve-se apenas log: log 1 000 = 3, pois 10³ = 1 000. Quando a base é o número de Euler e ≈ 2,718, usa-se ln, o logaritmo natural: ln e = 1 e ln 1 = 0.</p>
      <p>Nas calculadoras científicas, “log” costuma significar base 10 e “ln” base e. Já em problemas de juros, é comum aparecer (1 + i)ⁿ e precisar do logaritmo para isolar n.</p>
      <p>Alguns valores convém memorizar: log 1 = 0, log 10 = 1, log 100 = 2, log 0,1 = −1, log₂4 = 2, log₂ 1/2 = −1 e log₅1 = 0.</p>
      <div class="lesson-note"><strong>Logaritmando positivo</strong><p>Antes de resolver qualquer equação com logaritmo, imponha as condições: o logaritmando precisa ser positivo e a base, positiva e diferente de 1. Soluções que violam essas condições devem ser descartadas, mesmo que satisfaçam a equação algébrica.</p></div></section>
      <section id="calculando"><h2>Calculando sem calculadora</h2>
      <p>Muitos logaritmos são obtidos decompondo o logaritmando em potências da base. Para log₂32, escrevemos 32 = 2⁵ e concluímos log₂32 = 5. Para log₃81, 81 = 3⁴, logo o logaritmo é 4.</p>
      <p>Com frações, o expoente é negativo: log₂(1/8) = −3, pois 1/8 = 2⁻³. Com raízes, o expoente é fracionário: log₄2 = 1/2, pois 2 = 4^(1/2).</p>
      <p>Quando o logaritmando não é potência exata da base, como log₂5, o resultado é um número irracional, que pode ser estimado entre expoentes inteiros: 2² = 4 &lt; 5 &lt; 8 = 2³, então log₂5 está entre 2 e 3.</p></section>
      <section id="aplicacao"><h2>Aplicando a definição</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Calcule log₄64, log₅(1/25), log₈2 e log 10 000.</h3><ol><li>64 = 4³, então log₄64 = 3.</li><li>1/25 = 5⁻², então log₅(1/25) = −2.</li><li>2 = 8^(1/3), então log₈2 = 1/3.</li><li>10 000 = 10⁴, então log 10 000 = 4.</li></ol><p>Em todos os casos, o trabalho foi escrever o logaritmando como potência da base. Essa é a estratégia central do cálculo de logaritmos exatos.</p></div>
      <p>Se a pergunta fosse “qual é o valor de x em logₓ27 = 3?”, a definição daria x³ = 27, logo x = 3. Sempre que a incógnita estiver na base, o caminho é voltar à forma exponencial.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>logₐb = x ⟺ aˣ = b, com a &gt; 0, a ≠ 1 e b &gt; 0. logₐ1 = 0 e logₐa = 1. log é base 10; ln é base e. Escrever o logaritmando como potência da base resolve a maioria dos casos.</p></section>`,
    review: `<h2>Revisão · logaritmo</h2><ul><li>logₐb = x ⟺ aˣ = b.</li><li>Condições: a &gt; 0, a ≠ 1, b &gt; 0.</li><li>logₐ1 = 0 e logₐa = 1.</li><li>log é base 10; ln é base e ≈ 2,718.</li><li>Frações dão expoentes negativos; raízes, expoentes fracionários.</li></ul><p><strong>Teste rápido:</strong> log₂32 = 5, log₃(1/9) = −2 e log₄2 = 1/2.</p>`,
    questions: [
      {question:'O valor de log₂ 32 é:',options:['4','5','6','16','8'],answer:1,explanation:'32 = 2⁵, então log₂32 = 5.'},
      {question:'O valor de log₃ (1/9) é:',options:['−2','−1','1/2','2','−3'],answer:0,explanation:'1/9 = 3⁻², então o logaritmo é −2.'},
      {question:'O valor de log₈ 2 é:',options:['1/2','1/3','2','3','1/8'],answer:1,explanation:'2 = 8^(1/3), pois 2³ = 8; logo log₈2 = 1/3.'},
      {question:'Em logₐ b, quais são as condições de existência?',options:['a > 0, a ≠ 1 e b > 0','a > 1 e b qualquer','a qualquer e b > 0','a > 0 e b ≠ 0','a ≠ 0 e b > 1'],answer:0,explanation:'A base precisa ser positiva e diferente de 1, e o logaritmando precisa ser positivo.'},
      {question:'Se logₓ 27 = 3, então x é:',options:['3','9','27','81','1/3'],answer:0,explanation:'Pela definição, x³ = 27, logo x = 3.'}
    ]
  },
  'matematica::Funções Exponencial, Logarítmica e Trigonométrica::Propriedades Operatórias dos Logaritmos': {
    intro: 'As propriedades transformam multiplicações em somas, divisões em subtrações e potências em produtos. Elas simplificam cálculos e resolvem equações.',
    article: `
      <section id="produto"><h2>Logaritmo do produto e do quociente</h2>
      <p>O logaritmo de um produto é a soma dos logaritmos: logₐ(b · c) = logₐb + logₐc. É a propriedade que está por trás do uso de réguas de cálculo e de escalas logarítmicas: multiplicar vira somar.</p>
      <p>O logaritmo de um quociente é a diferença: logₐ(b ÷ c) = logₐb − logₐc. Assim, log₂(32 ÷ 4) = log₂32 − log₂4 = 5 − 2 = 3, o que confere com log₂8 = 3.</p>
      <p>Essas duas propriedades valem apenas quando todos os logaritmandos são positivos. Aplicá-las sem verificar as condições pode produzir resultados que não existem no domínio original.</p>
      <figure class="visual-block"><figcaption>Três propriedades essenciais</figcaption><p>logₐ(b · c) = logₐ b + logₐ c</p><p>logₐ(b ÷ c) = logₐ b − logₐ c</p><p>logₐ(bⁿ) = n · logₐ b</p><p>logₐ b = logₐ c ⟹ b = c</p></figure></section>
      <section id="potencia"><h2>Logaritmo de potência e de raiz</h2>
      <p>O logaritmo de uma potência é o expoente multiplicando o logaritmo: logₐ(bⁿ) = n · logₐb. Então log₂(4³) = 3 · log₂4 = 3 · 2 = 6, coerente com 4³ = 64 = 2⁶.</p>
      <p>Raízes são potências de expoente fracionário: logₐ√b = (1/2) · logₐb. Do mesmo modo, logₐ∛b = (1/3) · logₐb.</p>
      <p>Combinando as propriedades, é possível expandir expressões inteiras. log(2x³/y) = log 2 + 3 log x − log y, supondo x e y positivos.</p>
      <div class="lesson-note"><strong>O que não existe</strong><p>Não há propriedade para logaritmo de soma: log(a + b) não é log a + log b. Também não se “corta” logaritmo de uma soma. Erros desse tipo aparecem muito em provas.</p></div></section>
      <section id="simplificar"><h2>Simplificando expressões</h2>
      <p>As propriedades permitem condensar somas de logaritmos em um único logaritmo, o que é essencial para resolver equações. log₂x + log₂(x − 2) = log₂[x(x − 2)].</p>
      <p>Também permitem calcular valores a partir de logaritmos conhecidos. Se log 2 ≈ 0,301 e log 3 ≈ 0,477, então log 6 = log 2 + log 3 ≈ 0,778 e log 1,5 = log 3 − log 2 ≈ 0,176.</p>
      <p>Para potências: log 8 = log 2³ = 3 × 0,301 ≈ 0,903. Para raízes: log √2 = 0,5 × 0,301 ≈ 0,151.</p></section>
      <section id="aplicacao"><h2>Resolvendo com propriedades</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Sabendo que log 2 ≈ 0,301, calcule log 50 e log 0,04.</h3><ol><li>50 = 100 ÷ 2, então log 50 = log 100 − log 2 = 2 − 0,301 = 1,699.</li><li>0,04 = 4 ÷ 100 = (2²) ÷ 10².</li><li>log 0,04 = 2 log 2 − 2 = 0,602 − 2 = −1,398.</li><li>Conferência aproximada: 10^(−1,398) ≈ 0,04.</li></ol><p>Note como as propriedades permitem obter logaritmos “difíceis” a partir de um único valor conhecido. Esse é o raciocínio usado em escalas de pH, decibéis e magnitude de terremotos.</p></div>
      <p>Em equações, a condição de existência deve ser verificada no fim. Ao condensar log(x − 1) + log(x + 1) em log(x² − 1), a exigência é que x − 1 &gt; 0 e x + 1 &gt; 0, ou seja, x &gt; 1.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Produto vira soma, quociente vira subtração, potência vira multiplicação. Não existe logaritmo de soma. Sempre verifique as condições de existência dos logaritmandos.</p></section>`,
    review: `<h2>Revisão · propriedades dos logaritmos</h2><ul><li>logₐ(bc) = logₐb + logₐc.</li><li>logₐ(b/c) = logₐb − logₐc.</li><li>logₐ(bⁿ) = n · logₐb; raiz usa expoente fracionário.</li><li>log(a + b) ≠ log a + log b.</li><li>Condense ou expanda sempre respeitando as condições de existência.</li></ul><p><strong>Teste rápido:</strong> log 6 ≈ 0,301 + 0,477 = 0,778 e log 50 = 2 − 0,301 = 1,699.</p>`,
    questions: [
      {question:'Sabendo que log 2 ≈ 0,301 e log 3 ≈ 0,477, o valor de log 6 é aproximadamente:',options:['0,176','0,778','0,903','1,431','1,778'],answer:1,explanation:'log 6 = log(2 · 3) = log 2 + log 3 ≈ 0,301 + 0,477 = 0,778.'},
      {question:'O valor de log₂(32 ÷ 4) é:',options:['1','2','3','5','8'],answer:2,explanation:'log₂32 − log₂4 = 5 − 2 = 3, que confere com log₂8 = 3.'},
      {question:'O valor de log₂(4³) é:',options:['3','4','6','12','64'],answer:2,explanation:'log₂(4³) = 3 · log₂4 = 3 · 2 = 6.'},
      {question:'Qual igualdade é FALSA?',options:['log(ab) = log a + log b','log(a/b) = log a − log b','log(a + b) = log a + log b','log(aⁿ) = n log a','log √a = (1/2) log a'],answer:2,explanation:'Não existe propriedade para o logaritmo de uma soma; log(a + b) não é log a + log b.'},
      {question:'Sabendo que log 2 ≈ 0,301, o valor de log 8 é aproximadamente:',options:['0,602','0,903','1,204','2,408','3,010'],answer:1,explanation:'8 = 2³, então log 8 = 3 × 0,301 ≈ 0,903.'}
    ]
  },
  'matematica::Funções Exponencial, Logarítmica e Trigonométrica::Mudança de Base': {
    intro: 'Sua calculadora só tem log e ln, mas os problemas usam bases variadas. A mudança de base resolve isso e revela relações elegantes entre logaritmos.',
    article: `
      <section id="formula"><h2>A fórmula da mudança de base</h2>
      <p>Para converter logₐb em outra base c, usa-se logₐb = log_c b ÷ log_c a, com c &gt; 0 e c ≠ 1. É a propriedade que permite calcular qualquer logaritmo com as teclas log (base 10) ou ln (base e) da calculadora.</p>
      <p>Exemplo: log₂5 = log 5 ÷ log 2 ≈ 0,699 ÷ 0,301 ≈ 2,322. O resultado faz sentido, pois 2² = 4 &lt; 5 &lt; 8 = 2³.</p>
      <p>O mesmo valor sai com logaritmo natural: ln 5 ÷ ln 2 ≈ 1,609 ÷ 0,693 ≈ 2,322. A base escolhida para a conversão não altera o resultado — apenas muda a ferramenta de cálculo.</p>
      <figure class="visual-block"><figcaption>Mudança de base</figcaption><p>logₐ b = log_c b ÷ log_c a</p><p>log₂ 5 = log 5 ÷ log 2 ≈ 2,32</p><p>log₈ 2 = log 2 ÷ log 8 = 1/3</p><p>logₐ b · log_b a = 1</p></figure></section>
      <section id="propriedades"><h2>Consequências úteis</h2>
      <p>Duas consequências aparecem com frequência. A primeira: logₐb · log_b a = 1, ou seja, os logaritmos em bases trocadas são inversos um do outro. Assim, log₂8 = 3 e log₈2 = 1/3.</p>
      <p>A segunda: log_(aⁿ) b = (1/n) · logₐ b. Como exemplo, log₄16 = (1/2) · log₂16 = (1/2) · 4 = 2. Também vale logₐ(bⁿ) = n · logₐb, já vista nas propriedades.</p>
      <p>Essas relações permitem igualar bases em equações e simplificar expressões que misturam logaritmos de bases diferentes, situação comum em provas de concursos e vestibulares.</p>
      <div class="lesson-note"><strong>Escolha da base</strong><p>Quando o enunciado dá log 2 e log 3, converta tudo para base 10. Quando envolve crescimento exponencial e a calculadora tem ln, use base e. A escolha é operacional: o resultado é o mesmo.</p></div></section>
      <section id="calculo"><h2>Calculando com a mudança</h2>
      <p>Para log₃7, usamos log 7 ÷ log 3 ≈ 0,845 ÷ 0,477 ≈ 1,771. Conferindo: 3¹ = 3 &lt; 7 &lt; 9 = 3², então o valor está entre 1 e 2.</p>
      <p>Para log₅0,2, notamos que 0,2 = 1/5, então o valor é −1. A mudança de base também funciona: log 0,2 ÷ log 5 = (−0,699) ÷ 0,699 = −1.</p>
      <p>Em problemas de juros, a fórmula aparece na forma n = log(M ÷ C) ÷ log(1 + i), que nada mais é do que a mudança de base aplicada a log_(1+i)(M ÷ C).</p></section>
      <section id="aplicacao"><h2>Resolvendo com bases diferentes</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Calcule log₄8 e resolva a equação log₂x + log₄x = 3.</h3><ol><li>log₄8 = log 8 ÷ log 4 = 0,903 ÷ 0,602 = 1,5, coerente com 8 = 4^(3/2).</li><li>Convertendo log₄x para base 2: log₄x = (1/2) log₂x.</li><li>A equação vira log₂x + 0,5 log₂x = 1,5 log₂x = 3.</li><li>log₂x = 2, então x = 4. Conferindo: log₂4 + log₄4 = 2 + 1 = 3.</li></ol><p>A mudança de base foi o que permitiu somar logaritmos de bases diferentes. Sem ela, a equação não poderia ser condensada.</p></div>
      <p>Outro uso típico: comparar ordens de grandeza. log₂10 ≈ 3,32 indica que 10 é pouco mais que 2³; log₁₀2 ≈ 0,301 indica que 2 é cerca de 10^0,3.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>logₐb = log_c b / log_c a permite calcular qualquer logaritmo com log ou ln. logₐb · log_b a = 1 e log_(aⁿ)b = (1/n)logₐb. Converta para a base dos dados disponíveis.</p></section>`,
    review: `<h2>Revisão · mudança de base</h2><ul><li>logₐb = log_c b ÷ log_c a.</li><li>log₂5 = log 5 ÷ log 2 ≈ 2,32.</li><li>logₐb · log_b a = 1.</li><li>log_(aⁿ)b = (1/n) logₐb.</li><li>A base de conversão não altera o resultado.</li></ul><p><strong>Teste rápido:</strong> log₄8 = 1,5 e log₂x + log₄x = 3 leva a x = 4.</p>`,
    questions: [
      {question:'Sabendo que log 5 ≈ 0,699 e log 2 ≈ 0,301, log₂5 vale aproximadamente:',options:['1,32','2,32','3,32','0,43','1,70'],answer:1,explanation:'log₂5 = log 5 ÷ log 2 ≈ 0,699 ÷ 0,301 ≈ 2,32.'},
      {question:'O valor de log₄8 é:',options:['0,5','1,5','2','2,5','3'],answer:1,explanation:'8 = 4^(3/2), pois 4^(3/2) = (√4)³ = 2³ = 8. Logo log₄8 = 1,5.'},
      {question:'Se logₐb = 4, então log_b a é:',options:['−4','1/4','4','16','0'],answer:1,explanation:'logₐb · log_b a = 1, então log_b a = 1/4.'},
      {question:'A expressão log_(a²)b é equivalente a:',options:['2 logₐb','(1/2) logₐb','−2 logₐb','logₐ(b/2)','(logₐb)²'],answer:1,explanation:'log_(aⁿ)b = (1/n) logₐb; com n = 2, o resultado é (1/2) logₐb.'},
      {question:'Resolvendo log₂x + log₄x = 3, obtemos:',options:['x = 2','x = 4','x = 8','x = 16','x = 1'],answer:1,explanation:'Como log₄x = 0,5 log₂x, a soma é 1,5 log₂x = 3, então log₂x = 2 e x = 4.'}
    ]
  },
  'matematica::Funções Exponencial, Logarítmica e Trigonométrica::Equações e Inequações Logarítmicas': {
    intro: 'Resolver equações logarítmicas exige condensar, igualar e conferir as condições de existência. Nas inequações, o valor da base decide o sentido.',
    article: `
      <section id="condicoes"><h2>Primeiro, as condições de existência</h2>
      <p>Antes de manipular qualquer equação com logaritmos, estabeleça que todos os logaritmandos sejam positivos e que as bases sejam positivas e diferentes de 1. Essas condições definem o domínio e filtram as soluções no final.</p>
      <p>Em log₂(x − 1) = 3, a condição é x − 1 &gt; 0, ou seja, x &gt; 1. Em log(x − 3) + log(x + 3), as condições são x &gt; 3 e x &gt; −3, o que se resume a x &gt; 3.</p>
      <p>Ignorar as condições é a principal causa de respostas erradas: uma equação pode gerar duas soluções algébricas, e apenas uma pertencer ao domínio.</p>
      <figure class="visual-block"><figcaption>Roteiro de resolução</figcaption><p>1. Condições de existência</p><p>2. Condensar usando propriedades</p><p>3. Igualar logaritmandos ou voltar à forma exponencial</p><p>4. Conferir as soluções nas condições</p></figure></section>
      <section id="equacoes"><h2>Equações e suas formas</h2>
      <p>Na forma logₐb = x, basta voltar à exponencial: log₂(x − 1) = 3 dá x − 1 = 2³ = 8 e x = 9, que satisfaz x &gt; 1.</p>
      <p>Quando há soma de logaritmos de mesma base, condensamos: log x + log(x − 3) = 1 vira log[x(x − 3)] = 1, então x(x − 3) = 10, ou x² − 3x − 10 = 0. As raízes são 5 e −2; como x &gt; 3, a solução é x = 5.</p>
      <p>Se aparecem bases diferentes, use mudança de base para uniformizar. E se a incógnita está na base, volte à forma exponencial e resolva a equação resultante.</p></section>
      <section id="inequacoes"><h2>Inequações e o sentido</h2>
      <p>Em uma inequação logarítmica, a base maior que 1 mantém o sentido da desigualdade; a base entre 0 e 1 inverte. É a mesma regra das inequações exponenciais, porque as funções são inversas.</p>
      <p>Em log₂x &gt; 3, temos x &gt; 2³ = 8, e a condição x &gt; 0 já está incluída. Em log_(1/2)x &gt; 1, a base é menor que 1: x &lt; (1/2)¹ = 1/2, mantendo x &gt; 0. A solução é 0 &lt; x &lt; 1/2.</p>
      <div class="lesson-note"><strong>Confira com um valor</strong><p>Em log_(1/2)x &gt; 1, testar x = 1/4 dá log_(1/2)(1/4) = 2, e 2 &gt; 1 é verdadeiro. Testar x = 1 dá 0 &gt; 1, falso. A conferência numérica confirma o sentido escolhido.</p></div></section>
      <section id="aplicacao"><h2>Resolvendo passo a passo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Resolva log₃(2x − 1) = 2 e log₅(x + 1) ≤ 1.</h3><ol><li>Condição: 2x − 1 &gt; 0, então x &gt; 0,5.</li><li>Da definição: 2x − 1 = 3² = 9, logo 2x = 10 e x = 5, que satisfaz a condição.</li><li>Na inequação: x + 1 &gt; 0 e x + 1 ≤ 5¹, pois a base 5 é maior que 1.</li><li>Assim, −1 &lt; x ≤ 4.</li></ol><p>A equação tem solução x = 5; a inequação tem solução no intervalo (−1, 4]. Perceba que a condição de existência define o limite inferior do intervalo.</p></div>
      <p>Se a base fosse 1/5, a inequação log_(1/5)(x + 1) ≤ 1 inverteria o sentido: x + 1 ≥ 1/5, com x &gt; −1, resultando em x ≥ −0,8. A mudança de base é sempre o ponto de atenção.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Imponha as condições, condense os logaritmos e resolva. Base maior que 1 mantém o sentido da desigualdade; entre 0 e 1, inverte. Descarte soluções fora do domínio.</p></section>`,
    review: `<h2>Revisão · equações e inequações logarítmicas</h2><ul><li>Logaritmando &gt; 0 e base &gt; 0, ≠ 1.</li><li>logₐb = x leva a b = aˣ.</li><li>Soma de logs vira log do produto.</li><li>Base &gt; 1 mantém a desigualdade; base entre 0 e 1 inverte.</li><li>Sempre confira as soluções no domínio.</li></ul><p><strong>Teste rápido:</strong> log₂(x − 1) = 3 → x = 9; log₂x &gt; 3 → x &gt; 8.</p>`,
    questions: [
      {question:'A solução de log₂(x − 1) = 3 é:',options:['x = 7','x = 8','x = 9','x = 10','x = 4'],answer:2,explanation:'x − 1 = 2³ = 8, logo x = 9, que satisfaz a condição x > 1.'},
      {question:'A solução de log x + log(x − 3) = 1 é:',options:['x = 5','x = −2','x = 5 ou x = −2','x = 3','x = 10'],answer:0,explanation:'x(x − 3) = 10 dá x² − 3x − 10 = 0, com raízes 5 e −2. Como x > 3, vale apenas x = 5.'},
      {question:'A solução de log₂x > 3 é:',options:['x > 3','x > 6','x > 8','x < 8','0 < x < 8'],answer:2,explanation:'Como a base 2 é maior que 1, o sentido se mantém: x > 2³ = 8.'},
      {question:'A solução de log_(1/2)x > 1 é:',options:['x > 1/2','x > 2','0 < x < 1/2','x < 2','x > 0'],answer:2,explanation:'Base menor que 1 inverte a desigualdade: x < 1/2, respeitando x > 0. Logo 0 < x < 1/2.'},
      {question:'Em log₃(2x − 1) = 2, a condição de existência exige:',options:['x > 0,5','x > 1','x > 2','x > 5','nenhuma condição'],answer:0,explanation:'O logaritmando precisa ser positivo: 2x − 1 > 0, ou seja, x > 0,5.'}
    ]
  },
  'matematica::Funções Exponencial, Logarítmica e Trigonométrica::Função Logarítmica': {
    intro: 'A função logarítmica é a inversa da exponencial. Domínio positivo, crescimento lento e muitas aplicações em escalas: pH, decibéis e magnitudes.',
    article: `
      <section id="definicao"><h2>Definição e gráfico</h2>
      <p>A função logarítmica é f(x) = logₐx, com a &gt; 0 e a ≠ 1. Seu domínio é x &gt; 0, pois só existe logaritmo de número positivo, e sua imagem é o conjunto dos reais.</p>
      <p>O gráfico passa por (1, 0), porque logₐ1 = 0, e por (a, 1), porque logₐa = 1. Para a &gt; 1, a função é crescente, mas cresce cada vez mais devagar; para 0 &lt; a &lt; 1, é decrescente.</p>
      <p>O eixo vertical é uma assíntota: quando x se aproxima de zero pela direita, o logaritmo tende a −∞ (se a &gt; 1). Não há ponto em que x = 0 ou x &lt; 0.</p>
      <figure class="visual-block"><figcaption>Função logarítmica</figcaption><p>f(x) = logₐ x, domínio (0, +∞), imagem ℝ</p><p>Passa por (1, 0) e (a, 1)</p><p>Crescente se a &gt; 1; decrescente se 0 &lt; a &lt; 1</p><p>Assíntota vertical em x = 0</p></figure></section>
      <section id="inversa"><h2>Inversa da exponencial</h2>
      <p>f(x) = aˣ e g(x) = logₐx são funções inversas: uma desfaz o que a outra faz. Se 2³ = 8, então log₂8 = 3; se log₂8 = 3, então 2³ = 8.</p>
      <p>Por serem inversas, seus gráficos são simétricos em relação à reta y = x. O ponto (3, 8) da exponencial 2ˣ corresponde ao ponto (8, 3) do logaritmo.</p>
      <p>Essa relação é a base das resoluções de equações exponenciais que não podem ser reduzidas à mesma base: 2ˣ = 3 tem solução x = log₂3 ≈ 1,585.</p></section>
      <section id="crescimento"><h2>Crescimento lento e comparações</h2>
      <p>O logaritmo cresce devagar: log₂ de 1 024 é 10, e para chegar a 20 é preciso ir até 1 048 576. Essa lentidão é o motivo do uso de escalas logarítmicas para comprimir intervalos enormes.</p>
      <p>Em cálculos aplicados, é comum comparar ordens de grandeza: um aumento de 10 vezes no valor corresponde a somar 1 unidade na escala decimal.</p>
      <p>Quando a base é maior que 1, x₁ &lt; x₂ implica logₐx₁ &lt; logₐx₂ — a função preserva a ordem. Com base entre 0 e 1, a ordem se inverte.</p>
      <div class="lesson-note"><strong>Domínio antes de tudo</strong><p>Ao estudar f(x) = logₐ(x − 2), o domínio é x &gt; 2, e não x &gt; 0. O argumento inteiro precisa ser positivo; por isso, deslocamentos horizontais mudam o domínio.</p></div></section>
      <section id="aplicacao"><h2>Aplicações em escalas</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>O pH de uma solução é pH = −log[H⁺]. Qual é o pH de uma solução com [H⁺] = 10⁻⁵ mol/L? E de outra com [H⁺] = 10⁻³?</h3><ol><li>pH = −log 10⁻⁵ = −(−5) = 5.</li><li>Para a segunda: pH = −log 10⁻³ = 3.</li><li>Comparação: a segunda solução é 100 vezes mais ácida, mas o pH variou apenas 2 unidades.</li></ol><p>O pH usa logaritmo justamente para transformar uma escala de concentrações muito ampla em uma escala de 0 a 14, mais fácil de comparar. A mesma lógica aparece nos decibéis e na escala Richter.</p></div>
      <p>Em decibéis, um som 10 vezes mais intenso corresponde a +10 dB; em magnitude de terremotos, cada unidade representa cerca de 10 vezes mais amplitude. Em todos os casos, somas na escala correspondem a multiplicações no valor real.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>f(x) = logₐx tem domínio (0, +∞), imagem ℝ e passa por (1, 0). É a inversa de aˣ, com gráficos simétricos em y = x. Cresce devagar, o que explica escalas como pH e decibéis.</p></section>`,
    review: `<h2>Revisão · função logarítmica</h2><ul><li>f(x) = logₐx: domínio (0, +∞), imagem ℝ.</li><li>Passa por (1, 0) e (a, 1); assíntota em x = 0.</li><li>Crescente para a &gt; 1, decrescente para 0 &lt; a &lt; 1.</li><li>Inversa da exponencial; gráficos simétricos em y = x.</li><li>pH = −log[H⁺]; decibéis e Richter usam escalas logarítmicas.</li></ul><p><strong>Teste rápido:</strong> log₂1 024 = 10 e pH de [H⁺] = 10⁻⁵ é 5.</p>`,
    questions: [
      {question:'O domínio da função f(x) = log₂ x é:',options:['ℝ','[0, +∞)','(0, +∞)','(1, +∞)','ℝ − {0}'],answer:2,explanation:'Só existe logaritmo de número positivo, então o domínio é x > 0.'},
      {question:'O gráfico de f(x) = logₐx sempre passa por:',options:['(0, 0)','(1, 0)','(0, 1)','(1, 1)','(a, 0)'],answer:1,explanation:'logₐ1 = 0 para qualquer base válida, então o ponto (1, 0) pertence ao gráfico.'},
      {question:'A função f(x) = log_(1/3)x é:',options:['crescente','decrescente','constante','definida para x < 0','igual a 3ˣ'],answer:1,explanation:'A base está entre 0 e 1, então a função logarítmica é decrescente.'},
      {question:'Uma solução tem [H⁺] = 10⁻⁵ mol/L. Seu pH é:',options:['3','5','−5','10','0,5'],answer:1,explanation:'pH = −log 10⁻⁵ = −(−5) = 5.'},
      {question:'A função f(x) = log₃(x − 2) tem domínio:',options:['x > 0','x > 2','x ≥ 2','x > 3','todos os reais'],answer:1,explanation:'O logaritmando precisa ser positivo: x − 2 > 0, logo x > 2.'}
    ]
  }
};
