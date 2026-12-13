// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaEquilibrio = {
  'quimica::Termoquímica, Cinética e Equilíbrio::Conceito de Equilíbrio Dinâmico': {
    intro: 'No equilíbrio, as reações direta e inversa ocorrem na mesma velocidade. As concentrações param de mudar, mas o movimento molecular continua.',
    article: `
      <section id="reversibilidade"><h2>Reações reversíveis</h2>
      <p>Muitas reações ocorrem nos dois sentidos. No início, a velocidade direta é alta e a inversa é nula; com o tempo, a direta diminui e a inversa aumenta.</p>
      <p>Quando as duas velocidades se igualam, o sistema atinge o equilíbrio químico. A partir daí, as concentrações permanecem constantes, mas as transformações continuam nos dois sentidos.</p>
      <p>Por isso o equilíbrio é chamado de dinâmico: é um estado de balanço, não de repouso. Moléculas continuam reagindo, apenas em taxas iguais.</p>
      <figure class="visual-block"><figcaption>Características</figcaption><p>v direta = v inversa</p><p>Concentrações constantes</p><p>Dinâmico, não estático</p><p>Só ocorre em sistema fechado</p></figure></section>
      <section id="grafico"><h2>Gráfico de equilíbrio</h2>
      <p>No gráfico de concentração por tempo, as curvas dos reagentes descem e as dos produtos sobem até se nivelarem em patamares constantes.</p>
      <p>O ponto em que as curvas se estabilizam não significa concentrações iguais entre reagentes e produtos: cada espécie atinge seu próprio valor constante.</p>
      <p>Se o sistema for perturbado, novas curvas se formam até um novo estado de equilíbrio, com valores diferentes dos anteriores.</p>
      <div class="lesson-note"><strong>Sistema fechado</strong><p>Em sistemas abertos, a saída de produtos desloca continuamente a reação, e não se estabelece equilíbrio. É o caso da combustão em atmosfera aberta.</p></div></section>
      <section id="condicoes"><h2>Condições para o equilíbrio</h2>
      <p>É necessário sistema fechado, temperatura constante e reversibilidade da reação. O catalisador não altera o estado final, apenas acelera sua obtenção.</p>
      <p>O equilíbrio pode ser homogêneo, quando todas as espécies estão na mesma fase, ou heterogêneo, quando há fases distintas, como sólidos e gases.</p>
      <p>Em equilíbrios heterogêneos, sólidos e líquidos puros não entram na expressão da constante, pois sua concentração é constante.</p></section>
      <section id="aplicacao"><h2>Reconhecendo o equilíbrio</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em N₂ + 3H₂ ⇌ 2NH₃, após certo tempo as concentrações param de variar. O que isso indica?</h3><ol><li>As velocidades direta e inversa se igualaram.</li><li>O sistema está em equilíbrio dinâmico.</li><li>As reações continuam, mas sem variação líquida.</li><li>A constante de equilíbrio pode ser calculada com essas concentrações.</li></ol><p>Parar de variar não significa que a reação cessou: átomos continuam se reorganizando. Um catalisador faria o equilíbrio ser atingido antes, sem alterar as concentrações finais.</p></div>
      <p>Na indústria, o equilíbrio limita a conversão máxima: é preciso remover produtos ou ajustar condições para deslocá-lo favoravelmente.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Equilíbrio: v direta = v inversa; concentrações constantes e transformação contínua. Exige sistema fechado. É dinâmico. Catalisador não muda a posição.</p></section>`,
    review: `<h2>Revisão · equilíbrio dinâmico</h2><ul><li>v direta = v inversa.</li><li>Concentrações constantes, não iguais.</li><li>Processo dinâmico e contínuo.</li><li>Só em sistema fechado.</li><li>Catalisador não desloca o equilíbrio.</li></ul><p><strong>Teste rápido:</strong> concentrações estáveis indicam equilíbrio, não fim da reação.</p>`,
    questions: [
      {question:'No equilíbrio químico, as velocidades das reações direta e inversa são:',options:['nulas','iguais','a direta maior','a inversa maior','variáveis sem padrão'],answer:1,explanation:'A igualdade das velocidades mantém as concentrações constantes.'},
      {question:'O equilíbrio é chamado de dinâmico porque:',options:['as reações param','as transformações continuam nos dois sentidos','as concentrações mudam sempre','há catalisador','é um sistema aberto'],answer:1,explanation:'Mesmo com concentrações constantes, as reações direta e inversa prosseguem.'},
      {question:'Uma condição necessária para o equilíbrio é:',options:['sistema aberto','sistema fechado','temperatura crescente','catalisador','excesso de reagente'],answer:1,explanation:'Sem troca de matéria com o ambiente, as concentrações podem se estabilizar.'},
      {question:'Ao atingir o equilíbrio, as concentrações de reagentes e produtos:',options:['tornam-se iguais','permanecem constantes','zeram','dobram','oscilam sempre'],answer:1,explanation:'Cada espécie atinge um valor constante, não necessariamente igual ao das outras.'},
      {question:'Adicionar catalisador a um sistema em equilíbrio:',options:['aumenta a conversão','não altera a posição do equilíbrio','desloca para os reagentes','aumenta K','elimina o equilíbrio'],answer:1,explanation:'Ele apenas acelera a obtenção do mesmo estado final.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Constante de Equilíbrio': {
    intro: 'A constante de equilíbrio traduz quantitativamente a posição de um equilíbrio. Seu valor indica se o sistema favorece produtos ou reagentes.',
    article: `
      <section id="expressao"><h2>Expressão de Kc</h2>
      <p>Para aA + bB ⇌ cC + dD, a constante de equilíbrio é Kc = [C]^c[D]^d / ([A]^a[B]^b), com concentrações em mol/L no equilíbrio.</p>
      <p>Produtos no numerador, reagentes no denominador, cada um elevado ao coeficiente da equação balanceada. Sólidos e líquidos puros não entram na expressão.</p>
      <p>O valor de Kc depende da temperatura. A 25 °C, uma reação pode ter Kc grande e, a 500 °C, valor completamente diferente.</p>
      <figure class="visual-block"><figcaption>Interpretando K</figcaption><p>K >> 1: favorece produtos</p><p>K << 1: favorece reagentes</p><p>K ≈ 1: quantidades comparáveis</p><p>K depende só de T</p></figure></section>
      <section id="kp"><h2>Kp para gases</h2>
      <p>Para sistemas gasosos, usa-se Kp com pressões parciais: Kp = (P_C^c · P_D^d)/(P_A^a · P_B^b).</p>
      <p>A relação entre as constantes é Kp = Kc(RT)^Δn, em que Δn é a variação do número de mols gasosos (produtos − reagentes).</p>
      <p>Quando Δn = 0, Kp = Kc. Isso simplifica cálculos em reações como H₂ + I₂ ⇌ 2HI.</p>
      <div class="lesson-note"><strong>Só dependem da temperatura</strong><p>Kc e Kp não mudam com concentração, pressão ou catalisador. Alterações nessas variáveis deslocam o sistema, mas o valor de K permanece, desde que T não mude.</p></div></section>
      <section id="calculo"><h2>Calculando Kc</h2>
      <p>Substituem-se as concentrações de equilíbrio na expressão. Se um valor não for dado, obtém-se pela tabela de variação (inicial, variação, equilíbrio).</p>
      <p>Exemplo: para H₂ + I₂ ⇌ 2HI com [H₂] = 0,1, [I₂] = 0,1 e [HI] = 0,8, Kc = 0,8²/(0,1 × 0,1) = 64.</p>
      <p>O quociente de reação Q tem a mesma forma de K, mas com concentrações em qualquer instante. Comparar Q com K indica o sentido do deslocamento.</p></section>
      <section id="aplicacao"><h2>Usando a constante</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Para N₂ + 3H₂ ⇌ 2NH₃, no equilíbrio: [N₂] = 0,5, [H₂] = 0,3 e [NH₃] = 0,6 mol/L. Calcule Kc.</h3><ol><li>Kc = [NH₃]²/([N₂][H₂]³).</li><li>Numerador: 0,6² = 0,36.</li><li>Denominador: 0,5 × 0,3³ = 0,5 × 0,027 = 0,0135.</li><li>Kc = 0,36/0,0135 ≈ 26,7.</li></ol><p>Kc maior que 1 indica que, nessas condições, o equilíbrio favorece a amônia. Aumentar a temperatura alteraria esse valor, pois a síntese é exotérmica.</p></div>
      <p>Em processos industriais, o valor de K orienta decisões sobre pressão e temperatura para maximizar a conversão economicamente viável.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Kc = produtos/reagentes elevados aos coeficientes. Sólidos e líquidos puros não entram. K depende só de T. K >> 1 favorece produtos. Q comparado a K indica o sentido.</p></section>`,
    review: `<h2>Revisão · constante de equilíbrio</h2><ul><li>Kc = [produtos]^coef / [reagentes]^coef.</li><li>Sólidos e líquidos puros não entram.</li><li>K depende apenas da temperatura.</li><li>Kp = Kc(RT)^Δn.</li><li>Q > K desloca para reagentes.</li></ul><p><strong>Teste rápido:</strong> H₂ + I₂ ⇌ 2HI com 0,1; 0,1; 0,8 → Kc = 64.</p>`,
    questions: [
      {question:'Na expressão de Kc, os produtos aparecem:',options:['no denominador','no numerador','elevados a 1 sempre','fora da expressão','como sólidos'],answer:1,explanation:'Kc = produtos sobre reagentes, cada um elevado ao coeficiente.'},
      {question:'Sólidos e líquidos puros:',options:['entram na expressão','não entram na expressão','entram com expoente 2','só entram em Kp','substituem os gases'],answer:1,explanation:'Suas concentrações são constantes e por isso são omitidos.'},
      {question:'O valor de Kc varia com:',options:['a pressão','a concentração inicial','a temperatura','o catalisador','o volume'],answer:2,explanation:'Somente a temperatura altera o valor da constante de equilíbrio.'},
      {question:'Para H₂ + I₂ ⇌ 2HI com [H₂] = [I₂] = 0,1 e [HI] = 0,8 mol/L, Kc é:',options:['8','16','64','0,0156','0,8'],answer:2,explanation:'Kc = 0,8²/(0,1 × 0,1) = 0,64/0,01 = 64.'},
      {question:'Se Q < K, a reação tende a:',options:['formar mais produtos','formar mais reagentes','permanecer igual','parar','inverter'],answer:0,explanation:'Com quociente menor que a constante, o sistema se desloca no sentido direto.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Princípio de Le Chatelier': {
    intro: 'Quando um sistema em equilíbrio é perturbado, ele se desloca para minimizar a perturbação. Esse é o princípio de Le Chatelier.',
    article: `
      <section id="principio"><h2>O enunciado do princípio</h2>
      <p>Le Chatelier formulou que, ao aplicar uma perturbação a um sistema em equilíbrio, ele se desloca no sentido que atenua essa perturbação.</p>
      <p>As perturbações clássicas são variação de concentração, de pressão e de temperatura. O catalisador não é perturbação de equilíbrio, pois apenas acelera.</p>
      <p>O deslocamento altera as concentrações de equilíbrio, mas não o valor de K, quando a perturbação não envolve temperatura.</p>
      <figure class="visual-block"><figcaption>Respostas típicas</figcaption><p>↑ reagente: desloca para produtos</p><p>↑ pressão: para o lado de menos mols gasosos</p><p>↑ temperatura: favorece o sentido endotérmico</p><p>Catalisador: não desloca</p></figure></section>
      <section id="concentracao"><h2>Concentração</h2>
      <p>Adicionar reagente desloca o equilíbrio para os produtos; adicionar produto desloca para os reagentes. Remover produto desloca continuamente para os produtos.</p>
      <p>Na síntese de amônia, retirar NH₃ à medida que se forma mantém a produção elevada, pois o sistema busca repor o que foi removido.</p>
      <p>Esse é o princípio usado em processos industriais com remoção contínua de produto, além de separações por precipitação e destilação reativa.</p>
      <div class="lesson-note"><strong>Pressão e gases</strong><p>Aumentar a pressão desloca o equilíbrio para o lado com menor número de mols gasosos. Se Δn = 0, a pressão não desloca o sistema.</p></div></section>
      <section id="temperatura"><h2>Temperatura</h2>
      <p>Aquecer favorece o sentido endotérmico; resfriar favorece o exotérmico. Nesse caso, o valor de K muda, pois a temperatura altera a constante.</p>
      <p>Na síntese de amônia (exotérmica), temperaturas menores aumentam o rendimento, mas reduzem a velocidade. A solução industrial usa temperatura moderada e catalisador.</p>
      <p>Esse compromisso entre rendimento e velocidade é uma das decisões centrais do projeto de reatores.</p></section>
      <section id="aplicacao"><h2>Prevendo deslocamentos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Para 2SO₂ + O₂ ⇌ 2SO₃, ΔH = −198 kJ, preveja o efeito de: (a) aumentar a pressão; (b) aumentar a temperatura.</h3><ol><li>Reagentes: 3 mols gasosos; produtos: 2 mols.</li><li>(a) Mais pressão desloca para o lado de menos mols: produtos.</li><li>(b) A reação direta é exotérmica; aquecer favorece a inversa.</li><li>Portanto, alta pressão e temperatura moderada favorecem SO₃.</li></ol><p>É exatamente a condição usada no processo de contato para produzir ácido sulfúrico, com catalisador de vanádio para compensar a temperatura moderada.</p></div>
      <p>Em equilíbrios biológicos, como o transporte de oxigênio pela hemoglobina, variações de pH, CO₂ e temperatura deslocam o equilíbrio de ligação.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Concentração: desloca para consumir o excesso. Pressão: para menos mols gasosos. Temperatura: para o sentido endotérmico ao aquecer. Catalisador não desloca; só T altera K.</p></section>`,
    review: `<h2>Revisão · Le Chatelier</h2><ul><li>Perturbação gera resposta compensatória.</li><li>Adicionar reagente desloca para produtos.</li><li>↑ pressão: lado com menos mols gasosos.</li><li>↑ temperatura: sentido endotérmico.</li><li>Catalisador não desloca.</li></ul><p><strong>Teste rápido:</strong> 2SO₂ + O₂ ⇌ 2SO₃: mais pressão favorece SO₃.</p>`,
    questions: [
      {question:'Segundo Le Chatelier, ao perturbar um equilíbrio o sistema:',options:['cessa as reações','desloca-se para atenuar a perturbação','aumenta K sempre','inverte os produtos','congela'],answer:1,explanation:'O deslocamento busca compensar a alteração imposta.'},
      {question:'Adicionar reagente a um sistema em equilíbrio desloca a reação:',options:['para os reagentes','para os produtos','não desloca','para o lado gasoso','para o sólido'],answer:1,explanation:'O sistema consome parte do reagente adicionado, formando mais produtos.'},
      {question:'Aumentar a pressão em um equilíbrio gasoso desloca para:',options:['o lado com mais mols gasosos','o lado com menos mols gasosos','o lado sólido','nenhum lado','os produtos sempre'],answer:1,explanation:'Menos mols gasosos ocupam menor volume, atenuando o aumento de pressão.'},
      {question:'Aquecer um equilíbrio exotérmico favorece:',options:['os produtos','os reagentes','nenhum lado','aumento de K','duplicação da constante'],answer:1,explanation:'O aquecimento favorece o sentido endotérmico, que é o inverso da reação exotérmica.'},
      {question:'A adição de catalisador a um equilíbrio:',options:['desloca para produtos','desloca para reagentes','não desloca','aumenta K','diminui K'],answer:2,explanation:'Ele acelera ambos os sentidos igualmente, sem alterar a posição de equilíbrio.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Equilíbrio Iônico': {
    intro: 'Ácidos e bases fracos se ionizam parcialmente em água, estabelecendo equilíbrios iônicos descritos por constantes como Ka, Kb e Kw.',
    article: `
      <section id="ka"><h2>Constante de ionização de ácidos</h2>
      <p>Para um ácido fraco HA ⇌ H⁺ + A⁻, a constante de acidez é Ka = [H⁺][A⁻]/[HA]. Quanto maior Ka, mais forte o ácido.</p>
      <p>O ácido acético tem Ka ≈ 1,8 × 10⁻⁵; o ácido carbônico, Ka1 ≈ 4,3 × 10⁻⁷; o HCN, cerca de 5 × 10⁻¹⁰. Ácidos fortes têm Ka muito grande e são tratados como ionização completa.</p>
      <p>O grau de ionização (α) relaciona a quantidade ionizada à inicial. Para ácidos fracos, α é pequeno e diminui com a diluição — lei da diluição de Ostwald.</p>
      <figure class="visual-block"><figcaption>Relações</figcaption><p>Ka = [H⁺][A⁻]/[HA]</p><p>Kb = [BH⁺][OH⁻]/[B]</p><p>Kw = [H⁺][OH⁻] = 10⁻¹⁴ a 25 °C</p><p>Ka · Kb = Kw para par conjugado</p></figure></section>
      <section id="kb"><h2>Base e água</h2>
      <p>Para bases fracas, Kb = [BH⁺][OH⁻]/[B]. A amônia tem Kb ≈ 1,8 × 10⁻⁵, valor semelhante ao Ka do ácido acético.</p>
      <p>A autoionização da água tem Kw = [H⁺][OH⁻] = 1,0 × 10⁻¹⁴ a 25 °C. Em água pura, [H⁺] = [OH⁻] = 1,0 × 10⁻⁷ mol/L.</p>
      <p>Para um par conjugado, Ka × Kb = Kw. Assim, quanto mais forte o ácido, mais fraca sua base conjugada.</p>
      <div class="lesson-note"><strong>Diluição aumenta a ionização</strong><p>Diluir um ácido fraco aumenta o grau de ionização, mas diminui a concentração de H⁺. O pH sobe, aproximando-se de 7.</p></div></section>
      <section id="calculo"><h2>Calculando concentrações</h2>
      <p>Em uma solução 0,1 mol/L de ácido acético, com Ka = 1,8 × 10⁻⁵: [H⁺] ≈ √(Ka·C) = √(1,8 × 10⁻⁶) ≈ 1,34 × 10⁻³ mol/L.</p>
      <p>Isso corresponde a pH ≈ 2,87, bem diferente do pH 1 de um ácido forte na mesma concentração.</p>
      <p>A aproximação √(Ka·C) vale quando α é pequeno; para ácidos relativamente fortes, resolve-se a equação quadrática.</p></section>
      <section id="aplicacao"><h2>Equilíbrio iônico na prática</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma solução de amônia 0,1 mol/L tem Kb = 1,8 × 10⁻⁵. Estime [OH⁻] e o pH.</h3><ol><li>[OH⁻] ≈ √(Kb·C) = √(1,8 × 10⁻⁶) ≈ 1,34 × 10⁻³.</li><li>pOH = −log(1,34 × 10⁻³) ≈ 2,87.</li><li>pH = 14 − 2,87 = 11,13.</li><li>Solução básica, coerente com a amônia.</li></ol><p>O cálculo espelha o do ácido acético, com papéis trocados. A simetria entre Ka e Kb ajuda a memorizar as relações.</p></div>
      <p>Esses equilíbrios governam a acidez de refrigerantes, a ação de antiácidos e a capacidade tamponante do sangue.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ka e Kb medem a força de ácidos e bases fracos. Kw = 10⁻¹⁴ a 25 °C. Ka·Kb = Kw. [H⁺] ≈ √(Ka·C). Diluir aumenta α e eleva o pH.</p></section>`,
    review: `<h2>Revisão · equilíbrio iônico</h2><ul><li>Ka = [H⁺][A⁻]/[HA].</li><li>Kw = 1,0 × 10⁻¹⁴ a 25 °C.</li><li>Ka × Kb = Kw.</li><li>[H⁺] ≈ √(Ka·C) para ácidos fracos.</li><li>Diluir aumenta o grau de ionização.</li></ul><p><strong>Teste rápido:</strong> ácido acético 0,1 mol/L → [H⁺] ≈ 1,34 × 10⁻³, pH ≈ 2,87.</p>`,
    questions: [
      {question:'A constante de acidez é expressa por:',options:['Ka = [HA]/([H⁺][A⁻])','Ka = [H⁺][A⁻]/[HA]','Ka = [H⁺]+[A⁻]','Ka = [HA]·[H⁺]','Ka = 1/[H⁺]'],answer:1,explanation:'É a razão entre os produtos da ionização e a espécie não ionizada.'},
      {question:'A 25 °C, o produto iônico da água (Kw) vale:',options:['10⁻⁷','10⁻¹⁴','10⁻¹','1','14'],answer:1,explanation:'Kw = [H⁺][OH⁻] = 1,0 × 10⁻¹⁴ a 25 °C.'},
      {question:'Para um par ácido-base conjugado, vale:',options:['Ka + Kb = 14','Ka · Kb = Kw','Ka = Kb','Ka/Kb = 1','Ka · Kb = 1'],answer:1,explanation:'O produto das constantes do par conjugado é igual a Kw.'},
      {question:'Diluir um ácido fraco provoca:',options:['aumento da concentração de H⁺','aumento do grau de ionização','diminuição do pH','aumento de Ka','formação de base forte'],answer:1,explanation:'A diluição favorece a ionização, embora a concentração absoluta de H⁺ diminua.'},
      {question:'Uma solução 0,1 mol/L de ácido acético tem pH aproximadamente:',options:['1','2,87','7','11,13','13'],answer:1,explanation:'[H⁺] ≈ 1,34 × 10⁻³ mol/L, o que dá pH ≈ 2,87.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::pH e pOH': {
    intro: 'pH mede a acidez de forma logarítmica. Compreender a escala, os cálculos e as aplicações é essencial em química, biologia e saúde.',
    article: `
      <section id="escala"><h2>A escala de pH</h2>
      <p>pH é definido como −log[H⁺]; pOH é −log[OH⁻]. A soma pH + pOH = 14 a 25 °C, já que Kw = 10⁻¹⁴.</p>
      <p>A escala vai de 0 a 14 nas condições usuais: valores abaixo de 7 indicam acidez, acima de 7, basicidade, e 7 é neutro a 25 °C.</p>
      <p>Como a escala é logarítmica, uma unidade de pH corresponde a dez vezes mais íons H⁺. pH 3 é dez vezes mais ácido que pH 4.</p>
      <figure class="visual-block"><figcaption>Referências</figcaption><p>Suco gástrico: pH ~1,5</p><p>Vinagre: pH ~3</p><p>Água pura: pH 7</p><p>Sabão: pH ~10</p></figure></section>
      <section id="calculo"><h2>Cálculos de pH</h2>
      <p>Para [H⁺] = 10⁻³ mol/L, pH = 3. Para [H⁺] = 5 × 10⁻³, pH ≈ 2,30, pois o logaritmo de 5 é 0,70.</p>
      <p>Em ácidos fortes, [H⁺] é igual à concentração do ácido (monoprótico). Em bases fortes, [OH⁻] é igual à concentração e o pH se obtém via pOH.</p>
      <p>Em ácidos fracos, usa-se Ka para determinar [H⁺], como em [H⁺] ≈ √(Ka·C).</p>
      <div class="lesson-note"><strong>pH depende da temperatura</strong><p>O valor 14 para a soma pH + pOH vale a 25 °C. A 100 °C, Kw é maior e a neutralidade ocorre em pH próximo de 6.</p></div></section>
      <section id="indicadores"><h2>Indicadores e medida</h2>
      <p>Indicadores mudam de cor em faixas específicas de pH: fenolftaleína fica rosa em meio básico (pH > 8,2); alaranjado de metila fica vermelho em meio ácido (pH < 3,1).</p>
      <p>Para medições precisas, usa-se pHmetro com eletrodo de vidro, calibrado com soluções-tampão de referência.</p>
      <p>Papéis indicadores oferecem estimativa rápida e são comuns em laboratórios escolares e análises de campo.</p></section>
      <section id="aplicacao"><h2>Aplicando pH</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Calcule o pH de uma solução de HCl 0,01 mol/L e de NaOH 0,01 mol/L.</h3><ol><li>HCl forte: [H⁺] = 0,01 = 10⁻², pH = 2.</li><li>NaOH forte: [OH⁻] = 10⁻², pOH = 2.</li><li>pH = 14 − 2 = 12.</li><li>A primeira é ácida e a segunda, básica.</li></ol><p>Os valores são simétricos em relação ao neutro. Em concentrações muito baixas, é preciso considerar a autoionização da água para obter valores corretos.</p></div>
      <p>O pH sanguíneo é mantido entre 7,35 e 7,45 por tampões; desvios causam acidose ou alcalose. Na agricultura, a correção do pH do solo define a disponibilidade de nutrientes.</p><p>Na água tratada, o pH é ajustado para evitar corrosão de tubulações e para garantir a eficácia do cloro. Rios com pH muito baixo indicam chuva ácida, que afeta peixes e vegetação.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>pH = −log[H⁺]; pOH = −log[OH⁻]; pH + pOH = 14 a 25 °C. Cada unidade equivale a fator 10. Ácido forte: [H⁺] = C. Indicadores marcam faixas.</p></section>`,
    review: `<h2>Revisão · pH e pOH</h2><ul><li>pH = −log[H⁺].</li><li>pH + pOH = 14 a 25 °C.</li><li>Escala logarítmica: 1 unidade = fator 10.</li><li>HCl 0,01 mol/L: pH 2.</li><li>pHmetro é mais preciso que indicadores.</li></ul><p><strong>Teste rápido:</strong> NaOH 0,01 mol/L → pOH 2, pH 12.</p>`,
    questions: [
      {question:'O pH é definido como:',options:['log[H⁺]','−log[H⁺]','[H⁺]²','1/[H⁺]','14 − [H⁺]'],answer:1,explanation:'pH é o negativo do logaritmo decimal da concentração de íons hidrogênio.'},
      {question:'A 25 °C, a soma pH + pOH é:',options:['7','10','14','0','depende do ácido'],answer:2,explanation:'Como Kw = 10⁻¹⁴, pKw = 14, e pH + pOH = 14.'},
      {question:'Uma solução de HCl 0,01 mol/L tem pH:',options:['1','2','7','12','14'],answer:1,explanation:'[H⁺] = 10⁻², então pH = 2.'},
      {question:'Uma solução de NaOH 0,01 mol/L tem pH:',options:['2','7','10','12','14'],answer:3,explanation:'pOH = 2, logo pH = 14 − 2 = 12.'},
      {question:'Uma queda de 2 unidades no pH significa que a acidez:',options:['dobrou','caiu à metade','aumentou 100 vezes','aumentou 2 vezes','não mudou'],answer:2,explanation:'Cada unidade corresponde a fator 10; duas unidades, fator 100.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Hidrólise de Sais': {
    intro: 'Soluções de sais podem ser ácidas, básicas ou neutras. A hidrólise explica por que o NaCl é neutro, mas o Na₂CO₃ é básico.',
    article: `
      <section id="conceito"><h2>O que é hidrólise</h2>
      <p>Hidrólise é a reação de íons de um sal com a água, alterando o pH da solução. Ocorre quando pelo menos um dos íons é proveniente de ácido ou base fraca.</p>
      <p>Sais de ácido forte e base forte formam soluções neutras: NaCl, KNO₃, Na₂SO₄. Nenhum dos íons hidrolisa de forma significativa.</p>
      <p>Sais de ácido fraco e base forte geram soluções básicas, pois o ânion da ácido fraco reage com água liberando OH⁻.</p>
      <figure class="visual-block"><figcaption>Quatro casos</figcaption><p>Forte + forte: neutro (NaCl)</p><p>Fraco + forte: básico (Na₂CO₃, CH₃COONa)</p><p>Forte + fraco: ácido (NH₄Cl)</p><p>Fraco + fraco: depende de Ka e Kb</p></figure></section>
      <section id="basico"><h2>Hidrólise básica</h2>
      <p>No acetato de sódio, o íon CH₃COO⁻ reage: CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻. A formação de OH⁻ torna a solução básica.</p>
      <p>O carbonato de sódio é ainda mais básico: CO₃²⁻ recebe prótons da água formando HCO₃⁻ e OH⁻. Por isso é usado em produtos de limpeza.</p>
      <p>Quanto mais fraco o ácido de origem, mais básica é a solução do sal. O sabão, sal de ácido graxo fraco, é básico por esse motivo.</p>
      <div class="lesson-note"><strong>Hidrólise ácida</strong><p>O NH₄Cl gera solução ácida: NH₄⁺ + H₂O ⇌ NH₃ + H₃O⁺. O cátion doa próton à água, aumentando [H⁺].</p></div></section>
      <section id="neutro"><h2>Sais neutros e de ácido e base fracos</h2>
      <p>Sais de ácido forte e base forte não hidrolisam: os íons formados são espectadores e o pH fica próximo de 7.</p>
      <p>Quando ácido e base são ambos fracos, o pH depende da comparação entre Ka e Kb. Se Ka > Kb, a solução tende a ácida; se Kb > Ka, básica.</p>
      <p>O acetato de amônio, por exemplo, tem Ka e Kb semelhantes e resulta em solução quase neutra.</p></section>
      <section id="aplicacao"><h2>Prevendo o pH</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Classifique o pH das soluções: (a) NaCl; (b) NH₄Cl; (c) CH₃COONa; (d) Na₂CO₃.</h3><ol><li>(a) Ácido forte + base forte: neutro.</li><li>(b) Base fraca (NH₄OH) + ácido forte: ácido.</li><li>(c) Ácido fraco (acético) + base forte: básico.</li><li>(d) Ácido fraco (carbônico) + base forte: básico.</li></ol><p>A regra prática é olhar a força dos pares de origem: o íon do lado fraco hidrolisa e define o caráter da solução.</p></div>
      <p>Na agricultura, a escolha de fertilizantes considera a hidrólise: sulfato de amônio acidifica o solo e pode exigir calagem periódica.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Sal de forte+forte: neutro. Forte+fraco: ácido. Fraco+forte: básico. Fraco+fraco: depende de Ka e Kb. O íon do par fraco hidrolisa.</p></section>`,
    review: `<h2>Revisão · hidrólise</h2><ul><li>Íons de sais reagem com água.</li><li>NaCl: neutro.</li><li>NH₄Cl: ácido.</li><li>CH₃COONa e Na₂CO₃: básicos.</li><li>Fraco+fraco: compara Ka e Kb.</li></ul><p><strong>Teste rápido:</strong> Na₂CO₃ é básico por hidrólise do carbonato.</p>`,
    questions: [
      {question:'Uma solução de NaCl em água tem pH:',options:['ácido','básico','neutro','imprevisível','sempre 14'],answer:2,explanation:'Ácido forte com base forte: nenhum íon hidrolisa significativamente.'},
      {question:'O NH₄Cl em água produz solução:',options:['ácida','básica','neutra','coloidal','insolúvel'],answer:0,explanation:'O cátion NH₄⁺ doa próton à água, aumentando [H⁺].'},
      {question:'O acetato de sódio (CH₃COONa) em água é:',options:['ácido','básico','neutro','insolúvel','oxidante'],answer:1,explanation:'O ânion acetato hidrolisa formando OH⁻, tornando a solução básica.'},
      {question:'Em um sal de ácido fraco e base fraca, o pH depende de:',options:['da massa do sal','da comparação entre Ka e Kb','da cor da solução','do volume','da pressão'],answer:1,explanation:'Se Ka > Kb, a solução tende a ácida; se Kb > Ka, básica.'},
      {question:'O caráter básico de soluções de sabão se deve à hidrólise de:',options:['cátion sódio','ânion de ácido graxo fraco','água pura','oxigênio dissolvido','cloreto'],answer:1,explanation:'O ânion proveniente de ácido fraco reage com água liberando OH⁻.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Solução-Tampão': {
    intro: 'Soluções-tampão resistem a variações de pH. São essenciais no sangue, em experimentos bioquímicos e em processos industriais.',
    article: `
      <section id="conceito"><h2>O que é uma solução-tampão</h2>
      <p>Tampão é uma solução que resiste a mudanças de pH quando se adicionam pequenas quantidades de ácido ou base forte, ou quando ocorre diluição.</p>
      <p>É formado por um ácido fraco e sua base conjugada, ou por uma base fraca e seu ácido conjugado, em concentrações comparáveis.</p>
      <p>Exemplos: ácido acético e acetato de sódio; amônia e cloreto de amônio; no sangue, H₂CO₃/HCO₃⁻ e H₂PO₄⁻/HPO₄²⁻.</p>
      <figure class="visual-block"><figcaption>Equação de Henderson-Hasselbalch</figcaption><p>pH = pKa + log([base]/[ácido])</p><p>pKa = −log Ka</p><p>pH ≈ pKa quando [base] = [ácido]</p><p>Capacidade máxima próxima do pKa</p></figure></section>
      <section id="funcionamento"><h2>Como o tampão funciona</h2>
      <p>Ao adicionar ácido forte, a base conjugada do tampão o consome: CH₃COO⁻ + H⁺ → CH₃COOH. Ao adicionar base, o ácido fraco a neutraliza: CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O.</p>
      <p>Como as duas espécies estão em reserva, o pH varia pouco. A capacidade de tamponamento depende das concentrações e se esgota quando um dos componentes é consumido.</p>
      <p>O tampão é mais eficaz quando o pH desejado está próximo do pKa do ácido utilizado, faixa em que a razão entre as formas é conveniente.</p>
      <div class="lesson-note"><strong>Tampão não é infinito</strong><p>Adicionar grande quantidade de ácido ou base consome o componente responsável e o pH muda bruscamente. A capacidade é limitada pela quantidade de matéria disponível.</p></div></section>
      <section id="sangue"><h2>O tampão do sangue</h2>
      <p>O pH sanguíneo é mantido entre 7,35 e 7,45 graças ao sistema H₂CO₃/HCO₃⁻, auxiliado por proteínas e fosfatos.</p>
      <p>A respiração regula o CO₂ dissolvido, e os rins ajustam o bicarbonato. Distúrbios geram acidose (pH baixo) ou alcalose (pH alto), com consequências graves.</p>
      <p>Em laboratório, tampões como Tris e fosfato mantêm o pH estável em cultivos celulares e reações enzimáticas.</p></section>
      <section id="aplicacao"><h2>Calculando o pH de um tampão</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um tampão tem 0,1 mol/L de ácido acético (Ka = 1,8 × 10⁻⁵) e 0,1 mol/L de acetato de sódio. Qual o pH?</h3><ol><li>pKa = −log(1,8 × 10⁻⁵) ≈ 4,74.</li><li>[base] = [ácido] = 0,1 mol/L, então log(1) = 0.</li><li>pH = pKa = 4,74.</li><li>Se a base fosse 0,2 mol/L, pH = 4,74 + log 2 ≈ 5,04.</li></ol><p>Dobrar a concentração da base desloca o pH em apenas 0,3 unidade — muito menos do que a adição direta de base forte causaria.</p></div>
      <p>Em aquários, tampões evitam quedas de pH que matariam peixes; na indústria de alimentos, controlam a acidez de bebidas e conservas.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Tampão: ácido fraco + base conjugada (ou o inverso). pH = pKa + log([base]/[ácido]). Capacidade limitada. Sangue: H₂CO₃/HCO₃⁻.</p></section>`,
    review: `<h2>Revisão · tampão</h2><ul><li>Resiste a variações de pH.</li><li>Formado por par conjugado fraco.</li><li>pH = pKa + log([base]/[ácido]).</li><li>pH ≈ pKa quando concentrações iguais.</li><li>Sangue: H₂CO₃/HCO₃⁻, pH 7,35–7,45.</li></ul><p><strong>Teste rápido:</strong> acético/acetato 0,1 mol/L → pH = pKa ≈ 4,74.</p>`,
    questions: [
      {question:'Uma solução-tampão é formada por:',options:['ácido forte e base forte','ácido fraco e sua base conjugada','apenas água','sal insolúvel','gás e sólido'],answer:1,explanation:'O par conjugado fraco é o que permite absorver ácidos e bases adicionados.'},
      {question:'A equação de Henderson-Hasselbalch é:',options:['pH = pKa + log([base]/[ácido])','pH = pKa − [ácido]','pH = 14 − pKa','pH = log Ka','pH = −log[OH⁻]'],answer:0,explanation:'Relaciona o pH com o pKa e a razão entre base conjugada e ácido.'},
      {question:'Quando [base] = [ácido] em um tampão, o pH é igual a:',options:['7','14','pKa','0','pKb'],answer:2,explanation:'O logaritmo de 1 é zero, então pH = pKa.'},
      {question:'A capacidade de tamponamento é maior quando o pH desejado está:',options:['muito acima do pKa','muito abaixo do pKa','próximo do pKa','em 7 sempre','em 14'],answer:2,explanation:'Perto do pKa, a razão entre as formas conjugadas é mais adequada para absorver perturbações.'},
      {question:'O principal tampão do sangue é:',options:['HCl/NaCl','H₂CO₃/HCO₃⁻','NaOH/NaCl','H₂SO₄/SO₄²⁻','CH₄/CO₂'],answer:1,explanation:'O sistema bicarbonato mantém o pH sanguíneo entre 7,35 e 7,45.'}
    ]
  },
  'quimica::Termoquímica, Cinética e Equilíbrio::Produto de Solubilidade (Kps)': {
    intro: 'Kps descreve o equilíbrio entre um sólido pouco solúvel e seus íons em solução. É a ferramenta para prever precipitação e separar íons.',
    article: `
      <section id="conceito"><h2>Equilíbrio de solubilidade</h2>
      <p>Para um sal pouco solúvel em equilíbrio com seus íons, como AgCl(s) ⇌ Ag⁺ + Cl⁻, define-se Kps = [Ag⁺][Cl⁻], com concentrações em mol/L.</p>
      <p>Kps é uma constante de equilíbrio e depende apenas da temperatura. Quanto menor o valor, menos solúvel é o composto.</p>
      <p>Para um sal genérico AₓBᵧ que se dissocia em x A + y B, Kps = [A]ˣ[B]ʸ. Cada concentração é elevada ao coeficiente da dissolução.</p>
      <figure class="visual-block"><figcaption>Relações</figcaption><p>AgCl: Kps = [Ag⁺][Cl⁻]</p><p>CaF₂: Kps = [Ca²⁺][F⁻]²</p><p>Q < Kps: insaturada</p><p>Q > Kps: precipita</p></figure></section>
      <section id="calculo"><h2>Calculando solubilidade</h2>
      <p>Para AgCl com Kps = 1,8 × 10⁻¹⁰, a solubilidade s satisfaz s² = Kps, então s ≈ 1,34 × 10⁻⁵ mol/L.</p>
      <p>Para CaF₂, com Kps = 3,9 × 10⁻¹¹, a expressão é (s)(2s)² = 4s³, o que exige atenção ao coeficiente.</p>
      <p>Comparar Kps de sais com fórmulas diferentes só é válido se as expressões tiverem a mesma forma; caso contrário, compare as solubilidades calculadas.</p>
      <div class="lesson-note"><strong>Efeito do íon comum</strong><p>Adicionar um íon já presente diminui a solubilidade do sal, pois desloca o equilíbrio para o sólido. É o princípio da precipitação fracionada.</p></div></section>
      <section id="precipitacao"><h2>Previsão de precipitação</h2>
      <p>Calcula-se o quociente iônico Q com as concentrações do instante. Se Q > Kps, forma-se precipitado; se Q < Kps, a solução é insaturada.</p>
      <p>Misturando soluções diluídas, pode não haver precipitação mesmo com íons presentes, porque as concentrações após a mistura ficam abaixo do limite.</p>
      <p>Na análise qualitativa, a precipitação seletiva identifica íons: ajusta-se o pH ou adiciona-se reagente que precipite apenas um deles.</p></section>
      <section id="aplicacao"><h2>Aplicando Kps</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>O Kps do PbCl₂ é 1,7 × 10⁻⁵. Qual a solubilidade em mol/L?</h3><ol><li>PbCl₂ ⇌ Pb²⁺ + 2Cl⁻.</li><li>Kps = (s)(2s)² = 4s³.</li><li>s³ = 1,7 × 10⁻⁵/4 = 4,25 × 10⁻⁶.</li><li>s ≈ 1,62 × 10⁻² mol/L.</li></ol><p>A relação cúbica mostra por que sais com estequiometria diferente não podem ser comparados apenas pelos valores de Kps.</p></div>
      <p>Kps orienta o tratamento de água, a recuperação de metais e a formulação de medicamentos com sais pouco solúveis de liberação lenta.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Kps = produto das concentrações iônicas elevadas aos coeficientes. Depende de T. Q > Kps precipita. Íon comum reduz a solubilidade.</p></section>`,
    review: `<h2>Revisão · Kps</h2><ul><li>Constante do equilíbrio de dissolução.</li><li>AgCl: Kps = [Ag⁺][Cl⁻].</li><li>CaF₂: Kps = [Ca²⁺][F⁻]².</li><li>Q > Kps → precipitação.</li><li>Íon comum diminui a solubilidade.</li></ul><p><strong>Teste rápido:</strong> AgCl com Kps 1,8 × 10⁻¹⁰ → s ≈ 1,34 × 10⁻⁵ mol/L.</p>`,
    questions: [
      {question:'O produto de solubilidade do AgCl é expresso por:',options:['[Ag⁺] + [Cl⁻]','[Ag⁺][Cl⁻]','[AgCl]','[Ag⁺]/[Cl⁻]','[Cl⁻]²'],answer:1,explanation:'Cada íon elevado ao seu coeficiente (1) no produto.'},
      {question:'Quanto menor o valor de Kps, o sal é:',options:['mais solúvel','menos solúvel','mais volátil','mais ácido','mais denso'],answer:1,explanation:'Kps pequeno indica menor concentração de íons em equilíbrio.'},
      {question:'Se Q > Kps, ocorre:',options:['dissolução total','precipitação','nada','aumento da solubilidade','neutralização'],answer:1,explanation:'O excesso de íons se combina formando sólido até Q = Kps.'},
      {question:'Adicionar NaCl a uma solução saturada de AgCl provoca:',options:['aumento da solubilidade do AgCl','diminuição da solubilidade do AgCl','nada','dissolução do precipitado','mudança de cor'],answer:1,explanation:'O íon comum Cl⁻ desloca o equilíbrio para o sólido, reduzindo a solubilidade.'},
      {question:'Para CaF₂, com solubilidade s, o Kps é:',options:['s²','2s','4s³','s³','2s²'],answer:2,explanation:'Kps = [Ca²⁺][F⁻]² = (s)(2s)² = 4s³.'}
    ]
  }
};
