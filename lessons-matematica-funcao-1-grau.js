// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaFuncaoPrimeiroGrau = {
  'matematica::Função do Primeiro Grau::Plano Cartesiano': {
    intro: 'O plano cartesiano transforma pares de números em pontos e permite ler gráficos com segurança. Aqui você aprende a localizar pontos, identificar quadrantes e interpretar coordenadas em situações reais.',
    article: `
      <section id="eixos"><h2>Dois eixos, quatro regiões</h2>
      <p>O plano cartesiano é formado por duas retas perpendiculares que se cruzam na origem. A reta horizontal é o eixo das abscissas (x); a vertical é o eixo das ordenadas (y). O ponto de encontro é a origem (0, 0).</p>
      <p>Cada ponto do plano é identificado por um par ordenado (x, y). O primeiro número indica o deslocamento horizontal, o segundo o vertical. A ordem importa: (3, 1) e (1, 3) são pontos diferentes.</p>
      <figure class="visual-block"><figcaption>Posição dos pontos no plano</figcaption><p>Origem: (0, 0)</p><p>(3, 1): 3 à direita, 1 acima</p><p>(−4, 2): 4 à esquerda, 2 acima</p><p>(−2, −5): 2 à esquerda, 5 abaixo</p><p>(5, −3): 5 à direita, 3 abaixo</p></figure></section>
      <section id="quadrantes"><h2>Quadrantes e sinais das coordenadas</h2>
      <p>Os eixos dividem o plano em quatro quadrantes, numerados no sentido anti-horário a partir do canto superior direito.</p>
      <p>No 1º quadrante, x &gt; 0 e y &gt; 0. No 2º, x &lt; 0 e y &gt; 0. No 3º, x &lt; 0 e y &lt; 0. No 4º, x &gt; 0 e y &lt; 0.</p>
      <p>Quando x = 0, o ponto está sobre o eixo y; quando y = 0, está sobre o eixo x. Esses pontos não pertencem a nenhum quadrante. O par (0, −7), por exemplo, fica no eixo vertical.</p></section>
      <section id="leitura"><h2>Ler coordenadas num gráfico</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um aplicativo mostrou que um veículo saiu de (0, 0), passou por (40, 30) e terminou em (120, 30).</h3>
      <p>O par (40, 30) indica que, após deslocamento de 40 unidades na horizontal, o veículo estava 30 unidades acima do nível inicial. No trajeto final, x cresceu de 40 para 120, mas y permaneceu em 30: o movimento foi horizontal, sem alteração de altura.</p>
      <p>Ler gráficos é comparar pares ordenados. Se dois pontos têm o mesmo valor de y, estão alinhados horizontalmente; se têm o mesmo valor de x, estão alinhados verticalmente.</p></div></section>
      <section id="escala"><h2>Atenção à escala dos eixos</h2>
      <p>Cada eixo tem sua própria escala, indicada pelos números marcados. Um gráfico em que 1 cm equivale a 10 unidades no eixo x e a 100 no eixo y distorce a percepção de crescimento: uma subida suave pode parecer uma parede vertical.</p>
      <div class="lesson-note"><strong>Nunca leia inclinação sem checar a escala</strong><p>Antes de concluir que uma reta “sobe rápido”, verifique quanto vale cada marcação em cada eixo. A forma visual depende inteiramente da escala escolhida.</p></div></section>
      <section id="aplicacao"><h2>Coordenadas em contexto</h2>
      <p>Mapas, planilhas, jogos, sensores e sistemas de posicionamento usam pares ordenados. Em uma tabela de custos, o par (quantidade, valor) posiciona cada situação num ponto: 3 unidades custando R$ 24 formam o par (3, 24).</p>      <section id="registros"><h2>Do registro à leitura do gráfico</h2>
      <p>Sensores, planilhas e aplicativos registram pares de valores e os transformam em pontos. Uma tabela com a hora e a temperatura de uma cidade, por exemplo, gera pares como (6, 18), (12, 27) e (18, 24). Ao marcar esses pontos, o padrão do dia aparece de imediato: a temperatura sobe até o meio-dia e começa a cair à tarde.</p>
      <p>Ler um gráfico é traduzir pontos em frases. O par (12, 27) diz que, às 12 horas, a temperatura era 27 graus. O ponto (18, 24) mostra que, seis horas depois, ela havia caído 3 graus. Comparar pares é comparar situações.</p>
      <p>Quando os pontos aparecem fora de ordem na tabela, organize-os pela abscissa antes de desenhar. A leitura correta depende da sequência: ligar pontos fora de ordem cria um gráfico que não corresponde ao fenômeno.</p></section>
</section>
    `,
    review: `<h2>Revisão · plano cartesiano</h2><ul><li>Par ordenado (x, y): abscissa primeiro, ordenada depois.</li><li>Origem no ponto (0, 0), encontro dos dois eixos.</li><li>Quadrantes: 1º (+, +), 2º (−, +), 3º (−, −), 4º (+, −).</li><li>Pontos sobre os eixos não pertencem a quadrante.</li><li>A escala de cada eixo muda a aparência do gráfico.</li></ul><p><strong>Teste rápido:</strong> (−3, 4) está no 2º quadrante, e (5, 0) está sobre o eixo x.</p>`,
    questions: [
      {question:'O ponto (−3, 4) está situado no:',options:['primeiro quadrante','segundo quadrante','terceiro quadrante','quarto quadrante','eixo das abscissas'],answer:1,explanation:'A abscissa é negativa (à esquerda do eixo y) e a ordenada é positiva (acima do eixo x). Essa combinação define o segundo quadrante.'},
      {question:'Um ponto com abscissa igual a zero fica:',options:['no eixo x','no eixo y','na origem','no primeiro quadrante','fora do plano'],answer:1,explanation:'Quando x = 0 não há deslocamento horizontal, então o ponto está sobre o eixo vertical, ou seja, o eixo y.'},
      {question:'Considere os pontos A(2, 5), B(−1, 5) e C(−1, −2). Qual afirmação é correta?',options:['A e B têm a mesma abscissa','A e B estão alinhados horizontalmente','B e C estão alinhados horizontalmente','A e C têm a mesma ordenada','C está no segundo quadrante'],answer:1,explanation:'A(2, 5) e B(−1, 5) têm a mesma ordenada, y = 5, então estão na mesma linha horizontal. B e C têm a mesma abscissa, x = −1, logo estão alinhados verticalmente.'},
      {question:'Em um gráfico, 1 unidade do eixo x equivale a 2 cm e 1 unidade do eixo y equivale a 1 cm. Uma reta que sobe 5 unidades em y enquanto avança 5 unidades em x aparece:',options:['com 45 graus, pois as escalas são diferentes','mais inclinada do que realmente é, pois y tem escala menor','menos inclinada do que realmente é, pois y tem escala menor','horizontal, pois os valores são iguais','sem inclinação definida'],answer:1,explanation:'Cada unidade de y ocupa menos espaço no papel (1 cm contra 2 cm). Assim, a subida fica comprimida em relação ao avanço horizontal, e a reta parece menos inclinada do que a taxa real.'},
      {question:'Um aplicativo registra (quantidade, custo). O par (8, 36) significa que:',options:['8 unidades custam R$ 36','36 unidades custam R$ 8','8 unidades custam R$ 8','a quantidade é 36 e o custo é 8','o custo é sempre 8 reais'],answer:0,explanation:'O primeiro valor do par é a abscissa, que representa a quantidade; o segundo é a ordenada, que representa o custo. Portanto, 8 unidades custam R$ 36.'}
    ]
  },
  'matematica::Função do Primeiro Grau::Conceito de Função': {
    intro: 'Função é uma regra que associa cada valor de entrada a uma única saída. Entender domínio, contradomínio e imagem evita erros em gráficos, tabelas e problemas de contexto.',
    article: `
      <section id="definicao"><h2>Uma entrada, uma única saída</h2>
      <p>Uma função é uma relação entre dois conjuntos em que cada elemento do primeiro é associado a exatamente um elemento do segundo. O conjunto de entradas é o domínio; o conjunto de possíveis saídas é o contradomínio; o conjunto das saídas efetivamente atingidas é a imagem.</p>
      <p>Escrevemos f(x) para indicar a saída associada à entrada x. Se f(x) = 2x + 1, então f(3) = 2 · 3 + 1 = 7. O símbolo f(x) não significa multiplicação: é a notação de função.</p>
      <figure class="visual-block"><figcaption>Três linguagens da mesma função f(x) = 2x + 1</figcaption><p>Tabela: f(0) = 1, f(1) = 3, f(2) = 5, f(3) = 7</p><p>Fórmula: y = 2x + 1</p><p>Par ordenado: (0, 1), (1, 3), (2, 5), (3, 7)</p></figure></section>
      <section id="reconhecer"><h2>Quando uma relação não é função</h2>
      <p>Se uma única entrada leva a duas saídas diferentes, a relação não é função. A associação “pessoa → idade” é função, porque cada pessoa tem uma idade; a associação “idade → pessoa” não é, pois muitas pessoas têm a mesma idade.</p>
      <p>Em um gráfico no plano cartesiano, usamos o teste da reta vertical: se alguma reta vertical cruza a curva em dois pontos, a relação não é função. Um círculo inteiro, por exemplo, não representa função.</p>
      <div class="lesson-note"><strong>Domínio explícito</strong><p>Em problemas reais, o domínio costuma ser restrito. Se x é o número de camisetas compradas, x não pode ser negativo nem fracionário. Sempre pergunte quais valores fazem sentido no contexto.</p></div></section>
      <section id="imagem"><h2>Encontrar a imagem</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um estacionamento cobra R$ 8,00 pela primeira hora e R$ 5,00 por hora adicional. A função é C(t) = 8 + 5(t − 1) para t ≥ 1.</h3>
      <p>Para 4 horas: C(4) = 8 + 5 · 3 = 23 reais. O domínio natural é t ≥ 1, em horas completas. A imagem é o conjunto dos valores possíveis: 8, 13, 18, 23, e assim por diante.</p>
      <p>Observe que a imagem, nesse caso, não é um intervalo contínuo: só assumimos valores de hora cheia. Domínio e imagem descrevem o que entra e o que sai, não apenas a fórmula.</p></div></section>
      <section id="contexto"><h2>Funções descrevem relações de dependência</h2>
      <p>Quando uma grandeza depende de outra, temos uma função: o custo depende da quantidade, a distância depende do tempo, a temperatura depende da hora. Identificar quem é a variável independente (entrada) e quem é a dependente (saída) é o primeiro passo da modelagem.</p>      <section id="notacao"><h2>Trabalhar com a notação f(x)</h2>
      <p>A notação permite calcular valores com rapidez. Se f(x) = 4x − 7, então f(2) = 1, f(0) = −7 e f(−1) = −11. Também é possível substituir uma expressão: f(a) = 4a − 7 e f(a + 1) = 4(a + 1) − 7 = 4a − 3.</p>
      <p>Essa substituição de expressões aparece em questões que pedem f(x + 1) − f(x). No exemplo, a diferença é (4x − 3) − (4x − 7) = 4: a cada aumento de 1 unidade na entrada, a saída cresce sempre 4. Esse resultado é justamente a taxa de variação da função.</p>
      <p>Outro uso frequente é encontrar a entrada a partir da saída. Se f(x) = 4x − 7 e queremos saber qual x produz f(x) = 21, resolvemos 4x − 7 = 21, obtendo x = 7. Perguntas do tipo “quantas unidades para atingir certo valor” recaem nessa equação.</p></section>
</section>
    `,
    review: `<h2>Revisão · conceito de função</h2><ul><li>Função: cada entrada tem exatamente uma saída.</li><li>Domínio: entradas válidas; imagem: saídas atingidas.</li><li>f(x) é notação de função, não produto.</li><li>Reta vertical que corta o gráfico duas vezes indica que não é função.</li><li>No contexto, o domínio pode ser restrito a valores inteiros ou positivos.</li></ul><p><strong>Teste rápido:</strong> se f(x) = 3x − 4, então f(5) = 11 e f(0) = −4.</p>`,
    questions: [
      {question:'Se f(x) = 3x − 4, o valor de f(5) é:',options:['5','9','11','15','19'],answer:2,explanation:'Substituímos x por 5: f(5) = 3 · 5 − 4 = 15 − 4 = 11.'},
      {question:'Em uma função, o conjunto das saídas efetivamente obtidas é chamado de:',options:['domínio','contradomínio','imagem','coeficiente','intervalo'],answer:2,explanation:'O contradomínio reúne todas as saídas possíveis, e a imagem é o subconjunto das saídas que realmente aparecem.'},
      {question:'Qual relação não representa uma função?',options:['a cada número natural, associar o seu dobro','a cada pessoa, associar sua data de nascimento','a cada idade, associar todas as pessoas com essa idade','a cada lado de um quadrado, associar sua área','a cada hora, associar a temperatura medida'],answer:2,explanation:'Ao associar a uma idade várias pessoas, uma única entrada leva a muitas saídas. Isso viola a definição de função.'},
      {question:'Uma loja cobra R$ 12,00 fixos mais R$ 4,00 por item. Para 6 itens, o total é:',options:['R$ 24,00','R$ 28,00','R$ 32,00','R$ 36,00','R$ 72,00'],answer:2,explanation:'A função é C(x) = 12 + 4x. Com x = 6: C(6) = 12 + 24 = 36 reais.'},
      {question:'No plano cartesiano, se alguma reta vertical cruza o gráfico em dois pontos, então:',options:['a relação é uma função constante','a relação é uma função do primeiro grau','a relação não é função','o domínio é vazio','a imagem é o conjunto dos reais'],answer:2,explanation:'Dois pontos na mesma vertical têm a mesma entrada com saídas diferentes. Isso contraria a definição de função.'}
    ]
  },
  'matematica::Função do Primeiro Grau::Lei de Formação': {
    intro: 'A lei de formação é a fórmula que descreve a função. Aprenda a escrevê-la a partir de tabelas, gráficos e enunciados e a usá-la para prever valores.',
    article: `
      <section id="forma"><h2>A forma f(x) = ax + b</h2>
      <p>Toda função do primeiro grau pode ser escrita como f(x) = ax + b, com a e b números reais e a ≠ 0. O número a é o coeficiente angular, que indica a variação de f(x) para cada aumento de 1 unidade em x. O número b é o coeficiente linear, o valor da função quando x = 0.</p>
      <figure class="visual-block"><figcaption>Lendo a lei de formação</figcaption><p>f(x) = 5x + 20: começa em 20 e cresce 5 por unidade</p><p>f(x) = 60 − 3x: começa em 60 e cai 3 por unidade</p><p>f(x) = x/2: começa em 0 e cresce 0,5 por unidade</p></figure></section>
      <section id="tabela"><h2>Da tabela para a fórmula</h2>
      <p>Se a variação de f(x) é constante, a função é do primeiro grau. Para descobrir a, calculamos a diferença entre dois valores consecutivos de f(x) dividida pela diferença correspondente em x.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma tabela mostra f(1) = 7, f(2) = 11, f(3) = 15 e f(4) = 19.</h3>
      <p>A cada aumento de 1 em x, f(x) cresce 4. Logo, a = 4. Usando f(1) = 7: 4 · 1 + b = 7, então b = 3. A lei é f(x) = 4x + 3. Conferindo com x = 3: 4 · 3 + 3 = 15.</p></div></section>
      <section id="dois-pontos"><h2>Com dois pontos</h2>
      <p>Conhecendo dois pares (x₁, y₁) e (x₂, y₂), calculamos a = (y₂ − y₁)/(x₂ − x₁) e depois b substituindo um dos pontos na fórmula.</p>
      <p>Exemplo: a reta passa por (2, 5) e (6, 13). A inclinação é (13 − 5)/(6 − 2) = 8/4 = 2. Com (2, 5): 2 · 2 + b = 5, então b = 1. Logo, f(x) = 2x + 1.</p>
      <div class="lesson-note"><strong>Sempre confira com o outro ponto</strong><p>Depois de encontrar a lei, substitua o segundo ponto. Se o resultado não bater, houve erro de conta ou troca na ordem das coordenadas.</p></div></section>
      <section id="enunciado"><h2>Do enunciado para a fórmula</h2>
      <p>Palavras como “fixo”, “taxa de abertura”, “mensalidade” costumam indicar o valor inicial b. Expressões como “por unidade”, “por hora”, “por quilômetro” indicam a taxa a.</p>
      <p>Um plano de celular custa R$ 30,00 de assinatura e R$ 1,50 por gigabyte. Então C(g) = 30 + 1,5g. Para 20 GB, o custo é 30 + 30 = 60 reais.</p>            <section id="proporcional"><h2>Funções lineares e proporcionalidade</h2>
      <p>Quando b = 0, a função tem a forma f(x) = ax e o gráfico passa pela origem. Nesse caso, as grandezas são diretamente proporcionais: dobrando x, dobra f(x); triplicando x, triplica f(x). O quociente f(x)/x é constante e igual a a.</p>
      <p>Com b ≠ 0 não há proporcionalidade direta, mesmo que a função seja crescente. Em uma corrida de aplicativo com taxa fixa de R$ 5,00 e R$ 2,00 por quilômetro, o custo é C(d) = 2d + 5. Dobrar a distância não dobra o preço, porque a taxa fixa não acompanha o deslocamento.</p>
      <p>Reconhecer essa diferença evita erros comuns em problemas de escala: só podemos usar regra de três quando a relação é proporcional, o que corresponde a uma reta passando pela origem.</p></section>
</section>
    `,
    review: `<h2>Revisão · lei de formação</h2><ul><li>Forma geral: f(x) = ax + b, com a ≠ 0.</li><li>a é a taxa de variação; b é o valor inicial, f(0).</li><li>Com dois pontos: a = (y₂ − y₁)/(x₂ − x₁).</li><li>Variação constante em intervalos iguais indica função do primeiro grau.</li><li>Confira a lei substituindo um segundo ponto conhecido.</li></ul><p><strong>Teste rápido:</strong> pelos pontos (2, 5) e (6, 13), a lei é f(x) = 2x + 1.</p>`,
    questions: [
      {question:'A tabela mostra f(1) = 7, f(2) = 11 e f(3) = 15. A lei de formação é:',options:['f(x) = 3x + 4','f(x) = 4x + 3','f(x) = 4x − 3','f(x) = 5x + 2','f(x) = 7x'],answer:1,explanation:'A variação é constante e igual a 4 por unidade, então a = 4. Usando f(1) = 7: 4 + b = 7, logo b = 3. A lei é f(x) = 4x + 3.'},
      {question:'Uma reta passa por (2, 5) e (6, 13). O valor de f(10) é:',options:['17','19','21','23','25'],answer:2,explanation:'a = (13 − 5)/(6 − 2) = 2. Com (2, 5), b = 1. Assim f(x) = 2x + 1 e f(10) = 21.'},
      {question:'Um serviço cobra R$ 40,00 de visita e R$ 25,00 por hora de trabalho. Para 3 horas, o custo é:',options:['R$ 65,00','R$ 75,00','R$ 100,00','R$ 115,00','R$ 125,00'],answer:3,explanation:'A lei é C(h) = 40 + 25h. Com h = 3: C(3) = 40 + 75 = 115 reais.'},
      {question:'Na função f(x) = 60 − 3x, o coeficiente linear vale:',options:['−3','3','57','60','63'],answer:3,explanation:'Na forma f(x) = ax + b, b é o termo independente. Aqui b = 60, que é também f(0).'},
      {question:'Uma função do primeiro grau tem f(0) = 10 e f(4) = 26. Sua lei é:',options:['f(x) = 4x + 10','f(x) = 10x + 4','f(x) = 16x + 10','f(x) = 26x','f(x) = 4x − 10'],answer:0,explanation:'b = f(0) = 10. A taxa é (26 − 10)/4 = 4. Assim f(x) = 4x + 10.'}
    ]
  },
  'matematica::Função do Primeiro Grau::Coeficiente Angular e Coeficiente Linear': {
    intro: 'Os coeficientes a e b controlam a inclinação e o ponto de partida da reta. Interpretá-los permite descrever crescimento, decrescimento e comparações entre funções sem desenhar o gráfico.',
    article: `
      <section id="angular"><h2>Coeficiente angular: a taxa de variação</h2>
      <p>O coeficiente angular a mede quanto f(x) muda quando x aumenta 1 unidade. Se a = 4, cada passo em x acrescenta 4 em y. Se a = −2, cada passo em x retira 2 de y.</p>
      <p>Podemos calculá-lo entre dois pontos: a = (y₂ − y₁)/(x₂ − x₁) = Δy/Δx. Esse quociente é a taxa de variação média e, na função do primeiro grau, é constante em qualquer trecho.</p>
      <figure class="visual-block"><figcaption>Efeito de a na reta</figcaption><p>a = 3: reta íngreme, crescente</p><p>a = 1: reta a 45 graus, crescente</p><p>a = 0,5: reta suave, crescente</p><p>a = −2: reta decrescente e íngreme</p></figure></section>
      <section id="linear"><h2>Coeficiente linear: onde a reta corta o eixo y</h2>
      <p>O coeficiente linear b é o valor de f(0). No gráfico, é a altura em que a reta cruza o eixo vertical. Se b = 20, a reta começa 20 unidades acima da origem; se b = −5, começa 5 unidades abaixo.</p>
      <p>b desloca a reta para cima ou para baixo sem alterar a inclinação. Duas funções com o mesmo a têm retas paralelas; duas funções com o mesmo b se cruzam no eixo y.</p></section>
      <section id="interpretacao"><h2>Interpretar em contexto</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Dois planos de internet: A cobra R$ 50,00 fixos e R$ 2,00 por GB; B cobra R$ 20,00 fixos e R$ 5,00 por GB.</h3>
      <p>Para o plano A, C(g) = 2g + 50: a taxa por GB é 2 e o valor inicial é 50. Para o plano B, C(g) = 5g + 20: a taxa é 5 e o valor inicial é 20.</p>
      <p>Comparando: o plano B sai mais barato para pouco consumo (até 10 GB), porque começa menor. Acima de 10 GB, a taxa maior de B pesa mais. Encontramos o ponto de equilíbrio igualando as expressões: 2g + 50 = 5g + 20, logo g = 10 e o custo é R$ 70,00 nos dois.</p></div></section>
      <section id="sinais"><h2>Sinal de a decide o comportamento</h2>
      <p>Se a &gt; 0, a função é crescente: valores maiores de x produzem valores maiores de y. Se a &lt; 0, é decrescente. a não pode ser zero, pois nesse caso a expressão deixa de ser do primeiro grau e passa a ser constante.</p>
      <div class="lesson-note"><strong>Taxa não é o total</strong><p>Um coeficiente angular alto não significa valor total alto. Uma função com a = 10 e b = 0 pode ficar abaixo de outra com a = 2 e b = 100 em valores pequenos de x.</p></div>      <section id="unidades"><h2>Unidades do coeficiente angular</h2>
      <p>O coeficiente angular carrega unidade: é a razão entre a variação de y e a variação de x. Se y é medido em reais e x em horas, a vale reais por hora. Se y é distância em quilômetros e x é tempo em horas, a é a velocidade média em km/h.</p>
      <p>Essa leitura ajuda a interpretar respostas. Dizer que a = 12 em um gráfico de custo por peça significa que cada peça adicional eleva o custo em R$ 12,00. Dizer que a = −3 em um gráfico de volume por minuto significa que o reservatório perde 3 litros por minuto.</p>
      <p>Também é possível comparar duas situações observando apenas as unidades: um coeficiente de 0,5 real por grama equivale a 500 reais por quilograma. Converter as unidades muda o número, mas não o significado da taxa.</p></section>
</section>
    `,
    review: `<h2>Revisão · coeficientes</h2><ul><li>f(x) = ax + b: a controla a inclinação, b o ponto de partida.</li><li>a = Δy/Δx = (y₂ − y₁)/(x₂ − x₁).</li><li>b = f(0) é onde a reta corta o eixo y.</li><li>a &gt; 0: crescente; a &lt; 0: decrescente.</li><li>Mesmo a: retas paralelas; mesmo b: mesmo corte no eixo y.</li></ul><p><strong>Teste rápido:</strong> em f(x) = 2x + 50, a taxa é 2 por unidade e o valor inicial é 50.</p>`,
    questions: [
      {question:'Na função f(x) = 7x − 4, o coeficiente angular e o coeficiente linear são, respectivamente:',options:['7 e 4','−4 e 7','7 e −4','4 e 7','7 e 0'],answer:2,explanation:'Na forma ax + b, a = 7 e b = −4. O coeficiente linear tem o próprio sinal do termo independente.'},
      {question:'Uma função do primeiro grau passa por (0, 15) e (5, 40). O coeficiente angular é:',options:['3','5','15','25','40'],answer:1,explanation:'a = (40 − 15)/(5 − 0) = 25/5 = 5. O coeficiente linear é 15, pois f(0) = 15.'},
      {question:'Duas funções do primeiro grau têm o mesmo coeficiente angular e coeficientes lineares diferentes. Seus gráficos são:',options:['perpendiculares','concorrentes na origem','paralelos','coincidentes','curvas'],answer:2,explanation:'Mesma inclinação com alturas iniciais diferentes produz retas paralelas, que nunca se cruzam.'},
      {question:'A função f(x) = −6x + 30 é:',options:['crescente, com valor inicial 30','decrescente, com valor inicial 30','crescente, com taxa 6','decrescente, com valor inicial −6','constante'],answer:1,explanation:'O coeficiente angular é negativo (−6), portanto a função é decrescente. O valor inicial é 30, pois f(0) = 30.'},
      {question:'Um plano A custa 50 + 2g e um plano B custa 20 + 5g. Os custos se igualam em:',options:['g = 5','g = 8','g = 10','g = 15','g = 25'],answer:2,explanation:'Igualando: 50 + 2g = 20 + 5g, então 30 = 3g e g = 10. Nesse ponto, ambos custam R$ 70,00.'}
    ]
  },
  'matematica::Função do Primeiro Grau::Gráfico da Função do Primeiro Grau': {
    intro: 'O gráfico de uma função do primeiro grau é sempre uma reta. Com dois pontos bem escolhidos, você desenha e interpreta qualquer uma delas — e reconhece situações em que a reta representa um fenômeno real.',
    article: `
      <section id="reta"><h2>Por que a reta</h2>
      <p>A variação constante é a marca da função do primeiro grau: para deslocamentos iguais em x, os deslocamentos em y também são iguais. Unindo pontos com essa propriedade, obtemos uma linha reta.</p>
      <p>Como dois pontos determinam uma reta, basta calcular dois pares ordenados para desenhar o gráfico completo. Pontos convenientes são x = 0 e o zero da função.</p>
      <figure class="visual-block"><figcaption>Roteiro para desenhar f(x) = 2x − 4</figcaption><p>x = 0 → y = −4: ponto (0, −4)</p><p>y = 0 → x = 2: ponto (2, 0)</p><p>Ponto extra de conferência: x = 3 → y = 2, ponto (3, 2)</p><p>A reta passa pelos três pontos e continua indefinidamente</p></figure></section>
      <section id="interceptos"><h2>Interceptos nos eixos</h2>
      <p>O gráfico corta o eixo y no ponto (0, b) e o eixo x na raiz da função, onde f(x) = 0. Esses dois pontos resumem a posição da reta no plano.</p>
      <p>Se b &gt; 0, o corte vertical ocorre acima da origem; se b &lt; 0, abaixo. Se a raiz é positiva, o corte horizontal fica à direita da origem.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um tanque com 300 litros é esvaziado a 25 litros por minuto.</h3>
      <p>O volume é V(t) = 300 − 25t. Em t = 0, V = 300: ponto (0, 300). O tanque se esvazia quando V = 0, isto é, t = 12: ponto (12, 0). O gráfico é o segmento de reta entre esses pontos, pois após 12 minutos o volume não pode ficar negativo.</p></div></section>
      <section id="leitura"><h2>Ler informações no gráfico</h2>
      <p>A inclinação indica a rapidez da variação: retas mais íngremes representam mudanças mais rápidas. O ponto em que o gráfico cruza o eixo horizontal é o instante em que a grandeza se anula.</p>
      <p>Em gráficos de contexto, o domínio pode ser limitado: a reta só vale no intervalo em que o fenômeno tem sentido. Um segmento de reta é, muitas vezes, a representação correta.</p>
      <div class="lesson-note"><strong>Escala e interpretação</strong><p>Duas retas com a mesma inclinação podem parecer diferentes se as escalas dos eixos forem distintas. Compare sempre os valores numéricos, não apenas o ângulo visual.</p></div></section>
      <section id="comparacao"><h2>Comparar duas retas</h2>
      <p>Duas funções do primeiro grau se cruzam quando ax + b = cx + d. Resolvendo, x = (d − b)/(a − c). Esse ponto indica, por exemplo, o consumo em que dois planos custam o mesmo ou o instante em que dois móveis se encontram.</p>      <section id="inverso"><h2>Do gráfico para a lei</h2>
      <p>Se o gráfico é uma reta, dois pontos bem identificados bastam para recuperar a fórmula. Localize dois pontos com coordenadas inteiras, calcule a inclinação e depois o coeficiente linear.</p>
      <p>Considere uma reta que passa por (1, 6) e (4, 15). A inclinação é (15 − 6)/(4 − 1) = 9/3 = 3. Usando (1, 6): 3 · 1 + b = 6, então b = 3. A lei é f(x) = 3x + 3.</p>
      <p>Em gráficos de contexto, a leitura pode ser aproximada: escolha pontos sobre cruzamentos da malha para reduzir o erro. Depois, confira a lei em um terceiro ponto, que funciona como teste da resposta.</p></section>
</section>
    `,
    review: `<h2>Revisão · gráfico da função do primeiro grau</h2><ul><li>O gráfico é sempre uma reta.</li><li>Dois pontos bastam para desenhá-la.</li><li>Corta o eixo y em (0, b) e o eixo x na raiz.</li><li>Inclinação maior significa variação mais rápida.</li><li>No contexto, o gráfico pode ser apenas um segmento.</li></ul><p><strong>Teste rápido:</strong> f(x) = 2x − 4 corta o eixo y em (0, −4) e o eixo x em (2, 0).</p>`,
    questions: [
      {question:'O gráfico de f(x) = 2x − 4 corta o eixo y no ponto:',options:['(0, 2)','(0, 4)','(0, −4)','(−4, 0)','(2, 0)'],answer:2,explanation:'No eixo y temos x = 0, então f(0) = −4. O ponto de corte é (0, −4).'},
      {question:'A raiz da função f(x) = 5x − 20 é:',options:['−4','0','4','5','20'],answer:2,explanation:'Fazemos 5x − 20 = 0, logo 5x = 20 e x = 4. O gráfico corta o eixo x em (4, 0).'},
      {question:'Um tanque tem 300 litros e perde 25 litros por minuto. O gráfico de V(t) toca o eixo horizontal em:',options:['t = 8','t = 10','t = 12','t = 15','t = 25'],answer:2,explanation:'V(t) = 300 − 25t. Fazendo V = 0: 25t = 300, então t = 12 minutos.'},
      {question:'Duas retas descritas por f(x) = 2x + 10 e g(x) = 5x + 4 se cruzam em:',options:['x = 1','x = 2','x = 3','x = 4','x = 6'],answer:1,explanation:'Igualando: 2x + 10 = 5x + 4, então 6 = 3x e x = 2. Nesse ponto, ambas valem 14.'},
      {question:'Entre duas funções do primeiro grau com coeficientes angulares 1 e 4, a mais inclinada é a de coeficiente:',options:['1, porque cresce mais devagar','4, porque varia mais por unidade de x','1, porque tem menor taxa','depende apenas do coeficiente linear','não é possível comparar'],answer:1,explanation:'Quanto maior o módulo do coeficiente angular, maior a variação de y para cada unidade de x. Assim, a de coeficiente 4 é mais inclinada.'}
    ]
  },
  'matematica::Função do Primeiro Grau::Raiz ou Zero da Função': {
    intro: 'A raiz é o valor de x que anula a função. É o ponto em que o gráfico cruza o eixo horizontal e, em problemas aplicados, costuma indicar o instante do equilíbrio ou do fim de um recurso.',
    article: `
      <section id="definicao"><h2>O que é raiz</h2>
      <p>A raiz de uma função é todo valor de x para o qual f(x) = 0. Na função do primeiro grau f(x) = ax + b, resolvemos ax + b = 0 e obtemos x = −b/a.</p>
      <p>Como a ≠ 0, toda função do primeiro grau tem exatamente uma raiz. No gráfico, ela é a abscissa do ponto em que a reta encontra o eixo x.</p>
      <figure class="visual-block"><figcaption>Exemplos de raiz</figcaption><p>f(x) = 3x − 12 → x = 4</p><p>f(x) = −2x + 10 → x = 5</p><p>f(x) = x/2 + 3 → x = −6</p><p>f(x) = 7x → x = 0</p></figure></section>
      <section id="calculo"><h2>Calcular passo a passo</h2>
      <p>O procedimento é sempre o mesmo: igualar a expressão a zero, isolar o termo com x e dividir pelo coeficiente.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual é a raiz de f(x) = 120 − 8x?</h3>
      <p>Igualamos a zero: 120 − 8x = 0. Então 8x = 120 e x = 15. A raiz é 15: quando x = 15, a função vale zero.</p>
      <p>Em contexto, se x é o número de peças e a função representa o saldo de um estoque, a raiz indica quantas peças podem ser retiradas até o estoque acabar.</p></div></section>
      <section id="interpretacao"><h2>Significado no contexto</h2>
      <p>A raiz ganha sentido conforme o problema. Pode ser o instante em que um móvel alcança determinado ponto, o volume de produção que zera o lucro, o consumo que esgota um recurso ou o número de unidades em que receita e custo se igualam.</p>
      <p>Nem toda raiz pertence ao domínio do problema. Uma raiz negativa de tempo, por exemplo, deve ser descartada, ainda que a equação esteja correta.</p>
      <div class="lesson-note"><strong>Raiz não é o coeficiente linear</strong><p>f(0) = b e a raiz são pontos diferentes: b é onde a reta corta o eixo y; a raiz é onde corta o eixo x. Em f(x) = 4x + 8, f(0) = 8 e a raiz é −2.</p></div></section>
      <section id="aplicacao"><h2>Raiz para resolver problemas</h2>
      <p>Quando o problema pergunta “quando”, “em que momento” ou “quantas unidades até acabar”, normalmente estamos procurando a raiz: igualar a expressão a zero e resolver a equação resultante.</p>      <section id="tabela"><h2>Raiz em tabelas e verificações</h2>
      <p>Quando a função vem em tabela, a raiz aparece no valor de x cuja imagem é zero. Se a tabela mostra f(2) = 5, f(3) = 2 e f(4) = −1, a raiz está entre 3 e 4, pois o sinal mudou. Em funções do primeiro grau com coeficientes inteiros, a raiz pode ser encontrada interpolando esses valores.</p>
      <p>Conferir a raiz é simples: substitua o valor na expressão e verifique se o resultado é zero. Em f(x) = 7x − 21, a raiz é 3 e f(3) = 0. Já em f(x) = 7x + 21, a raiz é −3.</p>
      <p>Cuidado com o sinal ao isolar x. Em 5 − 2x = 0, temos 2x = 5 e x = 2,5, não −2,5. Erros de sinal são a causa mais comum de respostas erradas nesse subtópico.</p></section>
</section>
    `,
    review: `<h2>Revisão · raiz da função</h2><ul><li>Raiz é o valor de x tal que f(x) = 0.</li><li>Na forma ax + b, a raiz é x = −b/a.</li><li>Toda função do primeiro grau tem exatamente uma raiz.</li><li>No gráfico, a raiz é o corte no eixo x.</li><li>Verifique se a raiz faz sentido no contexto do problema.</li></ul><p><strong>Teste rápido:</strong> a raiz de f(x) = 120 − 8x é x = 15.</p>`,
    questions: [
      {question:'A raiz da função f(x) = 3x − 12 é:',options:['−12','−4','0','4','12'],answer:3,explanation:'Fazemos 3x − 12 = 0, então 3x = 12 e x = 4.'},
      {question:'A raiz da função f(x) = 120 − 8x é:',options:['8','12','15','20','120'],answer:2,explanation:'Igualando a zero: 120 = 8x, logo x = 15. Substituindo, f(15) = 0.'},
      {question:'Um estoque tem 90 unidades e perde 6 unidades por dia. Quantos dias até zerar?',options:['6','10','15','16','24'],answer:2,explanation:'A função é S(d) = 90 − 6d. A raiz vem de 6d = 90, ou seja, d = 15 dias.'},
      {question:'Na função f(x) = 4x + 8, o coeficiente linear e a raiz são, respectivamente:',options:['8 e −2','8 e 2','−2 e 8','4 e −2','4 e 8'],answer:0,explanation:'O coeficiente linear é b = 8. A raiz vem de 4x + 8 = 0, então x = −2.'},
      {question:'Uma empresa tem receita R(x) = 25x e custo C(x) = 400 + 15x. O ponto de equilíbrio ocorre em:',options:['x = 10','x = 25','x = 30','x = 40','x = 50'],answer:3,explanation:'Igualando receita e custo: 25x = 400 + 15x, então 10x = 400 e x = 40 unidades. Nesse ponto, receita e custo valem R$ 1.000,00.'}
    ]
  },
  'matematica::Função do Primeiro Grau::Estudo do Sinal': {
    intro: 'Estudar o sinal é dizer em que intervalos a função é positiva, negativa ou nula. Com a raiz e o coeficiente angular, essa análise sai em uma linha — e resolve inequações com rapidez.',
    article: `
      <section id="ideia"><h2>A raiz divide a reta em dois trechos</h2>
      <p>Uma função do primeiro grau tem uma única raiz r. À esquerda e à direita de r, o sinal é constante e oposto. Portanto, basta saber se a função é crescente ou decrescente para completar o estudo.</p>
      <figure class="visual-block"><figcaption>Sinais de f(x) = ax + b</figcaption><p>Se a &gt; 0: negativa para x &lt; r, nula em x = r, positiva para x &gt; r</p><p>Se a &lt; 0: positiva para x &lt; r, nula em x = r, negativa para x &gt; r</p><p>Exemplo com f(x) = 2x − 6, r = 3: negativa até 2, nula em 3, positiva a partir de 4</p></figure></section>
      <section id="metodo"><h2>Método em três passos</h2>
      <p>Primeiro, encontre a raiz. Segundo, observe o sinal de a. Terceiro, escreva os intervalos, começando pelo lado em que a função tem o mesmo sinal de a, que é sempre o lado dos valores maiores de x.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Estude o sinal de f(x) = −3x + 12.</h3>
      <p>A raiz é x = 4. Como a = −3 &lt; 0, a função é decrescente: positiva antes de 4, nula em 4 e negativa depois de 4.</p>
      <p>Assim, f(x) &gt; 0 para x &lt; 4; f(x) = 0 para x = 4; f(x) &lt; 0 para x &gt; 4. Testando x = 0, obtemos 12 &gt; 0; testando x = 5, obtemos −3 &lt; 0.</p></div></section>
      <section id="inequacoes"><h2>Resolver inequações</h2>
      <p>Para resolver 5x − 15 &gt; 0, encontramos a raiz 3 e verificamos que a = 5 &gt; 0. A função é positiva para x &gt; 3, então o conjunto solução é x &gt; 3.</p>
      <p>Atenção ao multiplicar ou dividir uma inequação por número negativo: o sentido da desigualdade se inverte. Em −2x + 8 ≥ 0, temos −2x ≥ −8 e, dividindo por −2, x ≤ 4.</p>
      <div class="lesson-note"><strong>Confira com um ponto de teste</strong><p>Escolha um valor de cada lado da raiz, substitua na função e confira o sinal. É a forma mais rápida de detectar um erro de inversão.</p></div></section>
      <section id="aplicacao"><h2>Onde isso aparece</h2>
      <p>Decidir a partir de quantas unidades há lucro, em que faixa de consumo o plano é vantajoso ou quando o nível de um reservatório fica abaixo do mínimo são perguntas de estudo do sinal.</p>            <section id="quadro"><h2>Montar um quadro de sinais</h2>
      <p>Um quadro de sinais organiza a análise em uma linha: marque a raiz, indique o sinal antes e depois e destaque o zero. Para f(x) = 4x − 20, a raiz é 5; o quadro mostra sinal negativo à esquerda, zero em 5 e positivo à direita.</p>
      <p>Quando a questão combina duas condições, analise cada uma e intersecte os intervalos. Se um produto deve ser positivo e outro fator deve ser maior que 2, a resposta é o trecho que satisfaz as duas ao mesmo tempo.</p>
      <p>Um exemplo aplicado: um reservatório tem V(t) = 500 − 20t litros. O volume é positivo até t = 25 e negativo depois — mas o tempo negativo não faz sentido, então o domínio válido é 0 ≤ t ≤ 25. Aqui, o estudo do sinal se combina com a interpretação do contexto.</p></section>
</section>
    `,
    review: `<h2>Revisão · estudo do sinal</h2><ul><li>Encontre a raiz r: é o ponto de sinal nulo.</li><li>a &gt; 0: negativa antes de r, positiva depois.</li><li>a &lt; 0: positiva antes de r, negativa depois.</li><li>Em inequações, dividir por negativo inverte a desigualdade.</li><li>Confira sempre com um valor de teste de cada lado.</li></ul><p><strong>Teste rápido:</strong> em f(x) = −3x + 12, f(x) &gt; 0 para x &lt; 4 e f(x) &lt; 0 para x &gt; 4.</p>`,
    questions: [
      {question:'Em f(x) = 2x − 6, a função é negativa para:',options:['x < 3','x > 3','x = 3','todo x real','x < −3'],answer:0,explanation:'A raiz é 3 e a = 2 > 0, então a função é crescente: negativa antes da raiz e positiva depois. Logo, f(x) < 0 para x < 3.'},
      {question:'Em f(x) = −3x + 12, o intervalo em que f(x) > 0 é:',options:['x < 4','x > 4','x < −4','x > −4','apenas x = 4'],answer:0,explanation:'A raiz é 4 e o coeficiente angular é negativo, portanto a função é decrescente. Ela é positiva antes da raiz, ou seja, para x < 4.'},
      {question:'A solução de 5x − 15 > 0 é:',options:['x < 3','x > 3','x > 15','x < 15','x > −3'],answer:1,explanation:'Isolando: 5x > 15, então x > 3. Como dividimos por número positivo, o sentido da desigualdade se mantém.'},
      {question:'Ao resolver −2x + 8 ≥ 0, obtemos:',options:['x ≥ 4','x ≤ 4','x ≥ −4','x ≤ −4','x = 4'],answer:1,explanation:'Temos −2x ≥ −8. Dividindo por −2, o sentido se inverte: x ≤ 4.'},
      {question:'Um plano custa C(x) = 30 + 2x e outro custa D(x) = 50 + x. O primeiro é mais barato quando:',options:['x < 20','x > 20','x < 10','x > 10','nunca'],answer:0,explanation:'Queremos C < D: 30 + 2x < 50 + x, então x < 20. Até 19 unidades do serviço, o primeiro plano é mais barato; em 20, os dois se igualam.'}
    ]
  }
};
