// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaFuncaoSegundoGrau = {
  'matematica::Função do Segundo Grau::Lei de Formação': {
    intro: 'A função do segundo grau descreve trajetórias, áreas e lucros que crescem e depois caem. Reconhecer sua lei de formação é o primeiro passo para resolver esses problemas.',
    article: `
      <section id="forma"><h2>A forma f(x) = ax² + bx + c</h2>
      <p>Toda função quadrática pode ser escrita como f(x) = ax² + bx + c, com a, b e c números reais e a ≠ 0. O termo ax² é o que garante a curvatura: se a fosse zero, a expressão voltaria a ser do primeiro grau.</p>
      <p>O gráfico é uma parábola. Diferentemente da reta, ela não tem inclinação constante: a taxa de variação muda a cada ponto, por isso a curva sobe cada vez mais rápido ou desacelera até parar no vértice.</p>
      <figure class="visual-block"><figcaption>Identificando coeficientes</figcaption><p>f(x) = 2x² − 5x + 3 → a = 2, b = −5, c = 3</p><p>f(x) = −x² + 4 → a = −1, b = 0, c = 4</p><p>f(x) = x² − 9 → a = 1, b = 0, c = −9</p><p>f(x) = 3x² → a = 3, b = 0, c = 0</p></figure></section>
      <section id="montar"><h2>Montar a lei a partir do enunciado</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um restaurante observou que, cobrando x reais por prato, a quantidade de pratos vendidos é 200 − 5x. Qual é a receita em função de x?</h3>
      <p>A receita é preço vezes quantidade: R(x) = x · (200 − 5x). Distribuindo, R(x) = −5x² + 200x. Temos a = −5, b = 200 e c = 0.</p>
      <p>O coeficiente a negativo indica que a receita cresce até certo preço e depois começa a cair — faz sentido: preços muito altos reduzem as vendas.</p></div></section>
      <section id="reconhecer"><h2>Reconhecer uma função quadrática</h2>
      <p>Uma expressão é do segundo grau quando existe um termo com x² e nenhum expoente maior. Produtos como (x + 2)(x − 3) também geram funções quadráticas: distribuindo, obtemos x² − x − 6.</p>
      <p>Já 1/x², √x ou x³ não são quadráticas. Raízes e denominadores com variável mudam completamente o comportamento da função e não pertencem a esse estudo.</p>
      <div class="lesson-note"><strong>Colete os coeficientes com o sinal</strong><p>Em f(x) = −x² + 4, a = −1, não 1. Esse detalhe decide a concavidade e, com ela, a existência de máximo ou de mínimo.</p></div></section>
      <section id="aplicacao"><h2>Onde a parábola aparece</h2>
      <p>Altura de projéteis, área máxima de terrenos, lucro ótimo, temperatura variando ao longo do dia e consumo de energia em função da potência são modelados por funções quadráticas.</p>      <section id="areas"><h2>Área e outras grandezas quadráticas</h2>
      <p>Grandezas que dependem do quadrado de uma medida geram funções quadráticas. A área de um quadrado de lado x é A(x) = x². A área de um retângulo com perímetro fixo também: com 20 m de perímetro, os lados são x e 10 − x, e a área é A(x) = 10x − x².</p>
      <p>Em problemas de movimento com aceleração constante, a posição depende de t². A altura de um objeto lançado verticalmente é h(t) = h₀ + v₀t − 5t², com o termo negativo vindo da gravidade.</p>
      <p>Repare que a unidade do coeficiente a muda conforme o problema: m² por metro quadrado em áreas, metros por segundo ao quadrado em movimentos. O importante é que o termo quadrático acompanhe a variação da grandeza estudada.</p></section>
</section>
    `,
    review: `<h2>Revisão · lei de formação</h2><ul><li>Forma geral: f(x) = ax² + bx + c, com a ≠ 0.</li><li>O termo ax² é responsável pela curvatura.</li><li>Produtos de binômios podem gerar funções quadráticas.</li><li>Os coeficientes entram na fórmula com o próprio sinal.</li><li>O gráfico é uma parábola, com taxa de variação variável.</li></ul><p><strong>Teste rápido:</strong> em f(x) = −5x² + 200x, a = −5, b = 200 e c = 0.</p>`,
    questions: [
      {question:'Na função f(x) = 2x² − 5x + 3, os coeficientes a, b e c são:',options:['2, 5 e 3','2, −5 e 3','−2, 5 e 3','2, −5 e −3','2, 0 e 3'],answer:1,explanation:'Basta comparar com ax² + bx + c: a = 2, b = −5 e c = 3, mantendo o sinal de cada termo.'},
      {question:'Qual expressão representa uma função do segundo grau?',options:['f(x) = 3x − 7','f(x) = x³ + 2','f(x) = (x + 2)(x − 3)','f(x) = 5/x²','f(x) = √x + 1'],answer:2,explanation:'Distribuindo o produto: (x + 2)(x − 3) = x² − x − 6, que tem termo x² e é do segundo grau.'},
      {question:'Em f(x) = −x² + 4, o valor de a é:',options:['1','−1','4','−4','0'],answer:1,explanation:'O termo quadrático é −x², ou seja, −1 · x². Logo a = −1, o que inverte a concavidade.'},
      {question:'Um restaurante vende 200 − 5x pratos ao preço x. Sua receita é:',options:['R(x) = 200x − 5','R(x) = −5x² + 200x','R(x) = 5x² − 200x','R(x) = 200 − 5x','R(x) = 195x'],answer:1,explanation:'Receita é preço vezes quantidade: x(200 − 5x) = 200x − 5x². Na ordem usual, R(x) = −5x² + 200x.'},
      {question:'Na função f(x) = 3x², os coeficientes b e c valem:',options:['3 e 3','1 e 0','0 e 0','0 e 3','3 e 0'],answer:2,explanation:'A expressão completa é 3x² + 0x + 0, portanto b = 0 e c = 0.'}
    ]
  },
  'matematica::Função do Segundo Grau::Coeficientes e suas Interpretações': {
    intro: 'Cada coeficiente da função quadrática informa algo sobre a parábola: a decide a concavidade, c indica o corte vertical e b participa da posição do vértice.',
    article: `
      <section id="a"><h2>O coeficiente a e a concavidade</h2>
      <p>O sinal de a define para onde a parábola abre. Se a &gt; 0, a concavidade é para cima e a função tem um ponto de mínimo. Se a &lt; 0, a concavidade é para baixo e há um ponto de máximo.</p>
      <p>O módulo de a controla a abertura: valores maiores tornam a parábola mais fechada, com crescimento mais rápido; valores próximos de zero a deixam mais aberta.</p>
      <figure class="visual-block"><figcaption>Efeitos dos coeficientes</figcaption><p>a = 2: abre para cima, mais fechada</p><p>a = 0,5: abre para cima, mais aberta</p><p>a = −1: abre para baixo</p><p>c = 3: corta o eixo y em (0, 3)</p></figure></section>
      <section id="c"><h2>O coeficiente c</h2>
      <p>Fazendo x = 0, obtemos f(0) = c. Portanto c é o ponto em que a parábola cruza o eixo vertical. Se c = 5, o gráfico passa por (0, 5); se c = 0, passa pela origem.</p></section>
      <section id="b"><h2>O coeficiente b</h2>
      <p>b influencia a posição horizontal do vértice, dada por x_v = −b/(2a), e participa do eixo de simetria. Além disso, o sinal de b se relaciona com o ponto em que a parábola cruza o eixo y: no instante do corte, a curva pode estar subindo (b &gt; 0), descendo (b &lt; 0) ou no vértice (b = 0).</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Compare f(x) = x² − 4x + 3 e g(x) = −x² − 4x + 3.</h3>
      <p>As duas cortam o eixo y em (0, 3), pois c = 3 nas duas. A primeira abre para cima (a = 1) e tem mínimo; a segunda abre para baixo (a = −1) e tem máximo. Os vértices ficam em x_v = 2 na primeira e x_v = −2 na segunda.</p></div></section>
      <section id="leitura"><h2>Ler o gráfico pelos coeficientes</h2>
      <p>Com a, b e c é possível esboçar a parábola sem tabela: a define a abertura, c o corte vertical e o vértice completa a posição. As raízes, quando existem, fecham o desenho.</p>
      <div class="lesson-note"><strong>a nunca é zero</strong><p>Se a = 0, a expressão vira do primeiro grau e o gráfico deixa de ser parábola. Em questões de múltipla escolha, verifique essa condição antes de aplicar fórmulas de vértice e discriminante.</p></div>      <section id="esboco"><h2>Esboço rápido a partir dos coeficientes</h2>
      <p>Com três informações — sinal de a, valor de c e abscissa do vértice — já é possível desenhar um esboço confiável. Marque o corte no eixo y, trace a reta vertical do vértice e desenhe o arco respeitando a concavidade.</p>
      <p>Em f(x) = 2x² − 8x + 6, temos a &gt; 0 (abre para cima), c = 6 (corta y em 6) e x_v = 8/4 = 2. O esboço mostra uma parábola que desce até x = 2 e volta a subir, passando por (0, 6).</p>
      <p>Se c e o vértice não combinam com a concavidade esperada, há erro de conta. Esse tipo de conferência visual é rápido e evita propagar um coeficiente trocado pelas demais etapas.</p></section>
</section>
    `,
    review: `<h2>Revisão · coeficientes da quadrática</h2><ul><li>a &gt; 0: concavidade para cima, ponto de mínimo.</li><li>a &lt; 0: concavidade para baixo, ponto de máximo.</li><li>|a| maior deixa a parábola mais fechada.</li><li>c = f(0): corte no eixo y.</li><li>x_v = −b/(2a) depende de b e de a.</li></ul><p><strong>Teste rápido:</strong> em f(x) = −2x² + 5, a parábola abre para baixo e corta o eixo y em (0, 5).</p>`,
    questions: [
      {question:'A parábola de f(x) = −2x² + 5x − 1 tem concavidade:',options:['para cima, com ponto de mínimo','para baixo, com ponto de máximo','para cima, com ponto de máximo','para baixo, com ponto de mínimo','indefinida'],answer:1,explanation:'a = −2 é negativo, então a concavidade é para baixo e a função admite valor máximo no vértice.'},
      {question:'O gráfico de f(x) = x² − 6x + 8 corta o eixo y em:',options:['(0, 8)','(0, −8)','(0, 6)','(8, 0)','(0, 0)'],answer:0,explanation:'O corte no eixo y ocorre em x = 0, então f(0) = 8. O ponto é (0, 8).'},
      {question:'Entre f(x) = 3x² e g(x) = 0,5x², a parábola mais fechada é a de:',options:['f, porque |a| é maior','g, porque |a| é maior','f, porque c é maior','g, porque a é menor que 1','as duas têm a mesma abertura'],answer:0,explanation:'Quanto maior o módulo de a, mais rapidamente a função cresce e mais fechada fica a parábola. Como 3 > 0,5, f é mais fechada.'},
      {question:'Se uma parábola tem b = 0 e c = −4, seu vértice está sobre:',options:['o eixo x','o eixo y','a reta x = 4','a reta y = −4','a origem'],answer:1,explanation:'Com b = 0, x_v = −b/(2a) = 0. O vértice está no eixo y, no ponto (0, c) = (0, −4).'},
      {question:'Uma função quadrática tem a > 0. Sobre ela é correto afirmar que:',options:['tem valor máximo no vértice','tem valor mínimo no vértice','não tem raízes reais','é sempre crescente','seu gráfico é uma reta'],answer:1,explanation:'Concavidade para cima significa que a parábola desce até o vértice e depois sobe: o vértice é o ponto de mínimo.'}
    ]
  },
  'matematica::Função do Segundo Grau::Discriminante e Raízes': {
    intro: 'O discriminante Δ decide quantas raízes reais a equação tem antes de qualquer conta longa. Com ele e a fórmula de Bhaskara, você resolve e interpreta qualquer função quadrática.',
    article: `
      <section id="discriminante"><h2>O que é o discriminante</h2>
      <p>Para a função f(x) = ax² + bx + c, define-se Δ = b² − 4ac. O sinal de Δ indica quantas vezes a parábola cruza o eixo x.</p>
      <figure class="visual-block"><figcaption>Três casos</figcaption><p>Δ &gt; 0: duas raízes reais distintas, dois cortes no eixo x</p><p>Δ = 0: uma raiz dupla, a parábola tangencia o eixo x no vértice</p><p>Δ &lt; 0: nenhuma raiz real, a parábola não cruza o eixo x</p></figure></section>
      <section id="bhaskara"><h2>Fórmula de Bhaskara</h2>
      <p>As raízes são x = (−b ± √Δ)/(2a). O sinal ± gera as duas soluções quando Δ &gt; 0. Quando Δ = 0, as duas coincidem.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Resolva x² − 5x + 6 = 0.</h3>
      <p>Δ = (−5)² − 4 · 1 · 6 = 25 − 24 = 1. Como Δ &gt; 0, há duas raízes: x = (5 ± 1)/2. Assim x₁ = 3 e x₂ = 2.</p>
      <p>Conferindo: 3² − 5 · 3 + 6 = 9 − 15 + 6 = 0 e 2² − 5 · 2 + 6 = 4 − 10 + 6 = 0. A parábola corta o eixo x em 2 e 3.</p></div></section>
      <section id="exemplos"><h2>Outros exemplos</h2>
      <p>Em 2x² + 4x + 2 = 0, Δ = 16 − 16 = 0 e a raiz é x = −1, dupla. Em x² + x + 1 = 0, Δ = 1 − 4 = −3: não há raízes reais, e a parábola fica inteira acima do eixo x, pois a &gt; 0.</p>
      <div class="lesson-note"><strong>Δ negativo não é erro</strong><p>Um Δ negativo apenas significa que o gráfico não encontra o eixo horizontal. A função continua existindo e pode ter máximo ou mínimo perfeitamente calculáveis.</p></div></section>
      <section id="aplicacao"><h2>Interpretar no contexto</h2>
      <p>Em problemas de lançamento, as raízes indicam os instantes em que o objeto está no solo. Em problemas de lucro, indicam os volumes de produção que zeram o resultado. Se Δ &lt; 0 nesses contextos, a situação descrita não acontece.</p>      <section id="fatoracao"><h2>Raízes e forma fatorada</h2>
      <p>Conhecendo as raízes, podemos escrever a função na forma f(x) = a(x − x₁)(x − x₂). Em x² − 5x + 6, as raízes 2 e 3 produzem (x − 2)(x − 3), que volta à expressão original ao ser distribuída.</p>
      <p>Essa forma é útil quando a questão informa as raízes e pede o coeficiente a, ou quando pede o sinal da função. Também permite resolver equações incompletas sem Bhaskara: em x² − 4x = 0, colocamos x em evidência e obtemos x(x − 4) = 0, com raízes 0 e 4.</p>
      <p>Quando os coeficientes são fracionários, multiplicar a equação por um número conveniente simplifica as contas. Em 0,5x² − x − 4 = 0, multiplicar por 2 gera x² − 2x − 8 = 0, com as mesmas raízes 4 e −2.</p></section>
</section>
    `,
    review: `<h2>Revisão · discriminante e raízes</h2><ul><li>Δ = b² − 4ac.</li><li>Δ &gt; 0: duas raízes reais distintas.</li><li>Δ = 0: uma raiz dupla, tangência no vértice.</li><li>Δ &lt; 0: nenhuma raiz real.</li><li>Bhaskara: x = (−b ± √Δ)/(2a).</li></ul><p><strong>Teste rápido:</strong> x² − 5x + 6 = 0 tem Δ = 1 e raízes 2 e 3.</p>`,
    questions: [
      {question:'O discriminante de x² − 5x + 6 é:',options:['−1','0','1','6','11'],answer:2,explanation:'Δ = b² − 4ac = (−5)² − 4 · 1 · 6 = 25 − 24 = 1.'},
      {question:'As raízes de x² − 5x + 6 = 0 são:',options:['1 e 6','2 e 3','−2 e −3','−1 e −6','2 e −3'],answer:1,explanation:'Com Δ = 1, x = (5 ± 1)/2. Assim x₁ = 3 e x₂ = 2.'},
      {question:'Uma função quadrática tem Δ < 0. Isso significa que:',options:['a parábola não corta o eixo x','a parábola corta o eixo x em dois pontos','a parábola tangencia o eixo x','a função não existe','a = 0'],answer:0,explanation:'Δ negativo indica que a equação f(x) = 0 não tem solução real, então o gráfico não encontra o eixo x.'},
      {question:'A equação 2x² + 4x + 2 = 0 tem:',options:['duas raízes distintas','uma raiz dupla igual a −1','nenhuma raiz real','raízes 1 e 2','raízes 0 e −1'],answer:1,explanation:'Δ = 16 − 4 · 2 · 2 = 0. Com Δ = 0, a raiz é única: x = −b/(2a) = −4/4 = −1.'},
      {question:'Um objeto lançado tem altura h(t) = −5t² + 20t. Ele retorna ao solo em:',options:['t = 2','t = 4','t = 5','t = 20','t = 25'],answer:1,explanation:'Fazemos h = 0: −5t² + 20t = 0, ou seja, −5t(t − 4) = 0. As soluções são t = 0 (lançamento) e t = 4 segundos (retorno ao solo).'}
    ]
  },
  'matematica::Função do Segundo Grau::Soma e Produto das Raízes': {
    intro: 'As relações de Girard ligam raízes e coeficientes: com elas você escreve a equação a partir das raízes e confere resultados sem refazer Bhaskara.',
    article: `
      <section id="relacoes"><h2>Soma e produto</h2>
      <p>Se x₁ e x₂ são as raízes de ax² + bx + c = 0, então a soma vale S = x₁ + x₂ = −b/a e o produto vale P = x₁ · x₂ = c/a.</p>
      <p>Essas relações vêm da forma fatorada a(x − x₁)(x − x₂) = ax² − a(x₁ + x₂)x + a x₁ x₂. Comparando os coeficientes, chegam-se às fórmulas.</p>
      <figure class="visual-block"><figcaption>Aplicando em x² − 7x + 12 = 0</figcaption><p>S = −(−7)/1 = 7</p><p>P = 12/1 = 12</p><p>Dois números que somam 7 e multiplicam 12: 3 e 4</p><p>Raízes: 3 e 4</p></figure></section>
      <section id="montar"><h2>Escrever a equação a partir das raízes</h2>
      <p>Conhecendo as raízes, podemos montar a equação: x² − Sx + P = 0 (quando a = 1). Com raízes 5 e −2, S = 3 e P = −10, então a equação é x² − 3x − 10 = 0.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>As raízes de x² + kx + 18 = 0 são positivas e uma é o dobro da outra. Qual é k?</h3>
      <p>Sejam as raízes r e 2r. O produto é 2r² = 18, então r² = 9 e r = 3 (positivas). As raízes são 3 e 6, e a soma é 9. Como S = −k, temos −k = 9, logo k = −9.</p></div></section>
      <section id="conferir"><h2>Verificar respostas rapidamente</h2>
      <p>Ao resolver uma equação do segundo grau, confira se a soma e o produto obtidos batem com −b/a e c/a. Erros de sinal em Bhaskara aparecem imediatamente nessa checagem.</p>
      <p>Em 2x² − 8x + 6 = 0, S = 4 e P = 3, o que corresponde às raízes 1 e 3.</p>
      <div class="lesson-note"><strong>Cuidado com a ≠ 1</strong><p>As fórmulas de soma e produto já incluem a divisão por a. Em 3x² − 12x + 9 = 0, S = 4 e P = 3, e as raízes são 1 e 3.</p></div></section>
      <section id="aplicacao"><h2>Quando usar</h2>
      <p>Quando a questão pede soma, produto ou uma relação entre raízes sem pedir os valores, as fórmulas economizam tempo. Também são úteis para descobrir coeficientes desconhecidos a partir de informações sobre as raízes.</p>      <section id="tentativa"><h2>Encontrar raízes por tentativa organizada</h2>
      <p>Com S e P, muitas equações se resolvem sem fórmula. Procure dois números que somam S e multiplicam P, testando os divisores de P. Em x² − 9x + 20 = 0, precisamos de dois números com soma 9 e produto 20: 4 e 5.</p>
      <p>Quando P é negativo, as raízes têm sinais opostos; quando P é positivo e S positivo, ambas são positivas; quando P é positivo e S negativo, ambas são negativas. Essas pistas reduzem as tentativas.</p>
      <p>A técnica também resolve problemas de geometria: se um retângulo tem área 24 e soma dos lados 10 (semiperímetro), os lados são as raízes de x² − 10x + 24 = 0, ou seja, 4 e 6.</p></section>
</section>
    `,
    review: `<h2>Revisão · soma e produto</h2><ul><li>S = x₁ + x₂ = −b/a.</li><li>P = x₁ · x₂ = c/a.</li><li>Com a = 1: x² − Sx + P = 0.</li><li>Use para conferir raízes encontradas por Bhaskara.</li><li>Funciona também quando a ≠ 1, pois as fórmulas já dividem por a.</li></ul><p><strong>Teste rápido:</strong> em x² − 7x + 12 = 0, S = 7 e P = 12, com raízes 3 e 4.</p>`,
    questions: [
      {question:'A soma das raízes de x² − 7x + 12 = 0 é:',options:['−12','−7','3','7','12'],answer:3,explanation:'S = −b/a = −(−7)/1 = 7. As raízes 3 e 4 confirmam: 3 + 4 = 7.'},
      {question:'O produto das raízes de 2x² − 8x + 6 = 0 é:',options:['2','3','4','6','8'],answer:1,explanation:'P = c/a = 6/2 = 3. As raízes são 1 e 3, cujo produto é 3.'},
      {question:'Uma equação do segundo grau com a = 1 tem raízes 5 e −2. Ela é:',options:['x² + 3x − 10 = 0','x² − 3x − 10 = 0','x² − 3x + 10 = 0','x² + 7x + 10 = 0','x² − 7x + 10 = 0'],answer:1,explanation:'S = 5 + (−2) = 3 e P = 5 · (−2) = −10. A equação é x² − 3x − 10 = 0.'},
      {question:'As raízes de x² + kx + 18 = 0 são 3 e 6. O valor de k é:',options:['−18','−9','9','18','21'],answer:1,explanation:'A soma é 9 e S = −b/a = −k. Assim −k = 9, logo k = −9. Conferindo o produto: 18/1 = 18, que é 3 · 6.'},
      {question:'Se as raízes de uma equação são iguais a 4, a soma e o produto valem, respectivamente:',options:['4 e 4','8 e 16','8 e 8','16 e 8','4 e 16'],answer:1,explanation:'Raiz dupla significa x₁ = x₂ = 4. A soma é 8 e o produto é 16, gerando x² − 8x + 16 = 0.'}
    ]
  },
  'matematica::Função do Segundo Grau::Vértice da Parábola': {
    intro: 'O vértice é o ponto mais alto ou mais baixo da parábola. Suas coordenadas resolvem a maioria dos problemas de máximo e mínimo do ENEM.',
    article: `
      <section id="formulas"><h2>Coordenadas do vértice</h2>
      <p>Para f(x) = ax² + bx + c, o vértice tem abscissa x_v = −b/(2a) e ordenada y_v = f(x_v), que também pode ser calculada por y_v = −Δ/(4a).</p>
      <p>O vértice é o ponto de mínimo quando a &gt; 0 e de máximo quando a &lt; 0. A reta vertical x = x_v é o eixo de simetria: pontos com a mesma distância desse eixo têm a mesma altura.</p>
      <figure class="visual-block"><figcaption>Vértice de f(x) = x² − 6x + 5</figcaption><p>x_v = −(−6)/(2 · 1) = 3</p><p>y_v = 3² − 6 · 3 + 5 = 9 − 18 + 5 = −4</p><p>Vértice: (3, −4), ponto de mínimo</p><p>Simetria: f(2) = −3 e f(4) = −3</p></figure></section>
      <section id="calculo"><h2>Exemplo com a negativo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um projétil tem altura h(t) = −5t² + 30t. Qual é a altura máxima?</h3>
      <p>t_v = −30/(2 · (−5)) = 3 segundos. Substituindo: h(3) = −5 · 9 + 30 · 3 = −45 + 90 = 45 metros.</p>
      <p>Como a &lt; 0, a parábola abre para baixo: 45 metros é o ponto mais alto da trajetória, atingido em 3 segundos.</p></div></section>
      <section id="forma-canonica"><h2>Forma canônica</h2>
      <p>Outra maneira de escrever a função é f(x) = a(x − x_v)² + y_v. Nessa forma, o vértice aparece explicitamente. Em f(x) = 2(x − 1)² + 3, o vértice é (1, 3) e a concavidade é para cima.</p>
      <p>Essa escrita ajuda a reconhecer transformações: a parábola y = x² deslocada 1 unidade para a direita e 3 para cima, esticada por um fator 2.</p>
      <div class="lesson-note"><strong>Não confunda x_v com as raízes</strong><p>O vértice fica no meio das raízes, quando elas existem: x_v = (x₁ + x₂)/2. Mas o vértice existe mesmo quando não há raízes reais.</p></div></section>
      <section id="aplicacao"><h2>Onde usar</h2>
      <p>Altura máxima de projéteis, lucro máximo, área máxima com perímetro fixo, custo mínimo e temperatura extrema são problemas de vértice. Identificar se o interesse é o maior ou o menor valor indica se a concavidade deve ser para baixo ou para cima.</p>      <section id="custo"><h2>Custo mínimo com concavidade para cima</h2>
      <p>Quando a &gt; 0, o vértice é o menor valor possível da função. Um custo modelado por C(x) = x² − 20x + 150 tem mínimo em x_v = 10 e C(10) = 100. Produzir 10 unidades é a escolha que minimiza o custo.</p>
      <p>Esse formato aparece quando há um custo fixo alto e um ganho de escala que reduz o custo unitário. A função primeiro cai, atinge o mínimo e depois volta a subir, refletindo limites de capacidade.</p>
      <p>Observe a simetria: C(9) = C(11) = 101. Valores igualmente distantes do vértice produzem o mesmo custo, o que permite conferir o resultado com uma conta simples.</p></section>
</section>
    `,
    review: `<h2>Revisão · vértice</h2><ul><li>x_v = −b/(2a).</li><li>y_v = f(x_v) = −Δ/(4a).</li><li>a &gt; 0: vértice é mínimo; a &lt; 0: vértice é máximo.</li><li>O vértice está no eixo de simetria da parábola.</li><li>x_v é a média das raízes, quando existem.</li></ul><p><strong>Teste rápido:</strong> em f(x) = x² − 6x + 5, o vértice é (3, −4).</p>`,
    questions: [
      {question:'O vértice de f(x) = x² − 6x + 5 é:',options:['(3, 4)','(3, −4)','(−3, −4)','(6, 5)','(0, 5)'],answer:1,explanation:'x_v = −(−6)/2 = 3 e y_v = 9 − 18 + 5 = −4. O vértice é (3, −4), ponto de mínimo.'},
      {question:'A altura h(t) = −5t² + 30t atinge o valor máximo em:',options:['t = 2','t = 3','t = 5','t = 6','t = 30'],answer:1,explanation:'t_v = −30/(2 · (−5)) = 3. Nesse instante, h(3) = 45 metros.'},
      {question:'No vértice de uma parábola com a < 0, a função assume seu:',options:['valor máximo','valor mínimo','valor nulo','coeficiente linear','discriminante'],answer:0,explanation:'Concavidade para baixo indica que a parábola sobe até o vértice e depois desce. Portanto o vértice é o ponto de máximo.'},
      {question:'Uma função é dada por f(x) = 2(x − 1)² + 3. Seu vértice é:',options:['(−1, 3)','(1, 3)','(1, −3)','(3, 1)','(2, 3)'],answer:1,explanation:'Na forma a(x − x_v)² + y_v, comparamos: x_v = 1 e y_v = 3, então o vértice é (1, 3).'},
      {question:'Se uma parábola tem raízes 2 e 8, a abscissa do vértice é:',options:['2','4','5','6','8'],answer:2,explanation:'O vértice fica no eixo de simetria, no ponto médio das raízes: (2 + 8)/2 = 5.'}
    ]
  },
  'matematica::Função do Segundo Grau::Gráfico da Função do Segundo Grau': {
    intro: 'Desenhar a parábola exige poucos pontos: raízes, vértice e o corte no eixo y. Com esses elementos, o esboço fica correto e rápido.',
    article: `
      <section id="roteiro"><h2>Roteiro de construção</h2>
      <p>Para esboçar f(x) = ax² + bx + c, siga uma ordem: identifique a concavidade pelo sinal de a; marque o corte no eixo y em (0, c); calcule o vértice; encontre as raízes, se existirem; e ligue os pontos com uma curva suave.</p>
      <figure class="visual-block"><figcaption>Esboço de f(x) = x² − 4x + 3</figcaption><p>a = 1: concavidade para cima</p><p>c = 3: corte em (0, 3)</p><p>Δ = 4: raízes 1 e 3</p><p>Vértice: (2, −1)</p></figure></section>
      <section id="simetria"><h2>Simetria da parábola</h2>
      <p>A parábola é simétrica em relação à reta vertical que passa pelo vértice. Se x_v = 2, então f(1) = f(3), f(0) = f(4) e assim por diante. Isso permite obter pontos extras sem calcular.</p>
      <p>Em f(x) = x² − 4x + 3, f(0) = 3 e, por simetria, f(4) = 3. Os dois pontos têm a mesma altura.</p></section>
      <section id="exemplo"><h2>Exemplo com concavidade para baixo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Esboce f(x) = −x² + 2x + 3.</h3>
      <p>a = −1: abre para baixo. c = 3: corta y em (0, 3). Δ = 4 − 4 · (−1) · 3 = 16, raízes x = (−2 ± 4)/(−2), ou seja, −1 e 3. Vértice: x_v = −2/(−2) = 1 e y_v = −1 + 2 + 3 = 4.</p>
      <p>O esboço passa por (−1, 0), (0, 3), (1, 4), (2, 3) e (3, 0), com máximo em (1, 4).</p></div></section>
      <section id="interpretacao"><h2>Interpretar gráficos de contexto</h2>
      <p>Altura ao longo do tempo, lucro em função do preço e temperatura ao longo do dia geram parábolas. O vértice indica o extremo; as raízes indicam quando a grandeza se anula; o domínio do problema limita o trecho visível.</p>
      <div class="lesson-note"><strong>Nem sempre o domínio é todo real</strong><p>Tempo negativo ou quantidade fracionária de peças não fazem sentido. Em gráficos aplicados, desenhe apenas o trecho válido — muitas vezes um arco incompleto.</p></div></section>
      <section id="comparacao"><h2>Comparar parábolas</h2>
      <p>Duas parábolas com o mesmo a têm a mesma abertura e podem ser obtidas por deslocamento. Com a diferente, a mais fechada é a de maior |a|. Comparar coeficientes é mais rápido do que desenhar.</p>      <section id="tabela"><h2>Construção com tabela de valores</h2>
      <p>Quando as raízes não são inteiras, uma tabela em torno do vértice ajuda a desenhar. Em f(x) = x² − 2x − 3, o vértice está em x = 1. Calculando x = 0, 1, 2 e 3, obtemos −3, −4, −3 e 0: a curva desce até −4 e sobe simetricamente.</p>
      <p>Cinco pontos bem distribuídos já produzem um esboço convincente. Para maior precisão, acrescente os pontos de corte nos eixos, que costumam ser os mais cobrados na leitura de gráficos.</p>
      <p>Erros comuns incluem ligar os pontos com segmentos retos, esquecer a simetria e ignorar o sinal de a. Uma parábola é curva: use traço contínuo e verifique se o formato corresponde à concavidade indicada pelo coeficiente.</p></section>
</section>
    `,
    review: `<h2>Revisão · gráfico da quadrática</h2><ul><li>O gráfico é uma parábola com eixo de simetria vertical.</li><li>Use c, vértice, raízes e simetria para esboçar.</li><li>a &gt; 0: abre para cima; a &lt; 0: abre para baixo.</li><li>Pontos simétricos têm a mesma altura.</li><li>No contexto, limite o desenho ao domínio válido.</li></ul><p><strong>Teste rápido:</strong> f(x) = x² − 4x + 3 tem raízes 1 e 3, vértice (2, −1) e corte em (0, 3).</p>`,
    questions: [
      {question:'O gráfico de f(x) = x² − 4x + 3 tem vértice em:',options:['(2, −1)','(2, 1)','(−2, −1)','(4, 3)','(1, 0)'],answer:0,explanation:'x_v = 4/2 = 2 e y_v = 4 − 8 + 3 = −1. O vértice é (2, −1), ponto de mínimo.'},
      {question:'Em f(x) = x² − 4x + 3, por simetria, f(0) = f(4). O valor comum é:',options:['0','1','3','4','7'],answer:2,explanation:'f(0) = 3 e, como o vértice está em x = 2, o ponto simétrico de x = 0 é x = 4, com o mesmo valor: f(4) = 16 − 16 + 3 = 3.'},
      {question:'A parábola de f(x) = −x² + 2x + 3 tem concavidade para baixo e vértice em:',options:['(1, 4)','(1, −4)','(−1, 4)','(2, 3)','(0, 3)'],answer:0,explanation:'x_v = −2/(2 · (−1)) = 1 e y_v = −1 + 2 + 3 = 4. O vértice é (1, 4), ponto de máximo.'},
      {question:'O eixo de simetria da parábola f(x) = x² − 4x + 3 é a reta:',options:['x = −2','x = 1','x = 2','x = 3','y = 2'],answer:2,explanation:'O eixo de simetria passa pelo vértice, cuja abscissa é 2. Assim, a reta x = 2 divide a parábola em duas metades iguais.'},
      {question:'Duas parábolas têm o mesmo coeficiente a e coeficientes lineares diferentes. Elas:',options:['têm a mesma abertura e podem estar deslocadas','têm aberturas diferentes','são sempre iguais','não podem ser comparadas','têm o mesmo vértice obrigatoriamente'],answer:0,explanation:'O coeficiente a determina a abertura. Coeficientes diferentes deslocam a parábola, mantendo a mesma forma.'}
    ]
  },
  'matematica::Função do Segundo Grau::Estudo do Sinal': {
    intro: 'O estudo do sinal da função quadrática combina concavidade, discriminante e raízes. É a ferramenta para resolver inequações do segundo grau sem decorar regras soltas.',
    article: `
      <section id="casos"><h2>Três situações, um raciocínio</h2>
      <p>O sinal da função quadrática depende do sinal de a e da existência de raízes. Com duas raízes r₁ &lt; r₂, a função tem o mesmo sinal de a fora do intervalo entre elas e o sinal oposto dentro do intervalo.</p>
      <figure class="visual-block"><figcaption>Sinais de f(x) = ax² + bx + c</figcaption><p>Δ &gt; 0 com a &gt; 0: positiva fora de (r₁, r₂), negativa entre as raízes</p><p>Δ &gt; 0 com a &lt; 0: negativa fora, positiva entre as raízes</p><p>Δ = 0: o sinal é o de a, exceto no ponto da raiz, onde é zero</p><p>Δ &lt; 0: o sinal é sempre o de a</p></figure></section>
      <section id="exemplo"><h2>Aplicando em f(x) = x² − 5x + 6</h2>
      <p>As raízes são 2 e 3 e a = 1 &gt; 0. Então a função é positiva para x &lt; 2 ou x &gt; 3, nula em x = 2 e x = 3, e negativa para 2 &lt; x &lt; 3.</p>
      <p>Testando x = 0: f(0) = 6 &gt; 0. Testando x = 2,5: 6,25 − 12,5 + 6 = −0,25 &lt; 0. Testando x = 4: 16 − 20 + 6 = 2 &gt; 0. Os testes confirmam a análise.</p></section>
      <section id="inequacoes"><h2>Resolver inequações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Resolva x² − 5x + 6 &gt; 0.</h3>
      <p>Queremos os intervalos em que a função é positiva. Como a &gt; 0 e as raízes são 2 e 3, ela é positiva fora do intervalo entre as raízes: x &lt; 2 ou x &gt; 3.</p>
      <p>Se a inequação fosse x² − 5x + 6 ≤ 0, a solução seria 2 ≤ x ≤ 3, o trecho entre as raízes.</p></div></section>
      <section id="sem-raizes"><h2>Quando não há raízes</h2>
      <p>Se Δ &lt; 0, a parábola não cruza o eixo x e o sinal é constante, igual ao sinal de a em todo o domínio. Em f(x) = x² + x + 1, Δ = −3, e a função é sempre positiva.</p>
      <div class="lesson-note"><strong>Confira o sentido da desigualdade</strong><p>“&lt; 0” pede trechos abaixo do eixo; “&gt; 0” pede trechos acima. Incluir ou não as raízes depende de a desigualdade ser estrita ou não.</p></div></section>
      <section id="aplicacao"><h2>Uso em problemas</h2>
      <p>Faixas de preço que geram lucro, intervalos de tempo em que um objeto está acima de certa altura e condições de validade de expressões são aplicações diretas do estudo do sinal.</p>      <section id="dupla"><h2>Raiz dupla e sinal constante</h2>
      <p>Quando Δ = 0, a parábola tangencia o eixo x no vértice. Em f(x) = x² − 6x + 9 = (x − 3)², a raiz é 3 e a função é positiva para todo x ≠ 3, anulando-se apenas em 3. Não há troca de sinal.</p>
      <p>Esse detalhe aparece em questões que pedem o conjunto solução de (x − 3)² &gt; 0: a resposta é todo real exceto 3, e não um intervalo entre raízes — porque não existem duas raízes distintas.</p>
      <p>Já em (x − 3)² ≤ 0, a única possibilidade é x = 3, pois o quadrado nunca é negativo. Comparar os dois casos mostra como o discriminante muda completamente a interpretação do resultado.</p></section>
</section>
    `,
    review: `<h2>Revisão · sinal da quadrática</h2><ul><li>Com Δ &gt; 0, o sinal fora das raízes é o de a; entre elas, é o oposto.</li><li>Com Δ = 0, o sinal é o de a, anulando-se no vértice.</li><li>Com Δ &lt; 0, o sinal é sempre o de a.</li><li>Desigualdade estrita exclui as raízes da solução.</li><li>Teste valores de cada intervalo para conferir.</li></ul><p><strong>Teste rápido:</strong> x² − 5x + 6 &gt; 0 para x &lt; 2 ou x &gt; 3.</p>`,
    questions: [
      {question:'A função f(x) = x² − 5x + 6 é negativa em:',options:['x < 2 ou x > 3','2 < x < 3','−3 < x < −2','todo x real','apenas x = 2'],answer:1,explanation:'As raízes são 2 e 3 e a = 1 > 0. Com concavidade para cima, a função fica abaixo do eixo entre as raízes: 2 < x < 3.'},
      {question:'A solução de x² − 5x + 6 ≤ 0 é:',options:['x ≤ 2 ou x ≥ 3','2 ≤ x ≤ 3','x ≤ 3','x ≥ 2','qualquer x'],answer:1,explanation:'Como a função é negativa entre as raízes e nula nelas, a desigualdade não estrita inclui os extremos: 2 ≤ x ≤ 3.'},
      {question:'Se Δ < 0 e a > 0, a função é:',options:['positiva em todo o domínio','negativa em todo o domínio','positiva fora das raízes','nula em dois pontos','indefinida'],answer:0,explanation:'Sem raízes reais, o gráfico não cruza o eixo x. Como abre para cima, fica inteiramente acima do eixo: sempre positiva.'},
      {question:'Em f(x) = −x² + 4, a função é positiva em:',options:['x < −2 ou x > 2','−2 < x < 2','x > 0','todo x real','nenhum valor'],answer:1,explanation:'As raízes são −2 e 2 e a = −1 < 0. Com concavidade para baixo, a função fica acima do eixo entre as raízes: −2 < x < 2.'},
      {question:'Uma empresa tem lucro L(x) = −x² + 10x − 16. Ela tem lucro positivo quando:',options:['x < 2 ou x > 8','2 < x < 8','x > 10','x < 10','para qualquer x'],answer:1,explanation:'As raízes de x² − 10x + 16 = 0 são 2 e 8. Como a = −1, o lucro é positivo entre as raízes: de 2 a 8 unidades.'}
    ]
  },
  'matematica::Função do Segundo Grau::Problemas de Máximos e Mínimos': {
    intro: 'Muitos problemas de otimização do ENEM terminam numa coordenada de vértice. Aprenda a montar a função, identificar o extremo e responder com a unidade correta.',
    article: `
      <section id="estrategia"><h2>Estratégia em quatro passos</h2>
      <p>Primeiro, defina a variável e o que se quer otimizar. Segundo, escreva a função correspondente. Terceiro, identifique se o extremo é máximo (a &lt; 0) ou mínimo (a &gt; 0). Quarto, calcule o vértice e responda ao que foi pedido — nem sempre é a abscissa.</p>
      <figure class="visual-block"><figcaption>O que cada questão pede</figcaption><p>“Que preço maximiza o lucro?” → x_v</p><p>“Qual é o lucro máximo?” → y_v</p><p>“Qual a altura máxima?” → y_v</p><p>“Em que instante atinge a altura máxima?” → x_v</p></figure></section>
      <section id="area"><h2>Área máxima com perímetro fixo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um retângulo tem perímetro 40 m. Qual é a maior área possível?</h3>
      <p>Se um lado mede x, o outro mede 20 − x. A área é A(x) = x(20 − x) = −x² + 20x. O vértice tem x_v = −20/(2 · (−1)) = 10 e A(10) = 100.</p>
      <p>A área máxima é 100 m², obtida quando o retângulo é um quadrado de lado 10 m. Entre todos os retângulos de mesmo perímetro, o quadrado é o de maior área.</p></div></section>
      <section id="lucro"><h2>Lucro máximo</h2>
      <p>Se o lucro é L(x) = −2x² + 40x − 150, então x_v = −40/(−4) = 10 e L(10) = −200 + 400 − 150 = 50. O lucro máximo é R$ 50,00 em 10 unidades.</p>
      <p>Observe a diferença entre responder 10 (quantidade ótima) e 50 (lucro máximo). Ler o enunciado com atenção evita perder pontos.</p>
      <div class="lesson-note"><strong>Verifique o domínio</strong><p>Se a produção é limitada a 8 unidades por dia, o ótimo matemático em 10 pode estar fora do domínio. Nesse caso, a resposta é o valor na extremidade válida.</p></div></section>
      <section id="fisica"><h2>Aplicações em movimento</h2>
      <p>Na queda livre e no lançamento vertical, h(t) = h₀ + v₀t − 5t². O vértice dá o instante e a altura máxima; as raízes dão o instante de retorno ao solo.</p>      <section id="custo-min"><h2>Custo mínimo e receita máxima</h2>
      <p>Nem todo problema de otimização é de máximo. Um custo com concavidade para cima tem mínimo no vértice: em C(x) = 2x² − 40x + 300, o mínimo ocorre em x = 10 e vale 100.</p>
      <p>A receita, por outro lado, costuma ter concavidade para baixo, pois preços altos reduzem a quantidade vendida. Em R(x) = −3x² + 60x, a receita máxima é atingida em x = 10 e vale 300.</p>
      <p>Em questões com duas etapas, primeiro monte a função, depois calcule o vértice e, por fim, volte ao enunciado para escolher entre a abscissa e a ordenada. Uma conferência rápida com um valor vizinho ajuda a confirmar que o ponto é mesmo um extremo.</p></section>
</section>
    `,
    review: `<h2>Revisão · máximos e mínimos</h2><ul><li>a &lt; 0: máximo no vértice; a &gt; 0: mínimo no vértice.</li><li>x_v = −b/(2a) é o valor da variável ótima.</li><li>y_v = −Δ/(4a) é o valor extremo da função.</li><li>Leia o enunciado para saber se pede x_v ou y_v.</li><li>Confira se o ótimo pertence ao domínio do problema.</li></ul><p><strong>Teste rápido:</strong> para perímetro 40 m, a área máxima é 100 m², com lados de 10 m.</p>`,
    questions: [
      {question:'Um retângulo tem perímetro 40 m. Sua área máxima é:',options:['40 m²','80 m²','100 m²','120 m²','400 m²'],answer:2,explanation:'Com lados x e 20 − x, a área é A(x) = −x² + 20x. O vértice ocorre em x = 10 e A(10) = 100 m².'},
      {question:'O lucro de uma loja é L(x) = −2x² + 40x − 150. O lucro máximo é:',options:['R$ 10,00','R$ 40,00','R$ 50,00','R$ 100,00','R$ 200,00'],answer:2,explanation:'x_v = −40/(−4) = 10. Substituindo: L(10) = −200 + 400 − 150 = 50 reais.'},
      {question:'A função h(t) = −5t² + 20t + 25 descreve a altura de um objeto. A altura máxima é:',options:['20 m','25 m','35 m','45 m','50 m'],answer:3,explanation:'t_v = −20/(2 · (−5)) = 2. Então h(2) = −5 · 4 + 40 + 25 = −20 + 40 + 25 = 45 metros.'},
      {question:'Em um problema de otimização, a pergunta “qual é o custo mínimo?” pede:',options:['a abscissa do vértice','a ordenada do vértice','uma das raízes','o coeficiente linear','o discriminante'],answer:1,explanation:'O custo é o valor da função, representado no eixo vertical. Portanto, o custo mínimo é a ordenada y_v do vértice.'},
      {question:'Uma empresa produz no máximo 8 unidades por dia e seu lucro é L(x) = −2x² + 40x − 150. Nesse domínio, o lucro máximo ocorre em:',options:['x = 8','x = 10','x = 20','x = 0','x = 5'],answer:0,explanation:'O vértice está em x = 10, fora do domínio. Como a parábola cresce até 10, no intervalo de 0 a 8 o maior valor ocorre em x = 8.'}
    ]
  },
  'matematica::Função do Segundo Grau::Interação entre Função do Primeiro e do Segundo Grau': {
    intro: 'Comparar uma reta e uma parábola permite descobrir em que pontos os gráficos se cruzam e em que intervalos uma função supera a outra — base de muitos problemas de custo e receita.',
    article: `
      <section id="interseccao"><h2>Interseção de reta e parábola</h2>
      <p>Os pontos comuns satisfazem f(x) = g(x). Igualando uma função do primeiro grau e uma do segundo, obtemos uma equação quadrática. O discriminante dessa equação indica quantos encontros existem: dois, um (tangência) ou nenhum.</p>
      <figure class="visual-block"><figcaption>Possibilidades de encontro</figcaption><p>Δ &gt; 0: a reta corta a parábola em dois pontos</p><p>Δ = 0: a reta tangencia a parábola</p><p>Δ &lt; 0: a reta não encontra a parábola</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Onde se cruzam f(x) = x² − 4x + 3 e g(x) = x − 1?</h3>
      <p>Igualamos: x² − 4x + 3 = x − 1, então x² − 5x + 4 = 0. As raízes são 1 e 4. Substituindo em g: g(1) = 0 e g(4) = 3. Os pontos de encontro são (1, 0) e (4, 3).</p>
      <p>Entre x = 1 e x = 4, a parábola fica abaixo da reta; fora desse intervalo, acima. Essa comparação resolve questões de “em que faixa a receita supera o custo”.</p></div></section>
      <section id="comparacao"><h2>Comparar valores</h2>
      <p>Para saber quando f(x) &gt; g(x), estudamos o sinal de h(x) = f(x) − g(x). Como h é quadrática (diferença entre quadrática e afim), o estudo do sinal resolve a desigualdade.</p>
      <p>No exemplo anterior, h(x) = x² − 5x + 4 é negativa entre 1 e 4, o que confirma que f &lt; g nesse trecho.</p>
      <div class="lesson-note"><strong>Um ou dois pontos?</strong><p>Δ = 0 indica tangência: a reta toca a parábola em um único ponto, sem atravessá-la. Isso aparece em problemas de custo mínimo com restrição linear.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Receita quadrática contra custo linear define o intervalo de lucro; oferta e demanda com uma relação linear e outra quadrática definem o ponto de equilíbrio; trajetórias de projéteis contra obstáculos lineares indicam colisão.</p>      <section id="tangencia"><h2>Tangência e custo mínimo com restrição</h2>
      <p>Quando a reta tangencia a parábola, o discriminante da equação de interseção é zero. Isso significa que existe apenas um valor de x em que as duas funções coincidem, e é justamente o ponto de contato.</p>
      <p>Um exemplo: a parábola f(x) = x² e a reta g(x) = 2x + k se encontram em um único ponto quando x² − 2x − k = 0 tem Δ = 0. Então 4 + 4k = 0 e k = −1; o ponto de tangência é (1, 1).</p>
      <p>Em problemas aplicados, esse caso descreve o menor custo possível sujeito a uma restrição linear ou o maior lucro permitido por um limite de produção. Identificar a tangência evita cálculos desnecessários.</p></section>
</section>
    `,
    review: `<h2>Revisão · reta e parábola</h2><ul><li>Iguale f(x) = g(x) para encontrar os pontos comuns.</li><li>A equação resultante é do segundo grau.</li><li>Δ decide entre dois pontos, tangência ou nenhum encontro.</li><li>f(x) − g(x) permite comparar as duas funções.</li><li>Cada raiz encontrada deve ser substituída para obter o y correspondente.</li></ul><p><strong>Teste rápido:</strong> f(x) = x² − 4x + 3 e g(x) = x − 1 se cruzam em (1, 0) e (4, 3).</p>`,
    questions: [
      {question:'Os gráficos de f(x) = x² − 4x + 3 e g(x) = x − 1 se cruzam em:',options:['(1, 0) e (4, 3)','(0, 3) e (4, 3)','(2, 1) e (3, 2)','(1, 3) e (4, 0)','apenas em (0, −1)'],answer:0,explanation:'Igualando: x² − 5x + 4 = 0, com raízes 1 e 4. Em g, g(1) = 0 e g(4) = 3, logo os pontos são (1, 0) e (4, 3).'},
      {question:'Uma reta e uma parábola se encontram em dois pontos quando a equação de interseção tem:',options:['Δ > 0','Δ = 0','Δ < 0','a = 0','b = 0'],answer:0,explanation:'Discriminante positivo gera duas raízes reais distintas, ou seja, duas abscissas de interseção.'},
      {question:'Se a equação de interseção entre reta e parábola tem Δ = 0, então:',options:['a reta tangencia a parábola','a reta corta em dois pontos','não há encontro','as funções são iguais','a reta é vertical'],answer:0,explanation:'Uma raiz dupla significa um único ponto comum: a reta toca a parábola sem atravessá-la.'},
      {question:'Para f(x) = x² − 4x + 3 e g(x) = x − 1, a função f é menor que g em:',options:['1 < x < 4','x < 1 ou x > 4','x > 4','x < 1','em nenhum intervalo'],answer:0,explanation:'A diferença h(x) = x² − 5x + 4 é negativa entre as raízes 1 e 4. Nesse intervalo, f(x) < g(x).'},
      {question:'Uma empresa tem receita R(x) = −x² + 12x e custo C(x) = 2x + 9. O lucro é positivo quando:',options:['1 < x < 9','0 < x < 12','x > 9','x < 1','para todo x'],answer:0,explanation:'Lucro é R − C = −x² + 10x − 9. As raízes de x² − 10x + 9 = 0 são 1 e 9. Como a < 0, o lucro é positivo entre 1 e 9 unidades.'}
    ]
  }
};
