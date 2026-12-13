// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaMatrizes = {
  'matematica::Álgebra e Equações::Conceito e Classificação de Matrizes': {
    intro: 'Matriz é uma tabela de números organizada em linhas e colunas. Entenda a notação, os tipos especiais e as operações de igualdade e transposição.',
    article: `
      <section id="notacao"><h2>Linhas, colunas e elementos</h2>
      <p>Uma matriz é uma tabela retangular de números dispostos em m linhas e n colunas; dizemos que ela tem ordem m × n. O elemento da linha i e da coluna j é indicado por aᵢⱼ.</p>
      <p>Em uma matriz 3 × 2, há 6 elementos. A primeira linha é formada por a₁₁ e a₁₂; a segunda coluna, por a₁₂, a₂₂ e a₃₂. A posição é sempre “linha, depois coluna”.</p>
      <p>Matrizes são úteis para organizar dados com duas dimensões: notas de alunos em várias provas, preços por produto e loja, quantidades por categoria e mês. A tabela vira um objeto matemático com operações próprias.</p>
      <figure class="visual-block"><figcaption>Tipos de matriz</figcaption><p>Linha: 1 × n; coluna: m × 1</p><p>Quadrada: m = n; identidade: 1 na diagonal</p><p>Nula: todos os elementos iguais a zero</p><p>Transposta: troca linhas por colunas</p></figure></section>
      <section id="tipos"><h2>Classificação</h2>
      <p>Uma matriz é <strong>linha</strong> quando tem uma só linha (1 × n) e <strong>coluna</strong> quando tem uma só coluna (m × 1). É <strong>quadrada</strong> quando o número de linhas é igual ao de colunas.</p>
      <p>Na matriz quadrada, a <strong>diagonal principal</strong> reúne os elementos aᵢᵢ, com i = j. A soma desses elementos é o <strong>traço</strong>. A outra diagonal é a secundária.</p>
      <p>A <strong>identidade</strong> Iₙ é quadrada, com 1 na diagonal principal e 0 nas demais posições; ela funciona como o número 1 na multiplicação. A matriz <strong>nula</strong> tem todos os elementos iguais a zero.</p>
      <p>Uma matriz é <strong>simétrica</strong> quando é igual à sua transposta: aᵢⱼ = aⱼᵢ para todos os pares. É <strong>antissimétrica</strong> quando a transposta é o negativo dela, o que exige diagonal principal nula.</p></section>
      <section id="transposta"><h2>Transposição e igualdade</h2>
      <p>A transposta Aᵗ é obtida trocando linhas por colunas: o elemento que estava na linha i e coluna j passa para a linha j e coluna i. Uma matriz 3 × 2 vira 2 × 3.</p>
      <p>Duas matrizes são iguais apenas quando têm a mesma ordem e todos os elementos correspondentes são iguais. Isso permite resolver equações matriciais elemento por elemento.</p>
      <p>Propriedades da transposta: (Aᵗ)ᵗ = A e (A + B)ᵗ = Aᵗ + Bᵗ. Para multiplicação, a ordem se inverte: (A · B)ᵗ = Bᵗ · Aᵗ.</p>
      <div class="lesson-note"><strong>Ordem importa</strong><p>Uma matriz 2 × 3 nunca é igual a uma 3 × 2, mesmo que os números sejam os mesmos. Comparar ordens é o primeiro passo em qualquer questão de igualdade matricial.</p></div></section>
      <section id="aplicacao"><h2>Lendo matrizes em contexto</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma matriz registra as notas de 3 alunos em 2 provas. Se a₂₁ = 7 e a₁₂ = 8, o que isso significa? Qual é a ordem e o traço se a matriz for 2 × 2?</h3><ol><li>A ordem é 3 × 2: 3 alunos (linhas) e 2 provas (colunas).</li><li>a₂₁ = 7: nota do 2º aluno na 1ª prova.</li><li>a₁₂ = 8: nota do 1º aluno na 2ª prova.</li><li>Em uma matriz 2 × 2 com esses valores, o traço seria a₁₁ + a₂₂.</li></ol><p>A leitura “linha primeiro, coluna depois” é o que permite interpretar corretamente cada elemento. Trocar a ordem muda o significado do dado.</p></div>
      <p>Para a matriz A = [[1, 2], [3, 4]], a transposta é [[1, 3], [2, 4]] e o traço é 1 + 4 = 5. Ela não é simétrica, pois a₁₂ = 2 e a₂₁ = 3 são diferentes.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Matriz m × n tem m linhas e n colunas; aᵢⱼ é linha i, coluna j. Tipos: linha, coluna, quadrada, nula, identidade, simétrica. Igualdade exige mesma ordem e mesmos elementos.</p></section>`,
    review: `<h2>Revisão · conceito de matriz</h2><ul><li>Ordem m × n: m linhas, n colunas.</li><li>aᵢⱼ: linha i, coluna j.</li><li>Quadrada quando m = n; identidade tem 1 na diagonal.</li><li>Transposta troca linhas por colunas.</li><li>Igualdade exige mesma ordem e mesmos elementos.</li></ul><p><strong>Teste rápido:</strong> em A 3 × 2, a₂₁ é o elemento da 2ª linha e 1ª coluna; o traço só existe em matrizes quadradas.</p>`,
    questions: [
      {question:'Uma matriz com 3 linhas e 2 colunas tem ordem:',options:['2 × 3','3 × 2','6 × 6','3 × 3','2 × 2'],answer:1,explanation:'A ordem é sempre linhas × colunas: 3 × 2.'},
      {question:'O elemento a₂₃ está na:',options:['2ª linha e 3ª coluna','3ª linha e 2ª coluna','2ª linha e 2ª coluna','3ª linha e 3ª coluna','1ª linha e 3ª coluna'],answer:0,explanation:'O primeiro índice indica a linha e o segundo, a coluna: linha 2, coluna 3.'},
      {question:'A matriz identidade de ordem 2 é:',options:['[[1, 1], [1, 1]]','[[1, 0], [0, 1]]','[[0, 1], [1, 0]]','[[0, 0], [0, 0]]','[[2, 0], [0, 2]]'],answer:1,explanation:'A identidade tem 1 na diagonal principal e 0 nas demais posições.'},
      {question:'A transposta de uma matriz 2 × 3 é uma matriz:',options:['2 × 3','3 × 2','3 × 3','2 × 2','6 × 1'],answer:1,explanation:'A transposição troca linhas por colunas: a matriz vira 3 × 2.'},
      {question:'Duas matrizes são iguais quando:',options:['têm o mesmo número de elementos','têm a mesma ordem e elementos correspondentes iguais','têm a mesma diagonal','têm o mesmo traço','têm a mesma transposta'],answer:1,explanation:'A igualdade matricial exige mesma ordem e igualdade em cada posição aᵢⱼ = bᵢⱼ.'}
    ]
  },
  'matematica::Álgebra e Equações::Operações com Matrizes': {
    intro: 'Somar, multiplicar por escalar e multiplicar matrizes têm regras próprias. Entenda as condições de cada operação e por que a multiplicação não é comutativa.',
    article: `
      <section id="soma"><h2>Soma, subtração e escalar</h2>
      <p>Só é possível somar ou subtrair matrizes de mesma ordem, operando elemento por elemento. Se A = [[1, 2], [3, 4]] e B = [[5, 6], [7, 8]], então A + B = [[6, 8], [10, 12]].</p>
      <p>Multiplicar por um escalar significa multiplicar todos os elementos pelo número: 3 · A = [[3, 6], [9, 12]]. A operação é distributiva e comutativa com a soma.</p>
      <p>Combinando as duas, resolvem-se equações matriciais simples: 2X + A = B leva a X = (B − A) ÷ 2, sempre respeitando a ordem das matrizes.</p>
      <figure class="visual-block"><figcaption>Regras operatórias</figcaption><p>Soma: mesma ordem, elemento a elemento</p><p>Escalar: multiplica todos os elementos</p><p>A · B: colunas de A = linhas de B</p><p>A · B ≠ B · A em geral</p></figure></section>
      <section id="produto"><h2>Multiplicação de matrizes</h2>
      <p>Para multiplicar A (m × n) por B (p × q), é necessário que n = p: o número de colunas de A deve igualar o número de linhas de B. O resultado tem ordem m × q.</p>
      <p>Cada elemento do produto é a soma dos produtos de uma linha de A por uma coluna de B. Com A = [[1, 2], [3, 4]] e B = [[2, 0], [1, 3]]: c₁₁ = 1 × 2 + 2 × 1 = 4; c₁₂ = 1 × 0 + 2 × 3 = 6; c₂₁ = 3 × 2 + 4 × 1 = 10; c₂₂ = 3 × 0 + 4 × 3 = 12.</p>
      <p>O produto não é comutativo: em geral A · B ≠ B · A. Também pode existir A · B sem que B · A esteja definido, se as ordens não permitirem.</p>
      <div class="lesson-note"><strong>Identidade e potências</strong><p>A matriz identidade I funciona como o 1: A · I = I · A = A. As potências de matrizes quadradas são definidas por multiplicação repetida, e a inversa A⁻¹, quando existe, satisfaz A · A⁻¹ = I.</p></div></section>
      <section id="aplicacoes"><h2>O que a multiplicação representa</h2>
      <p>Em problemas de custo, uma matriz de quantidades multiplicada por uma matriz de preços gera os totais. Se três lojas vendem dois produtos, a linha representa a loja e a coluna, o produto; o produto matricial combina quantidades e preços.</p>
      <p>Também é a linguagem dos sistemas lineares: um sistema de equações pode ser escrito como A · X = B, em que A é a matriz dos coeficientes, X a das incógnitas e B a dos termos independentes.</p>
      <p>Em computação gráfica, matrizes transformam coordenadas — rotações, escalas e translações. Por isso a multiplicação de matrizes é onipresente em tecnologia.</p></section>
      <section id="aplicacao"><h2>Calculando na prática</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Dadas A = [[2, 1], [0, 3]] e B = [[1, 4], [2, 1]], calcule A + B, 2A e A · B.</h3><ol><li>A + B = [[3, 5], [2, 4]].</li><li>2A = [[4, 2], [0, 6]].</li><li>A · B: c₁₁ = 2 × 1 + 1 × 2 = 4; c₁₂ = 2 × 4 + 1 × 1 = 9.</li><li>c₂₁ = 0 × 1 + 3 × 2 = 6; c₂₂ = 0 × 4 + 3 × 1 = 3. Logo A · B = [[4, 9], [6, 3]].</li></ol><p>Conferindo se a comutatividade falha: B · A teria b₁₁ = 1 × 2 + 4 × 0 = 2, diferente de 4. Portanto A · B ≠ B · A, como esperado.</p></div>
      <p>Se A fosse 2 × 3 e B, 3 × 2, o produto A · B existiria (ordem 2 × 2) e B · A também (ordem 3 × 3) — mas seriam matrizes de ordens diferentes, o que reforça a necessidade de verificar as dimensões antes de multiplicar.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Soma e subtração exigem mesma ordem. Escalar multiplica todos os elementos. A · B exige colunas de A iguais a linhas de B e resulta m × q. A multiplicação não é comutativa.</p></section>`,
    review: `<h2>Revisão · operações com matrizes</h2><ul><li>Soma: mesma ordem, elemento a elemento.</li><li>Escalar: multiplica todos os elementos.</li><li>Produto: colunas de A = linhas de B; resultado m × q.</li><li>A · B ≠ B · A em geral.</li><li>A · I = A; A · A⁻¹ = I quando a inversa existe.</li></ul><p><strong>Teste rápido:</strong> [[1,2],[3,4]] · [[2,0],[1,3]] = [[4,6],[10,12]].</p>`,
    questions: [
      {question:'Para somar duas matrizes, é necessário que elas tenham:',options:['o mesmo número de elementos','a mesma ordem','determinante diferente de zero','a mesma diagonal','a mesma transposta'],answer:1,explanation:'A soma é feita elemento a elemento nas posições correspondentes, o que exige a mesma ordem.'},
      {question:'O produto A · B só é possível quando:',options:['as ordens são iguais','o número de colunas de A é igual ao de linhas de B','A é quadrada','B é a identidade','A tem determinante nulo'],answer:1,explanation:'Cada elemento do produto combina uma linha de A com uma coluna de B; por isso as dimensões internas devem coincidir.'},
      {question:'Se A é 2 × 3 e B é 3 × 2, a ordem de A · B é:',options:['2 × 3','3 × 2','2 × 2','3 × 3','não é possível'],answer:2,explanation:'O produto tem ordem dada pelas linhas de A e colunas de B: 2 × 2.'},
      {question:'Dadas A = [[1,2],[3,4]] e B = [[2,0],[1,3]], o elemento c₁₁ de A · B é:',options:['2','3','4','6','10'],answer:2,explanation:'c₁₁ = 1 × 2 + 2 × 1 = 2 + 2 = 4.'},
      {question:'Sobre a multiplicação de matrizes, é correto afirmar que:',options:['é sempre comutativa','é comutativa apenas em matrizes quadradas','em geral não é comutativa','só existe para matrizes 2 × 2','é o mesmo que somar elemento a elemento'],answer:2,explanation:'Mesmo em matrizes quadradas de mesma ordem, A · B costuma ser diferente de B · A.'}
    ]
  }
};
