// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaAtomistica = {
  'quimica::Matéria, Misturas e Atomística::Modelos Atômicos': {
    intro: 'O átomo foi imaginado de formas diferentes ao longo do tempo, cada modelo explicando novas evidências. Conheça Dalton, Thomson, Rutherford, Bohr e o modelo quântico.',
    article: `
      <section id="dalton"><h2>Dalton: a esfera maciça</h2>
      <p>No início do século XIX, John Dalton propôs que a matéria é formada por átomos indivisíveis, maciços e indestrutíveis, e que átomos de um mesmo elemento são idênticos entre si. O modelo explicava as leis ponderais, como a conservação da massa e as proporções definidas.</p>
      <p>Para Dalton, uma reação química apenas reorganizava átomos, que permaneciam intactos. A ideia de “esfera maciça” é a imagem mais usada para resumir esse modelo.</p>
      <p>O avanço veio com a descoberta de partículas subatômicas: se existem elétrons, o átomo não é indivisível. O modelo foi superado, mas a noção de átomo como unidade da matéria permaneceu.</p>
      <figure class="visual-block"><figcaption>Linha do tempo dos modelos</figcaption><p>Dalton (1808): esfera maciça e indivisível</p><p>Thomson (1897): pudim de passas, com elétrons</p><p>Rutherford (1911): núcleo positivo e eletrosfera</p><p>Bohr (1913): órbitas quantizadas</p></figure></section>
      <section id="thomson"><h2>Thomson: o pudim de passas</h2>
      <p>O estudo dos raios catódicos revelou partículas de carga negativa — os elétrons. Como o átomo é eletricamente neutro, Thomson propôs um modelo em que os elétrons estariam incrustados em uma massa positiva distribuída uniformemente.</p>
      <p>A analogia do “pudim de passas” (ou “pudim de ameixas”) resume a ideia: uma massa positiva contínua com cargas negativas espalhadas. O modelo explicava a neutralidade e a ionização, mas não o espalhamento observado depois.</p>
      <p>Thomson também mostrou que os raios catódicos são desviados por campos elétricos e magnéticos, o que permitiu medir a razão carga/massa do elétron e sugerir a existência de partículas menores que o átomo.</p></section>
      <section id="rutherford"><h2>Rutherford: núcleo e eletrosfera</h2>
      <p>Na experiência de Rutherford (conduzida por Geiger e Marsden), partículas alfa foram lançadas contra uma fina lâmina de ouro. A maioria atravessou sem desvio, algumas desviaram pouco e pouquíssimas voltaram.</p>
      <p>A conclusão: o átomo é praticamente vazio, com uma região central muito pequena, positiva e densa — o núcleo — e elétrons ao redor. O núcleo concentra a massa e ocupa uma fração mínima do volume.</p>
      <p>O modelo planetário comparava os elétrons a planetas orbitando o Sol. Havia, porém, um problema físico: uma carga acelerada deveria perder energia e o elétron cairia no núcleo — o que não acontece.</p>
      <div class="lesson-note"><strong>Por que Bohr veio depois</strong><p>Bohr acrescentou a quantização: os elétrons ocupam órbitas com energias definidas e só emitem ou absorvem energia em valores discretos. Isso explicava os espectros de linhas e a estabilidade do átomo.</p></div></section>
      <section id="quantico"><h2>Bohr e o modelo quântico</h2>
      <p>No modelo de Bohr, cada órbita corresponde a um nível de energia. Ao receber energia, o elétron salta para um nível mais externo; ao retornar, emite luz com frequência bem definida — daí as linhas coloridas dos espectros.</p>
      <p>O modelo quântico, desenvolvido a partir de 1926, abandonou a órbita exata. Schrödinger descreveu orbitais como regiões de probabilidade de encontrar o elétron, e Heisenberg mostrou que não é possível conhecer simultaneamente posição e velocidade com precisão arbitrária.</p>
      <p>Hoje, o átomo é descrito por um núcleo denso e uma nuvem eletrônica probabilística, organizada em níveis e subníveis. O modelo de Bohr continua útil como ponte didática para entender espectros e níveis de energia.</p></section>
      <section id="aplicacao"><h2>Comparando os modelos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um estudante afirma que, no modelo de Rutherford, os elétrons giram em órbitas quantizadas. A afirmação está correta?</h3><ol><li>Não: órbitas quantizadas são característica do modelo de Bohr.</li><li>Rutherford propôs núcleo positivo e elétrons ao redor, sem quantização.</li><li>Bohr acrescentou níveis de energia e saltos quânticos.</li><li>O modelo quântico substituiu as órbitas por orbitais de probabilidade.</li></ol><p>A confusão é comum porque os modelos se acumulam historicamente. Ao responder, associe cada autor à sua contribuição principal: Dalton (indivisível), Thomson (elétrons), Rutherford (núcleo), Bohr (quantização).</p></div>
      <p>Questões costumam pedir a evidência associada a cada modelo: raios catódicos para Thomson, espalhamento de partículas alfa para Rutherford, espectros de emissão para Bohr.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Dalton: esfera maciça. Thomson: massa positiva com elétrons. Rutherford: núcleo denso e eletrosfera. Bohr: órbitas quantizadas. Quântico: orbitais de probabilidade.</p></section>`,
    review: `<h2>Revisão · modelos atômicos</h2><ul><li>Dalton: átomo indivisível e maciço.</li><li>Thomson: elétrons em massa positiva (pudim de passas).</li><li>Rutherford: núcleo positivo pequeno; átomo vazio.</li><li>Bohr: níveis de energia e saltos quânticos.</li><li>Modelo quântico: orbitais e probabilidade.</li></ul><p><strong>Teste rápido:</strong> a lâmina de ouro é evidência de Rutherford; espectros de linhas, de Bohr.</p>`,
    questions: [
      {question:'O modelo que propôs o átomo como uma esfera maciça e indivisível foi o de:',options:['Thomson','Dalton','Rutherford','Bohr','Schrödinger'],answer:1,explanation:'Dalton imaginou o átomo como uma esfera maciça, indivisível e indestrutível, explicando as leis ponderais.'},
      {question:'No modelo de Thomson, os elétrons estavam:',options:['em órbitas quantizadas','incrustados em uma massa positiva','no núcleo','em orbitais de probabilidade','fora do átomo'],answer:1,explanation:'É o modelo do “pudim de passas”: cargas negativas distribuídas em uma massa positiva uniforme.'},
      {question:'A experiência da lâmina de ouro com partículas alfa levou à conclusão de que:',options:['o átomo é maciço','o átomo tem núcleo pequeno, positivo e denso','os elétrons têm carga positiva','o átomo é indivisível','não existem partículas subatômicas'],answer:1,explanation:'A maioria das partículas atravessou (átomo vazio) e poucas foram desviadas (núcleo positivo concentrado).'},
      {question:'A quantização de energia nos átomos é característica do modelo de:',options:['Dalton','Thomson','Rutherford','Bohr','Lavoisier'],answer:3,explanation:'Bohr propôs órbitas com energias definidas e transições entre níveis, explicando os espectros de linhas.'},
      {question:'Na descrição quântica atual, os elétrons são descritos por:',options:['órbitas circulares exatas','orbitais, regiões de probabilidade','uma massa positiva contínua','esferas maciças','cargas no núcleo'],answer:1,explanation:'O modelo quântico substituiu órbitas por orbitais, que indicam a probabilidade de encontrar o elétron em cada região.'}
    ]
  },
  'quimica::Matéria, Misturas e Atomística::Estrutura do Átomo': {
    intro: 'Prótons, nêutrons e elétrons definem o átomo. Aprenda a calcular número atômico, massa, nêutrons e a contar partículas em átomos e íons.',
    article: `
      <section id="particulas"><h2>As três partículas</h2>
      <p>O átomo é formado por <strong>prótons</strong> (carga positiva, no núcleo), <strong>nêutrons</strong> (sem carga, no núcleo) e <strong>elétrons</strong> (carga negativa, na eletrosfera). Prótons e nêutrons são chamados de núcleons.</p>
      <p>Prótons e nêutrons têm massa aproximadamente igual a 1 unidade de massa atômica (u); a massa do elétron é cerca de 1 836 vezes menor e, por isso, praticamente desprezível no cálculo da massa atômica.</p>
      <p>Um átomo neutro tem número de prótons igual ao de elétrons. Quando essas quantidades diferem, temos um íon: mais elétrons que prótons gera carga negativa; menos elétrons, carga positiva.</p>
      <figure class="visual-block"><figcaption>Números do átomo</figcaption><p>Z = número atômico = nº de prótons</p><p>A = número de massa = Z + N</p><p>N = A − Z (nêutrons)</p><p>Átomo neutro: elétrons = Z</p></figure></section>
      <section id="notacao"><h2>Notação e cálculos</h2>
      <p>Na notação ₐZ, o número de massa aparece acima e o número atômico abaixo e à esquerda do símbolo. No ¹²C₆, temos Z = 6, A = 12, N = 12 − 6 = 6 e, no átomo neutro, 6 elétrons.</p>
      <p>O número atômico é a identidade do elemento: todos os átomos de um mesmo elemento têm o mesmo Z. Já o número de massa pode variar entre átomos do mesmo elemento, originando os isótopos.</p>
      <p>Para calcular nêutrons, basta subtrair: N = A − Z. Em ²³Na₁₁, N = 23 − 11 = 12. Em ³⁵Cl₁₇, N = 35 − 17 = 18. Em ⁵⁶Fe₂₆, N = 30.</p>
      <div class="lesson-note"><strong>Massa atômica não é número de massa</strong><p>O número de massa é inteiro e conta núcleons. A massa atômica de um elemento é a média ponderada das massas dos isótopos e aparece na tabela periódica com decimais — o cloro, por exemplo, 35,45 u.</p></div></section>
      <section id="massa"><h2>Massa atômica e unidade u</h2>
      <p>A unidade de massa atômica (u) é definida a partir do carbono-12, cuja massa é exatamente 12 u. Assim, 1 u corresponde a 1/12 da massa do átomo de carbono-12, cerca de 1,66 × 10⁻²⁴ g.</p>
      <p>A massa atômica de um elemento é a média ponderada das massas dos isótopos, pelas abundâncias. O cloro tem 75,8% de ³⁵Cl e 24,2% de ³⁷Cl, o que resulta em 35,45 u.</p>
      <p>Nos cálculos estequiométricos, usa-se o valor da tabela periódica. A massa molar, em g/mol, é numericamente igual à massa atômica em u, o que conecta o nível atômico ao nível macroscópico.</p></section>
      <section id="aplicacao"><h2>Contando partículas</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Determine o número de prótons, nêutrons e elétrons do ³¹P₁₅ no átomo neutro e no íon P³⁻.</h3><ol><li>Átomo neutro: Z = 15, logo 15 prótons e 15 elétrons.</li><li>Nêutrons: N = 31 − 15 = 16.</li><li>No íon P³⁻, há ganho de 3 elétrons: 15 + 3 = 18 elétrons.</li><li>Prótons e nêutrons não mudam na formação do ânion: 15 e 16.</li></ol><p>Perceba que apenas os elétrons variam. Prótons definem o elemento, e nêutrons definem o isótopo; a carga depende da diferença entre prótons e elétrons.</p></div>
      <p>Para o íon Al³⁺, com Z = 13 e A = 27: 13 prótons, 14 nêutrons e 10 elétrons. A carga +3 vem de 13 − 10 = 3.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Z = prótons; A = Z + N; elétrons = Z no átomo neutro. Em íons, só os elétrons mudam. Massa atômica é média ponderada dos isótopos e é diferente do número de massa.</p></section>`,
    review: `<h2>Revisão · estrutura do átomo</h2><ul><li>Prótons (+) e nêutrons (0) no núcleo; elétrons (−) na eletrosfera.</li><li>Z = nº de prótons; A = Z + N.</li><li>N = A − Z.</li><li>Átomo neutro: elétrons = Z.</li><li>Massa atômica é média ponderada dos isótopos.</li></ul><p><strong>Teste rápido:</strong> ³¹P₁₅ tem 15 p, 16 n e, no P³⁻, 18 elétrons.</p>`,
    questions: [
      {question:'Um átomo com Z = 11 e A = 23 tem quantos nêutrons?',options:['11','12','23','34','10'],answer:1,explanation:'N = A − Z = 23 − 11 = 12.'},
      {question:'O número atômico de um elemento corresponde ao número de:',options:['nêutrons','prótons','núcleons','elétrons na eletrosfera do íon','isótopos'],answer:1,explanation:'Z é o número de prótons e identifica o elemento químico.'},
      {question:'No íon Al³⁺ (Z = 13, A = 27), o número de elétrons é:',options:['13','16','10','27','3'],answer:2,explanation:'O cátion perdeu 3 elétrons: 13 − 3 = 10 elétrons.'},
      {question:'A massa atômica do cloro (35,45 u) é:',options:['igual ao número de massa do isótopo mais comum','a média ponderada das massas dos isótopos','a soma de prótons e elétrons','sempre um número inteiro','a massa de um único átomo de ³⁵Cl'],answer:1,explanation:'A massa atômica considera as abundâncias dos isótopos; por isso não é inteira.'},
      {question:'Ao formar um ânion, o átomo:',options:['perde prótons','ganha elétrons','perde nêutrons','ganha prótons','mantém o número de elétrons'],answer:1,explanation:'Ânions se formam pelo ganho de elétrons, resultando em carga negativa.'}
    ]
  },
  'quimica::Matéria, Misturas e Atomística::Isótopos, Isóbaros e Isótonos': {
    intro: 'Átomos podem ter o mesmo Z, o mesmo A ou o mesmo número de nêutrons. Distinguir isótopos, isóbaros e isótonos é essencial para calcular massas atômicas e interpretar aplicações nucleares.',
    article: `
      <section id="isotopos"><h2>Isótopos: mesmo Z, diferente A</h2>
      <p>Isótopos são átomos do mesmo elemento químico, portanto com o mesmo número de prótons, mas com números de massa diferentes, porque têm diferentes números de nêutrons.</p>
      <p>O hidrogênio tem três isótopos: o prótio (¹H, sem nêutrons), o deutério (²H, um nêutron) e o trítio (³H, dois nêutrons). Todos são hidrogênio, pois Z = 1 em todos.</p>
      <p>As propriedades químicas dos isótopos são praticamente idênticas, porque dependem dos elétrons. As propriedades físicas e nucleares podem diferir: o trítio é radioativo, e a água pesada (D₂O) tem densidade maior que a água comum.</p>
      <figure class="visual-block"><figcaption>Comparando átomos</figcaption><p>Isótopos: mesmo Z, diferente N</p><p>Isóbaros: mesmo A, diferente Z</p><p>Isótonos: mesmo N</p><p>Isoeletrônicos: mesmo número de elétrons</p></figure></section>
      <section id="isobaros"><h2>Isóbaros e isótonos</h2>
      <p><strong>Isóbaros</strong> têm o mesmo número de massa, mas números atômicos diferentes. Exemplo: ¹⁴C₆ e ¹⁴N₇ — ambos com A = 14, mas Z = 6 e Z = 7. São elementos diferentes.</p>
      <p><strong>Isótonos</strong> têm o mesmo número de nêutrons. Exemplo: ¹⁴C₆ (N = 8) e ¹⁶O₈ (N = 8). Outro par: ³⁹K₁₉ (N = 20) e ⁴⁰Ca₂₀ (N = 20).</p>
      <p>Há ainda os <strong>isoeletrônicos</strong>, com o mesmo número de elétrons: Na⁺, Mg²⁺, F⁻, O²⁻ e Ne têm todos 10 elétrons. São úteis para comparar raios iônicos.</p>
      <div class="lesson-note"><strong>Como não confundir</strong><p>Leia a palavra: “isótopo” destaca a posição (topo = massa) — mas o critério é o mesmo Z. “Isóbaro” vem de baros (peso), indicando mesma massa. “Isótono” vem de tonos, mesma quantidade de nêutrons.</p></div></section>
      <section id="massa"><h2>Massa atômica e abundância</h2>
      <p>Como os isótopos coexistem em proporções definidas na natureza, a massa atômica do elemento é a média ponderada. Para o cloro, com 75,8% de ³⁵Cl e 24,2% de ³⁷Cl: (0,758 × 35) + (0,242 × 37) ≈ 35,45 u.</p>
      <p>Para o boro, com 20% de ¹⁰B e 80% de ¹¹B: (0,20 × 10) + (0,80 × 11) = 10,8 u. O valor fica mais próximo do isótopo mais abundante — regra geral útil para estimar.</p>
      <p>Em exercícios, muitas vezes se pede a abundância a partir da massa média. Se o elemento tem isótopos 63 e 65 e massa 63,5, então x · 63 + (1 − x) · 65 = 63,5, o que dá x = 0,75: 75% do isótopo 63.</p></section>
      <section id="aplicacao"><h2>Aplicações dos isótopos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Classifique os pares: (a) ¹²C e ¹⁴C; (b) ⁴⁰Ar e ⁴⁰Ca; (c) ¹⁴C e ¹⁶O; (d) Na⁺ e F⁻.</h3><ol><li>(a) Isótopos: mesmo Z = 6, massas diferentes.</li><li>(b) Isóbaros: ambos com A = 40, Z = 18 e 20.</li><li>(c) Isótonos: N = 8 em ambos (14 − 6 e 16 − 8).</li><li>(d) Isoeletrônicos: ambos com 10 elétrons.</li></ol><p>Perceba que um mesmo átomo pode formar pares de tipos diferentes conforme o critério. O que define a classificação é a grandeza comparada, não a identidade dos átomos.</p></div>
      <p>Isótopos radioativos têm aplicações importantes: o carbono-14 data material orgânico, o iodo-131 é usado em exames de tireoide, o cobalto-60 na radioterapia e o urânio-235 na geração de energia nuclear.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Isótopos: mesmo Z. Isóbaros: mesmo A. Isótonos: mesmo N. Isoeletrônicos: mesmo número de elétrons. A massa atômica é a média ponderada pela abundância dos isótopos.</p></section>`,
    review: `<h2>Revisão · isótopos, isóbaros e isótonos</h2><ul><li>Isótopos: mesmo número de prótons.</li><li>Isóbaros: mesmo número de massa.</li><li>Isótonos: mesmo número de nêutrons.</li><li>Isoeletrônicos: mesmo número de elétrons.</li><li>Massa atômica = média ponderada das massas isotópicas.</li></ul><p><strong>Teste rápido:</strong> ¹²C e ¹⁴C são isótopos; ⁴⁰Ar e ⁴⁰Ca são isóbaros; ¹⁴C e ¹⁶O são isótonos.</p>`,
    questions: [
      {question:'¹²C e ¹⁴C são:',options:['isóbaros','isótonos','isótopos','isoeletrônicos','elementos diferentes'],answer:2,explanation:'Ambos têm Z = 6 e diferem no número de nêutrons: são isótopos do carbono.'},
      {question:'⁴⁰Ar (Z = 18) e ⁴⁰Ca (Z = 20) são:',options:['isótopos','isóbaros','isótonos','isoeletrônicos','o mesmo elemento'],answer:1,explanation:'Têm o mesmo número de massa (40), mas números atômicos diferentes: isóbaros.'},
      {question:'¹⁴C e ¹⁶O têm, respectivamente, 8 nêutrons cada. Eles são:',options:['isótopos','isóbaros','isótonos','isoeletrônicos','alótropos'],answer:2,explanation:'N = 14 − 6 = 8 e N = 16 − 8 = 8: mesmo número de nêutrons, portanto isótonos.'},
      {question:'Um elemento tem isótopos de massa 10 e 11, com massas atômicas 10,8 u. A abundância do isótopo 11 é:',options:['20%','50%','80%','90%','10%'],answer:2,explanation:'x · 10 + (1 − x) · 11 = 10,8 → 11 − x = 10,8 → x = 0,2. O isótopo 11 corresponde a 80%.'},
      {question:'Na⁺, Mg²⁺ e F⁻ têm em comum:',options:['o mesmo número de prótons','o mesmo número de nêutrons','o mesmo número de elétrons','a mesma massa','o mesmo número atômico'],answer:2,explanation:'Todos têm 10 elétrons, como o neônio: são isoeletrônicos, embora tenham Z diferentes.'}
    ]
  },
  'quimica::Matéria, Misturas e Atomística::Distribuição Eletrônica': {
    intro: 'Os elétrons ocupam níveis e subníveis em ordem de energia crescente. Aprenda o diagrama de Pauling, a distribuição de átomos e íons e como localizar a camada de valência.',
    article: `
      <section id="niveis"><h2>Níveis, subníveis e orbitais</h2>
      <p>Os elétrons se organizam em <strong>níveis</strong> (camadas K, L, M, N, O, P, Q), identificados pelos números quânticos principais 1 a 7. Cada nível se divide em <strong>subníveis</strong> s, p, d e f, que comportam, respectivamente, 2, 6, 10 e 14 elétrons.</p>
      <p>O subnível é formado por orbitais, cada um com capacidade para 2 elétrons, segundo o princípio de exclusão de Pauli. O número máximo de elétrons por nível é dado por 2n²: 2, 8, 18, 32, 50, 72, 98.</p>
      <p>A ordem de preenchimento segue a energia crescente: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p, 7s, 5f, 6d, 7p. Essa sequência é o diagrama de Pauling.</p>
      <figure class="visual-block"><figcaption>Capacidades e ordem</figcaption><p>s: 2 elétrons; p: 6; d: 10; f: 14</p><p>Ordem: 1s 2s 2p 3s 3p 4s 3d 4p 5s…</p><p>Fe (Z = 26): 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶</p><p>Camadas: K2 L8 M14 N2</p></figure></section>
      <section id="regras"><h2>As três regras</h2>
      <p>O <strong>princípio de Pauli</strong> diz que cada orbital comporta no máximo dois elétrons, com spins opostos. A <strong>regra de Hund</strong> indica que, em subníveis com vários orbitais, os elétrons ocupam primeiro orbitais vazios, com spins paralelos.</p>
      <p>O <strong>princípio da construção</strong> (Aufbau) determina que os elétrons ocupam primeiro os subníveis de menor energia. O diagrama de Pauling organiza essa ordem em diagonais.</p>
      <p>Atenção ao 4s antes do 3d: o subnível 4s tem energia menor que o 3d no estado fundamental. Por isso o cálcio (Z = 20) termina em 4s², e o escândio (Z = 21) começa a preencher 3d.</p>
      <div class="lesson-note"><strong>Camada de valência</strong><p>A camada de valência é o nível mais externo ocupado; seus elétrons são os mais envolvidos em ligações. No ferro, a distribuição termina em 4s² 3d⁶ e a camada de valência é a N, com 2 elétrons — mas o 3d incompleto também participa de propriedades como a cor e o magnetismo.</p></div></section>
      <section id="exemplos"><h2>Distribuições passo a passo</h2>
      <p>Para o sódio (Z = 11): 1s² 2s² 2p⁶ 3s¹. Camadas: K = 2, L = 8, M = 1. Um elétron na valência explica a tendência de formar Na⁺.</p>
      <p>Para o cloro (Z = 17): 1s² 2s² 2p⁶ 3s² 3p⁵. Faltam um elétron para completar o subnível 3p, o que explica a formação de Cl⁻. Para o bromo (Z = 35): 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁵.</p>
      <p>Em íons, distribui-se o número de elétrons efetivo. O Fe²⁺ tem 24 elétrons: 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶ — os elétrons são retirados primeiro do subnível mais externo (4s), e não do 3d.</p></section>
      <section id="aplicacao"><h2>Distribuindo elétrons</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Faça a distribuição eletrônica do manganês (Z = 25) e indique os elétrons da camada de valência.</h3><ol><li>Preenchemos na ordem: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁵.</li><li>Soma dos expoentes: 2 + 2 + 6 + 2 + 6 + 2 + 5 = 25.</li><li>Camadas: K = 2, L = 8, M = 13 (3s² 3p⁶ 3d⁵), N = 2.</li><li>Camada de valência: N, com 2 elétrons (4s²).</li></ol><p>O manganês tem cinco elétrons desemparelhados no 3d, o que explica suas propriedades magnéticas e as cores de seus compostos.</p></div>
      <p>Para conferir, some os expoentes e compare com o número de elétrons do átomo ou íon. Se a soma não bater, houve erro de ordem ou de capacidade de algum subnível.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ordem: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d… Capacidades: s2, p6, d10, f14. Pauli: 2 elétrons por orbital; Hund: orbitais vazios primeiro. Em cátions, retiram-se elétrons do nível mais externo.</p></section>`,
    review: `<h2>Revisão · distribuição eletrônica</h2><ul><li>Níveis K–Q; subníveis s (2), p (6), d (10), f (14).</li><li>Ordem de energia: 4s antes de 3d.</li><li>Pauli: dois elétrons por orbital, spins opostos.</li><li>Hund: preencher orbitais vazios antes de emparelhar.</li><li>Cátions perdem elétrons do nível mais externo.</li></ul><p><strong>Teste rápido:</strong> Fe (26) = 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶.</p>`,
    questions: [
      {question:'A ordem correta de preenchimento após o 3p⁶ é:',options:['3d, depois 4s','4s, depois 3d','4p, depois 4s','3f, depois 4s','4d, depois 5s'],answer:1,explanation:'O subnível 4s tem energia menor que o 3d; por isso é preenchido antes.'},
      {question:'A capacidade máxima do subnível d é de:',options:['2 elétrons','6 elétrons','10 elétrons','14 elétrons','18 elétrons'],answer:2,explanation:'O subnível d tem 5 orbitais, cada um com 2 elétrons: total de 10.'},
      {question:'A distribuição do ferro (Z = 26) termina em:',options:['3d⁸','4s² 3d⁶','4s² 3d⁸','3p⁶ 4s²','4p²'],answer:1,explanation:'1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶: os 26 elétrons somam exatamente esse total.'},
      {question:'O princípio que limita cada orbital a dois elétrons com spins opostos é o de:',options:['Hund','Pauli','Aufbau','Lavoisier','Le Chatelier'],answer:1,explanation:'O princípio de exclusão de Pauli estabelece essa limitação para cada orbital.'},
      {question:'No íon Fe²⁺, os elétrons são retirados primeiramente do subnível:',options:['3d','4s','3p','2p','3s'],answer:1,explanation:'Na formação do cátion, saem primeiro os elétrons do nível mais externo (4s), e não os do 3d.'}
    ]
  },
  'quimica::Matéria, Misturas e Atomística::Íons': {
    intro: 'Íons são átomos com carga elétrica por perda ou ganho de elétrons. Aprenda a determiná-los, nomeá-los e comparar seus tamanhos.',
    article: `
      <section id="formacao"><h2>Cátions e ânions</h2>
      <p>Um íon é um átomo ou grupo de átomos com carga elétrica. O <strong>cátion</strong> tem carga positiva porque perdeu elétrons; o <strong>ânion</strong> tem carga negativa porque ganhou elétrons. Prótons e nêutrons não mudam nesse processo.</p>
      <p>A carga é dada por prótons menos elétrons. O sódio (Z = 11) que perde um elétron fica com 10 elétrons e carga +1: Na⁺. O cloro (Z = 17) que ganha um elétron fica com 18 e carga −1: Cl⁻.</p>
      <p>Metais tendem a perder elétrons e formar cátions; ametais e hidrogênio tendem a ganhar e formar ânions. Os gases nobres têm camada de valência completa e, por isso, baixa tendência a ionizar.</p>
      <figure class="visual-block"><figcaption>Cargas e exemplos</figcaption><p>Carga = prótons − elétrons</p><p>Na⁺ (10 e⁻), Mg²⁺ (10 e⁻), Al³⁺ (10 e⁻)</p><p>Cl⁻ (18 e⁻), O²⁻ (10 e⁻), N³⁻ (10 e⁻)</p><p>Isoeletrônicos: Ne, Na⁺, Mg²⁺, F⁻, O²⁻</p></figure></section>
      <section id="nomenclatura"><h2>Nomes dos íons</h2>
      <p>Ânions monoatômicos recebem o sufixo <strong>-eto</strong>: Cl⁻ é cloreto, O²⁻ é óxido, S²⁻ é sulfeto, N³⁻ é nitreto, Br⁻ é brometo, I⁻ é iodeto. O H⁻ é hidreto.</p>
      <p>Ânions com oxigênio usam sufixos próprios: SO₄²⁻ sulfato, NO₃⁻ nitrato, CO₃²⁻ carbonato, PO₄³⁻ fosfato, MnO₄⁻ permanganato, Cr₂O₇²⁻ dicromato. O OH⁻ é hidróxido, apesar de ser um ânion composto.</p>
      <p>Cátions monoatômicos recebem o nome do elemento: Na⁺ sódio, Ca²⁺ cálcio, Al³⁺ alumínio. Para metais com mais de uma carga, usa-se a notação de Stock: Fe²⁺ ferro(II) e Fe³⁺ ferro(III), ou os sufixos -oso e -ico (ferroso e férrico).</p>
      <div class="lesson-note"><strong>Cátions não são só metais</strong><p>O íon amônio (NH₄⁺) é um cátion composto, formado por nitrogênio e hidrogênio. Já o hidrogênio pode formar H⁺ (cátion) ou H⁻ (ânion), dependendo do contexto.</p></div></section>
      <section id="tamanho"><h2>Tamanho dos íons</h2>
      <p>Ao perder elétrons, o cátion fica menor que o átomo de origem: há menos elétrons para o mesmo núcleo, e a atração efetiva aumenta. O raio do Na⁺ é menor que o do Na.</p>
      <p>Ao ganhar elétrons, o ânion fica maior: a repulsão entre os elétrons adicionais expande a nuvem eletrônica. O raio do Cl⁻ é maior que o do Cl.</p>
      <p>Entre íons isoeletrônicos, o maior é o de menor número atômico, pois menos prótons atraem os mesmos elétrons com menos força. Ordem crescente de raio: Al³⁺ &lt; Mg²⁺ &lt; Na⁺ &lt; F⁻ &lt; O²⁻ &lt; N³⁻.</p></section>
      <section id="aplicacao"><h2>Contando e nomeando</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Determine prótons, nêutrons e elétrons do ²⁴Mg²⁺ (Z = 12) e do ³²S²⁻ (Z = 16).</h3><ol><li>Mg: 12 prótons, N = 24 − 12 = 12 nêutrons.</li><li>Mg²⁺: perdeu 2 elétrons, então 10 elétrons.</li><li>S: 16 prótons, N = 32 − 16 = 16 nêutrons.</li><li>S²⁻: ganhou 2 elétrons, então 18 elétrons.</li></ol><p>Ambos são isoeletrônicos do neônio? Não: o Mg²⁺ tem 10 elétrons (como o Ne), mas o S²⁻ tem 18 (como o Ar). O critério é sempre o número total de elétrons.</p></div>
      <p>Em soluções, os íons permitem a condução elétrica: a água pura conduz pouco, mas a água com NaCl dissolvido conduz bem, porque Na⁺ e Cl⁻ transportam carga. Sólidos iônicos, porém, não conduzem, pois os íons estão fixos no retículo.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Cátion perde elétrons (carga +); ânion ganha (carga −). Carga = prótons − elétrons. Cátions são menores que o átomo; ânions, maiores. Entre isoeletrônicos, o menor Z tem maior raio.</p></section>`,
    review: `<h2>Revisão · íons</h2><ul><li>Cátion: perdeu elétrons; ânion: ganhou.</li><li>Carga = Z − nº de elétrons.</li><li>Ânions monoatômicos: sufixo -eto.</li><li>Cátions de metais com várias cargas: Fe²⁺, Fe³⁺.</li><li>Cátion menor e ânion maior que o átomo de origem.</li></ul><p><strong>Teste rápido:</strong> Mg²⁺ tem 10 elétrons; S²⁻ tem 18; ambos mantêm Z.</p>`,
    questions: [
      {question:'O íon O²⁻ (Z = 8) possui quantos elétrons?',options:['6','8','10','16','18'],answer:2,explanation:'O ânion ganhou 2 elétrons: 8 + 2 = 10, ficando isoeletrônico do neônio.'},
      {question:'A carga de um íon é determinada por:',options:['prótons − nêutrons','prótons − elétrons','nêutrons − elétrons','massa − prótons','elétrons − nêutrons'],answer:1,explanation:'A carga é a diferença entre cargas positivas (prótons) e negativas (elétrons).'},
      {question:'O nome do ânion S²⁻ é:',options:['sulfito','sulfato','sulfeto','enxofreto','sulfídrico'],answer:2,explanation:'Ânions monoatômicos recebem o sufixo -eto: S²⁻ é sulfeto. Sulfato é SO₄²⁻ e sulfito, SO₃²⁻.'},
      {question:'Comparando o átomo de sódio e o íon Na⁺, o raio do íon é:',options:['maior','menor','igual','o dobro','não comparável'],answer:1,explanation:'O cátion perdeu a camada mais externa, ficando menor que o átomo neutro.'},
      {question:'Entre os íons isoeletrônicos Al³⁺, Mg²⁺, Na⁺ e F⁻, o de maior raio é:',options:['Al³⁺','Mg²⁺','Na⁺','F⁻','todos têm o mesmo raio'],answer:3,explanation:'Com o mesmo número de elétrons, quanto menor o número atômico, menor a atração nuclear e maior o raio: F⁻ (Z = 9) é o maior.'}
    ]
  },
  'quimica::Matéria, Misturas e Atomística::Alotropia': {
    intro: 'Um mesmo elemento pode formar substâncias simples diferentes. Entenda a alotropia, os principais casos e por que grafita e diamante são tão distintos.',
    article: `
      <section id="conceito"><h2>O que é alotropia</h2>
      <p>Alotropia é a propriedade de um elemento químico formar duas ou mais substâncias simples diferentes, chamadas formas alotrópicas. Elas diferem na estrutura e, por isso, apresentam propriedades físicas e químicas distintas.</p>
      <p>É importante não confundir com isotopia: isótopos são átomos do mesmo elemento com massas diferentes; alótropos são substâncias diferentes formadas pelo mesmo elemento, com arranjos atômicos diferentes.</p>
      <p>A alotropia decorre da capacidade de um elemento formar diferentes estruturas cristalinas ou moleculares. O carbono é o exemplo mais rico, e o oxigênio, o mais conhecido.</p>
      <figure class="visual-block"><figcaption>Alótropos importantes</figcaption><p>Oxigênio: O₂ (oxigênio) e O₃ (ozônio)</p><p>Carbono: diamante, grafita, fulereno, grafeno</p><p>Fósforo: branco e vermelho</p><p>Enxofre: rômbico e monoclínico</p></figure></section>
      <section id="oxigenio"><h2>Oxigênio e ozônio</h2>
      <p>O gás oxigênio (O₂) é essencial à respiração e compõe cerca de 21% do ar atmosférico. O ozônio (O₃) é um gás azulado de cheiro forte, tóxico, mas fundamental na estratosfera, onde filtra radiação ultravioleta.</p>
      <p>As duas formas têm propriedades muito diferentes: o O₃ é mais reativo e oxidante que o O₂. Por isso, o ozônio é usado na desinfecção de água e em tratamentos, mas é poluente na troposfera.</p>
      <p>São substâncias simples distintas, e não uma mistura: cada uma tem fórmula própria e propriedades definidas.</p></section>
      <section id="carbono"><h2>Carbono: diamante, grafita e novos materiais</h2>
      <p>No <strong>diamante</strong>, cada átomo de carbono se liga a quatro outros, formando uma rede tridimensional rígida. Resultado: material extremamente duro, isolante elétrico e transparente, usado em brocas e joias.</p>
      <p>Na <strong>grafita</strong>, os átomos formam camadas hexagonais (grafeno) empilhadas e ligadas por forças fracas. Cada átomo se liga a três outros, deixando elétrons livres: a grafita é mole, condutora e usada em lápis e eletrodos.</p>
      <p>O <strong>fulereno</strong> (C₆₀) é uma molécula em forma de bola de futebol; o <strong>grafeno</strong> é uma camada única de grafita, com alta resistência e condutividade; os <strong>nanotubos</strong> são cilindros de grafeno com propriedades mecânicas excepcionais.</p>
      <div class="lesson-note"><strong>Mesmo elemento, propriedades opostas</strong><p>Diamante e grafita são ambos carbono puro, mas diferem em dureza, condutividade elétrica, densidade e cor. A diferença está apenas no arranjo dos átomos — é o tipo de questão que separa quem entendeu estrutura de quem só memorizou.</p></div></section>
      <section id="outros"><h2>Fósforo e enxofre</h2>
      <p>O <strong>fósforo branco</strong> é formado por moléculas P₄ e é muito reativo, tóxico e inflamável em contato com o ar. O <strong>fósforo vermelho</strong> tem estrutura polimérica, é mais estável e é usado na fabricação de fósforos de segurança.</p>
      <p>O <strong>enxofre rômbico</strong> é a forma estável à temperatura ambiente, com cristais amarelos; o <strong>enxofre monoclínico</strong> é estável acima de 95,6 °C, formando cristais em agulhas longas.</p>
      <p>Outros exemplos incluem o carbono amorfo (carvão, fuligem) e as formas do selênio e do estanho, que apresentam transições entre formas alotrópicas conforme a temperatura.</p></section>
      <section id="aplicacao"><h2>Comparando alótropos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Diamante e grafita conduzem eletricidade? Por quê?</h3><ol><li>Diamante: cada carbono faz quatro ligações; todos os elétrons estão ligados, sem elétrons livres.</li><li>Por isso, o diamante é isolante elétrico.</li><li>Grafita: cada carbono faz três ligações e deixa um elétron livre no sistema de camadas.</li><li>Esses elétrons livres fazem a grafita conduzir eletricidade.</li></ol><p>A explicação é estrutural, não de composição: ambos são carbono puro. A arrumação dos átomos determina as propriedades.</p></div>
      <p>O mesmo raciocínio explica por que a grafita é mole (camadas deslizam) e o diamante, duro (rede rígida), e por que o ozônio é mais reativo que o oxigênio molecular.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Alotropia: mesmo elemento, substâncias simples diferentes. O₂/O₃, diamante/grafita/fulereno, fósforo branco/vermelho. Propriedades distintas vêm do arranjo atômico. Não confundir com isotopia.</p></section>`,
    review: `<h2>Revisão · alotropia</h2><ul><li>Alótropos: substâncias simples diferentes do mesmo elemento.</li><li>O₂ e O₃ são alótropos do oxigênio.</li><li>Diamante: rede rígida, isolante, duro.</li><li>Grafita: camadas, condutora, mole.</li><li>Alotropia ≠ isotopia.</li></ul><p><strong>Teste rápido:</strong> diamante e grafita são carbono puro; a grafita conduz por causa dos elétrons livres.</p>`,
    questions: [
      {question:'O₂ e O₃ são:',options:['isótopos','isóbaros','alótropos do oxigênio','misturas','íons'],answer:2,explanation:'São substâncias simples diferentes do mesmo elemento: formas alotrópicas do oxigênio.'},
      {question:'A grafita conduz eletricidade porque:',options:['é um metal','possui elétrons livres em sua estrutura','tem ligações iônicas','é um íon','contém impurezas metálicas'],answer:1,explanation:'Cada carbono da grafita faz três ligações, deixando um elétron deslocalizado que pode transportar carga.'},
      {question:'O diamante é duro porque:',options:['suas camadas deslizam','cada átomo se liga a quatro outros em rede tridimensional','é um composto iônico','tem elétrons livres','é amorfo'],answer:1,explanation:'A rede tridimensional rígida em que cada carbono faz quatro ligações confere ao diamante sua dureza extrema.'},
      {question:'Fósforo branco e fósforo vermelho são:',options:['isótopos','isóbaros','formas alotrópicas','o mesmo material com impurezas','íons diferentes'],answer:2,explanation:'São formas alotrópicas do fósforo, com estruturas e reatividades diferentes.'},
      {question:'A diferença entre alotropia e isotopia é que:',options:['são sinônimos','alotropia envolve substâncias diferentes do mesmo elemento; isotopia, átomos com massas diferentes','alotropia ocorre só com metais','isotopia só ocorre com gases','ambas tratam de íons'],answer:1,explanation:'Alótropos são substâncias simples distintas (O₂ e O₃); isótopos são átomos do mesmo elemento com números de nêutrons diferentes (¹²C e ¹⁴C).'}
    ]
  }
};
