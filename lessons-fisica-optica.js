// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const fisicaOptica = {
  'fisica::Ondas e Óptica::Conceitos Fundamentais (óptica)': {
    intro: 'A luz é uma onda eletromagnética que transporta energia e informação. Aprenda o que são fontes de luz, como ela se propaga, o que é o espectro visível e como comparar a velocidade da luz nos meios.',
    article: `
      <section id="luz"><h2>O que é luz</h2>
      <p>A luz é uma onda eletromagnética que se propaga no vácuo com velocidade c ≈ 3,0 × 10⁸ m/s. É a faixa do espectro eletromagnético que o olho humano percebe, com comprimentos de onda entre cerca de 400 nm e 700 nm.</p>
      <p>Corpos luminosos emitem luz própria, como o Sol, as lâmpadas e as estrelas. Corpos iluminados apenas refletem a luz que recebem, como a Lua e a maioria dos objetos ao nosso redor. A visão depende da luz que chega aos olhos, emitida ou refletida.</p>
      <figure class="visual-block"><figcaption>Luz</figcaption><p>c ≈ 3,0 × 10⁸ m/s no vácuo</p><p>Faixa visível: 400 nm a 700 nm</p><p>Fontes primárias: emitem luz</p><p>Fontes secundárias: refletem luz</p></figure></section>
      <section id="espectro"><h2>Espectro visível</h2>
      <p>A luz branca é uma mistura de cores. Ao passar por um prisma, ela se decompõe em vermelho, laranja, amarelo, verde, azul, anil e violeta, pois cada cor tem índice de refração ligeiramente diferente no vidro.</p>
      <p>O vermelho tem o maior comprimento de onda e a menor frequência; o violeta, o menor comprimento e a maior frequência. A cor percebida depende da composição espectral da luz que chega ao olho.</p></section>
      <section id="velocidade"><h2>Velocidade e meios</h2>
      <p>No vácuo, a luz atinge a velocidade máxima possível. Em meios materiais, como água e vidro, ela se propaga mais devagar. O índice de refração é a razão n = c/v, sempre maior que 1 em meios materiais.</p>
      <p>Frequência e cor não mudam ao trocar de meio; o que muda é a velocidade e, consequentemente, o comprimento de onda. Essa diferença é a origem da refração e da dispersão.</p>
      <div class="lesson-note"><strong>Ano-luz é distância</strong><p>Ano-luz é a distância percorrida pela luz em um ano, aproximadamente 9,5 × 10¹² km. Não é unidade de tempo, apesar do nome.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>A luz percorre 3,0 × 10⁸ m em 1 s no vácuo. Quanto tempo leva para vir do Sol, a 1,5 × 10¹¹ m da Terra?</h3><ol><li>v = d/t → t = d/v.</li><li>t = 1,5 × 10¹¹ ÷ 3,0 × 10⁸.</li><li>t = 500 s ≈ 8,3 min.</li></ol><p>A luz solar leva cerca de 8 minutos e 20 segundos para chegar à Terra. O que vemos do Sol é o passado.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Qual é a velocidade da luz em um vidro de índice n = 1,5?</h3><ol><li>n = c/v.</li><li>1,5 = 3,0 × 10⁸ ÷ v.</li><li>v = 2,0 × 10⁸ m/s.</li></ol><p>No vidro, a luz viaja a dois terços da velocidade no vácuo. A frequência permanece a mesma, mas o comprimento de onda diminui.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Luz é onda eletromagnética, com c ≈ 3,0 × 10⁸ m/s no vácuo. Espectro visível vai de 400 a 700 nm. n = c/v é sempre maior que 1 em meios materiais. A cor depende da frequência.</p></section>`,
    review: `<h2>Revisão · conceitos fundamentais</h2><ul><li>c ≈ 3,0 × 10⁸ m/s no vácuo.</li><li>Luz visível: 400 nm a 700 nm.</li><li>Fontes primárias emitem; secundárias refletem.</li><li>n = c/v, maior que 1 em meios materiais.</li><li>Ano-luz é distância.</li></ul><p><strong>Teste rápido:</strong> vidro n = 1,5 → v = 2,0 × 10⁸ m/s.</p>`,
    questions: [
      {question:'A velocidade da luz no vácuo é aproximadamente:',options:['3,0 × 10⁵ m/s','3,0 × 10⁶ m/s','3,0 × 10⁸ m/s','3,0 × 10¹⁰ m/s','3,0 × 10¹² m/s'],answer:2,explanation:'No vácuo, c ≈ 3,0 × 10⁸ m/s. É a velocidade máxima de propagação de informação no universo.'},
      {question:'O índice de refração de um meio é definido por:',options:['n = v/c','n = c/v','n = c·v','n = v²/c','n = c²/v'],answer:1,explanation:'n = c/v. Como a luz é mais lenta no meio, n é maior que 1 para meios materiais.'},
      {question:'A faixa visível do espectro eletromagnético vai aproximadamente de:',options:['40 nm a 70 nm','400 nm a 700 nm','4 000 nm a 7 000 nm','400 Hz a 700 Hz','4 m a 7 m'],answer:1,explanation:'O olho humano percebe comprimentos de onda entre cerca de 400 nm (violeta) e 700 nm (vermelho).'},
      {question:'Um corpo que apenas reflete a luz que recebe é chamado de fonte:',options:['Primária.','Secundária.','Luminosa própria.','Radioativa.','Térmica.'],answer:1,explanation:'Fontes secundárias, como a Lua e os objetos comuns, não emitem luz própria; são vistas pela luz refletida.'},
      {question:'A luz, ao passar do vácuo para o vidro, tem:',options:['Maior velocidade e mesma frequência.','Menor velocidade e mesma frequência.','Maior frequência e mesma velocidade.','Menor frequência e maior velocidade.','Mesma velocidade e mesma frequência.'],answer:1,explanation:'A frequência é determinada pela fonte e não muda. No vidro, v = c/n é menor, então o comprimento de onda diminui.'}
    ]
  },
  'fisica::Ondas e Óptica::Óptica Física': {
    intro: 'Interferência, difração e polarização revelam a natureza ondulatória da luz. Aprenda esses fenômenos e por que eles não se explicam apenas pela óptica geométrica.',
    article: `
      <section id="interferencia"><h2>Interferência</h2>
      <p>Quando duas ondas de luz se encontram, podem se somar ou se cancelar. Na interferência construtiva, as cristas coincidem e a intensidade aumenta; na destrutiva, crista e vale se encontram e a intensidade diminui.</p>
      <p>O experimento de Young, com duas fendas estreitas, produz faixas claras e escuras em uma tela. A distância entre as franjas depende do comprimento de onda, da distância entre as fendas e da distância à tela, confirmando o comportamento ondulatório da luz.</p>
      <figure class="visual-block"><figcaption>Fenômenos ondulatórios da luz</figcaption><p>Interferência: soma de ondas</p><p>Difração: espalhamento ao contornar obstáculos</p><p>Polarização: vibração em um plano preferencial</p><p>Dispersão: separação de cores por refração</p></figure></section>
      <section id="difracao"><h2>Difração</h2>
      <p>Difração é o desvio da luz ao passar por uma fenda ou contornar um obstáculo. O efeito é mais evidente quando as dimensões do obstáculo são comparáveis ao comprimento de onda.</p>
      <p>É a difração que permite ouvir sons atrás de um obstáculo, mas não ver a luz da mesma forma: o comprimento de onda do som é muito maior que o da luz. Em fendas muito estreitas, a luz forma padrões de faixas claras e escuras.</p></section>
      <section id="polarizacao"><h2>Polarização</h2>
      <p>A luz é uma onda transversal, com campos elétrico e magnético vibrando perpendicularmente à direção de propagação. Na luz não polarizada, a direção de vibração varia; na polarizada, ela se concentra em um plano.</p>
      <p>Filtros polarizadores bloqueiam parte da luz e são usados em óculos de sol e em fotografias para reduzir reflexos. A polarização é evidência de que a luz é transversal, o que ondas sonoras não apresentam.</p>
      <div class="lesson-note"><strong>Óptica física e geométrica</strong><p>A óptica geométrica trata a luz como raios e funciona bem quando os obstáculos são muito maiores que o comprimento de onda. Em escalas próximas ao comprimento de onda, os efeitos ondulatórios, como difração e interferência, tornam-se importantes.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que o arco-íris apresenta as cores separadas?</h3><ol><li>A luz do Sol entra em gotas de água e sofre refração.</li><li>Cada cor tem índice de refração ligeiramente diferente.</li><li>As cores se separam e, após reflexão interna, saem em ângulos distintos.</li></ol><p>O arco-íris é um exemplo de dispersão: a água separa a luz branca porque o índice de refração depende da cor. O violeta desvia mais que o vermelho.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Por que os óculos de sol polarizados reduzem o brilho de reflexos em superfícies?</h3><ol><li>Reflexos em superfícies horizontais tendem a ser parcialmente polarizados.</li><li>O filtro polarizador bloqueia a componente nessa direção.</li><li>Menos luz refletida chega aos olhos.</li></ol><p>Ao girar o filtro, a intensidade do reflexo muda. Isso mostra que a luz refletida tem polarização preferencial.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Interferência soma ondas e produz faixas claras e escuras. Difração é o desvio ao contornar obstáculos. Polarização restringe a vibração a um plano e revela que a luz é transversal. Dispersão separa cores porque n depende da frequência.</p></section>`,
    review: `<h2>Revisão · óptica física</h2><ul><li>Interferência construtiva e destrutiva.</li><li>Experimento de Young com duas fendas.</li><li>Difração é mais intensa quando o obstáculo é comparável ao comprimento de onda.</li><li>Polarização indica onda transversal.</li><li>Dispersão separa a luz branca.</li></ul><p><strong>Teste rápido:</strong> o arco-íris é dispersão pela água.</p>`,
    questions: [
      {question:'A formação de faixas claras e escuras no experimento de Young é explicada por:',options:['Reflexão total.','Interferência.','Polarização.','Dispersão.','Absorção.'],answer:1,explanation:'As duas fendas geram ondas que se superpõem. Onde a interferência é construtiva, há faixa clara; onde é destrutiva, faixa escura.'},
      {question:'Difração é o fenômeno em que a luz:',options:['Muda de cor.','Contorna obstáculos ou se espalha ao passar por fendas.','É absorvida.','Reflete em espelhos.','Viaja mais rápido.'],answer:1,explanation:'A difração é o desvio da onda ao encontrar obstáculos ou fendas, mais evidente quando as dimensões são próximas do comprimento de onda.'},
      {question:'A polarização da luz demonstra que ela é uma onda:',options:['Longitudinal.','Transversal.','Mecânica.','Sonora.','Estacionária.'],answer:1,explanation:'Somente ondas transversais podem ser polarizadas, pois a vibração ocorre perpendicularmente à propagação e pode ser restrita a um plano.'},
      {question:'No arco-íris, as cores se separam porque:',options:['A luz muda de velocidade no ar.','O índice de refração da água depende da cor.','A gravidade atrai cada cor de forma diferente.','As gotas são todas do mesmo tamanho.','A luz perde frequência.'],answer:1,explanation:'Cada cor tem índice de refração diferente na água, então desvia em ângulos distintos. É o fenômeno da dispersão.'},
      {question:'A difração do som é mais perceptível que a da luz porque:',options:['O som é mais rápido.','O comprimento de onda do som é muito maior.','A luz não sofre difração.','O som é transversal.','A luz tem mais energia.'],answer:1,explanation:'A difração é significativa quando o obstáculo é comparável ao comprimento de onda. O som tem comprimentos de onda de centímetros a metros; a luz, de nanômetros.'}
    ]
  },
  'fisica::Ondas e Óptica::Óptica da Visão': {
    intro: 'O olho é um sistema óptico que forma imagens na retina. Entenda como o cristalino ajusta o foco e como miopia, hipermetropia e presbiopia são corrigidas.',
    article: `
      <section id="olho"><h2>O olho como sistema óptico</h2>
      <p>A luz entra pela córnea, atravessa a pupila e o cristalino e chega à retina, onde se formam imagens reais e invertidas. O cérebro interpreta essas imagens. A íris controla o diâmetro da pupila, regulando a quantidade de luz.</p>
      <p>A córnea é responsável pela maior parte da refração; o cristalino faz o ajuste fino do foco. A retina contém células fotossensíveis, os cones (cores) e os bastonetes (luz fraca), que convertem a luz em impulsos nervosos.</p>
      <figure class="visual-block"><figcaption>Visão</figcaption><p>Córnea: maior refração</p><p>Cristalino: ajuste de foco (acomodação)</p><p>Retina: formação da imagem</p><p>Íris: controla a pupila</p><p>Ponto próximo: cerca de 25 cm</p></figure></section>
      <section id="acomodacao"><h2>Acomodação visual</h2>
      <p>Para focalizar objetos a distâncias diferentes, o cristalino muda de forma, alterando sua distância focal. Esse processo é a acomodação. Ao olhar para perto, o cristalino fica mais curvo e converge mais a luz.</p>
      <p>O ponto remoto é a distância máxima de visão nítida, em geral no infinito para olhos normais. O ponto próximo fica em torno de 25 cm em adultos jovens. Com a idade, o cristalino perde elasticidade e o ponto próximo se afasta.</p></section>
      <section id="defeitos"><h2>Defeitos da visão</h2>
      <p>Na miopia, a imagem se forma antes da retina: o olho é longo demais ou o cristalino converge demais. Objetos distantes ficam desfocados. A correção é feita com lentes divergentes, de distância focal negativa.</p>
      <p>Na hipermetropia, a imagem se formaria atrás da retina: o olho é curto ou converge pouco. A correção usa lentes convergentes. A presbiopia é a perda de acomodação com a idade e também é corrigida com lentes convergentes. O astigmatismo, causado por curvaturas irregulares, é corrigido com lentes cilíndricas.</p>
      <div class="lesson-note"><strong>Miopia e hipermetropia</strong><p>Miopia: dificuldade para longe, correção com lente divergente. Hipermetropia: dificuldade para perto, correção com lente convergente. O grau da lente é medido em dioptrias, D = 1/f, com f em metros.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma pessoa míope tem ponto remoto a 50 cm. Qual é a distância focal da lente que corrige sua visão para o infinito?</h3><ol><li>A lente deve formar, do objeto no infinito, imagem virtual no ponto remoto.</li><li>p = infinito → 1/p = 0.</li><li>1/f = 1/p′ = 1/(−0,5 m) → f = −0,5 m.</li></ol><p>A lente é divergente, com f = −0,5 m, ou seja, −2 dioptrias. O sinal negativo indica lente divergente.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Por que uma pessoa com presbiopia precisa afastar o livro para ler?</h3><ol><li>O cristalino perde elasticidade e acomoda menos.</li><li>O ponto próximo se afasta.</li><li>Para enxergar nítido, ela aumenta a distância do objeto.</li></ol><p>Afastar o livro compensa a menor capacidade de acomodação. Lentes convergentes aproximam novamente o ponto próximo a uma distância confortável.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>O olho forma imagem real e invertida na retina. O cristalino acomoda o foco. Miopia: lente divergente; hipermetropia e presbiopia: lente convergente. Grau em dioptrias: D = 1/f.</p></section>`,
    review: `<h2>Revisão · óptica da visão</h2><ul><li>Córnea e cristalino focam a luz na retina.</li><li>Acomodação ajusta a distância focal.</li><li>Ponto próximo normal: cerca de 25 cm.</li><li>Miopia corrigida com lente divergente.</li><li>Hipermetropia corrigida com lente convergente.</li></ul><p><strong>Teste rápido:</strong> ponto remoto de 50 cm → lente de −2 dioptrias.</p>`,
    questions: [
      {question:'A imagem formada na retina é:',options:['Virtual e direita.','Real e invertida.','Virtual e invertida.','Real e direita.','Inexistente.'],answer:1,explanation:'O sistema córnea-cristalino forma uma imagem real, invertida e menor na retina, interpretada pelo cérebro.'},
      {question:'A miopia é corrigida com lentes:',options:['Convergentes.','Divergentes.','Cilíndricas sempre.','Bifocais sempre.','Sem grau.'],answer:1,explanation:'Na miopia, a imagem se forma antes da retina. A lente divergente afasta o foco para a retina.'},
      {question:'A hipermetropia é corrigida com lentes:',options:['Divergentes.','Convergentes.','Planas.','Escuras.','Polarizadas.'],answer:1,explanation:'Na hipermetropia, o foco se formaria atrás da retina. A lente convergente antecipa a convergência dos raios.'},
      {question:'Uma lente de distância focal −0,5 m tem vergência de:',options:['−0,5 dioptria','−2 dioptrias','0,5 dioptria','2 dioptrias','50 dioptrias'],answer:1,explanation:'D = 1/f = 1/(−0,5) = −2 dioptrias. O sinal negativo indica lente divergente.'},
      {question:'O cristalino ajusta o foco em objetos a diferentes distâncias por meio de:',options:['Mudança do tamanho da retina.','Acomodação, alterando sua curvatura.','Movimento da pupila.','Alteração da cor da íris.','Mudança da pressão ocular.'],answer:1,explanation:'Na acomodação, os músculos ciliares alteram a curvatura do cristalino, mudando sua distância focal.'}
    ]
  },
  'fisica::Ondas e Óptica::Princípios da Óptica Geométrica': {
    intro: 'Sombras, câmeras escuras e eclipses são explicados pela propagação retilínea da luz. Aprenda os princípios da óptica geométrica e a diferença entre sombra e penumbra.',
    article: `
      <section id="retilinear"><h2>Propagação retilínea</h2>
      <p>Em meios homogêneos e transparentes, a luz se propaga em linha reta. Esse é o princípio da propagação retilínea, que permite representar a luz por raios. A formação de sombras bem definidas é uma consequência direta dele.</p>
      <p>Quando a luz encontra um obstáculo opaco, forma uma região de sombra. Se a fonte é extensa, aparecem também regiões de penumbra, parcialmente iluminadas. Fontes pontuais produzem apenas sombra.</p>
      <figure class="visual-block"><figcaption>Princípios da óptica geométrica</figcaption><p>Propagação retilínea em meio homogêneo</p><p>Independência dos raios</p><p>Reversibilidade dos caminhos</p><p>Fonte extensa: sombra e penumbra</p></figure></section>
      <section id="independencia"><h2>Independência e reversibilidade</h2>
      <p>Os raios de luz se cruzam sem se perturbar: cada um segue seu caminho como se os outros não existissem. Isso é o princípio da independência dos raios, que permite analisar sistemas ópticos com muitos feixes.</p>
      <p>A reversibilidade diz que, se um raio vai de A para B, o caminho inverso de B para A é possível. Esse princípio é usado para traçar imagens em espelhos e lentes e para entender reflexão e refração.</p></section>
      <section id="sombras"><h2>Sombras e eclipses</h2>
      <p>Uma câmera escura (orifício pequeno) forma imagem invertida porque os raios que passam pelo furo seguem em linha reta: o raio do topo do objeto chega à parte inferior da tela, e vice-versa. O tamanho da imagem depende das distâncias.</p>
      <p>Nos eclipses, a sombra da Lua ou da Terra define as regiões de totalidade e parcialidade. No eclipse solar, a Lua fica entre o Sol e a Terra; no lunar, a Terra fica entre o Sol e a Lua.</p>
      <div class="lesson-note"><strong>Penumbra exige fonte extensa</strong><p>Com uma fonte pontual, só existe sombra. A penumbra aparece quando a fonte tem dimensões apreciáveis, pois parte dela ilumina a região que outra parte não ilumina.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma pessoa de 1,8 m está a 4 m de uma fonte pontual e projeta sombra a 6 m da fonte. Qual é a altura da sombra em uma parede?</h3><ol><li>Semelhança de triângulos: h/H = d<sub>parede</sub>/d<sub>pessoa</sub>.</li><li>h/1,8 = 6/4.</li><li>h = 1,8 × 1,5 = 2,7 m.</li></ol><p>A sombra tem 2,7 m. A relação é proporcional às distâncias à fonte, pois os raios seguem linhas retas.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Por que a imagem em uma câmera escura é invertida?</h3><ol><li>Os raios passam por um orifício muito pequeno.</li><li>Cada ponto do objeto envia um raio retilíneo.</li><li>O raio do topo chega embaixo e o de baixo chega ao topo.</li></ol><p>A propagação retilínea explica a inversão. A imagem é real e pode ser projetada em uma tela no fundo da câmera.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>A luz se propaga em linha reta em meios homogêneos. Raios são independentes e reversíveis. Fonte pontual gera sombra; fonte extensa gera sombra e penumbra. Câmera escura forma imagem invertida por semelhança de triângulos.</p></section>`,
    review: `<h2>Revisão · óptica geométrica</h2><ul><li>Propagação retilínea em meios homogêneos.</li><li>Independência dos raios.</li><li>Reversibilidade dos caminhos.</li><li>Fonte extensa: sombra e penumbra.</li><li>Câmera escura: imagem real e invertida.</li></ul><p><strong>Teste rápido:</strong> pessoa de 1,8 m a 4 m, parede a 6 m → sombra de 2,7 m.</p>`,
    questions: [
      {question:'O princípio da propagação retilínea afirma que, em meios homogêneos, a luz:',options:['Sempre curva.','Propaga-se em linha reta.','Não se propaga.','Muda de cor.','Viaja instantaneamente.'],answer:1,explanation:'Em meios homogêneos e transparentes, a luz segue linhas retas, o que permite representá-la por raios.'},
      {question:'A penumbra aparece quando a fonte de luz é:',options:['Pontual.','Extensa.','Monocromática.','Laser.','Invisível.'],answer:1,explanation:'Com fonte extensa, parte dela ilumina regiões que outra parte não ilumina, criando penumbra além da sombra.'},
      {question:'A imagem formada em uma câmera escura é:',options:['Virtual e direita.','Real e invertida.','Virtual e invertida.','Real e direita.','Sempre colorida.'],answer:1,explanation:'Os raios passam pelo orifício em linha reta e se cruzam, formando imagem real e invertida no fundo.'},
      {question:'Dois raios de luz que se cruzam:',options:['Desviam um ao outro.','Seguem seus caminhos independentemente.','Anulam-se.','Mudam de cor.','Param no cruzamento.'],answer:1,explanation:'Pelo princípio da independência, os raios se cruzam sem se perturbar, cada um mantendo sua trajetória.'},
      {question:'Um eclipse solar ocorre quando:',options:['A Terra fica entre o Sol e a Lua.','A Lua fica entre o Sol e a Terra.','O Sol fica entre a Terra e a Lua.','A Lua e a Terra se afastam.','A luz do Sol é polarizada.'],answer:1,explanation:'No eclipse solar, a Lua se posiciona entre o Sol e a Terra e projeta sua sombra sobre parte do planeta.'}
    ]
  },
  'fisica::Ondas e Óptica::Reflexão da Luz': {
    intro: 'Espelhos planos formam imagens virtuais simétricas. Aprenda as leis da reflexão, as propriedades da imagem e como calcular o desvio de um raio ao girar o espelho.',
    article: `
      <section id="leis"><h2>Leis da reflexão</h2>
      <p>Quando a luz incide em uma superfície, o raio refletido permanece no plano de incidência. O ângulo de incidência, medido em relação à normal, é igual ao ângulo de reflexão: i = r. Essas são as duas leis da reflexão.</p>
      <p>Na reflexão especular, a superfície é lisa e os raios refletidos mantêm a organização, formando imagens. Na difusa, a superfície é irregular e a luz se espalha em várias direções, o que permite ver objetos comuns de qualquer posição.</p>
      <figure class="visual-block"><figcaption>Reflexão</figcaption><p>i = r (em relação à normal)</p><p>Espelho plano: imagem virtual, direita e do mesmo tamanho</p><p>Distância objeto = distância imagem</p><p>Girar o espelho em θ desvia o raio em 2θ</p></figure></section>
      <section id="espelho-plano"><h2>Espelho plano</h2>
      <p>A imagem formada por um espelho plano é virtual, pois os raios refletidos parecem vir de trás do espelho. Ela tem o mesmo tamanho do objeto, está à mesma distância atrás do espelho e é simétrica em relação ao plano.</p>
      <p>A imagem é direita em relação ao espelho, mas há inversão na direção perpendicular a ele: a mão direita aparece como esquerda. O campo de visão depende do tamanho do espelho e da posição do observador.</p></section>
      <section id="rotacao"><h2>Rotação do espelho</h2>
      <p>Se um espelho plano gira de um ângulo θ, mantendo fixo o raio incidente, o raio refletido gira 2θ. Essa relação é usada em instrumentos de medida ópticos, como o galvanômetro de espelho.</p>
      <p>Dois espelhos planos formando um ângulo α entre si produzem um número de imagens dado por 360°/α − 1, quando a divisão é exata. É a base dos caleidoscópios.</p>
      <div class="lesson-note"><strong>Imagem virtual não pode ser projetada</strong><p>Em um espelho plano, os raios não passam realmente atrás do espelho. A imagem é uma construção geométrica: se colocarmos uma tela atrás do espelho, nada aparece nela.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um raio incide em um espelho plano com ângulo de 30° em relação à normal. Qual é o ângulo entre o raio incidente e o refletido?</h3><ol><li>O ângulo de reflexão também é 30°.</li><li>Os dois raios ficam em lados opostos da normal.</li><li>Ângulo entre eles: 30° + 30° = 60°.</li></ol><p>O ângulo entre os raios é 60°. Se o raio incidisse rasante, com 90° em relação à normal, seria refletido de volta pela mesma direção.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um espelho gira 10°. Quanto gira o raio refletido?</h3><ol><li>A normal gira 10°.</li><li>O ângulo de incidência muda 10°.</li><li>O raio refletido gira 20°.</li></ol><p>O desvio é o dobro da rotação do espelho. Essa amplificação é útil em instrumentos de precisão.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>i = r em relação à normal. Espelho plano: imagem virtual, direita, do mesmo tamanho e simétrica. Girar o espelho em θ desvia o raio em 2θ. Reflexão difusa permite ver objetos comuns.</p></section>`,
    review: `<h2>Revisão · reflexão</h2><ul><li>Ângulo de incidência igual ao de reflexão.</li><li>Espelho plano: imagem virtual e simétrica.</li><li>Imagem do mesmo tamanho do objeto.</li><li>Rotação do espelho em θ → desvio de 2θ.</li><li>Reflexão difusa espalha a luz.</li></ul><p><strong>Teste rápido:</strong> incidência de 30° → ângulo entre raios de 60°.</p>`,
    questions: [
      {question:'Na reflexão, o ângulo de incidência é medido em relação:',options:['À superfície do espelho.','À normal à superfície.','Ao raio refletido.','Ao plano horizontal.','Ao eixo do espelho.'],answer:1,explanation:'Os ângulos são medidos em relação à normal, e a lei da reflexão estabelece i = r.'},
      {question:'A imagem formada por um espelho plano é:',options:['Real e invertida.','Virtual, direita e do mesmo tamanho.','Real e maior.','Virtual e menor.','Inexistente.'],answer:1,explanation:'Os raios refletidos parecem vir de trás do espelho. A imagem é virtual, direita e do mesmo tamanho, à mesma distância do espelho.'},
      {question:'Um raio incide a 30° da normal em um espelho plano. O ângulo entre o raio incidente e o refletido é:',options:['30°','60°','90°','120°','150°'],answer:1,explanation:'O raio refletido também forma 30° com a normal, do outro lado. O ângulo entre os dois é 30° + 30° = 60°.'},
      {question:'Se um espelho plano gira 10°, o raio refletido gira:',options:['5°','10°','20°','30°','40°'],answer:2,explanation:'A rotação do espelho desloca a normal em 10°, alterando a incidência e a reflexão. O desvio total é 2θ = 20°.'},
      {question:'A reflexão difusa ocorre em superfícies:',options:['Perfeitamente lisas.','Irregulares, espalhando a luz em várias direções.','Transparentes.','Opacas e lisas.','Metálicas polidas.'],answer:1,explanation:'Superfícies irregulares refletem a luz em direções variadas. É o que permite ver a maioria dos objetos de diferentes posições.'}
    ]
  },
  'fisica::Ondas e Óptica::Espelhos Esféricos': {
    intro: 'Espelhos côncavos e convexos formam imagens diferentes conforme a posição do objeto. Aprenda a usar a equação dos espelhos, o foco e o aumento.',
    article: `
      <section id="tipos"><h2>Espelhos côncavos e convexos</h2>
      <p>Um espelho esférico côncavo tem a superfície refletora voltada para o centro da esfera. Ele converge os raios paralelos para o foco. O espelho convexo tem a superfície refletora voltada para fora e diverge os raios; seu foco é virtual.</p>
      <p>O raio de curvatura R e a distância focal f se relacionam por f = R/2. O foco do côncavo fica à frente do espelho; o do convexo, atrás, com sinal negativo na convenção usual.</p>
      <figure class="visual-block"><figcaption>Espelhos esféricos</figcaption><p>f = R ÷ 2</p><p>1/f = 1/p + 1/p′</p><p>Aumento: m = −p′ ÷ p = i ÷ o</p><p>Côncavo: f positivo</p><p>Convexo: f negativo</p></figure></section>
      <section id="imagens"><h2>Formação de imagens</h2>
      <p>No espelho côncavo, a imagem depende da posição do objeto. Além do centro de curvatura, a imagem é real, invertida e menor. Entre o centro e o foco, é real, invertida e maior. Entre o foco e o espelho, é virtual, direita e maior.</p>
      <p>No espelho convexo, a imagem é sempre virtual, direita e menor, independentemente da posição do objeto. Por isso ele é usado em retrovisores e em saídas de garagem, pois amplia o campo de visão.</p></section>
      <section id="equacao"><h2>Equação dos espelhos</h2>
      <p>A equação 1/f = 1/p + 1/p′ relaciona a distância focal, a distância do objeto ao espelho (p) e a distância da imagem (p′). Sinais: p é positivo para objetos reais; p′ é positivo para imagens reais e negativo para virtuais; f é positivo no côncavo e negativo no convexo.</p>
      <p>O aumento linear é m = −p′/p = i/o, em que i é a altura da imagem e o é a altura do objeto. Se m é negativo, a imagem é invertida; se positivo, é direita.</p>
      <div class="lesson-note"><strong>Convenção de sinais</strong><p>Manter a convenção é essencial. No espelho côncavo, f é positivo; no convexo, negativo. Imagem real tem p′ positivo; virtual, negativo. O sinal de m indica a orientação.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um objeto está a 30 cm de um espelho côncavo de raio 20 cm. Onde se forma a imagem?</h3><ol><li>f = R/2 = 10 cm.</li><li>1/10 = 1/30 + 1/p′.</li><li>1/p′ = 1/10 − 1/30 = 2/30 → p′ = 15 cm.</li></ol><p>A imagem é real, a 15 cm do espelho. O aumento é m = −15/30 = −0,5: invertida e com metade do tamanho.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um objeto está a 5 cm do mesmo espelho côncavo (f = 10 cm). Onde se forma a imagem?</h3><ol><li>1/10 = 1/5 + 1/p′.</li><li>1/p′ = 1/10 − 1/5 = −1/10.</li><li>p′ = −10 cm.</li></ol><p>A imagem é virtual, a 10 cm atrás do espelho. O aumento é m = −(−10)/5 = +2: direita e duas vezes maior. É o caso do espelho de maquiagem.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>f = R/2. 1/f = 1/p + 1/p′. m = −p′/p. Côncavo: imagens reais ou virtuais conforme a posição. Convexo: sempre virtual, direita e menor. Cuide dos sinais.</p></section>`,
    review: `<h2>Revisão · espelhos esféricos</h2><ul><li>f = R/2.</li><li>1/f = 1/p + 1/p′.</li><li>m = −p′/p.</li><li>Côncavo: pode formar imagem real ou virtual.</li><li>Convexo: sempre virtual, direita e menor.</li></ul><p><strong>Teste rápido:</strong> côncavo R = 20 cm, objeto a 30 cm → imagem a 15 cm.</p>`,
    questions: [
      {question:'A distância focal de um espelho esférico de raio 20 cm é:',options:['5 cm','10 cm','20 cm','40 cm','80 cm'],answer:1,explanation:'f = R/2 = 20/2 = 10 cm. O foco fica a meio caminho entre o vértice e o centro de curvatura.'},
      {question:'Um objeto está a 30 cm de um espelho côncavo de f = 10 cm. A imagem se forma a:',options:['7,5 cm','10 cm','15 cm','30 cm','60 cm'],answer:2,explanation:'1/10 = 1/30 + 1/p′ → 1/p′ = 2/30 → p′ = 15 cm. A imagem é real e invertida.'},
      {question:'No caso anterior, o aumento é:',options:['−2','−0,5','+0,5','+2','−1'],answer:1,explanation:'m = −p′/p = −15/30 = −0,5. O sinal negativo indica imagem invertida e o módulo 0,5, menor que o objeto.'},
      {question:'Um espelho convexo forma sempre imagem:',options:['Real, direita e maior.','Virtual, direita e menor.','Real, invertida e menor.','Virtual, invertida e maior.','Real e do mesmo tamanho.'],answer:1,explanation:'O foco do convexo é virtual e negativo. A imagem é sempre virtual, direita e menor, o que amplia o campo de visão.'},
      {question:'Um objeto a 5 cm de um espelho côncavo de f = 10 cm produz imagem:',options:['Real a 10 cm.','Virtual a 10 cm.','Real a 5 cm.','Virtual a 5 cm.','No infinito.'],answer:1,explanation:'1/10 = 1/5 + 1/p′ → 1/p′ = −1/10 → p′ = −10 cm. A imagem é virtual, direita e ampliada.'}
    ]
  },
  'fisica::Ondas e Óptica::Refração da Luz': {
    intro: 'A luz muda de direção ao passar entre meios com índices diferentes. Aprenda a lei de Snell, o índice de refração e a reflexão total interna.',
    article: `
      <section id="snell"><h2>Lei de Snell-Descartes</h2>
      <p>Ao passar de um meio para outro, a luz muda de velocidade e sofre refração. A lei de Snell relaciona os ângulos: n<sub>1</sub>·sen θ<sub>1</sub> = n<sub>2</sub>·sen θ<sub>2</sub>, com ângulos medidos em relação à normal.</p>
      <p>Se a luz passa para um meio mais refringente (n maior), ela se aproxima da normal e fica mais lenta. Se passa para um meio menos refringente, se afasta da normal e acelera. A frequência não muda.</p>
      <figure class="visual-block"><figcaption>Refração</figcaption><p>n<sub>1</sub>·sen θ<sub>1</sub> = n<sub>2</sub>·sen θ<sub>2</sub></p><p>n = c ÷ v</p><p>Mais refringente: aproxima da normal</p><p>Reflexão total: sen θ<sub>c</sub> = n<sub>2</sub> ÷ n<sub>1</sub></p></figure></section>
      <section id="indice"><h2>Índice de refração</h2>
      <p>O índice de refração absoluto é n = c/v, sempre maior ou igual a 1. O ar tem n ≈ 1,0; a água, ≈ 1,33; o vidro comum, ≈ 1,5; o diamante, ≈ 2,4. Quanto maior n, mais a luz desacelera e mais desvia.</p>
      <p>O desvio depende da cor, pois n varia com a frequência. É a dispersão, que separa a luz branca em um prisma. O violeta desvia mais que o vermelho no vidro.</p></section>
      <section id="total"><h2>Reflexão total interna</h2>
      <p>Quando a luz tenta passar de um meio mais refringente para um menos refringente, com ângulo de incidência suficientemente grande, ela não consegue refratar e é totalmente refletida. O ângulo limite é dado por sen θ<sub>c</sub> = n<sub>2</sub>/n<sub>1</sub>.</p>
      <p>Para vidro (n = 1,5) e ar (n = 1,0), o ângulo limite é cerca de 41,8°. A reflexão total é a base das fibras ópticas, que conduzem luz por longas distâncias com poucas perdas.</p>
      <div class="lesson-note"><strong>Refração não é reflexão</strong><p>Na refração, parte da luz entra no novo meio e parte pode ser refletida. Na reflexão total, não há luz refratada: toda a luz volta ao meio inicial. Isso só ocorre do mais refringente para o menos refringente.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um raio passa do ar (n = 1,0) para o vidro (n = 1,5) com incidência de 45°. Qual é o ângulo de refração?</h3><ol><li>1,0 × sen 45° = 1,5 × sen θ<sub>2</sub>.</li><li>0,707 = 1,5 × sen θ<sub>2</sub> → sen θ<sub>2</sub> ≈ 0,471.</li><li>θ<sub>2</sub> ≈ 28°.</li></ol><p>O raio se aproxima da normal, pois entrou em um meio mais refringente. A velocidade da luz no vidro é c/1,5.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Qual é o ângulo limite para a luz passar do vidro (n = 1,5) para o ar?</h3><ol><li>sen θ<sub>c</sub> = n<sub>ar</sub>/n<sub>vidro</sub>.</li><li>sen θ<sub>c</sub> = 1,0/1,5 ≈ 0,667.</li><li>θ<sub>c</sub> ≈ 41,8°.</li></ol><p>Acima de 41,8°, a luz não sai do vidro: sofre reflexão total. É o que mantém a luz confinada em uma fibra óptica.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>n<sub>1</sub>sen θ<sub>1</sub> = n<sub>2</sub>sen θ<sub>2</sub>. n = c/v. Do menos para o mais refringente, aproxima-se da normal. Reflexão total: sen θ<sub>c</sub> = n<sub>2</sub>/n<sub>1</sub>, do mais para o menos refringente.</p></section>`,
    review: `<h2>Revisão · refração</h2><ul><li>Lei de Snell: n<sub>1</sub>sen θ<sub>1</sub> = n<sub>2</sub>sen θ<sub>2</sub>.</li><li>n = c/v, maior que 1 em meios materiais.</li><li>Mais refringente: aproxima da normal.</li><li>Reflexão total: sen θ<sub>c</sub> = n<sub>2</sub>/n<sub>1</sub>.</li><li>Fibra óptica usa reflexão total.</li></ul><p><strong>Teste rápido:</strong> vidro para ar → θ<sub>c</sub> ≈ 41,8°.</p>`,
    questions: [
      {question:'A lei de Snell-Descartes é expressa por:',options:['n1·sen θ1 = n2·sen θ2','n1·cos θ1 = n2·cos θ2','n1·θ1 = n2·θ2','n1 + θ1 = n2 + θ2','n1·sen θ2 = n2·sen θ1'],answer:0,explanation:'A lei relaciona os índices e os senos dos ângulos com a normal: n1 sen θ1 = n2 sen θ2.'},
      {question:'Um raio passa do ar para o vidro. Em relação à normal, o raio refratado:',options:['Afasta-se.','Aproxima-se.','Não muda de direção.','Reflete totalmente.','Volta pelo mesmo caminho.'],answer:1,explanation:'O vidro é mais refringente que o ar. A luz desacelera e se aproxima da normal.'},
      {question:'O índice de refração absoluto de um meio é:',options:['n = v/c','n = c/v','n = c·v','n = v²/c','n = c²/v'],answer:1,explanation:'n = c/v. Como v é menor no meio, n é maior que 1.'},
      {question:'O ângulo limite para o vidro (n = 1,5) em relação ao ar é aproximadamente:',options:['30°','41,8°','48,6°','60°','90°'],answer:1,explanation:'sen θc = 1,0/1,5 ≈ 0,667, o que corresponde a cerca de 41,8°. Acima disso, há reflexão total.'},
      {question:'A reflexão total interna só ocorre quando a luz passa:',options:['Do menos para o mais refringente.','Do mais para o menos refringente.','Entre meios de mesmo índice.','No vácuo.','Por um espelho plano.'],answer:1,explanation:'É necessário que a luz tente sair de um meio mais refringente para um menos refringente, com ângulo acima do limite.'}
    ]
  },
  'fisica::Ondas e Óptica::Lentes Esféricas': {
    intro: 'Lentes convergentes e divergentes controlam a direção dos raios. Aprenda a equação das lentes, a formação de imagens e o conceito de dioptria.',
    article: `
      <section id="tipos"><h2>Lentes convergentes e divergentes</h2>
      <p>Lentes convergentes são mais espessas no centro e concentram os raios paralelos no foco real. Lentes divergentes são mais finas no centro e espalham os raios; seu foco é virtual.</p>
      <p>A distância focal f é positiva para lentes convergentes e negativa para divergentes. A vergência, ou grau, é D = 1/f, em dioptrias (di), com f em metros.</p>
      <figure class="visual-block"><figcaption>Lentes esféricas</figcaption><p>1/f = 1/p + 1/p′</p><p>m = −p′ ÷ p</p><p>D = 1 ÷ f (dioptrias)</p><p>Convergente: f positivo</p><p>Divergente: f negativo</p></figure></section>
      <section id="imagens"><h2>Formação de imagens</h2>
      <p>Na lente convergente, a imagem depende da posição do objeto. Além do dobro da distância focal, é real, invertida e menor. Entre o dobro e o foco, é real, invertida e maior. Entre o foco e a lente, é virtual, direita e maior, como em uma lupa.</p>
      <p>Na lente divergente, a imagem é sempre virtual, direita e menor. Por isso ela é usada em óculos para miopia e em algumas lunetas.</p></section>
      <section id="equacao"><h2>Equação das lentes</h2>
      <p>A equação 1/f = 1/p + 1/p′ é semelhante à dos espelhos, com a mesma convenção de sinais: p positivo para objeto real, p′ positivo para imagem real e negativo para virtual, f positivo para convergente e negativo para divergente.</p>
      <p>O aumento é m = −p′/p. Se o módulo é maior que 1, a imagem é ampliada; se menor, reduzida. O sinal indica se é direita ou invertida.</p>
      <div class="lesson-note"><strong>Lentes justapostas</strong><p>Para lentes finas em contato, as vergências se somam: D = D<sub>1</sub> + D<sub>2</sub>, ou 1/f = 1/f<sub>1</sub> + 1/f<sub>2</sub>. É assim que se combinam graus de lentes em óculos.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um objeto está a 30 cm de uma lente convergente de f = 10 cm. Onde se forma a imagem?</h3><ol><li>1/10 = 1/30 + 1/p′.</li><li>1/p′ = 1/10 − 1/30 = 2/30.</li><li>p′ = 15 cm.</li></ol><p>A imagem é real, a 15 cm da lente, com aumento m = −15/30 = −0,5: invertida e menor. É o caso de uma câmera fotográfica.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um objeto está a 5 cm da mesma lente (f = 10 cm). Onde se forma a imagem?</h3><ol><li>1/10 = 1/5 + 1/p′.</li><li>1/p′ = 1/10 − 1/5 = −1/10.</li><li>p′ = −10 cm.</li></ol><p>A imagem é virtual, a 10 cm do mesmo lado do objeto, com aumento +2. É o funcionamento da lupa: imagem direita e ampliada.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>1/f = 1/p + 1/p′ e m = −p′/p. Convergente: f positivo, imagens reais ou virtuais. Divergente: f negativo, imagem sempre virtual, direita e menor. D = 1/f em dioptrias.</p></section>`,
    review: `<h2>Revisão · lentes</h2><ul><li>1/f = 1/p + 1/p′.</li><li>m = −p′/p.</li><li>Convergente: f positivo.</li><li>Divergente: f negativo e imagem virtual.</li><li>D = 1/f, em dioptrias.</li></ul><p><strong>Teste rápido:</strong> convergente f = 10 cm, objeto a 30 cm → imagem a 15 cm.</p>`,
    questions: [
      {question:'Uma lente convergente tem distância focal:',options:['Negativa.','Positiva.','Nula.','Infinita.','Igual ao objeto.'],answer:1,explanation:'Por convenção, a lente convergente tem f positivo e a divergente tem f negativo.'},
      {question:'Um objeto está a 30 cm de uma lente convergente de f = 10 cm. A imagem se forma a:',options:['7,5 cm','10 cm','15 cm','30 cm','60 cm'],answer:2,explanation:'1/10 = 1/30 + 1/p′ → 1/p′ = 2/30 → p′ = 15 cm. A imagem é real e invertida.'},
      {question:'No caso anterior, a imagem é:',options:['Real, direita e maior.','Real, invertida e menor.','Virtual, direita e maior.','Virtual, invertida e menor.','Real e do mesmo tamanho.'],answer:1,explanation:'p′ positivo indica imagem real; m = −15/30 = −0,5, negativo e menor que 1, indica invertida e reduzida.'},
      {question:'A vergência de uma lente de distância focal 0,5 m é:',options:['0,5 di','1 di','2 di','5 di','50 di'],answer:2,explanation:'D = 1/f = 1/0,5 = 2 dioptrias. A vergência é o inverso da distância focal em metros.'},
      {question:'Uma lente divergente forma, de um objeto real, imagem:',options:['Real e invertida.','Virtual, direita e menor.','Virtual, invertida e maior.','Real, direita e maior.','No infinito.'],answer:1,explanation:'A lente divergente tem f negativo; a imagem é sempre virtual, direita e menor, independentemente da posição do objeto.'}
    ]
  },
  'fisica::Ondas e Óptica::Instrumentos Ópticos': {
    intro: 'Lentes e espelhos combinados ampliam a visão e registram imagens. Entenda câmera, lupa, microscópio, luneta e os princípios de aumento e formação de imagem.',
    article: `
      <section id="camera"><h2>Câmera fotográfica</h2>
      <p>Uma câmera usa uma lente convergente para formar imagem real e invertida no sensor ou filme. A distância entre lente e sensor é ajustada para focalizar objetos a diferentes distâncias, ou a lente muda de distância focal em sistemas com zoom.</p>
      <p>O diafragma controla a quantidade de luz, como a pupila do olho. A abertura menor aumenta a profundidade de campo, mantendo mais objetos nítidos; a abertura maior deixa entrar mais luz e reduz a profundidade de campo.</p>
      <figure class="visual-block"><figcaption>Instrumentos ópticos</figcaption><p>Câmera: imagem real e invertida</p><p>Lupa: objeto dentro do foco, imagem virtual e ampliada</p><p>Microscópio: duas lentes convergentes</p><p>Luneta: objetiva e ocular</p><p>Aumento da lupa: 25 cm ÷ f</p></figure></section>
      <section id="lupa"><h2>Lupa e microscópio</h2>
      <p>A lupa é uma lente convergente com o objeto posicionado entre o foco e a lente. A imagem é virtual, direita e maior. O aumento angular é aproximadamente 25 cm/f, com f em centímetros.</p>
      <p>O microscópio composto usa duas lentes convergentes: a objetiva forma uma imagem real e ampliada, que serve de objeto para a ocular, que forma a imagem final virtual e ainda maior. O aumento total é o produto dos aumentos das lentes.</p></section>
      <section id="luneta"><h2>Luneta e telescópio</h2>
      <p>A luneta também usa objetiva e ocular. A objetiva forma imagem real de um objeto distante; a ocular amplia essa imagem. O aumento depende da razão entre as distâncias focais da objetiva e da ocular.</p>
      <p>Telescópios refletores usam espelhos em vez de lentes, evitando aberrações cromáticas e permitindo aberturas maiores. O Hubble e o James Webb são exemplos de telescópios espaciais que observam sem a interferência da atmosfera.</p>
      <div class="lesson-note"><strong>Aumento não é resolução</strong><p>Ampliar a imagem não garante ver mais detalhes. A resolução depende da abertura do instrumento e do comprimento de onda da luz. Por isso telescópios grandes enxergam detalhes que uma lupa gigante não veria.</p></div></section>
      <section id="aplicacao"><h2>Aplicação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma lupa tem distância focal 5 cm. Qual é o aumento angular aproximado?</h3><ol><li>Aumento ≈ 25 cm ÷ f.</li><li>Aumento ≈ 25 ÷ 5.</li><li>Aumento ≈ 5 vezes.</li></ol><p>A imagem parece cinco vezes maior. Para aumentar mais, usa-se lente de menor distância focal ou um microscópio composto.</p></div>
      <div class="worked-example"><span>Exemplo resolvido 02</span><h3>Um microscópio tem objetiva com aumento 40 e ocular com aumento 10. Qual é o aumento total?</h3><ol><li>O aumento total é o produto dos aumentos.</li><li>A = 40 × 10.</li><li>A = 400 vezes.</li></ol><p>A imagem final é 400 vezes maior que o objeto. Um microscópio óptico típico chega a cerca de 1 000 vezes, limitado pela difração.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Câmera forma imagem real e invertida. Lupa: objeto dentro do foco e aumento ≈ 25/f. Microscópio e luneta combinam objetiva e ocular. O aumento total de um microscópio é o produto dos aumentos.</p></section>`,
    review: `<h2>Revisão · instrumentos ópticos</h2><ul><li>Câmera: lente convergente, imagem real e invertida.</li><li>Lupa: imagem virtual, direita e maior.</li><li>Aumento da lupa ≈ 25 cm/f.</li><li>Microscópio: objetiva e ocular.</li><li>Aumento total = produto dos aumentos.</li></ul><p><strong>Teste rápido:</strong> objetiva 40× e ocular 10× → 400×.</p>`,
    questions: [
      {question:'A imagem formada no sensor de uma câmera fotográfica é:',options:['Virtual e direita.','Real e invertida.','Virtual e invertida.','Real e direita.','Sempre ampliada.'],answer:1,explanation:'A lente convergente da câmera forma imagem real e invertida no sensor, que registra a cena.'},
      {question:'Para usar uma lente convergente como lupa, o objeto deve ficar:',options:['Além do dobro da distância focal.','Entre o foco e a lente.','Exatamente no foco.','No infinito.','Atrás da lente.'],answer:1,explanation:'Com o objeto entre o foco e a lente, a imagem é virtual, direita e maior, funcionando como lupa.'},
      {question:'Uma lupa de f = 5 cm tem aumento angular aproximado de:',options:['2 vezes','5 vezes','10 vezes','25 vezes','50 vezes'],answer:1,explanation:'Aumento ≈ 25/f = 25/5 = 5. Quanto menor a distância focal, maior o aumento.'},
      {question:'Um microscópio com objetiva de 40× e ocular de 10× tem aumento total de:',options:['4 vezes','50 vezes','400 vezes','1 000 vezes','4 000 vezes'],answer:2,explanation:'O aumento total é o produto: 40 × 10 = 400. As duas lentes ampliam sucessivamente a imagem.'},
      {question:'Telescópios refletores usam espelhos em vez de lentes porque:',options:['São mais baratos sempre.','Evitam aberrações cromáticas e permitem aberturas maiores.','Não precisam de focalização.','Ampliam menos.','Só funcionam no espaço.'],answer:1,explanation:'Espelhos não dispersam a luz como lentes, evitando aberração cromática, e podem ser construídos com grandes diâmetros.'}
    ]
  }
};
