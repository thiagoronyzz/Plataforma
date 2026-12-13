// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaSolucoes = {
  'quimica::Estequiometria, Gases e Soluções::Dispersões e Coloides': {
    intro: 'Misturas podem ser homogêneas, heterogêneas ou intermediárias. Entender dispersões e coloides explica leite, neblina e tintas.',
    article: `
      <section id="dispersoes"><h2>O que é uma dispersão</h2>
      <p>Dispersão é a mistura em que uma ou mais substâncias (disperso) estão distribuídas em outra (dispersante). O tamanho das partículas do disperso define o tipo de mistura.</p>
      <p>Nas soluções, as partículas têm menos de 1 nm e a mistura é homogênea, com uma única fase visível. Nas dispersões coloidais, partículas entre 1 nm e 1000 nm formam misturas aparentemente homogêneas, mas não são soluções verdadeiras.</p>
      <p>Nas suspensões, as partículas passam de 1000 nm e se depositam com o tempo ou podem ser filtradas. Areia na água é um exemplo típico de suspensão.</p>
      <figure class="visual-block"><figcaption>Tamanho das partículas</figcaption><p>Solução: menor que 1 nm</p><p>Coloide: 1 nm a 1000 nm</p><p>Suspensão: acima de 1000 nm</p><p>Sedimentação só na suspensão</p></figure></section>
      <section id="coloides"><h2>Coloides e o efeito Tyndall</h2>
      <p>Coloides podem ser classificados pelo estado do dispersante e do disperso: aerossol (neblina, fumaça), espuma (chantilly), emulsão (leite, maionese), sol (gelatina) e gel.</p>
      <p>O <strong>efeito Tyndall</strong> é a dispersão da luz pelas partículas coloidais, tornando o feixe visível. É o que permite ver o feixe de luz em uma sala empoeirada ou no farol do carro na neblina.</p>
      <p>Soluções verdadeiras não apresentam efeito Tyndall, pois suas partículas são pequenas demais para dispersar a luz de forma perceptível. Esse é um critério prático de distinção.</p>
      <div class="lesson-note"><strong>Movimento browniano</strong><p>Partículas coloidais são bombardeadas irregularmente pelas moléculas do meio e ficam em movimento constante. Isso as mantém dispersas e evita a sedimentação.</p></div></section>
      <section id="estabilidade"><h2>Por que coloides não se separam</h2>
      <p>As partículas coloidais têm carga superficial e se repelem mutuamente, o que dificulta a agregação. Além disso, o movimento browniano contraria a tendência de sedimentar.</p>
      <p>Quando se neutraliza essa carga, as partículas se aproximam e coagulam. É o que ocorre ao adicionar eletrólitos ou ao aquecer certos coloides.</p>
      <p>A diálise e a centrifugação são usadas para separar componentes de coloides, explorando o tamanho das partículas e a diferença de densidade.</p></section>
      <section id="aplicacao"><h2>Reconhecendo misturas</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Classifique: (a) solução de sal de cozinha; (b) leite; (c) areia na água.</h3><ol><li>(a) Íons dispersos em escala atômica: solução verdadeira.</li><li>(b) Gotículas de gordura em água, entre 1 nm e 1000 nm: emulsão coloidal.</li><li>(c) Partículas grandes que sedimentam: suspensão.</li></ol><p>Um teste simples é observar se a mistura separa com o tempo e se dispersa a luz. O leite espalha luz (Tyndall) e não sedimenta rapidamente; a água com areia sedimenta e pode ser filtrada.</p></div>
      <p>Na indústria, controlar o tamanho de partículas define a qualidade de tintas, cosméticos, iogurtes e medicamentos. Em tratamento de água, a coagulação provoca a agregação de coloides para removê-los.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Solução: até 1 nm, homogênea. Coloide: 1 a 1000 nm, efeito Tyndall, não sedimenta. Suspensão: acima de 1000 nm, sedimenta e pode ser filtrada. Cargas superficiais estabilizam coloides.</p></section>`,
    review: `<h2>Revisão · dispersões e coloides</h2><ul><li>Solução: partículas menores que 1 nm.</li><li>Coloide: 1 a 1000 nm.</li><li>Suspensão: acima de 1000 nm, sedimenta.</li><li>Efeito Tyndall indica coloide.</li><li>Leite é emulsão; neblina é aerossol.</li></ul><p><strong>Teste rápido:</strong> leite dispersa luz (Tyndall) e não sedimenta rápido: coloide.</p>`,
    questions: [
      {question:'Uma solução verdadeira tem partículas com diâmetro:',options:['menor que 1 nm','entre 1 e 1000 nm','maior que 1000 nm','sempre visíveis','sempre iônicas'],answer:0,explanation:'Soluções têm partículas em escala atômica ou molecular, menores que 1 nm, formando mistura homogênea.'},
      {question:'O efeito Tyndall é característico de:',options:['soluções verdadeiras','coloides','suspensões grosseiras','substâncias puras','gases ideais'],answer:1,explanation:'As partículas coloidais dispersam a luz e tornam o feixe visível.'},
      {question:'O leite é classificado como:',options:['solução verdadeira','emulsão coloidal','suspensão','substância pura','mistura gasosa'],answer:1,explanation:'Gotículas de gordura dispersas em água formam uma emulsão, tipo de coloide.'},
      {question:'Uma característica das suspensões é:',options:['não sedimentarem','sedimentarem com o tempo','terem partículas menores que 1 nm','não poderem ser filtradas','serem sempre transparentes'],answer:1,explanation:'Partículas acima de 1000 nm têm massa suficiente para sedimentar e podem ser retidas por filtro.'},
      {question:'Coloides permanecem dispersos principalmente por causa de:',options:['altas temperaturas','repulsão entre cargas e movimento browniano','baixa densidade do disperso','dissolução iônica','ligações covalentes'],answer:1,explanation:'Cargas superficiais iguais repelem as partículas e o movimento browniano as mantém em suspensão.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Conceito de Solução': {
    intro: 'Solução é uma mistura homogênea de duas ou mais substâncias. Reconhecer soluto, solvente e as propriedades que delas decorrem é a base de toda a química de soluções.',
    article: `
      <section id="definicao"><h2>Definição e componentes</h2>
      <p>Solução é uma mistura homogênea, com composição uniforme em toda a extensão. Em uma solução de sal em água, o sal é o <strong>soluto</strong> e a água é o <strong>solvente</strong>.</p>
      <p>Geralmente o solvente é o componente em maior quantidade ou aquele que define o estado físico da solução. Em uma solução de água e álcool, ambos são miscíveis, e a escolha é convencionada.</p>
      <p>As partículas dispersas são íons ou moléculas, com tamanho inferior a 1 nm. Por isso não há sedimentação nem separação por filtração comum, e a mistura é opticamente uniforme.</p>
      <figure class="visual-block"><figcaption>Tipos de solução</figcaption><p>Gasosa: ar atmosférico</p><p>Líquida: água salgada, soro</p><p>Sólida: ligas metálicas, latão</p><p>Solvente define o estado físico</p></figure></section>
      <section id="dissolucao"><h2>Como ocorre a dissolução</h2>
      <p>Dissolver envolve interações entre as partículas do soluto e do solvente. No sal em água, os dipolos da água separam os íons Na⁺ e Cl⁻ e os hidratam, formando um envoltório de moléculas de água.</p>
      <p>O processo tem três etapas: separação das partículas do soluto, separação das moléculas do solvente e formação das interações soluto-solvente. A última libera energia e é responsável pela estabilização.</p>
      <p>Substâncias polares dissolvem-se bem em solventes polares, e apolares em apolares — princípio “semelhante dissolve semelhante”. A água dissolve sais e açúcares, mas não óleos.</p>
      <div class="lesson-note"><strong>Dissolução não é reação química</strong><p>Em geral, dissolver é um processo físico: o soluto pode ser recuperado por evaporação. Quando há ionização, como no HCl em água, ocorre também transformação química.</p></div></section>
      <section id="tipos"><h2>Soluções iônicas e moleculares</h2>
      <p>Soluções iônicas conduzem eletricidade porque contêm íons livres. NaCl em água é um exemplo; o soluto é um eletrólito forte.</p>
      <p>Soluções moleculares, como açúcar em água, não conduzem corrente apreciável, pois as moléculas permanecem intactas. São solutos não eletrólitos.</p>
      <p>Ácidos e bases em água produzem íons e conduzem corrente. A condutividade depende da concentração e do grau de ionização de cada soluto.</p></section>
      <section id="aplicacao"><h2>Analisando soluções</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em 500 g de água dissolveram-se 25 g de açúcar. Identifique soluto, solvente e classifique a solução quanto à condutividade.</h3><ol><li>Soluto: açúcar (sacarose), em menor quantidade.</li><li>Solvente: água, em maior quantidade e definindo o estado líquido.</li><li>A sacarose é molecular e não se dissocia em íons.</li><li>Solução molecular, com baixa condutividade elétrica.</li></ol><p>Se fosse NaCl no lugar do açúcar, a solução seria iônica e conduziria corrente. A comparação mostra como a natureza do soluto muda as propriedades da solução.</p></div>
      <p>O soro fisiológico é uma solução aquosa de NaCl a 0,9%, com concentração de íons próxima à do plasma. Essa correspondência evita danos às células em transfusões.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Solução: mistura homogênea de soluto e solvente, partículas menores que 1 nm. Dissolução envolve interações soluto-solvente; “semelhante dissolve semelhante”. Soluções iônicas conduzem corrente, moleculares não.</p></section>`,
    review: `<h2>Revisão · conceito de solução</h2><ul><li>Mistura homogênea de soluto e solvente.</li><li>Solvente: maior quantidade ou define o estado.</li><li>Dissolução é, em geral, processo físico.</li><li>Polar dissolve polar; apolar dissolve apolar.</li><li>Soluções iônicas conduzem eletricidade.</li></ul><p><strong>Teste rápido:</strong> água + açúcar = solução molecular; água + NaCl = solução iônica.</p>`,
    questions: [
      {question:'Em uma solução, o solvente é, em geral:',options:['o componente em menor quantidade','o componente em maior quantidade','sempre a água','o de maior massa molar','o que se dissolve'],answer:1,explanation:'O solvente costuma estar em maior quantidade e define o estado físico da solução.'},
      {question:'Uma solução é uma mistura:',options:['heterogênea','homogênea','sempre gasosa','sempre iônica','com partículas maiores que 1000 nm'],answer:1,explanation:'A composição é uniforme e não se distinguem fases a olho nu nem ao microscópio comum.'},
      {question:'O princípio “semelhante dissolve semelhante” significa que:',options:['sólidos dissolvem sólidos','polares dissolvem polares e apolares dissolvem apolares','a água dissolve tudo','o soluto deve ser maior','a temperatura não importa'],answer:1,explanation:'A compatibilidade de polaridades favorece a dissolução.'},
      {question:'Uma solução de NaCl em água conduz corrente porque:',options:['a água é apolar','há íons livres em solução','o sal é molecular','não há partículas','a solução é ácida'],answer:1,explanation:'A dissociação do sal libera Na⁺ e Cl⁻, íons que transportam carga.'},
      {question:'Em 500 g de água com 25 g de açúcar, o soluto é:',options:['a água','o açúcar','a mistura','o oxigênio','não há soluto'],answer:1,explanation:'O açúcar, em menor quantidade, é o soluto; a água é o solvente.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Classificação das Soluções': {
    intro: 'Soluções se classificam pelo estado físico, pela condutividade e, principalmente, pela quantidade de soluto em relação à saturação.',
    article: `
      <section id="estado"><h2>Pelo estado físico</h2>
      <p>Soluções podem ser gasosas, líquidas ou sólidas, conforme o solvente. O ar é uma solução gasosa de nitrogênio, oxigênio, argônio e CO₂.</p>
      <p>Soluções líquidas são as mais comuns: água salgada, refrigerantes, soro. Soluções sólidas são as ligas, como latão (cobre e zinco), aço (ferro e carbono) e ouro 18 quilates.</p>
      <p>Em todos os casos a mistura é homogênea em escala molecular, mesmo que os componentes tenham estados diferentes antes da mistura.</p>
      <figure class="visual-block"><figcaption>Classificação</figcaption><p>Insaturada: menos soluto que o máximo</p><p>Saturada: no limite de solubilidade</p><p>Supersaturada: acima do limite, instável</p><p>Concentrada e diluída: comparação relativa</p></figure></section>
      <section id="saturacao"><h2>Insaturada, saturada e supersaturada</h2>
      <p>Solução <strong>insaturada</strong> contém menos soluto do que o solvente pode dissolver na temperatura dada. Ainda é possível dissolver mais.</p>
      <p>Solução <strong>saturada</strong> está no limite: contém a máxima quantidade de soluto dissolvido, e qualquer excesso permanece como corpo de fundo.</p>
      <p>Solução <strong>supersaturada</strong> contém mais soluto do que o limite, o que é metaestável. Um pequeno cristal ou agitação provoca precipitação súbita do excesso.</p>
      <div class="lesson-note"><strong>Concentrada não é saturada</strong><p>“Concentrada” e “diluída” comparam soluções entre si. Uma solução pode ser concentrada e ainda insaturada, se a solubilidade for alta. Saturada é um estado definido pelo limite.</p></div></section>
      <section id="condutividade"><h2>Pela condutividade</h2>
      <p>Soluções iônicas conduzem eletricidade e são chamadas eletrolíticas. A condutividade cresce com o número de íons e com suas cargas.</p>
      <p>Soluções moleculares, como açúcar em água, são não eletrolíticas: praticamente não conduzem. Já ácidos fracos conduzem pouco, pois ionizam parcialmente.</p>
      <p>Essa propriedade é usada para testar a pureza da água: água destilada conduz muito pouco; água com sais dissolvidos conduz mais.</p></section>
      <section id="aplicacao"><h2>Identificando o tipo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>A 20 °C, a solubilidade do KCl é 34 g/100 g de água. Classifique as soluções: (a) 20 g em 100 g de água; (b) 34 g em 100 g de água; (c) 40 g em 100 g de água.</h3><ol><li>(a) 20 g é menor que o limite: insaturada.</li><li>(b) 34 g é exatamente o limite: saturada.</li><li>(c) 40 g ultrapassa o limite: saturada com 6 g de corpo de fundo.</li><li>Aquecendo, o limite aumenta e o sólido pode se dissolver.</li></ol><p>Em (c), a solução não é supersaturada, pois há excesso visível. A supersaturação exige aquecimento seguido de resfriamento cuidadoso, sem perturbação.</p></div>
      <p>Em laboratório, soluções supersaturadas de acetato de sódio são usadas em demonstrações e em bolsas térmicas reutilizáveis, liberando calor ao cristalizar.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Estado do solvente define o tipo (gasosa, líquida, sólida). Saturação depende do limite de solubilidade na temperatura. Iônicas conduzem corrente; moleculares, não.</p></section>`,
    review: `<h2>Revisão · classificação das soluções</h2><ul><li>Gasosa, líquida ou sólida conforme o solvente.</li><li>Insaturada: abaixo do limite.</li><li>Saturada: no limite.</li><li>Supersaturada: acima do limite, instável.</li><li>Concentrada/diluída é comparação relativa.</li></ul><p><strong>Teste rápido:</strong> limite 34 g; 20 g = insaturada, 34 g = saturada, 40 g = corpo de fundo.</p>`,
    questions: [
      {question:'Uma solução que contém a máxima quantidade de soluto dissolvido na temperatura dada é:',options:['insaturada','saturada','supersaturada','diluída','coloidal'],answer:1,explanation:'A solução saturada está no limite de solubilidade para aquela temperatura.'},
      {question:'O ar atmosférico é um exemplo de solução:',options:['gasosa','líquida','sólida','coloidal','suspensão'],answer:0,explanation:'Mistura homogênea de gases, com o nitrogênio como componente principal.'},
      {question:'Uma solução supersaturada é:',options:['estável indefinidamente','metaestável, podendo precipitar','sempre diluída','isenta de soluto','sempre iônica'],answer:1,explanation:'Contém mais soluto que o limite e precipita ao ser perturbada.'},
      {question:'Soluções moleculares, como açúcar em água, são:',options:['boas condutoras','não eletrolíticas','sempre ácidas','heterogêneas','saturadas por definição'],answer:1,explanation:'Não há formação de íons, então a condução elétrica é desprezível.'},
      {question:'O latão (cobre e zinco) é um exemplo de solução:',options:['gasosa','líquida','sólida','coloidal','aquosa'],answer:2,explanation:'Ligas metálicas são soluções sólidas, homogêneas em escala atômica.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Curvas de Solubilidade': {
    intro: 'A solubilidade varia com a temperatura e a pressão. As curvas de solubilidade mostram esse comportamento e permitem prever cristalizações.',
    article: `
      <section id="conceito"><h2>Solubilidade e coeficiente</h2>
      <p>Solubilidade é a quantidade máxima de soluto que se dissolve em certa quantidade de solvente, em dada temperatura. Costuma-se expressar em gramas de soluto por 100 g de água.</p>
      <p>O coeficiente de solubilidade depende da natureza do soluto e do solvente, da temperatura e, para gases, também da pressão.</p>
      <p>Substâncias com solubilidade muito baixa são chamadas insolúveis na prática; o termo é relativo, pois sempre há uma quantidade mínima que se dissolve.</p>
      <figure class="visual-block"><figcaption>Leitura do gráfico</figcaption><p>Eixo x: temperatura</p><p>Eixo y: g de soluto/100 g de água</p><p>Acima da curva: solução saturada com corpo de fundo</p><p>Sobre a curva: saturada; abaixo: insaturada</p></figure></section>
      <section id="curvas"><h2>Formas das curvas</h2>
      <p>A maioria dos sólidos iônicos tem solubilidade crescente com a temperatura: KNO₃, KCl, sacarose. A curva sobe e permite dissolver mais sólido ao aquecer.</p>
      <p>Alguns compostos têm solubilidade praticamente constante, como o NaCl, cuja curva é quase horizontal. Outros apresentam comportamento excepcional, como o Ce₂(SO₄)₃, que fica menos solúvel com o aquecimento.</p>
      <p>Para gases, a solubilidade diminui com o aumento da temperatura e aumenta com a pressão. O CO₂ do refrigerante escapa mais rápido quando a bebida está quente ou destampada.</p>
      <div class="lesson-note"><strong>Lei de Henry</strong><p>A solubilidade de um gás é proporcional à sua pressão parcial sobre o líquido. É a base da curva de saturação usada em mergulho e da carbonatação de bebidas.</p></div></section>
      <section id="cristalizacao"><h2>Cristalização fracionada</h2>
      <p>Quando uma solução saturada a quente é resfriada, parte do soluto cristaliza. A quantidade que precipita corresponde à diferença entre a solubilidade nas duas temperaturas.</p>
      <p>Essa diferença é a base da purificação por recristalização: dissolve-se o sólido a quente, filtra-se a quente e resfria-se para obter cristais puros, deixando impurezas no líquido-mãe.</p>
      <p>Se dois sais têm curvas muito diferentes, é possível separá-los por cristalização fracionada, explorando a temperatura em que um deles começa a cristalizar.</p></section>
      <section id="aplicacao"><h2>Lendo o gráfico</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>A solubilidade do KNO₃ é 32 g/100 g a 20 °C e 110 g/100 g a 60 °C. Uma solução saturada a 60 °C com 200 g de água é resfriada a 20 °C. Quanto cristaliza?</h3><ol><li>A 60 °C: 110 × 2 = 220 g dissolvidos.</li><li>A 20 °C: 32 × 2 = 64 g permanecem dissolvidos.</li><li>Diferença: 220 − 64 = 156 g.</li><li>Cristalizam 156 g de KNO₃.</li></ol><p>O cálculo vale para resfriamento lento, sem supersaturação. A massa de água não muda com a temperatura, o que permite usar a proporção diretamente.</p></div>
      <p>Na indústria, curvas de solubilidade orientam a produção de sais purificados, fertilizantes e fármacos, além do controle de incrustações em caldeiras.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Solubilidade é o máximo dissolvido em dada temperatura. Sólidos geralmente aumentam com o calor; gases diminuem. Resfriar solução saturada cristaliza o excesso.</p></section>`,
    review: `<h2>Revisão · curvas de solubilidade</h2><ul><li>Solubilidade em g/100 g de água.</li><li>Aumenta com a temperatura para a maioria dos sólidos.</li><li>Gases: menos solúveis a quente, mais a alta pressão.</li><li>Resfriamento de solução saturada gera cristais.</li><li>Sobre a curva: saturada; abaixo: insaturada.</li></ul><p><strong>Teste rápido:</strong> 220 g dissolvidos a 60 °C e 64 g a 20 °C → cristalizam 156 g.</p>`,
    questions: [
      {question:'Para a maioria dos sólidos iônicos, a solubilidade em água, ao aumentar a temperatura:',options:['diminui','aumenta','fica igual','torna-se nula','dobra sempre'],answer:1,explanation:'A dissolução endotérmica é favorecida pelo aquecimento, elevando a solubilidade.'},
      {question:'A solubilidade de gases em líquidos, com o aumento da temperatura:',options:['aumenta','diminui','não varia','dobra','torna-se infinita'],answer:1,explanation:'Gases são menos solúveis em líquidos quentes, por isso o refrigerante quente perde CO₂ mais rápido.'},
      {question:'Acima da curva de solubilidade, o sistema corresponde a:',options:['solução insaturada','solução saturada sem corpo de fundo','solução saturada com corpo de fundo','substância pura','coloide'],answer:2,explanation:'A quantidade excede o limite, então o excesso permanece como sólido depositado.'},
      {question:'A cristalização fracionada se baseia em:',options:['diferença de densidade','diferença de solubilidade com a temperatura','diferença de cor','condutividade elétrica','pressão osmótica'],answer:1,explanation:'Resfriar a solução faz cristalizar o soluto cuja solubilidade cai mais.'},
      {question:'A lei de Henry relaciona a solubilidade de um gás com:',options:['o volume do líquido','a pressão parcial do gás','a cor do gás','a massa molar do solvente','o pH'],answer:1,explanation:'A solubilidade é proporcional à pressão parcial do gás sobre o líquido.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Concentração Comum, Molaridade e Título': {
    intro: 'Concentração mede quanto soluto há em cada volume ou massa de solução. As três formas mais usadas são a comum, a molaridade e o título.',
    article: `
      <section id="comum"><h2>Concentração comum</h2>
      <p>A concentração comum (C) relaciona a massa do soluto ao volume da solução: C = m₁/V. É expressa em g/L, ou em outras combinações, como mg/L.</p>
      <p>Uma solução com 20 g de NaCl em 0,5 L tem C = 40 g/L. Note que o volume é o da solução final, não o do solvente.</p>
      <p>É a unidade usada em rótulos de produtos de limpeza, em análises de água (mg/L) e em normas ambientais de efluentes.</p>
      <figure class="visual-block"><figcaption>Três formas de expressar</figcaption><p>C = m₁ / V (g/L)</p><p>M = n₁ / V (mol/L)</p><p>τ = m₁ / m (adimensional ou %)</p><p>1 ppm = 1 mg/L em soluções diluídas</p></figure></section>
      <section id="molaridade"><h2>Molaridade</h2>
      <p>Molaridade (M) é o número de mols de soluto por litro de solução: M = n₁/V, com V em litros. É a unidade mais usada em cálculos químicos e em laboratório.</p>
      <p>Para preparar 1 L de solução 0,5 mol/L de NaCl (58,5 g/mol), pesam-se 29,25 g e completa-se o volume com água.</p>
      <p>Também se usa a relação M = C/M₁, ou seja, molaridade é a concentração comum dividida pela massa molar. Para 40 g/L de NaCl: M = 40/58,5 ≈ 0,68 mol/L.</p>
      <div class="lesson-note"><strong>Não confunda mol/L com mol/kg</strong><p>Molaridade usa volume de solução e varia com a temperatura. Molalidade usa massa de solvente e não varia, sendo preferida em propriedades coligativas.</p></div></section>
      <section id="titulo"><h2>Título e porcentagem</h2>
      <p>Título (τ) é a razão entre a massa de soluto e a massa total da solução: τ = m₁/m. É adimensional e pode ser expresso em porcentagem: τ% = τ × 100.</p>
      <p>Uma solução de 10 g de sal em 90 g de água tem massa total 100 g e título 0,10, ou 10% em massa.</p>
      <p>Partes por milhão (ppm) correspondem a 1 parte em 1 milhão, isto é, 1 mg de soluto por kg de solução, ou aproximadamente 1 mg/L em soluções aquosas diluídas.</p></section>
      <section id="aplicacao"><h2>Convertendo unidades</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Dissolvem-se 20 g de NaOH (40 g/mol) em água até 500 mL de solução. Calcule C, M e τ, supondo densidade 1,04 g/mL.</h3><ol><li>C = 20/0,5 = 40 g/L.</li><li>n = 20/40 = 0,5 mol; M = 0,5/0,5 = 1,0 mol/L.</li><li>Massa da solução: 500 × 1,04 = 520 g.</li><li>τ = 20/520 = 0,0385, ou 3,85% em massa.</li></ol><p>Sem a densidade, não se calcula o título a partir do volume. Já a relação M = C/M₁ confirma: 40/40 = 1 mol/L.</p></div>
      <p>Em farmácia, concentrações em mg/mL e porcentagem são comuns; em química analítica, molaridade é padrão. Converter corretamente evita erros de dosagem.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>C = m/V (g/L); M = n/V (mol/L); τ = m₁/m. M = C/M₁. 1% = 10 g/L para densidade 1. ppm ≈ mg/L. Volume é sempre da solução final.</p></section>`,
    review: `<h2>Revisão · concentrações</h2><ul><li>C = m₁/V, em g/L.</li><li>M = n₁/V, em mol/L.</li><li>τ = m₁/m, em % quando multiplicado por 100.</li><li>M = C/M₁.</li><li>ppm ≈ 1 mg/L em soluções diluídas.</li></ul><p><strong>Teste rápido:</strong> 20 g de NaOH em 500 mL → C = 40 g/L e M = 1 mol/L.</p>`,
    questions: [
      {question:'Uma solução com 20 g de soluto em 0,5 L tem concentração comum de:',options:['10 g/L','20 g/L','40 g/L','80 g/L','0,4 g/L'],answer:2,explanation:'C = 20/0,5 = 40 g/L.'},
      {question:'A molaridade é expressa em:',options:['g/L','mol/L','mol/kg','% em massa','mg/L'],answer:1,explanation:'Molaridade relaciona mols de soluto por litro de solução.'},
      {question:'Uma solução com 10 g de sal e 90 g de água tem título igual a:',options:['0,10','0,11','0,50','0,90','1,0'],answer:0,explanation:'τ = 10/100 = 0,10, ou 10% em massa.'},
      {question:'Se C = 98 g/L e a massa molar é 98 g/mol, a molaridade é:',options:['0,5 mol/L','1 mol/L','2 mol/L','9,8 mol/L','98 mol/L'],answer:1,explanation:'M = C/M₁ = 98/98 = 1 mol/L.'},
      {question:'1 ppm, em solução aquosa diluída, corresponde aproximadamente a:',options:['1 g/L','1 mg/L','1 mol/L','1 kg/L','1%'],answer:1,explanation:'1 parte por milhão equivale a 1 mg de soluto por litro de solução, para densidade próxima de 1.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Diluição de Soluções': {
    intro: 'Diluir é acrescentar solvente mantendo a quantidade de soluto. A concentração cai, mas o número de mols permanece o mesmo.',
    article: `
      <section id="principio"><h2>O princípio da diluição</h2>
      <p>Na diluição, adiciona-se solvente a uma solução, sem retirar nem acrescentar soluto. O volume aumenta e a concentração diminui, mas a quantidade de soluto (em mols ou em massa) se conserva.</p>
      <p>Daí a relação fundamental: C₁V₁ = C₂V₂, em que 1 é a solução inicial e 2 a final. Para molaridade, M₁V₁ = M₂V₂. A massa de soluto também se conserva: m₁ = m₂.</p>
      <p>Uma solução 2 mol/L diluída ao dobro do volume passa a 1 mol/L. Triplicando o volume, cai para 2/3 mol/L — a concentração é inversamente proporcional ao volume.</p>
      <figure class="visual-block"><figcaption>Diluição</figcaption><p>M₁V₁ = M₂V₂</p><p>n inicial = n final</p><p>Volume dobra → concentração cai à metade</p><p>Adicione solvente, não soluto</p></figure></section>
      <section id="calculo"><h2>Cálculos de diluição</h2>
      <p>Para preparar 500 mL de solução 0,1 mol/L a partir de uma solução 1 mol/L: 1 × V₁ = 0,1 × 500, logo V₁ = 50 mL. Completa-se o volume com água até 500 mL.</p>
      <p>O volume final é sempre o volume da solução, medido após a mistura. Em laboratório, usa-se balão volumétrico para garantir a aferição.</p>
      <p>Também se pode usar concentração comum: se 100 mL de solução 40 g/L são diluídos a 400 mL, a nova concentração é 10 g/L.</p>
      <div class="lesson-note"><strong>Diluição não é mistura de soluções</strong><p>Aqui só se acrescenta solvente. Na mistura, duas soluções do mesmo soluto se combinam e as quantidades de soluto se somam — caso tratado à parte.</p></div></section>
      <section id="pratica"><h2>Diluição no cotidiano</h2>
      <p>Sucos concentrados, detergentes e tintas são diluídos conforme instruções do fabricante. Errar a proporção compromete o resultado e desperdiça produto.</p>
      <p>Em laboratório clínico, amostras de soro são diluídas para entrar na faixa de leitura dos equipamentos. O fator de diluição é registrado para corrigir o resultado final.</p>
      <p>Na indústria, diluir efluentes antes do descarte é prática comum, mas exige controle: diluir não elimina a carga poluidora total, apenas reduz a concentração.</p></section>
      <section id="aplicacao"><h2>Preparando uma diluição</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Que volume de solução 5 mol/L é necessário para preparar 250 mL de solução 0,5 mol/L? Qual o fator de diluição?</h3><ol><li>M₁V₁ = M₂V₂: 5 × V₁ = 0,5 × 250.</li><li>V₁ = 125/5 = 25 mL.</li><li>Completar até 250 mL com água.</li><li>Fator de diluição: 250/25 = 10 vezes.</li></ol><p>O número de mols é o mesmo nos dois frascos: 0,125 mol. A concentração caiu 10 vezes porque o volume cresceu 10 vezes.</p></div>
      <p>Em titulações, a diluição da amostra deve ser registrada, pois o cálculo final considera o fator aplicado ao volume gasto de titulante.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Diluir é adicionar solvente. M₁V₁ = M₂V₂ e C₁V₁ = C₂V₂. Concentração é inversamente proporcional ao volume. Fator de diluição = V₂/V₁.</p></section>`,
    review: `<h2>Revisão · diluição</h2><ul><li>Adiciona-se solvente; soluto se conserva.</li><li>M₁V₁ = M₂V₂.</li><li>C₁V₁ = C₂V₂.</li><li>Dobrar o volume reduz a concentração à metade.</li><li>Fator de diluição = V final / V inicial.</li></ul><p><strong>Teste rápido:</strong> 25 mL de solução 5 mol/L em 250 mL → 0,5 mol/L.</p>`,
    questions: [
      {question:'Na diluição de uma solução, permanece constante:',options:['a concentração','o volume','a quantidade de soluto','a densidade','o título em %'],answer:2,explanation:'Apenas solvente é adicionado, então os mols de soluto não mudam.'},
      {question:'A relação usada na diluição é:',options:['M₁V₁ = M₂V₂','M₁ + V₁ = M₂ + V₂','M₁/V₁ = M₂/V₂','M₁V₂ = M₂V₁','V₁ = M₂'],answer:0,explanation:'O produto concentração × volume se conserva porque a quantidade de soluto é constante.'},
      {question:'Ao dobrar o volume de uma solução 0,8 mol/L por adição de água, a nova concentração é:',options:['0,2 mol/L','0,4 mol/L','0,8 mol/L','1,6 mol/L','2,0 mol/L'],answer:1,explanation:'Concentração e volume são inversamente proporcionais: 0,8/2 = 0,4 mol/L.'},
      {question:'Para preparar 200 mL de solução 0,2 mol/L a partir de solução 2 mol/L, o volume necessário é:',options:['10 mL','20 mL','40 mL','100 mL','200 mL'],answer:1,explanation:'2 × V₁ = 0,2 × 200 → V₁ = 20 mL.'},
      {question:'Diluir um efluente antes do descarte:',options:['elimina a poluição','reduz a concentração, mas não a carga total','aumenta a toxicidade','é proibido por lei','não altera nada'],answer:1,explanation:'A massa de poluente é a mesma; apenas a concentração por litro diminui.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Mistura de Soluções': {
    intro: 'Ao misturar soluções, as quantidades de soluto e de solvente se somam. O cálculo difere conforme o soluto seja o mesmo ou diferentes.',
    article: `
      <section id="mesmo"><h2>Mistura de soluções de mesmo soluto</h2>
      <p>Quando as duas soluções têm o mesmo soluto, os números de mols se somam, assim como os volumes. A concentração final é a média ponderada pelos volumes.</p>
      <p>A relação é M₁V₁ + M₂V₂ = M_f × V_f, com V_f = V₁ + V₂. O mesmo vale para concentração comum: C₁V₁ + C₂V₂ = C_f × V_f.</p>
      <p>Exemplo: 100 mL de solução 2 mol/L com 300 mL de solução 1 mol/L resultam em 400 mL com M_f = (2×100 + 1×300)/400 = 1,25 mol/L.</p>
      <figure class="visual-block"><figcaption>Dois casos</figcaption><p>Mesmo soluto: mols se somam</p><p>Solutos diferentes sem reação: cada um diluído</p><p>Solutos que reagem: estequiometria decide</p><p>Volume final = soma dos volumes</p></figure></section>
      <section id="diferentes"><h2>Solutos diferentes sem reação</h2>
      <p>Se os solutos são diferentes e não reagem, cada um sofre apenas diluição. A concentração final de cada soluto é calculada com M₁V₁ = M₂V_f.</p>
      <p>Misturando 100 mL de NaCl 0,2 mol/L com 100 mL de KCl 0,4 mol/L, o volume final é 200 mL. O NaCl fica 0,1 mol/L e o KCl, 0,2 mol/L.</p>
      <p>Se os solutos têm um íon em comum, como NaCl e CaCl₂, a concentração final desse íon é a soma das contribuições de cada solução.</p>
      <div class="lesson-note"><strong>Volume nem sempre é aditivo</strong><p>Em misturas de líquidos diferentes, o volume final pode não ser exatamente a soma, por contração de volume. Em soluções aquosas diluídas, a aproximação costuma ser aceitável.</p></div></section>
      <section id="reagem"><h2>Solutos que reagem</h2>
      <p>Se há reação, primeiro calcula-se o número de mols de cada reagente. Depois, verifica-se o limitante e calcula-se quanto de cada espécie resta ou se forma.</p>
      <p>Exemplo: misturar HCl e NaOH em quantidades diferentes deixa excesso de um deles. A concentração final dos íons depende do que sobrou após a neutralização.</p>
      <p>Quando as quantidades são exatamente equivalentes, a solução final é neutra (considerando sal de ácido e base fortes) e contém apenas os íons do sal formado.</p></section>
      <section id="aplicacao"><h2>Misturando soluções</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Misturam-se 200 mL de H₂SO₄ 0,5 mol/L e 200 mL de NaOH 0,5 mol/L. Qual a concentração final de H₂SO₄ e de Na₂SO₄?</h3><ol><li>Mols de ácido: 0,5 × 0,2 = 0,1 mol.</li><li>Mols de base: 0,5 × 0,2 = 0,1 mol.</li><li>H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O: 0,1 mol de ácido exige 0,2 mol de base.</li><li>A base é limitante; reagem 0,05 mol de ácido, sobrando 0,05 mol.</li><li>Em 400 mL: H₂SO₄ = 0,125 mol/L; Na₂SO₄ = 0,125 mol/L.</li></ol><p>A base consome apenas metade do ácido disponível, porque cada mol de H₂SO₄ exige dois de NaOH. Identificar isso evita supor neutralização completa.</p></div>
      <p>Em processos industriais, misturas controladas ajustam concentrações de banhos galvânicos, caldas de fertilizantes e formulações farmacêuticas.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Mesmo soluto: M₁V₁ + M₂V₂ = M_f·V_f. Solutos diferentes sem reação: cada um diluído em V_f. Com reação: calcule mols, ache o limitante e só então as concentrações finais.</p></section>`,
    review: `<h2>Revisão · mistura de soluções</h2><ul><li>Mesmo soluto: mols e volumes se somam.</li><li>M₁V₁ + M₂V₂ = M_f·V_f.</li><li>Solutos diferentes sem reação: diluição independente.</li><li>Com reação: estequiometria e limitante.</li><li>Volumes podem não ser exatamente aditivos.</li></ul><p><strong>Teste rápido:</strong> 100 mL 2 mol/L + 300 mL 1 mol/L = 400 mL de 1,25 mol/L.</p>`,
    questions: [
      {question:'Na mistura de duas soluções do mesmo soluto, a concentração final é dada por:',options:['média aritmética simples','média ponderada pelos volumes','soma das concentrações','produto das concentrações','diferença das concentrações'],answer:1,explanation:'Cada solução contribui proporcionalmente ao seu volume: M₁V₁ + M₂V₂ = M_f·V_f.'},
      {question:'100 mL de solução 2 mol/L misturados a 300 mL de solução 1 mol/L resultam em:',options:['0,75 mol/L','1,0 mol/L','1,25 mol/L','1,5 mol/L','3,0 mol/L'],answer:2,explanation:'(2×100 + 1×300)/400 = 500/400 = 1,25 mol/L.'},
      {question:'Ao misturar soluções de solutos diferentes que não reagem, cada soluto:',options:['soma concentrações','sofre apenas diluição','desaparece','reage formando sal','precipita'],answer:1,explanation:'Como não há reação, cada soluto apenas se dilui no volume final.'},
      {question:'Quando os solutos reagem, o primeiro passo é:',options:['somar as concentrações','calcular os mols de cada reagente','somar os títulos','medir a densidade','aquecer a mistura'],answer:1,explanation:'Com reação, é preciso saber quantos mols de cada espécie estão disponíveis.'},
      {question:'Na reação H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O, 0,1 mol de ácido exige:',options:['0,05 mol de base','0,1 mol de base','0,2 mol de base','0,4 mol de base','1 mol de base'],answer:2,explanation:'A proporção é 1 : 2, então 0,1 mol de ácido consome 0,2 mol de NaOH.'}
    ]
  }
};
