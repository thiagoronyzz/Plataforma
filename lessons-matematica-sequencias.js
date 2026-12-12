// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaSequencias = {
  'matematica::Sequências e Progressões::Sequências Numéricas': {
    intro: 'Sequência é uma lista ordenada de números regida por uma lei. Aprenda a identificar padrões, escrever o termo geral e calcular termos distantes sem listar todos.',
    article: `
      <section id="ideia"><h2>O que é uma sequência</h2>
      <p>Uma sequência numérica é uma lista ordenada de números, chamados termos. Escrevemos (a₁, a₂, a₃, …), em que o índice indica a posição: a₁ é o primeiro termo, a₂ o segundo e assim por diante. Diferentemente de um conjunto, a ordem importa e repetições são permitidas.</p>
      <p>A sequência 2, 5, 8, 11, 14, … começa em 2 e cresce de 3 em 3. A sequência 1, 4, 9, 16, 25, … é formada pelos quadrados dos naturais. A sequência 3, 3, 3, 3, … é constante.</p>
      <figure class="visual-block"><figcaption>Padrões comuns</figcaption><p>Soma constante: 2, 5, 8, 11 (+3)</p><p>Produto constante: 3, 6, 12, 24 (×2)</p><p>Quadrados: 1, 4, 9, 16, 25</p><p>Alternada: 1, −1, 1, −1</p></figure>
      <p>Uma sequência pode ser definida de duas formas. A <strong>fórmula do termo geral</strong> dá o valor em função da posição, como aₙ = 3n − 1. A <strong>lei de recorrência</strong> dá cada termo em função dos anteriores, como aₙ = aₙ₋₁ + 3 com a₁ = 2.</p></section>
      <section id="termo-geral"><h2>Usando o termo geral</h2>
      <p>Com aₙ = 3n − 1, o 10º termo é 3 × 10 − 1 = 29 e o 100º é 299. O termo geral evita listar 100 números: basta substituir n pela posição desejada.</p>
      <p>Para descobrir se um número pertence à sequência, resolvemos 3n − 1 = valor em n natural. O número 50 pertence? 3n = 51, n = 17, sim. Já 100 não pertence, pois 3n = 101 não tem solução inteira.</p>
      <p>Algumas sequências têm fórmulas simples que vale reconhecer: pares aₙ = 2n; ímpares aₙ = 2n − 1; múltiplos de k, aₙ = kn; quadrados perfeitos, aₙ = n².</p></section>
      <section id="somas"><h2>Somas e o truque de Gauss</h2>
      <p>Para somar os números de 1 a 100, Gauss percebeu que 1 + 100 = 101, 2 + 99 = 101, e assim por diante, formando 50 pares de 101. A soma é 50 × 101 = 5 050.</p>
      <p>Esse raciocínio vale para qualquer sequência em que os termos crescem com diferença constante: soma = quantidade de termos × média entre o primeiro e o último. Para 1 a 100: 100 × (1 + 100) ÷ 2 = 5 050.</p>
      <div class="lesson-note"><strong>Leia a lei, não só os primeiros termos</strong><p>Qualquer lista finita pode ser continuada de infinitas maneiras. Em uma prova, a continuação correta é a que segue o padrão mais simples e coerente com os termos dados — some, multiplique ou reconheça uma família conhecida (quadrados, primos, Fibonacci).</p></div></section>
      <section id="aplicacao"><h2>Encontrando o padrão</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>A sequência 2, 5, 8, 11, … segue qual lei? Qual é o 20º termo e a soma dos 20 primeiros?</h3><ol><li>A diferença entre termos consecutivos é sempre 3: é uma progressão aritmética de razão 3.</li><li>Termo geral: aₙ = 2 + (n − 1) × 3 = 3n − 1.</li><li>20º termo: 3 × 20 − 1 = 59.</li><li>Soma: 20 × (2 + 59) ÷ 2 = 20 × 61 ÷ 2 = 610.</li></ol><p>Conferindo por outro caminho: a soma de 20 termos com média (2 + 59)/2 = 30,5 é 610. O padrão de diferença constante será o tema da progressão aritmética.</p></div>
      <p>Quando as diferenças entre termos consecutivos formam, elas próprias, uma sequência simples — como 3, 5, 7, 9 —, a sequência original é de segunda ordem, e o termo geral envolve n². Em 3, 6, 11, 18, 27, as diferenças são 3, 5, 7, 9.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Sequência é lista ordenada com uma lei. O termo geral dá qualquer termo pela posição; a recorrência usa termos anteriores. Diferença constante permite somar pela média dos extremos.</p></section>`,
    review: `<h2>Revisão · sequências numéricas</h2><ul><li>Sequência é lista ordenada; a ordem importa.</li><li>Termo geral: aₙ em função de n; recorrência: em função dos anteriores.</li><li>aₙ = 3n − 1 gera 2, 5, 8, 11, …</li><li>Pares: 2n; ímpares: 2n − 1; quadrados: n².</li><li>Soma de 1 a 100: 100 × 101 ÷ 2 = 5 050.</li></ul><p><strong>Teste rápido:</strong> em aₙ = 3n − 1, a₂₀ = 59 e a soma dos 20 primeiros é 610.</p>`,
    questions: [
      {question:'Na sequência 2, 5, 8, 11, …, o 20º termo é:',options:['57','59','60','61','62'],answer:1,explanation:'É uma progressão de razão 3: aₙ = 2 + (n − 1) × 3 = 3n − 1. Para n = 20, a₂₀ = 59.'},
      {question:'A soma dos números de 1 a 100 é:',options:['1 000','4 950','5 000','5 050','10 100'],answer:3,explanation:'São 100 termos com média (1 + 100)/2 = 50,5; soma = 100 × 50,5 = 5 050.'},
      {question:'O número 50 pertence à sequência aₙ = 3n − 1?',options:['Sim, para n = 17','Sim, para n = 16','Não, pois 3n = 51 não é inteiro','Não, pois a sequência só tem ímpares','Só se n for par'],answer:0,explanation:'3n − 1 = 50 implica 3n = 51 e n = 17, um natural; portanto 50 é o 17º termo.'},
      {question:'Qual sequência é definida por recorrência?',options:['aₙ = 2n + 1','aₙ = n²','aₙ = aₙ₋₁ + 4, com a₁ = 3','aₙ = n(n + 1)/2','aₙ = 5n'],answer:2,explanation:'A recorrência define cada termo a partir dos anteriores; as demais são fórmulas explícitas em função de n.'},
      {question:'Em 3, 6, 11, 18, 27, …, as diferenças entre termos consecutivos são:',options:['constantes e iguais a 3','3, 5, 7, 9','multiplicadas por 2','sempre ímpares e decrescentes','iguais aos termos anteriores'],answer:1,explanation:'6 − 3 = 3, 11 − 6 = 5, 18 − 11 = 7 e 27 − 18 = 9: as diferenças crescem de 2 em 2.'}
    ]
  },
  'matematica::Sequências e Progressões::Progressão Aritmética': {
    intro: 'Na progressão aritmética, cada termo é o anterior mais uma razão constante. Domine o termo geral, a soma dos termos e a interpolação de meios.',
    article: `
      <section id="definicao"><h2>Definição e termo geral</h2>
      <p>Uma progressão aritmética (PA) é uma sequência em que a diferença entre cada termo e o anterior é constante. Essa diferença é a razão r. Em 3, 7, 11, 15, …, a razão é 4.</p>
      <p>O termo geral é aₙ = a₁ + (n − 1) · r. Com a₁ = 3 e r = 4, o 10º termo é 3 + 9 × 4 = 39. O fator (n − 1) aparece porque do primeiro ao n-ésimo termo aplicamos a razão n − 1 vezes.</p>
      <p>A PA é crescente quando r &gt; 0, decrescente quando r &lt; 0 e constante quando r = 0. Em uma PA, o termo médio entre dois termos equidistantes é a média aritmética deles: em 3, 7, 11, 15, 19, o termo central é 11 = (3 + 19)/2.</p>
      <figure class="visual-block"><figcaption>Fórmulas essenciais</figcaption><p>Termo geral: aₙ = a₁ + (n − 1)r</p><p>Soma: Sₙ = n(a₁ + aₙ) ÷ 2</p><p>a₁ = 3 e r = 4 → a₁₀ = 39</p><p>S₁₀ = 10 × (3 + 39) ÷ 2 = 210</p></figure></section>
      <section id="soma"><h2>Soma dos termos</h2>
      <p>A soma dos n primeiros termos é Sₙ = n(a₁ + aₙ)/2: a média entre o primeiro e o último multiplicada pela quantidade de termos. Para a PA 3, 7, 11, …, com 10 termos, S₁₀ = 10 × (3 + 39)/2 = 210.</p>
      <p>A fórmula funciona porque os extremos se compensam: 3 + 39 = 42, 7 + 35 = 42, e assim por diante. Cada par soma o mesmo valor, e há metade da quantidade de termos em pares.</p>
      <p>Para usar a soma, é preciso saber quantos termos existem. Se a PA vai de a₁ a aₙ, o número de termos sai do termo geral: n = (aₙ − a₁)/r + 1. De 5 a 65 com razão 4, n = (65 − 5)/4 + 1 = 16.</p></section>
      <section id="interpolacao"><h2>Interpolação e problemas com PA</h2>
      <p>Interpolar meios aritméticos é inserir números entre dois extremos mantendo a razão. Entre 2 e 22 com 4 meios, a sequência tem 6 termos; a razão é (22 − 2)/5 = 4 e os meios são 6, 10, 14, 18.</p>
      <p>Em problemas de contagem com PA, como cadeiras em fileiras que aumentam 3 por fileira, o total é a soma da PA. Com 10 fileiras, primeira com 20 cadeiras e razão 3, o último termo é 20 + 9 × 3 = 47 e o total é 10 × (20 + 47)/2 = 335.</p>
      <div class="lesson-note"><strong>PA e função do primeiro grau</strong><p>O termo geral aₙ = a₁ + (n − 1)r é uma função afim em n, com coeficiente angular r. Por isso o gráfico dos termos de uma PA é formado por pontos alinhados, e o crescimento é constante em valor absoluto.</p></div></section>
      <section id="aplicacao"><h2>Resolvendo com PA</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em uma PA, a₅ = 17 e a₁₂ = 38. Determine a razão, o primeiro termo e a soma dos 12 primeiros termos.</h3><ol><li>a₁₂ − a₅ = (12 − 5)r → 21 = 7r → r = 3.</li><li>a₁ = a₅ − 4r = 17 − 12 = 5.</li><li>a₁₂ = 38 já é conhecido; S₁₂ = 12 × (5 + 38)/2 = 6 × 43 = 258.</li><li>Conferência: 5, 8, 11, 14, 17, …, 38 — o 5º termo é 17 e o 12º é 38.</li></ol><p>Comparar dois termos quaisquer dá a razão pela diferença das posições: aₘ − aₙ = (m − n)r. Esse atalho dispensa descobrir a₁ primeiro.</p></div>
      <p>Se a pergunta fosse o número de termos até passar de 100, resolveríamos 5 + (n − 1) × 3 &gt; 100, obtendo n &gt; 32,67, ou seja, n = 33. Inequações com PA aparecem em problemas de metas e limites.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>PA tem razão constante: aₙ = a₁ + (n − 1)r. A soma é n(a₁ + aₙ)/2. Para interpolar, divida a diferença pelo número de intervalos.</p></section>`,
    review: `<h2>Revisão · progressão aritmética</h2><ul><li>Razão r = aₙ₊₁ − aₙ, constante.</li><li>Termo geral: aₙ = a₁ + (n − 1)r.</li><li>Soma: Sₙ = n(a₁ + aₙ)/2.</li><li>Número de termos: n = (aₙ − a₁)/r + 1.</li><li>aₘ − aₙ = (m − n)r.</li></ul><p><strong>Teste rápido:</strong> a₁ = 3 e r = 4 → a₁₀ = 39 e S₁₀ = 210.</p>`,
    questions: [
      {question:'Em uma PA com a₁ = 3 e r = 4, o 10º termo é:',options:['37','39','40','43','44'],answer:1,explanation:'a₁₀ = 3 + (10 − 1) × 4 = 3 + 36 = 39.'},
      {question:'A soma dos 10 primeiros termos dessa PA é:',options:['195','200','210','220','230'],answer:2,explanation:'S₁₀ = 10 × (3 + 39) ÷ 2 = 10 × 42 ÷ 2 = 210.'},
      {question:'Entre 2 e 22, inserindo 4 meios aritméticos, a razão é:',options:['3','4','5','6','20'],answer:1,explanation:'Com 6 termos ao todo, há 5 intervalos: r = (22 − 2) ÷ 5 = 4. A sequência é 2, 6, 10, 14, 18, 22.'},
      {question:'Uma PA tem a₅ = 17 e a₁₂ = 38. A razão é:',options:['2','3','4','5','7'],answer:1,explanation:'a₁₂ − a₅ = 21 em 7 posições de diferença, então r = 21 ÷ 7 = 3.'},
      {question:'Em uma PA de 16 termos, se a₁ = 5 e r = 4, o último termo é:',options:['60','64','65','69','72'],answer:2,explanation:'a₁₆ = 5 + 15 × 4 = 65.'}
    ]
  },
  'matematica::Sequências e Progressões::Sequências Lógicas': {
    intro: 'Sequências lógicas testam a capacidade de reconhecer padrões: somas que crescem, multiplicações, quadrados, letras e figuras. Aprenda a investigar antes de responder.',
    article: `
      <section id="estrategia"><h2>Como investigar um padrão</h2>
      <p>Diante de uma sequência, calcule primeiro as diferenças entre termos consecutivos. Se forem constantes, é uma PA. Se formarem uma sequência simples, o padrão é de segunda ordem. Se as diferenças não ajudarem, teste as razões entre termos consecutivos: constantes indicam uma PG.</p>
      <p>Quando nenhuma das duas funciona, procure famílias conhecidas: quadrados (1, 4, 9, 16), cubos (1, 8, 27), números primos (2, 3, 5, 7, 11), fatoriais (1, 2, 6, 24) ou Fibonacci (1, 1, 2, 3, 5, 8).</p>
      <p>Também existem padrões alternados, em que posições pares e ímpares seguem leis diferentes: 2, 10, 4, 20, 6, 30, … — os ímpares crescem de 2 em 2 e os pares, de 10 em 10.</p>
      <figure class="visual-block"><figcaption>Roteiro de investigação</figcaption><p>1. Diferenças constantes? → PA</p><p>2. Razões constantes? → PG</p><p>3. Diferenças em padrão? → segunda ordem</p><p>4. Famílias: quadrados, primos, fatorial, Fibonacci</p></figure></section>
      <section id="tipos"><h2>Padrões que aparecem em provas</h2>
      <p><strong>Soma crescente:</strong> 3, 6, 11, 18, 27, … recebe +3, +5, +7, +9, então o próximo é 38. <strong>Produto constante:</strong> 2, 6, 18, 54 dobra a cada passo (×3), com próximo termo 162.</p>
      <p><strong>Quadrados com ajuste:</strong> 2, 5, 10, 17, 26 são n² + 1, logo o próximo é 37. <strong>Alternância de sinal:</strong> 1, −4, 9, −16 é (−1)^(n+1) · n², com próximo termo 25.</p>
      <p><strong>Letras:</strong> A, C, E, G, … avança duas posições no alfabeto; o próximo é I. Contar as posições (A = 1, B = 2, …) transforma letras em números e revela o padrão numérico.</p>
      <div class="lesson-note"><strong>Padrões em figuras</strong><p>Em sequências de figuras, conte elementos: palitos, bolinhas, lados. Uma escada que cresce um degrau por figura segue PA no número de palitos; um quadrado que cresce em moldura segue padrão quadrático. Sempre conte antes de “ver”.</p></div></section>
      <section id="cuidados"><h2>Cuidados ao concluir</h2>
      <p>Qualquer lista finita pode ser continuada de infinitas maneiras. A resposta esperada em uma prova é a que usa o padrão mais simples e consistente com todos os termos dados — não apenas com os dois últimos.</p>
      <p>Verifique o padrão contra todos os termos. Se você propõe “somar 3”, confira se isso vale do primeiro ao último par; um padrão que falha em um par está errado.</p>
      <p>Também desconfie de padrões que exigem operações diferentes e arbitrárias a cada passo. Sequências de prova costumam ter uma única ideia geradora.</p></section>
      <section id="aplicacao"><h2>Resolvendo sequências</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Determine o próximo termo de 1, 4, 9, 16, 25, … e de 2, 6, 12, 20, 30, …</h3><ol><li>Primeira sequência: 1, 4, 9, 16, 25 são os quadrados 1², 2², 3², 4², 5²; o próximo é 6² = 36.</li><li>Segunda sequência: as diferenças são 4, 6, 8, 10; a próxima diferença é 12, então o termo seguinte é 30 + 12 = 42.</li><li>Outro caminho para a segunda: 2 = 1 × 2, 6 = 2 × 3, 12 = 3 × 4, 20 = 4 × 5, 30 = 5 × 6; o próximo é 6 × 7 = 42.</li></ol><p>Os dois raciocínios chegam ao mesmo resultado, o que dá confiança na resposta. Quando dois caminhos independentes concordam, a chance de erro cai muito.</p></div>
      <p>Em 1, 1, 2, 3, 5, 8, 13, … cada termo é a soma dos dois anteriores: o próximo é 21, padrão da sequência de Fibonacci. Já em 2, 3, 5, 7, 11, 13, … os termos são primos consecutivos, e o próximo é 17.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Teste diferenças, depois razões, depois famílias conhecidas. Confira o padrão em todos os pares. Dois caminhos que concordam aumentam a confiança na resposta.</p></section>`,
    review: `<h2>Revisão · sequências lógicas</h2><ul><li>Comece pelas diferenças; se não houver padrão, teste as razões.</li><li>Famílias: quadrados, cubos, primos, fatoriais, Fibonacci.</li><li>Padrões alternados separam posições pares e ímpares.</li><li>Confira o padrão em todos os pares, não só nos últimos.</li><li>Dois caminhos independentes que concordam reforçam a resposta.</li></ul><p><strong>Teste rápido:</strong> 3, 6, 11, 18, 27 → 38; 1, 4, 9, 16, 25 → 36.</p>`,
    questions: [
      {question:'O próximo termo de 1, 4, 9, 16, 25, … é:',options:['30','32','36','40','49'],answer:2,explanation:'São os quadrados dos naturais (1², 2², 3², 4², 5²); o próximo é 6² = 36.'},
      {question:'O próximo termo de 2, 6, 12, 20, 30, … é:',options:['36','40','42','44','48'],answer:2,explanation:'As diferenças são 4, 6, 8, 10 e a próxima é 12: 30 + 12 = 42. Também vale n(n + 1): 6 × 7 = 42.'},
      {question:'O próximo termo de 3, 6, 11, 18, 27, … é:',options:['34','36','38','40','42'],answer:2,explanation:'As diferenças são 3, 5, 7, 9; a próxima é 11, então 27 + 11 = 38.'},
      {question:'Na sequência 1, 1, 2, 3, 5, 8, 13, …, o próximo termo é:',options:['18','20','21','24','26'],answer:2,explanation:'Cada termo é a soma dos dois anteriores: 8 + 13 = 21 (Fibonacci).'},
      {question:'Em 2, 10, 4, 20, 6, 30, …, o padrão é:',options:['somar 8 sempre','posições ímpares crescem 2 e pares crescem 10','multiplicar por 2','quadrados dos naturais','números primos'],answer:1,explanation:'Os termos das posições ímpares são 2, 4, 6 (PA de razão 2) e os das pares, 10, 20, 30 (PA de razão 10).'}
    ]
  },
  'matematica::Sequências e Progressões::Sequência de Fibonacci': {
    intro: 'Na sequência de Fibonacci, cada termo é a soma dos dois anteriores. Ela aparece em plantas, na arte e em problemas de contagem — e gera a razão áurea.',
    article: `
      <section id="definicao"><h2>A regra e os primeiros termos</h2>
      <p>A sequência de Fibonacci começa com 1, 1 e, a partir do terceiro termo, cada número é a soma dos dois anteriores: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, …</p>
      <p>Formalmente, F₁ = 1, F₂ = 1 e Fₙ = Fₙ₋₁ + Fₙ₋₂ para n ≥ 3. É a mais famosa sequência definida por recorrência de segunda ordem: depende de dois termos anteriores, e não de um só.</p>
      <figure class="visual-block"><figcaption>Fibonacci em crescendo</figcaption><p>1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144</p><p>Cada termo = soma dos dois anteriores</p><p>F₁₀ = 55; F₁₂ = 144</p><p>Fₙ₊₁ ÷ Fₙ se aproxima de 1,618…</p></figure>
      <p>Para obter termos distantes, não existe uma fórmula elementar com potências simples; o caminho é somar sucessivamente. Em prova, isso significa que a sequência é usada para poucos termos ou para reconhecer o padrão.</p></section>
      <section id="aurea"><h2>A razão áurea</h2>
      <p>Dividindo cada termo pelo anterior, os resultados se aproximam de 1,618…: 8/5 = 1,6; 13/8 = 1,625; 21/13 ≈ 1,615; 34/21 ≈ 1,619. Esse número é a razão áurea, representada por φ.</p>
      <p>A razão áurea aparece em retângulos considerados harmoniosos, em proporções de obras de arte e em espirais da natureza. A ligação com Fibonacci é matemática: o limite da razão entre termos consecutivos é exatamente φ = (1 + √5)/2.</p>
      <p>Apesar do misticismo em torno do tema, o fato verificável é a convergência numérica; afirmações sobre “tudo na natureza seguir Fibonacci” costumam ser exageradas.</p></section>
      <section id="natureza"><h2>Onde ela aparece</h2>
      <p>O exemplo clássico é a reprodução de coelhos: um casal gera um novo casal por mês, que passa a se reproduzir após um mês. O número de casais a cada mês segue 1, 1, 2, 3, 5, 8, …</p>
      <p>Em plantas, o número de pétalas de várias espécies é um termo de Fibonacci (3, 5, 8, 13, 21). As sementes do girassol se organizam em espirais cujas contagens costumam ser termos consecutivos da sequência.</p>
      <div class="lesson-note"><strong>Contagem, não mística</strong><p>Em problemas de prova, Fibonacci aparece como regra de contagem: número de formas de subir uma escada de 1 ou 2 degraus por vez, número de sequências de moedas sem duas caras seguidas. Reconheça a recorrência e some.</p></div></section>
      <section id="aplicacao"><h2>Resolvendo com Fibonacci</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma escada tem 6 degraus e a pessoa pode subir 1 ou 2 degraus por vez. De quantas maneiras ela pode chegar ao topo?</h3><ol><li>Seja f(n) o número de maneiras de subir n degraus.</li><li>O último passo é de 1 degrau (vindo de n − 1) ou de 2 degraus (vindo de n − 2): f(n) = f(n − 1) + f(n − 2).</li><li>Casos iniciais: f(1) = 1 e f(2) = 2.</li><li>Calculando: f(3) = 3, f(4) = 5, f(5) = 8, f(6) = 13.</li></ol><p>São 13 maneiras. A recorrência é a de Fibonacci deslocada em uma posição, porque os casos iniciais são 1 e 2 em vez de 1 e 1.</p></div>
      <p>O mesmo raciocínio resolve o número de formas de cobrir uma faixa 2 × n com dominós de 2 × 1, e o número de sequências de caras e coroas sem duas caras consecutivas.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Fibonacci: F₁ = F₂ = 1 e Fₙ = Fₙ₋₁ + Fₙ₋₂. A razão entre termos consecutivos tende a 1,618. Muitos problemas de contagem com “1 ou 2 passos” geram a mesma recorrência.</p></section>`,
    review: `<h2>Revisão · sequência de Fibonacci</h2><ul><li>1, 1, 2, 3, 5, 8, 13, 21, 34, 55, …</li><li>Cada termo é a soma dos dois anteriores.</li><li>É uma recorrência de segunda ordem.</li><li>A razão entre termos consecutivos tende a 1,618 (φ).</li><li>Problemas de “1 ou 2 passos” geram a mesma recorrência.</li></ul><p><strong>Teste rápido:</strong> F₁₀ = 55 e uma escada de 6 degraus tem 13 formas de subida.</p>`,
    questions: [
      {question:'Os dois próximos termos de 1, 1, 2, 3, 5, 8, … são:',options:['10 e 12','13 e 21','12 e 17','11 e 14','16 e 24'],answer:1,explanation:'Cada termo é a soma dos dois anteriores: 5 + 8 = 13 e 8 + 13 = 21.'},
      {question:'O 10º termo da sequência de Fibonacci (F₁ = 1) é:',options:['34','55','89','44','60'],answer:1,explanation:'1, 1, 2, 3, 5, 8, 13, 21, 34, 55: o 10º termo é 55.'},
      {question:'A razão entre termos consecutivos de Fibonacci tende a:',options:['1','2','1,5','1,618','3,14'],answer:3,explanation:'A razão converge para a razão áurea, φ ≈ 1,618, também igual a (1 + √5)/2.'},
      {question:'De quantas maneiras uma pessoa pode subir uma escada de 5 degraus, dando passos de 1 ou 2 degraus?',options:['5','6','8','13','10'],answer:2,explanation:'f(1) = 1, f(2) = 2, f(3) = 3, f(4) = 5, f(5) = 8. São 8 maneiras.'},
      {question:'Em Fibonacci, o número de casais de coelhos do 6º mês, começando com 1 casal no 1º mês, é:',options:['5','8','13','6','10'],answer:1,explanation:'A contagem segue 1, 1, 2, 3, 5, 8: no 6º mês há 8 casais.'}
    ]
  },
  'matematica::Sequências e Progressões::Progressão Geométrica': {
    intro: 'Na progressão geométrica, cada termo é o anterior multiplicado por uma razão. Aprenda o termo geral, a soma dos termos e a soma infinita — base dos juros compostos e do decaimento.',
    article: `
      <section id="definicao"><h2>Definição e termo geral</h2>
      <p>Uma progressão geométrica (PG) é uma sequência em que cada termo é o anterior multiplicado por um número constante, a razão q. Em 2, 6, 18, 54, …, a razão é 3; em 80, 40, 20, 10, …, a razão é 1/2.</p>
      <p>O termo geral é aₙ = a₁ · q^(n − 1). Com a₁ = 2 e q = 3, o 5º termo é 2 × 3⁴ = 162. O crescimento é rápido: em poucos passos os valores se tornam muito grandes (ou muito pequenos, se 0 &lt; q &lt; 1).</p>
      <p>A PG é crescente quando q &gt; 1 e a₁ &gt; 0, decrescente quando 0 &lt; q &lt; 1, constante quando q = 1 e alternada quando q &lt; 0 — nesse caso, os sinais se alternam.</p>
      <figure class="visual-block"><figcaption>Fórmulas da PG</figcaption><p>Termo geral: aₙ = a₁ · q^(n − 1)</p><p>Soma finita: Sₙ = a₁(qⁿ − 1) ÷ (q − 1), com q ≠ 1</p><p>Soma infinita: S = a₁ ÷ (1 − q), com |q| &lt; 1</p><p>2, 6, 18, 54: a₅ = 162 e S₅ = 242</p></figure></section>
      <section id="soma"><h2>Soma dos termos</h2>
      <p>A soma dos n primeiros termos é Sₙ = a₁(qⁿ − 1)/(q − 1) para q ≠ 1. Em 2, 6, 18, 54, 162, a soma é 2(3⁵ − 1)/(3 − 1) = 2 × 242/2 = 242.</p>
      <p>Quando |q| &lt; 1 e a progressão é infinita, a soma converge: S = a₁/(1 − q). A sequência 1, 1/2, 1/4, 1/8, … soma 1/(1 − 1/2) = 2 — um resultado que surpreende, mas é exato, pois as parcelas ficam cada vez menores.</p>
      <p>Se |q| ≥ 1, a soma infinita não converge: os termos não tendem a zero e a soma cresce sem limite.</p></section>
      <section id="aplicacoes"><h2>Aplicações: juros, decaimento e população</h2>
      <p>Juros compostos são uma PG: um capital de R$ 1 000 a 10% ao mês forma 1 000; 1 100; 1 210; 1 331, com razão 1,10. O montante após n meses é 1 000 × 1,10ⁿ.</p>
      <p>O decaimento radioativo segue o mesmo modelo com razão menor que 1. Uma substância com meia-vida de 5 horas tem, após 20 horas, quatro meias-vidas; se havia 80 mg, restam 80 ÷ 2⁴ = 5 mg — o mesmo que 80 × (1/2)⁴.</p>
      <div class="lesson-note"><strong>PG e função exponencial</strong><p>O termo geral aₙ = a₁ · q^(n − 1) é exponencial em n. Por isso o gráfico dos termos de uma PG fica sobre uma curva exponencial, e não sobre uma reta como na PA. Comparar PA e PG ajuda a decidir qual modelo descreve um crescimento.</p></div></section>
      <section id="aplicacao"><h2>Resolvendo com PG</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em uma PG, a₁ = 3 e q = 2. Calcule o 6º termo e a soma dos 6 primeiros termos.</h3><ol><li>a₆ = 3 × 2⁵ = 3 × 32 = 96.</li><li>S₆ = 3(2⁶ − 1)/(2 − 1) = 3 × 63 = 189.</li><li>Conferência somando: 3 + 6 + 12 + 24 + 48 + 96 = 189.</li></ol><p>A soma cresce muito mais rápido que a de uma PA: com a mesma quantidade de termos, a PG soma 189 contra 63 de uma PA de razão 3 começando em 3.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Uma bola cai de 8 m e, a cada quique, atinge 1/2 da altura anterior. Qual é a soma das alturas de todos os quiques?</h3><ol><li>As alturas formam uma PG: 4, 2, 1, 0,5, … com q = 1/2.</li><li>Como |q| &lt; 1, a soma infinita é a₁/(1 − q) = 4/(1 − 1/2) = 8.</li><li>A soma das alturas é 8 m.</li></ol></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>PG tem razão multiplicativa: aₙ = a₁ · q^(n − 1). Soma finita: a₁(qⁿ − 1)/(q − 1). Soma infinita existe quando |q| &lt; 1 e vale a₁/(1 − q). Juros compostos e decaimento são PGs.</p></section>`,
    review: `<h2>Revisão · progressão geométrica</h2><ul><li>Razão q = aₙ₊₁ ÷ aₙ, constante.</li><li>Termo geral: aₙ = a₁ · q^(n − 1).</li><li>Soma finita: Sₙ = a₁(qⁿ − 1)/(q − 1), com q ≠ 1.</li><li>Soma infinita: S = a₁/(1 − q), se |q| &lt; 1.</li><li>Juros compostos, meia-vida e crescimento populacional são PGs.</li></ul><p><strong>Teste rápido:</strong> a₁ = 2 e q = 3 → a₅ = 162 e S₅ = 242; 1 + 1/2 + 1/4 + … = 2.</p>`,
    questions: [
      {question:'Em uma PG com a₁ = 2 e q = 3, o 5º termo é:',options:['48','54','96','162','243'],answer:3,explanation:'a₅ = 2 × 3⁴ = 2 × 81 = 162.'},
      {question:'A soma dos 5 primeiros termos dessa PG é:',options:['162','200','242','240','300'],answer:2,explanation:'S₅ = 2(3⁵ − 1)/(3 − 1) = 2 × 242/2 = 242. Conferindo: 2 + 6 + 18 + 54 + 162 = 242.'},
      {question:'A soma infinita 1 + 1/2 + 1/4 + 1/8 + … é:',options:['1,5','1,75','2','infinito','não existe'],answer:2,explanation:'É uma PG com a₁ = 1 e q = 1/2. S = 1/(1 − 1/2) = 2.'},
      {question:'Uma substância com meia-vida de 5 horas tem 80 mg inicialmente. Após 20 horas restam:',options:['20 mg','10 mg','5 mg','2,5 mg','0 mg'],answer:2,explanation:'20 horas correspondem a 4 meias-vidas: 80 ÷ 2⁴ = 80 ÷ 16 = 5 mg.'},
      {question:'Qual sequência é uma progressão geométrica?',options:['3, 7, 11, 15','2, 6, 18, 54','1, 4, 9, 16','5, 5, 6, 7','2, 3, 5, 7'],answer:1,explanation:'Cada termo é o anterior multiplicado por 3, o que caracteriza a PG. As demais são PA, quadrados ou primos.'}
    ]
  }
};
