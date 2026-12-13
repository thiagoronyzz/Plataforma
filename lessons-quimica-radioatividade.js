// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaRadioatividade = {
  'quimica::Eletroquímica e Radioatividade::Conceitos Fundamentais': {
    intro: 'Radioatividade é a emissão espontânea de partículas e energia por núcleos instáveis. Entenda a origem do fenômeno e o que distingue radiação de contaminação.',
    article: `
      <section id="origem"><h2>Instabilidade nuclear</h2>
      <p>O núcleo atômico é formado por prótons e nêutrons, mantidos coesos pela força nuclear forte. Em núcleos com excesso de prótons ou de nêutrons, essa força não basta e o núcleo se torna instável.</p>
      <p>Radioatividade é a emissão espontânea de partículas e ondas eletromagnéticas por esses núcleos, buscando uma configuração mais estável. É um fenômeno nuclear, não químico: não depende de temperatura, pressão ou estado de agregação.</p>
      <p>A descoberta é atribuída a Henri Becquerel, em 1896, com sais de urânio; Marie e Pierre Curie isolaram o polônio e o rádio e mostraram que a emissão vinha do átomo.</p>
      <figure class="visual-block"><figcaption>Termos essenciais</figcaption><p>Nuclídeo: espécie definida por Z e A</p><p>Radionuclídeo: núcleo instável</p><p>Decaimento: emissão espontânea</p><p>Meia-vida: tempo para metade decair</p></figure></section>
      <section id="estabilidade"><h2>Estabilidade nuclear</h2>
      <p>A faixa de estabilidade reúne núcleos com relação nêutrons/prótons adequada. Para elementos leves, a razão próxima de 1 é estável; para elementos pesados, valores em torno de 1,5.</p>
      <p>Núcleos com muitos prótons (Z acima de 83, como urânio e rádio) são radioativos. Isótopos com excesso de nêutrons tendem a decair emitindo partícula beta; com excesso de prótons, também beta ou pósitron.</p>
      <p>Isótopos são átomos do mesmo elemento com número de nêutrons diferente. O carbono-12 é estável; o carbono-14 é radioativo e usado em datação.</p>
      <div class="lesson-note"><strong>Radiação não é contaminação</strong><p>Radiação é energia em trânsito; contaminação é material radioativo depositado em superfícies ou no corpo. Um exame de raios X expõe à radiação, mas não contamina.</p></div></section>
      <section id="radiacao"><h2>Radiação ionizante e não ionizante</h2>
      <p>Radiações ionizantes têm energia suficiente para arrancar elétrons de átomos, como alfa, beta, gama e raios X. Podem danificar moléculas biológicas, incluindo o DNA.</p>
      <p>Radiações não ionizantes, como ondas de rádio, micro-ondas e luz visível, não têm energia para ionizar átomos nas condições usuais.</p>
      <p>A unidade de atividade é o becquerel (Bq), que equivale a um decaimento por segundo. A dose absorvida é medida em gray (Gy) e a dose efetiva em sievert (Sv).</p></section>
      <section id="aplicacao"><h2>Lendo um nuclídeo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>O urânio-238 tem Z = 92. Determine prótons, nêutrons e elétrons no átomo neutro e identifique seu isótopo mais conhecido.</h3><ol><li>Z = 92 indica 92 prótons.</li><li>A = 238, então nêutrons = 238 − 92 = 146.</li><li>Átomo neutro tem 92 elétrons.</li><li>O outro isótopo natural importante é o U-235, com 143 nêutrons.</li></ol><p>Isótopos diferem apenas no número de nêutrons; propriedades químicas são praticamente idênticas, mas o comportamento nuclear é bem distinto — base da separação para uso em reatores.</p></div>
      <p>Na natureza, o urânio ocorre como mistura de isótopos, com predomínio do U-238 (cerca de 99,3%) e apenas 0,7% de U-235, o que explica a complexidade do enriquecimento.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Radioatividade é emissão nuclear espontânea de núcleos instáveis. Depende da razão nêutrons/prótons e do tamanho do núcleo. Radiação ionizante altera átomos; contaminação é material depositado.</p></section>`,
    review: `<h2>Revisão · conceitos fundamentais</h2><ul><li>Fenômeno nuclear, espontâneo e independente de condições externas.</li><li>Núcleos com Z > 83 são radioativos.</li><li>Isótopos diferem no número de nêutrons.</li><li>Atividade em becquerel; dose em sievert.</li><li>Radiação não é o mesmo que contaminação.</li></ul><p><strong>Teste rápido:</strong> U-238 tem 92 prótons, 146 nêutrons e 92 elétrons.</p>`,
    questions: [
      {question:'A radioatividade é um fenômeno:',options:['químico, dependente da temperatura','nuclear e espontâneo','apenas artificial','de superfície','ligado à eletrosfera'],answer:1,explanation:'Ocorre no núcleo instável e não depende de condições externas como temperatura ou pressão.'},
      {question:'O número de nêutrons de um nuclídeo é dado por:',options:['Z','A','A − Z','Z − A','A + Z'],answer:2,explanation:'Nêutrons = número de massa (A) menos número atômico (Z).'},
      {question:'Isótopos de um mesmo elemento diferem em:',options:['número de prótons','número de elétrons','número de nêutrons','carga nuclear','número atômico'],answer:2,explanation:'Mesmo Z e diferentes números de nêutrons caracterizam os isótopos.'},
      {question:'A unidade de atividade de uma fonte radioativa é o:',options:['sievert','gray','becquerel','newton','coulomb'],answer:2,explanation:'Um becquerel corresponde a um decaimento por segundo.'},
      {question:'O urânio-238 (Z = 92) possui quantos nêutrons?',options:['92','146','238','330','46'],answer:1,explanation:'238 − 92 = 146 nêutrons.'}
    ]
  },
  'quimica::Eletroquímica e Radioatividade::Emissões Radioativas': {
    intro: 'Partículas alfa, beta e radiação gama têm naturezas, cargas e poderes de penetração distintos. Reconhecê-las é essencial para interpretar decaimentos.',
    article: `
      <section id="alfa"><h2>Partícula alfa (α)</h2>
      <p>A partícula alfa é um núcleo de hélio-4: 2 prótons e 2 nêutrons, carga +2 e massa 4. É emitida por núcleos pesados, que perdem 4 unidades de massa e 2 de número atômico.</p>
      <p>Exemplo: ²³⁸U₉₂ → ²³⁴Th₉₀ + ⁴α₂. O urânio se transforma em tório, elemento diferente — a transmutação natural.</p>
      <p>Tem baixo poder de penetração: é detida por uma folha de papel ou pela pele. Por outro lado, é muito ionizante quando inalada ou ingerida, o que a torna perigosa internamente.</p>
      <figure class="visual-block"><figcaption>Poder de penetração</figcaption><p>Alfa: papel ou pele</p><p>Beta: alguns milímetros de alumínio</p><p>Gama: concreto ou chumbo</p><p>Nêutrons: água e parafina</p></figure></section>
      <section id="beta"><h2>Partícula beta (β)</h2>
      <p>A partícula beta negativa é um elétron emitido pelo núcleo quando um nêutron se converte em próton: carga −1, massa desprezível. O número atômico aumenta 1 e a massa não muda.</p>
      <p>Exemplo: ¹⁴C₆ → ¹⁴N₇ + β⁻. O carbono-14 se transforma em nitrogênio-14, base da datação por carbono.</p>
      <p>A penetração é maior que a da alfa, atingindo alguns milímetros de alumínio ou alguns metros de ar. Também existe a beta positiva (pósitron), emitida quando um próton se converte em nêutron.</p>
      <div class="lesson-note"><strong>Por que o número atômico muda</strong><p>O decaimento beta altera a identidade do elemento porque o número de prótons varia. Já a emissão gama não muda Z nem A: é apenas liberação de energia de um núcleo excitado.</p></div></section>
      <section id="gama"><h2>Radiação gama (γ)</h2>
      <p>A radiação gama é eletromagnética, de altíssima frequência e sem massa ou carga. Acompanha quase sempre as emissões alfa e beta, liberando o excesso de energia do núcleo.</p>
      <p>Como não tem carga, penetra muito: são necessários blocos de concreto, chumbo ou aço para atenuá-la. É a radiação mais difícil de blindar.</p>
      <p>Raios X e gama têm a mesma natureza, mas origens diferentes: os X vêm da eletrosfera, os gama, do núcleo. Ambos são ionizantes.</p></section>
      <section id="aplicacao"><h2>Escrevendo decaimentos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>O polônio-210 emite uma partícula alfa. Qual é o nuclídeo resultante?</h3><ol><li>²¹⁰Po₈₄ → X + ⁴α₂.</li><li>Número atômico: 84 − 2 = 82 (chumbo).</li><li>Número de massa: 210 − 4 = 206.</li><li>Resultado: ²⁰⁶Pb₈₂.</li></ol><p>Na conservação de massa e carga, a soma de A e de Z dos produtos iguala a do reagente. Esse é o único critério necessário para completar equações nucleares.</p></div>
      <p>O polônio-210 ficou conhecido por seu uso em fontes térmicas de sondas espaciais e por casos de envenenamento, dada sua alta radioatividade alfa.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Alfa: núcleo de He, Z−2 e A−4, pouco penetrante. Beta: elétron nuclear, Z+1 e A igual, penetração média. Gama: onda eletromagnética, sem alterar Z ou A, muito penetrante.</p></section>`,
    review: `<h2>Revisão · emissões</h2><ul><li>Alfa: carga +2, massa 4, Z−2 e A−4.</li><li>Beta: carga −1, Z+1 e mesma massa.</li><li>Gama: sem carga, sem massa, não altera Z nem A.</li><li>Penetração: gama > beta > alfa.</li><li>Poder ionizante: alfa > beta > gama.</li></ul><p><strong>Teste rápido:</strong> ²¹⁰Po₈₄ emitindo alfa gera ²⁰⁶Pb₈₂.</p>`,
    questions: [
      {question:'A partícula alfa corresponde a um núcleo de:',options:['hidrogênio','hélio-4','elétron','nêutron','deutério'],answer:1,explanation:'A alfa é formada por 2 prótons e 2 nêutrons, igual ao núcleo de hélio-4.'},
      {question:'Na emissão de uma partícula beta negativa, o número atômico:',options:['diminui 1','aumenta 1','não muda','diminui 2','aumenta 2'],answer:1,explanation:'Um nêutron se converte em próton, aumentando Z em uma unidade.'},
      {question:'A radiação gama se caracteriza por:',options:['ter carga +2','ser um elétron','ser eletromagnética e sem carga','ter massa 4','ser um nêutron'],answer:2,explanation:'Gama é radiação eletromagnética de alta energia, sem massa e sem carga.'},
      {question:'Das emissões radioativas, a mais penetrante é:',options:['alfa','beta','gama','nêutron térmico','próton'],answer:2,explanation:'Por não ter carga, a radiação gama exige blindagens espessas de concreto ou chumbo.'},
      {question:'Após emitir uma partícula alfa, o número de massa do núcleo:',options:['aumenta 4','aumenta 2','não muda','diminui 4','diminui 2'],answer:3,explanation:'A alfa leva 4 unidades de massa, então A diminui em 4.'}
    ]
  },
  'quimica::Eletroquímica e Radioatividade::Leis da Radioatividade': {
    intro: 'As leis de Soddy e Fajans permitem prever o nuclídeo formado em cada decaimento, usando apenas a conservação de massa e de carga.',
    article: `
      <section id="conservacao"><h2>Conservação nas transmutações</h2>
      <p>Em qualquer transformação nuclear, a soma dos números de massa (A) e a soma dos números atômicos (Z) se conservam. É o princípio que sustenta as leis da radioatividade.</p>
      <p>Diferente das reações químicas, a transmutação altera o elemento: o núcleo perde ou ganha prótons e passa a ser outro elemento químico.</p>
      <p>As leis de Soddy e Fajans, formuladas em 1913, descrevem exatamente esse deslocamento na tabela periódica para emissões alfa e beta.</p>
      <figure class="visual-block"><figcaption>Leis de Soddy e Fajans</figcaption><p>Alfa: Z − 2 e A − 4</p><p>Beta negativa: Z + 1 e A igual</p><p>Beta positiva: Z − 1 e A igual</p><p>Gama: sem alteração de Z ou A</p></figure></section>
      <section id="soddy"><h2>Primeira lei: emissão alfa</h2>
      <p>Quando um núcleo emite uma partícula alfa, o número atômico diminui 2 unidades e o número de massa diminui 4. O elemento se desloca duas casas para a esquerda na tabela periódica.</p>
      <p>Exemplo: ²²⁶Ra₈₈ → ²²²Rn₈₆ + ⁴α₂. O rádio se transforma em radônio, gás nobre radioativo que se acumula em porões e minas.</p>
      <p>A série do urânio segue essa cadeia: ²³⁸U → ²³⁴Th → ²³⁴Pa → ²³⁴U → … até o chumbo-206 estável, passando por rádio e radônio.</p>
      <div class="lesson-note"><strong>Contagem em cadeia</strong><p>Para saber quantas emissões alfa e beta ocorrem em uma série, monte um sistema: a variação de A indica o número de alfas (cada uma retira 4) e a de Z, combinada com as alfas, indica as betas.</p></div></section>
      <section id="fajans"><h2>Segunda lei: emissão beta</h2>
      <p>Na emissão beta negativa, o número atômico aumenta 1 e o número de massa permanece igual. O elemento se desloca uma casa para a direita.</p>
      <p>Exemplo: ²³⁴Th₉₀ → ²³⁴Pa₉₁ + β⁻. O tório vira protactínio, mantendo A = 234.</p>
      <p>Na emissão de pósitron (beta positiva), o número atômico diminui 1 e A se mantém. Já a captura eletrônica produz o mesmo efeito do pósitron.</p></section>
      <section id="aplicacao"><h2>Aplicando as leis</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>O ²³⁵U₉₂ sofre uma emissão alfa seguida de duas emissões beta. Qual o nuclídeo final?</h3><ol><li>Alfa: A = 235 − 4 = 231; Z = 92 − 2 = 90.</li><li>Primeira beta: Z = 91, A = 231.</li><li>Segunda beta: Z = 92, A = 231.</li><li>Resultado: ²³¹U₉₂.</li></ol><p>O elemento final é novamente urânio, mas com massa menor. Note que o número atômico voltou ao original enquanto A permaneceu reduzido — padrão comum nas séries radioativas.</p></div>
      <p>Essas leis também são usadas para identificar radionuclídeos desconhecidos a partir de seus produtos de decaimento, técnica comum em física nuclear e em análises ambientais.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>A e Z se conservam sempre. Alfa: A−4, Z−2. Beta negativa: A igual, Z+1. Pósitron e captura: A igual, Z−1. Gama não altera nenhum dos dois.</p></section>`,
    review: `<h2>Revisão · leis da radioatividade</h2><ul><li>Conservação de A e Z em toda transmutação.</li><li>Alfa: desloca 2 casas à esquerda.</li><li>Beta negativa: 1 casa à direita.</li><li>Gama não altera A nem Z.</li><li>Séries radioativas terminam em isótopos estáveis.</li></ul><p><strong>Teste rápido:</strong> ²³⁵U com alfa e duas betas → ²³¹U.</p>`,
    questions: [
      {question:'Na emissão de uma partícula alfa, o número atômico varia em:',options:['+2','+1','0','−1','−2'],answer:4,explanation:'A alfa retira 2 prótons, então Z diminui 2.'},
      {question:'A emissão beta negativa provoca deslocamento de:',options:['duas casas à esquerda','uma casa à esquerda','nenhum deslocamento','uma casa à direita','duas casas à direita'],answer:3,explanation:'Z aumenta 1, deslocando o elemento uma posição para a direita na tabela.'},
      {question:'O ²²⁶Ra₈₈, ao emitir uma alfa, transforma-se em:',options:['²²²Rn₈₆','²²⁶Rn₈₆','²²²Ra₈₈','²²⁴Rn₈₈','²²⁶Th₈₆'],answer:0,explanation:'A − 4 = 222 e Z − 2 = 86, resultando em ²²²Rn₈₆.'},
      {question:'Em uma transmutação nuclear, são sempre conservados:',options:['número de prótons apenas','número de nêutrons apenas','A e Z totais','a massa em gramas apenas','o volume'],answer:2,explanation:'A soma dos números de massa e a soma dos números atômicos se conservam.'},
      {question:'A emissão de pósitron altera o número atômico em:',options:['+1','−1','−2','+2','0'],answer:1,explanation:'Um próton se converte em nêutron, reduzindo Z em uma unidade.'}
    ]
  },
  'quimica::Eletroquímica e Radioatividade::Meia-vida e Decaimento': {
    intro: 'A meia-vida mede o ritmo do decaimento radioativo e permite calcular idades e atividades. É o conceito mais cobrado em exercícios de radioatividade.',
    article: `
      <section id="definicao"><h2>O que é meia-vida</h2>
      <p>Meia-vida (t₁/₂) é o tempo necessário para que metade dos núcleos radioativos de uma amostra decaia. É uma característica de cada radionuclídeo e não depende da massa inicial.</p>
      <p>Depois de uma meia-vida, resta 50% da amostra; após duas, 25%; após três, 12,5%. O decaimento é exponencial e nunca chega a zero absoluto.</p>
      <p>Valores variam enormemente: o carbono-14 tem 5 730 anos; o iodo-131, 8 dias; o tecnécio-99m, 6 horas; o urânio-238, 4,5 bilhões de anos.</p>
      <figure class="visual-block"><figcaption>Fórmulas do decaimento</figcaption><p>m = m₀ · (1/2)^(t/t₁/₂)</p><p>t = t₁/₂ · log₂(m₀/m)</p><p>Após n meias-vidas: fração = 1/2ⁿ</p><p>1 meia-vida: 50%; 2: 25%; 3: 12,5%</p></figure></section>
      <section id="calculo"><h2>Cálculos de meia-vida</h2>
      <p>O método prático é contar quantas meias-vidas cabem no tempo dado. Se a meia-vida é 8 dias e passaram 24 dias, ocorreram 3 meias-vidas, restando 1/8 da amostra.</p>
      <p>Com 80 g iniciais, restariam 10 g. Se a pergunta é quanto decaiu, basta subtrair: 70 g se transformaram em outros nuclídeos.</p>
      <p>Em questões com tempos fracionários, usa-se a fórmula exponencial ou logaritmos. Meia meia-vida deixa 1/√2, aproximadamente 70,7% da amostra.</p>
      <div class="lesson-note"><strong>Decaimento não é linear</strong><p>Não se pode dividir a massa pelo tempo. A redução é sempre proporcional ao que resta, o que gera a curva exponencial característica.</p></div></section>
      <section id="datacao"><h2>Datação e aplicações</h2>
      <p>A datação por carbono-14 funciona porque os seres vivos trocam carbono com o ambiente. Quando morrem, o C-14 começa a decair sem reposição, e a quantidade restante indica o tempo transcorrido.</p>
      <p>O método é confiável até cerca de 50 mil anos, isto é, aproximadamente 9 meias-vidas. Para rochas e fósseis mais antigos, usam-se urânio-chumbo ou potássio-argônio.</p>
      <p>Na medicina nuclear, meias-vidas curtas são desejáveis: o tecnécio-99m decai em horas, reduzindo a dose acumulada no paciente durante exames de imagem.</p></section>
      <section id="aplicacao"><h2>Meia-vida na prática</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma amostra de iodo-131 (t₁/₂ = 8 dias) tem atividade inicial de 640 MBq. Qual a atividade após 32 dias?</h3><ol><li>Número de meias-vidas: 32/8 = 4.</li><li>Fração restante: 1/2⁴ = 1/16.</li><li>Atividade: 640/16 = 40 MBq.</li><li>A massa também cai para 1/16 do valor inicial.</li></ol><p>Quatro meias-vidas são suficientes para reduzir a atividade em 93,75%. Esse é o motivo de se aguardar cerca de 10 meias-vidas para considerar um material praticamente inativo.</p></div>
      <p>Em radioterapia, a escolha do radioisótopo considera a meia-vida e o tipo de emissão, para atingir o tumor com dose adequada e minimizar o impacto em tecidos sadios.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>t₁/₂ é o tempo para metade decair. Após n meias-vidas, resta 1/2ⁿ. Use m = m₀·(1/2)^n. Meia-vida curta indica decaimento rápido e maior atividade por massa.</p></section>`,
    review: `<h2>Revisão · meia-vida</h2><ul><li>Tempo para metade dos núcleos decair.</li><li>Após 2 meias-vidas, resta 25%.</li><li>Fórmula: m = m₀·(1/2)^(t/t₁/₂).</li><li>C-14: 5 730 anos; I-131: 8 dias.</li><li>Decaimento é exponencial, nunca linear.</li></ul><p><strong>Teste rápido:</strong> 640 MBq de I-131 após 32 dias (4 meias-vidas) = 40 MBq.</p>`,
    questions: [
      {question:'Meia-vida é o tempo necessário para que:',options:['toda a amostra decaia','metade dos núcleos decaia','a massa dobre','a atividade dobre','o elemento mude de estado'],answer:1,explanation:'Por definição, é o tempo para que 50% dos núcleos radioativos decaiam.'},
      {question:'Após 3 meias-vidas, a fração restante da amostra é:',options:['1/2','1/3','1/4','1/8','1/16'],answer:3,explanation:'(1/2)³ = 1/8 da quantidade inicial.'},
      {question:'Uma amostra de 80 g de um radionuclídeo com t₁/₂ de 5 anos terá, após 15 anos:',options:['40 g','27 g','20 g','10 g','5 g'],answer:3,explanation:'15/5 = 3 meias-vidas; 80 × 1/8 = 10 g.'},
      {question:'A datação por carbono-14 é possível porque:',options:['o C-14 é estável','seres vivos repõem C-14 e, após a morte, ele decai','o carbono não decai','o C-14 é abundante','a meia-vida é curta'],answer:1,explanation:'A troca com o ambiente cessa na morte, e a quantidade restante indica o tempo transcorrido.'},
      {question:'Um radioisótopo com meia-vida de 6 horas é útil em diagnóstico porque:',options:['permanece muito tempo no corpo','reduz a dose acumulada rapidamente','emite apenas alfa','não é radioativo','tem massa alta'],answer:1,explanation:'Meia-vida curta faz a atividade cair rápido, diminuindo a exposição do paciente.'}
    ]
  },
  'quimica::Eletroquímica e Radioatividade::Fissão e Fusão Nuclear': {
    intro: 'Fissão divide núcleos pesados; fusão une núcleos leves. Ambas liberam energia, mas por caminhos opostos e com desafios tecnológicos distintos.',
    article: `
      <section id="fissao"><h2>Fissão nuclear</h2>
      <p>Fissão é a divisão de um núcleo pesado em dois núcleos menores, com liberação de energia e de nêutrons. Ocorre com o urânio-235 ao absorver um nêutron lento.</p>
      <p>Equação típica: ²³⁵U₉₂ + ¹n₀ → ¹⁴¹Ba₅₆ + ⁹²Kr₃₆ + 3¹n₀ + energia. Os nêutrons liberados podem provocar novas fissões, gerando a reação em cadeia.</p>
      <p>No reator, moderadores (água ou grafita) freiam os nêutrons e barras de controle (cádmio ou boro) absorvem o excesso, mantendo a reação crítica e controlada.</p>
      <figure class="visual-block"><figcaption>Dois caminhos</figcaption><p>Fissão: núcleo pesado se divide</p><p>Fusão: núcleos leves se unem</p><p>Ambas liberam energia (defeito de massa)</p><p>E = mc² relaciona massa e energia</p></figure></section>
      <section id="cadeia"><h2>Reação em cadeia e massa crítica</h2>
      <p>Se mais de um nêutron de cada fissão provocar nova fissão, o número de eventos cresce exponencialmente. É a reação em cadeia descontrolada, base das armas nucleares.</p>
      <p>A massa crítica é a quantidade mínima de material físsil capaz de sustentar a cadeia. Abaixo dela, muitos nêutrons escapam pela superfície e a reação se extingue.</p>
      <p>Nos reatores, o fator de multiplicação é mantido em 1: cada fissão gera exatamente um nêutron que causa outra fissão. Assim, a potência permanece estável.</p>
      <div class="lesson-note"><strong>Não é combustão</strong><p>Usinas nucleares não queimam combustível. A energia vem da conversão de massa em energia, conforme E = mc²: a massa dos produtos é ligeiramente menor que a dos reagentes.</p></div></section>
      <section id="fusao"><h2>Fusão nuclear</h2>
      <p>Fusão é a união de núcleos leves formando um núcleo mais pesado. No Sol, prótons se fundem em hélio na sequência próton-próton, liberando enormes quantidades de energia.</p>
      <p>Reação de interesse tecnológico: ²H₁ + ³H₁ → ⁴He₂ + ¹n₀ + 17,6 MeV. É a reação DT, com maior seção de choque entre as opções práticas.</p>
      <p>O desafio é confinar plasma a milhões de graus sem contato com paredes. Tokamaks e lasers de alta potência buscam a ignição; o ITER é o maior experimento do tipo.</p></section>
      <section id="aplicacao"><h2>Energia e aplicações</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que a fusão libera mais energia por grama que a fissão?</h3><ol><li>Na fissão do U-235, cerca de 200 MeV por núcleo.</li><li>Na fusão DT, 17,6 MeV por reação, com massas muito menores.</li><li>Por grama, a fusão rende várias vezes mais energia.</li><li>Além disso, o combustível (deutério) é abundante na água do mar.</li></ol><p>A comparação deve ser feita por unidade de massa, não por evento. Um núcleo de urânio é cerca de 235 vezes mais pesado que a soma dos núcleos de hidrogênio usados na fusão.</p></div>
      <p>As usinas de fissão fornecem cerca de 10% da eletricidade mundial, com baixa emissão de CO₂, mas geram rejeitos de longa vida. A fusão promete resíduos menores, porém ainda não é comercial.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Fissão: núcleo pesado se divide, gera nêutrons, depende de massa crítica e do controle da cadeia. Fusão: núcleos leves se unem, exige temperaturas extremas, é a fonte de energia das estrelas.</p></section>`,
    review: `<h2>Revisão · fissão e fusão</h2><ul><li>Fissão: U-235 + nêutron → fragmentos + nêutrons.</li><li>Massa crítica sustenta a reação em cadeia.</li><li>Barras de controle absorvem nêutrons.</li><li>Fusão: deutério + trítio → hélio + nêutron.</li><li>Ambas convertem massa em energia (E = mc²).</li></ul><p><strong>Teste rápido:</strong> ²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n + energia.</p>`,
    questions: [
      {question:'A fissão nuclear consiste em:',options:['unir núcleos leves','dividir um núcleo pesado','emitir elétrons','formar ligações','ionizar átomos'],answer:1,explanation:'Na fissão, um núcleo pesado se divide em fragmentos menores, liberando energia e nêutrons.'},
      {question:'A massa crítica é:',options:['a massa de urânio natural','a quantidade mínima para sustentar a reação em cadeia','a massa dos produtos','a massa do moderador','a massa das barras de controle'],answer:1,explanation:'Abaixo da massa crítica, os nêutrons escapam e a cadeia não se sustenta.'},
      {question:'A função das barras de controle em um reator é:',options:['aumentar a temperatura','absorver nêutrons','produzir vapor','resfriar o núcleo','gerar eletricidade'],answer:1,explanation:'Materiais como cádmio e boro absorvem nêutrons, regulando a taxa de fissão.'},
      {question:'A fusão nuclear ocorre naturalmente:',options:['nas pilhas','no Sol e nas estrelas','nos reatores de fissão','nos aceleradores apenas','na eletrólise'],answer:1,explanation:'No interior das estrelas, núcleos leves se fundem liberando grandes quantidades de energia.'},
      {question:'A energia liberada em processos nucleares vem da:',options:['combustão do material','conversão de massa em energia','ionização de átomos','quebra de ligações químicas','fricção'],answer:1,explanation:'O defeito de massa é convertido em energia, conforme E = mc².'}
    ]
  },
  'quimica::Eletroquímica e Radioatividade::Aplicações (radioatividade)': {
    intro: 'Da medicina ao combate a pragas, a radioatividade tem usos controlados e benefícios mensuráveis. Conheça aplicações e os cuidados de radioproteção.',
    article: `
      <section id="medicina"><h2>Medicina nuclear</h2>
      <p>Radiofármacos emitem radiação detectável e permitem imagear órgãos. O tecnécio-99m é usado em cintilografias; o iodo-131, no diagnóstico e tratamento da tireoide.</p>
      <p>Na radioterapia, feixes de radiação destroem células tumorais, que são mais sensíveis à radiação. A aplicação é fracionada para poupar tecidos sadios.</p>
      <p>Radiografias e tomografias usam raios X, produzidos na eletrosfera, não por decaimento nuclear. Ambos os casos exigem blindagem e controle de dose.</p>
      <figure class="visual-block"><figcaption>Campos de aplicação</figcaption><p>Medicina: imagem e terapia</p><p>Agricultura: mutagênese e conservação</p><p>Indústria: radiografia de soldas</p><p>Datação: C-14, K-Ar, U-Pb</p></figure></section>
      <section id="outros"><h2>Agricultura, indústria e ambiente</h2>
      <p>Na agricultura, a irradiação de alimentos elimina microrganismos e prolonga a validade sem tornar o produto radioativo. A técnica também gera variedades resistentes por mutagênese.</p>
      <p>Na indústria, a gamagrafia inspeciona soldas e peças sem desmontagem. Detectores de fumaça usam fontes de amerício-241 em quantidades mínimas.</p>
      <p>No ambiente, traçadores radioativos estudam o movimento de águas subterrâneas e o destino de poluentes. A datação por isótopos reconstrói históricos geológicos e arqueológicos.</p>
      <div class="lesson-note"><strong>Esterilização</strong><p>Luvas, seringas e materiais cirúrgicos são esterilizados por radiação gama, que penetra a embalagem e elimina microrganismos sem uso de calor.</p></div></section>
      <section id="protecao"><h2>Radioproteção</h2>
      <p>Os princípios são: justificação (o benefício supera o risco), otimização (menor dose razoável) e limitação de dose para trabalhadores e público.</p>
      <p>As três proteções básicas são tempo (reduzir a exposição), distância (a dose cai com o quadrado da distância) e blindagem (chumbo, concreto, água).</p>
      <p>Dosímetros registram a exposição individual. O limite para trabalhadores é de 20 mSv por ano em média; para o público, 1 mSv por ano, segundo as normas de radioproteção.</p></section>
      <section id="aplicacao"><h2>Analisando um caso</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que alimentos irradiados não ficam radioativos?</h3><ol><li>A fonte de cobalto-60 fica fora do alimento, em câmara blindada.</li><li>A radiação gama atravessa o produto sem deixar resíduos.</li><li>Não há contato nem incorporação de material radioativo.</li><li>Como a radiação não é persistente, o produto pode ser consumido.</li></ol><p>Isso difere da contaminação, em que material radioativo se deposita ou se incorpora. A irradiação é um processo físico de esterilização, como o calor ou a pasteurização.</p></div>
      <p>No Brasil, a CNEN regula o uso de fontes radioativas e exige plano de radioproteção em serviços de medicina nuclear, indústria e pesquisa.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Aplicações: medicina (Tc-99m, I-131), agricultura (irradiação), indústria (gamagrafia) e datação. Proteção: tempo, distância e blindagem. Irradiação não torna o alimento radioativo.</p></section>`,
    review: `<h2>Revisão · aplicações</h2><ul><li>Tc-99m em exames de imagem.</li><li>I-131 na tireoide.</li><li>Radioterapia destrói células tumorais.</li><li>Proteção: tempo, distância e blindagem.</li><li>Irradiação de alimentos não gera radioatividade.</li></ul><p><strong>Teste rápido:</strong> dose cai com o quadrado da distância; blindagem com chumbo reduz gama.</p>`,
    questions: [
      {question:'O radioisótopo mais usado em exames de imagem é o:',options:['urânio-238','tecnécio-99m','carbono-14','césio-137','polônio-210'],answer:1,explanation:'O Tc-99m tem meia-vida curta e emissão gama adequada para cintilografias.'},
      {question:'Os três fatores básicos de radioproteção são:',options:['calor, luz e som','tempo, distância e blindagem','pressão, volume e temperatura','massa, carga e spin','pH, temperatura e concentração'],answer:1,explanation:'Reduzir tempo de exposição, aumentar distância e usar blindagem diminuem a dose.'},
      {question:'Alimentos irradiados:',options:['ficam radioativos','não ficam radioativos','perdem todos os nutrientes','só podem ser usados na indústria','não podem ser consumidos'],answer:1,explanation:'A radiação gama esteriliza sem deixar resíduos radioativos no produto.'},
      {question:'O iodo-131 é usado principalmente:',options:['em radiografias ósseas','na tireoide','em detectores de fumaça','na datação de rochas','em soldas'],answer:1,explanation:'A tireoide concentra iodo, o que permite diagnóstico e tratamento com I-131.'},
      {question:'A dose de radiação recebida diminui com o aumento da distância porque:',options:['a fonte esfria','a intensidade cai com o quadrado da distância','a radiação muda de tipo','o tempo para','a blindagem aumenta'],answer:1,explanation:'A intensidade segue a lei do inverso do quadrado da distância.'}
    ]
  }
};
