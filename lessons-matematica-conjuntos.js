// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaConjuntos = {
  'matematica::Contagem e Conjuntos::Conceito de Conjunto e Pertinência': {
    intro: 'Conjunto é uma coleção de elementos. Entenda a notação, a relação de pertinência, os subconjuntos e os conjuntos numéricos que aparecem em todo o curso.',
    article: `
      <section id="notacao"><h2>Notação e leitura</h2>
      <p>Um conjunto é uma coleção de objetos chamados elementos. Representamos por uma letra maiúscula, A = {1, 2, 3, 4}, e escrevemos os elementos entre chaves, separados por vírgula. A relação de pertinência indica se um elemento está no conjunto: 3 ∈ A lê-se “3 pertence a A”; 7 ∉ A, “7 não pertence a A”.</p>
      <p>A ordem dos elementos não altera o conjunto: {1, 2, 3} = {3, 1, 2}. Repetições também não contam duas vezes: {1, 1, 2} é o mesmo que {1, 2}. O que define um conjunto é quais elementos ele tem, e não como estão escritos.</p>
      <figure class="visual-block"><figcaption>Formas de representar</figcaption><p>Lista: A = {1, 2, 3, 4}</p><p>Propriedade: A = {x | x é par e 0 &lt; x &lt; 10}</p><p>Diagrama: círculo com os elementos dentro</p><p>Pertinência: 3 ∈ A e 7 ∉ A</p></figure>
      <p>Conjuntos podem ser definidos por uma propriedade em vez de uma lista. O conjunto dos números pares positivos menores que 10 é {2, 4, 6, 8}. A descrição por propriedade é útil quando a lista é longa ou infinita.</p></section>
      <section id="tipos"><h2>Conjunto vazio, unitário e universo</h2>
      <p>O <strong>conjunto vazio</strong>, indicado por ∅ ou { }, não tem elementos. O <strong>unitário</strong> tem exatamente um. O <strong>universo</strong> (U) é o conjunto de referência que contém todos os elementos considerados no problema — e sua escolha muda as respostas.</p>
      <p>Se o universo é o conjunto dos alunos de uma turma e A é o conjunto dos que praticam natação, o complementar de A em relação a U é o conjunto dos alunos que não praticam natação. Sem definir o universo, não há como falar de complementar.</p>
      <p>Dois conjuntos são <strong>iguais</strong> quando têm exatamente os mesmos elementos, independentemente da ordem. A é subconjunto de B (A ⊂ B) quando todo elemento de A também pertence a B. Pela definição, o conjunto vazio é subconjunto de qualquer conjunto.</p>
      <div class="lesson-note"><strong>Cuidado com a diferença</strong><p>Pertencer (∈) relaciona elemento e conjunto; estar contido (⊂) relaciona conjunto e conjunto. Dizer que 2 ∈ A está correto; dizer que {2} ∈ A só está correto se o próprio conjunto {2} for um dos elementos de A.</p></div></section>
      <section id="numericos"><h2>Conjuntos numéricos</h2>
      <p>Os conjuntos numéricos são encaixados: naturais ℕ = {0, 1, 2, 3, …}; inteiros ℤ incluem os negativos; racionais ℚ incluem frações e decimais exatos ou periódicos; irracionais 𝕀 reúnem números como √2 e π; reais ℝ são a união de racionais e irracionais.</p>
      <p>Assim, todo natural é inteiro, todo inteiro é racional e todo racional é real: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. Já −3 ∈ ℤ e ∉ ℕ; 0,333… ∈ ℚ; √2 ∈ ℝ e ∉ ℚ.</p>
      <p>Essa hierarquia aparece em questões de classificação e em intervalos. O intervalo [0, 5] é o conjunto dos reais entre 0 e 5, incluindo os extremos; (0, 5) exclui os dois; [0, 5) inclui apenas o 0.</p></section>
      <section id="aplicacao"><h2>Contando elementos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Considere A = {2, 4, 6, 8, 10} e B = {4, 6}. Quantos elementos tem cada conjunto? B é subconjunto de A? Quais elementos de A não estão em B?</h3><ol><li>A tem 5 elementos; B tem 2.</li><li>Todo elemento de B (4 e 6) está em A, logo B ⊂ A.</li><li>Os elementos de A que não estão em B são 2, 8 e 10.</li><li>Esse conjunto é a diferença A − B, com 3 elementos.</li></ol><p>O número de elementos é chamado de cardinalidade e é escrito n(A) = 5 e n(B) = 2. O conjunto das partes de B, formado por todos os seus subconjuntos, tem 2² = 4 elementos: ∅, {4}, {6} e {4, 6}.</p></div>
      <p>Para um conjunto com n elementos, o número de subconjuntos é 2ⁿ, pois cada elemento pode ou não estar presente. Esse resultado conecta conjuntos com análise combinatória e aparece em problemas de escolha.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Conjunto é coleção de elementos, sem ordem nem repetição. ∈ relaciona elemento e conjunto; ⊂ relaciona conjuntos. ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ e o conjunto de n elementos tem 2ⁿ subconjuntos.</p></section>`,
    review: `<h2>Revisão · conceito de conjunto</h2><ul><li>Elementos entre chaves, sem ordem nem repetição.</li><li>3 ∈ A indica pertinência; ∅ é o conjunto vazio.</li><li>A ⊂ B quando todo elemento de A está em B.</li><li>ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ; irracionais completam os reais.</li><li>Conjunto com n elementos tem 2ⁿ subconjuntos.</li></ul><p><strong>Teste rápido:</strong> {4, 6} ⊂ {2, 4, 6, 8, 10} e um conjunto de 3 elementos tem 8 subconjuntos.</p>`,
    questions: [
      {question:'Sendo A = {1, 2, 3, 4}, é correto afirmar que:',options:['3 ⊂ A','3 ∈ A e {3} ⊂ A','A ⊂ 3','{3} ∈ A sempre','7 ∈ A'],answer:1,explanation:'3 é elemento de A, então 3 ∈ A; o conjunto {3} está contido em A, logo {3} ⊂ A. Pertencer e estar contido são relações diferentes.'},
      {question:'O conjunto {1, 1, 2, 3, 3} é igual a:',options:['{1, 2, 3}','{1, 1, 2, 3, 3} com 5 elementos','{1, 3}','{2, 3}','conjunto vazio'],answer:0,explanation:'Repetições não criam novos elementos; o conjunto tem apenas 1, 2 e 3.'},
      {question:'Um conjunto com 4 elementos possui quantos subconjuntos?',options:['4','8','12','16','32'],answer:3,explanation:'O número de subconjuntos é 2ⁿ = 2⁴ = 16, incluindo o vazio e o próprio conjunto.'},
      {question:'Qual afirmação sobre conjuntos numéricos é verdadeira?',options:['todo inteiro é natural','todo racional é inteiro','todo natural é racional','√2 é racional','0,333… é irracional'],answer:2,explanation:'ℕ ⊂ ℚ, então todo natural é racional. Os inteiros negativos não são naturais e √2, assim como 0,333…, não são inteiros; 0,333… é racional (dízima periódica).'},
      {question:'O intervalo (0, 5] representa:',options:['os inteiros de 0 a 5','os reais maiores que 0 e menores ou iguais a 5','os reais de 0 a 5, incluindo o 0','apenas 0 e 5','os reais maiores que 5'],answer:1,explanation:'O parêntese em 0 exclui o zero; o colchete em 5 inclui o cinco. Assim, o intervalo começa depois do zero e termina no cinco, incluindo-o.'}
    ]
  },
  'matematica::Contagem e Conjuntos::Operações com Conjuntos': {
    intro: 'União, interseção, diferença e complementar combinam conjuntos. Domine as operações e a fórmula que conta elementos sem dupla contagem.',
    article: `
      <section id="uniao"><h2>União e interseção</h2>
      <p>A <strong>união</strong> A ∪ B reúne todos os elementos que pertencem a A, a B ou a ambos. A <strong>interseção</strong> A ∩ B reúne apenas os elementos comuns aos dois conjuntos.</p>
      <p>Com A = {1, 2, 3, 4} e B = {3, 4, 5}, a união é {1, 2, 3, 4, 5} e a interseção é {3, 4}. Quando A ∩ B = ∅, os conjuntos são chamados de disjuntos: não têm elemento em comum.</p>
      <figure class="visual-block"><figcaption>As quatro operações</figcaption><p>A ∪ B: tudo o que está em A ou em B</p><p>A ∩ B: o que está nos dois</p><p>A − B: o que está em A e não em B</p><p>Complementar: U − A</p></figure>
      <p>Na união, elementos repetidos aparecem uma única vez. Esse detalhe é decisivo na contagem de elementos: somar n(A) + n(B) conta duas vezes quem está na interseção.</p></section>
      <section id="diferenca"><h2>Diferença e complementar</h2>
      <p>A <strong>diferença</strong> A − B contém os elementos que estão em A mas não estão em B. Com os conjuntos anteriores, A − B = {1, 2} e B − A = {5}. Note que a diferença não é comutativa: os resultados são diferentes.</p>
      <p>O <strong>complementar</strong> de A em relação ao universo U é o conjunto dos elementos de U que não estão em A, escrito Aᶜ ou U − A. Se U = {1, 2, …, 10} e A = {1, 2, 3, 4}, então Aᶜ = {5, 6, 7, 8, 9, 10}.</p>
      <p>Propriedades úteis: A ∪ ∅ = A, A ∩ ∅ = ∅, A ∪ A = A, A ∩ A = A, e o complementar do complementar volta ao conjunto original. As leis de De Morgan relacionam união, interseção e complementar: (A ∪ B)ᶜ = Aᶜ ∩ Bᶜ e (A ∩ B)ᶜ = Aᶜ ∪ Bᶜ.</p>
      <div class="lesson-note"><strong>Contagem sem dupla contagem</strong><p>Para dois conjuntos finitos vale n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Com n(A) = 4, n(B) = 3 e interseção de 2 elementos, a união tem 5 elementos — e não 7.</p></div></section>
      <section id="tres"><h2>Três conjuntos</h2>
      <p>Com três conjuntos, a contagem fica n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A ∩ B) − n(A ∩ C) − n(B ∩ C) + n(A ∩ B ∩ C). As interseções duplas são subtraídas e a tripla é somada de volta, porque foi retirada três vezes e precisa aparecer uma.</p>
      <p>Em problemas com valores, é mais seguro desenhar o diagrama e preencher de dentro para fora: primeiro a interseção tripla, depois as duplas parciais e, por fim, as regiões exclusivas.</p>
      <p>Em provas, a fórmula e o diagrama devem concordar. Se a soma das regiões do diagrama não fecha com o total informado, há erro em algum valor parcial.</p></section>
      <section id="aplicacao"><h2>Resolvendo com operações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em uma turma de 35 alunos, 20 usam ônibus e 18 usam bicicleta; 8 usam os dois meios. Quantos não usam nenhum dos dois?</h3><ol><li>União: 20 + 18 − 8 = 30 alunos usam ao menos um meio.</li><li>Não usam nenhum: 35 − 30 = 5 alunos.</li><li>Somente ônibus: 20 − 8 = 12; somente bicicleta: 18 − 8 = 10.</li><li>Conferência: 12 + 10 + 8 + 5 = 35.</li></ol><p>As quatro regiões do diagrama somam o total da turma. Esse é o teste final de qualquer problema de conjuntos com dois grupos.</p></div>
      <p>Se a pergunta fosse “quantos usam apenas um meio”, a resposta seria 12 + 10 = 22, e não 30: a união inclui quem usa os dois, e a pergunta pede exclusivamente um.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>União junta, interseção cruza, diferença exclui e complementar completa o universo. n(A ∪ B) = n(A) + n(B) − n(A ∩ B) evita a dupla contagem.</p></section>`,
    review: `<h2>Revisão · operações com conjuntos</h2><ul><li>A ∪ B reúne; A ∩ B traz os comuns; A − B exclui B de A.</li><li>Conjuntos sem elementos comuns são disjuntos.</li><li>Complementar Aᶜ = U − A depende do universo.</li><li>n(A ∪ B) = n(A) + n(B) − n(A ∩ B).</li><li>Com três conjuntos, some as triplas de volta.</li></ul><p><strong>Teste rápido:</strong> 20 e 18 com 8 na interseção dão união de 30; faltam 5 de 35.</p>`,
    questions: [
      {question:'Sendo A = {1, 2, 3, 4} e B = {3, 4, 5}, a união e a interseção são:',options:['{3, 4} e {1, 2, 5}','{1, 2, 3, 4, 5} e {3, 4}','{1, 2, 5} e {3, 4}','{1, 2, 3, 4, 5} e {1, 2, 5}','{3, 4} e {3, 4}'],answer:1,explanation:'A união reúne todos os elementos sem repetir: {1, 2, 3, 4, 5}. A interseção são os comuns: {3, 4}.'},
      {question:'A − B, com A = {1, 2, 3, 4} e B = {3, 4, 5}, é:',options:['{1, 2}','{5}','{3, 4}','{1, 2, 5}','{1, 2, 3, 4, 5}'],answer:0,explanation:'A diferença mantém os elementos de A que não estão em B: 1 e 2. Já B − A = {5}.'},
      {question:'Em uma turma de 35 alunos, 20 usam ônibus, 18 usam bicicleta e 8 usam os dois. Quantos usam pelo menos um meio?',options:['22','30','38','43','27'],answer:1,explanation:'20 + 18 − 8 = 30. Subtraímos a interseção porque esses 8 alunos foram contados duas vezes.'},
      {question:'Se A e B são disjuntos, então:',options:['A ∪ B = ∅','A ∩ B = ∅','A = B','A ⊂ B','B ⊂ A'],answer:1,explanation:'Conjuntos disjuntos não têm elementos em comum, logo a interseção é vazia. A união, nesse caso, tem n(A) + n(B) elementos.'},
      {question:'Com U = {1, 2, …, 10} e A = {1, 2, 3, 4}, o complementar de A em U tem:',options:['4 elementos','5 elementos','6 elementos','7 elementos','10 elementos'],answer:2,explanation:'O complementar é {5, 6, 7, 8, 9, 10}, com 10 − 4 = 6 elementos.'}
    ]
  },
  'matematica::Contagem e Conjuntos::Diagrama de Venn': {
    intro: 'O diagrama de Venn transforma problemas de conjuntos em regiões visíveis. Aprenda a montar, preencher de dentro para fora e conferir os totais.',
    article: `
      <section id="estrutura"><h2>As regiões do diagrama</h2>
      <p>Com dois conjuntos dentro de um retângulo que representa o universo, o diagrama tem quatro regiões: somente A, somente B, a interseção e a parte externa aos dois círculos. Cada região é exclusiva: um elemento pertence a exatamente uma delas.</p>
      <p>Com três conjuntos, as regiões passam a oito: as três exclusivas, as três interseções duplas parciais e a interseção tripla, além do exterior. Desenhar as regiões e nomeá-las antes de colocar números evita confusão.</p>
      <figure class="visual-block"><figcaption>Duas abordagens que devem concordar</figcaption><p>Regiões: só A | só B | A ∩ B | fora</p><p>Soma das regiões = total do universo</p><p>n(A ∪ B) = n(A) + n(B) − n(A ∩ B)</p><p>Confira sempre as duas contas</p></figure></section>
      <section id="preencher"><h2>Preencher de dentro para fora</h2>
      <p>A ordem segura é começar pela interseção mais interna. Se 25 pessoas gostam de futebol, 20 de vôlei e 10 dos dois, o 10 vai na interseção; depois, só futebol recebe 25 − 10 = 15 e só vôlei, 20 − 10 = 10.</p>
      <p>Com três conjuntos, comece pela tripla, siga para as duplas (descontando a tripla) e finalize nas exclusivas (descontando as duplas). Cada subtração retira o que já foi contado na região vizinha.</p>
      <div class="lesson-note"><strong>Leia a palavra “só”</strong><p>“Gostam de futebol” inclui quem gosta dos dois esportes; “gostam somente de futebol” não. A maior parte dos erros em Venn vem de colocar na região exclusiva um número que incluía a interseção.</p></div></section>
      <section id="tres"><h2>Um exemplo com três conjuntos</h2>
      <p>Em uma escola, 100 alunos foram consultados sobre três atividades: 50 escolheram teatro, 40 música e 30 dança; 12 escolheram teatro e música, 8 teatro e dança, 6 música e dança, e 4 escolheram as três.</p>
      <p>Começando pela tripla: 4. Depois, teatro e música apenas: 12 − 4 = 8; teatro e dança: 8 − 4 = 4; música e dança: 6 − 4 = 2. Por fim, exclusivas: teatro 50 − 8 − 4 − 4 = 34; música 40 − 8 − 2 − 4 = 26; dança 30 − 4 − 2 − 4 = 20.</p>
      <p>A soma das regiões internas é 34 + 26 + 20 + 8 + 4 + 2 + 4 = 98, então 2 alunos não escolheram nenhuma atividade. A conferência com a fórmula também funciona: 50 + 40 + 30 − 12 − 8 − 6 + 4 = 98.</p></section>
      <section id="aplicacao"><h2>Aplicando o diagrama</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em um grupo de 40 pessoas, 25 leem jornal, 20 leem revista e 10 leem os dois. Quantas leem apenas um dos dois veículos e quantas não leem nenhum?</h3><ol><li>Interseção: 10.</li><li>Apenas jornal: 25 − 10 = 15; apenas revista: 20 − 10 = 10.</li><li>Apenas um: 15 + 10 = 25.</li><li>Pelo menos um: 15 + 10 + 10 = 35; nenhum: 40 − 35 = 5.</li></ol><p>Perceba a diferença entre “apenas um” (25) e “pelo menos um” (35). São perguntas diferentes sobre o mesmo diagrama, e a segunda inclui a interseção.</p></div>
      <p>Se a questão informasse que todos leem pelo menos um dos dois, a região externa seria zero e o total seria 35 — o que revelaria que algum dado do enunciado precisa ser revisto.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Desenhe as regiões, preencha de dentro para fora e confira a soma com o total. Distinga “apenas” de “pelo menos um”. Use a fórmula de inclusão-exclusão como segunda conferência.</p></section>`,
    review: `<h2>Revisão · diagrama de Venn</h2><ul><li>Com dois conjuntos há quatro regiões; com três, oito.</li><li>Preencha da interseção tripla para as regiões exclusivas.</li><li>“Apenas” exclui a interseção; “pelo menos um” inclui.</li><li>A soma das regiões é o total do universo.</li><li>A fórmula de inclusão-exclusão confere o resultado.</li></ul><p><strong>Teste rápido:</strong> 25 e 20 com 10 na interseção → apenas um = 25; nenhum de 40 = 5.</p>`,
    questions: [
      {question:'Em um grupo de 40 pessoas, 25 leem jornal, 20 leem revista e 10 leem os dois. Quantas leem apenas jornal?',options:['10','15','20','25','5'],answer:1,explanation:'Quem lê apenas jornal está na parte de A fora da interseção: 25 − 10 = 15.'},
      {question:'No mesmo grupo, quantas pessoas não leem nenhum dos dois?',options:['0','5','10','15','20'],answer:1,explanation:'Pelo menos um: 25 + 20 − 10 = 35. Nenhum: 40 − 35 = 5.'},
      {question:'Em um diagrama com três conjuntos, qual região deve ser preenchida primeiro?',options:['a externa','a interseção tripla','as exclusivas','as interseções duplas','qualquer uma, a ordem não importa'],answer:1,explanation:'Começar pela interseção tripla permite subtrair corretamente os valores nas duplas e, depois, nas exclusivas.'},
      {question:'Se 50 alunos escolheram teatro, 12 escolheram teatro e música e 4 escolheram as três atividades, quantos escolheram teatro e música sem a terceira?',options:['4','6','8','12','16'],answer:2,explanation:'A interseção dupla informada inclui quem está também na terceira: 12 − 4 = 8.'},
      {question:'“Pelo menos um dos dois” e “apenas um dos dois” em um diagrama de dois conjuntos:',options:['são sempre iguais','diferem pela interseção','diferem pela região externa','diferem pela união','não podem ser calculados'],answer:1,explanation:'“Pelo menos um” = apenas A + apenas B + interseção; “apenas um” = apenas A + apenas B. A diferença é a interseção.'}
    ]
  },
  'matematica::Contagem e Conjuntos::Problemas com Conjuntos': {
    intro: 'Problemas de conjuntos aparecem em pesquisas, matrículas e mercados. Organize os dados, escolha entre diagrama e fórmula e traduza cada pergunta em uma região.',
    article: `
      <section id="traduzir"><h2>Traduzindo o enunciado</h2>
      <p>O primeiro passo é identificar o universo (o total pesquisado), os conjuntos (categorias) e as interseções informadas. Palavras como “e” costumam indicar interseção, “ou” indica união e “não” indica complementar.</p>
      <figure class="visual-block"><figcaption>Do enunciado às regiões</figcaption><p>Universo: total pesquisado</p><p>“e” indica interseção; “ou” indica união</p><p>Apenas A = n(A) − n(A ∩ B)</p><p>Nenhum = universo − união</p></figure>
      <p>Uma pesquisa com 200 entrevistados, dos quais 120 preferem a marca A e 90 preferem a B, sendo 40 as que preferem ambas, tem todas as informações para preencher o diagrama. O universo é 200; A e B são os conjuntos; 40 é a interseção.</p>
      <p>Escreva ao lado de cada número a região a que ele pertence. Esse hábito evita usar um valor que já incluía outra categoria como se fosse exclusivo.</p></section>
      <section id="perguntas"><h2>As perguntas típicas</h2>
      <p>As perguntas se repetem: quantos preferem apenas A, apenas B, pelo menos uma das marcas, nenhuma das duas, exatamente uma. Cada uma corresponde a uma combinação de regiões, e vale montar uma lista antes de calcular.</p>
      <p>Com 120 em A, 90 em B e 40 em ambos: apenas A = 80; apenas B = 50; pelo menos uma = 170; nenhuma = 30; exatamente uma = 130. A soma 80 + 50 + 40 + 30 = 200 confirma os dados.</p>
      <div class="lesson-note"><strong>Percentual ou número absoluto</strong><p>Se o enunciado dá percentuais e pede quantidades, primeiro encontre o total e depois aplique as porcentagens. Uma pesquisa com 40% de 500 entrevistados envolve 200 pessoas, e não 40.</p></div></section>
      <section id="tres-grupos"><h2>Pesquisas com três grupos</h2>
      <p>Com três categorias, os dados costumam vir em pares de interseções. Comece pela tripla, se informada; se não, obtenha-a pelas duplas. Em seguida, calcule as regiões exclusivas.</p>
      <p>Exemplo: 100 pessoas, 60 tomam café, 40 tomam leite e 25 tomam ambos. Quem toma apenas café são 35 e apenas leite, 15; pelo menos uma bebida, 75; nenhuma, 25. A pergunta “toma café mas não leite” corresponde a 35.</p>
      <p>Quando o enunciado diz “todos tomam pelo menos uma”, a região externa é zero e o total deve coincidir com a união. Se não coincidir, algum valor foi mal interpretado.</p></section>
      <section id="aplicacao"><h2>Um problema completo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em uma escola com 300 alunos, 180 praticam natação, 150 praticam futebol e 60 praticam os dois. Quantos praticam apenas um esporte? Quantos não praticam nenhum?</h3><ol><li>Apenas natação: 180 − 60 = 120; apenas futebol: 150 − 60 = 90.</li><li>Apenas um esporte: 120 + 90 = 210.</li><li>Pelo menos um: 120 + 90 + 60 = 270.</li><li>Nenhum: 300 − 270 = 30.</li></ol><p>Conferindo pela fórmula: 180 + 150 − 60 = 270 alunos praticam ao menos um esporte, e 300 − 270 = 30 não praticam nenhum. A pergunta “apenas um” exclui os 60 que praticam os dois.</p></div>
      <p>Se a escola quisesse saber a porcentagem de alunos que praticam esporte, dividiria 270 por 300: 90%. E a porcentagem que pratica exatamente um esporte seria 210 ÷ 300 = 70%.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Identifique universo, conjuntos e interseções. Traduza cada pergunta em regiões e confira a soma com o total. “Apenas”, “pelo menos um” e “nenhum” têm fórmulas próprias.</p></section>`,
    review: `<h2>Revisão · problemas com conjuntos</h2><ul><li>Universo é o total pesquisado; interseção é o “ambos”.</li><li>Apenas A = n(A) − n(A ∩ B).</li><li>Pelo menos um = união; nenhum = universo − união.</li><li>Exatamente um = apenas A + apenas B.</li><li>Confira sempre a soma das regiões com o total.</li></ul><p><strong>Teste rápido:</strong> 120 e 90 com 40 em ambos → apenas um = 130; nenhum de 200 = 30.</p>`,
    questions: [
      {question:'Em uma pesquisa com 200 pessoas, 120 preferem A, 90 preferem B e 40 preferem ambos. Quantas preferem apenas A?',options:['40','60','80','90','120'],answer:2,explanation:'Apenas A = 120 − 40 = 80. A interseção já estava incluída nos 120.'},
      {question:'No mesmo grupo, quantas não preferem nenhuma das duas marcas?',options:['10','20','30','40','50'],answer:2,explanation:'União = 120 + 90 − 40 = 170. Nenhuma = 200 − 170 = 30.'},
      {question:'Em uma escola de 300 alunos, 180 praticam natação, 150 futebol e 60 os dois. Quantos praticam pelo menos um esporte?',options:['210','240','270','280','330'],answer:2,explanation:'180 + 150 − 60 = 270. A subtração evita contar duas vezes os 60 que praticam os dois.'},
      {question:'Ainda nessa escola, quantos praticam apenas um esporte?',options:['210','240','270','300','150'],answer:0,explanation:'Apenas natação = 120 e apenas futebol = 90; somando, 210. Os 60 que praticam os dois ficam de fora.'},
      {question:'Um enunciado afirma que todos os entrevistados consomem pelo menos uma das duas bebidas. Nesse caso:',options:['a região externa é zero','a interseção é zero','as duas bebidas têm o mesmo número de consumidores','a união é zero','não há como representar no diagrama'],answer:0,explanation:'Se todos consomem ao menos uma, a união é o universo inteiro e a região fora dos círculos fica vazia.'}
    ]
  }
};
