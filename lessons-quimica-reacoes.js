// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaReacoes = {
  'quimica::Ligações, Reações e Funções Inorgânicas::Leis Ponderais (Lavoisier e Proust)': {
    intro: 'As leis ponderais descrevem como as massas se comportam nas reações. Lavoisier garantiu a conservação; Proust, as proporções fixas.',
    article: `
      <section id="lavoisier"><h2>Lei da conservação da massa</h2>
      <p>Lavoisier estabeleceu que, em um sistema fechado, a massa total dos reagentes é igual à massa total dos produtos: “na natureza nada se cria, nada se perde, tudo se transforma”.</p>
      <p>Se 4 g de hidrogênio reagem completamente com 32 g de oxigênio, formam-se 36 g de água. A soma das massas permanece constante, ainda que as substâncias mudem.</p>
      <p>Em sistemas abertos, a massa aparente pode variar pela entrada ou saída de gases. Ao queimar um palito, as cinzas parecem pesar menos — mas o CO₂ e o vapor de água foram para o ar.</p>
      <figure class="visual-block"><figcaption>Duas leis, duas ideias</figcaption><p>Lavoisier: massa dos reagentes = massa dos produtos</p><p>Proust: proporção fixa em massa</p><p>2H₂ + O₂ → 2H₂O</p><p>4 g + 32 g → 36 g (proporção 1:8:9)</p></figure></section>
      <section id="proust"><h2>Lei das proporções definidas</h2>
      <p>Proust mostrou que uma substância composta tem composição fixa em massa, independentemente de como foi obtida. A água sempre tem 11,1% de hidrogênio e 88,9% de oxigênio, em massa.</p>
      <p>Na reação 2H₂ + O₂ → 2H₂O, a proporção em massa é 4 : 32 : 36, ou 1 : 8 : 9. Se usarmos 2 g de hidrogênio, serão necessários 16 g de oxigênio e se formarão 18 g de água.</p>
      <p>Se um reagente estiver em excesso, ele não é totalmente consumido. Com 2 g de hidrogênio e 32 g de oxigênio, formam-se 18 g de água e restam 16 g de oxigênio — a proporção é respeitada pelo que reage.</p>
      <div class="lesson-note"><strong>Excesso e limitante</strong><p>As leis ponderais descrevem o que reage, não o que foi colocado. Identificar o reagente limitante é o passo que evita erros em cálculos com quantidades arbitrárias.</p></div></section>
      <section id="proporcao"><h2>Resolvendo com proporções</h2>
      <p>Os cálculos estequiométricos usam a proporção fixa. Se 12 g de carbono reagem com 32 g de oxigênio formando 44 g de CO₂, então 6 g de carbono consomem 16 g de oxigênio e formam 22 g de produto.</p>
      <p>A regra de três é o instrumento prático: relacione as massas que reagem segundo a proporção conhecida e a quantidade do problema, mantendo a mesma substância em cada coluna.</p>
      <p>Também é possível trabalhar com volume de gases, desde que nas mesmas condições de temperatura e pressão: os volumes seguem proporções semelhantes às das massas molares, o que originou a lei volumétrica de Gay-Lussac.</p></section>
      <section id="aplicacao"><h2>Aplicando as leis</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Na reação N₂ + 3H₂ → 2NH₃, quantos gramas de amônia se formam a partir de 28 g de N₂ e 6 g de H₂? Sobra algum reagente?</h3><ol><li>Massas molares: N₂ = 28 g/mol, H₂ = 2 g/mol, NH₃ = 17 g/mol.</li><li>Proporção: 28 g de N₂ com 6 g de H₂ formam 2 × 17 = 34 g de NH₃.</li><li>As quantidades dadas são exatamente as da proporção.</li><li>Não há excesso: ambos são consumidos totalmente.</li></ol><p>Se fossem 56 g de N₂ com 6 g de H₂, o hidrogênio seria limitante e o nitrogênio ficaria em excesso. A massa final de amônia continuaria sendo 34 g.</p></div>
      <p>Conferir a conservação de massa é uma boa checagem: 28 + 6 = 34, igual à massa de produto formado. Em qualquer reação, essa igualdade deve valer.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Lavoisier: massa conservada em sistema fechado. Proust: proporção fixa em massa para cada composto. Reagente em excesso não participa do cálculo; use o limitante.</p></section>`,
    review: `<h2>Revisão · leis ponderais</h2><ul><li>Lavoisier: massa dos reagentes = massa dos produtos.</li><li>Proust: composição fixa em massa.</li><li>2H₂ + O₂ → 2H₂O na proporção 4 : 32 : 36.</li><li>Reagente em excesso não é totalmente consumido.</li><li>Sistemas abertos podem perder gases.</li></ul><p><strong>Teste rápido:</strong> 2 g de H₂ reagem com 16 g de O₂ formando 18 g de água.</p>`,
    questions: [
      {question:'A Lei de Lavoisier afirma que:',options:['a massa aumenta nas reações','a massa se conserva em sistema fechado','as proporções são variáveis','o volume é sempre constante','as substâncias não se transformam'],answer:1,explanation:'Em sistema fechado, a massa total dos reagentes é igual à dos produtos.'},
      {question:'Na reação 2H₂ + O₂ → 2H₂O, a proporção em massa é:',options:['2 : 1 : 2','4 : 32 : 36','1 : 8 : 9','32 : 4 : 36','ambas as opções 4:32:36 e 1:8:9'],answer:4,explanation:'4 g de H₂ com 32 g de O₂ formam 36 g de água; simplificando, 1 : 8 : 9. As duas formas são equivalentes.'},
      {question:'A Lei de Proust estabelece que:',options:['a massa se conserva','compostos têm composição fixa em massa','gases ocupam volumes iguais','a energia se conserva','a densidade é constante'],answer:1,explanation:'Uma substância composta apresenta sempre a mesma proporção em massa entre seus elementos.'},
      {question:'Se 12 g de carbono formam 44 g de CO₂ com 32 g de oxigênio, 6 g de carbono formarão:',options:['16 g de CO₂','22 g de CO₂','44 g de CO₂','11 g de CO₂','32 g de CO₂'],answer:1,explanation:'A proporção é fixa: metade do carbono reage com 16 g de O₂ e forma 22 g de CO₂ (6 + 16 = 22).'},
      {question:'Ao queimar um palito ao ar livre, as cinzas pesam menos que o palito original porque:',options:['a massa se perde','gases formados escapam para o ambiente','a lei de Lavoisier não vale','houve ganho de energia','a madeira desaparece'],answer:1,explanation:'CO₂ e vapor de água vão para a atmosfera; em sistema fechado, a massa total seria conservada.'}
    ]
  },
  'quimica::Ligações, Reações e Funções Inorgânicas::Tipos de Reação': {
    intro: 'Síntese, análise, simples troca e dupla troca organizam as reações químicas. Aprenda a classificá-las e a prever quando cada uma ocorre.',
    article: `
      <section id="composicao"><h2>Síntese ou composição</h2>
      <p>Na síntese, duas ou mais substâncias se combinam formando um único produto: A + B → AB. Exemplos: 2H₂ + O₂ → 2H₂O; CaO + H₂O → Ca(OH)₂; N₂ + 3H₂ → 2NH₃.</p>
      <p>São reações geralmente exotérmicas, porque a formação de novas ligações libera energia. A síntese da amônia (processo Haber-Bosch) é uma das mais importantes da indústria.</p>
      <p>Reconhecer a síntese é fácil: o número de produtos é menor que o de reagentes e costuma haver apenas uma substância como produto.</p>
      <figure class="visual-block"><figcaption>Quatro tipos</figcaption><p>Síntese: A + B → AB</p><p>Análise: AB → A + B</p><p>Simples troca: A + BC → AC + B</p><p>Dupla troca: AB + CD → AD + CB</p></figure></section>
      <section id="analise"><h2>Análise ou decomposição</h2>
      <p>Na análise, uma substância se decompõe em duas ou mais: AB → A + B. Pode ser térmica (pirólise), por eletricidade (eletrólise) ou por luz (fotólise).</p>
      <p>Exemplos: 2H₂O → 2H₂ + O₂ (eletrólise); CaCO₃ → CaO + CO₂ (calcinação, cerca de 900 °C); 2KClO₃ → 2KCl + 3O₂ (com catalisador e aquecimento).</p>
      <p>Em geral, a análise exige energia, ao contrário da síntese. A decomposição térmica do calcário é a base da produção de cal na construção civil.</p></section>
      <section id="trocas"><h2>Simples troca e dupla troca</h2>
      <p>Na <strong>simples troca</strong> (ou deslocamento), um elemento livre desloca outro de um composto: Zn + CuSO₄ → ZnSO₄ + Cu. Ocorre quando o metal livre é mais reativo que o do composto.</p>
      <p>Na <strong>dupla troca</strong>, dois compostos permutam íons: AgNO₃ + NaCl → AgCl↓ + NaNO₃. Ocorre quando se forma precipitado, gás ou substância molecular pouco ionizada, como a água.</p>
      <p>A neutralização é uma dupla troca típica: HCl + NaOH → NaCl + H₂O. A formação de água desloca o equilíbrio e favorece a reação completa.</p>
      <div class="lesson-note"><strong>Como identificar o tipo</strong><p>Olhe as substâncias simples: se há uma simples nos reagentes e outra nos produtos, é simples troca. Se todos os reagentes e produtos são compostos, é dupla troca. Se há apenas um produto, é síntese; apenas um reagente, análise.</p></div></section>
      <section id="aplicacao"><h2>Classificando reações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Classifique: (a) 2Mg + O₂ → 2MgO; (b) 2NaCl → 2Na + Cl₂; (c) Fe + 2HCl → FeCl₂ + H₂; (d) BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl.</h3><ol><li>(a) Síntese: dois reagentes formam um produto.</li><li>(b) Análise: um reagente se decompõe (eletrólise).</li><li>(c) Simples troca: o ferro desloca o hidrogênio do ácido.</li><li>(d) Dupla troca: há formação do precipitado BaSO₄.</li></ol><p>A classificação ajuda a prever produtos: em (d), a insolubilidade do sulfato de bário é o que impulsiona a reação.</p></div>
      <p>Reações de combustão são sínteses com oxigênio: CH₄ + 2O₂ → CO₂ + 2H₂O. Já a fermentação é uma análise promovida por microrganismos, com formação de etanol e CO₂.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Síntese: A + B → AB. Análise: AB → A + B. Simples troca: elemento desloca outro. Dupla troca: compostos permutam íons, geralmente com precipitado, gás ou água.</p></section>`,
    review: `<h2>Revisão · tipos de reação</h2><ul><li>Síntese: dois ou mais reagentes, um produto.</li><li>Análise: um reagente, dois ou mais produtos.</li><li>Simples troca: elemento livre desloca outro.</li><li>Dupla troca: permuta de íons entre compostos.</li><li>Neutralização: ácido + base → sal + água.</li></ul><p><strong>Teste rápido:</strong> 2Mg + O₂ → 2MgO é síntese; Zn + CuSO₄ → ZnSO₄ + Cu é simples troca.</p>`,
    questions: [
      {question:'A reação 2H₂ + O₂ → 2H₂O é classificada como:',options:['análise','síntese','simples troca','dupla troca','combustão incompleta'],answer:1,explanation:'Duas substâncias se combinam formando um único produto: síntese ou composição.'},
      {question:'A eletrólise da água (2H₂O → 2H₂ + O₂) é um exemplo de:',options:['síntese','análise','simples troca','dupla troca','neutralização'],answer:1,explanation:'Uma única substância se decompõe em duas, por ação da corrente elétrica: análise ou decomposição.'},
      {question:'A reação Zn + CuSO₄ → ZnSO₄ + Cu é de:',options:['síntese','análise','simples troca','dupla troca','precipitação apenas'],answer:2,explanation:'O zinco, mais reativo, desloca o cobre do sulfato: reação de simples troca ou deslocamento.'},
      {question:'A reação HCl + NaOH → NaCl + H₂O é uma:',options:['síntese','análise','simples troca','dupla troca (neutralização)','combustão'],answer:3,explanation:'Ácido e base permutam íons formando sal e água: dupla troca, especificamente neutralização.'},
      {question:'Na dupla troca AgNO₃ + NaCl → AgCl + NaNO₃, a reação é favorecida pela:',options:['formação de gás','formação de precipitado de AgCl','liberação de calor apenas','formação de água','presença de catalisador'],answer:1,explanation:'O cloreto de prata é pouco solúvel e precipita, deslocando o equilíbrio no sentido dos produtos.'}
    ]
  },
  'quimica::Ligações, Reações e Funções Inorgânicas::Balanceamento de Equações': {
    intro: 'Balancear é igualar o número de átomos de cada elemento nos dois lados da equação. Aprenda o método por tentativa e as estratégias que economizam tempo.',
    article: `
      <section id="principio"><h2>O princípio da conservação</h2>
      <p>Uma equação química balanceada respeita a conservação dos átomos: cada elemento deve ter o mesmo número de átomos nos reagentes e nos produtos. Os coeficientes indicam quantas unidades de cada substância participam.</p>
      <p>Não se alteram as fórmulas das substâncias: mudar H₂O para H₂O₂ mudaria a substância. Ajustam-se apenas os coeficientes, que são números inteiros e, preferencialmente, os menores possíveis.</p>
      <p>Em H₂ + O₂ → H₂O, há dois oxigênios nos reagentes e um no produto. Colocando coeficiente 2 na água, ficam dois oxigênios e quatro hidrogênios, o que exige 2H₂: a equação balanceada é 2H₂ + O₂ → 2H₂O.</p>
      <figure class="visual-block"><figcaption>Passos do balanceamento</figcaption><p>1. Escreva as fórmulas corretas</p><p>2. Conte os átomos de cada elemento</p><p>3. Ajuste coeficientes por tentativa</p><p>4. Confira todos os elementos no final</p></figure></section>
      <section id="tentativa"><h2>Método por tentativa</h2>
      <p>A ordem prática é balancear primeiro metais, depois ametais, depois hidrogênio e, por último, oxigênio. Deixar o oxigênio para o fim funciona porque ele costuma aparecer em várias substâncias.</p>
      <p>Exemplo: Fe + O₂ → Fe₂O₃. O ferro pede 2Fe. O oxigênio: 3 nos produtos, então 3/2 O₂; multiplicando tudo por 2, temos 4Fe + 3O₂ → 2Fe₂O₃.</p>
      <p>Exemplo: C₃H₈ + O₂ → CO₂ + H₂O. O carbono pede 3CO₂; o hidrogênio, 4H₂O; o oxigênio total é 6 + 4 = 10, então 5O₂: C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.</p>
      <div class="lesson-note"><strong>Confira sempre</strong><p>Ao final, conte cada elemento nos dois lados. Um coeficiente esquecido em um só termo desbalanceia tudo. Em provas, a verificação leva segundos e evita perder a questão.</p></div></section>
      <section id="casos"><h2>Casos com íons e óxidos</h2>
      <p>Em equações iônicas, a carga também deve ser conservada. Em Fe²⁺ + MnO₄⁻ + H⁺ → Fe³⁺ + Mn²⁺ + H₂O, o balanceamento envolve elétrons e íons H⁺, tema das reações de oxirredução.</p>
      <p>Para óxidos metálicos com água, o balanceamento é direto: CaO + H₂O → Ca(OH)₂; Na₂O + H₂O → 2NaOH. O número de grupos OH acompanha a carga do metal.</p>
      <p>Combustões completas de hidrocarbonetos seguem um padrão: o carbono vira CO₂, o hidrogênio vira H₂O e o oxigênio é ajustado por último. Combustões incompletas formam CO ou fuligem e exigem coeficientes diferentes.</p></section>
      <section id="aplicacao"><h2>Balanceando na prática</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Balanceie Al + H₂SO₄ → Al₂(SO₄)₃ + H₂.</h3><ol><li>Alumínio: 2Al nos produtos, então 2Al nos reagentes.</li><li>Grupo sulfato: 3 nos produtos, então 3H₂SO₄.</li><li>Hidrogênio: 6 nos reagentes (3 × 2), então 3H₂ nos produtos.</li><li>Conferência: Al 2=2; S 3=3; O 12=12; H 6=6.</li></ol><p>A equação final é 2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂. Tratar o sulfato como um bloco facilita, porque ele não se separa durante a reação.</p></div>
      <p>Balancear também permite prever proporções: 2 mols de alumínio produzem 3 mols de gás hidrogênio. É a base dos cálculos estequiométricos.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Balancear é igualar átomos com coeficientes inteiros, sem alterar fórmulas. Ordem prática: metais, ametais, H, O. Confira todos os elementos ao final.</p></section>`,
    review: `<h2>Revisão · balanceamento</h2><ul><li>Conservação de átomos de cada elemento.</li><li>Ajustam-se coeficientes, nunca fórmulas.</li><li>Ordem: metais, ametais, hidrogênio, oxigênio.</li><li>2H₂ + O₂ → 2H₂O.</li><li>Em equações iônicas, conserva-se também a carga.</li></ul><p><strong>Teste rápido:</strong> C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.</p>`,
    questions: [
      {question:'A equação balanceada da formação da água é:',options:['H₂ + O₂ → H₂O','2H₂ + O₂ → 2H₂O','H₂ + 2O₂ → H₂O','2H₂ + 2O₂ → 2H₂O','4H₂ + O₂ → 2H₂O'],answer:1,explanation:'Dois hidrogênios de cada lado e dois oxigênios de cada lado: 2H₂ + O₂ → 2H₂O.'},
      {question:'Na combustão completa do propano (C₃H₈), o coeficiente do O₂ é:',options:['3','4','5','6','7'],answer:2,explanation:'C₃H₈ + 5O₂ → 3CO₂ + 4H₂O: o oxigênio total nos produtos é 6 + 4 = 10, exigindo 5O₂.'},
      {question:'Ao balancear uma equação, é correto:',options:['alterar as fórmulas das substâncias','alterar apenas os coeficientes','alterar os índices dos elementos','remover produtos','usar coeficientes fracionários sempre'],answer:1,explanation:'Só os coeficientes podem ser ajustados; mudar fórmulas mudaria as substâncias envolvidas.'},
      {question:'Na equação 2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂, o número de átomos de hidrogênio nos reagentes é:',options:['2','3','4','6','12'],answer:3,explanation:'3H₂SO₄ contém 3 × 2 = 6 átomos de hidrogênio, o mesmo que 3H₂ nos produtos.'},
      {question:'A ordem prática recomendada para balancear por tentativa é:',options:['oxigênio, hidrogênio, ametais, metais','metais, ametais, hidrogênio, oxigênio','hidrogênio primeiro','carbono sempre primeiro','qualquer ordem, sem diferença'],answer:1,explanation:'Deixar hidrogênio e oxigênio para o final funciona porque eles aparecem em várias substâncias e podem ser ajustados por último.'}
    ]
  },
  'quimica::Ligações, Reações e Funções Inorgânicas::Número de Oxidação (NOX)': {
    intro: 'O número de oxidação indica a carga que um átomo teria se as ligações fossem iônicas. Dominar as regras permite identificar oxidações e reduções.',
    article: `
      <section id="conceito"><h2>O que é número de oxidação</h2>
      <p>O número de oxidação (NOX) é a carga elétrica que um átomo apresenta em uma espécie química, calculada como se as ligações fossem iônicas. Em compostos iônicos, coincide com a carga real do íon.</p>
      <p>Ele é expresso com sinal e valor (por exemplo, +1, −2) e é diferente do índice da fórmula. Serve para identificar quem oxida e quem reduz em uma reação.</p>
      <p>A soma dos números de oxidação em uma espécie neutra é zero; em um íon, é igual à carga do íon. Essa regra é a base de todos os cálculos.</p>
      <figure class="visual-block"><figcaption>Regras principais</figcaption><p>Substância simples: NOX = 0</p><p>H: +1 (exceto hidretos, −1)</p><p>O: −2 (exceto peróxidos, −1)</p><p>Soma dos NOX = carga da espécie</p></figure></section>
      <section id="regras"><h2>As regras e as exceções</h2>
      <p>Elementos no estado livre têm NOX zero: Fe, O₂, N₂, S₈. Íons monoatômicos têm NOX igual à carga: Na⁺ é +1, Cl⁻ é −1.</p>
      <p>O hidrogênio tem NOX +1 na maioria dos compostos, mas −1 nos hidretos metálicos, como NaH. O oxigênio tem −2, exceto em peróxidos (H₂O₂, NOX −1) e em compostos com flúor, como OF₂, em que o oxigênio fica +2.</p>
      <p>Metais alcalinos têm +1 e alcalino-terrosos, +2 nos compostos. O alumínio é +3. O flúor é sempre −1, por ser o mais eletronegativo.</p>
      <div class="lesson-note"><strong>Não confunda NOX e carga real</strong><p>No CO₂, o carbono tem NOX +4, mas não existe um íon C⁴⁺ separado: a molécula é covalente. O NOX é uma contabilidade de elétrons, não uma carga efetiva.</p></div></section>
      <section id="calc"><h2>Calculando NOX</h2>
      <p>No H₂SO₄: 2(+1) + x + 4(−2) = 0 → x = +6. O enxofre está no NOX +6. No KMnO₄: +1 + x + 4(−2) = 0 → x = +7.</p>
      <p>No nitrato (NO₃⁻): x + 3(−2) = −1 → x = +5. No íon sulfato (SO₄²⁻): x + 4(−2) = −2 → x = +6, coerente com o ácido sulfúrico.</p>
      <p>No Fe₂O₃: 2x + 3(−2) = 0 → x = +3. No FeO, x = +2. Por isso se fala em ferro(II) e ferro(III) em compostos diferentes.</p></section>
      <section id="aplicacao"><h2>Aplicando as regras</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Determine o NOX do manganês em MnO₂ e em MnO₄⁻.</h3><ol><li>MnO₂: x + 2(−2) = 0 → x = +4.</li><li>MnO₄⁻: x + 4(−2) = −1 → x = +7.</li><li>Os dois compostos têm manganês em estados diferentes.</li><li>O NOX +7 é o máximo do manganês, típico do permanganato.</li></ol><p>A mudança de NOX é o que caracteriza oxirredução: de +4 para +7 há oxidação; o inverso, redução. Compostos de manganês com NOX diferentes têm cores distintas, o que ajuda a identificá-los.</p></div>
      <p>Para o carbono: no CH₄ é −4; no CO₂ é +4. Entre esses extremos estão o metanol (−2), o formaldeído (0) e o ácido fórmico (+2) — uma escala útil em química orgânica.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>NOX é a carga hipotética do átomo. Soma igual à carga da espécie, zero se neutra. Regras do H (+1) e O (−2) com exceções; substância simples = 0. Permite identificar oxidação e redução.</p></section>`,
    review: `<h2>Revisão · número de oxidação</h2><ul><li>Substância simples: NOX 0.</li><li>H: +1 (hidretos: −1); O: −2 (peróxidos: −1).</li><li>Soma dos NOX = carga da espécie.</li><li>H₂SO₄: S = +6; KMnO₄: Mn = +7.</li><li>NOX varia em reações de oxirredução.</li></ul><p><strong>Teste rápido:</strong> NOX do S no H₂SO₄ é +6; do Mn no MnO₄⁻ é +7.</p>`,
    questions: [
      {question:'O NOX do enxofre no H₂SO₄ é:',options:['+2','+4','+6','−2','0'],answer:2,explanation:'2(+1) + x + 4(−2) = 0, então x = +6.'},
      {question:'O NOX do manganês no KMnO₄ é:',options:['+2','+4','+6','+7','−1'],answer:3,explanation:'+1 + x + 4(−2) = 0, logo x = +7.'},
      {question:'Em uma substância simples, como O₂, o NOX é:',options:['−2','0','+2','−1','+1'],answer:1,explanation:'Átomos de um mesmo elemento em substância simples têm NOX zero.'},
      {question:'No H₂O₂ (peróxido de hidrogênio), o NOX do oxigênio é:',options:['−2','−1','0','+1','+2'],answer:1,explanation:'Nos peróxidos, o oxigênio tem NOX −1: 2(+1) + 2x = 0, então x = −1.'},
      {question:'No íon NO₃⁻, o NOX do nitrogênio é:',options:['+3','+4','+5','−3','0'],answer:2,explanation:'x + 3(−2) = −1, então x = +5.'}
    ]
  },
  'quimica::Ligações, Reações e Funções Inorgânicas::Reações de Oxirredução': {
    intro: 'Em reações de oxirredução, elétrons são transferidos: um elemento oxida (perde) e outro reduz (ganha). Aprenda a identificar quem é quem e por que isso importa.',
    article: `
      <section id="conceito"><h2>Oxidação e redução</h2>
      <p><strong>Oxidação</strong> é a perda de elétrons, com aumento do NOX. <strong>Redução</strong> é o ganho de elétrons, com diminuição do NOX. Os dois processos ocorrem simultaneamente: os elétrons perdidos por um são ganhos por outro.</p>
      <p>Na reação Zn + Cu²⁺ → Zn²⁺ + Cu, o zinco passa de NOX 0 para +2 (oxida) e o cobre, de +2 para 0 (reduz). O zinco é o agente redutor, pois provoca a redução do cobre; o Cu²⁺ é o agente oxidante.</p>
      <p>Uma regra de leitura: quem oxida é o redutor; quem reduz é o oxidante. Parece invertido, mas significa que o redutor “entrega” elétrons, permitindo que o outro se reduza.</p>
      <figure class="visual-block"><figcaption>Contabilidade de elétrons</figcaption><p>Oxidação: perde elétrons, NOX aumenta</p><p>Redução: ganha elétrons, NOX diminui</p><p>Agente oxidante: sofre redução</p><p>Agente redutor: sofre oxidação</p></figure></section>
      <section id="identificar"><h2>Identificando em uma equação</h2>
      <p>Calcule o NOX de todos os elementos antes e depois. Quem aumentar de valor oxidou; quem diminuir, reduziu. Elementos que mantêm o NOX não participam da transferência de elétrons.</p>
      <p>Em 2Fe + 3Cl₂ → 2FeCl₃, o ferro passa de 0 a +3 (oxida) e o cloro, de 0 a −1 (reduz). Em H₂ + Cl₂ → 2HCl, o hidrogênio oxida (0 → +1) e o cloro reduz (0 → −1).</p>
      <p>Já em HCl + NaOH → NaCl + H₂O, nenhum NOX muda: é uma reação ácido-base, sem oxirredução. Identificar essa ausência é tão importante quanto identificar a presença.</p>
      <div class="lesson-note"><strong>Combustão é oxirredução</strong><p>No CH₄ + 2O₂ → CO₂ + 2H₂O, o carbono oxida (−4 → +4) e o oxigênio reduz (0 → −2). Toda combustão é uma reação de oxirredução com liberação de energia.</p></div></section>
      <section id="importancia"><h2>Onde isso aparece</h2>
      <p>Pilhas e baterias funcionam por oxirredução: na pilha de Daniell, o zinco oxida no ânodo e o cobre reduz no cátodo, gerando corrente elétrica. A eletrólise faz o contrário, usando corrente para forçar a reação.</p>
      <p>A corrosão do ferro é oxidação: o metal perde elétrons formando óxidos hidratados. A galvanização protege o ferro com zinco, que oxida preferencialmente — proteção catódica.</p>
      <p>No organismo, a respiração celular envolve oxidações controladas de moléculas orgânicas, com transferência de elétrons para o oxigênio. Antioxidantes atuam doando elétrons e interrompendo cadeias de oxidação.</p></section>
      <section id="aplicacao"><h2>Analisando uma oxirredução</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Na reação 2Al + Fe₂O₃ → 2Fe + Al₂O₃ (termite), identifique oxidação, redução, oxidante e redutor.</h3><ol><li>Alumínio: 0 → +3, perde elétrons: oxida.</li><li>Ferro: +3 → 0, ganha elétrons: reduz.</li><li>O alumínio é o agente redutor (sofre oxidação).</li><li>O Fe₂O₃ é o agente oxidante (sofre redução).</li></ol><p>A reação libera calor intenso, suficiente para soldar trilhos. É um exemplo prático de como a transferência de elétrons pode liberar grande quantidade de energia.</p></div>
      <p>Para balancear oxirreduções, iguala-se o número de elétrons perdidos e ganhos. No exemplo, 2 alumínios perdem 6 elétrons e 2 ferros ganham 6 — a proporção já está correta.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Oxidação: perde elétrons, NOX aumenta. Redução: ganha, NOX diminui. Agente oxidante sofre redução; redutor sofre oxidação. Combustão, corrosão, pilhas e respiração são oxirreduções.</p></section>`,
    review: `<h2>Revisão · oxirredução</h2><ul><li>Oxidação: perda de elétrons, NOX aumenta.</li><li>Redução: ganho de elétrons, NOX diminui.</li><li>Oxidante: reduz; redutor: oxida.</li><li>Combustão e corrosão são oxirreduções.</li><li>Pilhas: ânodo oxida, cátodo reduz.</li></ul><p><strong>Teste rápido:</strong> em Zn + Cu²⁺ → Zn²⁺ + Cu, o Zn oxida (0 → +2) e o Cu²⁺ reduz (+2 → 0).</p>`,
    questions: [
      {question:'A oxidação corresponde a:',options:['ganho de elétrons','perda de elétrons','ganho de prótons','perda de nêutrons','diminuição do NOX'],answer:1,explanation:'Oxidar é perder elétrons, o que provoca aumento do número de oxidação.'},
      {question:'Em Zn + Cu²⁺ → Zn²⁺ + Cu, o agente redutor é:',options:['Zn','Cu²⁺','Zn²⁺','Cu','a água'],answer:0,explanation:'O zinco perde elétrons (oxida) e, por isso, é o agente redutor — ele provoca a redução do cobre.'},
      {question:'O agente oxidante é a espécie que:',options:['sofre oxidação','sofre redução','não participa','perde elétrons','aumenta o NOX'],answer:1,explanation:'O oxidante ganha elétrons, portanto sofre redução; ele oxida a outra espécie.'},
      {question:'Na combustão do metano (CH₄ + 2O₂ → CO₂ + 2H₂O), o carbono:',options:['reduz de −4 para 0','oxida de −4 para +4','mantém o NOX','oxida de +4 para −4','reduz de 0 para −2'],answer:1,explanation:'No CH₄ o carbono tem NOX −4 e, no CO₂, +4: ele perde elétrons e oxida.'},
      {question:'Em uma pilha, o eletrodo em que ocorre a oxidação é o:',options:['cátodo','ânodo','eletrólito','ponte salina','terminal positivo'],answer:1,explanation:'No ânodo ocorre a oxidação (perda de elétrons); no cátodo, a redução.'}
    ]
  },
  'quimica::Ligações, Reações e Funções Inorgânicas::Previsão de Produtos': {
    intro: 'Prever produtos exige reconhecer padrões de reatividade e condições de ocorrência. Veja como decidir se uma reação acontece e o que ela forma.',
    article: `
      <section id="reatividade"><h2>Simples troca e a fila de reatividade</h2>
      <p>Em uma simples troca, o elemento livre desloca outro do composto apenas se for mais reativo. A fila de reatividade dos metais começa com os alcalinos e alcalino-terrosos e segue com alumínio, zinco, ferro, chumbo, hidrogênio, cobre, prata e ouro.</p>
      <p>Por isso o zinco desloca o cobre (Zn + CuSO₄ → ZnSO₄ + Cu), mas o cobre não desloca o zinco. Metais antes do hidrogênio na fila reagem com ácidos diluídos liberando H₂; os depois, não.</p>
      <p>Entre ametais, o flúor é o mais reativo, seguido por cloro, bromo e iodo. O cloro desloca o bromo de brometos, e o bromo desloca o iodo.</p>
      <figure class="visual-block"><figcaption>Critérios de ocorrência</figcaption><p>Simples troca: metal mais reativo desloca o menos reativo</p><p>Dupla troca: forma precipitado, gás ou água</p><p>Ácido + base: sal + água</p><p>Óxido básico + água: hidróxido</p></figure></section>
      <section id="dupla"><h2>Dupla troca e critérios</h2>
      <p>Na dupla troca, os produtos devem incluir um precipitado, um gás ou uma substância pouco ionizada. Sem isso, todos os íons permanecem em solução e a reação não ocorre de forma significativa.</p>
      <p>Exemplos: AgNO₃ + NaCl → AgCl↓ + NaNO₃ (precipitado); CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑ (gás); HCl + NaOH → NaCl + H₂O (água).</p>
      <p>As regras de solubilidade ajudam: nitratos e sais de sódio, potássio e amônio são solúveis; cloretos são solúveis, exceto os de prata e chumbo; sulfatos são solúveis, exceto os de bário, chumbo e cálcio (pouco solúvel).</p>
      <div class="lesson-note"><strong>Reação que “não acontece”</strong><p>Misturar NaCl e KNO₃ em solução não produz reação: todos os íons formados são solúveis. A equação iônica mostra os mesmos íons antes e depois — os íons espectadores.</p></div></section>
      <section id="outros"><h2>Óxidos, ácidos e combustão</h2>
      <p>Óxidos básicos (de metais) reagem com água formando hidróxidos: CaO + H₂O → Ca(OH)₂. Óxidos ácidos (de ametais) formam ácidos: CO₂ + H₂O → H₂CO₃; SO₃ + H₂O → H₂SO₄.</p>
      <p>Ácidos reagem com carbonatos liberando CO₂: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂. É o que ocorre com casca de ovo em vinagre e com antiácidos efervescentes.</p>
      <p>Combustões completas de hidrocarbonetos geram CO₂ e H₂O; incompletas geram CO (tóxico) ou fuligem (C). A quantidade de oxigênio decide o produto.</p></section>
      <section id="aplicacao"><h2>Prevendo resultados</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>O que ocorre ao adicionar: (a) zinco a HCl; (b) cobre a HCl; (c) AgNO₃ a NaCl; (d) CaCO₃ a HCl?</h3><ol><li>(a) Zn + 2HCl → ZnCl₂ + H₂↑ (o zinco é mais reativo que o hidrogênio).</li><li>(b) Nada: o cobre está depois do hidrogênio na fila de reatividade.</li><li>(c) AgNO₃ + NaCl → AgCl↓ + NaNO₃ (precipitado branco).</li><li>(d) CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑ (efervescência).</li></ol><p>Em (a) e (d) há liberação de gás; em (c), formação de precipitado; em (b), nenhuma reação visível — a previsão depende de reatividade e solubilidade.</p></div>
      <p>Em provas, a pergunta costuma ser qual combinação produz precipitado, gás ou nenhuma reação. Montar a equação de dupla troca e checar a solubilidade dos produtos resolve rapidamente.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Simples troca ocorre se o elemento livre for mais reativo. Dupla troca exige precipitado, gás ou água. Óxidos básicos formam hidróxidos; ácidos com carbonatos liberam CO₂; combustão completa gera CO₂ e H₂O.</p></section>`,
    review: `<h2>Revisão · previsão de produtos</h2><ul><li>Fila de reatividade decide a simples troca.</li><li>Metais antes do H deslocam H₂ de ácidos.</li><li>Dupla troca: precipitado, gás ou água.</li><li>Nitratos e sais de Na, K e NH₄ são solúveis.</li><li>Carbonatos com ácidos liberam CO₂.</li></ul><p><strong>Teste rápido:</strong> Zn + HCl libera H₂; Cu + HCl não reage; AgNO₃ + NaCl forma AgCl↓.</p>`,
    questions: [
      {question:'Ao adicionar zinco a uma solução de HCl diluído, ocorre:',options:['nada','liberação de H₂','formação de precipitado','liberação de CO₂','formação de água apenas'],answer:1,explanation:'O zinco é mais reativo que o hidrogênio e o desloca: Zn + 2HCl → ZnCl₂ + H₂.'},
      {question:'O cobre não reage com HCl diluído porque:',options:['é um ametal','está depois do hidrogênio na fila de reatividade','é radioativo','forma precipitado','é insolúvel'],answer:1,explanation:'Metais menos reativos que o hidrogênio não conseguem deslocá-lo dos ácidos diluídos.'},
      {question:'A mistura de AgNO₃ e NaCl produz:',options:['nenhuma reação','precipitado de AgCl','gás CO₂','água','precipitado de NaNO₃'],answer:1,explanation:'O cloreto de prata é pouco solúvel e precipita: AgNO₃ + NaCl → AgCl↓ + NaNO₃.'},
      {question:'A reação entre CaCO₃ e HCl produz:',options:['apenas sal','sal, água e CO₂','apenas água','H₂','nenhum produto'],answer:1,explanation:'Carbonatos com ácidos liberam CO₂: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂.'},
      {question:'Misturar soluções de NaCl e KNO₃ não resulta em reação porque:',options:['não há íons','todos os produtos possíveis são solúveis','formam-se gases','a reação é lenta','falta catalisador'],answer:1,explanation:'Sem precipitado, gás ou água, os íons permanecem dissolvidos e não há transformação significativa.'}
    ]
  }
};
