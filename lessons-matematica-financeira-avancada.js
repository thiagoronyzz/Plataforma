// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const matematicaFinanceiraAvancada = {
  'matematica::Matemática Financeira Avançada::Juros Compostos': {
    intro: 'Nos juros compostos, a taxa incide sobre o montante acumulado. Entenda a fórmula, compare com os juros simples e calcule prazos e taxas.',
    article: `
      <section id="formula"><h2>A fórmula e a diferença essencial</h2>
      <p>Em juros compostos, os juros de cada período são incorporados ao capital e passam a render no período seguinte. O montante é M = C(1 + i)ⁿ, em que i é a taxa decimal por período e n é o número de períodos.</p>
      <p>Com R$ 1 000 a 10% ao mês por 3 meses: M = 1 000 × 1,10³ = 1 000 × 1,331 = R$ 1 331. Os juros são R$ 331, maiores que os R$ 300 dos juros simples, porque o segundo e o terceiro meses incidem sobre valores já acrescidos.</p>
      <p>Os juros são obtidos por J = M − C. Também é comum a fórmula aparecer como M = C(1 + i)ⁿ e, para achar o capital, C = M ÷ (1 + i)ⁿ.</p>
      <figure class="visual-block"><figcaption>Composto × simples</figcaption><p>Composto: M = C(1 + i)ⁿ</p><p>Simples: M = C(1 + i · n)</p><p>1 000 a 10% por 3 meses: 1 331 × 1 300</p><p>A diferença cresce com o prazo</p></figure></section>
      <section id="comparacao"><h2>Por que a diferença cresce</h2>
      <p>No regime simples, a base de cálculo é sempre o capital inicial. No composto, a base é o saldo do período anterior, que aumenta a cada mês. A diferença entre os dois regimes é pequena em prazos curtos e enorme em prazos longos.</p>
      <p>Um exemplo clássico: a 1% ao mês, R$ 1 000 viram R$ 1 126,83 em 12 meses no composto e R$ 1 120 no simples. Em 120 meses, o composto chega a cerca de R$ 3 300, enquanto o simples fica em R$ 2 200.</p>
      <p>É por isso que dívidas de cartão de crédito, com taxas mensais altas, crescem tanto em poucos meses — e por isso que investimentos de longo prazo se beneficiam do tempo.</p>
      <div class="lesson-note"><strong>Taxa e período na mesma unidade</strong><p>Em juros compostos, converter taxa não é dividir. Uma taxa de 12% ao ano não equivale a 1% ao mês; a taxa mensal equivalente é (1,12)^(1/12) − 1 ≈ 0,9489% ao mês. Esse é o assunto das taxas equivalentes.</p></div></section>
      <section id="calculando"><h2>Calculando montante, capital e juros</h2>
      <p>Para o montante, aplique a fórmula diretamente. Para o capital, isole: C = M ÷ (1 + i)ⁿ. Se um investimento chegou a R$ 5 000 em 6 meses a 2% ao mês, o capital inicial foi 5 000 ÷ 1,02⁶ ≈ 5 000 ÷ 1,1262 ≈ R$ 4 439,70.</p>
      <p>Para os juros, subtraia o capital do montante. Em uma aplicação de R$ 2 000 a 1,5% ao mês por 8 meses, M = 2 000 × 1,015⁸ ≈ R$ 2 252,64 e J ≈ R$ 252,64.</p>
      <p>Valores exatos dependem de potências não inteiras; em prova, use as aproximações dadas no enunciado ou deixe a expressão indicada. O importante é montar corretamente a fórmula e as unidades.</p></section>
      <section id="aplicacao"><h2>Resolvendo com juros compostos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um capital de R$ 4 000 é aplicado a 2% ao mês por 10 meses. Qual é o montante e quantos juros foram ganhos?</h3><ol><li>1,02¹⁰ ≈ 1,21899.</li><li>M = 4 000 × 1,21899 ≈ R$ 4 875,96.</li><li>J = 4 875,96 − 4 000 = R$ 875,96.</li><li>Comparação com juros simples: 4 000 + 4 000 × 0,02 × 10 = R$ 4 800. A diferença é de cerca de R$ 76.</li></ol><p>Os juros compostos superam os simples em R$ 76 no período. Em 60 meses, a diferença seria muito maior, evidenciando o efeito do tempo.</p></div>
      <p>Quando o enunciado informa apenas o montante final e o capital, a taxa pode ser obtida por i = (M ÷ C)^(1/n) − 1, e o prazo por n = log(M ÷ C) ÷ log(1 + i) — o tema dos logaritmos aplicados.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>M = C(1 + i)ⁿ e J = M − C. A taxa incide sobre o saldo acumulado, e a diferença em relação aos juros simples cresce com o prazo. Nunca converta taxa dividindo em juros compostos.</p></section>`,
    review: `<h2>Revisão · juros compostos</h2><ul><li>M = C(1 + i)ⁿ; J = M − C.</li><li>Capital: C = M ÷ (1 + i)ⁿ.</li><li>1 000 a 10% por 3 meses → R$ 1 331.</li><li>A diferença em relação ao simples cresce com o prazo.</li><li>Conversão de taxa exige raiz, não divisão.</li></ul><p><strong>Teste rápido:</strong> 4 000 a 2% por 10 meses ≈ R$ 4 876.</p>`,
    questions: [
      {question:'R$ 1 000 a 10% ao mês por 3 meses, em juros compostos, resultam em:',options:['R$ 1 200','R$ 1 300','R$ 1 331','R$ 1 400','R$ 1 030'],answer:2,explanation:'M = 1 000 × 1,10³ = 1 000 × 1,331 = R$ 1 331.'},
      {question:'R$ 4 000 a 2% ao mês por 10 meses geram juros de aproximadamente:',options:['R$ 800','R$ 876','R$ 1 000','R$ 1 200','R$ 400'],answer:1,explanation:'M ≈ 4 875,96; J = 4 875,96 − 4 000 ≈ R$ 876. Nos juros simples seriam R$ 800.'},
      {question:'Qual é a principal diferença entre juros simples e compostos?',options:['a taxa usada','a base de cálculo: capital inicial ou saldo acumulado','o número de períodos','a unidade de tempo','o valor do capital'],answer:1,explanation:'Nos simples, a taxa incide sempre sobre o capital inicial; nos compostos, sobre o saldo acumulado.'},
      {question:'Um investimento chegou a R$ 5 000 em 6 meses a 2% ao mês. O capital inicial aproximado era:',options:['R$ 4 400','R$ 4 439,70','R$ 4 500','R$ 4 800','R$ 4 000'],answer:1,explanation:'C = 5 000 ÷ 1,02⁶ ≈ 5 000 ÷ 1,1262 ≈ R$ 4 439,70.'},
      {question:'Uma taxa de 12% ao ano, em juros compostos, equivale a uma taxa mensal de aproximadamente:',options:['1%','0,95%','1,2%','2%','0,12%'],answer:1,explanation:'(1,12)^(1/12) − 1 ≈ 0,00949 = 0,949% ao mês. Dividir 12 por 12 daria 1%, o que superestima a taxa.'}
    ]
  },
  'matematica::Matemática Financeira Avançada::Taxas Equivalentes': {
    intro: 'Uma taxa de 1% ao mês não equivale a 12% ao ano. Aprenda a converter taxas entre períodos, a distinguir nominal de efetiva e a comparar aplicações corretamente.',
    article: `
      <section id="equivalencia"><h2>O que significa equivalência</h2>
      <p>Duas taxas são equivalentes quando, aplicadas ao mesmo capital pelo mesmo prazo, produzem o mesmo montante. Em juros compostos, isso exige igualar os fatores de capitalização, não somar ou dividir taxas.</p>
      <p>A relação é (1 + i_maior) = (1 + i_menor)^k, em que k é o número de períodos menores contidos no maior. Para converter mensal em anual, k = 12; para anual em mensal, extrai-se a raiz de índice 12.</p>
      <p>Com 1% ao mês, a taxa anual equivalente é 1,01¹² − 1 ≈ 0,1268, ou 12,68% ao ano. Os 12% que se obtêm multiplicando por 12 não são uma taxa efetiva: são a taxa nominal.</p>
      <figure class="visual-block"><figcaption>Conversões</figcaption><p>Anual a partir da mensal: (1 + i)¹² − 1</p><p>Mensal a partir da anual: (1 + i)^(1/12) − 1</p><p>1% ao mês ≈ 12,68% ao ano</p><p>12% ao ano ≈ 0,949% ao mês</p></figure></section>
      <section id="nominal"><h2>Taxa nominal e taxa efetiva</h2>
      <p>A taxa nominal é anunciada em um período, mas capitalizada em outro. “24% ao ano com capitalização mensal” significa que a taxa aplicada a cada mês é 24% ÷ 12 = 2%, e a taxa efetiva anual é 1,02¹² − 1 ≈ 26,82%.</p>
      <p>A taxa efetiva é a que realmente incide sobre o capital em cada período de capitalização. Quando o período da taxa coincide com o período de capitalização, nominal e efetiva são iguais.</p>
      <p>Em contratos e em provas, é comum aparecer “taxa de 1,5% ao mês” e perguntar o valor anual efetivo: 1,015¹² − 1 ≈ 19,56%. Perceba que é bem mais que 18%.</p>
      <div class="lesson-note"><strong>Nunca some taxas</strong><p>Duas taxas de 1% ao mês não dão 2% em dois meses: dão 1,01² − 1 = 2,01%. Em prazos longos, a diferença explode: 1% ao mês por 60 meses equivale a 81,67%, e não 60%.</p></div></section>
      <section id="comparar"><h2>Comparando investimentos</h2>
      <p>Para comparar produtos com prazos diferentes, converta tudo para a mesma unidade. Uma aplicação que rende 0,9% ao mês e outra que rende 11% ao ano: a primeira equivale a 1,009¹² − 1 ≈ 11,35% ao ano, portanto é melhor.</p>
      <p>Também é útil o conceito de taxa real, que desconta a inflação: (1 + i_real) = (1 + i_nominal) ÷ (1 + inflação). Se o rendimento foi 10% e a inflação, 4%, a taxa real é 1,10 ÷ 1,04 − 1 ≈ 5,77%.</p>
      <p>Em financiamentos, compare o custo efetivo total (CET), que inclui juros, tarifas e impostos. A taxa anunciada raramente é o custo completo.</p></section>
      <section id="aplicacao"><h2>Resolvendo conversões</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um cartão cobra 15% ao mês. Qual é a taxa anual efetiva? E se a taxa fosse 2% ao mês, qual seria a anual?</h3><ol><li>1,15¹² ≈ 5,3503, então a taxa anual é cerca de 435%.</li><li>1,02¹² ≈ 1,2682, ou 26,82% ao ano.</li><li>Comparação: 15% ao mês é cerca de 16 vezes maior que 2% ao mês em um ano.</li></ol><p>Esse é o motivo pelo qual dívidas de cartão crescem tão rápido: a taxa mensal parece moderada, mas a anual é altíssima. Sempre converta para o período mais longo ao comparar.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>"24% ao ano com capitalização mensal": qual é a taxa mensal e a efetiva anual?</h3><ol><li>Taxa mensal nominal: 24% ÷ 12 = 2%.</li><li>Taxa efetiva anual: 1,02¹² − 1 ≈ 0,2682.</li><li>Portanto, 26,82% ao ano, e não 24%.</li></ol><p>A diferença de 2,82 pontos percentuais vem da capitalização mensal: os juros de cada mês passam a render nos meses seguintes. Quanto maior a frequência de capitalização, maior a taxa efetiva para a mesma taxa nominal.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Taxas equivalentes igualam fatores: (1 + i₁) = (1 + i₂)^k. Nominal ÷ período de capitalização dá a taxa do período; a efetiva vem da potenciação. Para comparar, use sempre a mesma unidade de tempo.</p></section>`,
    review: `<h2>Revisão · taxas equivalentes</h2><ul><li>(1 + i_anual) = (1 + i_mensal)¹².</li><li>1% ao mês ≈ 12,68% ao ano.</li><li>12% ao ano ≈ 0,95% ao mês.</li><li>Nominal: 24% ao ano com capitalização mensal → 2% ao mês e 26,82% efetivos.</li><li>Taxa real = (1 + nominal) ÷ (1 + inflação) − 1.</li></ul><p><strong>Teste rápido:</strong> 2% ao mês ≈ 26,82% ao ano; 15% ao mês ≈ 435% ao ano.</p>`,
    questions: [
      {question:'A taxa anual equivalente a 1% ao mês é aproximadamente:',options:['12%','12,68%','13%','11,5%','24%'],answer:1,explanation:'1,01¹² − 1 ≈ 0,1268 = 12,68%. Multiplicar 1% por 12 dá a taxa nominal, não a efetiva.'},
      {question:'A taxa mensal equivalente a 12% ao ano é aproximadamente:',options:['1%','0,95%','1,2%','2%','0,12%'],answer:1,explanation:'(1,12)^(1/12) − 1 ≈ 0,00949 ≈ 0,95% ao mês.'},
      {question:'“24% ao ano com capitalização mensal” corresponde a uma taxa efetiva anual de:',options:['24%','25%','26,82%','28%','30%'],answer:2,explanation:'A taxa mensal é 2%; 1,02¹² − 1 ≈ 26,82% ao ano.'},
      {question:'Um investimento rendeu 10% e a inflação foi 4%. A taxa real foi de aproximadamente:',options:['6%','5,77%','14%','4%','2,5%'],answer:1,explanation:'(1,10 ÷ 1,04) − 1 ≈ 0,0577, ou 5,77%. Subtrair 4 de 10 daria 6%, uma aproximação incorreta.'},
      {question:'Duas taxas de 1% ao mês, em dois meses, equivalem a:',options:['2%','2,01%','1,5%','2,1%','1%'],answer:1,explanation:'Os fatores se multiplicam: 1,01 × 1,01 = 1,0201, isto é, 2,01%.'}
    ]
  },
  'matematica::Matemática Financeira Avançada::Logaritmos Aplicados a Juros Compostos': {
    intro: 'Quando o prazo é a incógnita dos juros compostos, o logaritmo resolve. Aprenda a isolar n, estimar com a regra dos 72 e interpretar resultados fracionários.',
    article: `
      <section id="isolando"><h2>Isolando o prazo</h2>
      <p>A fórmula M = C(1 + i)ⁿ tem a incógnita no expoente. Para resolvê-la, aplicamos logaritmo aos dois lados: log M = log C + n · log(1 + i), o que dá n = log(M ÷ C) ÷ log(1 + i).</p>
      <p>Com capital de R$ 1 000 a 2% ao mês e montante de R$ 1 500, n = log 1,5 ÷ log 1,02 ≈ 0,1761 ÷ 0,0086 ≈ 20,5 meses. Como os juros são capitalizados mensalmente, o prazo efetivo é de 21 meses para atingir ou superar o valor.</p>
      <p>A mesma manipulação serve para descobrir a taxa: i = (M ÷ C)^(1/n) − 1. Se R$ 2 000 viraram R$ 2 400 em 8 meses, i = 1,2^(1/8) − 1 ≈ 2,30% ao mês.</p>
      <figure class="visual-block"><figcaption>Fórmulas com logaritmo</figcaption><p>n = log(M ÷ C) ÷ log(1 + i)</p><p>1 000 → 1 500 a 2%: n ≈ 20,5 meses</p><p>Tempo de dobra: n = log 2 ÷ log(1 + i)</p><p>Regra dos 72: 72 ÷ taxa percentual</p></figure></section>
      <section id="dobra"><h2>Tempo de dobra e regra dos 72</h2>
      <p>Para dobrar o capital, M ÷ C = 2 e n = log 2 ÷ log(1 + i). A 1% ao mês, n ≈ 0,3010 ÷ 0,00432 ≈ 69,7 meses; a 2% ao mês, cerca de 35 meses.</p>
      <p>A regra dos 72 é uma aproximação prática: o tempo de dobra é aproximadamente 72 dividido pela taxa percentual por período. A 1% ao mês, 72 meses (real: 69,7); a 6% ao ano, 12 anos (real: 11,9); a 12% ao ano, 6 anos (real: 6,1).</p>
      <p>A regra funciona bem para taxas entre 4% e 15% por período. Fora dessa faixa, o erro cresce, e o cálculo exato com logaritmos é mais confiável.</p>
      <div class="lesson-note"><strong>Prazo fracionário</strong><p>O resultado de n pode não ser inteiro, e isso é normal na matemática financeira: significa que o valor-alvo é atingido no meio do período. Em bancos, o prazo é arredondado para o próximo período de capitalização, e o valor final fica um pouco acima do desejado.</p></div></section>
      <section id="aplicacoes"><h2>Aplicações financeiras e demográficas</h2>
      <p>População que cresce 1,2% ao ano dobra em log 2 ÷ log 1,012 ≈ 58 anos. Bactérias que dobram a cada 30 minutos chegam a um milhão a partir de mil em log₂1 000 ≈ 10 períodos, ou 5 horas.</p>
      <p>Em financiamentos, o prazo também pode ser a incógnita: quanto tempo para quitar uma dívida pagando determinado valor por mês? A resposta vem da fórmula de amortização combinada com logaritmos.</p>
      <p>Em decaimento, o raciocínio é análogo: para saber quando resta certa fração, aplica-se logaritmo à expressão com base menor que 1. A matemática é a mesma, muda o contexto.</p></section>
      <section id="aplicacao"><h2>Resolvendo com logaritmos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Quanto tempo um capital de R$ 5 000 leva para triplicar a 1,5% ao mês?</h3><ol><li>Queremos M ÷ C = 3, então n = log 3 ÷ log 1,015.</li><li>log 3 ≈ 0,4771 e log 1,015 ≈ 0,00647.</li><li>n ≈ 0,4771 ÷ 0,00647 ≈ 73,8 meses.</li><li>Aproximadamente 6 anos e 2 meses.</li></ol><p>Conferindo: 1,015⁷³ ≈ 2,97 e 1,015⁷⁴ ≈ 3,02 — o capital triplica entre o 73º e o 74º mês. O valor fracionário indica exatamente isso.</p></div>
      <p>Se o objetivo fosse apenas dobrar, a conta seria log 2 ÷ log 1,015 ≈ 46,6 meses. Triplicar leva cerca de 1,57 vez o tempo de dobrar, e não 1,5 vez, porque o crescimento é exponencial.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>n = log(M ÷ C) ÷ log(1 + i) resolve o prazo; i = (M ÷ C)^(1/n) − 1 resolve a taxa. Tempo de dobra: log 2 ÷ log(1 + i), aproximado pela regra dos 72. Prazos fracionários são normais.</p></section>`,
    review: `<h2>Revisão · logaritmos e juros</h2><ul><li>n = log(M ÷ C) ÷ log(1 + i).</li><li>i = (M ÷ C)^(1/n) − 1.</li><li>Tempo de dobra: log 2 ÷ log(1 + i).</li><li>Regra dos 72: 72 ÷ taxa percentual.</li><li>Prazo fracionário indica que o alvo é atingido no meio do período.</li></ul><p><strong>Teste rápido:</strong> 1 000 → 1 500 a 2% ao mês ≈ 20,5 meses; dobrar a 1% ao mês ≈ 69,7 meses.</p>`,
    questions: [
      {question:'Um capital de R$ 1 000 a 2% ao mês leva quanto tempo para chegar a R$ 1 500?',options:['15 meses','20,5 meses','25 meses','30 meses','35 meses'],answer:1,explanation:'n = log 1,5 ÷ log 1,02 ≈ 0,1761 ÷ 0,0086 ≈ 20,5 meses.'},
      {question:'A fórmula para o tempo de dobra do capital é:',options:['n = 2 ÷ i','n = log 2 ÷ log(1 + i)','n = log(1 + i) ÷ log 2','n = i ÷ 2','n = 100 ÷ i'],answer:1,explanation:'Para M ÷ C = 2, aplica-se logaritmo: n = log 2 ÷ log(1 + i).'},
      {question:'Pela regra dos 72, um capital a 6% ao ano dobra em aproximadamente:',options:['6 anos','9 anos','12 anos','18 anos','72 anos'],answer:2,explanation:'72 ÷ 6 = 12 anos. O valor exato é log 2 ÷ log 1,06 ≈ 11,9 anos.'},
      {question:'R$ 2 000 viraram R$ 2 400 em 8 meses. A taxa mensal é aproximadamente:',options:['1,5%','2%','2,3%','3%','2,5%'],answer:2,explanation:'i = 1,2^(1/8) − 1 ≈ 0,0230 = 2,30% ao mês.'},
      {question:'Um prazo calculado de 20,5 meses significa que o valor-alvo é atingido:',options:['em 20 meses exatos','entre o 20º e o 21º mês','em 21 meses e meio','apenas em 30 meses','nunca'],answer:1,explanation:'O valor fracionário indica que o alvo é alcançado no meio do período seguinte, entre o 20º e o 21º mês.'}
    ]
  },
  'matematica::Matemática Financeira Avançada::Financiamento, Capitalização e Amortização': {
    intro: 'Em financiamentos, cada parcela tem juros e amortização. Entenda os sistemas de amortização, calcule parcelas e veja para onde vai o dinheiro pago.',
    article: `
      <section id="conceitos"><h2>Parcela, juros e amortização</h2>
      <p>Em um financiamento, a parcela é composta de duas partes: os juros do período, calculados sobre o saldo devedor, e a amortização, que reduz esse saldo. No início, a maior parte da parcela é juros; com o tempo, a amortização cresce.</p>
      <p>Se o saldo devedor é R$ 10 000 e a taxa é 1% ao mês, os juros do primeiro mês são R$ 100. Se a parcela é R$ 500, a amortização é R$ 400 e o saldo cai para R$ 9 600.</p>
      <p>O saldo devedor diminui a cada pagamento, então os juros do mês seguinte são menores — mas isso depende do sistema de amortização adotado.</p>
      <figure class="visual-block"><figcaption>Composição da parcela</figcaption><p>Parcela = juros + amortização</p><p>Juros = taxa × saldo devedor</p><p>Saldo novo = saldo anterior − amortização</p><p>Sistemas: Price (parcela fixa) e SAC (amortização fixa)</p></figure></section>
      <section id="price"><h2>Sistema Price: parcelas fixas</h2>
      <p>No sistema Price (ou francês), as parcelas são constantes. A fórmula é PMT = PV · i ÷ [1 − (1 + i)^(−n)], em que PV é o valor financiado, i a taxa por período e n o número de parcelas.</p>
      <p>Para R$ 1 000 a 1% ao mês em 12 parcelas: PMT = 10 ÷ (1 − 1,01⁻¹²) = 10 ÷ 0,11255 ≈ R$ 88,85.</p>
      <p>A primeira parcela tem R$ 10 de juros e R$ 78,85 de amortização. Na última, os juros são menores e a amortização, maior. O total pago é 12 × 88,85 ≈ R$ 1 066,20.</p></section>
      <section id="sac"><h2>Sistema SAC: amortização constante</h2>
      <p>No SAC (Sistema de Amortização Constante), a amortização é fixa: PV ÷ n. Os juros diminuem a cada mês, e por isso as parcelas são decrescentes.</p>
      <p>Para R$ 1 200 em 12 meses a 1%: amortização de R$ 100 por mês. Primeira parcela = 100 + 12 = R$ 112; segunda = 100 + 11 = R$ 111; e assim por diante até R$ 101.</p>
      <p>O SAC costuma resultar em juros totais menores, mas exige parcelas iniciais mais altas. A escolha depende da capacidade de pagamento e do custo efetivo, que inclui tarifas e seguros.</p>
      <div class="lesson-note"><strong>Capitalização e juros compostos</strong><p>Capitalizar é incorporar juros ao saldo para que rendam no período seguinte. Em financiamentos, a capitalização é o que faz a dívida crescer quando não há pagamento; em investimentos, é o que faz o patrimônio crescer mais rápido.</p></div></section>
      <section id="aplicacao"><h2>Analisando um financiamento</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um empréstimo de R$ 1 000 a 1% ao mês em 12 parcelas pelo sistema Price. Qual é a parcela e quanto de juros é pago no total?</h3><ol><li>PMT = 1 000 × 0,01 ÷ [1 − 1,01⁻¹²].</li><li>1,01⁻¹² ≈ 0,88745, então o denominador é 0,11255.</li><li>PMT ≈ 10 ÷ 0,11255 ≈ R$ 88,85.</li><li>Total pago: 12 × 88,85 ≈ R$ 1 066,20; juros ≈ R$ 66,20.</li></ol><p>Comparando com o SAC de mesmo prazo: amortização de R$ 83,33 por mês, parcelas de 93,33 a 84,17, total aproximadamente R$ 1 065 — ligeiramente menor. A diferença é pequena em prazos curtos e cresce em prazos longos.</p></div>
      <p>Em financiamentos longos, como imóveis em 30 anos, a diferença entre sistemas é significativa e o total de juros pode superar o valor financiado. Sempre leia o custo efetivo total antes de contratar.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Parcela = juros + amortização. Price: parcelas fixas, PMT = PV·i ÷ [1 − (1 + i)^(−n)]. SAC: amortização fixa, parcelas decrescentes. Capitalização é a incorporação de juros ao saldo.</p></section>`,
    review: `<h2>Revisão · financiamento e amortização</h2><ul><li>Parcela = juros (taxa × saldo) + amortização.</li><li>Price: parcelas constantes; SAC: amortização constante.</li><li>PMT = PV·i ÷ [1 − (1 + i)^(−n)].</li><li>No início, os juros dominam a parcela.</li><li>Capitalização incorpora juros ao saldo.</li></ul><p><strong>Teste rápido:</strong> 1 000 a 1% em 12 parcelas → PMT ≈ R$ 88,85; SAC → R$ 112 na primeira e R$ 101 na última.</p>`,
    questions: [
      {question:'Em um financiamento, a parcela é composta por:',options:['apenas amortização','juros e amortização','taxa e imposto','capital e montante','somente juros'],answer:1,explanation:'Cada parcela paga os juros do período e uma parte do principal (amortização).'},
      {question:'Com saldo devedor de R$ 10 000 e taxa de 1% ao mês, os juros do mês são:',options:['R$ 10','R$ 100','R$ 1 000','R$ 1 100','R$ 500'],answer:1,explanation:'1% de 10 000 = R$ 100. Se a parcela for R$ 500, a amortização é R$ 400.'},
      {question:'No sistema Price, o que é constante ao longo do financiamento?',options:['a amortização','os juros','a parcela','o saldo devedor','a taxa'],answer:2,explanation:'No Price, as parcelas são fixas; a amortização cresce e os juros diminuem ao longo do tempo.'},
      {question:'No SAC, a amortização é:',options:['crescente','constante','decrescente','igual aos juros','zero'],answer:1,explanation:'O SAC divide o valor financiado igualmente pelo número de parcelas, mantendo a amortização constante.'},
      {question:'Em um empréstimo de R$ 1 000 a 1% ao mês em 12 parcelas pelo Price, a parcela aproximada é:',options:['R$ 83,33','R$ 88,85','R$ 93,33','R$ 100,00','R$ 112,00'],answer:1,explanation:'PMT = 10 ÷ (1 − 1,01⁻¹²) ≈ 10 ÷ 0,11255 ≈ R$ 88,85.'}
    ]
  }
};
