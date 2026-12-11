// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaAlgebra = {
  'matematica::Fundamentos da Álgebra e Equações::Expressões Algébricas': {
    intro: 'Expressões algébricas usam letras para representar números desconhecidos ou variáveis. Traduzir situações em linguagem algébrica é a primeira habilidade de toda a álgebra.',
    article: `
      <section id="linguagem"><h2>Da frase à expressão</h2>
      <p>Uma letra em álgebra representa um número que pode variar ou que ainda não conhecemos. “O dobro de um número” vira 2x; “cinco unidades a mais que o triplo” vira 3x + 5; “a metade de um número menos quatro” vira x/2 − 4.</p>
      <p>É importante distinguir coeficiente e expoente: em 5x³, o coeficiente é 5 e o expoente é 3. Já em 5 + x³, o 5 é uma constante somada ao termo.</p>
      <figure class="visual-block"><figcaption>Traduções frequentes</figcaption><p>“a soma de um número com 7” → x + 7</p><p>“o triplo do número” → 3x</p><p>“o quadrado do número” → x²</p><p>“a terça parte” → x/3</p><p>“o sucessor” → x + 1; “o antecessor” → x − 1</p></figure></section>
      <section id="valor"><h2>Valor numérico</h2>
      <p>Calcular o valor numérico significa substituir a variável por um número e efetuar as operações. Em 3x² − 2x + 1, com x = 2, temos 3 · 4 − 4 + 1 = 9.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um estacionamento cobra 5 reais pela primeira hora e 3 reais por hora adicional. Escreva o custo após h horas.</h3>
      <p>O custo é C(h) = 5 + 3(h − 1) para h ≥ 1. Para 4 horas, C(4) = 5 + 9 = 14 reais. A expressão pode ser simplificada: 3h + 2.</p>
      <p>Note que a expressão só faz sentido para h ≥ 1. Reconhecer o domínio válido é parte de interpretar o problema.</p></div></section>
      <section id="termos"><h2>Termos semelhantes</h2>
      <p>Termos semelhantes têm a mesma parte literal. Em 4x + 7y − 2x + 3y, somamos 4x − 2x = 2x e 7y + 3y = 10y, obtendo 2x + 10y.</p>
      <p>Não se somam termos de partes literais diferentes: 2x + 10y não é 12xy. Esse é um dos erros mais frequentes em provas.</p>
      <div class="lesson-note"><strong>Multiplicação é outra história</strong><p>Na soma, só agrupamos termos semelhantes; na multiplicação, coeficientes e expoentes se combinam: 2x · 3x = 6x².</p></div></section>
      <section id="aplicacao"><h2>Modelar situações</h2>
      <p>Expressões algébricas descrevem custos, áreas, lucros e populações. Modelar corretamente é o passo que antecede resolver equações e funções.</p>      <section id="formulas"><h2>Fórmulas prontas e substituição</h2>
      <p>Muitas fórmulas da matemática e das ciências são expressões algébricas. A conversão de temperatura é C = (F − 32)/1,8; a área do círculo é A = πr²; o índice de massa corporal é IMC = m/h².</p>
      <p>Ao substituir valores, mantenha as unidades coerentes. Em IMC com massa em quilogramas e altura em metros, não faz sentido usar a altura em centímetros sem converter.</p>
      <p>Expressões também permitem generalizar: se cada caixa leva 12 parafusos e há c caixas e p parafusos soltos, o total é 12c + p. Com c = 15 e p = 7, são 187 parafusos.</p></section>
</section>
    `,
    review: `<h2>Revisão · expressões algébricas</h2><ul><li>Letras representam números variáveis ou desconhecidos.</li><li>Coeficiente multiplica; expoente indica potência.</li><li>Termos semelhantes têm a mesma parte literal.</li><li>Valor numérico: substituir a variável e calcular.</li><li>2x + 3y não se simplifica.</li></ul><p><strong>Teste rápido:</strong> em 3x² − 2x + 1, com x = 2, o valor é 9.</p>`,
    questions: [
      {question:'A expressão que representa “o triplo de um número mais cinco” é:',options:['3 + x + 5','3x + 5','3(x + 5)','x³ + 5','5x + 3'],answer:1,explanation:'O triplo do número é 3x. Somando cinco, obtemos 3x + 5.'},
      {question:'O valor numérico de 3x² − 2x + 1 para x = 2 é:',options:['7','8','9','11','13'],answer:2,explanation:'3 · 4 − 2 · 2 + 1 = 12 − 4 + 1 = 9.'},
      {question:'Simplificando 4x + 7y − 2x + 3y, obtemos:',options:['12xy','2x + 10y','10x + 2y','2x + 4y','12x + y'],answer:1,explanation:'Agrupando termos semelhantes: (4x − 2x) + (7y + 3y) = 2x + 10y.'},
      {question:'Em 5x³, o coeficiente e o expoente são, respectivamente:',options:['3 e 5','x e 3','5 e 3','5 e x','3 e x'],answer:2,explanation:'O coeficiente é o fator numérico (5) e o expoente é o grau da potência de x (3).'},
      {question:'Um serviço cobra 5 reais pela primeira hora e 3 por hora adicional. Após 4 horas, o custo é:',options:['R$ 12,00','R$ 14,00','R$ 15,00','R$ 17,00','R$ 20,00'],answer:1,explanation:'C(4) = 5 + 3 · 3 = 14 reais.'}
    ]
  },
  'matematica::Fundamentos da Álgebra e Equações::Operações com Monômios e Polinômios': {
    intro: 'Monômios são termos algébricos simples; polinômios são somas de monômios. Somar, subtrair e multiplicar exige respeitar coeficientes, expoentes e sinais.',
    article: `
      <section id="monomios"><h2>Monômios e grau</h2>
      <p>Um monômio é o produto de um número por potências de variáveis: 4x², −7xy, 3. O coeficiente é o fator numérico; a parte literal reúne as variáveis; o grau é a soma dos expoentes.</p>
      <p>Assim, 4x² tem grau 2; −7xy tem grau 2 (1 + 1); 3 tem grau 0. Dois monômios são semelhantes quando têm a mesma parte literal.</p>
      <figure class="visual-block"><figcaption>Exemplos</figcaption><p>4x²: coeficiente 4, grau 2</p><p>−7xy: coeficiente −7, grau 2</p><p>3: coeficiente 3, grau 0</p><p>x/2 = 0,5x: coeficiente 0,5, grau 1</p></figure></section>
      <section id="soma"><h2>Soma e subtração</h2>
      <p>Somamos apenas monômios semelhantes, operando os coeficientes: 5x² + 3x² = 8x². Já 5x² + 3x não pode ser simplificado.</p>
      <p>Na subtração, atenção ao sinal: (6x² − 4x) − (2x² + x) = 6x² − 4x − 2x² − x = 4x² − 5x. O sinal negativo inverte todos os termos do segundo parêntese.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Simplifique 3(2x − 5) − 2(x − 4).</h3>
      <p>Distribuindo: 6x − 15 − 2x + 8. Agrupando: 4x − 7. A distribuição do sinal negativo é a etapa em que mais se erra.</p></div></section>
      <section id="produto"><h2>Multiplicação e divisão</h2>
      <p>Na multiplicação, multiplicamos coeficientes e somamos expoentes: 3x² · 2x³ = 6x⁵. Na divisão, dividimos coeficientes e subtraímos expoentes: 12x⁵ ÷ 4x² = 3x³.</p>
      <p>Para multiplicar polinômios, aplicamos a distributiva termo a termo: (x + 2)(x − 3) = x² − 3x + 2x − 6 = x² − x − 6.</p></section>
      <section id="grau"><h2>Grau de polinômios</h2>
      <p>O grau de um polinômio é o maior expoente da variável com coeficiente não nulo. Em 5x⁴ − 2x² + 7, o grau é 4; o termo independente é 7.</p>
      <div class="lesson-note"><strong>Sinais e expoentes</strong><p>Ao multiplicar potências de mesma base, some os expoentes. Ao somar monômios, não some expoentes — apenas coeficientes de termos semelhantes.</p></div>      <section id="grau-produto"><h2>Grau em produtos e quocientes</h2>
      <p>No produto de polinômios, o grau do resultado é a soma dos graus dos fatores. Assim, (x² + 1)(x³ − 2) tem grau 5, o que permite prever a forma antes de desenvolver.</p>
      <p>No quociente, o grau é a diferença — desde que a divisão seja exata. Em (x³ − 8)/(x − 2), o grau do quociente é 2, e de fato x² + 2x + 4.</p>
      <p>Essa previsão evita desenvolvimentos desnecessários em questões que pedem apenas o grau ou o coeficiente de um termo específico do resultado.</p></section>
<p>Em simplificações com parênteses aninhados, resolva de dentro para fora e distribua os sinais com atenção: 2x(3x − 1) − x(4x − 5) = 6x² − 2x − 4x² + 5x = 2x² + 3x. Conferir substituindo x = 1 nos dois formatos é uma checagem rápida: 2 · 2 − 1 · (−1) = 5 e 2 + 3 = 5.</p>
</section>
    `,
    review: `<h2>Revisão · monômios e polinômios</h2><ul><li>Monômio: coeficiente × potências de variáveis.</li><li>Grau: soma dos expoentes.</li><li>Soma: apenas termos semelhantes.</li><li>Produto: multiplica coeficientes e soma expoentes.</li><li>Divisão: divide coeficientes e subtrai expoentes.</li></ul><p><strong>Teste rápido:</strong> 3(2x − 5) − 2(x − 4) = 4x − 7.</p>`,
    questions: [
      {question:'O grau do monômio −7xy é:',options:['0','1','2','7','−7'],answer:2,explanation:'O grau é a soma dos expoentes das variáveis: 1 + 1 = 2.'},
      {question:'Simplificando 5x² + 3x² − 2x, obtemos:',options:['6x⁴','8x² − 2x','6x²','8x⁴','10x²'],answer:1,explanation:'Os termos 5x² e 3x² são semelhantes e somam 8x². O termo −2x fica separado.'},
      {question:'O resultado de 3x² · 2x³ é:',options:['5x⁵','6x⁵','6x⁶','5x⁶','6x'],answer:1,explanation:'Multiplicam-se os coeficientes (3 · 2 = 6) e somam-se os expoentes (2 + 3 = 5): 6x⁵.'},
      {question:'(x + 2)(x − 3) é igual a:',options:['x² − 6','x² − x − 6','x² + x − 6','x² − 5x − 6','x² + 6'],answer:1,explanation:'Distribuindo: x² − 3x + 2x − 6 = x² − x − 6.'},
      {question:'O resultado de 12x⁵ ÷ 4x² é:',options:['3x³','3x⁷','8x³','3x²','48x³'],answer:0,explanation:'Dividem-se os coeficientes (12/4 = 3) e subtraem-se os expoentes (5 − 2 = 3): 3x³.'}
    ]
  },
  'matematica::Fundamentos da Álgebra e Equações::Produtos Notáveis': {
    intro: 'Produtos notáveis são multiplicações que aparecem com tanta frequência que valem uma fórmula. Reconhecê-los economiza contas e evita erros de distribuição.',
    article: `
      <section id="quadrado-soma"><h2>Quadrado da soma e da diferença</h2>
      <p>(a + b)² = a² + 2ab + b² e (a − b)² = a² − 2ab + b². O termo do meio é sempre o dobro do produto, com o sinal correspondente.</p>
      <p>Assim, (x + 5)² = x² + 10x + 25 e (x − 5)² = x² − 10x + 25. Um erro clássico é escrever (x + 5)² = x² + 25, esquecendo o termo 10x.</p>
      <figure class="visual-block"><figcaption>Fórmulas essenciais</figcaption><p>(a + b)² = a² + 2ab + b²</p><p>(a − b)² = a² − 2ab + b²</p><p>(a + b)(a − b) = a² − b²</p><p>(a + b)³ = a³ + 3a²b + 3ab² + b³</p></figure></section>
      <section id="diferenca"><h2>Produto da soma pela diferença</h2>
      <p>(a + b)(a − b) = a² − b². É o produto notável mais usado em simplificações e racionalizações. Por exemplo, (x + 7)(x − 7) = x² − 49.</p>
      <p>Esse resultado permite calcular produtos grandes mentalmente: 51 · 49 = (50 + 1)(50 − 1) = 2 500 − 1 = 2 499.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Calcule (3x − 2)².</h3>
      <p>Aplicando a fórmula: (3x)² − 2 · 3x · 2 + 2² = 9x² − 12x + 4. Conferindo pela distributiva, chega-se ao mesmo resultado.</p></div></section>
      <section id="aplicacao"><h2>Aplicações em cálculo mental e fatoração</h2>
      <p>Produtos notáveis aparecem na fatoração de polinômios, na resolução de equações, no cálculo de áreas e em atalhos aritméticos.</p>
      <p>Reconhecer x² + 6x + 9 como (x + 3)² permite resolver equações rapidamente: x² + 6x + 9 = 0 equivale a (x + 3)² = 0, com raiz dupla −3.</p>
      <div class="lesson-note"><strong>O quadrado não distribui</strong><p>(a + b)² ≠ a² + b². Do mesmo modo, √(a² + b²) ≠ a + b. Testar com números pequenos revela o erro na hora.</p></div></section>
      <section id="cubo"><h2>Cubo da soma</h2>
      <p>(a + b)³ = a³ + 3a²b + 3ab² + b³. Com a = x e b = 2: x³ + 6x² + 12x + 8. A fórmula do cubo aparece menos em provas, mas segue o mesmo padrão de coeficientes binomiais.</p>      <section id="geometrico"><h2>Interpretação geométrica</h2>
      <p>O quadrado de lado (a + b) pode ser dividido em um quadrado de área a², outro de área b² e dois retângulos de área ab. A soma a² + 2ab + b² é exatamente a área total.</p>
      <p>Essa leitura visual explica por que o termo do meio aparece duas vezes. Também mostra por que (a + b)² não é a² + b²: faltariam os dois retângulos.</p>
      <p>Já a diferença de quadrados pode ser vista como o quadrado maior menos um quadrado menor, rearranjado em um retângulo de lados (a + b) e (a − b).</p></section>
<p>Em (2x − 5)², o desenvolvimento é 4x² − 20x + 25, com o termo do meio negativo. Já em (x + 3)(x − 3) não há termo do meio: o resultado é x² − 9. Antes de aplicar a fórmula, verifique se a expressão é soma ao quadrado, diferença ao quadrado ou produto da soma pela diferença — cada caso tem um padrão próprio.</p>
</section>
    `,
    review: `<h2>Revisão · produtos notáveis</h2><ul><li>(a + b)² = a² + 2ab + b².</li><li>(a − b)² = a² − 2ab + b².</li><li>(a + b)(a − b) = a² − b².</li><li>(a + b)³ = a³ + 3a²b + 3ab² + b³.</li><li>(a + b)² ≠ a² + b².</li></ul><p><strong>Teste rápido:</strong> (3x − 2)² = 9x² − 12x + 4.</p>`,
    questions: [
      {question:'O desenvolvimento de (x + 5)² é:',options:['x² + 25','x² + 5x + 25','x² + 10x + 25','x² − 10x + 25','x² + 10x + 5'],answer:2,explanation:'(x + 5)² = x² + 2 · x · 5 + 5² = x² + 10x + 25.'},
      {question:'O desenvolvimento de (3x − 2)² é:',options:['9x² − 4','9x² − 12x + 4','9x² + 12x + 4','9x² − 6x + 4','3x² − 12x + 4'],answer:1,explanation:'(3x)² − 2 · 3x · 2 + 2² = 9x² − 12x + 4.'},
      {question:'O produto (x + 7)(x − 7) é igual a:',options:['x² − 14x + 49','x² + 49','x² − 49','x² − 7','x² + 14x − 49'],answer:2,explanation:'Produto da soma pela diferença: x² − 7² = x² − 49.'},
      {question:'O valor de 51 · 49 usando produtos notáveis é:',options:['2 499','2 500','2 501','2 549','2 599'],answer:0,explanation:'(50 + 1)(50 − 1) = 2 500 − 1 = 2 499.'},
      {question:'A expressão x² + 6x + 9 é equivalente a:',options:['(x + 3)²','(x + 9)²','(x + 3)(x − 3)','(x + 6)²','x(x + 6) + 9'],answer:0,explanation:'x² + 2 · x · 3 + 3² = (x + 3)².'}
    ]
  },
  'matematica::Fundamentos da Álgebra e Equações::Fatoração': {
    intro: 'Fatorar é escrever uma expressão como produto. É o caminho mais rápido para simplificar frações algébricas e resolver equações sem fórmula.',
    article: `
      <section id="evidencia"><h2>Fator comum em evidência</h2>
      <p>Quando todos os termos têm um fator comum, colocamos esse fator em evidência: 6x³ + 9x² = 3x²(2x + 3). O fator deve conter o máximo divisor dos coeficientes e a menor potência comum das variáveis.</p>
      <p>Em 10a²b − 15ab², o fator comum é 5ab, resultando 5ab(2a − 3b). Conferir distribuindo é sempre uma boa prática.</p>
      <figure class="visual-block"><figcaption>Casos de fatoração</figcaption><p>Fator comum: 6x³ + 9x² = 3x²(2x + 3)</p><p>Diferença de quadrados: a² − b² = (a + b)(a − b)</p><p>Trinômio quadrado perfeito: a² ± 2ab + b² = (a ± b)²</p><p>Agrupamento: ax + ay + bx + by = (a + b)(x + y)</p></figure></section>
      <section id="casos"><h2>Diferença de quadrados e trinômios</h2>
      <p>x² − 25 = (x + 5)(x − 5) e 4x² − 9 = (2x + 3)(2x − 3). Para reconhecer, verifique se os dois termos são quadrados e estão subtraídos.</p>
      <p>Um trinômio é quadrado perfeito quando dois termos são quadrados e o do meio é o dobro do produto das raízes: x² + 8x + 16 = (x + 4)², pois 2 · x · 4 = 8x.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Fatore x² − 7x + 12.</h3>
      <p>Procuramos dois números que somam 7 e multiplicam 12: 3 e 4. A forma fatorada é (x − 3)(x − 4).</p>
      <p>Essa fatoração resolve a equação x² − 7x + 12 = 0 diretamente: as raízes são 3 e 4.</p></div></section>
      <section id="agrupamento"><h2>Agrupamento</h2>
      <p>Em ax + ay + bx + by, agrupamos (ax + ay) + (bx + by) = a(x + y) + b(x + y) = (a + b)(x + y). Funciona quando, após o primeiro agrupamento, surge um fator comum.</p>
      <p>Em x³ + x² + x + 1, agrupando: x²(x + 1) + 1(x + 1) = (x² + 1)(x + 1).</p></section>
      <section id="aplicacao"><h2>Simplificar frações algébricas</h2>
      <p>Ao fatorar numerador e denominador, é possível cancelar fatores. (x² − 9)/(x − 3) = (x + 3)(x − 3)/(x − 3) = x + 3, para x ≠ 3.</p>
      <div class="lesson-note"><strong>Não cancele termos soltos</strong><p>Só se cancela fator que multiplica todo o numerador e todo o denominador. Em (x + 3)/x, o x não pode ser cancelado com o 3.</p></div>      <section id="equacoes"><h2>Fatorar para resolver equações</h2>
      <p>Uma equação com produto igual a zero tem solução imediata: se A · B = 0, então A = 0 ou B = 0. Por isso a fatoração é tão útil.</p>
      <p>Em x² − x − 6 = 0, fatoramos como (x − 3)(x + 2) = 0 e obtemos x = 3 ou x = −2, sem recorrer a Bhaskara.</p>
      <p>Em equações incompletas, o método também é rápido: x³ − 4x = 0 vira x(x² − 4) = 0, com soluções 0, 2 e −2.</p></section>
<p>A fatoração também vale para números: decompor em primos ajuda a calcular MMC e MDC e a simplificar frações. Fatorar 84 como 2² · 3 · 7 e 60 como 2² · 3 · 5 permite obter MDC = 2² · 3 = 12 e MMC = 2² · 3 · 5 · 7 = 420. O raciocínio é o mesmo dos polinômios: decompor para encontrar fatores comuns.</p>
</section>
    `,
    review: `<h2>Revisão · fatoração</h2><ul><li>Fator comum: coloque o MDC e a menor potência em evidência.</li><li>a² − b² = (a + b)(a − b).</li><li>Trinômio quadrado perfeito: a² ± 2ab + b² = (a ± b)².</li><li>Agrupamento cria um fator comum entre os grupos.</li><li>Só cancele fatores, nunca parcelas.</li></ul><p><strong>Teste rápido:</strong> x² − 7x + 12 = (x − 3)(x − 4).</p>`,
    questions: [
      {question:'Fatorando 6x³ + 9x², obtemos:',options:['3x(2x² + 3x)','3x²(2x + 3)','3x²(2x² + 3)','6x²(x + 3)','9x²(2x + 1)'],answer:1,explanation:'O fator comum é 3x². Dividindo cada termo: 6x³/3x² = 2x e 9x²/3x² = 3, resultando 3x²(2x + 3).'},
      {question:'A forma fatorada de x² − 25 é:',options:['(x − 5)²','(x + 5)²','(x + 5)(x − 5)','x(x − 25)','(x − 25)(x + 1)'],answer:2,explanation:'Diferença de quadrados: x² − 5² = (x + 5)(x − 5).'},
      {question:'A forma fatorada de x² − 7x + 12 é:',options:['(x + 3)(x + 4)','(x − 3)(x − 4)','(x − 3)(x + 4)','(x + 3)(x − 4)','(x − 12)(x − 1)'],answer:1,explanation:'Dois números com soma 7 e produto 12: 3 e 4. Com sinais negativos, (x − 3)(x − 4).'},
      {question:'O trinômio x² + 8x + 16 é igual a:',options:['(x + 4)²','(x + 8)²','(x + 4)(x − 4)','(x + 2)²','x(x + 8) + 16'],answer:0,explanation:'x² + 2 · x · 4 + 4² = (x + 4)², trinômio quadrado perfeito.'},
      {question:'Simplificando (x² − 9)/(x − 3), para x ≠ 3, obtemos:',options:['x − 3','x + 3','x² + 3','3','x'],answer:1,explanation:'x² − 9 = (x + 3)(x − 3). Cancelando (x − 3), resta x + 3.'}
    ]
  },
  'matematica::Fundamentos da Álgebra e Equações::Equação do Primeiro Grau': {
    intro: 'Resolver uma equação do primeiro grau é isolar a incógnita usando operações inversas. Com o mesmo método, resolvem-se problemas de idade, repartição e porcentagem.',
    article: `
      <section id="principio"><h2>Princípio da balança</h2>
      <p>Uma equação é uma igualdade com incógnita. Podemos somar, subtrair, multiplicar ou dividir os dois membros pelo mesmo número (não nulo) sem alterar a solução — como uma balança em equilíbrio.</p>
      <p>Em 3x + 5 = 20, subtraímos 5 dos dois lados: 3x = 15. Depois dividimos por 3: x = 5. A verificação é simples: 3 · 5 + 5 = 20.</p>
      <figure class="visual-block"><figcaption>Passos de resolução</figcaption><p>1. Elimine parênteses e frações</p><p>2. Isole os termos com incógnita de um lado</p><p>3. Reduza os termos semelhantes</p><p>4. Divida pelo coeficiente</p><p>5. Confira substituindo a solução</p></figure></section>
      <section id="fracoes"><h2>Equações com frações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Resolva x/3 + 2 = x/2 − 1.</h3>
      <p>Multiplicando tudo por 6 (MMC de 2 e 3): 2x + 12 = 3x − 6. Então 12 + 6 = 3x − 2x, o que dá x = 18.</p>
      <p>Verificando: 18/3 + 2 = 8 e 18/2 − 1 = 8. A solução está correta.</p></div></section>
      <section id="problemas"><h2>Traduzir problemas</h2>
      <p>Em problemas, defina a incógnita com clareza. “A soma de dois números consecutivos é 35”: se o menor é x, o outro é x + 1, então 2x + 1 = 35 e x = 17.</p>
      <p>“Um pai tem o triplo da idade do filho e juntos somam 48 anos”: 3x + x = 48, logo x = 12 e o pai tem 36.</p></section>
      <section id="casos"><h2>Casos especiais</h2>
      <p>Algumas equações não têm solução única. Em 2(x + 3) = 2x + 6, todo número real satisfaz: é uma identidade. Já em 2(x + 3) = 2x + 5, chegamos a 6 = 5, impossível.</p>
      <div class="lesson-note"><strong>Sinal ao mudar de lado</strong><p>Ao passar um termo de um membro para outro, ele muda de sinal. É consequência de somar o oposto nos dois lados, não uma regra mágica.</p></div>      <section id="reparticao"><h2>Problemas de repartição e mistura</h2>
      <p>“Dividir 120 em partes proporcionais a 2 e 3” leva a 2k + 3k = 120, com k = 24, resultando 48 e 72.</p>
      <p>Em problemas de mistura, a soma dos volumes e a quantidade de soluto se conservam. Misturando 2 L de solução a 10% com 3 L a 25%, a concentração final é (0,2 + 0,75)/5 = 19%.</p>
      <p>Já em problemas de investimento, juros simples de duas aplicações somam rendimentos: 0,02x + 0,03(5 000 − x) = 120 resolve a distribuição do capital.</p></section>
<p>Com parênteses e sinais negativos, distribua antes de agrupar. Em 3(x − 2) − 2(x + 1) = 5, temos 3x − 6 − 2x − 2 = 5, isto é, x − 8 = 5, logo x = 13. Substituindo: 3 · 11 − 2 · 14 = 33 − 28 = 5, o que confirma a solução.</p>
</section>
    `,
    review: `<h2>Revisão · equação do primeiro grau</h2><ul><li>Isole a incógnita com operações inversas nos dois membros.</li><li>Termo que muda de lado troca de sinal.</li><li>Com frações, multiplique pelo MMC.</li><li>Identidade: infinitas soluções; contradição: nenhuma.</li><li>Sempre confira substituindo.</li></ul><p><strong>Teste rápido:</strong> x/3 + 2 = x/2 − 1 tem solução x = 18.</p>`,
    questions: [
      {question:'A solução de 3x + 5 = 20 é:',options:['3','4','5','6','7'],answer:2,explanation:'3x = 15 e, dividindo por 3, x = 5.'},
      {question:'A solução de 5x − 8 = 2x + 7 é:',options:['3','4','5','6','15'],answer:2,explanation:'5x − 2x = 7 + 8, então 3x = 15 e x = 5.'},
      {question:'A solução de x/2 + 3 = 7 é:',options:['2','4','5','8','14'],answer:3,explanation:'x/2 = 4, logo x = 8.'},
      {question:'Dois números consecutivos somam 35. O menor é:',options:['16','17','18','19','20'],answer:1,explanation:'x + (x + 1) = 35 dá 2x = 34 e x = 17.'},
      {question:'A equação 2(x + 3) = 2x + 6 é:',options:['impossível','uma identidade, válida para todo x','válida apenas para x = 0','válida apenas para x = 3','válida apenas para x = 6'],answer:1,explanation:'Desenvolvendo, obtemos 2x + 6 = 2x + 6, verdadeira para qualquer valor de x.'}
    ]
  },
  'matematica::Fundamentos da Álgebra e Equações::Equação do Segundo Grau': {
    intro: 'A equação do segundo grau tem até duas raízes. Bhaskara, soma e produto e fatoração são caminhos diferentes para o mesmo resultado.',
    article: `
      <section id="formas"><h2>Forma completa e incompleta</h2>
      <p>A forma geral é ax² + bx + c = 0, com a ≠ 0. Quando b = 0 ou c = 0, a equação é incompleta e pode ser resolvida sem Bhaskara.</p>
      <p>Em x² − 16 = 0, isolamos: x² = 16, logo x = 4 ou x = −4. Em x² − 5x = 0, colocamos x em evidência: x(x − 5) = 0, com raízes 0 e 5.</p>
      <figure class="visual-block"><figcaption>Caminhos de resolução</figcaption><p>Incompleta com c = 0: fator comum</p><p>Incompleta com b = 0: isolar x²</p><p>Completa: Bhaskara ou soma e produto</p><p>Trinômio quadrado perfeito: fatorar</p></figure></section>
      <section id="bhaskara"><h2>Bhaskara</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Resolva 2x² − 7x + 3 = 0.</h3>
      <p>Δ = 49 − 24 = 25. As raízes são x = (7 ± 5)/4, ou seja, x₁ = 3 e x₂ = 0,5.</p>
      <p>Conferindo por soma e produto: S = 3,5 = 7/2 e P = 1,5 = 3/2. As raízes 3 e 0,5 somam 3,5 e multiplicam 1,5.</p></div></section>
      <section id="discriminante"><h2>O papel do discriminante</h2>
      <p>Δ &gt; 0: duas raízes reais distintas. Δ = 0: uma raiz dupla. Δ &lt; 0: nenhuma raiz real. Em problemas aplicados, Δ negativo significa que a situação descrita não ocorre.</p>
      <p>Em x² + 2x + 5 = 0, Δ = 4 − 20 = −16, então não há solução real e a parábola fica acima do eixo x.</p></section>
      <section id="problemas"><h2>Problemas com equação do segundo grau</h2>
      <p>“O quadrado de um número menos o triplo dele é 10”: x² − 3x − 10 = 0, com raízes 5 e −2. Se o contexto exige número positivo, a resposta é 5.</p>
      <div class="lesson-note"><strong>Descarte raízes inválidas</strong><p>Nem toda solução matemática serve ao problema. Medidas negativas ou tempos negativos devem ser descartados ao final.</p></div>      <section id="biquadrada"><h2>Equações que se reduzem ao segundo grau</h2>
      <p>Algumas equações de grau maior podem ser resolvidas por substituição. Em x⁴ − 5x² + 4 = 0, fazemos t = x², obtendo t² − 5t + 4 = 0, com t = 1 ou t = 4.</p>
      <p>Voltando à variável original: x² = 1 dá x = ±1 e x² = 4 dá x = ±2. São quatro soluções reais.</p>
      <p>O mesmo raciocínio resolve equações com raízes, como √x = y, desde que se verifique ao final se as soluções satisfazem a equação original.</p></section>
<p>Escolher o método economiza tempo. Em 3x² − 12x = 0, o fator comum resolve de imediato: 3x(x − 4) = 0, com raízes 0 e 4. Em x² − 6x + 9 = 0, o trinômio é quadrado perfeito: (x − 3)² = 0, raiz dupla 3. Bhaskara fica para os casos em que nenhum atalho se aplica.</p>
<p>Em problemas com medidas, sempre confira se as raízes fazem sentido. Uma área expressa por x² + 3x − 40 = 0 tem raízes 5 e −8; apenas 5 pode ser comprimento. Descartar a raiz negativa não é arbitrário: é interpretar o resultado dentro do contexto.</p>
</section>
    `,
    review: `<h2>Revisão · equação do segundo grau</h2><ul><li>Forma geral: ax² + bx + c = 0, a ≠ 0.</li><li>Incompletas: fatoração ou isolamento.</li><li>Bhaskara: x = (−b ± √Δ)/(2a).</li><li>Δ &lt; 0: sem raízes reais.</li><li>Confira com soma e produto.</li></ul><p><strong>Teste rápido:</strong> 2x² − 7x + 3 = 0 tem raízes 3 e 0,5.</p>`,
    questions: [
      {question:'As raízes de x² − 16 = 0 são:',options:['0 e 16','4 e −4','8 e −8','4 e 0','apenas 4'],answer:1,explanation:'x² = 16, então x = 4 ou x = −4.'},
      {question:'As raízes de x² − 5x = 0 são:',options:['0 e 5','0 e −5','5 e −5','1 e 5','apenas 5'],answer:0,explanation:'Colocando x em evidência: x(x − 5) = 0, logo x = 0 ou x = 5.'},
      {question:'As raízes de 2x² − 7x + 3 = 0 são:',options:['1 e 1,5','3 e 0,5','2 e 3','−3 e −0,5','3 e 2'],answer:1,explanation:'Δ = 49 − 24 = 25 e x = (7 ± 5)/4, resultando 3 e 0,5.'},
      {question:'A equação x² + 2x + 5 = 0:',options:['tem duas raízes reais','tem uma raiz dupla','não tem raízes reais','tem raízes 1 e 5','é identidade'],answer:2,explanation:'Δ = 4 − 20 = −16. Como Δ < 0, não existem raízes reais.'},
      {question:'“O quadrado de um número menos o triplo dele é 10.” A raiz positiva é:',options:['2','3','5','10','−2'],answer:2,explanation:'x² − 3x − 10 = 0 tem raízes 5 e −2. A positiva é 5.'}
    ]
  },
  'matematica::Fundamentos da Álgebra e Equações::Inequações do Primeiro Grau': {
    intro: 'Inequações descrevem intervalos, não valores isolados. Resolver é como resolver equações, com um cuidado extra: o sinal da desigualdade ao multiplicar ou dividir por negativo.',
    article: `
      <section id="regras"><h2>Regras de equivalência</h2>
      <p>Somar ou subtrair o mesmo número nos dois membros mantém a desigualdade. Multiplicar ou dividir por um número positivo também. Se o número for negativo, a desigualdade se inverte.</p>
      <p>Assim, em −3x &gt; 12, dividimos por −3 e obtemos x &lt; −4. Esquecer a inversão é o erro mais comum do conteúdo.</p>
      <figure class="visual-block"><figcaption>Representação na reta</figcaption><p>x &gt; 2: bolinha aberta em 2, traço para a direita</p><p>x ≥ 2: bolinha fechada em 2, traço para a direita</p><p>x &lt; −1: bolinha aberta em −1, traço para a esquerda</p><p>Intervalo: 1 ≤ x &lt; 4</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Resolva 5 − 2x ≥ x − 7.</h3>
      <p>Passando os termos: −2x − x ≥ −7 − 5, então −3x ≥ −12. Dividindo por −3 e invertendo: x ≤ 4.</p>
      <p>Testando x = 0: 5 ≥ −7, verdadeiro. Testando x = 5: −5 ≥ −2, falso. A solução x ≤ 4 está confirmada.</p></div></section>
      <section id="sistemas"><h2>Duas condições ao mesmo tempo</h2>
      <p>Quando o problema pede valores que satisfazem duas desigualdades, resolvemos cada uma e intersectamos. Para x &gt; 1 e x ≤ 4, a solução é 1 &lt; x ≤ 4.</p>
      <p>Se as condições forem x &lt; 2 e x &gt; 5, não há interseção: o conjunto solução é vazio.</p></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Inequações respondem a “a partir de quanto”, “até quanto” e “em que faixa”. Uma empresa com custo 500 + 8x e receita 15x tem lucro quando 15x &gt; 500 + 8x, ou seja, x &gt; 71,43: a partir de 72 unidades.</p>
      <div class="lesson-note"><strong>Confira com um valor de teste</strong><p>Depois de resolver, substitua um número do intervalo encontrado na inequação original. Se não satisfizer, houve erro de sinal.</p></div>      <section id="parenteses"><h2>Parênteses e frações</h2>
      <p>Em 2(x − 1) &gt; 3x + 4, distribuímos primeiro: 2x − 2 &gt; 3x + 4. Então −x &gt; 6 e, invertendo, x &lt; −6.</p>
      <p>Com frações, multiplique todos os termos pelo MMC dos denominadores — que é positivo, então a desigualdade não se inverte. Em x/2 + 1 ≤ x/3 + 2, multiplicando por 6: 3x + 6 ≤ 2x + 12, logo x ≤ 6.</p>
      <p>Se algum denominador contiver a incógnita, é preciso analisar o sinal antes de multiplicar; nesses casos, separe em intervalos.</p></section>
<p>A solução pode ser escrita em notação de intervalo: x &gt; 2 equivale a (2, +∞); 1 ≤ x &lt; 4 equivale a [1, 4). Colchete fechado inclui o extremo, parêntese exclui. Em gráficos e tabelas, essa notação aparece com frequência e evita ambiguidade sobre incluir ou não as extremidades.</p>
</section>
    `,
    review: `<h2>Revisão · inequações do primeiro grau</h2><ul><li>Multiplicar ou dividir por negativo inverte a desigualdade.</li><li>x &gt; a exclui o extremo; x ≥ a inclui.</li><li>Duas condições: intersectar os intervalos.</li><li>Conjunto vazio quando não há interseção.</li><li>Confira com valor de teste.</li></ul><p><strong>Teste rápido:</strong> 5 − 2x ≥ x − 7 resulta em x ≤ 4.</p>`,
    questions: [
      {question:'A solução de 2x + 3 > 11 é:',options:['x > 4','x < 4','x > 7','x < 7','x > 14'],answer:0,explanation:'2x > 8, então x > 4. Dividimos por número positivo, sem inverter.'},
      {question:'A solução de −3x > 12 é:',options:['x > −4','x < −4','x > 4','x < 4','x = −4'],answer:1,explanation:'Dividindo por −3, o sentido se inverte: x < −4.'},
      {question:'A solução de 5 − 2x ≥ x − 7 é:',options:['x ≥ 4','x ≤ 4','x ≥ −4','x ≤ −4','x = 4'],answer:1,explanation:'−3x ≥ −12 e, dividindo por −3 com inversão, x ≤ 4.'},
      {question:'As condições x > 1 e x ≤ 4 dão o intervalo:',options:['1 < x ≤ 4','1 ≤ x < 4','x > 4','x < 1','conjunto vazio'],answer:0,explanation:'A interseção é o conjunto dos valores maiores que 1 e menores ou iguais a 4: 1 < x ≤ 4.'},
      {question:'Uma empresa tem custo 500 + 8x e receita 15x. O lucro é positivo a partir de:',options:['50 unidades','60 unidades','72 unidades','80 unidades','100 unidades'],answer:2,explanation:'15x > 500 + 8x implica 7x > 500, então x > 71,43. Como a produção é inteira, a partir de 72 unidades.'}
    ]
  },
  'matematica::Fundamentos da Álgebra e Equações::Inequações do Segundo Grau': {
    intro: 'Inequações do segundo grau usam o estudo do sinal da parábola. Com raízes e concavidade, o conjunto solução aparece imediatamente.',
    article: `
      <section id="metodo"><h2>Método de resolução</h2>
      <p>Para resolver ax² + bx + c &gt; 0, encontre as raízes, observe o sinal de a e escolha os intervalos em que a função tem o sinal pedido.</p>
      <p>Com a &gt; 0, a parábola abre para cima: é negativa entre as raízes e positiva fora delas. Com a &lt; 0, ocorre o contrário.</p>
      <figure class="visual-block"><figcaption>Sinais com duas raízes r₁ &lt; r₂</figcaption><p>a &gt; 0: positiva fora de (r₁, r₂), negativa entre</p><p>a &lt; 0: negativa fora, positiva entre</p><p>Δ = 0: sinal constante, zero no vértice</p><p>Δ &lt; 0: sinal constante igual ao de a</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Resolva x² − 5x + 6 &lt; 0.</h3>
      <p>As raízes são 2 e 3 e a = 1 &gt; 0. A função é negativa entre as raízes, então a solução é 2 &lt; x &lt; 3.</p>
      <p>Se a inequação fosse ≥ 0, a solução seria x ≤ 2 ou x ≥ 3, incluindo as raízes.</p></div></section>
      <section id="sem-raizes"><h2>Sem raízes reais</h2>
      <p>Quando Δ &lt; 0, a parábola não cruza o eixo x e o sinal é constante. Em x² + x + 1 &gt; 0, com Δ = −3 e a &gt; 0, a solução é todo x real.</p>
      <p>Já x² + x + 1 &lt; 0 não tem solução, pois a função nunca é negativa. Esses casos aparecem com frequência em questões de múltipla escolha.</p></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Faixas de preço que geram lucro, intervalos de tempo em que um objeto está acima de certa altura e condições de existência de expressões são problemas de inequação quadrática.</p>
      <div class="lesson-note"><strong>Atenção aos extremos</strong><p>Inequações com ≤ ou ≥ incluem as raízes; com &lt; ou &gt;, não. A diferença decide se o intervalo é aberto ou fechado.</p></div>      <section id="produto"><h2>Inequações-produto</h2>
      <p>Uma inequação como (x − 1)(x − 4) &gt; 0 pode ser resolvida pelo estudo do sinal de cada fator: o produto é positivo quando os dois têm o mesmo sinal, o que ocorre para x &lt; 1 ou x &gt; 4.</p>
      <p>Já (x − 1)(x − 4) &lt; 0 ocorre quando os fatores têm sinais opostos, isto é, 1 &lt; x &lt; 4. O resultado coincide com o estudo da parábola x² − 5x + 4.</p>
      <p>Essa equivalência mostra que fatorar e analisar o sinal é apenas outro caminho para o mesmo problema.</p></section>
<p>Cuidado ao multiplicar uma inequação por −1: todos os termos trocam de sinal e a desigualdade se inverte. Assim, −x² + 4 &gt; 0 equivale a x² − 4 &lt; 0, com solução −2 &lt; x &lt; 2. Fazer a inversão sem trocar o símbolo é um erro que muda completamente o conjunto solução.</p>
</section>
    `,
    review: `<h2>Revisão · inequações do segundo grau</h2><ul><li>Encontre as raízes e observe a concavidade.</li><li>a &gt; 0: negativa entre as raízes.</li><li>a &lt; 0: positiva entre as raízes.</li><li>Δ &lt; 0: sinal constante, igual ao de a.</li><li>≤ e ≥ incluem as raízes.</li></ul><p><strong>Teste rápido:</strong> x² − 5x + 6 &lt; 0 para 2 &lt; x &lt; 3.</p>`,
    questions: [
      {question:'A solução de x² − 5x + 6 < 0 é:',options:['x < 2 ou x > 3','2 < x < 3','x < 3','x > 2','todo x real'],answer:1,explanation:'Raízes 2 e 3 com a = 1 > 0: a função é negativa entre as raízes.'},
      {question:'A solução de x² − 5x + 6 ≥ 0 é:',options:['2 ≤ x ≤ 3','x ≤ 2 ou x ≥ 3','x ≥ 3','2 < x < 3','conjunto vazio'],answer:1,explanation:'Fora das raízes a função é positiva; como a desigualdade não é estrita, as raízes entram: x ≤ 2 ou x ≥ 3.'},
      {question:'A solução de x² + x + 1 > 0 é:',options:['conjunto vazio','todo x real','x > 1','x < −1','−1 < x < 1'],answer:1,explanation:'Δ = −3 < 0 e a > 0, então a função é sempre positiva.'},
      {question:'A inequação −x² + 4 > 0 tem solução:',options:['x < −2 ou x > 2','−2 < x < 2','x > 2','x < 2','todo x real'],answer:1,explanation:'Raízes −2 e 2 com a = −1 < 0: a parábola é positiva entre as raízes.'},
      {question:'O lucro L(x) = −x² + 10x − 16 é positivo em:',options:['x < 2 ou x > 8','2 < x < 8','x > 8','x < 10','todo x real'],answer:1,explanation:'As raízes são 2 e 8 e a concavidade é para baixo, então o lucro é positivo entre elas.'}
    ]
  }
};
