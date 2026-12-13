// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaTaxonomia = {
  'biologia::Classificação dos Seres Vivos e Taxonomia::Fundamentos da Taxonomia': {
    intro: 'Nomear e agrupar é o primeiro passo para estudar a diversidade. A taxonomia cria regras para que um nome signifique a mesma coisa em qualquer lugar do mundo.',
    article: `
      <section id="nome"><h2>Nomear para conhecer</h2>
      <p>O nome popular varia com a região e a cultura. O mesmo peixe pode ser chamado de dourado em um estado e de outro nome em outro lugar, o que torna a comunicação científica impossível sem um sistema comum.</p>
      <p>Lineu, no século XVIII, organizou a nomenclatura binomial: todo ser vivo recebe um nome em latim formado por dois termos, o gênero e o epíteto específico. O gênero vem com inicial maiúscula e o epíteto com minúscula, ambos destacados em itálico ou sublinhados.</p>
      <p>Assim, Homo sapiens designa o ser humano, Panthera onca a onça-pintada e Zea mays o milho. O nome indica parentesco, não utilidade nem aparência: dois organismos com o mesmo gênero são mais próximos entre si do que com qualquer outro gênero da mesma família.</p>
      <figure class="visual-block"><figcaption>A hierarquia lineana</figcaption><p>Domínio</p><p>Reino</p><p>Filo</p><p>Classe</p><p>Ordem</p><p>Família</p><p>Gênero</p><p>Espécie</p></figure></section>
      <section id="categorias"><h2>Categorias e táxons</h2>
      <p>Cada nível da hierarquia é um táxon. Quanto mais alto o nível, mais organismos ele reúne e mais antigo é o ancestral comum que eles compartilham. Quanto mais baixo, mais restrito e mais recente o parentesco.</p>
      <p>Uma espécie pode ser subdividida em subespécies, variedades ou cultivares, e os níveis superiores podem ganhar prefixos como super e sub. Essas subcategorias não são obrigatórias, mas ajudam quando a diversidade interna é grande.</p>
      <div class="lesson-note"><strong>Nomes mudam</strong><p>A classificação é uma hipótese científica. Quando novos dados moleculares mostram outro parentesco, o nome pode ser transferido de gênero ou a espécie pode ser desmembrada em duas, o que gera sinônimos na literatura antiga.</p></div></section>
      <section id="codigo"><h2>Regras de escrita</h2>
      <p>O nome do gênero é abreviado depois da primeira citação, como em P. onca, mas nunca no início de uma frase. O nome da espécie nunca é abreviado, porque dois epítetos iguais podem existir em gêneros diferentes.</p>
      <p>O autor que descreveu a espécie e o ano de publicação podem acompanhar o nome, como em Zea mays L., em que L. é a abreviação de Lineu. Quando a espécie muda de gênero, o autor original aparece entre parênteses.</p>
      <p>Famílias de plantas terminam em aceae (Fabaceae), famílias de animais em idae (Felidae) e ordens de animais costumam terminar em formes (Carnivora é exceção, mas Primates e Rodentia seguem nomenclatura própria). Esses sufixos facilitam reconhecer o nível do táxon.</p></section>
      <section id="resolucao"><h2>Usando a regra na prática</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um texto menciona "Felis catus" e depois "F. silvestris". Como interpretar?</h3><ol><li>Felis é o gênero, escrito com maiúscula e em itálico.</li><li>catus é o epíteto da espécie do gato doméstico.</li><li>Na segunda citação, F. é a abreviação de Felis, permitida após a primeira menção.</li><li>silvestris é outra espécie do mesmo gênero, o gato-bravo.</li></ol><p>Conclusão: os dois nomes pertencem ao mesmo gênero e são parentes próximos, mas são espécies distintas. A abreviação só vale para o gênero.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Nome científico tem dois termos em latim, em itálico, com gênero maiúsculo e epíteto minúsculo. A hierarquia vai de domínio a espécie. Táxon alto reúne mais grupos e ancestral mais antigo.</p></section>`,
    review: `<h2>Revisão · fundamentos da taxonomia</h2><ul><li>Lineu criou a nomenclatura binomial.</li><li>Nome = gênero + epíteto específico, em itálico.</li><li>Hierarquia: domínio, reino, filo, classe, ordem, família, gênero, espécie.</li><li>Gênero pode ser abreviado; epíteto nunca.</li><li>Famílias de plantas terminam em aceae; de animais, em idae.</li></ul><p><strong>Teste rápido:</strong> em Panthera onca, Panthera é o gênero e onca o epíteto específico.</p>`,
    questions: [
      {question:'O sistema binomial de nomenclatura foi consolidado por:',options:['Darwin','Lineu','Lamarck','Mendel','Hooke'],answer:1,explanation:'Lineu organizou categorias e nomes de dois termos no século XVIII.'},
      {question:'Na escrita de um nome científico, o epíteto específico deve ser:',options:['com inicial maiúscula','sempre abreviado','escrito em minúscula','entre aspas','em negrito e maiúsculo'],answer:2,explanation:'Somente o gênero recebe maiúscula inicial.'},
      {question:'Quanto mais alto o nível taxonômico, maior é:',options:['o número de espécies incluídas','a semelhança entre os organismos','a precisão do grupo','a quantidade de caracteres exclusivos','a proximidade do ancestral comum'],answer:0,explanation:'Táxons superiores agregam mais grupos e um ancestral mais antigo.'},
      {question:'Um táxon é:',options:['apenas uma espécie','qualquer grupo em qualquer nível da classificação','o nome popular de um ser','uma característica hereditária','um tipo de cladograma'],answer:1,explanation:'Táxon é o grupo reconhecido em um nível da hierarquia.'},
      {question:'Nomes científicos são em latim porque:',options:['é a língua dos cientistas atuais','é uma língua morta, estável e internacional','facilita a tradução automática','é exigência legal','evita nomes longos'],answer:1,explanation:'Uma língua morta não muda com o uso cotidiano, o que garante estabilidade.'}
    ]
  },
  'biologia::Classificação dos Seres Vivos e Taxonomia::Critérios de Classificação': {
    intro: 'Nenhum critério isolado resolve a classificação. Morfologia, desenvolvimento, comportamento e moléculas precisam ser confrontados entre si.',
    article: `
      <section id="morfologia"><h2>Critérios morfológicos</h2>
      <p>A comparação de forma e anatomia foi a base da sistemática clássica. Estruturas como número de dedos, tipo de esqueleto ou padrão de nervuras permitem agrupar organismos com aparência semelhante.</p>
      <p>O problema é a convergência evolutiva: animais de grupos distantes podem assumir formas parecidas ao explorar ambientes semelhantes. Tubarão, golfinho e ictiossauro têm corpo fusiforme, mas origens muito diferentes.</p>
      <p>Por isso a morfologia precisa distinguir homologia de analogia. Homologia é a mesma origem embrionária, mesmo com função diferente; analogia é a mesma função com origem distinta.</p>
      <figure class="visual-block"><figcaption>Tipos de critério</figcaption><p>Morfológico: forma e anatomia</p><p>Embriológico: folhetos e desenvolvimento</p><p>Molecular: DNA e proteínas</p><p>Comportamental: corte, canto, hábitos</p></figure></section>
      <section id="molecular"><h2>Critérios moleculares</h2>
      <p>A comparação de sequências de DNA, RNA e proteínas mede parentesco com precisão crescente. Quanto mais parecidas as sequências, mais recente tende a ser o ancestral comum.</p>
      <p>Genes conservados, como os do RNA ribossômico, servem para comparar grupos muito distantes; genes de evolução rápida, como os mitocondriais, ajudam em grupos próximos e em populações.</p>
      <div class="lesson-note"><strong>Espécie biológica</strong><p>O critério clássico define espécie como grupo de populações que se cruzam e geram descendentes férteis. Ele falha em organismos assexuados, em fósseis e em híbridos viáveis, como o caso do cavalo com a égua.</p></div></section>
      <section id="outros"><h2>Outros critérios</h2>
      <p>O desenvolvimento embrionário revela parentescos escondidos no adulto: larvas de grupos diferentes podem ser quase idênticas. Folhetos germinativos e tipo de clivagem separam grandes linhagens.</p>
      <p>O comportamento também informa: cantos de acasalamento, rituais de corte e padrões de cuidado parental distinguem espécies simpátricas que se parecem fisicamente.</p>
      <p>Ecologia e distribuição geográfica entram como critério complementar, mas não decisivo, porque organismos distintos podem ocupar o mesmo nicho.</p></section>
      <section id="resolucao"><h2>Decidindo com critérios combinados</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Duas populações de pássaros quase idênticas vivem na mesma mata e não se cruzam. São a mesma espécie?</h3><ol><li>A morfologia sugere proximidade, mas há diferença no canto.</li><li>O teste de cruzamento mostra que não formam casais mistos.</li><li>A análise de DNA indica divergência pequena, porém constante.</li><li>Há isolamento reprodutivo no ambiente natural.</li></ol><p>Conclusão: são espécies distintas pelo critério biológico, mesmo com diferença morfológica discreta. O isolamento reprodutivo é o dado decisivo.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Morfologia separa grupos, mas sofre com convergência. Homologia vale mais que analogia. DNA mede parentesco. Espécie biológica exige cruzamento fértil.</p></section>`,
    review: `<h2>Revisão · critérios de classificação</h2><ul><li>Morfologia foi a base clássica, mas sofre convergência.</li><li>Homologia: mesma origem; analogia: mesma função.</li><li>DNA e proteínas medem parentesco.</li><li>Embriologia revela parentesco oculto no adulto.</li><li>Espécie biológica depende de isolamento reprodutivo.</li></ul><p><strong>Teste rápido:</strong> asa de ave e asa de inseto são análogas, não homólogas.</p>`,
    questions: [
      {question:'Estruturas homólogas são aquelas que:',options:['têm a mesma função e origens diferentes','têm a mesma origem embrionária','aparecem só em fósseis','não existem em plantas','surgem por convergência'],answer:1,explanation:'A homologia indica ancestralidade comum, independentemente da função.'},
      {question:'A convergência evolutiva dificulta a classificação porque:',options:['gera estruturas parecidas em grupos distantes','elimina o DNA','impede a reprodução','reduz o número de espécies','apaga o registro fóssil'],answer:0,explanation:'Semelhanças de função podem enganar a comparação morfológica.'},
      {question:'O conceito biológico de espécie falha principalmente em:',options:['animais de grande porte','organismos assexuados e fósseis','plantas com flor','aves migratórias','peixes de água doce'],answer:1,explanation:'Sem reprodução sexuada não há como testar fertilidade.'},
      {question:'Sequências de RNA ribossômico são úteis porque:',options:['mudam muito rápido','são conservadas e permitem comparar grupos distantes','existem só em animais','variam com o ambiente','não têm função'],answer:1,explanation:'A conservação permite alinhamento entre linhagens antigas.'},
      {question:'Cantos e rituais de corte são critérios:',options:['morfológicos','comportamentais','bioquímicos','fósseis','geográficos'],answer:1,explanation:'São padrões de comportamento usados como barreira reprodutiva.'}
    ]
  },
  'biologia::Classificação dos Seres Vivos e Taxonomia::Cladogramas e Filogenias': {
    intro: 'Um cladograma é um diagrama de parentesco. Ler corretamente significa olhar para os nós e para os caracteres compartilhados, não para a ordem horizontal dos ramos.',
    article: `
      <section id="leitura"><h2>Como ler um cladograma</h2>
      <p>Cada ramo terminal representa um táxon e cada nó representa o ancestral comum hipotético. A posição horizontal não indica tempo de origem nem grau de evolução: dois táxons vizinhos na base podem ter surgido ao mesmo tempo que os demais.</p>
      <p>O que informa parentesco é a contagem de nós até o ancestral comum mais recente. Quanto mais nós compartilhados, mais próximo o parentesco.</p>
      <p>A escala de tempo pode ser adicionada na forma de cronograma, quando há dados moleculares suficientes para estimar a data de divergência dos ramos.</p>
      <figure class="visual-block"><figcaption>Elementos do diagrama</figcaption><p>Nó: ancestral comum</p><p>Ramo terminal: táxon atual</p><p>Ponto de ramificação: evento de divergência</p><p>Barra: novidade evolutiva</p></figure></section>
      <section id="tipos"><h2>Grupos e sua natureza</h2>
      <p>Grupo monofilético inclui o ancestral e todos os seus descendentes. É o único tipo reconhecido na sistemática filogenética, porque reflete um ramo completo da árvore da vida.</p>
      <p>Grupo parafilético exclui parte dos descendentes. Os répteis tradicionais são parafiléticos, porque as aves também descendem do mesmo ancestral e ficam de fora.</p>
      <p>Grupo polifilético reúne descendentes de ancestrais diferentes com base em convergência, como os animais aquáticos de pele lisa ou os "peixes" no sentido amplo.</p>
      <div class="lesson-note"><strong>Caráter derivado compartilhado</strong><p>Só a sinapomorfia agrupa. Asas são derivadas em insetos e em aves, mas surgiram independentemente; portanto, ter asa não define um grupo único.</p></div></section>
      <section id="construcao"><h2>Construção e parcimônia</h2>
      <p>O primeiro passo é escolher os táxons e o grupo externo, que serve de referência para polarizar os caracteres: o estado presente no grupo externo é considerado ancestral, e o diferente é derivado.</p>
      <p>Cada caráter é codificado em estados, e uma matriz é organizada. O princípio da parcimônia escolhe a árvore com menor número de mudanças evolutivas, evitando explicar um mesmo padrão por convergências repetidas.</p>
      <p>Com modelos probabilísticos e dados moleculares, a parcimônia cede lugar a métodos de máxima verossimilhança e inferência bayesiana, mas a lógica de reunir informação e minimizar explicações especiais permanece.</p></section>
      <section id="resolucao"><h2>Interpretando um caso</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma árvore mostra: raia na base, depois tubarão, depois peixe pulmonado, depois sapo. Qual é o parentesco mais próximo?</h3><ol><li>O tubarão está entre a raia e o peixe pulmonado, mas a ordem dos ramos não mede proximidade.</li><li>O sapo compartilha com o peixe pulmonado um nó mais recente que o compartilhado com o tubarão.</li><li>Peixe pulmonado e sapo formam um grupo mais próximo entre si do que com o tubarão.</li><li>O tubarão diverge antes, portanto é o mais externo do conjunto apresentado.</li></ol><p>Conclusão: contando nós até o ancestral comum, sapo e peixe pulmonado são os mais próximos, apesar de um ser vertebrado aquático e o outro terrestre.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Nó indica ancestral comum. Parentesco é contagem de nós. Monofilético inclui todos os descendentes; parafilético exclui alguns; polifilético une convergências.</p></section>`,
    review: `<h2>Revisão · cladogramas</h2><ul><li>Nós representam ancestrais comuns.</li><li>A ordem horizontal das pontas não indica tempo.</li><li>Monofilético: ancestral e todos os descendentes.</li><li>Parafilético: exclui descendentes; polifilético: une convergências.</li><li>Parcimônia escolhe a árvore com menos mudanças.</li></ul><p><strong>Teste rápido:</strong> aves derivam de répteis, por isso "répteis" é grupo parafilético.</p>`,
    questions: [
      {question:'Em um cladograma, um nó representa:',options:['uma espécie atual','um ancestral comum','uma adaptação','um caractere','um fóssil obrigatório'],answer:1,explanation:'O nó é o ponto de divergência das linhagens.'},
      {question:'A distância horizontal entre dois táxons no diagrama:',options:['mede o parentesco','não indica parentesco','indica idade','mostra convergência','é sempre maior nos mais evoluídos'],answer:1,explanation:'Empurrar ramos para os lados não muda a topologia.'},
      {question:'Grupo que inclui ancestral e todos os descendentes é:',options:['parafilético','polifilético','monofilético','artificial','cladístico'],answer:2,explanation:'Essa é a definição de grupo monofilético, ou clado.'},
      {question:'Aves e mamíferos possuem temperatura constante, mas isso não forma um grupo único porque:',options:['o caráter surgiu independentemente','é homólogo','falta ancestral','são pecilotérmicos','é um caráter ancestral'],answer:0,explanation:'Trata-se de convergência; a homeotermia surgiu separadamente.'},
      {question:'O princípio da parcimônia prefere a árvore que exige:',options:['mais convergências','menos mudanças evolutivas','mais caracteres','menos táxons','mais nós'],answer:1,explanation:'A explicação mais simples é a de menor custo evolutivo.'}
    ]
  },
  'biologia::Classificação dos Seres Vivos e Taxonomia::Domínios e Reinos': {
    intro: 'A divisão em reinos foi construída com morfologia e largamente reformada pelo DNA. Hoje os seres vivos se organizam em três domínios e cinco reinos.',
    article: `
      <section id="dominios"><h2>Três domínios</h2>
      <p>Bacteria reúne as bactérias típicas, com peptideoglicano na parede e arranjo gênico específico. Archaea reúne organismos procariontes de ambientes extremos, cuja parede e membranas têm composição distinta.</p>
      <p>Eukarya reúne todos os organismos com núcleo verdadeiro e organelas membranosas. A comparação do RNA ribossômico mostrou que arqueias e eucariontes são mais próximos entre si do que das bactérias.</p>
      <p>A divisão em domínios, proposta por Carl Woese, separa os procariontes em dois grupos que antes formavam o reino Monera. Monera, portanto, é grupo parafilético.</p>
      <figure class="visual-block"><figcaption>Os cinco reinos</figcaption><p>Monera: procariontes em um reino</p><p>Protista: eucariontes unicelulares</p><p>Fungi: absorção, parede de quitina</p><p>Plantae: fotossíntese com clorofila</p><p>Animalia: heterótrofos e pluricelulares</p></figure></section>
      <section id="reinos"><h2>Cinco reinos de Whittaker</h2>
      <p>O sistema de cinco reinos organiza Bacteria em Monera, os eucariontes unicelulares em Protista, os fungos em Fungi, as plantas em Plantae e os animais em Animalia. Os critérios são tipo celular, organização, nutrição e locomoção.</p>
      <p>Protista é o grupo mais problemático: reúne algas, protozoários e outros eucariontes sem tecido, com origens e parentescos muito distintos. As algas verdes, por exemplo, são mais próximas das plantas do que das amebas.</p>
      <div class="lesson-note"><strong>Vírus fora do sistema</strong><p>Vírus não têm célula, metabolismo próprio nem se reproduzem sozinhos, por isso não entram nos domínios e reinos. São classificados à parte, por critérios próprios, como o tipo de material genético.</p></div></section>
      <section id="reconhecer"><h2>Reconhecendo cada reino</h2>
      <p>Monera: célula procarionte, sem núcleo, reprodução por divisão. Protista: célula eucarionte, núcleo definido, pode ser autótrofo ou heterótrofo. Fungi: eucarionte, parede de quitina, nutrição por absorção de matéria orgânica já pronta.</p>
      <p>Plantae: eucarionte pluricelular, autótrofo fotossintetizante, parede de celulose e vacúolo grande. Animalia: eucarionte pluricelular, heterótrofo por ingestão e célula sem parede.</p>
      <p>Esses critérios resolvem a maioria dos casos comuns, mas há exceções: plantas carnívoras continuam autótrofas, e fungos parasitas continuam absorvendo nutrientes do hospedeiro.</p></section>
      <section id="resolucao"><h2>Classificando um organismo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um organismo é eucarionte, pluricelular, não se locomove e obtém energia por absorção de matéria orgânica do solo. Em que reino entra?</h3><ol><li>Tem célula eucarionte e é pluricelular, o que exclui Monera e a maioria de Protista.</li><li>Não realiza fotossíntese e absorve nutrientes já prontos, o que exclui Plantae.</li><li>A nutrição por absorção e a parede de quitina caracterizam os fungos.</li><li>Os animais ingerem alimento; a ausência de ingestão reforça Fungi.</li></ol><p>Conclusão: o organismo pertence a Fungi, como os cogumelos de solo, que decompõem matéria orgânica.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Três domínios: Bacteria, Archaea, Eukarya. Cinco reinos: Monera, Protista, Fungi, Plantae, Animalia. Protista é grupo de conveniência.</p></section>`,
    review: `<h2>Revisão · domínios e reinos</h2><ul><li>Woese propôs os três domínios.</li><li>Archaea é mais próxima de Eukarya que de Bacteria.</li><li>Monera reunia os procariontes e é parafilético.</li><li>Fungi absorve; Animalia ingere.</li><li>Protista agrupa eucariontes de origens diversas.</li><li>Vírus ficam fora dos reinos.</li></ul><p><strong>Teste rápido:</strong> parede de quitina e nutrição por absorção indicam fungo.</p>`,
    questions: [
      {question:'Os três domínios propostos por Woese são:',options:['Monera, Protista e Animalia','Bacteria, Archaea e Eukarya','Plantae, Fungi e Animalia','Bacteria, Fungi e Plantae','Procarionte, Eucarionte e Vírus'],answer:1,explanation:'A proposta separa os procariontes em Bacteria e Archaea.'},
      {question:'O reino Monera foi desmembrado porque:',options:['as bactérias não têm DNA','Archaea mostra parentesco maior com Eukarya','não há procariontes','todas são patogênicas','faltam representantes vivos'],answer:1,explanation:'Dados moleculares mostraram dois grupos muito distintos.'},
      {question:'Fungos se diferenciam de plantas por:',options:['serem procariontes','realizarem absorção e terem quitina','não terem célula','não se reproduzirem','serem autótrofos'],answer:1,explanation:'Plantas são fotossintetizantes e têm parede de celulose.'},
      {question:'Animais são heterótrofos por:',options:['absorção','ingestão','fotossíntese','quimiossíntese','decomposição externa'],answer:1,explanation:'A ingestão de partículas de alimento define o grupo.'},
      {question:'Os vírus não entram no sistema de reinos porque:',options:['têm núcleo','não têm organização celular','são procariontes','possuem parede de celulose','realizam fotossíntese'],answer:1,explanation:'Sem célula e sem metabolismo próprio, não satisfazem os critérios.'}
    ]
  }
};
