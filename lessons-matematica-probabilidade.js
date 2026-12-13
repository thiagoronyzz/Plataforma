// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaProbabilidade = {
  'matematica::Estatística e Probabilidade::Conceito de Probabilidade': {
    intro: 'Probabilidade mede a chance de um evento ocorrer. Entender espaço amostral, evento e a escala de 0 a 1 é o primeiro passo para não confundir “possível” com “provável”.',
    article: `
      <section id="experimento"><h2>Experimento, espaço amostral e evento</h2>
      <p>Um experimento aleatório tem resultados que não podem ser previstos com certeza. O conjunto de todos os resultados possíveis é o espaço amostral; qualquer subconjunto dele é um evento.</p>
      <p>No lançamento de um dado, o espaço amostral é {1, 2, 3, 4, 5, 6}. O evento “sair número par” é {2, 4, 6}. O evento “sair 7” é impossível; “sair número de 1 a 6” é certo.</p>
      <figure class="visual-block"><figcaption>Escala de probabilidade</figcaption><p>0: evento impossível</p><p>0,5: chance igual de ocorrer ou não</p><p>1: evento certo</p><p>Toda probabilidade está entre 0 e 1</p></figure></section>
      <section id="definicao"><h2>Definição clássica</h2>
      <p>Quando todos os resultados são igualmente prováveis, a probabilidade de um evento é o número de casos favoráveis dividido pelo número de casos possíveis: P(A) = n(A)/n(Ω).</p>
      <p>No dado, a probabilidade de sair par é 3/6 = 0,5 = 50%. A de sair 5 é 1/6 ≈ 16,7%.</p>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em um sorteio com 40 números, 5 deles premiados, qual é a chance de ganhar com um único bilhete?</h3>
      <p>P = 5/40 = 0,125 = 12,5%. Com dois bilhetes distintos, a chance sobe para 10/40 = 25%.</p></div></section>
      <section id="frequencia"><h2>Probabilidade e frequência</h2>
      <p>A probabilidade teórica descreve o que se espera; a frequência observada descreve o que aconteceu. Ao lançar uma moeda 100 vezes, o número de caras costuma ficar próximo de 50, mas raramente exatamente 50.</p>
      <p>Quanto maior o número de repetições, mais a frequência tende a se aproximar da probabilidade — é a lei dos grandes números.</p>
      <div class="lesson-note"><strong>Probabilidade não garante resultado</strong><p>Uma chance de 90% ainda admite o resultado contrário. Probabilidade mede incerteza em termos de longo prazo, não certeza sobre um caso isolado.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Previsão do tempo, testes médicos, seguros, jogos e controle de qualidade usam probabilidade. Interpretar corretamente “70% de chance de chuva” significa que, em situações semelhantes, chove em cerca de 7 de cada 10.</p>      <section id="frequencia-relativa"><h2>Frequência relativa na prática</h2>
      <p>Quando os resultados não são equiprováveis, estimamos a probabilidade pela frequência observada. Se em 200 peças 6 apresentaram defeito, a estimativa de defeito é 6/200 = 3%.</p>
      <p>Essa estimativa melhora com amostras maiores, mas nunca é uma certeza sobre a próxima peça. Em controle de qualidade, trabalha-se com margens e intervalos.</p>
      <p>Também é possível comparar frequências: se a marca A falhou 4 vezes em 100 e a B, 9 em 100, a A é mais confiável nessa amostra.</p></section>
</section>
    `,
    review: `<h2>Revisão · conceito de probabilidade</h2><ul><li>Espaço amostral: todos os resultados possíveis.</li><li>Evento: subconjunto do espaço amostral.</li><li>P(A) = casos favoráveis/casos possíveis.</li><li>Valores entre 0 e 1.</li><li>Frequência se aproxima da probabilidade com muitas repetições.</li></ul><p><strong>Teste rápido:</strong> em um dado, a chance de sair par é 50%.</p>`,
    questions: [
      {question:'No lançamento de um dado, a probabilidade de sair número par é:',options:['1/6','1/3','1/2','2/3','5/6'],answer:2,explanation:'São três casos favoráveis (2, 4 e 6) entre seis possíveis: 3/6 = 1/2.'},
      {question:'A probabilidade de um evento impossível é:',options:['0','0,5','1','2','indefinida'],answer:0,explanation:'Sem casos favoráveis, a probabilidade é zero.'},
      {question:'Em um sorteio com 40 números e 5 premiados, a chance com um bilhete é:',options:['5%','10%','12,5%','20%','25%'],answer:2,explanation:'5/40 = 0,125 = 12,5%.'},
      {question:'O conjunto de todos os resultados possíveis de um experimento é chamado de:',options:['evento','espaço amostral','frequência','probabilidade','complementar'],answer:1,explanation:'O espaço amostral reúne todos os resultados possíveis; eventos são subconjuntos dele.'},
      {question:'Ao lançar uma moeda 1 000 vezes, espera-se que o número de caras:',options:['seja exatamente 500','fique próximo de 500','seja sempre maior que 500','seja zero','cresça com o tempo'],answer:1,explanation:'A frequência tende a se aproximar da probabilidade teórica (50%), mas não de forma exata.'}
    ]
  },
  'matematica::Estatística e Probabilidade::Probabilidade de Evento Simples': {
    intro: 'Evento simples é aquele com um único resultado. Calcular sua probabilidade exige apenas contar casos favoráveis e possíveis — e cuidar para não repetir nem esquecer resultados.',
    article: `
      <section id="calculo"><h2>Cálculo direto</h2>
      <p>Para um evento simples em um espaço amostral equiprovável, P = 1/n, em que n é o número de resultados possíveis. No dado, a chance de sair 4 é 1/6.</p>
      <p>Quando o espaço amostral é maior, a contagem pode vir de tabelas, listas organizadas ou do princípio multiplicativo.</p>
      <figure class="visual-block"><figcaption>Exemplos</figcaption><p>Dado: P(4) = 1/6 ≈ 16,7%</p><p>Moeda: P(cara) = 1/2 = 50%</p><p>Baralho: P(ás) = 4/52 = 1/13 ≈ 7,7%</p><p>Urna com 10 bolas, 3 vermelhas: P(vermelha) = 3/10</p></figure></section>
      <section id="contagem"><h2>Contar corretamente</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Duas moedas são lançadas. Qual é a probabilidade de sair exatamente uma cara?</h3>
      <p>O espaço amostral é {CC, CK, KC, KK}, com 4 resultados. Os favoráveis são CK e KC: 2/4 = 50%.</p>
      <p>Um erro comum é considerar apenas três resultados (duas caras, duas coroas, uma de cada), tratando-os como equiprováveis. Eles não são: “uma de cada” ocorre de duas maneiras.</p></div></section>
      <section id="urnas"><h2>Urnas e sorteios</h2>
      <p>Em uma urna com 5 bolas azuis e 3 brancas, P(azul) = 5/8 = 62,5%. Se duas bolas são retiradas sem reposição, a segunda probabilidade depende da primeira — o espaço amostral muda.</p>
      <p>Com reposição, as retiradas são independentes e as probabilidades se repetem.</p></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Sorteios, controle de qualidade, jogos de azar e estimativas de risco usam probabilidades de eventos simples. A chave é sempre listar ou contar com cuidado o espaço amostral.</p>
      <div class="lesson-note"><strong>Resultados equiprováveis</strong><p>A fórmula P = favoráveis/possíveis só vale quando todos os resultados têm a mesma chance. Dados viciados ou moedas desbalanceadas exigem outra abordagem.</p></div>      <section id="dois-dados"><h2>Contagem sistemática com dois dados</h2>
      <p>Com dois dados, o espaço amostral tem 36 pares ordenados. A soma 7 aparece em (1,6), (2,5), (3,4), (4,3), (5,2) e (6,1): 6 casos, logo P = 6/36 = 1/6.</p>
      <p>A soma 12 só ocorre em (6,6): P = 1/36. Já a soma 6 aparece em 5 casos: P = 5/36.</p>
      <p>Montar uma tabela de dupla entrada com os 36 resultados evita esquecimentos e deixa claro por que somas centrais são mais prováveis.</p></section>
<p>Ao sortear com reposição, o espaço amostral se repete a cada etapa. Em duas retiradas com reposição de uma urna com 3 bolas vermelhas e 7 azuis, a chance de duas vermelhas é (3/10)² = 9%. Sem reposição, seria (3/10) · (2/9) ≈ 6,7%.</p>
</section>
    `,
    review: `<h2>Revisão · evento simples</h2><ul><li>P = 1/n em espaço equiprovável, para um único resultado.</li><li>Listar o espaço amostral evita erros.</li><li>Duas moedas geram 4 resultados, não 3.</li><li>Sem reposição, o espaço amostral diminui.</li><li>A fórmula pressupõe resultados equiprováveis.</li></ul><p><strong>Teste rápido:</strong> com duas moedas, P(exatamente uma cara) = 50%.</p>`,
    questions: [
      {question:'A probabilidade de sair 4 no lançamento de um dado é:',options:['1/2','1/3','1/4','1/6','4/6'],answer:3,explanation:'Há um caso favorável entre seis possíveis: 1/6.'},
      {question:'Lançando duas moedas, a probabilidade de sair exatamente uma cara é:',options:['1/4','1/3','1/2','2/3','3/4'],answer:2,explanation:'O espaço amostral tem 4 resultados e dois são favoráveis (CK e KC): 2/4 = 1/2.'},
      {question:'Em uma urna com 5 bolas azuis e 3 brancas, a probabilidade de tirar azul é:',options:['3/8','5/8','5/3','3/5','1/8'],answer:1,explanation:'São 5 favoráveis entre 8 bolas: 5/8.'},
      {question:'Retirar duas bolas sem reposição significa que:',options:['as probabilidades não mudam','o espaço amostral diminui na segunda retirada','as retiradas são independentes','há sempre reposição','o evento é impossível'],answer:1,explanation:'Sem reposição, a bola retirada sai da urna e o número de possibilidades diminui.'},
      {question:'A fórmula casos favoráveis/casos possíveis exige que os resultados:',options:['sejam todos iguais','sejam equiprováveis','sejam no máximo 10','incluam o zero','sejam independentes'],answer:1,explanation:'Só é válida quando todos os resultados do espaço amostral têm a mesma probabilidade.'}
    ]
  },
  'matematica::Estatística e Probabilidade::Conectivos E/Ou': {
    intro: '“E” indica que dois eventos ocorrem juntos; “ou” indica que pelo menos um ocorre. Distinguir os conectivos muda completamente o cálculo.',
    article: `
      <section id="ou"><h2>União: o conectivo “ou”</h2>
      <p>P(A ou B) = P(A) + P(B) − P(A e B). Subtraímos a interseção para não contar duas vezes os casos comuns.</p>
      <p>Em um dado, P(par ou maior que 4): par = {2, 4, 6} e maior que 4 = {5, 6}. A interseção é {6}. Assim, 3/6 + 2/6 − 1/6 = 4/6 = 2/3.</p>
      <p>Se os eventos são mutuamente exclusivos, a interseção é vazia e basta somar: P(1 ou 6) = 1/6 + 1/6 = 1/3.</p>
      <figure class="visual-block"><figcaption>Fórmulas dos conectivos</figcaption><p>P(A ou B) = P(A) + P(B) − P(A e B)</p><p>Mutuamente exclusivos: P(A ou B) = P(A) + P(B)</p><p>Independentes: P(A e B) = P(A) · P(B)</p><p>“E” sem independência exige análise caso a caso</p></figure></section>
      <section id="e"><h2>Interseção: o conectivo “e”</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Duas moedas são lançadas. Qual é a probabilidade de sair cara nas duas?</h3>
      <p>Os eventos são independentes: P = 1/2 · 1/2 = 1/4 = 25%. O espaço amostral {CC, CK, KC, KK} confirma: um caso entre quatro.</p>
      <p>Se fosse “cara em pelo menos uma”, usaríamos o complementar: 1 − P(coroa nas duas) = 1 − 1/4 = 3/4.</p></div></section>
      <section id="tabelas"><h2>Tabelas de dupla entrada</h2>
      <p>Problemas com duas características (sexo e turno, por exemplo) ficam mais claros em tabelas. Some as linhas e colunas para obter os totais e leia cada probabilidade diretamente.</p>
      <p>Com 30 alunos, 18 do turno da manhã e 12 da tarde, sendo 10 meninos na manhã, a probabilidade de sortear um menino da manhã é 10/30 = 1/3.</p>
      <div class="lesson-note"><strong>“Ou” pode ser inclusivo</strong><p>Em probabilidade, “A ou B” normalmente significa “A, B ou ambos”. Se o enunciado quiser apenas um dos dois, dirá “ou... mas não ambos”.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Risco de falha em equipamentos, diagnósticos médicos, previsão de eventos climáticos combinados e probabilidade de acertos em jogos usam os conectivos.</p>      <section id="tabelas2"><h2>Organizar com tabelas</h2>
      <p>Uma tabela de dupla entrada com totais de linha e coluna converte probabilidades compostas em leituras diretas. Com 50 pessoas, 30 leem jornal e 20 leem revista, sendo 10 leem ambos.</p>
      <p>P(jornal ou revista) = 30/50 + 20/50 − 10/50 = 40/50 = 80%. Sem descontar a interseção, o valor 100% estaria errado.</p>
      <p>P(apenas jornal) = 20/50 = 40% e P(nenhum) = 1 − 0,8 = 20%. As quatro regiões do diagrama se completam.</p></section>
<p>A multiplicação P(A) · P(B) só vale para eventos independentes. Se a ocorrência de um altera a chance do outro, use a condicional: P(A e B) = P(B) · P(A|B). Em sorteios sem reposição, os eventos não são independentes e a multiplicação simples leva a erro.</p>
</section>
    `,
    review: `<h2>Revisão · conectivos E/Ou</h2><ul><li>“Ou”: P(A) + P(B) − P(A e B).</li><li>Mutuamente exclusivos: apenas somar.</li><li>Independentes: multiplicar para o “e”.</li><li>“Pelo menos um”: usar o complementar.</li><li>Tabelas de dupla entrada organizam os dados.</li></ul><p><strong>Teste rápido:</strong> duas moedas com cara nas duas: 1/4.</p>`,
    questions: [
      {question:'Em um dado, a probabilidade de sair par ou número maior que 4 é:',options:['1/3','1/2','2/3','5/6','1'],answer:2,explanation:'3/6 + 2/6 − 1/6 = 4/6 = 2/3, descontando a interseção {6}.'},
      {question:'A probabilidade de sair 1 ou 6 em um dado é:',options:['1/6','1/3','1/2','2/3','1'],answer:1,explanation:'Eventos mutuamente exclusivos: 1/6 + 1/6 = 2/6 = 1/3.'},
      {question:'Duas moedas são lançadas; a probabilidade de cara nas duas é:',options:['1/4','1/3','1/2','2/3','3/4'],answer:0,explanation:'Eventos independentes: 1/2 · 1/2 = 1/4.'},
      {question:'A probabilidade de sair pelo menos uma cara em duas moedas é:',options:['1/4','1/2','2/3','3/4','1'],answer:3,explanation:'O complementar é “coroa nas duas”, com 1/4. Assim, 1 − 1/4 = 3/4.'},
      {question:'Em uma turma de 30 alunos, 10 são meninos da manhã. A probabilidade de sortear um deles é:',options:['1/10','1/5','1/3','1/2','2/3'],answer:2,explanation:'10/30 = 1/3.'}
    ]
  },
  'matematica::Estatística e Probabilidade::Probabilidade Complementar': {
    intro: 'Às vezes é mais fácil calcular a chance de algo não acontecer. O complementar transforma problemas difíceis em contas simples.',
    article: `
      <section id="definicao"><h2>O evento complementar</h2>
      <p>O complementar de A, escrito Aᶜ, é o evento “A não ocorre”. Como A e Aᶜ cobrem todo o espaço amostral sem sobreposição, P(A) + P(Aᶜ) = 1.</p>
      <p>Portanto, P(Aᶜ) = 1 − P(A). Se a chance de chuva é 30%, a chance de não chover é 70%.</p>
      <figure class="visual-block"><figcaption>Uso do complementar</figcaption><p>P(não A) = 1 − P(A)</p><p>“Pelo menos um” = 1 − P(nenhum)</p><p>“Nenhum” = (probabilidade de falha)^n em eventos independentes</p><p>A soma das probabilidades complementares é sempre 1</p></figure></section>
      <section id="exemplo"><h2>Exemplo resolvido</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma moeda é lançada 4 vezes. Qual é a probabilidade de sair pelo menos uma cara?</h3>
      <p>Calcular diretamente exigiria somar os casos de 1, 2, 3 e 4 caras. Pelo complementar: P(nenhuma cara) = (1/2)⁴ = 1/16. Logo, P(pelo menos uma) = 1 − 1/16 = 15/16 = 93,75%.</p></div></section>
      <section id="aplicacao"><h2>Problemas típicos</h2>
      <p>“Pelo menos um”, “nem todos” e “não obter nenhum” são frases que indicam o uso do complementar. Em controle de qualidade, a probabilidade de ao menos um item defeituoso em um lote é 1 − P(nenhum defeituoso).</p>
      <p>Se a máquina produz 2% de peças defeituosas, a chance de nenhuma peça defeituosa em 10 é 0,98¹⁰ ≈ 0,817. Assim, a chance de pelo menos uma defeituosa é cerca de 18,3%.</p>
      <div class="lesson-note"><strong>Não confunda com evento oposto do dado</strong><p>O complementar de “sair par” é “sair ímpar”. O complementar de “sair 3” é “sair qualquer número diferente de 3”.</p></div></section>
      <section id="verificacao"><h2>Verificação rápida</h2>
      <p>Ao terminar um cálculo, verifique se P + Pᶜ = 1. Se a soma não der 1, há erro em uma das probabilidades.</p>
      <p>Também vale usar o complementar como conferência de resultados obtidos diretamente: os dois caminhos devem coincidir.</p>      <section id="jogos"><h2>Jogos e repetições</h2>
      <p>Um dado é lançado 3 vezes. A chance de sair pelo menos um 6 é 1 − (5/6)³ = 1 − 125/216 ≈ 42,1%.</p>
      <p>Com 6 lançamentos, sobe para 1 − (5/6)⁶ ≈ 66,5%. O crescimento não é linear: cada lançamento extra reduz o complementar por um fator 5/6.</p>
      <p>Esse é o raciocínio por trás de seguros e garantias: a chance de pelo menos uma falha em muitos componentes cresce rapidamente com o número de componentes.</p></section>
<p>Em problemas com muitos componentes, o complementar evita contas longas. Se cada componente falha com 1% e há 50 independentes, a chance de nenhuma falha é 0,99⁵⁰ ≈ 60,5%, e a de pelo menos uma falha é cerca de 39,5%.</p>
</section>
    `,
    review: `<h2>Revisão · probabilidade complementar</h2><ul><li>P(Aᶜ) = 1 − P(A).</li><li>“Pelo menos um” costuma ser 1 − P(nenhum).</li><li>Eventos independentes: P(nenhum) = (falha)^n.</li><li>A soma de complementares é 1.</li><li>Use o complementar para conferir resultados.</li></ul><p><strong>Teste rápido:</strong> quatro moedas, P(pelo menos uma cara) = 15/16.</p>`,
    questions: [
      {question:'Se a probabilidade de chuva é 30%, a de não chover é:',options:['30%','50%','60%','70%','130%'],answer:3,explanation:'O complementar é 100% − 30% = 70%.'},
      {question:'Uma moeda é lançada 4 vezes. A probabilidade de sair pelo menos uma cara é:',options:['1/16','1/8','1/2','15/16','1'],answer:3,explanation:'P(nenhuma cara) = (1/2)⁴ = 1/16, então P(pelo menos uma) = 1 − 1/16 = 15/16.'},
      {question:'O complementar do evento “sair par” em um dado é:',options:['sair 2','sair 6','sair ímpar','sair maior que 4','sair 1'],answer:2,explanation:'O complementar reúne todos os resultados que não são pares: os ímpares.'},
      {question:'Com 2% de peças defeituosas, a chance de nenhuma defeituosa em 10 peças é aproximadamente:',options:['0,183','0,500','0,817','0,980','0,998'],answer:2,explanation:'0,98¹⁰ ≈ 0,817. Logo, a chance de pelo menos uma defeituosa é cerca de 18,3%.'},
      {question:'Se P(A) = 0,35, então P(Aᶜ) é:',options:['0,35','0,45','0,55','0,65','1,35'],answer:3,explanation:'P(Aᶜ) = 1 − 0,35 = 0,65.'}
    ]
  },
  'matematica::Estatística e Probabilidade::Probabilidade Condicional': {
    intro: 'Probabilidade condicional é a chance de um evento dado que outro já ocorreu. Ela reduz o espaço amostral e aparece em tabelas, testes e sorteios sem reposição.',
    article: `
      <section id="formula"><h2>A fórmula</h2>
      <p>P(A|B) = P(A e B)/P(B), com P(B) &gt; 0. Lê-se “probabilidade de A dado B”. O denominador restringe o universo aos casos em que B ocorreu.</p>
      <p>Em um dado, P(par | maior que 3): o universo vira {4, 5, 6} e os pares são {4, 6}. Logo, 2/3.</p>
      <figure class="visual-block"><figcaption>Leitura prática</figcaption><p>Condicional: restringe o espaço amostral</p><p>P(A|B) = P(A e B)/P(B)</p><p>Na tabela: leia a linha ou coluna do evento dado</p><p>Sem reposição: a segunda chance depende da primeira</p></figure></section>
      <section id="tabela"><h2>Lendo tabelas</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em uma escola, 60% dos alunos são meninas. Entre as meninas, 30% praticam esporte. Qual é a chance de um aluno sorteado ser menina e praticar esporte?</h3>
      <p>P(menina e esporte) = 0,6 · 0,3 = 0,18, ou 18%. Aqui usamos a regra do produto a partir da condicional: P(A e B) = P(B) · P(A|B).</p>
      <p>Se soubéssemos que o aluno sorteado pratica esporte e quiséssemos a chance de ser menina, a fórmula se inverteria: P(menina | esporte) = P(menina e esporte)/P(esporte), exigindo a proporção total de praticantes.</p></div></section>
      <section id="sem-reposicao"><h2>Sorteios sem reposição</h2>
      <p>Uma urna tem 5 bolas vermelhas e 3 azuis. Retirando duas sem reposição, a chance de duas vermelhas é (5/8) · (4/7) = 20/56 ≈ 35,7%. A segunda fração muda porque a urna agora tem 7 bolas.</p>
      <p>Já a chance de a segunda ser vermelha, dado que a primeira foi azul, é 5/7.</p>
      <div class="lesson-note"><strong>Independência</strong><p>Se P(A|B) = P(A), os eventos são independentes. Nesse caso, P(A e B) = P(A) · P(B).</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Testes diagnósticos, filtros de crédito, sorteios sem reposição e análises de risco usam probabilidade condicional. Interpretar corretamente “dado que” evita conclusões erradas sobre causas e efeitos.</p>      <section id="testes"><h2>Testes diagnósticos</h2>
      <p>Um teste com 90% de sensibilidade detecta corretamente 90% dos doentes; com 5% de falso positivo, indica positivo em 5% dos saudáveis.</p>
      <p>Se a doença atinge 2% da população, em 10 000 pessoas há 200 doentes (180 com positivo verdadeiro) e 9 800 saudáveis (490 com falso positivo). Entre os positivos, a fração de doentes é 180/670 ≈ 26,9%.</p>
      <p>Esse resultado surpreende: mesmo um bom teste gera muitos falsos positivos quando a doença é rara. É a base da interpretação correta de exames.</p></section>
<p>Não confunda P(A|B) com P(B|A). Em um grupo com 60% de meninas e 30% delas esportistas, P(esporte | menina) = 30%, mas P(menina | esporte) depende da proporção de esportistas no grupo inteiro. Inverter a condição é um erro conceitual comum.</p>
</section>
    `,
    review: `<h2>Revisão · probabilidade condicional</h2><ul><li>P(A|B) = P(A e B)/P(B).</li><li>A condição reduz o espaço amostral.</li><li>P(A e B) = P(B) · P(A|B).</li><li>Sem reposição, as probabilidades mudam.</li><li>Independência: P(A|B) = P(A).</li></ul><p><strong>Teste rápido:</strong> no dado, P(par | maior que 3) = 2/3.</p>`,
    questions: [
      {question:'Em um dado, a probabilidade de sair par, dado que saiu número maior que 3, é:',options:['1/3','1/2','2/3','3/4','1'],answer:2,explanation:'O universo se reduz a {4, 5, 6}; os pares são 4 e 6: 2/3.'},
      {question:'A fórmula da probabilidade condicional é:',options:['P(A|B) = P(A) · P(B)','P(A|B) = P(A e B)/P(B)','P(A|B) = P(A) + P(B)','P(A|B) = 1 − P(A)','P(A|B) = P(B)/P(A)'],answer:1,explanation:'A condicional divide a probabilidade da interseção pela probabilidade do evento dado.'},
      {question:'Uma urna tem 5 vermelhas e 3 azuis. Sem reposição, a probabilidade de duas vermelhas é aproximadamente:',options:['25%','35,7%','39,1%','62,5%','75%'],answer:1,explanation:'(5/8) · (4/7) = 20/56 ≈ 0,357.'},
      {question:'Se P(A|B) = P(A), os eventos A e B são:',options:['mutuamente exclusivos','independentes','complementares','impossíveis','condicionais'],answer:1,explanation:'A ocorrência de B não altera a chance de A, o que caracteriza independência.'},
      {question:'Com 60% de meninas e 30% delas praticando esporte, a chance de sortear uma menina esportista é:',options:['9%','18%','30%','45%','90%'],answer:1,explanation:'0,6 · 0,3 = 0,18 = 18%.'}
    ]
  },
  'matematica::Estatística e Probabilidade::Probabilidade com Análise Combinatória': {
    intro: 'Quando o espaço amostral é grande, contar caso a caso é inviável. Combinando análise combinatória e probabilidade, a conta fica curta e precisa.',
    article: `
      <section id="ideia"><h2>Contar para calcular</h2>
      <p>A probabilidade continua sendo favoráveis/possíveis, mas os números vêm de permutações, arranjos ou combinações. É essencial usar o mesmo critério — com ou sem ordem — em ambos.</p>
      <p>Em uma urna com 6 bolas numeradas, a chance de sortear 3 bolas específicas em qualquer ordem é 1/C(6, 3) = 1/20. Se a ordem importasse, o total seria A(6, 3) = 120 e a chance 1/120.</p>
      <figure class="visual-block"><figcaption>Cuidados</figcaption><p>Use o mesmo critério no numerador e no denominador</p><p>“Qualquer ordem” indica combinação</p><p>“Sequência” ou “placa” indica arranjo</p><p>Confira se o total é realmente equiprovável</p></figure></section>
      <section id="cartas"><h2>Exemplo com cartas</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>De um baralho de 52 cartas, duas são retiradas sem reposição. Qual é a probabilidade de ambas serem ases?</h3>
      <p>O total de pares é C(52, 2) = 1 326. Os pares de ases são C(4, 2) = 6. Logo, P = 6/1 326 ≈ 0,45%.</p>
      <p>Pelo caminho das condicionais: (4/52) · (3/51) = 12/2 652 ≈ 0,45%. Os dois métodos coincidem.</p></div></section>
      <section id="loteria"><h2>Loteria e sorteios</h2>
      <p>Na Mega-Sena, escolhem-se 6 números entre 60, sem ordem: C(60, 6) = 50 063 860. A chance de acertar com um jogo simples é 1/50 063 860.</p>
      <p>Já a chance de acertar a quina é C(6, 5) · C(54, 1)/C(60, 6), pois é preciso acertar 5 dos sorteados e 1 dos não sorteados.</p>
      <div class="lesson-note"><strong>Consistência é tudo</strong><p>Se o denominador usa combinação, o numerador também deve usar. Misturar arranjo no numerador com combinação no denominador produz resultados absurdos.</p></div></section>
      <section id="aplicacao"><h2>Aplicações</h2>
      <p>Controle de qualidade por amostragem, jogos de azar, sorteios de brindes e probabilidade de mãos em jogos de cartas combinam contagem e probabilidade.</p>      <section id="maos"><h2>Mãos de cartas e amostragem</h2>
      <p>A probabilidade de uma mão de 5 cartas conter exatamente 2 ases é C(4, 2) · C(48, 3)/C(52, 5) = 6 · 17 296/2 598 960 ≈ 3,99%.</p>
      <p>Em controle de qualidade, retirar 3 peças de um lote de 20 com 2 defeituosas: a chance de nenhuma defeituosa é C(18, 3)/C(20, 3) = 816/1 140 ≈ 71,6%.</p>
      <p>O padrão é sempre o mesmo: contar os casos favoráveis e os totais com a mesma ferramenta de contagem e dividir.</p></section>
<p>Se o problema pede uma sequência específica, o denominador deve contar sequências. A chance de acertar a ordem exata de 4 cartas retiradas de um baralho de 52 é 1/A(52, 4), não 1/C(52, 4) — os dois valores diferem por um fator 4! = 24.</p>
</section>
    `,
    review: `<h2>Revisão · probabilidade com combinatória</h2><ul><li>Probabilidade = casos favoráveis/casos possíveis, ambos contados pelo mesmo critério.</li><li>C(6, 3) = 20; A(6, 3) = 120.</li><li>C(52, 2) = 1 326; C(4, 2) = 6.</li><li>Mega-Sena: C(60, 6) = 50 063 860.</li><li>Confira a consistência entre numerador e denominador.</li></ul><p><strong>Teste rápido:</strong> dois ases em duas retiradas: cerca de 0,45%.</p>`,
    questions: [
      {question:'Em uma urna com 6 bolas numeradas, a chance de sortear 3 bolas específicas em qualquer ordem é:',options:['1/20','1/60','1/120','1/216','1/720'],answer:0,explanation:'O total de trios é C(6, 3) = 20, e só um é favorável: 1/20.'},
      {question:'De um baralho de 52 cartas, dois ases em duas retiradas têm probabilidade aproximada de:',options:['0,15%','0,45%','1,5%','4,5%','7,7%'],answer:1,explanation:'C(4, 2)/C(52, 2) = 6/1 326 ≈ 0,45%.'},
      {question:'O número de jogos simples da Mega-Sena (6 entre 60) é:',options:['360','3 600','50 063 860','60⁶','360 000'],answer:2,explanation:'Como a ordem não importa, C(60, 6) = 50 063 860.'},
      {question:'Ao calcular probabilidade com contagem, numerador e denominador devem:',options:['usar critérios diferentes','usar o mesmo critério','ser sempre combinações','ser sempre arranjos','ser números pequenos'],answer:1,explanation:'Se um lado considera a ordem, o outro também deve considerar, senão a razão perde sentido.'},
      {question:'A probabilidade de acertar exatamente os 3 primeiros lugares de um sorteio ordenado entre 10 pessoas é:',options:['1/120','1/240','1/720','1/1 000','1/3 628 800'],answer:2,explanation:'O total de sequências é A(10, 3) = 720, e uma é favorável: 1/720.'}
    ]
  }
};
