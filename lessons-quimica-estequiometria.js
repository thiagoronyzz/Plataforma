// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaEstequiometria = {
  'quimica::Estequiometria, Gases e Soluções::Mol e Número de Avogadro': {
    intro: 'O mol é a ponte entre o mundo das partículas e as massas que se pesam no laboratório. Entenda a constante de Avogadro e por que ela existe.',
    article: `
      <section id="mol"><h2>O que é mol</h2>
      <p>Mol é a unidade de quantidade de matéria do SI. Um mol contém exatamente 6,022 140 76 × 10²³ entidades — átomos, moléculas, íons ou elétrons —, valor conhecido como constante de Avogadro (Nₐ).</p>
      <p>A definição é análoga à da dúzia: assim como 1 dúzia = 12 unidades, 1 mol = 6,022 × 10²³ unidades. A escolha desse número não é arbitrária: foi feita para que a massa de um mol em gramas coincida numericamente com a massa atômica ou molecular em u.</p>
      <p>Assim, 1 mol de carbono-12 tem 12 g; 1 mol de água tem 18 g; 1 mol de H₂ tem 2 g. A massa em gramas por mol é a massa molar (M).</p>
      <figure class="visual-block"><figcaption>Relações fundamentais</figcaption><p>n = m / M (mol = massa / massa molar)</p><p>N = n × 6,022 × 10²³</p><p>1 mol de gás nas CNTP ≈ 22,4 L</p><p>1 mol de qualquer substância = 6,022 × 10²³ entidades</p></figure></section>
      <section id="avogadro"><h2>A constante e seu uso</h2>
      <p>O número de partículas é obtido multiplicando a quantidade de matéria pela constante: em 0,5 mol de água há 3,011 × 10²³ moléculas. Em 2 mols de átomos de ferro, 1,204 × 10²⁴ átomos.</p>
      <p>Como o número é enorme, a quantidade de matéria em problemas reais costuma ser pequena. Uma gota de água, com cerca de 0,05 g, contém aproximadamente 1,7 × 10²¹ moléculas.</p>
      <p>O conceito foi proposto por Avogadro em 1811 para explicar os volumes de gases, mas só foi quantificado no século XX. Desde 2019, o mol é definido fixando-se o valor exato da constante.</p>
      <div class="lesson-note"><strong>Cuidado com a entidade</strong><p>Um mol de H₂ tem 6,022 × 10²³ moléculas, mas 1,204 × 10²⁴ átomos de hidrogênio, porque cada molécula tem dois átomos. Leia sempre qual entidade a questão pede.</p></div></section>
      <section id="calculos"><h2>Cálculos básicos</h2>
      <p>Três fórmulas resolvem a maioria dos problemas: n = m/M, N = n × Nₐ e, para gases nas CNTP, V = n × 22,4 L. Converter entre elas exige apenas identificar o que foi dado.</p>
      <p>Exemplo: 88 g de CO₂ (M = 44 g/mol) correspondem a 2 mols, ou 1,204 × 10²⁴ moléculas, ou 44,8 L nas CNTP.</p>
      <p>Em soluções, usa-se concentração em mol/L: n = C × V(L). Uma solução 0,5 mol/L em 200 mL contém 0,1 mol de soluto.</p></section>
      <section id="aplicacao"><h2>Resolvendo com mols</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Quantas moléculas há em 9 g de água? E quantos átomos de hidrogênio? (H₂O = 18 g/mol)</h3><ol><li>n = 9/18 = 0,5 mol de água.</li><li>N = 0,5 × 6,022 × 10²³ = 3,011 × 10²³ moléculas.</li><li>Cada molécula tem 2 átomos de H.</li><li>Átomos de H = 2 × 3,011 × 10²³ = 6,022 × 10²³.</li></ol><p>Note que 0,5 mol de água contém 1 mol de átomos de hidrogênio e 0,5 mol de átomos de oxigênio. Separar as entidades evita confusão nos cálculos seguintes.</p></div>
      <p>Na prática laboratorial, o mol permite converter uma massa pesada em número de partículas e, assim, prever quantidades de reagentes e produtos.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>1 mol = 6,022 × 10²³ entidades. n = m/M; N = n·Nₐ; V = n·22,4 L nas CNTP. Massa molar em g/mol é numericamente igual à massa atômica ou molecular. Confira a entidade pedida.</p></section>`,
    review: `<h2>Revisão · mol e Avogadro</h2><ul><li>1 mol = 6,022 × 10²³ entidades.</li><li>n = m / M.</li><li>N = n × 6,022 × 10²³.</li><li>1 mol de gás nas CNTP ≈ 22,4 L.</li><li>1 mol de H₂O tem 2 mols de átomos de H.</li></ul><p><strong>Teste rápido:</strong> 9 g de água = 0,5 mol = 3,011 × 10²³ moléculas.</p>`,
    questions: [
      {question:'Um mol de qualquer substância contém:',options:['6,022 × 10²³ entidades','22,4 entidades','1 g de matéria','1000 partículas','6,022 entidades'],answer:0,explanation:'O mol é a quantidade de matéria que contém a constante de Avogadro de entidades.'},
      {question:'A massa de 1 mol de água (H₂O = 18 u) é:',options:['18 g','9 g','36 g','1 g','180 g'],answer:0,explanation:'A massa molar da água é 18 g/mol, portanto 1 mol pesa 18 g.'},
      {question:'Quantos mols há em 88 g de CO₂ (M = 44 g/mol)?',options:['0,5','1','2','4','44'],answer:2,explanation:'n = m/M = 88/44 = 2 mols de CO₂.'},
      {question:'Em 1 mol de moléculas de H₂, o número de átomos de hidrogênio é:',options:['6,022 × 10²³','3,011 × 10²³','1,204 × 10²⁴','1,204 × 10²³','2'],answer:2,explanation:'Cada molécula tem 2 átomos de H, então 2 × 6,022 × 10²³ = 1,204 × 10²⁴ átomos.'},
      {question:'Nas CNTP, 1 mol de gás ideal ocupa aproximadamente:',options:['1 L','22,4 L','24,5 L','2,24 L','44,8 L'],answer:1,explanation:'O volume molar nas CNTP é 22,4 L por mol.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Massa Molar': {
    intro: 'A massa molar conecta a fórmula de uma substância à sua massa em gramas por mol. É o primeiro cálculo de qualquer problema estequiométrico.',
    article: `
      <section id="conceito"><h2>Massa atômica e massa molar</h2>
      <p>A massa atômica de um elemento é a média ponderada das massas de seus isótopos, expressa em unidades de massa atômica (u). O carbono tem 12,011 u; o hidrogênio, 1,008 u; o oxigênio, 15,999 u.</p>
      <p>A massa molar (M) é a massa de 1 mol da substância, em g/mol. Numericamente, coincide com a massa molecular em u. Para a água, 18 u correspondem a 18 g/mol.</p>
      <p>Para obter a massa molar de uma substância, soma-se a massa atômica de cada átomo da fórmula. Em compostos hidratados, inclui-se a água de hidratação.</p>
      <figure class="visual-block"><figcaption>Massas molares úteis</figcaption><p>H₂O = 18 g/mol</p><p>CO₂ = 44 g/mol</p><p>NaCl = 58,5 g/mol</p><p>H₂SO₄ = 98 g/mol</p><p>CaCO₃ = 100 g/mol</p></figure></section>
      <section id="calculo"><h2>Calculando a massa molar</h2>
      <p>H₂SO₄: 2(1) + 32 + 4(16) = 98 g/mol. Ca₃(PO₄)₂: 3(40) + 2(31) + 8(16) = 120 + 62 + 128 = 310 g/mol.</p>
      <p>CuSO₄·5H₂O: 64 + 32 + 64 + 5(18) = 250 g/mol. A água de hidratação representa 90 g, isto é, 36% da massa total.</p>
      <p>Em misturas, usa-se a massa molar média ponderada pela composição. O ar atmosférico, por exemplo, tem massa molar média de aproximadamente 29 g/mol.</p>
      <div class="lesson-note"><strong>Arredondamento</strong><p>Em provas, costuma-se usar valores inteiros: H = 1, C = 12, N = 14, O = 16, Na = 23, S = 32, Cl = 35,5, Ca = 40, Fe = 56. Arredondar demais pode alterar a alternativa correta.</p></div></section>
      <section id="uso"><h2>Da massa à quantidade de matéria</h2>
      <p>A relação n = m/M é a mais usada. Com 49 g de H₂SO₄, tem-se 0,5 mol; com 5,85 g de NaCl, 0,1 mol.</p>
      <p>Na direção inversa, m = n × M. Para preparar 0,25 mol de CaCO₃, pesam-se 25 g.</p>
      <p>Em soluções, a massa molar permite converter concentração em g/L para mol/L: 98 g/L de H₂SO₄ equivale a 1 mol/L.</p></section>
      <section id="aplicacao"><h2>Massa molar na prática</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual é a massa molar do sulfato de alumínio Al₂(SO₄)₃? Quantos gramas há em 0,2 mol?</h3><ol><li>Al: 2 × 27 = 54.</li><li>S: 3 × 32 = 96.</li><li>O: 12 × 16 = 192.</li><li>M = 54 + 96 + 192 = 342 g/mol.</li><li>m = 0,2 × 342 = 68,4 g.</li></ol><p>O cuidado principal é multiplicar o grupo (SO₄) por 3, o que dá 3 enxofres e 12 oxigênios. Esse é o erro mais frequente em fórmulas com parênteses.</p></div>
      <p>A massa molar também aparece na dosagem de medicamentos, no cálculo de fertilizantes e no controle de qualidade industrial.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Massa molar = soma das massas atômicas da fórmula, em g/mol. n = m/M e m = n·M. Cuidado com parênteses e com a água de hidratação.</p></section>`,
    review: `<h2>Revisão · massa molar</h2><ul><li>M em g/mol é numericamente igual à massa molecular em u.</li><li>Soma-se a massa de cada átomo da fórmula.</li><li>n = m/M.</li><li>H₂SO₄ = 98 g/mol; CaCO₃ = 100 g/mol.</li><li>Hidratos incluem a água de cristalização.</li></ul><p><strong>Teste rápido:</strong> Al₂(SO₄)₃ = 342 g/mol; 0,2 mol = 68,4 g.</p>`,
    questions: [
      {question:'A massa molar da água (H = 1, O = 16) é:',options:['16 g/mol','17 g/mol','18 g/mol','20 g/mol','36 g/mol'],answer:2,explanation:'2 × 1 + 16 = 18 g/mol.'},
      {question:'A massa molar do CO₂ (C = 12, O = 16) é:',options:['28 g/mol','32 g/mol','44 g/mol','48 g/mol','56 g/mol'],answer:2,explanation:'12 + 2 × 16 = 44 g/mol.'},
      {question:'Quantos mols há em 49 g de H₂SO₄ (M = 98 g/mol)?',options:['0,25','0,5','1','2','49'],answer:1,explanation:'n = 49/98 = 0,5 mol.'},
      {question:'A massa molar do CaCO₃ (Ca = 40, C = 12, O = 16) é:',options:['68 g/mol','84 g/mol','100 g/mol','116 g/mol','56 g/mol'],answer:2,explanation:'40 + 12 + 3 × 16 = 100 g/mol.'},
      {question:'Para preparar 0,25 mol de NaCl (M = 58,5 g/mol), a massa necessária é aproximadamente:',options:['5,85 g','11,7 g','14,6 g','23,4 g','58,5 g'],answer:2,explanation:'m = 0,25 × 58,5 ≈ 14,6 g.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Cálculo de Fórmulas': {
    intro: 'A partir da composição percentual ou das massas de cada elemento, é possível chegar à fórmula mínima e à fórmula molecular de um composto.',
    article: `
      <section id="percentual"><h2>Fórmula percentual</h2>
      <p>A fórmula percentual indica a proporção em massa de cada elemento. Para a água, H₂O: massa total 18 g; hidrogênio 2 g (11,1%) e oxigênio 16 g (88,9%).</p>
      <p>O cálculo é direto: divide-se a massa do elemento pela massa molar e multiplica-se por 100. Para o CO₂: carbono 12/44 = 27,3%; oxigênio 32/44 = 72,7%.</p>
      <p>A fórmula percentual é útil na análise de minérios e ligas, quando a composição em massa é o dado disponível experimentalmente.</p>
      <figure class="visual-block"><figcaption>Caminho das fórmulas</figcaption><p>% em massa → mols de cada elemento</p><p>Divide-se pelo menor valor → fórmula mínima</p><p>Massa da fórmula mínima × n = massa molar</p><p>n inteiro → fórmula molecular</p></figure></section>
      <section id="minima"><h2>Fórmula mínima</h2>
      <p>A fórmula mínima (ou empírica) mostra a menor proporção inteira entre os átomos. Para chegar a ela, convertem-se as massas (ou porcentagens) em mols e dividem-se os valores pelo menor deles.</p>
      <p>Exemplo: um composto tem 40% de C, 6,7% de H e 53,3% de O. Em 100 g: 3,33 mol de C; 6,7 mol de H; 3,33 mol de O. Dividindo por 3,33: C₁H₂O₁, ou CH₂O.</p>
      <p>Se os resultados não forem inteiros, multiplica-se por um fator comum: proporções 1 : 1,5 viram 2 : 3. Fatores típicos são 2, 3 e 4.</p>
      <div class="lesson-note"><strong>Fórmula mínima ≠ fórmula molecular</strong><p>CH₂O é a fórmula mínima da glicose, mas a molécula real é C₆H₁₂O₆. A mínima descreve a proporção; a molecular, o número real de átomos.</p></div></section>
      <section id="molecular"><h2>Fórmula molecular</h2>
      <p>A fórmula molecular é um múltiplo inteiro da mínima: massa molar = n × massa da fórmula mínima. Determina-se n dividindo a massa molar experimental pela massa da fórmula mínima.</p>
      <p>Para a glicose, a fórmula mínima CH₂O tem massa 30 g/mol. Como a massa molar é 180 g/mol, n = 6 e a fórmula molecular é C₆H₁₂O₆.</p>
      <p>A massa molar experimental vem de técnicas como espectrometria de massas, crioscopia ou ebuliometria — a escolha depende da amostra disponível.</p></section>
      <section id="aplicacao"><h2>Do dado à fórmula</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um composto tem 39,8% de Cu, 20,1% de S e 40,1% de O, com massa molar 159,5 g/mol. Determine as fórmulas mínima e molecular.</h3><ol><li>Mols em 100 g: Cu 39,8/63,5 = 0,627; S 20,1/32 = 0,628; O 40,1/16 = 2,506.</li><li>Divide-se pelo menor (0,627): 1 : 1 : 4.</li><li>Fórmula mínima: CuSO₄, com massa 63,5 + 32 + 64 = 159,5 g/mol.</li><li>n = 159,5/159,5 = 1, então a fórmula molecular é igual à mínima.</li></ol><p>O resultado confirma o sulfato de cobre(II), o mesmo composto azul usado em cristais hidratados. Quando n = 1, a fórmula mínima e a molecular coincidem — o que acontece com muitos sais inorgânicos.</p></div>
      <p>Em análise orgânica, a sequência clássica é: composição percentual, fórmula mínima e, por fim, fórmula molecular confirmada por espectrometria.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>% em massa → mols → divide pelo menor → fórmula mínima. Massa molar / massa da mínima = n. Fórmula molecular = n × mínima. Resultados fracionários pedem multiplicação por fator inteiro.</p></section>`,
    review: `<h2>Revisão · cálculo de fórmulas</h2><ul><li>Fórmula percentual: massa do elemento / massa molar × 100.</li><li>Mínima: menor proporção inteira.</li><li>Massa molar = n × massa da mínima.</li><li>CH₂O é a mínima da glicose C₆H₁₂O₆.</li><li>Proporções fracionárias pedem fator inteiro.</li></ul><p><strong>Teste rápido:</strong> CH₂O com massa molar 180 → C₆H₁₂O₆ (n = 6).</p>`,
    questions: [
      {question:'A porcentagem em massa de oxigênio no CO₂ (M = 44) é aproximadamente:',options:['27%','44%','50%','73%','88%'],answer:3,explanation:'32/44 ≈ 0,727, ou 72,7% de oxigênio.'},
      {question:'A fórmula mínima de um composto com 40% C, 6,7% H e 53,3% O é:',options:['CHO','CH₂O','C₂H₄O₂','C₆H₁₂O₆','CH₄O'],answer:1,explanation:'As proporções em mol são 3,33 : 6,7 : 3,33, que divididas por 3,33 dão 1 : 2 : 1, ou CH₂O.'},
      {question:'Se a fórmula mínima é CH₂O e a massa molar é 60 g/mol, a fórmula molecular é:',options:['CH₂O','C₂H₄O₂','C₃H₆O₃','C₄H₈O₄','C₆H₁₂O₆'],answer:1,explanation:'A massa da mínima é 30 g/mol; n = 60/30 = 2, logo C₂H₄O₂.'},
      {question:'A fórmula mínima representa:',options:['o número real de átomos','a menor proporção inteira entre os átomos','a massa em gramas','o volume do composto','a densidade'],answer:1,explanation:'A fórmula mínima mostra apenas a proporção mais simples; a molecular traz o número real.'},
      {question:'A determinação da massa molar experimental é necessária para:',options:['calcular a porcentagem','passar da fórmula mínima à molecular','balancear equações','medir o pH','determinar o NOX'],answer:1,explanation:'Comparar a massa molar com a massa da fórmula mínima fornece o fator n.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Volume Molar dos Gases': {
    intro: 'Nas mesmas condições de temperatura e pressão, um mol de qualquer gás ocupa o mesmo volume. Esse é o atalho que liga estequiometria e gases.',
    article: `
      <section id="lei"><h2>A lei de Avogadro</h2>
      <p>Volumes iguais de gases diferentes, nas mesmas condições de temperatura e pressão, contêm o mesmo número de moléculas. É a lei de Avogadro, base do conceito de volume molar.</p>
      <p>Por consequência, um mol de qualquer gás ideal ocupa o mesmo volume. Nas CNTP (0 °C e 1 atm), esse valor é 22,4 L/mol; nas condições ambiente (25 °C e 1 atm), 24,5 L/mol.</p>
      <p>Isso vale para gases ideais; gases reais se aproximam desse comportamento em baixas pressões e temperaturas moderadas. Em altas pressões, há desvios apreciáveis.</p>
      <figure class="visual-block"><figcaption>Equação geral dos gases</figcaption><p>PV = nRT</p><p>R = 0,082 atm·L/(mol·K)</p><p>CNTP: 0 °C = 273 K; 1 atm</p><p>1 mol nas CNTP → 22,4 L</p></figure></section>
      <section id="cnpt"><h2>Usando o volume molar</h2>
      <p>Com o volume molar, converte-se volume em mols sem passar pela massa: 44,8 L de O₂ nas CNTP correspondem a 2 mols. A relação inversa também vale: 0,25 mol de gás ocupa 5,6 L.</p>
      <p>Em reações com gases, as proporções em volume coincidem com as proporções em mol, desde que todos estejam na mesma condição. Em 2H₂ + O₂ → 2H₂O(g), 2 L de H₂ reagem com 1 L de O₂.</p>
      <p>Quando as condições diferem, usa-se PV = nRT para cada gás ou a lei combinada P₁V₁/T₁ = P₂V₂/T₂, lembrando que a temperatura deve estar em kelvin.</p>
      <div class="lesson-note"><strong>CNTP mudaram de definição</strong><p>O antigo padrão usava 0 °C e 1 atm (22,4 L). A IUPAC adota 0 °C e 100 kPa, com volume de 22,7 L. Leia o enunciado para saber qual valor usar.</p></div></section>
      <section id="misto"><h2>Misturas gasosas</h2>
      <p>Em uma mistura, cada gás exerce pressão parcial proporcional à sua fração em mol (lei de Dalton): P_total = P₁ + P₂ + …. A fração molar é o número de mols do gás dividido pelo total.</p>
      <p>Se uma mistura tem 3 mols de N₂ e 1 mol de O₂, a fração de N₂ é 0,75 e sua pressão parcial é 75% da total.</p>
      <p>O volume molar médio da mistura também é 22,4 L/mol nas CNTP, pois depende do número total de mols, não da identidade das moléculas.</p></section>
      <section id="aplicacao"><h2>Estequiometria com gases</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual volume de CO₂ nas CNTP se forma na combustão completa de 0,5 mol de CH₄?</h3><ol><li>Equação: CH₄ + 2O₂ → CO₂ + 2H₂O.</li><li>Proporção: 1 mol de CH₄ gera 1 mol de CO₂.</li><li>0,5 mol de CH₄ gera 0,5 mol de CO₂.</li><li>V = 0,5 × 22,4 = 11,2 L nas CNTP.</li></ol><p>O oxigênio consumido seria 1 mol, ou 22,4 L. Como os volumes estão na mesma condição, a proporção 1 : 2 : 1 vale diretamente entre litros.</p></div>
      <p>Em processos industriais, medir volumes é mais prático que pesar gases. Por isso o volume molar é ferramenta central no controle de fornos, motores e reatores.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Lei de Avogadro: mesmo volume, mesmas condições → mesmo número de moléculas. 22,4 L/mol nas CNTP; 24,5 L/mol a 25 °C. PV = nRT para outras condições; proporções em volume = proporções em mol.</p></section>`,
    review: `<h2>Revisão · volume molar</h2><ul><li>1 mol de gás nas CNTP ocupa 22,4 L.</li><li>A 25 °C e 1 atm, 24,5 L/mol.</li><li>PV = nRT com R = 0,082.</li><li>Proporções em volume = proporções em mol.</li><li>Lei de Dalton: pressões parciais somam a total.</li></ul><p><strong>Teste rápido:</strong> 0,5 mol de CO₂ nas CNTP ocupa 11,2 L.</p>`,
    questions: [
      {question:'Nas CNTP, 1 mol de qualquer gás ideal ocupa:',options:['1 L','11,2 L','22,4 L','24,5 L','44,8 L'],answer:2,explanation:'O volume molar nas CNTP é 22,4 L por mol.'},
      {question:'44,8 L de O₂ nas CNTP correspondem a:',options:['0,5 mol','1 mol','2 mols','4 mols','22,4 mols'],answer:2,explanation:'n = V/22,4 = 44,8/22,4 = 2 mols.'},
      {question:'Na reação 2H₂ + O₂ → 2H₂O, 4 L de H₂ consomem, nas mesmas condições:',options:['1 L de O₂','2 L de O₂','4 L de O₂','8 L de O₂','22,4 L de O₂'],answer:1,explanation:'A proporção em volume é 2 : 1; para 4 L de H₂, são 2 L de O₂.'},
      {question:'A equação geral dos gases ideais é:',options:['PV = nRT','P = nV','V = nR','PV = RT','P/V = nT'],answer:0,explanation:'PV = nRT relaciona pressão, volume, quantidade de matéria e temperatura absoluta.'},
      {question:'Em uma mistura de 3 mols de N₂ e 1 mol de O₂, a fração molar do N₂ é:',options:['0,25','0,33','0,5','0,75','1'],answer:3,explanation:'3/4 = 0,75, então a pressão parcial do N₂ é 75% da pressão total.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Relações Estequiométricas': {
    intro: 'Relações estequiométricas são as proporções entre reagentes e produtos. Com a equação balanceada, qualquer quantidade pode ser convertida em outra.',
    article: `
      <section id="base"><h2>O papel da equação balanceada</h2>
      <p>Os coeficientes de uma equação balanceada indicam a proporção em mols entre todas as substâncias. Em 2H₂ + O₂ → 2H₂O, dois mols de hidrogênio reagem com um mol de oxigênio formando dois mols de água.</p>
      <p>Essa proporção é fixa e vale para qualquer escala: 2 dúzias de H₂ com 1 dúzia de O₂, ou 2 mols com 1 mol. Sem balanceamento correto, todo o cálculo fica errado.</p>
      <p>A proporção em mols pode ser convertida em massa, volume ou número de partículas, conforme o dado e o que se pede. O mol é a moeda comum entre essas grandezas.</p>
      <figure class="visual-block"><figcaption>Roteiro de cálculo</figcaption><p>1. Balanceie a equação</p><p>2. Converta o dado em mols</p><p>3. Aplique a proporção dos coeficientes</p><p>4. Converta o resultado na unidade pedida</p></figure></section>
      <section id="massas"><h2>Cálculos entre massas</h2>
      <p>Para massa-massa: converta a massa dada em mols, aplique a proporção e volte para massa. Em 2H₂ + O₂ → 2H₂O, 4 g de H₂ (2 mols) reagem com 32 g de O₂ e formam 36 g de água.</p>
      <p>Uma regra de três com as massas também funciona, desde que se use a proporção da equação: 4 g de H₂ — 36 g de H₂O, logo 8 g de H₂ — 72 g de água.</p>
      <p>Exercício típico: quantos gramas de CO₂ são produzidos na combustão completa de 44 g de propano? A equação C₃H₈ + 5O₂ → 3CO₂ + 4H₂O mostra 1 mol (44 g) de propano gerando 3 mols (132 g) de CO₂.</p>
      <div class="lesson-note"><strong>Nunca use a proporção em massa direta</strong><p>A proporção 1 : 3 é em mols, não em gramas. Comparar massas sem converter é o erro que mais derruba questões de estequiometria.</p></div></section>
      <section id="outras"><h2>Massa-volume e volume-volume</h2>
      <p>Quando um dos participantes é gasoso, usa-se o volume molar. Para saber o volume de CO₂ nas CNTP produzido por 100 g de CaCO₃: 1 mol (100 g) gera 1 mol (22,4 L).</p>
      <p>Se todos forem gases nas mesmas condições, a proporção dos coeficientes vale diretamente para volumes: em N₂ + 3H₂ → 2NH₃, 1 L de N₂ reage com 3 L de H₂.</p>
      <p>Em soluções, usa-se concentração: n = C × V. Assim é possível relacionar volume de solução, mols e massa de produto em uma única cadeia de cálculos.</p></section>
      <section id="aplicacao"><h2>Cadeia completa</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual massa de água se forma na combustão completa de 11,2 L de etano (C₂H₆) nas CNTP?</h3><ol><li>Equação: 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O.</li><li>Mols de etano: 11,2/22,4 = 0,5 mol.</li><li>Proporção: 2 mols de etano → 6 mols de água; 0,5 mol → 1,5 mol.</li><li>Massa: 1,5 × 18 = 27 g de água.</li></ol><p>Três conversões apareceram: volume para mol, proporção da equação e mol para massa. Registrar cada etapa evita erros e facilita a conferência.</p></div>
      <p>As relações estequiométricas sustentam o cálculo de custos industriais, a dosagem de reagentes e o controle de emissões em processos de combustão.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Balanceie primeiro. Converta o dado em mols, aplique a proporção dos coeficientes e volte à unidade pedida. Massa, volume e partículas se conectam pelo mol.</p></section>`,
    review: `<h2>Revisão · relações estequiométricas</h2><ul><li>Coeficientes dão a proporção em mols.</li><li>Roteiro: balancear, converter, aplicar, converter.</li><li>4 g de H₂ + 32 g de O₂ → 36 g de H₂O.</li><li>Gases nas mesmas condições: proporção em volume.</li><li>Nunca aplique proporção direta em massa.</li></ul><p><strong>Teste rápido:</strong> 0,5 mol de C₂H₆ gera 1,5 mol de H₂O, ou 27 g.</p>`,
    questions: [
      {question:'Na equação 2H₂ + O₂ → 2H₂O, a proporção em mols entre H₂ e O₂ é:',options:['1 : 1','2 : 1','1 : 2','2 : 2','3 : 1'],answer:1,explanation:'Os coeficientes indicam 2 mols de H₂ para 1 mol de O₂.'},
      {question:'A combustão completa de 44 g de propano (C₃H₈, 44 g/mol) produz quantos gramas de CO₂ (44 g/mol)?',options:['44 g','88 g','132 g','176 g','264 g'],answer:2,explanation:'1 mol de propano gera 3 mols de CO₂: 3 × 44 = 132 g.'},
      {question:'100 g de CaCO₃ (100 g/mol) produzem, nas CNTP, que volume de CO₂?',options:['11,2 L','22,4 L','44,8 L','2,24 L','1 L'],answer:1,explanation:'1 mol de carbonato gera 1 mol de gás, que nas CNTP ocupa 22,4 L.'},
      {question:'Para relacionar massas de reagentes e produtos, é indispensável:',options:['conhecer a densidade','usar a equação balanceada','medir o pH','conhecer a cor','usar catalisador'],answer:1,explanation:'A proporção correta vem dos coeficientes da equação balanceada.'},
      {question:'Em N₂ + 3H₂ → 2NH₃, 2 L de N₂ reagem com:',options:['1 L de H₂','2 L de H₂','3 L de H₂','6 L de H₂','4 L de H₂'],answer:3,explanation:'A proporção em volume é 1 : 3; para 2 L de N₂, são necessários 6 L de H₂.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Reagente Limitante e em Excesso': {
    intro: 'Quando as quantidades não seguem a proporção, um reagente acaba antes. Identificar o limitante é o que garante o cálculo correto do produto.',
    article: `
      <section id="conceito"><h2>Limitante e excesso</h2>
      <p>O <strong>reagente limitante</strong> é consumido totalmente e determina a quantidade máxima de produto. O <strong>reagente em excesso</strong> sobra ao final da reação.</p>
      <p>Uma analogia: para montar bicicletas são necessárias 2 rodas e 1 quadro. Com 10 rodas e 3 quadros, os quadros limitam a produção a 3 bicicletas, e sobram 4 rodas.</p>
      <p>Em química, a comparação é feita em mols e com os coeficientes da equação. A quantidade de cada reagente dividida por seu coeficiente indica quanto “rende” cada um.</p>
      <figure class="visual-block"><figcaption>Como decidir</figcaption><p>n(reagente) ÷ coeficiente</p><p>Menor resultado → limitante</p><p>Maior resultado → em excesso</p><p>Produto calculado pelo limitante</p></figure></section>
      <section id="metodo"><h2>Método de resolução</h2>
      <p>Primeiro, balanceie a equação. Depois, converta as quantidades dadas em mols. Em seguida, divida cada quantidade pelo respectivo coeficiente e compare.</p>
      <p>O menor quociente aponta o limitante. A partir dele, aplique a proporção para calcular produto e a massa consumida do outro reagente; o que sobra é a diferença.</p>
      <p>Se todas as quantidades estiverem exatamente na proporção, não há excesso: os reagentes são consumidos por completo e a mistura é chamada de estequiométrica.</p>
      <div class="lesson-note"><strong>Erro clássico</strong><p>Usar a maior quantidade como base do cálculo. O produto sempre depende do limitante, porque é ele que acaba primeiro e interrompe a reação.</p></div></section>
      <section id="excesso"><h2>Calculando o excesso</h2>
      <p>Depois de achar o limitante, calcule quanto do outro reagente foi consumido, usando a proporção. A massa restante é a diferença entre o inicial e o consumido.</p>
      <p>Em 2H₂ + O₂ → 2H₂O com 6 mols de H₂ e 2 mols de O₂: H₂ dá 6/2 = 3; O₂ dá 2/1 = 2. O oxigênio é limitante; consomem-se 4 mols de H₂ e sobram 2 mols.</p>
      <p>Formam-se 4 mols de água, ou 72 g. A massa total se conserva: 12 g de H₂ + 64 g de O₂ = 76 g; 72 g de água + 4 g de H₂ restante = 76 g.</p></section>
      <section id="aplicacao"><h2>Um caso completo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Misturam-se 56 g de N₂ (28 g/mol) e 12 g de H₂ (2 g/mol) em N₂ + 3H₂ → 2NH₃. Qual é o limitante e quantos gramas de NH₃ (17 g/mol) se formam?</h3><ol><li>Mols: N₂ = 2; H₂ = 6.</li><li>Quocientes: N₂ 2/1 = 2; H₂ 6/3 = 2.</li><li>Os quocientes são iguais: mistura estequiométrica, sem excesso.</li><li>Produto: 2 × 2 = 4 mols de NH₃ = 68 g.</li></ol><p>Se fossem 12 g de H₂ e apenas 28 g de N₂ (1 mol), o nitrogênio seria limitante: 1 mol geraria 2 mols de NH₃ (34 g) e sobrariam 3 mols de H₂.</p></div>
      <p>Em processos industriais, o reagente mais caro costuma ser o limitante, e o mais barato é usado em excesso para garantir seu consumo completo.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Divida mols pelo coeficiente: o menor quociente é o limitante. O produto depende dele. Excesso = inicial − consumido. Se os quocientes coincidem, não há excesso.</p></section>`,
    review: `<h2>Revisão · limitante e excesso</h2><ul><li>Limitante é consumido totalmente.</li><li>Compare n ÷ coeficiente.</li><li>Produto calculado pelo limitante.</li><li>Excesso = inicial − consumido.</li><li>Quocientes iguais = mistura estequiométrica.</li></ul><p><strong>Teste rápido:</strong> 6 mols de H₂ e 2 mols de O₂ → O₂ é limitante; formam-se 4 mols de água.</p>`,
    questions: [
      {question:'O reagente limitante é aquele que:',options:['sobra ao final','é consumido totalmente','tem maior massa','tem maior massa molar','não participa'],answer:1,explanation:'O limitante se esgota primeiro e define a quantidade máxima de produto.'},
      {question:'Para identificar o limitante, deve-se dividir a quantidade de cada reagente por:',options:['sua massa molar','seu coeficiente na equação','seu volume','seu número atômico','sua densidade'],answer:1,explanation:'O menor quociente entre mols e coeficiente indica o reagente limitante.'},
      {question:'Em 2H₂ + O₂ → 2H₂O, com 6 mols de H₂ e 2 mols de O₂, o limitante é:',options:['H₂','O₂','ambos','nenhum','a água'],answer:1,explanation:'H₂: 6/2 = 3; O₂: 2/1 = 2. O menor quociente é do oxigênio.'},
      {question:'Nesse mesmo caso, quantos mols de água se formam?',options:['2','3','4','6','8'],answer:2,explanation:'2 mols de O₂ geram 4 mols de H₂O, conforme a proporção 1 : 2.'},
      {question:'Se as quantidades dos reagentes estão exatamente na proporção da equação:',options:['há excesso de um deles','não há excesso','a reação não ocorre','o produto dobra','o limitante é o de maior massa'],answer:1,explanation:'Quando todos os quocientes coincidem, a mistura é estequiométrica e não sobra reagente.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Rendimento de Reações': {
    intro: 'Nem toda reação converte 100% dos reagentes em produto. O rendimento compara o que se obteve com o que a estequiometria previa.',
    article: `
      <section id="conceito"><h2>Rendimento teórico e real</h2>
      <p>O <strong>rendimento teórico</strong> é a quantidade de produto prevista pela estequiometria, supondo reação completa e 100% de conversão.</p>
      <p>O <strong>rendimento real</strong> é a massa efetivamente obtida. A diferença aparece por reações secundárias, perdas na manipulação, impurezas, equilíbrio químico e limitações do processo.</p>
      <p>O rendimento percentual é a razão entre real e teórico: R(%) = (massa real / massa teórica) × 100. Um rendimento de 80% significa que se obtém 80% do previsto.</p>
      <figure class="visual-block"><figcaption>Fórmulas do rendimento</figcaption><p>R = m_real / m_teórica × 100</p><p>m_real = m_teórica × R/100</p><p>Perdas = m_teórica − m_real</p><p>Rendimento nunca passa de 100%</p></figure></section>
      <section id="calculo"><h2>Calculando o rendimento</h2>
      <p>Primeiro, calcule o rendimento teórico pelo limitante. Depois, compare com a massa obtida. Exemplo: a estequiometria prevê 100 g de produto e se obtêm 75 g; o rendimento é 75%.</p>
      <p>Na direção inversa, se o rendimento é 90% e o teórico é 50 g, espera-se obter 45 g. Para produzir 45 g com 90% de rendimento, seria necessário planejar 50 g teóricos.</p>
      <p>Em processos industriais, rendimentos de 90% a 95% já são considerados muito bons. Em sínteses orgânicas complexas, valores de 40% a 70% são comuns e aceitáveis.</p>
      <div class="lesson-note"><strong>Rendimento não corrige erro de cálculo</strong><p>Se o valor calculado passar de 100%, há erro na estequiometria, na pureza considerada ou no balanceamento. Rendimento superior a 100% indica problema nos dados.</p></div></section>
      <section id="fatores"><h2>O que reduz o rendimento</h2>
      <p>Reações reversíveis não se completam: parte dos reagentes permanece no equilíbrio. Aumentar a temperatura ou remover produto pode deslocar o equilíbrio e elevar a conversão.</p>
      <p>Reações paralelas consomem reagente formando subprodutos. Controlar temperatura, concentração e catalisador favorece o caminho desejado.</p>
      <p>Perdas mecânicas em filtração, transferência e secagem também contam. Em escala de laboratório, essas perdas pesam proporcionalmente mais que na indústria.</p></section>
      <section id="aplicacao"><h2>Rendimento na prática</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Na reação CaCO₃ → CaO + CO₂, partindo de 200 g de CaCO₃ (100 g/mol), obtiveram-se 89,6 g de CaO (56 g/mol). Qual o rendimento?</h3><ol><li>Mols de CaCO₃: 200/100 = 2 mols.</li><li>Proporção 1 : 1: teórico = 2 mols de CaO.</li><li>Massa teórica: 2 × 56 = 112 g.</li><li>Rendimento: 89,6/112 × 100 = 80%.</li></ol><p>O CO₂ teórico seria 2 mols, ou 88 g. A perda de 20% pode vir de reação incompleta na calcinação, comum quando a temperatura não é suficiente em todo o forno.</p></div>
      <p>Conhecer o rendimento permite dimensionar matérias-primas: para obter 100 t de produto com 80% de rendimento, é preciso planejar 125 t teóricas.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Teórico vem da estequiometria com o limitante; real é o obtido. R = real/teórico × 100. Para dimensionar, divida a meta pelo rendimento. Valor acima de 100% indica erro.</p></section>`,
    review: `<h2>Revisão · rendimento</h2><ul><li>Teórico: previsão estequiométrica.</li><li>Real: massa efetivamente obtida.</li><li>R = m_real / m_teórica × 100.</li><li>Reações reversíveis e perdas reduzem R.</li><li>R > 100% indica erro nos dados.</li></ul><p><strong>Teste rápido:</strong> teórico 112 g e real 89,6 g → rendimento de 80%.</p>`,
    questions: [
      {question:'O rendimento percentual é calculado por:',options:['massa teórica / massa real','massa real / massa teórica × 100','massa molar × massa real','volume / massa','número de mols × 100'],answer:1,explanation:'Compara-se o obtido com o previsto e multiplica-se por 100.'},
      {question:'Uma reação cujo rendimento teórico é 50 g e cujo rendimento é 70% produz:',options:['35 g','50 g','57 g','70 g','85 g'],answer:0,explanation:'50 × 0,70 = 35 g de produto real.'},
      {question:'Um rendimento de 110% indica:',options:['processo excelente','erro nos dados ou na estequiometria','reação reversível','excesso de catalisador','pureza total'],answer:1,explanation:'Não é possível obter mais que o previsto; valores acima de 100% revelam erro de cálculo ou de pesagem.'},
      {question:'Entre os fatores que reduzem o rendimento, está:',options:['balanceamento correto','reação reversível','uso de vidraria limpa','temperatura controlada','reagente limitante bem identificado'],answer:1,explanation:'Reações que não se completam deixam reagentes sem converter, reduzindo o rendimento.'},
      {question:'Para produzir 100 t de um produto com rendimento de 80%, a quantidade teórica necessária é:',options:['80 t','100 t','120 t','125 t','180 t'],answer:3,explanation:'100/0,80 = 125 t: é preciso planejar 125 t teóricas para obter 100 t reais.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Pureza de Reagentes': {
    intro: 'Reagentes reais vêm com impurezas. A pureza indica a fração que realmente reage e precisa entrar no cálculo antes da estequiometria.',
    article: `
      <section id="conceito"><h2>Pureza e impureza</h2>
      <p>A <strong>pureza</strong> é a porcentagem em massa da substância de interesse em uma amostra. Uma amostra de 100 g com 90% de pureza contém 90 g do reagente e 10 g de impurezas.</p>
      <p>Somente a parte pura participa da reação. Por isso, o primeiro passo em problemas com pureza é calcular a massa efetiva: m_pura = m_amostra × pureza/100.</p>
      <p>Impurezas podem ser inertes ou reativas. Se forem inertes, apenas diluem a amostra; se reativas, podem consumir reagente e reduzir o rendimento global.</p>
      <figure class="visual-block"><figcaption>Fórmulas úteis</figcaption><p>m_pura = m_amostra × P/100</p><p>P = m_pura / m_amostra × 100</p><p>m_amostra = m_pura / (P/100)</p><p>Impureza = 100% − P</p></figure></section>
      <section id="calculo"><h2>Calculando com pureza</h2>
      <p>Aplicando 90% a 200 g de amostra, obtêm-se 180 g de reagente puro. Só então se converte em mols e se aplica a proporção estequiométrica.</p>
      <p>Na direção inversa, se são necessários 36 g de reagente puro e a amostra tem 80% de pureza, precisa-se de 45 g de amostra.</p>
      <p>Problemas mistos combinam pureza e rendimento. Nesse caso, aplica-se a pureza ao reagente e o rendimento ao produto, em etapas separadas.</p>
      <div class="lesson-note"><strong>Ordem das correções</strong><p>Pureza interfere na entrada do cálculo; rendimento, na saída. Aplicar rendimento à massa da amostra bruta é um erro comum e muda o resultado final.</p></div></section>
      <section id="tipos"><h2>Pureza em contextos reais</h2>
      <p>Minérios raramente são puros: a hematita pode ter 60% de Fe₂O₃; a bauxita, teores variáveis de Al₂O₃. A metalurgia calcula o teor para avaliar a viabilidade econômica.</p>
      <p>Reagentes de laboratório têm graus de pureza definidos: PA (pró-análise), com teores acima de 99%; e grau técnico, com impurezas maiores e uso industrial.</p>
      <p>Combustíveis também têm especificações: o etanol hidratado contém cerca de 95% de etanol; a gasolina, em torno de 27% de etanol anidro, conforme a legislação vigente.</p></section>
      <section id="aplicacao"><h2>Pureza combinada</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma amostra de 250 g de calcário com 80% de CaCO₃ (100 g/mol) é calcinada. Qual massa de CaO (56 g/mol) se forma, com rendimento de 90%?</h3><ol><li>Massa pura de CaCO₃: 250 × 0,80 = 200 g.</li><li>Mols: 200/100 = 2 mols.</li><li>Teórico de CaO: 2 × 56 = 112 g.</li><li>Rendimento: 112 × 0,90 = 100,8 g.</li></ol><p>Se a pureza fosse esquecida, o cálculo apontaria 140 g de CaO — 40% a mais que o resultado correto. A ordem pureza → mols → estequiometria → rendimento é o padrão seguro.</p></div>
      <p>Em análises de qualidade, a pureza é determinada por titulação, gravimetria ou métodos instrumentais, e o resultado é comparado à especificação do produto.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>m_pura = m_amostra × P/100. Só a massa pura reage. Pureza entra antes da estequiometria; rendimento, depois. Em problemas mistos, aplique as duas correções separadamente.</p></section>`,
    review: `<h2>Revisão · pureza</h2><ul><li>Pureza é a fração em massa da substância.</li><li>m_pura = m_amostra × P/100.</li><li>Impurezas inertes não reagem.</li><li>Pureza antes, rendimento depois.</li><li>200 g com 90% = 180 g puros.</li></ul><p><strong>Teste rápido:</strong> 250 g com 80% de pureza = 200 g puros, que geram 112 g de CaO teóricos.</p>`,
    questions: [
      {question:'Uma amostra de 200 g com 90% de pureza contém quantos gramas de substância pura?',options:['20 g','90 g','100 g','180 g','200 g'],answer:3,explanation:'200 × 0,90 = 180 g de substância pura.'},
      {question:'Para obter 36 g de reagente puro de uma amostra com 80% de pureza, a massa de amostra necessária é:',options:['28,8 g','36 g','40 g','45 g','48 g'],answer:3,explanation:'m_amostra = 36/0,80 = 45 g.'},
      {question:'A pureza deve ser aplicada:',options:['depois do rendimento','antes do cálculo estequiométrico','ao produto final','apenas em gases','apenas em soluções'],answer:1,explanation:'Só a massa pura reage, então a correção de pureza vem antes do cálculo.'},
      {question:'Se 250 g de calcário têm 80% de CaCO₃, a massa pura é:',options:['50 g','100 g','150 g','200 g','250 g'],answer:3,explanation:'250 × 0,80 = 200 g de carbonato de cálcio.'},
      {question:'Impurezas inertes em uma amostra:',options:['aumentam o rendimento','não participam da reação','reagem no lugar do reagente','mudam a equação','eliminam o limitante'],answer:1,explanation:'Impurezas inertes apenas diluem a amostra e não consomem reagentes.'}
    ]
  }
};
