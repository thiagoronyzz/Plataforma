// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaCombinatoria = {
  'matematica::Análise Combinatória::Princípio Fundamental da Contagem': {
    intro: 'Contar sem listar é o objetivo da análise combinatória. O princípio multiplicativo resolve desde senhas até cardápios e placas de automóvel.',
    article: `
      <section id="principio"><h2>O princípio multiplicativo</h2>
      <p>Se uma decisão pode ser tomada em m modos e, para cada um deles, outra decisão pode ser tomada de n modos, então as duas juntas admitem m · n possibilidades.</p>
      <p>Com 3 camisetas e 4 calças, há 12 combinações de roupa. O raciocínio se estende a qualquer número de etapas: basta multiplicar as possibilidades de cada uma.</p>
      <figure class="visual-block"><figcaption>Exemplos rápidos</figcaption><p>Senha de 4 dígitos: 10⁴ = 10 000</p><p>Camiseta (3) e calça (4): 12</p><p>Cardápio com 5 entradas e 6 pratos: 30</p><p>Placa com 3 letras e 4 algarismos: 26³ · 10⁴</p></figure></section>
      <section id="restricoes"><h2>Quando há restrições</h2>
      <p>Se a repetição não é permitida, as opções diminuem a cada etapa. Uma senha de 4 dígitos distintos tem 10 · 9 · 8 · 7 = 5 040 possibilidades.</p>
      <p>Se o primeiro dígito não pode ser zero, começamos com 9 opções: 9 · 9 · 8 · 7 para quatro dígitos distintos.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma lanchonete oferece 4 tipos de pão, 5 recheios e 3 bebidas. Quantos pedidos diferentes podem ser montados escolhendo um de cada?</h3>
      <p>Pelo princípio multiplicativo: 4 · 5 · 3 = 60 pedidos diferentes.</p>
      <p>Se o cliente pode ou não escolher bebida, há 2 possibilidades para essa etapa: 4 · 5 · (3 + 1) = 80.</p></div></section>
      <section id="soma"><h2>Princípio aditivo</h2>
      <p>Quando as alternativas são exclusivas (“ou”), somamos. Para ir de uma cidade a outra, com 3 rotas de ônibus ou 2 de trem, há 3 + 2 = 5 opções.</p>
      <p>Na dúvida entre somar e multiplicar, pergunte: as etapas ocorrem em sequência (multiplica) ou são alternativas excludentes (soma)?</p>
      <div class="lesson-note"><strong>Cuidado com o “ou” inclusivo</strong><p>“Sorvete ou salada” pode significar apenas um dos dois. Em contagem, defina se as opções são exclusivas antes de decidir entre soma e produto.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Senhas, placas, códigos, combinações de roupas, cardápios e possibilidades de resposta em uma prova são problemas de contagem direta. É a base para permutações, arranjos e combinações.</p>      <section id="codigos"><h2>Códigos com restrições combinadas</h2>
      <p>Quantos números de três algarismos distintos são pares? O último algarismo deve ser par: 5 opções. O primeiro não pode ser zero nem repetir o último: 8 opções. O do meio: 8 opções. Total: 8 · 8 · 5 = 320.</p>
      <p>Placas no padrão Mercosul têm 3 letras e 1 algarismo, seguidos de 2 letras e 2 algarismos: 26³ · 10 · 26² · 10² ≈ 4,6 · 10⁸ combinações.</p>
      <p>O segredo é decompor o problema em etapas independentes e tratar cada restrição na etapa correspondente.</p></section>
</section>
    `,
    review: `<h2>Revisão · princípio fundamental da contagem</h2><ul><li>Etapas em sequência: multiplique as possibilidades.</li><li>Alternativas exclusivas: some.</li><li>Sem repetição, as opções diminuem a cada etapa.</li><li>Senha de 4 dígitos: 10⁴.</li><li>Defina as etapas antes de calcular.</li></ul><p><strong>Teste rápido:</strong> 4 pães, 5 recheios e 3 bebidas geram 60 pedidos.</p>`,
    questions: [
      {question:'Com 3 camisetas e 4 calças, o número de combinações é:',options:['7','10','12','24','64'],answer:2,explanation:'Pelo princípio multiplicativo: 3 · 4 = 12.'},
      {question:'Uma senha tem 4 dígitos, podendo repetir. O total de senhas é:',options:['40','1 000','5 040','10 000','40 000'],answer:3,explanation:'Cada dígito tem 10 opções: 10⁴ = 10 000.'},
      {question:'Uma senha de 4 dígitos distintos tem quantas possibilidades?',options:['5 040','10 000','720','360','2 520'],answer:0,explanation:'10 · 9 · 8 · 7 = 5 040, pois não se repete.'},
      {question:'Uma lanchonete tem 4 pães, 5 recheios e 3 bebidas. Escolhendo um de cada, há:',options:['12','20','60','80','120'],answer:2,explanation:'4 · 5 · 3 = 60 pedidos distintos.'},
      {question:'Para ir de A a B há 3 ônibus ou 2 trens. O número de opções é:',options:['6','5','3','2','1'],answer:1,explanation:'São alternativas exclusivas, então somamos: 3 + 2 = 5.'}
    ]
  },
  'matematica::Análise Combinatória::Permutação Simples': {
    intro: 'Permutar é trocar a ordem dos elementos. Quando todos entram no arranjo e a ordem importa, o número de possibilidades é o fatorial do total.',
    article: `
      <section id="fatorial"><h2>Fatorial</h2>
      <p>O fatorial de n, escrito n!, é o produto de todos os inteiros de 1 até n. Assim, 5! = 5 · 4 · 3 · 2 · 1 = 120. Convenciona-se 0! = 1 e 1! = 1.</p>
      <p>Os fatoriais crescem muito rápido: 10! = 3 628 800. Em provas, é comum simplificar razões de fatoriais em vez de calcular tudo.</p>
      <figure class="visual-block"><figcaption>Fatoriais frequentes</figcaption><p>3! = 6</p><p>4! = 24</p><p>5! = 120</p><p>6! = 720</p><p>7! = 5 040</p></figure></section>
      <section id="permutacao"><h2>Permutação simples</h2>
      <p>Permutação simples de n elementos distintos é qualquer ordenação deles: P(n) = n!. Cinco pessoas em fila podem se organizar de 5! = 120 maneiras.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>De quantas formas 4 livros diferentes podem ser dispostos em uma prateleira?</h3>
      <p>4! = 24 formas. Se dois deles devem ficar lado a lado, tratamos o par como um bloco: 3! · 2! = 12.</p>
      <p>Esse tipo de raciocínio — juntar elementos que devem estar juntos — é a chave para problemas com restrições.</p></div></section>
      <section id="simplificacao"><h2>Simplificar fatoriais</h2>
      <p>Em 8!/6!, escrevemos 8! = 8 · 7 · 6! e cancelamos: 8 · 7 = 56. Em (n + 1)!/n! = n + 1.</p>
      <p>Essa técnica evita números enormes e é frequentemente exigida em questões que pedem a razão entre contagens.</p></section>
      <section id="aplicacao"><h2>Quando usar</h2>
      <p>Use permutação quando todos os elementos entram no arranjo e a ordem importa: filas, anagramas sem repetição, ordenação de provas, disposição de livros.</p>
      <div class="lesson-note"><strong>Ordem importa?</strong><p>A pergunta decisiva é: trocar a ordem gera um resultado diferente? Se sim, é permutação ou arranjo; se não, é combinação.</p></div>      <section id="anagramas"><h2>Anagramas com condições</h2>
      <p>Anagrama é uma reorganização das letras. Com a palavra AMOR (4 letras distintas), há 4! = 24 anagramas; começando com vogal, fixamos A ou O: 2 · 3! = 12.</p>
      <p>Se a condição é “terminar com R”, fixamos R no fim e permutamos as outras três: 3! = 6.</p>
      <p>Condições do tipo “as vogais juntas” pedem bloco: tratamos as duas vogais como um elemento, permutamos os três elementos e multiplicamos pela ordem interna 2!.</p></section>
<p>Permutações também aparecem em probabilidade: a chance de uma ordem específica ocorrer em um sorteio de n elementos distintos é 1/n!. Com 5 pessoas sorteadas para 5 lugares numerados, a probabilidade de a ordem sorteada ser exatamente a esperada é 1/120.</p>
<p>Fatoriais também aparecem em probabilidade de coincidências: com 5 pessoas e 5 cadeiras numeradas, há 120 ordens possíveis e uma única correta para um sorteio específico. Comparar o número de casos favoráveis com o total é o mesmo raciocínio usado em todos os problemas de contagem.</p>
</section>
    `,
    review: `<h2>Revisão · permutação simples</h2><ul><li>n! é o produto de 1 até n; 0! = 1.</li><li>P(n) = n! para n elementos distintos.</li><li>5! = 120; 6! = 720.</li><li>Simplifique fatoriais antes de calcular.</li><li>Elementos que devem ficar juntos formam um bloco.</li></ul><p><strong>Teste rápido:</strong> 4 livros diferentes podem ser dispostos de 24 formas.</p>`,
    questions: [
      {question:'O valor de 5! é:',options:['25','60','120','240','720'],answer:2,explanation:'5! = 5 · 4 · 3 · 2 · 1 = 120.'},
      {question:'Cinco pessoas podem se organizar em uma fila de:',options:['25','60','120','240','3 125'],answer:2,explanation:'Permutação simples de 5 elementos: 5! = 120.'},
      {question:'O valor de 8!/6! é:',options:['2','14','48','56','112'],answer:3,explanation:'8!/6! = 8 · 7 = 56, cancelando 6!.'},
      {question:'Quatro livros diferentes, com dois que devem ficar juntos, podem ser dispostos de:',options:['6','12','18','24','48'],answer:1,explanation:'Tratando o par como bloco: 3! · 2! = 6 · 2 = 12.'},
      {question:'O valor de 0! é:',options:['0','1','2','indefinido','infinito'],answer:1,explanation:'Por convenção, 0! = 1, o que mantém a consistência das fórmulas de contagem.'}
    ]
  },
  'matematica::Análise Combinatória::Permutação com Repetição': {
    intro: 'Quando há elementos repetidos, contar todas as ordens superestima o resultado. A correção é dividir pelo fatorial das repetições — como nos anagramas.',
    article: `
      <section id="formula"><h2>A fórmula</h2>
      <p>O número de permutações de n elementos com repetições de a, b, c… é n!/(a! · b! · c!…). Cada grupo de elementos iguais gera a! ordens que não podem ser distinguidas.</p>
      <p>Nas letras de ARARA, há 5 letras com A repetido 3 vezes e R 2 vezes: 5!/(3! · 2!) = 120/12 = 10 anagramas.</p>
      <figure class="visual-block"><figcaption>Exemplos</figcaption><p>ARARA: 5!/(3!2!) = 10</p><p>BANANA: 6!/(3!2!) = 60</p><p>CASACA: 6!/(3!2!) = 60</p><p>Sem repetição: volta a ser n!</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Quantos anagramas tem a palavra ESCOLA?</h3>
      <p>Todas as letras são distintas, então é permutação simples: 6! = 720 anagramas.</p>
      <p>Já em ESCOLA com a letra O repetida duas vezes (ESCOLOA, por exemplo), o cálculo seria 6!/2! = 360.</p></div></section>
      <section id="cuidados"><h2>Cuidados na contagem</h2>
      <p>Identifique com precisão quais elementos se repetem. Repetir “duas vezes” significa dividir por 2!; “três vezes”, por 3! = 6.</p>
      <p>Se todos os elementos são distintos, não há divisão. Se todos são iguais, o resultado é 1 — como esperado pela fórmula.</p>
      <div class="lesson-note"><strong>Ordem das letras iguais não conta</strong><p>Trocar duas letras A de posição não cria um novo anagrama, pois o resultado visual é o mesmo. É exatamente isso que a divisão corrige.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Anagramas, senhas com caracteres repetidos, filas com pessoas idênticas (gêmeos tratados como indistinguíveis) e disposição de objetos iguais usam permutação com repetição.</p>      <section id="mississippi"><h2>Repetições múltiplas</h2>
      <p>Na palavra MISSISSIPI, são 11 letras com S repetido 4 vezes, I repetido 4 vezes e P repetido 2 vezes: 11!/(4! · 4! · 2!) = 34 650.</p>
      <p>Se a questão pede anagramas que começam com M, fixamos essa letra e aplicamos a fórmula às 10 restantes: 10!/(4! · 4! · 2!) = 3 150.</p>
      <p>Perceba que a divisão considera cada grupo de letras iguais separadamente; esquecer um dos denominadores é o erro mais comum.</p></section>
<p>Antes de aplicar a fórmula, conte as letras e agrupe as repetições. Em ARARA são 5 letras, com A três vezes e R duas vezes. Já em CASA são 4 letras, com A duas vezes: 4!/2! = 12 anagramas. Listar as letras e suas frequências evita esquecer um denominador.</p>
<p>Quando a palavra tem muitas letras, calcule os fatoriais aos poucos e simplifique antes de multiplicar. Em 7!/(2! · 2!), cancele um 2! com parte do 7! e obtenha 7 · 6 · 5 · 3 · 2 = 1 260. Trabalhar com números menores reduz erros de conta.</p>
</section>
    `,
    review: `<h2>Revisão · permutação com repetição</h2><ul><li>Fórmula: n!/(a! b! c!…).</li><li>Cada repetição gera permutações indistinguíveis.</li><li>ARARA: 10 anagramas.</li><li>BANANA: 60 anagramas.</li><li>Sem repetição, a fórmula reduz a n!.</li></ul><p><strong>Teste rápido:</strong> ESCOLA (letras distintas) tem 720 anagramas.</p>`,
    questions: [
      {question:'O número de anagramas da palavra ARARA é:',options:['5','10','20','60','120'],answer:1,explanation:'5!/(3! · 2!) = 120/12 = 10.'},
      {question:'O número de anagramas de BANANA é:',options:['30','60','120','720','360'],answer:1,explanation:'6!/(3! · 2!) = 720/12 = 60.'},
      {question:'Uma palavra tem 4 letras, com uma repetida duas vezes. O total de anagramas é:',options:['6','8','12','24','48'],answer:2,explanation:'4!/2! = 24/2 = 12.'},
      {question:'Se todos os elementos são distintos, a permutação com repetição coincide com:',options:['a combinação','o arranjo','a permutação simples','o princípio aditivo','o fatorial de 0'],answer:2,explanation:'Sem repetições, não há denominador e a fórmula se reduz a n!, a permutação simples.'},
      {question:'Quantos anagramas tem a palavra ESCOLA (todas as letras distintas)?',options:['120','360','720','1 440','5 040'],answer:2,explanation:'Permutação simples de 6 letras: 6! = 720.'}
    ]
  },
  'matematica::Análise Combinatória::Arranjo': {
    intro: 'Arranjo é escolher e ordenar parte dos elementos. Aparece em pódios, senhas e qualquer situação em que a ordem dos escolhidos importa.',
    article: `
      <section id="formula"><h2>A fórmula do arranjo</h2>
      <p>O arranjo de n elementos tomados p a p é A(n, p) = n!/(n − p)!, o que equivale a multiplicar p fatores decrescentes a partir de n.</p>
      <p>Em uma corrida com 8 atletas, o número de pódios possíveis (1º, 2º e 3º) é 8 · 7 · 6 = 336. A ordem importa: ouro, prata e bronze são posições distintas.</p>
      <figure class="visual-block"><figcaption>Arranjos frequentes</figcaption><p>A(5, 2) = 5 · 4 = 20</p><p>A(6, 3) = 6 · 5 · 4 = 120</p><p>A(8, 3) = 8 · 7 · 6 = 336</p><p>A(n, n) = n! (permutação)</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma empresa tem 10 candidatos para 3 cargos distintos (gerente, supervisor e analista).</h3>
      <p>Como os cargos são diferentes, a ordem importa: A(10, 3) = 10 · 9 · 8 = 720 formas.</p>
      <p>Se os três cargos fossem iguais, o número cairia para 120, pois cada trio seria contado 6 vezes (3!).</p></div></section>
      <section id="arranjo-permutacao"><h2>Arranjo e permutação</h2>
      <p>A permutação é o caso particular em que p = n: A(n, n) = n!. Já a combinação divide o arranjo por p!, pois ignora a ordem.</p>
      <p>Portanto, C(n, p) = A(n, p)/p!. Saber essa relação evita decorar duas fórmulas independentes.</p></section>
      <section id="aplicacao"><h2>Quando usar</h2>
      <p>Pódios, eleições para cargos distintos, senhas sem repetição e filas parciais são arranjos. A pergunta-chave continua sendo: a ordem dos escolhidos muda o resultado?</p>
      <div class="lesson-note"><strong>Escolher e ordenar</strong><p>Se depois de escolher ainda é preciso distribuir os escolhidos em posições diferentes, trata-se de arranjo, não de combinação.</p></div>      <section id="senhas"><h2>Senhas e filas parciais</h2>
      <p>Uma senha de 4 algarismos distintos é A(10, 4) = 5 040. Se o primeiro algarismo não pode ser zero, temos 9 · 9 · 8 · 7 = 4 536.</p>
      <p>Em uma fila de 5 lugares escolhidos entre 8 pessoas, a ordem importa: A(8, 5) = 8 · 7 · 6 · 5 · 4 = 6 720.</p>
      <p>Se duas pessoas devem ocupar as extremidades, fixamos: 2 escolhas para as pontas e A(6, 3) para o meio, total 240.</p></section>
<p>Quando a repetição é permitida, a contagem é n elevado a p: uma senha de 4 dígitos com repetição tem 10⁴ possibilidades, enquanto sem repetição tem A(10, 4) = 5 040. Identificar se a repetição é permitida muda o resultado por um fator enorme.</p>
<p>Uma boa checagem é comparar com a permutação: se p = n, o arranjo deve dar n!. A(6, 6) = 6! = 720. Se o resultado for menor que a combinação correspondente, houve troca de fórmulas, pois C(n, p) é sempre menor que A(n, p) para 1 &lt; p &lt; n.</p>
</section>
    `,
    review: `<h2>Revisão · arranjo</h2><ul><li>A(n, p) = n!/(n − p)!.</li><li>Multiplique p fatores decrescentes a partir de n.</li><li>A(8, 3) = 336.</li><li>A(n, n) = n!.</li><li>C(n, p) = A(n, p)/p!.</li></ul><p><strong>Teste rápido:</strong> 10 candidatos em 3 cargos distintos dão 720 possibilidades.</p>`,
    questions: [
      {question:'O valor de A(5, 2) é:',options:['10','20','25','60','120'],answer:1,explanation:'A(5, 2) = 5 · 4 = 20.'},
      {question:'Em uma corrida com 8 atletas, o número de pódios distintos é:',options:['56','112','168','336','512'],answer:3,explanation:'A(8, 3) = 8 · 7 · 6 = 336.'},
      {question:'Dez candidatos para 3 cargos distintos geram:',options:['120','240','360','720','1 000'],answer:3,explanation:'A(10, 3) = 10 · 9 · 8 = 720.'},
      {question:'A relação entre combinação e arranjo é:',options:['C = A · p!','C = A/p!','C = A + p!','C = A − p!','C = A^p'],answer:1,explanation:'A combinação ignora a ordem, então divide o arranjo pelo número de ordenações dos escolhidos: C(n,p) = A(n,p)/p!.'},
      {question:'A(4, 4) é igual a:',options:['4','12','16','24','256'],answer:3,explanation:'A(4, 4) = 4! = 24, o caso de permutação simples.'}
    ]
  },
  'matematica::Análise Combinatória::Combinação': {
    intro: 'Na combinação, a ordem não importa: escolher A e B é o mesmo que escolher B e A. É o modelo de comissões, apertos de mão e sorteios.',
    article: `
      <section id="formula"><h2>A fórmula da combinação</h2>
      <p>O número de combinações de n elementos tomados p a p é C(n, p) = n!/(p!(n − p)!), também escrito como “n escolhe p”.</p>
      <p>Em uma turma de 10 alunos, o número de comissões de 3 pessoas é C(10, 3) = 120. Diferentemente do arranjo, a ordem dos escolhidos não cria novas comissões.</p>
      <figure class="visual-block"><figcaption>Combinações frequentes</figcaption><p>C(5, 2) = 10</p><p>C(6, 3) = 20</p><p>C(10, 3) = 120</p><p>C(n, 0) = C(n, n) = 1</p><p>C(n, p) = C(n, n − p)</p></figure></section>
      <section id="simetria"><h2>Simetria das combinações</h2>
      <p>Vale C(n, p) = C(n, n − p). Escolher 2 entre 5 é o mesmo que deixar 3 de fora. Assim, C(8, 6) = C(8, 2) = 28, o que simplifica contas.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em um grupo de 6 pessoas, quantos apertos de mão ocorrem se todos se cumprimentarem uma vez?</h3>
      <p>Cada aperto envolve 2 pessoas e a ordem não importa: C(6, 2) = 15 apertos.</p>
      <p>Se cada pessoa cumprimentasse todas as outras com dois beijos, ainda seriam 15 encontros — o que muda é o gesto, não a contagem de pares.</p></div></section>
      <section id="comparacao"><h2>Combinação ou arranjo?</h2>
      <p>Se trocar a ordem dos escolhidos gera um resultado diferente, use arranjo. Se não, use combinação. Comissão, time e sorteio são combinações; pódio, senha e fila são arranjos.</p>
      <p>No mesmo grupo de 10 pessoas, escolher 3 para uma comissão dá 120; distribuí-las em 3 cargos distintos daria 720.</p>
      <div class="lesson-note"><strong>Divida pelo fatorial</strong><p>A combinação é o arranjo dividido por p!, pois cada grupo de p elementos pode ser ordenado de p! maneiras.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Escolha de comissões, sorteios da loteria, combinações de sabores, duplas em torneios e seleção de questões para uma prova são problemas de combinação.</p>      <section id="mistas"><h2>Escolhas mistas</h2>
      <p>Quando a seleção envolve grupos diferentes, multiplicam-se as combinações. De 5 meninos e 6 meninas, uma comissão com 2 meninos e 3 meninas é C(5, 2) · C(6, 3) = 10 · 20 = 200.</p>
      <p>Também é possível resolver equações com combinações: se C(n, 2) = 15, então n(n − 1)/2 = 15, o que dá n² − n − 30 = 0 e n = 6.</p>
      <p>Em problemas de “pelo menos”, use o complementar: comissões com pelo menos uma menina = total − comissões só de meninos.</p></section>
<p>Combinações também contam figuras: com 6 pontos, sem três alinhados, o número de triângulos é C(6, 3) = 20 e o de segmentos é C(6, 2) = 15. Já o número de diagonais de um polígono de n lados sai de C(n, 2) − n, descontando os lados.</p>
</section>
    `,
    review: `<h2>Revisão · combinação</h2><ul><li>C(n, p) = n!/(p!(n − p)!).</li><li>A ordem não importa.</li><li>C(10, 3) = 120.</li><li>C(n, p) = C(n, n − p).</li><li>C(n, p) = A(n, p)/p!.</li></ul><p><strong>Teste rápido:</strong> 6 pessoas se cumprimentando uma vez geram 15 apertos.</p>`,
    questions: [
      {question:'O valor de C(5, 2) é:',options:['5','10','20','25','60'],answer:1,explanation:'C(5, 2) = 5!/(2! · 3!) = 120/12 = 10.'},
      {question:'Em uma turma de 10 alunos, o número de comissões de 3 pessoas é:',options:['30','120','240','720','1 000'],answer:1,explanation:'C(10, 3) = 10!/(3! · 7!) = 120.'},
      {question:'Seis pessoas se cumprimentam uma vez cada par. O número de apertos é:',options:['6','12','15','30','36'],answer:2,explanation:'C(6, 2) = 15, pois a ordem não importa.'},
      {question:'O valor de C(8, 6) é:',options:['8','16','28','56','112'],answer:2,explanation:'Pela simetria, C(8, 6) = C(8, 2) = 28.'},
      {question:'Escolher 3 pessoas entre 10 para cargos distintos difere de formar uma comissão porque:',options:['o número de pessoas muda','a ordem importa nos cargos distintos','a comissão exige mais pessoas','o sorteio é sempre arranjo','não há diferença'],answer:1,explanation:'Cargos distintos tornam a ordem relevante (arranjo, 720); na comissão a ordem não importa (combinação, 120).'}
    ]
  },
  'matematica::Análise Combinatória::Permutação Circular': {
    intro: 'Em uma mesa redonda, girar todos os convidados não cria uma nova disposição. Por isso, a permutação circular tem uma fórmula própria.',
    article: `
      <section id="formula"><h2>A fórmula</h2>
      <p>O número de maneiras de dispor n elementos distintos em círculo é (n − 1)!. A razão é que, em um círculo, cada disposição pode ser girada n vezes sem mudar a posição relativa das pessoas.</p>
      <p>Cinco pessoas em uma mesa redonda podem se organizar de 4! = 24 maneiras. Em fila, seriam 120.</p>
      <figure class="visual-block"><figcaption>Comparação</figcaption><p>Fila de 5: 5! = 120</p><p>Círculo de 5: 4! = 24</p><p>Fila de 4: 24</p><p>Círculo de 4: 3! = 6</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>De quantas formas 8 pessoas podem se sentar em uma mesa redonda?</h3>
      <p>(8 − 1)! = 7! = 5 040 formas. Se uma pessoa específica deve ficar em determinado lugar, fixamos essa pessoa e permutamos as outras 7: 7! = 5 040 também nesse caso, pois fixar elimina a rotação.</p>
      <p>Se duas pessoas devem ficar juntas, tratamos o par como bloco: 7 elementos em círculo geram 6! disposições, e o par pode se ordenar de 2 maneiras: 6! · 2 = 1 440.</p></div></section>
      <section id="pulseiras"><h2>Pulseiras e colares</h2>
      <p>Em arranjos que podem ser virados (como pulseiras), cada disposição se repete também pela reflexão, então divide-se por 2: (n − 1)!/2.</p>
      <p>Com 4 contas distintas em uma pulseira, há 3!/2 = 3 arranjos essencialmente diferentes. Esse tipo de questão costuma vir com a informação de que virar a peça não cria novo arranjo.</p>
      <div class="lesson-note"><strong>Mesa redonda com lugares marcados</strong><p>Se os lugares são numerados ou identificados (cadeiras fixas), a rotação não é livre e voltamos à permutação simples.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Mesas de jantar, rodas de conversa, mesas de jogos, pulseiras e arranjos em círculos de dança são exemplos em que a posição relativa — e não a absoluta — define o arranjo.</p>      <section id="casais"><h2>Casais e alternância em círculo</h2>
      <p>Três casais em uma mesa redonda, com cada casal junto: tratamos cada casal como bloco, dando 3 blocos em círculo: (3 − 1)! = 2. Cada casal se ordena de 2 maneiras: 2 · 2³ = 16.</p>
      <p>Com 4 casais alternando homem e mulher, fixamos um homem para eliminar a rotação e alternamos: 3! · 4! = 144.</p>
      <p>Fixar um elemento é o truque padrão: ao eliminar a simetria de rotação, o problema vira uma permutação comum.</p></section>
<p>Fixar um elemento é a técnica mais segura: ao sentar uma pessoa em um lugar de referência, a rotação deixa de contar e o restante vira permutação simples. Em uma mesa com 6 lugares e 6 pessoas, fixamos uma e permutamos as outras cinco: 5! = 120, o mesmo que (6 − 1)!.</p>
</section>
    `,
    review: `<h2>Revisão · permutação circular</h2><ul><li>n elementos em círculo: (n − 1)!.</li><li>Girar todos não cria nova disposição.</li><li>5 pessoas em mesa redonda: 24 formas.</li><li>Pulseiras (com reflexão): (n − 1)!/2.</li><li>Lugares fixos: volta à permutação simples.</li></ul><p><strong>Teste rápido:</strong> 8 pessoas em mesa redonda: 7! = 5 040.</p>`,
    questions: [
      {question:'Cinco pessoas em uma mesa redonda podem se organizar de:',options:['5','24','60','120','720'],answer:1,explanation:'Permutação circular: (5 − 1)! = 4! = 24.'},
      {question:'Oito pessoas em uma mesa redonda geram:',options:['720','5 040','20 160','40 320','5 040 000'],answer:1,explanation:'(8 − 1)! = 7! = 5 040.'},
      {question:'A permutação circular de n elementos é dada por:',options:['n!','(n − 1)!','n!/2','(n + 1)!','n²'],answer:1,explanation:'Girar a mesa não altera a disposição, então dividimos n! por n, obtendo (n − 1)!.'},
      {question:'Quatro contas distintas em uma pulseira (que pode ser virada) geram:',options:['2','3','6','12','24'],answer:1,explanation:'(4 − 1)!/2 = 6/2 = 3 arranjos essencialmente diferentes.'},
      {question:'Em uma mesa redonda com lugares numerados, o número de disposições de 5 pessoas é:',options:['24','60','120','240','720'],answer:2,explanation:'Com lugares fixos não há rotação livre, então usamos permutação simples: 5! = 120.'}
    ]
  },
  'matematica::Análise Combinatória::Problemas com Restrições': {
    intro: 'Problemas reais raramente são livres: alguém deve ficar junto, outro não pode estar no meio, alguns lugares são fixos. Blocos, exclusões e casos são as ferramentas.',
    article: `
      <section id="blocos"><h2>Elementos que ficam juntos</h2>
      <p>Quando dois ou mais elementos devem ficar juntos, tratamos o grupo como um único bloco. Depois, permutamos internamente o bloco.</p>
      <p>Cinco pessoas em fila, com duas delas sempre juntas: o bloco e as outras três formam 4 elementos, então 4! · 2! = 48.</p>
      <figure class="visual-block"><figcaption>Estratégias</figcaption><p>Juntos: bloco + permutação interna</p><p>Separados: total − juntos</p><p>Posição fixa: fixe e permute o resto</p><p>Pelo menos um: total − nenhum</p></figure></section>
      <section id="separados"><h2>Elementos que não podem ficar juntos</h2>
      <p>O caminho mais eficiente é calcular o total e subtrair os casos em que eles ficam juntos. Com 5 pessoas, das quais 2 não podem estar lado a lado: 5! − 4! · 2! = 120 − 48 = 72.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>De quantas formas 4 meninos e 4 meninas podem se sentar em fila, alternando sexos?</h3>
      <p>Há dois padrões de alternância: começando com menino ou com menina. Em cada padrão, os meninos se permutam de 4! e as meninas de 4!. Total: 2 · 24 · 24 = 1 152.</p></div></section>
      <section id="casos"><h2>Separação em casos</h2>
      <p>Quando a restrição envolve “pelo menos” ou “no máximo”, divida em casos exclusivos e some. Quantos números de 3 algarismos distintos têm pelo menos um dígito par?</p>
      <p>Total de números de 3 algarismos distintos: 9 · 9 · 8 = 648. Sem nenhum par (só ímpares): 5 · 4 · 3 = 60. Logo, com pelo menos um par: 648 − 60 = 588.</p>
      <div class="lesson-note"><strong>Evite contar duas vezes</strong><p>Ao somar casos, garanta que sejam mutuamente exclusivos. Sobreposições inflam o resultado e são difíceis de perceber depois.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Escalas de trabalho com restrições, organização de eventos com lugares marcados, senhas com regras e distribuição de tarefas usam essas técnicas. Modelar bem as restrições é mais importante que dominar fórmulas.</p>      <section id="posicoes"><h2>Posições determinadas</h2>
      <p>Quando um elemento deve ocupar posição específica, fixe-o e permute os demais. Em uma fila de 6 pessoas com o presidente no meio (posição 3), restam 5! = 120 arranjos.</p>
      <p>Se dois elementos devem ficar em extremidades opostas, há 2 formas de distribuí-los e 4! para os demais: 48.</p>
      <p>Em círculo, a restrição “não juntos” também usa o complementar: total (n − 1)! menos os casos em que o par aparece junto.</p></section>
<p>Quando há mais de uma restrição, aplique-as em etapas e multiplique. Com 5 pessoas em fila, sendo que uma deve estar na primeira posição e outra na última, restam 3! = 6 arranjos para o meio. Se as duas puderem trocar de ponta, multiplicamos por 2, obtendo 12.</p>
</section>
    `,
    review: `<h2>Revisão · problemas com restrições</h2><ul><li>Juntos: trate como bloco e multiplique pela permutação interna.</li><li>Separados: total menos casos juntos.</li><li>Alternância: dois padrões, permutações internas.</li><li>“Pelo menos”: total menos o caso oposto.</li><li>Casos devem ser exclusivos.</li></ul><p><strong>Teste rápido:</strong> 5 pessoas com 2 juntas: 4! · 2! = 48.</p>`,
    questions: [
      {question:'Cinco pessoas em fila, com duas sempre juntas, geram:',options:['24','36','48','60','120'],answer:2,explanation:'Bloco de 2 mais 3 pessoas: 4! · 2! = 24 · 2 = 48.'},
      {question:'Cinco pessoas em fila, com duas que não podem ficar juntas, geram:',options:['48','60','72','96','120'],answer:2,explanation:'Total 120 menos os casos juntos (48): 120 − 48 = 72.'},
      {question:'Quatro meninos e quatro meninas alternando sexos geram:',options:['576','768','1 152','2 304','40 320'],answer:2,explanation:'Dois padrões × 4! × 4! = 2 · 24 · 24 = 1 152.'},
      {question:'Em uma fila de 4 pessoas, com uma delas obrigatoriamente na primeira posição, o número de arranjos é:',options:['6','12','18','24','48'],answer:0,explanation:'Fixando a primeira posição, restam 3 pessoas para permutar: 3! = 6.'},
      {question:'A técnica mais eficiente para “pelo menos um” costuma ser:',options:['somar todos os casos possíveis','subtrair do total o caso “nenhum”','multiplicar por 2','dividir por 2','ignorar a restrição'],answer:1,explanation:'Calcular o complementar (“nenhum”) e subtrair do total evita analisar muitos casos separadamente.'}
    ]
  }
};
