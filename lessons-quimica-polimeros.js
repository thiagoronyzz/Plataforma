// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaPolimeros = {
  'quimica::Química Orgânica e Polímeros::Conceito de Polímero': {
    intro: 'Plástico, borracha, celulose e DNA têm algo em comum: são macromoléculas formadas pela repetição de unidades menores.',
    article: `
      <section id="definicao"><h2>Monômero e polímero</h2>
      <p>Polímero é uma molécula grande formada pela união repetida de unidades chamadas monômeros. O número de unidades é o grau de polimerização.</p>
      <p>Polietileno, por exemplo, vem do eteno. Muitas unidades se ligam formando uma cadeia longa de carbono, e o n pode chegar a milhares.</p>
      <p>As propriedades dependem do tamanho da cadeia, da ramificação e das forças entre cadeias, não apenas do monômero de partida.</p>
      <figure class="visual-block"><figcaption>Do monômero ao polímero</figcaption><p>Monômero: molécula pequena</p><p>Polimerização: união repetida</p><p>Polímero: macromolécula</p><p>Grau de polimerização: n</p></figure></section>
      <section id="classificacao"><h2>Como classificar</h2>
      <p>Quanto à origem, naturais como celulose, borracha natural e proteínas; sintéticos como polietileno, PVC e náilon.</p>
      <p>Quanto ao comportamento térmico, termoplásticos amolecem com calor e podem ser remoldados; termorrígidos se degradam e não voltam a amolecer.</p>
      <p>Quanto à estrutura, homopolímeros têm um só monômero; copolímeros combinam dois ou mais, como o ABS.</p>
      <div class="lesson-note"><strong>Termoplástico e termorrígido</strong><p>O termoplástico tem cadeias separadas, unidas por forças fracas: o calor permite o deslizamento. O termorrígido tem ligações cruzadas que formam uma rede, e a rigidez é definitiva.</p></div></section>
      <section id="massas"><h2>Massa molar média</h2>
      <p>Um polímero não tem massa molar única: é uma mistura de cadeias de tamanhos diferentes, então se fala em massa molar média.</p>
      <p>Quanto maior a massa molar média, maior a resistência mecânica e a viscosidade da massa fundida, o que dificulta o processamento.</p>
      <p>Essa dispersão de tamanhos explica por que dois polietilenos podem ter comportamentos bem diferentes.</p></section>
      <section id="resolucao"><h2>Estimando o grau de polimerização</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um polietileno tem massa molar média de 56.000 g/mol. Qual o grau de polimerização?</h3><ol><li>A unidade repetida do polietileno é C₂H₄, com massa 28 g/mol.</li><li>Divida a massa média pela massa da unidade.</li><li>56.000 ÷ 28 = 2.000.</li><li>São cerca de 2.000 unidades por cadeia, em média.</li></ol><p>Como é uma média, existem cadeias maiores e menores na mesma amostra.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Polímero é cadeia longa de monômeros. Termoplástico remolda; termorrígido não. Massa molar média define resistência e processamento.</p></section>`,
    review: `<h2>Revisão · conceito de polímero</h2><ul><li>Monômero é a unidade repetida.</li><li>Grau de polimerização é o número de unidades.</li><li>Termoplástico amolece com calor.</li><li>Termorrígido tem ligações cruzadas.</li><li>Polímero tem massa molar média, não única.</li></ul><p><strong>Teste rápido:</strong> 56.000 g/mol de polietileno equivale a cerca de 2.000 unidades.</p>`,
    questions: [
      {question:'A unidade que se repete na formação do polímero é o:',options:['catalisador','monômero','oligômero','solvente','aditivo'],answer:1,explanation:'Os monômeros se unem em cadeia durante a polimerização.'},
      {question:'Um polímero termoplástico, ao ser aquecido:',options:['carboniza sempre','amolece e pode ser remoldado','se torna termorrígido','perde todos os monômeros','não muda'],answer:1,explanation:'As cadeias se afastam e deslizam, permitindo nova moldagem.'},
      {question:'Polímeros termorrígidos se caracterizam por:',options:['cadeias lineares','ligações cruzadas formando rede','baixa massa molar','serem solúveis em água','fundirem fácil'],answer:1,explanation:'A rede tridimensional impede o amolecimento por calor.'},
      {question:'O polietileno é obtido a partir do:',options:['eteno','propano','benzeno','vinilcloreto','estireno'],answer:0,explanation:'O eteno se polimeriza por adição em cadeia.'},
      {question:'A massa molar de um polímero é expressa como média porque:',options:['todas as cadeias são iguais','há distribuição de tamanhos','não tem carbono','é um sal','é sempre monômero'],answer:1,explanation:'A amostra contém cadeias de comprimentos variados.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Polímeros de Adição': {
    intro: 'A polimerização por adição cresce pela abertura de duplas ligações. É o caminho do polietileno, do PVC e do poliestireno.',
    article: `
      <section id="mecanismo"><h2>Como a cadeia cresce</h2>
      <p>Um iniciador forma um radical ou um íon que ataca a dupla ligação do monômero. A dupla se abre e o centro ativo se desloca para a ponta da cadeia.</p>
      <p>O processo se repete milhares de vezes em segundos. A cadeia cresce até que duas extremidades reajam entre si e encerrem a reação.</p>
      <p>Não há perda de átomos: todos os átomos do monômero entram na cadeia. Por isso a massa molar do polímero é múltiplo da massa do monômero.</p>
      <figure class="visual-block"><figcaption>Adição em cadeia</figcaption><p>Iniciação: forma o centro ativo</p><p>Propagação: a cadeia cresce</p><p>Terminação: centros ativos se anulam</p><p>Sem subproduto</p></figure></section>
      <section id="exemplos"><h2>Os principais produtos</h2>
      <p>Polietileno, do eteno: sacolas e embalagens. O de baixa densidade é ramificado e flexível; o de alta densidade é linear e rígido.</p>
      <p>PVC, do cloroeteno: tubos, perfis e forros. É rígido puro e recebe plastificantes para ficar flexível.</p>
      <p>Poliestireno, do estireno: embalagens e isolamento. O expandido é leve e cheio de gás preso na estrutura.</p>
      <div class="lesson-note"><strong>Estereorregularidade</strong><p>Com catalisadores especiais, os grupos laterais se organizam todos do mesmo lado, formando polímeros mais cristalinos, mais rígidos e com maior ponto de fusão.</p></div></section>
      <section id="copolimeros"><h2>Copolímeros</h2>
      <p>Combinando monômeros, ajustam-se propriedades. O ABS une acrilonitrila, butadieno e estireno e ganha resistência a impacto.</p>
      <p>A distribuição dos monômeros na cadeia muda o resultado: alternada, aleatória ou em blocos produzem materiais diferentes.</p>
      <p>Essa é uma das razões do plástico ser tão versátil: pequenas mudanças na receita geram grandes diferenças de comportamento.</p></section>
      <section id="resolucao"><h2>Identificando o monômero</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual monômero origina o polipropileno?</h3><ol><li>A unidade repetida é –CH₂–CH(CH₃)–.</li><li>Reconstrua a dupla entre os dois carbonos da unidade.</li><li>Obtém-se CH₂=CH–CH₃, o propeno.</li><li>O polímero é o polipropileno, usado em potes e para-choques.</li></ol><p>Em polímeros de adição, basta recolocar a dupla para achar o monômero.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Adição abre duplas, sem subproduto. PE, PVC e PS são exemplos. Copolímeros ajustam propriedades. Basta recolocar a dupla para achar o monômero.</p></section>`,
    review: `<h2>Revisão · polímeros de adição</h2><ul><li>Iniciação, propagação e terminação.</li><li>Não há subproduto na reação.</li><li>PE vem do eteno; PVC, do cloroeteno.</li><li>Copolímeros combinam monômeros.</li><li>Recolocar a dupla revela o monômero.</li></ul><p><strong>Teste rápido:</strong> –CH₂–CH(CH₃)– vem do propeno.</p>`,
    questions: [
      {question:'Na polimerização por adição, a cadeia cresce pela:',options:['saída de água','abertura de duplas ligações','hidrólise de ésteres','neutralização','oxidação de álcoois'],answer:1,explanation:'A dupla se abre e liga o monômero à ponta ativa da cadeia.'},
      {question:'Um subproduto típico da polimerização por adição é:',options:['água','nenhum, pois todos os átomos entram','ácido clorídrico','amônia','gás carbônico'],answer:1,explanation:'A massa do polímero é múltipla da massa do monômero.'},
      {question:'O PVC é obtido a partir do:',options:['eteno','propeno','cloroeteno','estireno','butadieno'],answer:2,explanation:'O cloroeteno, ou cloreto de vinila, origina o PVC.'},
      {question:'O poliestireno expandido é leve porque:',options:['tem baixa massa molar','contém gás preso na estrutura','é um copolímero','é termorrígido','tem ligações cruzadas'],answer:1,explanation:'O gás expande a massa fundida e fica aprisionado nas células.'},
      {question:'O ABS é um exemplo de:',options:['homopolímero','copolímero de três monômeros','polímero natural','oligômero','termorrígido simples'],answer:1,explanation:'Une acrilonitrila, butadieno e estireno.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Polímeros de Condensação': {
    intro: 'Na condensação, os monômeros se unem e liberam uma molécula pequena. É assim que nascem o náilon e o PET.',
    article: `
      <section id="mecanismo"><h2>União com perda</h2>
      <p>Monômeros com dois grupos funcionais reagem nas extremidades e formam ligações, liberando água ou outra molécula pequena, como HCl.</p>
      <p>Como cada monômero tem dois grupos, a cadeia cresce nos dois sentidos. O resultado é um polímero linear de alto peso molecular.</p>
      <p>Ao contrário da adição, a massa do polímero não é múltiplo exato da massa do monômero: parte dos átomos foi perdida como subproduto.</p>
      <figure class="visual-block"><figcaption>Condensação</figcaption><p>Dois grupos funcionais por monômero</p><p>Formação de ligação e saída de água</p><p>Cadeia cresce nas duas pontas</p><p>Exemplos: náilon e PET</p></figure></section>
      <section id="poliamida"><h2>Náilon: a poliamida</h2>
      <p>O náilon 6,6 vem do ácido adípico e da hexametilenodiamina. A reação entre carboxila e amina forma ligação amida e libera água.</p>
      <p>As ligações amida fazem pontes de hidrogênio entre cadeias, o que dá resistência e ponto de fusão alto. Por isso o náilon é usado em fibras e engrenagens.</p>
      <p>Proteínas também são poliamidas: a ligação peptídica é uma amida, o que mostra a proximidade entre a química de síntese e a biologia.</p>
      <div class="lesson-note"><strong>Poliéster e PET</strong><p>Ácido tereftálico e etilenoglicol formam ligações éster, liberando água. O PET é rígido, transparente e reciclável, o que explica o uso em garrafas.</p></div></section>
      <section id="comparacao"><h2>Adição e condensação lado a lado</h2>
      <p>Adição: monômero com insaturação, sem subproduto, cadeia cresce por abertura da dupla.</p>
      <p>Condensação: monômero com dois grupos funcionais, com subproduto, cadeia cresce por ligação entre grupos.</p>
      <p>Condensação exige controlar a estequiometria e remover o subproduto para deslocar o equilíbrio e obter massa molar alta.</p></section>
      <section id="resolucao"><h2>Reconhecendo o tipo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um polímero é formado por ácido e álcool, com liberação de água. Que tipo é e que ligação se forma?</h3><ol><li>Há dois grupos funcionais por monômero.</li><li>A água é liberada na união.</li><li>Ácido com álcool forma éster.</li><li>É uma policondensação, e a ligação é éster.</li></ol><p>Se o polímero libera água e tem ligação éster entre unidades, trata-se de um poliéster, como o PET.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Condensação libera molécula pequena. Náilon é poliamida; PET é poliéster. Estes exigem dois grupos funcionais por monômero.</p></section>`,
    review: `<h2>Revisão · polímeros de condensação</h2><ul><li>Reação libera água ou outra molécula pequena.</li><li>Monômeros têm dois grupos funcionais.</li><li>Náilon: ligação amida.</li><li>PET: ligação éster.</li><li>Proteínas são poliamidas naturais.</li></ul><p><strong>Teste rápido:</strong> ácido com álcool gera poliéster e água.</p>`,
    questions: [
      {question:'Na policondensação, a massa do polímero:',options:['é múltiplo exato do monômero','é menor que a soma das massas dos monômeros','é sempre igual','não depende do monômero','dobra sempre'],answer:1,explanation:'Parte da massa sai como subproduto, como a água.'},
      {question:'O náilon é classificado como:',options:['poliéster','poliamida','poliéster saturado','poliuretano','policarbonato'],answer:1,explanation:'A ligação entre carboxila e amina forma amida.'},
      {question:'O PET é obtido pela reação entre ácido tereftálico e:',options:['etanol','etilenoglicol','glicerol','metanol','fenol'],answer:1,explanation:'Ácido com álcool forma ligação éster.'},
      {question:'As ligações amida entre cadeias de náilon são responsáveis por:',options:['baixa resistência','pontes de hidrogênio e alta resistência','solubilidade em água','cor','elasticidade apenas'],answer:1,explanation:'As pontes de hidrogênio aproximam as cadeias e elevam o ponto de fusão.'},
      {question:'A ligação peptídica das proteínas é uma ligação do tipo:',options:['éster','amida','éter','aldol','acetálica'],answer:1,explanation:'É formada entre o grupo carboxila e o grupo amina de aminoácidos.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Borrachas': {
    intro: 'Uma borracha precisa esticar e voltar ao lugar. Essa elasticidade vem de cadeias longas com poucas ligações entre si.',
    article: `
      <section id="natural"><h2>Borracha natural</h2>
      <p>O látex do seringueiro é uma dispersão de poli-isopreno, cujo monômero é o isopreno, o 2-metil-1,3-butadieno.</p>
      <p>As cadeias se enrolam e, ao serem esticadas, se alinham. Quando a força cessa, voltam ao enrolamento: é a elasticidade.</p>
      <p>A borracha natural pura é mole no calor e quebradiça no frio, o que limita seu uso sem processamento.</p>
      <figure class="visual-block"><figcaption>Elasticidade</figcaption><p>Cadeias enroladas</p><p>Estiramento: cadeias se alinham</p><p>Retorno: enrolamento espontâneo</p><p>Vulcanização fixa o comportamento</p></figure></section>
      <section id="vulcanizacao"><h2>Vulcanização</h2>
      <p>Goodyear descobriu que aquecer borracha com enxofre forma pontes entre as cadeias. O material fica mais resistente e menos sensível à temperatura.</p>
      <p>Poucas ligações cruzadas dão flexibilidade; muitas tornam o material rígido, como no ébonite, usado em baterias.</p>
      <p>A quantidade de enxofre é o principal ajuste de receita: ela define se o produto será um pneu flexível ou uma peça dura.</p>
      <div class="lesson-note"><strong>Por que não derrete</strong><p>As ligações cruzadas impedem que as cadeias deslizem livremente. Por isso a borracha vulcanizada não é termoplástica: ela não pode ser simplesmente refundida e remoldada.</p></div></section>
      <section id="sintetica"><h2>Borracha sintética</h2>
      <p>O SBR, copolímero de estireno e butadieno, é a borracha sintética mais usada em pneus. O neoprene, com cloro, resiste melhor a óleo e calor.</p>
      <p>A escolha depende do ambiente: pneus de carga, mangueiras industriais e solas exigem formulações diferentes de elastômero, carga e antioxidante.</p>
      <p>O negro de fumo é adicionado para aumentar resistência ao desgaste e à tração, além de proteger contra radiação ultravioleta.</p></section>
      <section id="resolucao"><h2>Comparando comportamento</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que a borracha vulcanizada não pode ser reciclada por fusão como o polietileno?</h3><ol><li>O polietileno tem cadeias independentes.</li><li>A borracha vulcanizada tem ligações cruzadas entre cadeias.</li><li>O calor não consegue separar a rede sem degradar as cadeias.</li><li>Por isso a reciclagem é feita por moagem e reuso, não por refundição.</li></ol><p>É a mesma razão pela qual termorrígidos exigem rotas de reciclagem diferentes dos termoplásticos.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Borracha natural é poli-isopreno. Vulcanização liga cadeias com enxofre. SBR é sintética. Ligações cruzadas impedem a fusão.</p></section>`,
    review: `<h2>Revisão · borrachas</h2><ul><li>Borracha natural: poli-isopreno.</li><li>Elasticidade vem do enrolamento das cadeias.</li><li>Vulcanização liga cadeias com enxofre.</li><li>Mais enxofre, material mais rígido.</li><li>SBR é copolímero de estireno e butadieno.</li></ul><p><strong>Teste rápido:</strong> a vulcanização usa enxofre para criar pontes entre cadeias.</p>`,
    questions: [
      {question:'O monômero da borracha natural é o:',options:['isopreno','eteno','estireno','butadieno puro','cloropreno'],answer:0,explanation:'O poli-isopreno é formado por unidades de isopreno.'},
      {question:'A vulcanização consiste em:',options:['dissolver a borracha','formar ligações cruzadas com enxofre','adicionar água','fundir a borracha','retirar o carbono'],answer:1,explanation:'As pontes de enxofre unem as cadeias e aumentam a resistência.'},
      {question:'Quanto maior a quantidade de enxofre na vulcanização, o material fica:',options:['mais mole','mais rígido','mais solúvel','mais transparente','mais poroso'],answer:1,explanation:'Mais ligações cruzadas restringem o movimento das cadeias.'},
      {question:'O SBR é um copolímero de:',options:['eteno e propeno','estireno e butadieno','cloroeteno e eteno','isopreno e enxofre','ácido e álcool'],answer:1,explanation:'É a borracha sintética mais usada em pneus.'},
      {question:'A borracha vulcanizada não funde como o polietileno porque:',options:['tem cadeias curtas','possui rede de ligações cruzadas','é inorgânica','não tem carbono','é solúvel em água'],answer:1,explanation:'A rede impede o deslizamento das cadeias sob calor.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Plásticos, Fibras e Contexto Ambiental': {
    intro: 'Cada aplicação pede um polímero com propriedades específicas. E todo plástico usado vira um problema de destinação.',
    article: `
      <section id="plasticos"><h2>Plásticos e suas siglas</h2>
      <p>Os plásticos são identificados por números de reciclagem: 1 PET, 2 PEAD, 3 PVC, 4 PEBD, 5 PP, 6 PS e 7 outros.</p>
      <p>Cada um tem ponto de fusão e comportamento próprios. Misturá-los na reciclagem gera material de baixa qualidade.</p>
      <p>O polipropileno, por exemplo, suporta calor e é usado em potes de alimento; o PET é rígido e transparente, ideal para garrafas.</p>
      <figure class="visual-block"><figcaption>Famílias de uso</figcaption><p>Plásticos: embalagens e peças</p><p>Fibras: tecidos e cordas</p><p>Elastômeros: pneus e vedações</p><p>Revestimentos e adesivos</p></figure></section>
      <section id="fibras"><h2>Fibras têxteis</h2>
      <p>Fibras naturais vêm de plantas e animais: algodão, linho, lã e seda. Fibras sintéticas vêm de polímeros: poliéster, náilon e acrílico.</p>
      <p>A fabricação de fibra exige estirar a massa polimérica para alinhar as cadeias na direção do fio, o que aumenta a resistência.</p>
      <p>Fibras sintéticas secam rápido e são resistentes, mas liberam microplásticos na lavagem, um problema ambiental crescente.</p>
      <div class="lesson-note"><strong>Microplásticos</strong><p>Partículas menores que 5 mm vêm da fragmentação de resíduos e das fibras têxteis. Elas entram na cadeia alimentar e chegam à água potável, com efeitos ainda em estudo.</p></div></section>
      <section id="ambiental"><h2>Destino e degradação</h2>
      <p>Polímeros sintéticos são resistentes à degradação biológica porque a cadeia carbônica é pouco reativa para as enzimas conhecidas.</p>
      <p>No ambiente, o plástico se fragmenta pela luz e pelo atrito, mas não desaparece. A biodegradação completa pode levar séculos.</p>
      <p>Alternativas incluem reciclagem mecânica e química, uso de biopolímeros e design para desmontagem, reduzindo a mistura de materiais.</p></section>
      <section id="resolucao"><h2>Decidindo o destino</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que uma embalagem com várias camadas de plásticos diferentes é difícil de reciclar?</h3><ol><li>Cada camada tem um polímero e um ponto de fusão distinto.</li><li>Não é possível separar por fusão sem degradar uma delas.</li><li>Também não há solvente seletivo viável em escala.</li><li>O resultado é incineração com recuperação de energia ou aterro.</li></ol><p>Projetar monomaterial, ou camadas compatíveis, é a solução na origem, mais eficaz que separar depois.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Siglas 1 a 7 identificam os plásticos. Fibras sintéticas liberam microplásticos. Polímeros sintéticos resistem à degradação e exigem projeto desde a origem.</p></section>`,
    review: `<h2>Revisão · plásticos e ambiente</h2><ul><li>1 PET, 2 PEAD, 3 PVC, 4 PEBD, 5 PP, 6 PS.</li><li>Misturar polímeros piora a reciclagem.</li><li>Fibras sintéticas liberam microplásticos.</li><li>Degradação de plásticos é lentíssima.</li><li>Material único facilita a reciclagem.</li></ul><p><strong>Teste rápido:</strong> embalagem multicamada é difícil de reciclar por causa da mistura de polímeros.</p>`,
    questions: [
      {question:'O número 5 no símbolo de reciclagem corresponde ao:',options:['PET','polipropileno','PVC','poliestireno','PEAD'],answer:1,explanation:'A sigla 5 indica polipropileno.'},
      {question:'A reciclagem de plásticos misturados é problemática porque:',options:['não há coleta','os polímeros têm propriedades incompatíveis','o material é radioativo','não existem máquinas','o plástico é leve'],answer:1,explanation:'A mistura compromete as propriedades do material reciclado.'},
      {question:'Fibras têxteis sintéticas contribuem para a poluição por:',options:['metais pesados','microplásticos','ozônio','ruído','calor'],answer:1,explanation:'A lavagem libera fibras microscópicas que chegam aos rios e oceanos.'},
      {question:'A resistência dos polímeros sintéticos à degradação biológica deve-se a:',options:['presença de metais','cadeias carbônicas pouco reativas às enzimas','alto teor de água','serem solúveis','baixa massa molar'],answer:1,explanation:'Sem enzimas capazes de quebrar essas cadeias, a biodegradação é lenta.'},
      {question:'A solução mais eficaz para embalagens de difícil reciclagem é:',options:['enterrar','projetar com material único ou camadas compatíveis','incinerar sem controle','usar mais aditivos','misturar tudo'],answer:1,explanation:'O design na origem evita o problema de separação depois.'}
    ]
  }
};
