// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const porcentagem = {
  'matematica::Porcentagem::Conceito de Porcentagem': {
    intro: 'Porcentagem é uma razão com denominador 100. Entenda o significado, compare percentuais e evite confundir pontos percentuais com variação relativa.',
    article: `
      <section id="significado"><h2>“Por cento” significa dividir por cem</h2>
      <p>Uma porcentagem é uma razão cujo denominador é 100. Escrever 25% é o mesmo que escrever 25/100 ou 0,25. A palavra “por cento” significa “por cada cem”: 25% indica 25 partes de um total dividido em 100 partes iguais.</p>
      <p>O todo corresponde a 100%. Metade é 50%, um quarto é 25%, um décimo é 10% e um centésimo é 1%. Essas equivalências permitem trocar porcentagem, fração e decimal sem alterar o valor representado.</p>
      <figure class="visual-block"><figcaption>O mesmo valor em três linguagens</figcaption><p>50% = 50/100 = 0,5 = 1/2</p><p>25% = 25/100 = 0,25 = 1/4</p><p>10% = 10/100 = 0,1 = 1/10</p><p>1% = 1/100 = 0,01</p></figure>
      <p>Porcentagem é uma forma de comparar grandezas em uma mesma escala. Dizer que 30% dos estudantes de uma escola usam bicicleta permite comparar essa escola com outra que tem 45%, mesmo que as duas tenham números diferentes de alunos.</p></section>
      <section id="representacoes"><h2>Converter porcentagem, fração e decimal</h2>
      <p>Para transformar uma porcentagem em decimal, dividimos por 100: 35% = 0,35; 7% = 0,07; 120% = 1,20. Para fazer o caminho inverso, multiplicamos por 100: 0,42 = 42%; 1,5 = 150%.</p>
      <p>Para transformar uma fração em porcentagem, podemos dividir numerador por denominador e multiplicar por 100. Assim, 3/4 = 0,75 = 75% e 2/5 = 0,4 = 40%. Nem toda fração tem representação percentual inteira: 1/3 ≈ 0,333… = 33,33…%.</p>
      <p>Algumas equivalências aparecem com frequência e vale memorizar: 1/2 = 50%, 1/4 = 25%, 3/4 = 75%, 1/5 = 20%, 1/8 = 12,5%, 1/10 = 10% e 1/20 = 5%.</p></section>
      <section id="pontos"><h2>Pontos percentuais não são porcentagem</h2>
      <p>Quando uma taxa passa de 8% para 10%, ela subiu <strong>2 pontos percentuais</strong>. Isso não é o mesmo que dizer que a taxa aumentou 2%. O aumento relativo é calculado em relação ao valor inicial: (10 − 8) ÷ 8 = 2 ÷ 8 = 0,25, ou seja, 25%.</p>
      <p>A distinção importa em notícias, contratos e relatórios. Uma taxa de juros que sobe de 5% para 6% subiu 1 ponto percentual, mas o aumento relativo foi de 20%. Os dois números descrevem a mesma mudança com referências diferentes.</p>
      <div class="lesson-note"><strong>Compare bases, não só taxas</strong><p>30% de R$ 50 são R$ 15; 20% de R$ 100 são R$ 20. A taxa maior não garante o maior valor absoluto, pois as bases são diferentes. Sempre identifique sobre qual total a porcentagem incide.</p></div></section>
      <section id="aplicacao"><h2>Porcentagens no cotidiano</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma pesquisa mostrou que 25% dos 80 estudantes de uma turma usam bicicleta. Quantos estudantes usam bicicleta?</h3><ol><li>25% = 25/100 = 1/4.</li><li>Dividimos 80 por 4: 80 ÷ 4 = 20.</li><li>Conferência: 25% de 80 = 0,25 × 80 = 20.</li></ol><p>São 20 estudantes. O resultado também poderia ser obtido pela proporção 25/100 = x/80, que leva a 100x = 2 000 e x = 20.</p></div>
      <p>Em descontos, aumentos, probabilidades, juros e pesquisas, a porcentagem sempre expressa uma relação com uma base. Antes de calcular, escreva qual é o todo e qual é a parte; esse passo evita usar a taxa sobre o valor errado.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Porcentagem é uma razão de base 100 e pode ser convertida em fração ou decimal. Compare percentuais somente quando as bases são conhecidas, e diferencie pontos percentuais de variação relativa.</p></section>`,
    review: `<h2>Revisão · conceito de porcentagem</h2><ul><li>Porcentagem é uma razão com denominador 100: 25% = 25/100 = 0,25.</li><li>Para converter porcentagem em decimal, divida por 100; para o inverso, multiplique por 100.</li><li>1/2 = 50%, 1/4 = 25%, 1/5 = 20%, 3/4 = 75% e 1/10 = 10%.</li><li>De 8% para 10% há aumento de 2 pontos percentuais, mas de 25% em relação ao valor inicial.</li><li>Comparar taxas sem considerar as bases pode levar a conclusões erradas.</li></ul><p><strong>Teste rápido:</strong> 25% de 80 = 20; 8% para 10% é +2 pontos percentuais.</p>`,
    questions: [
      {question:'A porcentagem 25% é equivalente a:',options:['0,25 e 1/4','0,25 e 1/2','2,5 e 1/25','0,025 e 1/4','25 e 1/4'],answer:0,explanation:'25% = 25/100 = 0,25. Simplificando 25/100 por 25, obtemos 1/4. As duas representações valem o mesmo número.'},
      {question:'Quanto é 10% de 350?',options:['3,5','10','35','50','350'],answer:2,explanation:'10% = 10/100 = 0,1. Multiplicando: 0,1 × 350 = 35. Também podemos dividir 350 por 10, que dá 35.'},
      {question:'Uma taxa passou de 8% para 10%. O aumento foi de 2 pontos percentuais. Em relação ao valor inicial, esse aumento corresponde a:',options:['2%','20%','25%','2,5%','125%'],answer:2,explanation:'O aumento relativo é (10 − 8) ÷ 8 = 2 ÷ 8 = 0,25 = 25%. Os 2 pontos percentuais são a diferença absoluta entre as taxas.'},
      {question:'Qual valor é maior: 30% de 80 ou 25% de 100?',options:['30% de 80, porque 30 > 25.','25% de 100, pois 25 > 24.','Os dois valem 25.','Os dois valem 24.','Não é possível comparar.'],answer:1,explanation:'30% de 80 = 0,30 × 80 = 24. 25% de 100 = 0,25 × 100 = 25. Portanto, 25% de 100 é maior; a taxa menor incide sobre uma base maior.'},
      {question:'Uma loja oferece 20% de desconto em um produto de R$ 250. O valor do desconto é:',options:['R$ 20','R$ 25','R$ 50','R$ 200','R$ 300'],answer:2,explanation:'20% de 250 = 0,20 × 250 = 50 reais. O preço final seria 250 − 50 = 200 reais; a pergunta pede o valor do desconto.'}
    ]
  },
  'matematica::Porcentagem::Cálculo de Porcentagem': {
    intro: 'Calcular porcentagem é aplicar uma razão de base 100. Use fatores, atalhos mentais e a relação parte-todo para resolver com segurança.',
    article: `
      <section id="metodo"><h2>A fórmula e o significado</h2>
      <p>Para calcular x% de um número N, usamos x/100 × N. A palavra “de” indica multiplicação. Assim, 15% de 240 é 15/100 × 240 = 0,15 × 240 = 36. O resultado é a parte correspondente a 15 em cada 100, aplicada ao total 240.</p>
      <p>Também podemos montar uma proporção: 15/100 = parte/240. Multiplicando em cruz, 15 × 240 = 100 × parte, o que leva a 3 600 = 100 × parte e parte = 36. A fórmula e a proporção são dois caminhos para a mesma relação.</p>
      <figure class="visual-block"><figcaption>Porcentagem como parte do todo</figcaption><p>15% de 240 = (15 ÷ 100) × 240 = 36</p><p>15/100 = 36/240</p><p>36 é a parte; 240 é o todo; 15% é a razão.</p></figure></section>
      <section id="atalhos"><h2>Atalhos mentais</h2>
      <p>Algumas porcentagens são fáceis de calcular de cabeça. 10% é o total dividido por 10; 1% é o total dividido por 100; 50% é a metade; 25% é um quarto; 5% é a metade de 10%; e 20% é o dobro de 10%. Esses valores servem de base para outras taxas.</p>
      <p>Para calcular 35% de 80, podemos separar 35% = 30% + 5%. Temos 10% de 80 = 8; 30% é 3 × 8 = 24; 5% é metade de 10%, ou 4. Somando, 24 + 4 = 28. Conferindo pela fórmula: 0,35 × 80 = 28.</p>
      <div class="lesson-note"><strong>Estimativa antes da conta</strong><p>10% de 80 é 8, então 35% deve ficar entre 24 e 32. A estimativa ajuda a detectar erros de vírgula ou de multiplicação. Um resultado como 280 para 35% de 80 estaria fora de qualquer faixa razoável.</p></div></section>
      <section id="parte"><h2>Descobrir qual é a porcentagem</h2>
      <p>Se sabemos a parte e o todo, podemos encontrar a porcentagem correspondente. Se 18 estudantes de uma turma de 45 escolheram uma atividade, a fração é 18/45 = 0,4, que corresponde a 40%. A conta é parte ÷ todo × 100.</p>
      <p>Esse cálculo responde a perguntas como “qual é a taxa de acerto?”, “que parcela do orçamento foi gasta?” e “qual é a participação de cada item?”. O denominador é sempre o todo com o qual estamos comparando, não necessariamente o maior número da tabela.</p></section>
      <section id="aplicacao"><h2>Aplicações e conferência</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma escola tem 240 estudantes e 35% participam de um projeto de leitura. Quantos estudantes participam?</h3><ol><li>35% = 30% + 5%.</li><li>10% de 240 = 24; 30% = 72; 5% = 12.</li><li>72 + 12 = 84 estudantes.</li><li>Conferência: 0,35 × 240 = 84.</li></ol><p>São 84 estudantes. A decomposição em 30% + 5% é útil para calcular mentalmente e também para conferir a multiplicação.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Em uma prova de 50 questões, uma estudante acertou 38. Qual foi a porcentagem de acertos?</h3><ol><li>Dividimos a parte pelo todo: 38 ÷ 50 = 0,76.</li><li>Multiplicamos por 100: 0,76 × 100 = 76%.</li><li>Conferência: 76% de 50 = 0,76 × 50 = 38.</li></ol></div>
      <p>O cálculo da porcentagem depende de identificar corretamente o todo. Em uma prova, o todo é o número de questões; em um orçamento, é o valor total; em uma pesquisa, é o número de entrevistados. Sem essa definição, a taxa pode ser calculada sobre a base errada.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Para calcular x% de N, multiplique N por x/100. Use atalhos como 10%, 1%, 50% e 25% para estimar. Para encontrar a porcentagem, divida a parte pelo todo e multiplique por 100.</p></section>`,
    review: `<h2>Revisão · cálculo de porcentagem</h2><ul><li>x% de N = (x/100) × N.</li><li>“de” indica multiplicação: 20% de 150 = 0,20 × 150 = 30.</li><li>10% é dividir por 10; 1% é dividir por 100; 5% é metade de 10%.</li><li>Para encontrar a taxa, use parte ÷ todo × 100.</li><li>Estime o resultado antes de calcular para detectar erros de escala.</li></ul><p><strong>Teste rápido:</strong> 35% de 80 = 28 e 18/45 = 40%.</p>`,
    questions: [
      {question:'O valor de 15% de 240 é:',options:['24','30','36','40','48'],answer:2,explanation:'15% = 0,15. Multiplicando: 0,15 × 240 = 36. Também podemos calcular 10% = 24 e 5% = 12; somando, 36.'},
      {question:'O valor de 35% de 80 é:',options:['20','24','28','32','35'],answer:2,explanation:'30% de 80 = 24 e 5% de 80 = 4. Somando, 28. Pela fórmula: 0,35 × 80 = 28.'},
      {question:'Em uma turma de 45 estudantes, 18 escolheram uma atividade. A porcentagem de escolha foi:',options:['18%','30%','40%','45%','60%'],answer:2,explanation:'Dividimos a parte pelo todo: 18 ÷ 45 = 0,4. Multiplicando por 100, obtemos 40%. Conferindo, 40% de 45 = 18.'},
      {question:'Uma camisa custa R$ 120 e recebe um desconto de 25%. O preço final é:',options:['R$ 30','R$ 90','R$ 95','R$ 100','R$ 150'],answer:1,explanation:'25% de 120 = 30 reais de desconto. O preço final é 120 − 30 = 90 reais. Também podemos usar o fator 0,75: 120 × 0,75 = 90.'},
      {question:'Em uma turma de 40 estudantes, 65% participaram de um evento. Quantos participaram?',options:['20','24','26','28','30'],answer:2,explanation:'65% de 40 = 0,65 × 40 = 26. Outro caminho: 50% de 40 = 20 e 15% de 40 = 6; somando, 26.'}
    ]
  },
  'matematica::Porcentagem::Aumentos e Reduções Sucessivas': {
    intro: 'Aumentos e descontos mudam a base de cálculo. Use fatores multiplicativos para encadear variações sem somar percentuais.',
    article: `
      <section id="fator"><h2>O fator de aumento e de desconto</h2>
      <p>Um aumento de x% pode ser representado pela multiplicação por 1 + x/100. Um desconto de x% corresponde a multiplicar por 1 − x/100. Assim, aumentar 20% é multiplicar por 1,20; reduzir 15% é multiplicar por 0,85.</p>
      <p>Se um produto custa R$ 200 e sofre aumento de 20%, o novo preço é 200 × 1,20 = 240. Se sofre desconto de 15%, o novo preço é 200 × 0,85 = 170. O fator reúne o valor original e a variação em uma única operação.</p>
      <figure class="visual-block"><figcaption>Fatores de variação</figcaption><p>Aumento de 20%: × 1,20</p><p>Desconto de 15%: × 0,85</p><p>Aumento de 100%: × 2</p><p>Desconto de 50%: × 0,50</p></figure></section>
      <section id="sucessivos"><h2>Variações sucessivas</h2>
      <p>Quando duas variações acontecem em sequência, multiplicamos os fatores. Um aumento de 20% seguido de aumento de 10% resulta em 1,20 × 1,10 = 1,32, ou seja, aumento total de 32%, e não de 30%. A segunda variação incide sobre o valor já aumentado.</p>
      <p>Um aumento de 20% seguido de desconto de 20% resulta em 1,20 × 0,80 = 0,96, ou seja, uma redução de 4% em relação ao valor inicial. Não voltamos ao ponto de partida, porque o desconto de 20% incide sobre um valor maior do que o original.</p>
      <p>Dois descontos de 10% também não equivalem a um desconto de 20%: 0,90 × 0,90 = 0,81, que corresponde a uma redução total de 19%. A ordem das multiplicações não altera o resultado final, mas a base de cada etapa muda.</p></section>
      <section id="enganos"><h2>Erros comuns</h2>
      <p>O erro mais frequente é somar as taxas como se fossem aplicadas ao mesmo valor. “Aumento de 10% e desconto de 10%” não deixa o preço igual; deixa 1,10 × 0,90 = 0,99, uma redução de 1%. “Desconto de 30% e depois mais 20%” não é 50%; é 0,70 × 0,80 = 0,56, um desconto total de 44%.</p>
      <div class="lesson-note"><strong>Fatores ajudam a comparar</strong><p>Um aumento de 50% e um desconto de 50% não se anulam: 1,5 × 0,5 = 0,75. Para voltar ao valor original depois de um aumento de 25%, não basta descontar 25%; o fator 1,25 precisa ser dividido, o que corresponde a um desconto de 20% sobre o valor aumentado.</p></div>
      <p>Também é preciso diferenciar variação percentual de pontos percentuais. Uma taxa que passa de 10% para 12% subiu 2 pontos percentuais, mas o aumento relativo foi de 20%.</p></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um produto de R$ 250 sofre aumento de 12% e, depois, desconto de 8%. Qual é o preço final?</h3><ol><li>Fator do aumento: 1 + 0,12 = 1,12.</li><li>Fator do desconto: 1 − 0,08 = 0,92.</li><li>Preço final: 250 × 1,12 × 0,92.</li><li>250 × 1,12 = 280; 280 × 0,92 = 257,60.</li></ol><p>O preço final é R$ 257,60. O aumento líquido não é 4% simples: 1,12 × 0,92 = 1,0304, ou seja, 3,04% de aumento sobre o valor inicial.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Uma loja dá 10% de desconto e, na semana seguinte, mais 10% sobre o preço já reduzido. Qual é o desconto total?</h3><ol><li>Primeiro desconto: fator 0,90.</li><li>Segundo desconto: outro fator 0,90.</li><li>Fator acumulado: 0,90 × 0,90 = 0,81.</li><li>O cliente paga 81% do preço original; o desconto total é 19%.</li></ol><p>Não é 20%, porque o segundo desconto incide sobre o preço já reduzido, e não sobre o preço original.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Represente aumentos e descontos por fatores. Para variações sucessivas, multiplique os fatores em vez de somar percentuais. Confira se cada taxa incide sobre a base correta e diferencie variação relativa de pontos percentuais.</p></section>`,
    review: `<h2>Revisão · aumentos e reduções</h2><ul><li>Aumento de x%: fator 1 + x/100; desconto de x%: fator 1 − x/100.</li><li>Variações sucessivas multiplicam fatores: +20% e +10% = 1,20 × 1,10 = 1,32.</li><li>+20% e −20% resultam em 0,96, uma redução de 4%.</li><li>Dois descontos de 10% equivalem a 19% de desconto, não 20%.</li><li>Não some percentuais aplicados sobre bases diferentes.</li></ul><p><strong>Teste rápido:</strong> 200 × 1,20 × 0,90 = 216, um aumento final de 8%.</p>`,
    questions: [
      {question:'Um aumento de 20% seguido de um aumento de 10% corresponde a um aumento total de:',options:['10%','20%','30%','32%','40%'],answer:3,explanation:'Multiplicamos os fatores: 1,20 × 1,10 = 1,32. Isso representa 32% de aumento sobre o valor inicial, e não a soma 20% + 10% = 30%.'},
      {question:'Um produto de R$ 200 recebe 10% de desconto e depois 10% de aumento. O preço final é:',options:['R$ 180','R$ 198','R$ 200','R$ 202','R$ 220'],answer:1,explanation:'Aplicamos os fatores em sequência: 200 × 0,90 × 1,10 = 198. O aumento incide sobre o valor já descontado, por isso não voltamos a 200.'},
      {question:'O fator que representa um aumento de 30% é:',options:['0,30','0,70','1,03','1,30','3,0'],answer:3,explanation:'Aumentar 30% significa manter 100% e acrescentar 30%: 1 + 0,30 = 1,30. O fator 0,70 representaria um desconto de 30%.'},
      {question:'Um produto de R$ 400 sofre aumento de 25%. O novo preço é:',options:['R$ 425','R$ 450','R$ 500','R$ 525','R$ 600'],answer:2,explanation:'O fator é 1 + 0,25 = 1,25. Assim, 400 × 1,25 = 500 reais. O aumento foi de 100 reais.'},
      {question:'Dois descontos sucessivos de 20% equivalem a um desconto total de:',options:['40%','36%','20%','4%','44%'],answer:1,explanation:'Multiplicamos os fatores: 0,80 × 0,80 = 0,64. O cliente paga 64% do preço original, então o desconto total é 36%, e não 40%.'}
    ]
  },
  'matematica::Porcentagem::Porcentagem Reversa': {
    intro: 'Quando o valor final já inclui aumento ou desconto, não aplique a taxa sobre ele. Aprenda a desfazer a variação e recuperar o valor original.',
    article: `
      <section id="ideia"><h2>Desfazer uma variação percentual</h2>
      <p>Em um aumento ou desconto, o valor final é o valor original multiplicado por um fator. Se o aumento foi de 25%, o fator é 1,25. Para descobrir o valor original, dividimos o valor final por esse fator, em vez de aplicar 25% sobre o final.</p>
      <p>Por exemplo, se um produto custa R$ 250 depois de um aumento de 25%, o valor original é 250 ÷ 1,25 = 200. Conferindo: 200 × 1,25 = 250. A operação inversa desfaz a multiplicação e recupera a base inicial.</p>
      <figure class="visual-block"><figcaption>Aumento e operação inversa</figcaption><p>Original × 1,25 = final</p><p>Original = final ÷ 1,25</p><p>250 ÷ 1,25 = 200 &nbsp; e &nbsp; 200 × 1,25 = 250</p></figure></section>
      <section id="aumento"><h2>Descobrir o valor antes de um aumento</h2>
      <p>Se um salário passou a R$ 2 700 após um aumento de 8%, o valor anterior satisfaz x × 1,08 = 2 700. Dividindo: x = 2 700 ÷ 1,08 = 2 500. O aumento foi de R$ 200, que corresponde a 8% de 2 500, não de 2 700.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um produto custa R$ 345 após um aumento de 15%. Qual era o preço antes do aumento?</h3><ol><li>O fator do aumento é 1 + 0,15 = 1,15.</li><li>Montamos x × 1,15 = 345.</li><li>x = 345 ÷ 1,15 = 300.</li><li>Conferência: 300 × 1,15 = 345; o aumento foi de 45 reais, ou 15% de 300.</li></ol><p>A resposta é R$ 300. Aplicar 15% sobre 345 e subtrair daria 293,25, que não recupera a base correta.</p></div></section>
      <section id="desconto"><h2>Descobrir o valor antes de um desconto</h2>
      <p>Se um produto custa R$ 80 após um desconto de 20%, o valor original é 80 ÷ 0,80 = 100. O desconto foi de R$ 20, que é 20% de 100. O erro comum é somar 20% a 80, obtendo 96; esse cálculo não desfaz o desconto, pois a taxa deveria incidir sobre o valor original.</p>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Uma loja vende um produto por R$ 180 após um desconto de 10%. Qual era o preço sem desconto?</h3><ol><li>O fator do desconto é 1 − 0,10 = 0,90.</li><li>Montamos x × 0,90 = 180.</li><li>x = 180 ÷ 0,90 = 200.</li><li>Conferência: 200 × 0,90 = 180; o desconto foi de 20 reais, ou 10% de 200.</li></ol><p>O preço original era R$ 200. O valor final é menor que o original, então a divisão por um fator menor que 1 aumenta o valor, como esperado.</p></div></section>
      <section id="aplicacao"><h2>Variações sucessivas e conferência</h2>
      <p>Para desfazer duas variações sucessivas, dividimos pelo produto dos fatores. Se um preço sofreu aumento de 20% e depois desconto de 10%, o fator acumulado é 1,20 × 0,90 = 1,08. Dado o valor final, dividimos por 1,08 para obter o original.</p>
      <div class="worked-example"><span>Exemplo resolvido 03</span><h3>Um produto custa R$ 540 após um aumento de 20% e um desconto de 10%. Qual era o preço inicial?</h3><ol><li>Fatores: 1,20 e 0,90.</li><li>Fator acumulado: 1,20 × 0,90 = 1,08.</li><li>Preço inicial: 540 ÷ 1,08 = 500.</li><li>Conferência: 500 × 1,20 = 600; 600 × 0,90 = 540.</li></ol></div>
      <p>Em todos os casos, a conferência consiste em refazer o caminho: multiplicar o valor encontrado pelos fatores e verificar se ele chega ao valor final. Se não chegar, a base ou o fator estão errados.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Porcentagem reversa desfaz uma multiplicação. Identifique o fator da variação e divida o valor final por ele. Para variações sucessivas, use o produto dos fatores e confira refazendo o percurso.</p></section>`,
    review: `<h2>Revisão · porcentagem reversa</h2><ul><li>Final = original × fator; portanto, original = final ÷ fator.</li><li>Aumento de 25%: divida o final por 1,25; desconto de 20%: divida por 0,80.</li><li>Não aplique a taxa sobre o valor final para “voltar” ao original.</li><li>Em variações sucessivas, divida pelo produto dos fatores.</li><li>Confira multiplicando o valor original pelos fatores e comparando com o final.</li></ul><p><strong>Teste rápido:</strong> final 250 após +25% → original 200; final 80 após −20% → original 100.</p>`,
    questions: [
      {question:'Um produto custa R$ 250 após um aumento de 25%. O preço antes do aumento era:',options:['R$ 187,50','R$ 200','R$ 225','R$ 250','R$ 312,50'],answer:1,explanation:'O fator do aumento é 1,25. Dividindo: 250 ÷ 1,25 = 200. Conferindo, 200 × 1,25 = 250.'},
      {question:'Um produto custa R$ 80 após um desconto de 20%. O preço original era:',options:['R$ 96','R$ 100','R$ 104','R$ 120','R$ 160'],answer:1,explanation:'O fator do desconto é 0,80. Dividindo: 80 ÷ 0,80 = 100. Conferindo, 100 × 0,80 = 80. Somar 20% a 80 daria 96, que não desfaz o desconto.'},
      {question:'Um produto custa R$ 345 após um aumento de 15%. O preço original era:',options:['R$ 293,25','R$ 300','R$ 310','R$ 330','R$ 396,75'],answer:1,explanation:'O fator é 1,15. Dividindo: 345 ÷ 1,15 = 300. Conferindo, 300 × 1,15 = 345.'},
      {question:'Uma loja vende um produto por R$ 180 após um desconto de 10%. O preço sem desconto era:',options:['R$ 190','R$ 198','R$ 200','R$ 220','R$ 250'],answer:2,explanation:'O fator do desconto é 0,90. Dividindo: 180 ÷ 0,90 = 200. O desconto de 20 reais corresponde a 10% de 200.'},
      {question:'Após um aumento de 25%, um produto passou a custar R$ 500. O preço antes do aumento era:',options:['R$ 375','R$ 400','R$ 425','R$ 450','R$ 625'],answer:1,explanation:'O fator é 1,25. Dividindo: 500 ÷ 1,25 = 400. Conferindo, 400 × 1,25 = 500.'}
    ]
  }
};
