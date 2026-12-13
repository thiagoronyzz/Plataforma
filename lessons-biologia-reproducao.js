// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaReproducao = {
  'biologia::Reprodução e Embriologia::Tipos de Reprodução': {
    intro: 'Reproduzir é garantir descendentes. A opção assexuada aposta em quantidade e velocidade; a sexuada investe em variabilidade genética.',
    article: `
      <section id="assexuada"><h2>Reprodução assexuada</h2>
      <p>Na reprodução assexuada, um só indivíduo gera descendentes geneticamente idênticos, por mitose. Não há encontro de gametas, o que torna o processo rápido e independente de parceiro.</p>
      <p>Formas comuns incluem divisão binária em bactérias e protozoários, brotamento em hidras e leveduras, fragmentação em planárias e estrelas-do-mar, esporulação em fungos e propagação vegetativa em plantas.</p>
      <p>A vantagem é a colonização rápida de ambientes favoráveis. A desvantagem é a uniformidade: se o ambiente muda ou surge um patógeno adaptado, toda a população pode ser atingida.</p>
      <figure class="visual-block"><figcaption>Comparando</figcaption><p>Assexuada: rápida, sem parceiro, clones</p><p>Sexuada: lenta, exige parceiro, variabilidade</p><p>Partenogênese: óvulo sem fecundação</p><p>Conjugação: troca de material genético</p></figure></section>
      <section id="sexuada"><h2>Reprodução sexuada</h2>
      <p>Envolve gametas haploides produzidos por meiose e a fusão de dois deles, formando um zigoto diploide. A meiose gera recombinação e a fecundação combina genomas distintos.</p>
      <p>A variabilidade resultante é matéria-prima da seleção natural, o que explica a predominância da reprodução sexuada em ambientes instáveis. O custo é energético: buscar parceiro, produzir gametas e cuidar da prole.</p>
      <p>Há organismos hermafroditas, que produzem gametas dos dois sexos e podem se autofecundar ou cruzar com outro indivíduo. A autofecundação é vantajosa na ausência de parceiros, mas reduz a variabilidade.</p>
      <div class="lesson-note"><strong>Bactérias também trocam genes</strong><p>Conjugação, transformação e transdução não são reprodução, pois não geram novos indivíduos. São mecanismos de transferência de material genético, que aumentam a variabilidade em organismos assexuados.</p></div></section>
      <section id="partenogênese"><h2>Partenogênese e casos especiais</h2>
      <p>Na partenogênese, o óvulo se desenvolve sem fecundação. Ocorre em abelhas, pulgões, alguns lagartos e peixes. Nas abelhas, a rainha fecunda alguns ovos, que geram fêmeas diploides, e deixa outros sem fecundação, que geram zangões haploides.</p>
      <p>Quando a meiose não ocorre, o descendente é clone da mãe; quando ocorre e há duplicação cromossômica, o descendente é homozigoto. Isso explica a produção de linhagens uniformes em algumas espécies.</p>
      <p>Alguns grupos alternam fases sexuadas e assexuadas, como cnidários e plantas, o que combina dispersão rápida com renovação genética periódica.</p></section>
      <section id="resolucao"><h2>Escolhendo a estratégia</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma praga agrícola se reproduz por partenogênese e é controlada com um único defensivo. Por que o controle tende a falhar?</h3><ol><li>A população é formada por clones, com pouca variabilidade inicial.</li><li>Se surgir uma mutação de resistência, ela é transmitida integralmente à prole.</li><li>Sem recombinação, a resistência se espalha rápido pela população clonal.</li><li>A estratégia mais segura é diversificar o manejo, não depender de um só produto.</li></ol><p>Conclusão: a uniformidade amplia o risco quando a seleção favorece um genótipo resistente. Diversificar práticas reduz a pressão seletiva.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Assexuada: clones e velocidade. Sexuada: meiose e variabilidade. Partenogênese: óvulo sem fecundação. Bactérias trocam genes sem se reproduzir.</p></section>`,
    review: `<h2>Revisão · tipos de reprodução</h2><ul><li>Assexuada gera clones por mitose.</li><li>Sexuada combina meiose e fecundação.</li><li>Variabilidade é vantagem em ambientes instáveis.</li><li>Partenogênese ocorre em abelhas e pulgões.</li><li>Conjugação bacteriana não é reprodução.</li></ul><p><strong>Teste rápido:</strong> zangões de abelha são haploides e vêm de ovos não fecundados.</p>`,
    questions: [
      {question:'A reprodução assexuada gera descendentes:',options:['geneticamente idênticos','sempre haploides','com recombinação','diploides e variáveis','sem mitose'],answer:0,explanation:'A divisão por mitose mantém o genoma igual ao do progenitor.'},
      {question:'A principal vantagem da reprodução sexuada é:',options:['rapidez','variabilidade genética','ausência de gametas','economia de energia','dispensa de meiose'],answer:1,explanation:'A recombinação e a fecundação geram novas combinações.'},
      {question:'Em abelhas, o zangão se origina de:',options:['ovo fecundado','ovo não fecundado','larva alimentada com geleia real','fragmentação','brotamento'],answer:1,explanation:'Ele é haploide e se forma por partenogênese.'},
      {question:'A fragmentação em planárias resulta em:',options:['dois indivíduos por regeneração','gametas','larvas','zigotos','esporos'],answer:0,explanation:'Cada pedaço regenera as partes perdidas.'},
      {question:'A conjugação bacteriana não é reprodução porque:',options:['não forma novos indivíduos','ocorre só em eucariontes','não envolve DNA','gera esporos','depende de meiose'],answer:0,explanation:'É transferência de material genético entre células.'}
    ]
  },
  'biologia::Reprodução e Embriologia::Gametogênese': {
    intro: 'Gametogênese é a produção de gametas por meiose. Espermatogênese e ovogênese seguem a mesma lógica, mas diferem no tempo e no número de células finais.',
    article: `
      <section id="meiose"><h2>Base: a meiose</h2>
      <p>A meiose reduz o número de cromossomos pela metade e gera recombinação. Na primeira divisão, os homólogos se separam, e o crossing-over na prófase I troca trechos entre cromátides.</p>
      <p>Na segunda divisão, as cromátides irmãs se separam, como em uma mitose. O resultado são quatro células haploides, geneticamente diferentes entre si.</p>
      <p>Erros de separação geram aneuploidias, como a trissomia do 21. A probabilidade cresce com a idade materna, porque os óvulos ficam parados em prófase I por décadas.</p>
      <figure class="visual-block"><figcaption>Contagens</figcaption><p>Espermatogônia: 4 espermatozoides</p><p>Ovogônia: 1 óvulo e 3 corpúsculos polares</p><p>Meiose I: separa homólogos</p><p>Meiose II: separa cromátides</p></figure></section>
      <section id="espermatogenese"><h2>Espermatogênese</h2>
      <p>Ocorre nos túbulos seminíferos dos testículos, do início da puberdade em diante, de forma contínua. Espermatogônias se multiplicam por mitose e crescem em espermatócitos primários.</p>
      <p>Após a meiose I formam-se dois espermatócitos secundários e, após a meiose II, quatro espermátides. A espermiogênese reorganiza a célula: o núcleo condensa, o acrossomo se forma e o flagelo cresce.</p>
      <p>O processo leva cerca de 70 dias e depende de testosterona e FSH. Os espermatozoides amadurecem no epidídimo e são armazenados até a ejaculação.</p>
      <div class="lesson-note"><strong>Temperatura e fertilidade</strong><p>Os testículos ficam fora da cavidade abdominal porque a espermatogênese exige temperatura alguns graus abaixo da corporal. Calor prolongado, como em sauna ou uso de notebook no colo, pode reduzir a produção.</p></div></section>
      <section id="ovogenese"><h2>Ovogênese</h2>
      <p>Começa antes do nascimento: as ovogônias se multiplicam no período fetal e entram em prófase I, permanecendo como ovócitos primários até a puberdade. A mulher nasce com todo o estoque que terá.</p>
      <p>A cada ciclo menstrual, um ovócito primário completa a meiose I e gera um ovócito secundário e o primeiro corpúsculo polar. A meiose II só termina com a fecundação, formando o óvulo e o segundo corpúsculo polar.</p>
      <p>A divisão é desigual: quase todo o citoplasma fica com a célula que será fecundada, garantindo reservas para o embrião. Os corpúsculos polares degeneram, o que explica um gameta final por ciclo.</p></section>
      <section id="resolucao"><h2>Comparando as duas rotas</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma ovogônia e uma espermatogônia humanas completam a meiose. Quantas células e quais cromossomos resultam?</h3><ol><li>As duas são diploides, com 46 cromossomos, e passam pela meiose.</li><li>A espermatogônia gera quatro espermatozoides com 23 cromossomos cada.</li><li>A ovogônia gera um óvulo com 23 cromossomos e três corpúsculos polares.</li><li>Os quatro produtos da meiose são haploides, mas apenas um se torna gameta funcional na fêmea.</li></ol><p>Conclusão: o número cromossômico é o mesmo, mas a distribuição do citoplasma difere radicalmente entre os sexos.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Meiose reduz e recombina. Espermatogênese contínua gera quatro gametas. Ovogênese gera um gameta e três corpúsculos polares. Meiose II do óvulo termina na fecundação.</p></section>`,
    review: `<h2>Revisão · gametogênese</h2><ul><li>Meiose I separa homólogos; meiose II, cromátides.</li><li>Espermatogênese produz quatro espermatozoides.</li><li>Ovogênese produz um óvulo e três corpúsculos polares.</li><li>Ovócito primário fica em prófase I até a puberdade.</li><li>Erros de separação causam aneuploidias.</li></ul><p><strong>Teste rápido:</strong> a meiose II do ovócito só termina após a fecundação.</p>`,
    questions: [
      {question:'A meiose I é caracterizada por:',options:['separação de cromátides irmãs','separação dos cromossomos homólogos','duplicação do DNA','mitose das gônadas','fecundação'],answer:1,explanation:'Cada célula recebe um cromossomo de cada par.'},
      {question:'A espermatogênese produz, por célula inicial:',options:['um gameta','dois gametas','quatro gametas','oito gametas','três gametas'],answer:2,explanation:'Duas meioses sucessivas geram quatro espermátides.'},
      {question:'Os corpúsculos polares surgem porque:',options:['a divisão do citoplasma é desigual','há erro de meiose','faltam cromossomos','o óvulo é diploide','ocorre mitose'],answer:0,explanation:'O citoplasma se concentra na célula que será fecundada.'},
      {question:'A produção de espermatozoides é prejudicada pelo calor porque:',options:['a enzima acrossômica derrete','a espermatogênese exige temperatura menor','o epidídimo seca','o FSH é destruído','os testículos sobem'],answer:1,explanation:'A temperatura alta reduz a eficiência do processo.'},
      {question:'Aneuploidias resultam de:',options:['crossing-over normal','falha na separação dos cromossomos','fecundação dupla','mutação silenciosa','excesso de citoplasma'],answer:1,explanation:'A não disjunção deixa um gameta com cromossomo a mais ou a menos.'}
    ]
  },
  'biologia::Reprodução e Embriologia::Sistema Reprodutor Humano': {
    intro: 'Os sistemas reprodutores produzem gametas e hormônios. O ciclo menstrual coordena ovulação e preparo do útero em um ritmo de cerca de 28 dias.',
    article: `
      <section id="masculino"><h2>Sistema reprodutor masculino</h2>
      <p>Testículos produzem espermatozoides e testosterona nos túbulos seminíferos e nas células de Leydig. O epidídimo armazena e amadurece os gametas, e o ducto deferente os conduz até a uretra.</p>
      <p>Glândulas acessórias contribuem para o sêmen: a vesícula seminal fornece frutose, a próstata adiciona líquido alcalino que neutraliza a acidez vaginal, e a bulbouretral lubrifica. A uretra é comum aos sistemas urinário e reprodutor.</p>
      <p>A testosterona mantém a espermatogênese, os caracteres sexuais secundários e a libido. Sua produção é estimulada por LH e FSH, hormônios da hipófise, em circuito de retroalimentação negativa.</p>
      <figure class="visual-block"><figcaption>Hormônios do ciclo</figcaption><p>FSH: crescimento folicular</p><p>LH: pico e ovulação</p><p>Estrogênio: espessamento endometrial</p><p>Progesterona: manutenção do endométrio</p></figure></section>
      <section id="feminino"><h2>Sistema reprodutor feminino</h2>
      <p>Ovários produzem óvulos e estrogênio e progesterona. As tubas uterinas captam o ovócito e são o local habitual da fecundação; o útero abriga o embrião; a vagina é o canal de cópula e parto.</p>
      <p>A vulva inclui lábios e clitóris, com grande concentração de terminações nervosas. O colo do útero produz muco que muda de consistência ao longo do ciclo, o que interfere na passagem dos espermatozoides.</p>
      <p>A menstruação é a descamação do endométrio quando não ocorre implantação. Sua ausência pode indicar gestação, alteração hormonal ou outros problemas, e não deve ser interpretada isoladamente.</p>
      <div class="lesson-note"><strong>Ciclo de 28 dias</strong><p>Os primeiros dias são menstruais; o estrogênio cresce e espessa o endométrio; por volta do 14º dia ocorre o pico de LH e a ovulação; depois a progesterona sustenta o endométrio até a queda hormonal.</p></div></section>
      <section id="ciclo"><h2>Ciclo menstrual e fertilidade</h2>
      <p>O ciclo tem fase folicular, ovulação e fase lútea. O estrogênio tem retroalimentação negativa na maior parte do ciclo e positiva no pico, o que desencadeia a descarga de LH.</p>
      <p>O ovócito vive cerca de 24 horas após a ovulação, e os espermatozoides sobrevivem até cinco dias no trato feminino. A janela fértil, portanto, antecede a ovulação e não coincide apenas com o 14º dia.</p>
      <p>Ciclos variáveis tornam o cálculo pouco confiável como método contraceptivo. Fatores como estresse, sono, peso e doenças alteram a ovulação sem aviso.</p></section>
      <section id="resolucao"><h2>Interpretando o ciclo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em um ciclo regular de 28 dias, com menstruação iniciando no dia 1, quando é mais provável a ovulação?</h3><ol><li>A ovulação ocorre cerca de 14 dias antes da próxima menstruação.</li><li>Em ciclo de 28 dias, isso corresponde ao 14º dia.</li><li>A fase lútea, depois da ovulação, dura em torno de 14 dias e é mais estável.</li><li>A janela fértil vai de alguns dias antes até um dia depois da ovulação.</li></ol><p>Conclusão: o período de maior fertilidade é em torno do 12º ao 15º dia, não apenas o dia 14. Em ciclos irregulares, o cálculo perde precisão.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Testículo produz espermatozoide e testosterona. FSH e LH controlam as gônadas. Estrogênio espessa o endométrio; progesterona mantém. Ovulação perto do 14º dia em ciclo regular.</p></section>`,
    review: `<h2>Revisão · sistema reprodutor humano</h2><ul><li>Células de Leydig produzem testosterona.</li><li>Vesícula seminal fornece frutose ao sêmen.</li><li>Tubas uterinas são o local usual da fecundação.</li><li>Pico de LH desencadeia a ovulação.</li><li>Progesterona mantém o endométrio na fase lútea.</li></ul><p><strong>Teste rápido:</strong> a fase lútea dura cerca de 14 dias e é a mais estável.</p>`,
    questions: [
      {question:'A testosterona é produzida pelas:',options:['células de Sertoli','células de Leydig','vesículas seminais','glândulas bulbouretrais','tubas uterinas'],answer:1,explanation:'As células intersticiais de Leydig respondem ao LH.'},
      {question:'A frutose do sêmen, que nutre os espermatozoides, vem da:',options:['próstata','vesícula seminal','uretra','epidídimo','bexiga'],answer:1,explanation:'A vesícula seminal é a principal fonte de frutose.'},
      {question:'A ovulação é desencadeada pelo pico de:',options:['FSH','LH','progesterona','estrogênio','prolactina'],answer:1,explanation:'O pico de LH rompe o folículo maduro.'},
      {question:'A fecundação normalmente ocorre:',options:['no útero','na tuba uterina','no ovário','na vagina','no colo do útero'],answer:1,explanation:'O encontro dos gametas acontece na porção ampular da tuba.'},
      {question:'A menstruação corresponde a:',options:['liberação do óvulo','descamação do endométrio','produção de LH','fecundação','ovulação'],answer:1,explanation:'Sem implantação, o endométrio se desprende.'}
    ]
  },
  'biologia::Reprodução e Embriologia::Fecundação e Desenvolvimento Embrionário': {
    intro: 'Da fusão dos gametas ao feto formado, o desenvolvimento segue etapas ordenadas: clivagem, mórula, blástula, gástrula, neurulação e organogênese.',
    article: `
      <section id="fecundacao"><h2>Fecundação</h2>
      <p>Ao chegar ao óvulo, o espermatozoide atravessa a corona radiada e a zona pelúcida com enzimas do acrossomo. A penetração dispara a reação cortical, que altera a zona pelúcida e impede a entrada de outro espermatozoide.</p>
      <p>A fusão dos núcleos restaura a diploidia e forma o zigoto. O sexo genético é definido nesse momento, pela combinação de cromossomos sexuais: XX para feminino e XY para masculino.</p>
      <p>A fecundação também ativa o metabolismo do óvulo e completa a meiose II, liberando o segundo corpúsculo polar.</p>
      <figure class="visual-block"><figcaption>Etapas iniciais</figcaption><p>Zigoto: 1 célula</p><p>Mórula: massa compacta</p><p>Blástula: cavidade interna</p><p>Gástrula: três folhetos</p><p>Nêurula: tubo neural</p></figure></section>
      <section id="clivagem"><h2>Clivagem e implantação</h2>
      <p>A clivagem são divisões rápidas sem crescimento celular, que reduzem o tamanho das células sem aumentar o volume total. Forma-se a mórula, que chega ao útero e se transforma em blástula, ou blastocisto, com cavidade e um grupo interno de células.</p>
      <p>No blastocisto, o trofoblasto formará a placenta e o embrioblasto dará origem ao embrião. A implantação no endométrio ocorre cerca de uma semana após a fecundação e depende da progesterona.</p>
      <p>Gêmeos monozigóticos vêm de um único zigoto que se divide; compartilham o genoma e podem ter placenta separada ou comum. Gêmeos dizigóticos vêm de dois óvulos fecundados por espermatozoides diferentes e são tão parecidos quanto irmãos.</p>
      <div class="lesson-note"><strong>Gastrulação</strong><p>Na gástrula, as células se reorganizam em três folhetos: ectoderme, mesoderme e endoderme. A partir deles surgem pele e sistema nervoso, músculos e ossos, revestimento intestinal e órgãos associados.</p></div></section>
      <section id="neurulacao"><h2>Neurulação e organogênese</h2>
      <p>A notocorda induz a ectoderme a formar a placa neural, que se dobra em tubo neural. O tubo dará origem ao encéfalo e à medula; as cristas neurais migram e formam nervos periféricos, melanócitos e parte do esqueleto facial.</p>
      <p>A organogênese concentra-se entre a terceira e a oitava semana, período de maior vulnerabilidade a teratógenos como álcool, alguns medicamentos e infecções, como a rubéola.</p>
      <p>Do terceiro mês ao nascimento, o crescimento é intenso e os sistemas amadurecem, sobretudo pulmões e sistema nervoso. O parto é desencadeado por sinais hormonais, com contrações uterinas e participação da ocitocina.</p></section>
      <section id="resolucao"><h2>Analisando um caso</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Dois irmãos gêmeos têm sexos diferentes. Que tipo de gemelaridade é essa?</h3><ol><li>Sexos diferentes exigem genomas diferentes.</li><li>Isso só é possível com dois óvulos fecundados.</li><li>São, portanto, gêmeos dizigóticos, ou fraternos.</li><li>Gêmeos monozigóticos têm sempre o mesmo sexo.</li></ol><p>Conclusão: a gemelaridade é dizigótica. Cada feto tem placenta própria e o mesmo grau de semelhança de irmãos comuns.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Reação cortical impede poliespermia. Clivagem não aumenta volume. Blastocisto tem trofoblasto e embrioblasto. Gástrula forma três folhetos. Tubo neural vem da ectoderme.</p></section>`,
    review: `<h2>Revisão · desenvolvimento embrionário</h2><ul><li>Reação cortical bloqueia a entrada de outro espermatozoide.</li><li>Clivagem divide sem crescer.</li><li>Trofoblasto forma a placenta; embrioblasto, o embrião.</li><li>Gástrula define os três folhetos.</li><li>Tubo neural origina encéfalo e medula.</li></ul><p><strong>Teste rápido:</strong> gêmeos de sexos diferentes são dizigóticos.</p>`,
    questions: [
      {question:'A reação cortical serve para:',options:['nutrir o zigoto','impedir a poliespermia','acelerar a clivagem','formar a placenta','romper a zona pelúcida'],answer:1,explanation:'A membrana se altera e bloqueia outros espermatozoides.'},
      {question:'A clivagem se caracteriza por:',options:['aumento do volume total','divisões sem aumento de volume','formação do tubo neural','implantação','gastrulação'],answer:1,explanation:'As células ficam menores, mantendo o volume do zigoto.'},
      {question:'O trofoblasto dará origem:',options:['ao embrião','à placenta','ao tubo neural','ao intestino','aos melanócitos'],answer:1,explanation:'Ele participa da formação da placenta e dos anexos.'},
      {question:'A ectoderme origina:',options:['músculos','pele e sistema nervoso','intestino','ossos','sangue'],answer:1,explanation:'Ela forma a epiderme e o tubo neural.'},
      {question:'O período mais crítico para teratógenos é:',options:['a primeira semana','a organogênese, entre a 3ª e a 8ª semana','o último mês','o parto','a puberdade'],answer:1,explanation:'É quando os órgãos estão sendo formados.'}
    ]
  },
  'biologia::Reprodução e Embriologia::Anexos Embrionários': {
    intro: 'Quatro membranas extraembrionárias sustentam o embrião: âmnio, saco vitelínico, alantoide e cório. A placenta é a interface que integra essas estruturas à mãe.',
    article: `
      <section id="amnion"><h2>Âmnio e saco vitelínico</h2>
      <p>O âmnio é uma membrana que envolve o embrião em um líquido aquoso, o líquido amniótico. Ele amortece choques, mantém a temperatura e impede a aderência entre o embrião e as membranas.</p>
      <p>O saco vitelínico armazena reservas em ovos e, em mamíferos, participa da formação dos vasos e das células germinativas. Nos humanos, a reserva é pequena, porque a nutrição vem da placenta.</p>
      <p>Alterações no volume do líquido amniótico indicam problemas: excesso pode sugerir dificuldade de deglutição; escassez, perda de líquido ou problema renal fetal.</p>
      <figure class="visual-block"><figcaption>Anexos e funções</figcaption><p>Âmnio: proteção e líquido</p><p>Saco vitelínico: reservas e células germinativas</p><p>Alantoide: excreção e vasos</p><p>Cório: trocas e placenta</p></figure></section>
      <section id="alantoide"><h2>Alantoide e cório</h2>
      <p>O alantoide armazena excretas em aves e répteis e contribui para a formação dos vasos umbilicais em mamíferos. Sua membrana participa da respiração em ovos com casca.</p>
      <p>O cório é a membrana mais externa, em contato com o endométrio. Nele se desenvolvem as vilosidades que formam a placenta, estrutura de troca entre mãe e feto.</p>
      <p>A placenta transporta oxigênio, água, nutrientes e anticorpos, e remove gás carbônico e excretas. Também produz hormônios como hCG, estrogênio e progesterona, que mantêm a gestação.</p>
      <div class="lesson-note"><strong>Barreira seletiva</strong><p>A placenta não é barreira absoluta. Álcool, drogas, alguns vírus e medicamentos atravessam e podem afetar o feto. Isso reforça a importância do pré-natal e do cuidado com substâncias durante a gestação.</p></div></section>
      <section id="tipos"><h2>Tipos e cordão umbilical</h2>
      <p>Quanto à origem, a placenta pode ser deciduada, quando o tecido materno é eliminado no parto, como na humana, ou não deciduada, como na maioria dos mamíferos domésticos.</p>
      <p>Quanto à distribuição das vilosidades, há placenta difusa em cavalos e porcos, cotiledonária em ruminantes, zonária em carnívoros e discoide em humanos e roedores.</p>
      <p>O cordão umbilical contém duas artérias e uma veia, envoltas pela geleia de Wharton. A veia leva sangue oxigenado ao feto, e as artérias devolvem sangue com resíduos à placenta, o inverso do padrão adulto.</p></section>
      <section id="resolucao"><h2>Relacionando estrutura e função</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um feto apresenta oligodrâmnio, com pouco líquido amniótico. Que função é prejudicada?</h3><ol><li>O âmnio produz o líquido que envolve o feto.</li><li>O líquido amortece impactos e permite movimentação livre.</li><li>Pouco líquido reduz a proteção mecânica e pode comprimir o cordão.</li><li>A compressão do cordão compromete a troca de gases pela placenta.</li></ol><p>Conclusão: a deficiência no âmnio afeta proteção e circulação fetal, o que justifica acompanhamento pré-natal rigoroso.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Âmnio protege; saco vitelínico guarda reserva; alantoide excreta; cório forma placenta. Cordão tem duas artérias e uma veia.</p></section>`,
    review: `<h2>Revisão · anexos embrionários</h2><ul><li>Âmnio contém o líquido amniótico.</li><li>Saco vitelínico fornece reserva e células germinativas.</li><li>Alantoide participa da excreção e dos vasos.</li><li>Cório origina as vilosidades da placenta.</li><li>Cordão umbilical tem duas artérias e uma veia.</li></ul><p><strong>Teste rápido:</strong> a veia umbilical leva sangue oxigenado ao feto.</p>`,
    questions: [
      {question:'O líquido amniótico tem função de:',options:['nutrir o feto','amortecer choques e evitar aderências','produzir hormônios','formar a placenta','transportar excretas'],answer:1,explanation:'Ele protege mecanicamente e mantém o ambiente estável.'},
      {question:'Em mamíferos, o saco vitelínico contribui para:',options:['formação de vasos e células germinativas','produção de leite','formação do cordão apenas','troca gasosa direta','produção de hCG'],answer:0,explanation:'A reserva é pequena, mas a estrutura tem papel no desenvolvimento.'},
      {question:'O cório é a membrana que:',options:['envolve o embrião em líquido','forma as vilosidades da placenta','armazena excretas','produz geleia de Wharton','origina o intestino'],answer:1,explanation:'Ele está em contato com o endométrio e forma a placenta.'},
      {question:'A placenta produz quais hormônios?',options:['insulina e glucagon','hCG, estrogênio e progesterona','testosterona e LH','adrenalina e cortisol','tiroxina e calcitonina'],answer:1,explanation:'Esses hormônios mantêm a gestação e o endométrio.'},
      {question:'O cordão umbilical humano possui:',options:['uma artéria e uma veia','duas artérias e uma veia','duas veias e uma artéria','três veias','apenas uma veia'],answer:1,explanation:'A veia leva sangue oxigenado; as artérias, sangue com resíduos.'}
    ]
  },
  'biologia::Reprodução e Embriologia::Métodos Contraceptivos e ISTs': {
    intro: 'Prevenir gestação e infecções exige método adequado e uso correto. Nenhum método é perfeito, e muitos não protegem contra ISTs.',
    article: `
      <section id="barreira"><h2>Métodos de barreira</h2>
      <p>O preservativo masculino, de látex, impede o contato entre sêmen e mucosas e é o único método que também previne a maioria das infecções sexualmente transmissíveis. O feminino oferece proteção semelhante quando usado corretamente.</p>
      <p>O diafragma e a camisinha cervical cobrem o colo do útero e devem ser usados com espermicida. Não protegem contra ISTs de forma ampla e exigem ajuste por profissional.</p>
      <p>A eficácia depende do uso consistente. Falhas costumam vir de colocação tardia, ruptura, uso de lubrificante à base de óleo, que degrada o látex, ou reutilização.</p>
      <figure class="visual-block"><figcaption>Grupos de métodos</figcaption><p>Barreira: preservativo, diafragma</p><p>Hormonal: pílula, injetável, implante</p><p>Intrauterino: DIU de cobre ou hormonal</p><p>Cirúrgico: laqueadura e vasectomia</p><p>Comportamental: abstinência e coito interrompido</p></figure></section>
      <section id="hormonal"><h2>Hormonal, DIU e cirúrgico</h2>
      <p>Pílulas, injeções, implantes e anel vaginal contêm estrogênio e progestagênio ou só progestagênio. Agem inibindo a ovulação, espessando o muco cervical e alterando o endométrio.</p>
      <p>O DIU de cobre é espermicida e provoca reação inflamatória local; o hormonal libera progestagênio e afina o endométrio. Ambos são de longa duração e não dependem de uso diário.</p>
      <p>Laqueadura liga as tubas uterinas e impede o encontro dos gametas; vasectomia secciona os ductos deferentes. São métodos definitivos e exigem decisão consciente, com aconselhamento prévio.</p>
      <div class="lesson-note"><strong>Emergência não é rotina</strong><p>A contracepção de emergência atrasa ou inibe a ovulação e funciona melhor quanto antes for usada. Não é abortiva e não substitui método regular, porque a eficácia é menor e o uso repetido desorganiza o ciclo.</p></div></section>
      <section id="ists"><h2>Infecções sexualmente transmissíveis</h2>
      <p>ISTs bacterianas incluem sífilis, gonorreia e clamídia, tratáveis com antibióticos. Virais incluem HIV, herpes, HPV e hepatites B e C, com controle por antivirais e prevenção por vacina em alguns casos.</p>
      <p>Muitas ISTs são assintomáticas, o que favorece a transmissão. Testagem regular e comunicação com parceiros são essenciais, e o tratamento deve incluir todos os contatos recentes.</p>
      <p>O HPV tem vacina e está ligado ao câncer de colo do útero; a hepatite B tem vacina e pode cronificar; a sífilis congênita pode ser evitada com testagem no pré-natal.</p></section>
      <section id="resolucao"><h2>Escolhendo a proteção</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma pessoa usa pílula anticoncepcional corretamente e quer também prevenir ISTs. O que fazer?</h3><ol><li>A pílula inibe a ovulação, mas não impede contato de mucosas.</li><li>Sem barreira, bactérias e vírus continuam transmissores.</li><li>O preservativo deve ser usado junto com a pílula.</li><li>A combinação reduz risco de gestação e de infecção.</li></ol><p>Conclusão: a dupla proteção é a escolha mais segura. Métodos hormonais protegem da gestação, não de ISTs.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Só preservativo protege de ISTs e gestação. Hormonal inibe ovulação. DIU é de longa duração. Laqueadura e vasectomia são definitivos. ISTs podem ser silenciosas.</p></section>`,
    review: `<h2>Revisão · contracepção e ISTs</h2><ul><li>Preservativo é o único que previne ISTs e gestação.</li><li>Hormonais inibem a ovulação e espessam o muco.</li><li>DIU de cobre é espermicida; hormonal afina o endométrio.</li><li>Laqueadura e vasectomia são definitivos.</li><li>Muitas ISTs são assintomáticas e exigem testagem.</li></ul><p><strong>Teste rápido:</strong> pílula não protege contra ISTs; é preciso usar preservativo.</p>`,
    questions: [
      {question:'O método que também previne ISTs é:',options:['pílula','preservativo','DIU de cobre','injeção trimestral','diafragma sem espermicida'],answer:1,explanation:'A barreira física impede o contato com secreções infectantes.'},
      {question:'A pílula combinada age principalmente:',options:['matando espermatozoides','inibindo a ovulação','impedindo a implantação sempre','bloqueando as tubas','alterando o pH vaginal'],answer:1,explanation:'O eixo hormonal é inibido, o que impede o pico de LH.'},
      {question:'O DIU de cobre atua por:',options:['ação hormonal','efeito espermicida e reação local','barreira mecânica no colo','aborto provocado','inibição do FSH'],answer:1,explanation:'O cobre é tóxico para os gametas e inflama o endométrio levemente.'},
      {question:'A vasectomia impede a gravidez porque:',options:['remove os testículos','interrompe os ductos deferentes','para a produção de testosterona','bloqueia a uretra','elimina o sêmen'],answer:1,explanation:'O sêmen continua sendo produzido, mas sem espermatozoides.'},
      {question:'A sífilis congênita pode ser prevenida com:',options:['vacina','testagem e tratamento no pré-natal','uso de DIU','contracepção de emergência','isolamento do recém-nascido'],answer:1,explanation:'O tratamento da gestante evita a transmissão ao feto.'}
    ]
  }
};
