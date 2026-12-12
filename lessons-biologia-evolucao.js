// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaEvolucao = {
  'biologia::Evolução, Forma e Função dos Seres Vivos::Origem da Vida': {
    intro: 'Como a matéria inerte se organizou em algo vivo é uma das perguntas mais antigas da ciência. As respostas mudaram muito desde Pasteur.',
    article: `
      <section id="abiogenese"><h2>Biogênese e abiogênese</h2>
      <p>Durante séculos, acreditou-se em geração espontânea: vida surgindo de matéria em decomposição.</p>
      <p>Pasteur, no século XIX, mostrou que caldos esterilizados permanecem estéreis se protegidos de micro-organismos. Ficou estabelecido que todo ser vivo vem de outro ser vivo.</p>
      <p>Isso não encerra a questão da origem: apenas indica que a origem da primeira célula ocorreu em condições muito diferentes das atuais.</p>
      <figure class="visual-block"><figcaption>Terra primitiva</figcaption><p>Atmosfera sem oxigênio livre</p><p>Descargas elétricas e radiação</p><p>Oceanos quentes e compostos simples</p><p>Formação de moléculas orgânicas</p></figure></section>
      <section id="oparin"><h2>Oparin e Haldane</h2>
      <p>Nos anos 1920, propuseram que moléculas orgânicas se formaram espontaneamente na atmosfera e se acumularam nos oceanos, formando um caldo primordial.</p>
      <p>Essas moléculas se agregariam em estruturas delimitadas por membranas, precursoras das células.</p>
      <p>Em 1953, Miller e Urey testaram a ideia: com metano, amônia, hidrogênio e água, submetidos a descargas elétricas, obtiveram aminoácidos.</p>
      <div class="lesson-note"><strong>Mundo do RNA</strong><p>O RNA pode guardar informação e catalisar reações, como nas ribozimas. Isso o torna candidato a molécula anterior ao DNA e às proteínas, que não acumulam as duas funções sozinhas.</p></div></section>
      <section id="lucca"><h2>LUCA e a primeira célula</h2>
      <p>O último ancestral comum universal é chamado de LUCA. Ele não foi o primeiro ser vivo, mas o ancestral de toda a vida atual.</p>
      <p>Comparando genes de bactérias, arqueias e eucariontes, estima-se que LUCA já tinha metabolismo e membrana, há cerca de 3,5 a 4 bilhões de anos.</p>
      <p>A vida mais antiga documentada em rochas tem cerca de 3,5 bilhões de anos, o que dá a escala do problema.</p></section>
      <section id="resolucao"><h2>Interpretando o experimento de Miller</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Miller obteve aminoácidos, mas não células. O que o experimento demonstrou?</h3><ol><li>Ele testou a hipótese de síntese de moléculas orgânicas na Terra primitiva.</li><li>Obteve aminoácidos, componente de proteínas.</li><li>Não produziu célula viva nem replicação.</li><li>Conclui-se que a etapa química é plausível, não que a célula tenha sido obtida.</li></ol><p>Confundir as duas conclusões é o erro mais comum ao interpretar esse resultado.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Pasteur derrubou a geração espontânea. Oparin e Haldane, o caldo primordial. Miller obteve aminoácidos. LUCA é o ancestral comum.</p></section>`,
    review: `<h2>Revisão · origem da vida</h2><ul><li>Pasteur confirmou a biogênese.</li><li>Oparin e Haldane propuseram o caldo primordial.</li><li>Miller gerou aminoácidos em laboratório.</li><li>RNA pode guardar informação e catalisar.</li><li>LUCA é o ancestral comum universal.</li></ul><p><strong>Teste rápido:</strong> Miller demonstrou a síntese de moléculas orgânicas, não a origem da célula.</p>`,
    questions: [
      {question:'O experimento de Pasteur demonstrou que:',options:['a vida surge de matéria morta','micro-organismos vêm de outros micro-organismos','o ar gera vida','a carne apodrecida gera larvas','o caldo é estéril'],answer:1,explanation:'Ele refutou a geração espontânea com frascos de pescoço curvo.'},
      {question:'A hipótese do caldo primordial é atribuída a:',options:['Miller e Urey','Oparin e Haldane','Darwin e Wallace','Pasteur e Koch','Watson e Crick'],answer:1,explanation:'Eles propuseram a acumulação de compostos orgânicos nos oceanos primitivos.'},
      {question:'O experimento de Miller e Urey produziu:',options:['células completas','aminoácidos','DNA','vírus','organelas'],answer:1,explanation:'Com gases simples e descargas elétricas, formaram-se aminoácidos.'},
      {question:'O RNA é candidato a anteceder o DNA porque:',options:['é mais estável','guarda informação e catalisa reações','é mais largo','não tem bases','tem uracila'],answer:1,explanation:'As ribozimas mostram que RNA pode ser catalisador.'},
      {question:'LUCA representa:',options:['o primeiro ser vivo','o último ancestral comum de toda a vida atual','uma bactéria atual','um vírus','um fóssil de planta'],answer:1,explanation:'Todos os seres atuais descendem dessa população ancestral.'}
    ]
  },
  'biologia::Evolução, Forma e Função dos Seres Vivos::Teorias Evolutivas': {
    intro: 'Lamarck e Darwin propuseram explicar a mudança das espécies. A diferença entre eles é o mecanismo, não a constatação de que há evolução.',
    article: `
      <section id="lamarck"><h2>Lamarck</h2>
      <p>Lamarck propôs que o uso de uma estrutura a fortalece e o desuso a enfraquece, e que essas mudanças poderiam ser transmitidas aos filhos.</p>
      <p>O exemplo clássico é o pescoço das girafas, esticado pelo esforço para alcançar folhas altas.</p>
      <p>A parte de herança de caracteres adquiridos foi refutada, mas a ideia de que o ambiente muda os seres representou um avanço importante.</p>
      <figure class="visual-block"><figcaption>Dois mecanismos</figcaption><p>Lamarck: uso e desuso, herança adquirida</p><p>Darwin: variação e seleção natural</p><p>Darwin: o ambiente seleciona, não transforma</p><p>Síntese moderna: genética e seleção</p></figure></section>
      <section id="darwin"><h2>Darwin e a seleção natural</h2>
      <p>Nas populações existe variação, e nascem mais indivíduos do que o ambiente suporta. Alguns têm traços que favorecem a sobrevivência.</p>
      <p>Esses indivíduos deixam mais descendentes, e os traços se tornam mais comuns na população ao longo das gerações.</p>
      <p>Wallace chegou a conclusões semelhantes de forma independente, o que levou à publicação conjunta em 1858.</p>
      <div class="lesson-note"><strong>Seleção não é esforço</strong><p>O indivíduo não "se adapta" por vontade. A variação já existe antes da pressão ambiental; a seleção apenas muda a frequência das variantes na população.</p></div></section>
      <section id="sintese-moderna"><h2>Síntese moderna</h2>
      <p>Com a genética de populações, a seleção natural foi integrada à herança mendeliana, formando o neodarwinismo.</p>
      <p>A variável de análise passa a ser a frequência de alelos na população, não o indivíduo.</p>
      <p>Depois vieram refinamentos: neutralismo, equilíbrio pontuado e evo-devo, que trata do papel da regulação do desenvolvimento.</p></section>
      <section id="resolucao"><h2>Separando os modelos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Bactérias resistentes a antibiótico: o que explica melhor?</h3><ol><li>Antes do contato, já existiam bactérias com genes de resistência.</li><li>O antibiótico elimina as sensíveis.</li><li>As resistentes sobrevivem e se multiplicam.</li><li>É seleção natural, não adaptação induzida pela droga.</li></ol><p>Se a resistência fosse adquirida por uso, ela surgiria só após exposição. Os dados mostram variantes pré-existentes, selecionadas.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Lamarck: uso e desuso com herança adquirida. Darwin: variação prévia e seleção. Síntese moderna une genética e seleção.</p></section>`,
    review: `<h2>Revisão · teorias evolutivas</h2><ul><li>Lamarck propôs herança de caracteres adquiridos.</li><li>Darwin propôs seleção natural.</li><li>Wallace chegou à mesma ideia.</li><li>A variação existe antes da seleção.</li><li>Síntese moderna integra genética de populações.</li></ul><p><strong>Teste rápido:</strong> resistência a antibióticos é seleção de variantes preexistentes.</p>`,
    questions: [
      {question:'A ideia de herança de caracteres adquiridos é associada a:',options:['Darwin','Lamarck','Wallace','Mendel','Haldane'],answer:1,explanation:'Lamarck defendia que o uso podia ser transmitido.'},
      {question:'Na seleção natural, a variação:',options:['surge em resposta à necessidade','existe previamente na população','é criada pelo ambiente','não tem papel','só aparece em plantas'],answer:1,explanation:'O ambiente seleciona o que já está presente.'},
      {question:'A unidade de análise no neodarwinismo é:',options:['o indivíduo','a frequência de alelos na população','o órgão','a célula','a espécie isolada'],answer:1,explanation:'Populações evoluem pela mudança de frequências gênicas.'},
      {question:'Darwin e Wallace publicaram juntos porque:',options:['eram irmãos','chegaram a conclusões semelhantes de forma independente','trabalhavam no mesmo laboratório','Mendel pediu','estudaram a mesma ilha'],answer:1,explanation:'A correspondência de 1858 reuniu as duas propostas.'},
      {question:'Bactérias resistentes surgem porque:',options:['o antibiótico ensina a resistir','há variantes resistentes selecionadas pela droga','a bactéria se adapta por vontade','ocorre mutação dirigida','o antibiótico é fraco'],answer:1,explanation:'A exposição elimina as sensíveis e seleciona as resistentes.'}
    ]
  },
  'biologia::Evolução, Forma e Função dos Seres Vivos::Evidências da Evolução': {
    intro: 'Nenhuma observação isolada prova a evolução. O que convence é a convergência de evidências vindas de áreas independentes.',
    article: `
      <section id="fosseis"><h2>Fósseis e tempo geológico</h2>
      <p>Fósseis mostram formas que não existem mais e sequências de mudança ao longo das camadas de rocha.</p>
      <p>Formas de transição ligam grupos: Archaeopteryx tem penas e asas, mas também dentes e cauda óssea de dinossauro.</p>
      <p>A datação radiométrica coloca esses achados em uma linha de tempo coerente com a idade da Terra, cerca de 4,5 bilhões de anos.</p>
      <figure class="visual-block"><figcaption>Tipos de evidência</figcaption><p>Fósseis e datação</p><p>Anatomia comparada</p><p>Embriologia e genética</p><p>Biogeografia e observação direta</p></figure></section>
      <section id="anatomia"><h2>Anatomia comparada</h2>
      <p>Estruturas homólogas têm a mesma origem embrionária e organização, mesmo com funções diferentes, como o braço humano e a asa do morcego.</p>
      <p>Estruturas análogas têm função semelhante, mas origens diferentes, como as asas de insetos e de aves.</p>
      <p>Órgãos vestigiais, como o cóccix humano, são resquícios reduzidos de estruturas funcionais em ancestrais.</p>
      <div class="lesson-note"><strong>Homologia e analogia</strong><p>Homologia indica ancestralidade comum; analogia indica convergência, resultado de pressões ambientais semelhantes. Confundir as duas é o erro mais comum em provas.</p></div></section>
      <section id="moleculas"><h2>Moléculas e desenvolvimento</h2>
      <p>Todos os organismos usam DNA, RNA e o mesmo código genético, o que indica origem comum.</p>
      <p>Quanto mais próximas duas espécies, mais parecidas são suas sequências de genes, como o citocromo c.</p>
      <p>A embriologia mostra estágios iniciais semelhantes entre vertebrados, e a genética do desenvolvimento explica como pequenas mudanças regulatórias geram grandes diferenças de forma.</p></section>
      <section id="resolucao"><h2>Classificando evidências</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>A asa de uma ave e a de uma mosca são homólogas?</h3><ol><li>Compare origem embrionária: uma vem do membro anterior, a outra, da parede do tórax.</li><li>A estrutura interna é completamente diferente.</li><li>A função é a mesma: voar.</li><li>Logo, são análogas, não homólogas.</li></ol><p>Função igual não implica parentesco; o critério é a origem e a organização da estrutura.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Fósseis, homologia, vestígios, embriologia, moléculas e biogeografia convergem. Homologia indica parentesco; analogia, convergência.</p></section>`,
    review: `<h2>Revisão · evidências</h2><ul><li>Fósseis de transição ligam grupos.</li><li>Homólogas: mesma origem, funções diferentes.</li><li>Análogas: mesma função, origens diferentes.</li><li>Órgãos vestigiais indicam ancestralidade.</li><li>Código genético universal sugere origem comum.</li></ul><p><strong>Teste rápido:</strong> asa de ave e de inseto são estruturas análogas.</p>`,
    questions: [
      {question:'Estruturas homólogas indicam:',options:['convergência adaptativa','ancestralidade comum','ausência de função','mutação recente','seleção artificial'],answer:1,explanation:'Compartilham origem embrionária e organização.'},
      {question:'A asa de inseto e a de ave são exemplo de:',options:['homologia','analogia','órgão vestigial','especiação','deriva'],answer:1,explanation:'Mesma função com origens diferentes.'},
      {question:'O cóccix humano é considerado:',options:['órgão homólogo','órgão vestigial','estrutura análoga','mutação','fóssil'],answer:1,explanation:'É um resquício reduzido de estrutura ancestral.'},
      {question:'O código genético ser universal sugere:',options:['que cada espécie surgiu isolada','origem comum a todos os seres vivos','que não há evolução','que o DNA é recente','que os vírus são ancestrais'],answer:1,explanation:'O compartilhamento de um mesmo sistema indica ancestralidade.'},
      {question:'Fósseis de transição são importantes porque:',options:['mostram formas com características de dois grupos','provam que não há evolução','são sempre completos','só existem em laboratório','indicam mutação dirigida'],answer:0,explanation:'Eles documentam a passagem gradual entre grupos.'}
    ]
  },
  'biologia::Evolução, Forma e Função dos Seres Vivos::Mecanismos Evolutivos': {
    intro: 'Seleção natural é o mecanismo mais famoso, mas não o único. Deriva, fluxo gênico e mutação também mudam as populações.',
    article: `
      <section id="variacao"><h2>Fontes de variação</h2>
      <p>A mutação cria alelos novos. A recombinação, na meiose, embaralha alelos existentes e gera combinações inéditas.</p>
      <p>A reprodução sexuada acelera a variabilidade, o que ajuda a população a responder a mudanças ambientais.</p>
      <p>Sem variação não há seleção: se todos os indivíduos são iguais, nenhum pode ser favorecido.</p>
      <figure class="visual-block"><figcaption>Quatro forças</figcaption><p>Mutação: cria alelos</p><p>Seleção natural: filtra variantes</p><p>Deriva genética: sorteio</p><p>Fluxo gênico: migração</p></figure></section>
      <section id="selecao"><h2>Tipos de seleção</h2>
      <p>Na seleção direcional, um extremo é favorecido e a média se desloca, como no aumento da resistência a antibióticos.</p>
      <p>Na estabilizadora, os extremos são desfavorecidos e a média se mantém, como no peso ao nascer humano.</p>
      <p>Na disruptiva, os dois extremos são favorecidos, o que pode levar à separação em duas populações.</p>
      <div class="lesson-note"><strong>Deriva genética</strong><p>Em populações pequenas, a sorte tem papel grande. O efeito do gargalo ocorre quando a população cai muito; o efeito fundador, quando poucos indivíduos colonizam uma área nova. Nos dois casos, a frequência dos alelos muda sem relação com adaptação.</p></div></section>
      <section id="fluxo"><h2>Fluxo gênico e acasalamento</h2>
      <p>Migração entre populações transfere alelos e reduz diferenças entre grupos. É o fluxo gênico.</p>
      <p>Acasalamento preferencial, como a escolha por traços específicos, também altera frequências ao longo do tempo.</p>
      <p>Seleção sexual explica ornamentos vistosos: o traço pode reduzir a sobrevivência e aumentar o sucesso reprodutivo.</p></section>
      <section id="resolucao"><h2>Interpretando um caso</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma ilha recebe 20 aves de uma espécie com baixa variabilidade. O que esperar?</h3><ol><li>A população inicial é pequena, então a deriva é forte.</li><li>É também um efeito fundador: só uma amostra do pool gênico chegou.</li><li>Alelos raros na origem podem se tornar comuns aqui.</li><li>A baixa variabilidade reduz a capacidade de resposta a mudanças.</li></ol><p>Populações insulares pequenas tendem a acumular diferenças por sorte, não necessariamente por adaptação.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Mutação, recombinação, seleção, deriva e fluxo gênico. Seleção direcional, estabilizadora e disruptiva. Deriva age mais em populações pequenas.</p></section>`,
    review: `<h2>Revisão · mecanismos</h2><ul><li>Mutação cria alelos novos.</li><li>Recombinação embaralha alelos.</li><li>Seleção direcional desloca a média.</li><li>Deriva é sorte e domina em populações pequenas.</li><li>Fluxo gênico reduz diferenças entre populações.</li></ul><p><strong>Teste rápido:</strong> efeito fundador é deriva, não adaptação.</p>`,
    questions: [
      {question:'A mutação é importante na evolução porque:',options:['elimina alelos','cria novos alelos','aumenta a população','reduz a variabilidade','impede a seleção'],answer:1,explanation:'É a fonte primária de variação genética.'},
      {question:'A seleção estabilizadora:',options:['favorece um extremo','favorece a média e desfavorece extremos','favorece os dois extremos','elimina a variação toda','não existe'],answer:1,explanation:'Ela mantém o valor médio da população.'},
      {question:'O efeito do gargalo populacional é um caso de:',options:['seleção natural','deriva genética','fluxo gênico','mutação dirigida','recombinação'],answer:1,explanation:'A amostra reduzida altera frequências por sorte.'},
      {question:'A migração entre populações promove:',options:['isolamento total','fluxo gênico e homogeneização','perda de variabilidade sempre','especiação imediata','mutação'],answer:1,explanation:'A troca de indivíduos reduz diferenças entre grupos.'},
      {question:'A cauda do pavão é explicada por:',options:['seleção natural contra predadores','seleção sexual','deriva genética','fluxo gênico','mutação neutra'],answer:1,explanation:'O ornamento aumenta o sucesso reprodutivo, apesar do custo de sobrevivência.'}
    ]
  },
  'biologia::Evolução, Forma e Função dos Seres Vivos::Especiação e Isolamento Reprodutivo': {
    intro: 'Uma espécie pode se dividir em duas. O que separa não é a aparência, mas a capacidade de gerar descendentes férteis.',
    article: `
      <section id="conceito"><h2>O conceito biológico de espécie</h2>
      <p>Espécie é o conjunto de populações que se cruzam na natureza e geram descendentes férteis.</p>
      <p>O critério falha em organismos assexuados e em fósseis, casos em que se usa semelhança genética ou morfológica.</p>
      <p>Cavalos e jumentos geram a mula, que é estéril. Por isso são espécies distintas, apesar de aparentados.</p>
      <figure class="visual-block"><figcaption>Como ocorre a especiação</figcaption><p>Isolamento geográfico</p><p>Divergência por seleção e deriva</p><p>Isolamento reprodutivo</p><p>Duas espécies distintas</p></figure></section>
      <section id="alopatrica"><h2>Especiação alopátrica</h2>
      <p>Uma barreira geográfica, como um rio ou montanha, separa populações e interrompe o fluxo gênico.</p>
      <p>Sem troca de genes, cada grupo acumula diferenças por mutação, seleção e deriva ao longo de milhares de gerações.</p>
      <p>Se o isolamento reprodutivo se completa, os grupos não voltam a se cruzar mesmo quando a barreira desaparece.</p>
      <div class="lesson-note"><strong>Simpátrica</strong><p>Sem barreira geográfica, a especiação pode ocorrer por poliploidia em plantas, por mudança de hospedeiro em insetos ou por seleção sexual dentro da mesma área.</p></div></section>
      <section id="isolamento"><h2>Barreiras reprodutivas</h2>
      <p>Barreiras pré-zigóticas impedem a fecundação: épocas de reprodução diferentes, hábitats distintos, incompatibilidade de órgãos ou de gametas.</p>
      <p>Barreiras pós-zigóticas atuam depois: o híbrido não se desenvolve, é estéril ou tem viabilidade reduzida.</p>
      <p>Quando várias barreiras se somam, o isolamento se torna praticamente definitivo.</p></section>
      <section id="resolucao"><h2>Avaliando um caso</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Duas populações de rãs vivem no mesmo lago, mas uma se reproduz em janeiro e outra em março. Que tipo de barreira é essa?</h3><ol><li>Elas ocupam a mesma área, então não há barreira geográfica.</li><li>O encontro entre elas é impedido pelo calendário reprodutivo.</li><li>A fecundação não ocorre.</li><li>É uma barreira pré-zigótica, temporal.</li></ol><p>Se os gametas se encontrassem e gerassem híbrido estéril, a barreira seria pós-zigótica.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Espécie: cruzamento com descendentes férteis. Alopátrica exige barreira geográfica. Pré-zigótica impede a fecundação; pós, afeta o híbrido.</p></section>`,
    review: `<h2>Revisão · especiação</h2><ul><li>Espécie biológica: descendentes férteis.</li><li>Alopátrica: barreira geográfica.</li><li>Simpátrica: sem barreira, com isolamento reprodutivo.</li><li>Pré-zigótica impede a fecundação.</li><li>Pós-zigótica gera híbrido inviável ou estéril.</li></ul><p><strong>Teste rápido:</strong> mula estéril indica que cavalo e jumento são espécies distintas.</p>`,
    questions: [
      {question:'O critério central do conceito biológico de espécie é:',options:['semelhança física','capacidade de gerar descendentes férteis','mesmo habitat','mesmo tamanho','mesma cor'],answer:1,explanation:'O cruzamento natural com prole fértil define a espécie.'},
      {question:'A especiação alopátrica começa com:',options:['poliploidia','isolamento geográfico','seleção sexual','mutação dirigida','fluxo gênico alto'],answer:1,explanation:'A barreira física interrompe o fluxo gênico.'},
      {question:'A poliploidia é um mecanismo típico de especiação:',options:['alopátrica em animais','simpátrica em plantas','por deriva','por migração','pós-zigótica apenas'],answer:1,explanation:'A duplicação do genoma pode isolar reprodutivamente na mesma área.'},
      {question:'A esterilidade do híbrido é uma barreira:',options:['pré-zigótica','pós-zigótica','geográfica','temporal','comportamental'],answer:1,explanation:'O híbrido se forma, mas não deixa descendentes.'},
      {question:'A ausência de fluxo gênico entre populações separadas leva a:',options:['convergência imediata','acúmulo de diferenças genéticas','extinção sempre','reversão ao ancestral','perda de mutações'],answer:1,explanation:'Sem troca de genes, cada grupo diverge por seleção e deriva.'}
    ]
  },
  'biologia::Evolução, Forma e Função dos Seres Vivos::Adaptação, Forma e Função': {
    intro: 'A forma de um ser vivo não é desenho livre: é resultado de seleção, restrições históricas e compromissos entre funções.',
    article: `
      <section id="adaptacao"><h2>O que é adaptação</h2>
      <p>Adaptação é um traço que aumenta o sucesso reprodutivo em determinado ambiente, por ter sido moldado pela seleção.</p>
      <p>Não é sinônimo de perfeição. Um traço adaptado a um ambiente pode ser desvantajoso em outro.</p>
      <p>Também não há direção de progresso: o que existe é ajuste local, resultado de história e de pressões presentes.</p>
      <figure class="visual-block"><figcaption>Padrões de forma</figcaption><p>Convergência: mesma solução, origens distintas</p><p>Divergência: mesma origem, funções distintas</p><p>Alometria: tamanho muda a proporção</p><p>Compromisso: ganho em uma função, perda em outra</p></figure></section>
      <section id="convergencia"><h2>Convergência e divergência</h2>
      <p>Golfinhos e tubarões têm corpo fusiforme e nadadeiras, mas origens evolutivas muito diferentes: é convergência.</p>
      <p>Os membros anteriores de vertebrados têm a mesma base óssea, usada para nadar, voar, cavar ou segurar: é divergência.</p>
      <p>Em ambos os casos, a função molda a forma, mas o ponto de partida histórico é diferente.</p>
      <div class="lesson-note"><strong>Exaptação</strong><p>Estruturas podem ser recrutadas para funções novas sem terem sido moldadas para isso. As penas surgiram associadas a isolamento térmico e depois foram usadas no voo.</p></div></section>
      <section id="compromissos"><h2>Compromissos e restrições</h2>
      <p>Não existe estrutura ótima para tudo. Um osso mais leve favorece o voo, mas é mais frágil.</p>
      <p>A seleção atua sobre o que existe: a história evolutiva limita as soluções possíveis, o que explica desenhos aparentemente imperfeitos.</p>
      <p>O nervo laríngeo recorrente do girafa é um exemplo de trajeto longo herdado de ancestrais, não de projeto eficiente.</p></section>
      <section id="resolucao"><h2>Lendo uma adaptação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Plantas de deserto têm folhas reduzidas a espinhos. Como isso se explica?</h3><ol><li>A perda de área foliar reduz a transpiração.</li><li>Menos água perdida aumenta a sobrevivência na seca.</li><li>O caule assume a fotossíntese, e os espinhos protegem contra herbívoros.</li><li>É uma adaptação moldada por seleção em ambiente seco.</li></ol><p>O mesmo traço seria desvantajoso em ambiente úmido e sombreado, onde folhas amplas captam mais luz.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Adaptação é ajuste local, não perfeição. Convergência e divergência são padrões distintos. Compromissos e história limitam a forma.</p></section>`,
    review: `<h2>Revisão · adaptação e forma</h2><ul><li>Adaptação aumenta o sucesso reprodutivo local.</li><li>Convergência: mesma solução, origens distintas.</li><li>Divergência: mesma origem, funções distintas.</li><li>Exaptação: função nova em estrutura antiga.</li><li>Compromissos limitam o ótimo.</li></ul><p><strong>Teste rápido:</strong> penas usadas no voo após servirem de isolamento são exaptação.</p>`,
    questions: [
      {question:'Uma adaptação é definida por:',options:['ser perfeita','aumentar o sucesso reprodutivo no ambiente','ser complexa','existir em todas as espécies','ser permanente'],answer:1,explanation:'O critério é o efeito sobre a reprodução no ambiente atual.'},
      {question:'O corpo fusiforme de tubarões e golfinhos é exemplo de:',options:['divergência','convergência','homologia','vestígio','exaptação'],answer:1,explanation:'Soluções semelhantes surgiram em linhagens distintas.'},
      {question:'Os membros anteriores de vertebrados ilustram:',options:['convergência','divergência a partir de estrutura ancestral comum','analogia','deriva','poliploidia'],answer:1,explanation:'A mesma base óssea se especializou em funções diferentes.'},
      {question:'Exaptação é:',options:['uma adaptação perfeita','o uso de estrutura existente para função nova','uma mutação neutra','um órgão vestigial','um híbrido'],answer:1,explanation:'A função muda sem que a estrutura tenha sido moldada para ela.'},
      {question:'A existência de traços imperfeitos é explicada por:',options:['falha da seleção em tudo','restrições históricas e compromissos','criação independente','deriva apenas','mutação dirigida'],answer:1,explanation:'A evolução trabalha sobre estruturas herdadas, não a partir do zero.'}
    ]
  },
  'biologia::Evolução, Forma e Função dos Seres Vivos::Evolução Humana': {
    intro: 'A espécie humana é um ramo entre muitos primatas. Fósseis e DNA contam uma história de bipedismo, cérebro grande e migrações.',
    article: `
      <section id="primatas"><h2>Nosso lugar entre os primatas</h2>
      <p>Compartilhamos com chimpanzés cerca de 98% a 99% do DNA. A separação das linhagens ocorreu há cerca de 6 a 7 milhões de anos.</p>
      <p>Características primatas incluem visão binocular, mãos preênseis e cuidado prolongado com a prole.</p>
      <p>Não descendemos de chimpanzés atuais: temos um ancestral comum, o que é uma diferença conceitual importante.</p>
      <figure class="visual-block"><figcaption>Marcos da linhagem</figcaption><p>Bipedismo</p><p>Aumento do volume craniano</p><p>Uso de ferramentas</p><p>Linguagem e cultura</p></figure></section>
      <section id="hominideos"><h2>Principais hominídeos</h2>
      <p>Australopithecus, como o fóssil Lucy, já era bípede e tinha cérebro pequeno. O bipedismo veio antes do aumento do cérebro.</p>
      <p>Homo habilis é associado às primeiras ferramentas de pedra; Homo erectus saiu da África e usou o fogo.</p>
      <p>Homo neanderthalensis viveu na Europa e na Ásia, com cultura elaborada. Homo sapiens surgiu na África há cerca de 300 mil anos.</p>
      <div class="lesson-note"><strong>Miscigenação</strong><p>Genomas atuais carregam traços de neandertais e de denisovanos. Isso indica que houve cruzamento entre linhagens, não substituição pura.</p></div></section>
      <section id="bipedismo"><h2>Por que o bipedismo importou</h2>
      <p>Liberou as mãos, reduziu a exposição ao sol em savanas e tornou o deslocamento de longa distância mais econômico.</p>
      <p>O custo foi dores lombares e parto mais difícil, pois o canal pélvico estreitou.</p>
      <p>O aumento craniano agravou esse custo, o que explica o nascimento de bebês relativamente imaturos e o cuidado prolongado.</p></section>
      <section id="resolucao"><h2>Interpretando uma afirmação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>"Se o homem veio do macaco, por que ainda existem macacos?"</h3><ol><li>A frase parte de premissa errada: não houve transformação de uma espécie atual em outra.</li><li>Humanos e chimpanzés compartilham um ancestral comum.</li><li>As duas linhagens seguiram caminhos próprios por milhões de anos.</li><li>Nenhuma linhagem atual é "mais antiga" que a outra.</li></ol><p>O modelo correto é de ramificação, não de fila indiana com o humano no fim.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ancestral comum com chimpanzés. Bipedismo antes do cérebro grande. Homo sapiens surgiu na África e cruzou com neandertais.</p></section>`,
    review: `<h2>Revisão · evolução humana</h2><ul><li>Cerca de 98% a 99% de DNA compartilhado com chimpanzés.</li><li>Bipedismo precedeu o aumento do cérebro.</li><li>Lucy é Australopithecus.</li><li>Homo erectus saiu da África.</li><li>Houve cruzamento com neandertais.</li></ul><p><strong>Teste rápido:</strong> não descendemos de chimpanzés; compartilhamos um ancestral.</p>`,
    questions: [
      {question:'Humanos e chimpanzés compartilham:',options:['a mesma espécie','um ancestral comum','a mesma população','o mesmo nicho','a mesma cultura'],answer:1,explanation:'As linhagens se separaram há cerca de 6 a 7 milhões de anos.'},
      {question:'Na linhagem humana, o bipedismo:',options:['surgiu depois do cérebro grande','precedeu o aumento do cérebro','não ocorreu','surgiu com o fogo','é exclusivo do sapiens'],answer:1,explanation:'Australopithecus já era bípede com cérebro pequeno.'},
      {question:'Lucy pertence ao gênero:',options:['Homo','Australopithecus','Pan','Neanderthal','Denisova'],answer:1,explanation:'É um fóssil de Australopithecus afarensis.'},
      {question:'A presença de DNA neandertal em humanos atuais indica:',options:['descendência direta única','cruzamento entre linhagens','que neandertais eram sapiens','mutações recentes','erro de análise'],answer:1,explanation:'Houve miscigenação durante a expansão de sapiens.'},
      {question:'O parto humano é mais difícil porque:',options:['a pelve estreitou com o bipedismo e o crânio aumentou','não há cuidado parental','a gestação é curta','o bebê é pequeno','a coluna é reta'],answer:0,explanation:'As duas mudanças criam um compromisso anatômico.'}
    ]
  }
};
