// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaColigativas = {
  'quimica::Estequiometria, Gases e Soluções::Conceito Geral': {
    intro: 'Propriedades coligativas dependem apenas do número de partículas dissolvidas, não da identidade do soluto. É o que conecta sal na estrada e anticongelante no radiador.',
    article: `
      <section id="conceito"><h2>O que são propriedades coligativas</h2>
      <p>Propriedades coligativas são alterações nas propriedades do solvente causadas pela presença de soluto não volátil, e que dependem apenas da quantidade de partículas dispersas.</p>
      <p>Quatro efeitos se destacam: tonoscopia (abaixamento da pressão de vapor), ebulioscopia (aumento do ponto de ebulição), crioscopia (abaixamento do ponto de congelamento) e osmoscopia (pressão osmótica).</p>
      <p>Como dependem do número de partículas, 1 mol de NaCl produz efeito maior que 1 mol de glicose, pois o sal se dissocia em dois íons.</p>
      <figure class="visual-block"><figcaption>Quatro efeitos</figcaption><p>Tonoscopia: ↓ pressão de vapor</p><p>Ebulioscopia: ↑ ponto de ebulição</p><p>Crioscopia: ↓ ponto de congelamento</p><p>Osmoscopia: ↑ pressão osmótica</p></figure></section>
      <section id="particulas"><h2>Número de partículas e fator de van't Hoff</h2>
      <p>O fator de van't Hoff (i) indica quantas partículas se formam por fórmula do soluto. Glicose: i = 1; NaCl: i = 2; CaCl₂: i = 3; Al₂(SO₄)₃: i = 5.</p>
      <p>Para eletrólitos fracos, o valor efetivo fica entre 1 e o máximo teórico, pois a dissociação é parcial. Usa-se o grau de dissociação para calcular i = 1 + α(n − 1).</p>
      <p>A molalidade (mol/kg de solvente) é a unidade preferida nesses cálculos, porque não varia com a temperatura, ao contrário da molaridade.</p>
      <div class="lesson-note"><strong>Soluto volátil não conta</strong><p>Se o soluto também evapora, como o álcool em água, as propriedades não seguem a lei simples. O tratamento coligativo pressupõe soluto não volátil e que não se dissocia em espécies voláteis.</p></div></section>
      <section id="aplicacoes"><h2>Onde aparecem</h2>
      <p>Sal nas estradas baixa o ponto de congelamento da água e evita gelo. Anticongelantes em radiadores fazem o mesmo, com efeito maior por partícula.</p>
      <p>Na culinária, salgar a água eleva o ponto de ebulição, mas o efeito é pequeno: cerca de 0,5 °C para 1 mol/kg. O principal efeito percebido é de sabor.</p>
      <p>Em seres vivos, a osmose mantém o equilíbrio de água nas células. Soro fisiológico e soluções intravenosas são isotônicos para evitar hemólise ou desidratação celular.</p></section>
      <section id="aplicacao"><h2>Comparando efeitos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em 1 kg de água dissolvem-se 0,1 mol de glicose ou 0,1 mol de NaCl. Qual provoca maior efeito coligativo?</h3><ol><li>Glicose: 0,1 mol de partículas (i = 1).</li><li>NaCl: 0,2 mol de partículas (i = 2).</li><li>O efeito é proporcional ao número de partículas.</li><li>O NaCl provoca efeito aproximadamente duas vezes maior.</li></ol><p>Se fosse CaCl₂, seriam 0,3 mol de partículas e efeito triplo. A regra vale para soluções diluídas e solutos que se dissociam completamente.</p></div>
      <p>Esses cálculos são usados para formular fluidos de radiadores, definir concentrações de salmoura em refrigeração e ajustar meios de cultura em laboratório.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Efeito depende do número de partículas, não da natureza do soluto. i = partículas por fórmula. Use molalidade. Quatro efeitos: tônico, ebuliométrico, crioscópico e osmótico.</p></section>`,
    review: `<h2>Revisão · conceito geral</h2><ul><li>Dependem do número de partículas.</li><li>Quatro efeitos: tono, ebuliometria, crioscopia, osmose.</li><li>i(NaCl) = 2; i(CaCl₂) = 3.</li><li>Molalidade em mol/kg de solvente.</li><li>Soluto deve ser não volátil.</li></ul><p><strong>Teste rápido:</strong> 0,1 mol de NaCl equivale a 0,2 mol de partículas.</p>`,
    questions: [
      {question:'Propriedades coligativas dependem de:',options:['massa molar do soluto','número de partículas do soluto','cor do soluto','densidade do soluto','natureza química do soluto'],answer:1,explanation:'O efeito é proporcional à quantidade de partículas dispersas, independentemente da identidade.'},
      {question:'O fator de van\'t Hoff do CaCl₂, com dissociação total, é:',options:['1','2','3','4','5'],answer:2,explanation:'CaCl₂ libera um Ca²⁺ e dois Cl⁻: três partículas por fórmula.'},
      {question:'A unidade preferida em cálculos coligativos é a:',options:['molaridade','molalidade','normalidade','porcentagem em volume','ppm'],answer:1,explanation:'A molalidade usa massa de solvente e não varia com a temperatura.'},
      {question:'Qual efeito NÃO é coligativo?',options:['abaixamento da pressão de vapor','elevação do ponto de ebulição','abaixamento do ponto de congelamento','pressão osmótica','mudança de cor do indicador'],answer:4,explanation:'Mudança de cor depende da natureza química das espécies, não do número de partículas.'},
      {question:'Comparando 1 mol de glicose com 1 mol de NaCl em mesmo solvente, o efeito maior é do:',options:['glicose','NaCl','igual para ambos','nenhum','depende da cor'],answer:1,explanation:'O NaCl gera 2 mols de partículas, dobrando o efeito coligativo.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Ebulioscopia': {
    intro: 'Adicionar soluto eleva o ponto de ebulição do solvente. Entender por que isso ocorre resolve desde questões de prova até o cozimento mais rápido de alimentos.',
    article: `
      <section id="conceito"><h2>Elevação do ponto de ebulição</h2>
      <p>Ebulioscopia é a elevação do ponto de ebulição do solvente pela presença de soluto não volátil. A água pura ferve a 100 °C ao nível do mar; com soluto, ferve acima disso.</p>
      <p>A explicação está na pressão de vapor: com menos moléculas de solvente na superfície, a pressão de vapor é menor e é preciso aquecer mais para igualá-la à pressão externa.</p>
      <p>A elevação é proporcional à molalidade: ΔTe = Ke × m × i, em que Ke é a constante ebuliométrica do solvente e i, o fator de van't Hoff.</p>
      <figure class="visual-block"><figcaption>Dados úteis</figcaption><p>Água: Ke = 0,52 °C·kg/mol</p><p>ΔTe = Ke · m · i</p><p>Ponto de ebulição normal: 100 °C</p><p>Etanol: Ke ≈ 1,22 °C·kg/mol</p></figure></section>
      <section id="calculo"><h2>Cálculos de ebulioscopia</h2>
      <p>Para 1 mol de glicose em 1 kg de água: ΔTe = 0,52 × 1 × 1 = 0,52 °C, e a solução ferve a 100,52 °C.</p>
      <p>Com NaCl na mesma molalidade: ΔTe = 0,52 × 1 × 2 = 1,04 °C, porque há duas partículas por fórmula.</p>
      <p>A fórmula também permite determinar a massa molar do soluto: medindo ΔTe e conhecendo Ke, obtém-se a molalidade e, com a massa dissolvida, o valor de M.</p>
      <div class="lesson-note"><strong>Efeito pequeno na cozinha</strong><p>Salgar a água eleva o ponto de ebulição em frações de grau nas concentrações culinárias. O cozimento mais rápido vem do sabor e da condução, não de uma grande mudança térmica.</p></div></section>
      <section id="aplicacoes"><h2>Aplicações</h2>
      <p>Em radiadores, o anticongelante eleva o ponto de ebulição e reduz o risco de fervura em dias quentes, além de baixar o ponto de congelamento no inverno.</p>
      <p>Na indústria, a ebuliometria é usada para estimar a concentração de soluções e a massa molar de solutos desconhecidos.</p>
      <p>Em panelas de pressão, o efeito é outro: o aumento da pressão interna eleva o ponto de ebulição da água, acelerando o cozimento.</p></section>
      <section id="aplicacao"><h2>Calculando ΔTe</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Dissolvem-se 18 g de glicose (180 g/mol) em 500 g de água. Qual o ponto de ebulição da solução? (Ke = 0,52)</h3><ol><li>n = 18/180 = 0,1 mol.</li><li>Molalidade: 0,1/0,5 = 0,2 mol/kg.</li><li>ΔTe = 0,52 × 0,2 × 1 = 0,104 °C.</li><li>Ponto de ebulição: 100 + 0,104 = 100,104 °C.</li></ol><p>Se o soluto fosse NaCl (i = 2), a elevação seria 0,208 °C. Note que a massa de solvente, e não a de solução, entra no cálculo da molalidade.</p></div>
      <p>Em laboratório, a medição cuidadosa de ΔTe exige agitação e aquecimento lento, para evitar superaquecimento e ebulição irregular.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Soluto não volátil eleva o ponto de ebulição. ΔTe = Ke·m·i. Água: Ke = 0,52. Use molalidade e considere o número de partículas.</p></section>`,
    review: `<h2>Revisão · ebulioscopia</h2><ul><li>Eleva o ponto de ebulição do solvente.</li><li>ΔTe = Ke · m · i.</li><li>Ke da água = 0,52 °C·kg/mol.</li><li>NaCl provoca o dobro do efeito da glicose.</li><li>Permite determinar massa molar.</li></ul><p><strong>Teste rápido:</strong> 0,2 mol/kg de glicose → ΔTe = 0,104 °C.</p>`,
    questions: [
      {question:'A ebulioscopia corresponde ao:',options:['abaixamento do ponto de congelamento','aumento do ponto de ebulição','aumento da pressão de vapor','abaixamento da pressão osmótica','aumento da densidade'],answer:1,explanation:'A presença de soluto não volátil exige temperatura maior para ferver.'},
      {question:'A fórmula da elevação ebuliométrica é:',options:['ΔTe = Ke · m · i','ΔTe = Ke + m','ΔTe = m/i','ΔTe = Ke/m','ΔTe = i/Ke'],answer:0,explanation:'A elevação é proporcional à molalidade e ao número de partículas.'},
      {question:'A constante ebuliométrica da água é:',options:['0,52','1,86','0,082','22,4','100'],answer:0,explanation:'Ke da água vale 0,52 °C·kg/mol; 1,86 é a constante crioscópica.'},
      {question:'Uma solução 1 mol/kg de NaCl (i = 2) em água ferve a aproximadamente:',options:['100,52 °C','101,04 °C','101,86 °C','102,08 °C','99,48 °C'],answer:1,explanation:'ΔTe = 0,52 × 1 × 2 = 1,04 °C, então 101,04 °C.'},
      {question:'Na panela de pressão, o cozimento é mais rápido porque:',options:['a pressão interna eleva o ponto de ebulição','o soluto aumenta a temperatura','a água ferve a 90 °C','o vapor esfria','há menos partículas'],answer:0,explanation:'Com pressão maior, a água ferve acima de 100 °C, acelerando as reações de cozimento.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Crioscopia': {
    intro: 'Solutos abaixam o ponto de congelamento do solvente. Esse efeito explica o sal nas estradas, o gelo de sorvete com sal e a proteção contra congelamento em motores.',
    article: `
      <section id="conceito"><h2>Abaixamento do ponto de congelamento</h2>
      <p>Crioscopia é a diminuição da temperatura de congelamento do solvente pela presença de soluto. A água pura congela a 0 °C; com soluto, congela abaixo disso.</p>
      <p>O soluto dificulta a organização das moléculas em rede cristalina, sendo necessário retirar mais energia para que o sólido se forme.</p>
      <p>A relação é ΔTc = Kc × m × i. Para a água, Kc = 1,86 °C·kg/mol — cerca de 3,6 vezes maior que Ke, o que torna a crioscopia mais sensível e útil na determinação de massas molares.</p>
      <figure class="visual-block"><figcaption>Fórmulas e dados</figcaption><p>ΔTc = Kc · m · i</p><p>Água: Kc = 1,86 °C·kg/mol</p><p>Temperatura de congelamento = 0 − ΔTc</p><p>Quanto maior i, maior o abaixamento</p></figure></section>
      <section id="calculo"><h2>Cálculos crioscópicos</h2>
      <p>Uma solução 1 mol/kg de glicose em água congela a −1,86 °C. Com NaCl, o abaixamento é 3,72 °C, congelando a −3,72 °C.</p>
      <p>Para determinar a massa molar, mede-se ΔTc com massa conhecida de soluto e calcula-se a molalidade; daí obtém-se M. É um dos métodos clássicos de determinação de massas molares.</p>
      <p>Em soluções muito concentradas, a proporcionalidade se perde e o cálculo exige correções; a lei vale bem para soluções diluídas.</p>
      <div class="lesson-note"><strong>Por que sal derrete gelo</strong><p>O sal forma salmoura, que congela abaixo de 0 °C. Em contato com o gelo, a mistura derrete e a água líquida com sal permanece líquida até temperaturas bem baixas.</p></div></section>
      <section id="aplicacoes"><h2>Aplicações práticas</h2>
      <p>Na produção de sorvete caseiro, sal grosso no gelo reduz a temperatura da mistura e permite congelar o creme rapidamente.</p>
      <p>Em países frios, sal é espalhado em rodovias para evitar gelo. O efeito tem limite: abaixo de cerca de −18 °C, o sal não é mais eficaz.</p>
      <p>Anticongelantes em motores baixam o ponto de congelamento do líquido de arrefecimento e protegem o bloco contra trincas em temperaturas negativas.</p></section>
      <section id="aplicacao"><h2>Calculando a temperatura</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma solução contém 34,2 g de sacarose (342 g/mol) em 1 kg de água. A que temperatura congela? (Kc = 1,86)</h3><ol><li>n = 34,2/342 = 0,1 mol.</li><li>Molalidade = 0,1 mol/kg.</li><li>ΔTc = 1,86 × 0,1 × 1 = 0,186 °C.</li><li>Congela a −0,186 °C.</li></ol><p>Com sal, o efeito seria o dobro para a mesma molalidade. A escolha do soluto em aplicações reais considera custo, corrosão e impacto ambiental.</p></div>
      <p>A crioscopia também é usada em controle de qualidade de leite e em análises forenses, detectando adulterações por comparação com valores de referência.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Soluto abaixa o ponto de congelamento. ΔTc = Kc·m·i. Água: Kc = 1,86. Efeito maior que o ebuliométrico. Permite obter massa molar.</p></section>`,
    review: `<h2>Revisão · crioscopia</h2><ul><li>Abaixa a temperatura de congelamento.</li><li>ΔTc = Kc · m · i.</li><li>Kc da água = 1,86 °C·kg/mol.</li><li>1 mol/kg de glicose → −1,86 °C.</li><li>Sal em estradas derrete gelo formando salmoura.</li></ul><p><strong>Teste rápido:</strong> 0,1 mol/kg de sacarose → congela a −0,186 °C.</p>`,
    questions: [
      {question:'A crioscopia corresponde ao:',options:['aumento do ponto de ebulição','abaixamento do ponto de congelamento','aumento da pressão de vapor','aumento da pressão osmótica','aumento da viscosidade'],answer:1,explanation:'O soluto dificulta a formação do cristal, exigindo temperatura menor.'},
      {question:'A constante crioscópica da água é:',options:['0,52','1,86','0,082','8,314','22,4'],answer:1,explanation:'Kc da água vale 1,86 °C·kg/mol.'},
      {question:'Uma solução 1 mol/kg de NaCl congela a aproximadamente:',options:['−0,93 °C','−1,86 °C','−3,72 °C','−0,52 °C','0 °C'],answer:2,explanation:'ΔTc = 1,86 × 1 × 2 = 3,72 °C, portanto −3,72 °C.'},
      {question:'Salar estradas em dias frios funciona porque:',options:['o sal aquece o gelo','a salmoura congela abaixo de 0 °C','o sal evapora a água','o sal aumenta a pressão','o sal forma gelo'],answer:1,explanation:'A mistura sal-água tem ponto de congelamento menor, mantendo a superfície líquida.'},
      {question:'Por que a crioscopia é preferida para determinar massas molares?',options:['porque o efeito é maior que o ebuliométrico','porque não depende do soluto','porque dispensa balança','porque ocorre a 100 °C','porque usa volume'],answer:0,explanation:'Kc da água é cerca de 3,6 vezes Ke, gerando variações maiores e mais fáceis de medir.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Tonoscopia': {
    intro: 'A pressão de vapor de um líquido cai quando há soluto não volátil dissolvido. É o efeito coligativo que explica os outros três.',
    article: `
      <section id="conceito"><h2>Pressão de vapor e tonoscopia</h2>
      <p>Pressão de vapor é a pressão exercida pelas moléculas que escapam da superfície de um líquido em equilíbrio com o vapor. Ela cresce com a temperatura.</p>
      <p>Tonoscopia é o abaixamento da pressão de vapor do solvente pela adição de soluto não volátil. Menos moléculas de solvente na superfície significa menos evaporação.</p>
      <p>A relação de Raoult estabelece que a pressão de vapor da solução é a do solvente puro multiplicada pela fração molar do solvente: P = P° × x_solvente.</p>
      <figure class="visual-block"><figcaption>Lei de Raoult</figcaption><p>P = P° · x_solvente</p><p>ΔP = P° · x_soluto</p><p>x_solvente + x_soluto = 1</p><p>Soluto não volátil reduz P</p></figure></section>
      <section id="calculo"><h2>Calculando o abaixamento</h2>
      <p>Em uma solução com fração molar de soluto 0,1, a pressão de vapor cai 10%: ΔP = P° × 0,1. O solvente passa a responder por 90% das moléculas.</p>
      <p>A 25 °C, a água pura tem pressão de vapor de 23,8 mmHg. Com 10% de soluto não volátil em mols, a solução terá cerca de 21,4 mmHg.</p>
      <p>Para eletrólitos, usa-se o fator de van't Hoff: o número efetivo de partículas aumenta e o abaixamento é maior.</p>
      <div class="lesson-note"><strong>A origem dos outros efeitos</strong><p>Como a pressão de vapor diminui, é preciso aquecer mais para ferver (ebulioscopia) e é preciso resfriar mais para congelar (crioscopia). A tonoscopia é a base conceitual das demais.</p></div></section>
      <section id="umidade"><h2>Umidade e secagem</h2>
      <p>Ambientes com ar úmido têm alta pressão parcial de vapor de água, o que reduz a evaporação de superfícies líquidas. Roupas secam mais devagar em dias úmidos.</p>
      <p>Quando a pressão de vapor iguala a pressão parcial do vapor no ar, o equilíbrio é atingido e não há evaporação líquida — a roupa não seca mais.</p>
      <p>Em alimentos, a adição de açúcar ou sal reduz a disponibilidade de água e dificulta o crescimento de microrganismos, prolongando a conservação.</p></section>
      <section id="aplicacao"><h2>Aplicando Raoult</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>A 25 °C, a pressão de vapor da água pura é 23,8 mmHg. Em uma solução, a fração molar da água é 0,95. Qual a pressão de vapor da solução?</h3><ol><li>P = P° × x_solvente.</li><li>P = 23,8 × 0,95.</li><li>P = 22,61 mmHg.</li><li>O abaixamento foi de 1,19 mmHg.</li></ol><p>Como o soluto é não volátil, ele não contribui para a pressão de vapor. A queda percentual (5%) é igual à fração molar do soluto.</p></div>
      <p>Essa relação é aplicada em destilação fracionada, no projeto de secadores industriais e no controle de umidade em ambientes climatizados.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Tonoscopia: queda da pressão de vapor com soluto não volátil. P = P°·x_solvente. ΔP = P°·x_soluto. É a origem dos efeitos ebuliométrico e crioscópico.</p></section>`,
    review: `<h2>Revisão · tonoscopia</h2><ul><li>Soluto não volátil reduz a pressão de vapor.</li><li>P = P° × x_solvente.</li><li>ΔP = P° × x_soluto.</li><li>Base dos efeitos de ebulição e congelamento.</li><li>Açúcar e sal conservam alimentos reduzindo água disponível.</li></ul><p><strong>Teste rápido:</strong> x_água = 0,95 e P° = 23,8 → P = 22,61 mmHg.</p>`,
    questions: [
      {question:'Tonoscopia é o:',options:['aumento da pressão de vapor','abaixamento da pressão de vapor','aumento da temperatura de ebulição','abaixamento da temperatura de congelamento','aumento da pressão osmótica'],answer:1,explanation:'A presença de soluto não volátil reduz a pressão de vapor do solvente.'},
      {question:'A lei de Raoult para a pressão de vapor da solução é:',options:['P = P° · x_solvente','P = P° + x','P = P°/x_soluto','P = x_soluto','P = P° · x_soluto'],answer:0,explanation:'A pressão é proporcional à fração molar do solvente.'},
      {question:'Se a fração molar do solvente é 0,8 e P° = 100 mmHg, a pressão de vapor da solução é:',options:['20 mmHg','80 mmHg','100 mmHg','120 mmHg','125 mmHg'],answer:1,explanation:'P = 100 × 0,8 = 80 mmHg.'},
      {question:'O abaixamento da pressão de vapor explica:',options:['apenas a ebulioscopia','apenas a crioscopia','a ebulioscopia e a crioscopia','apenas a densidade','a radioatividade'],answer:2,explanation:'Como a pressão de vapor cai, é preciso mais calor para ferver e menos para congelar.'},
      {question:'Conservar alimentos com açúcar funciona porque:',options:['o açúcar mata bactérias por calor','a água disponível diminui, dificultando microrganismos','o açúcar aumenta a pressão de vapor','o pH sobe','o alimento congela'],answer:1,explanation:'A redução da atividade de água cria ambiente desfavorável ao crescimento microbiano.'}
    ]
  },
  'quimica::Estequiometria, Gases e Soluções::Osmose e Pressão Osmótica': {
    intro: 'Osmose é a passagem de solvente por uma membrana semipermeável. A pressão osmótica resultante é decisiva em células vivas, soro e conservação de alimentos.',
    article: `
      <section id="osmose"><h2>O que é osmose</h2>
      <p>Osmose é a passagem espontânea de solvente através de uma membrana semipermeável, do meio mais diluído para o mais concentrado. A membrana deixa passar o solvente, mas bloqueia o soluto.</p>
      <p>A diferença de concentração gera fluxo até que o equilíbrio seja atingido ou até que uma pressão contrária impeça a passagem. Essa pressão é a <strong>pressão osmótica</strong> (π).</p>
      <p>Quanto maior a concentração de partículas, maior a pressão osmótica. Por isso a unidade é a molaridade, e não a molalidade.</p>
      <figure class="visual-block"><figcaption>Equação de van't Hoff</figcaption><p>π = M · R · T · i</p><p>M em mol/L; T em K</p><p>R = 0,082 atm·L/(mol·K)</p><p>π em atm</p></figure></section>
      <section id="calculo"><h2>Calculando a pressão osmótica</h2>
      <p>Uma solução 0,1 mol/L de glicose a 300 K tem π = 0,1 × 0,082 × 300 × 1 = 2,46 atm.</p>
      <p>Com NaCl 0,1 mol/L, i = 2, então π ≈ 4,92 atm. O sal exerce pressão osmótica aproximadamente o dobro da glicose na mesma concentração.</p>
      <p>A equação é análoga a PV = nRT, com π no lugar de P, o que revela a relação entre propriedades coligativas e o comportamento dos gases.</p>
      <div class="lesson-note"><strong>Osmose reversa</strong><p>Aplicando pressão maior que a osmótica, o solvente é forçado a passar no sentido contrário, separando água de solutos. É a base da dessalinização da água do mar.</p></div></section>
      <section id="celulas"><h2>Osmose nas células</h2>
      <p>Em meio hipotônico (menos concentrado que o interior celular), a água entra na célula e ela pode romper. Em meio hipertônico, a água sai e a célula murcha.</p>
      <p>Em meio isotônico, não há fluxo líquido e a célula mantém o volume. O soro fisiológico a 0,9% é isotônico em relação ao plasma.</p>
      <p>Plantas dependem da pressão de turgor para se manter eretas. A perda de água por osmose explica a murcha de folhas em solo seco ou com excesso de sal.</p></section>
      <section id="aplicacao"><h2>Aplicando em soluções</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual a pressão osmótica de uma solução 0,15 mol/L de NaCl a 310 K, admitindo dissociação total?</h3><ol><li>i = 2 para NaCl.</li><li>π = M·R·T·i = 0,15 × 0,082 × 310 × 2.</li><li>π = 0,15 × 0,082 × 310 = 3,813.</li><li>π ≈ 7,63 atm.</li></ol><p>Essa pressão é próxima da do plasma sanguíneo, o que explica a necessidade de soro isotônico em tratamentos intravenosos.</p></div>
      <p>Na indústria alimentícia, a osmose é usada na desidratação de frutas por imersão em soluções concentradas de açúcar, preservando textura e sabor.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Osmose: solvente passa para o meio mais concentrado. π = M·R·T·i. Meio isotônico não altera a célula; hipotônico incha; hipertônico murcha. Osmose reversa dessaliniza água.</p></section>`,
    review: `<h2>Revisão · osmose</h2><ul><li>Solvente atravessa membrana semipermeável.</li><li>π = M·R·T·i.</li><li>0,1 mol/L de glicose a 300 K: 2,46 atm.</li><li>Soro 0,9% é isotônico.</li><li>Osmose reversa dessaliniza água.</li></ul><p><strong>Teste rápido:</strong> 0,15 mol/L NaCl a 310 K → π ≈ 7,63 atm.</p>`,
    questions: [
      {question:'Osmose é a passagem de:',options:['soluto pela membrana','solvente pela membrana semipermeável','ambos os componentes','gás pela membrana','elétrons'],answer:1,explanation:'A membrana semipermeável permite a passagem do solvente, mas não do soluto.'},
      {question:'A pressão osmótica é calculada por:',options:['π = MRTi','π = m/V','π = Ke·m','π = Kc·m','π = PV/nT'],answer:0,explanation:'É a equação de van\'t Hoff, análoga à dos gases ideais.'},
      {question:'Uma solução 0,1 mol/L de glicose a 300 K tem pressão osmótica de aproximadamente:',options:['0,25 atm','2,46 atm','4,92 atm','24,6 atm','0,82 atm'],answer:1,explanation:'π = 0,1 × 0,082 × 300 = 2,46 atm.'},
      {question:'Uma célula em meio hipertônico:',options:['ganha água e incha','perde água e murcha','permanece igual','rompe imediatamente','aumenta de tamanho'],answer:1,explanation:'O meio mais concentrado atrai solvente de dentro da célula, causando perda de água.'},
      {question:'A dessalinização por osmose reversa exige:',options:['pressão maior que a osmótica','temperatura de 0 °C','ausência de membrana','soluto volátil','catalisador'],answer:0,explanation:'É preciso vencer a pressão osmótica para forçar o solvente no sentido inverso.'}
    ]
  }
};
