// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaFundamentos = {
  'biologia::Citologia, Metabolismo e Biologia Molecular::O que é Vida': {
    intro: 'Definir vida parece simples até tentarmos traçar a fronteira. Bactérias, vírus e cristais obrigam a pensar no que separa o vivo do não vivo.',
    article: `
      <section id="caracteristicas"><h2>O que todos os seres vivos têm</h2>
      <p>Seres vivos são formados por células, mantêm metabolismo ativo e respondem a estímulos do ambiente. Também crescem, se reproduzem e transmitem informação genética.</p>
      <p>Nenhuma característica isolada resolve o problema. Um cristal cresce, mas não metaboliza; uma chama se alimenta de combustível, mas não se reproduz nem evolui.</p>
      <p>O conjunto de propriedades é o critério: organização celular, metabolismo, reprodução, hereditariedade, evolução e homeostase.</p>
      <figure class="visual-block"><figcaption>Propriedades do vivo</figcaption><p>Organização celular</p><p>Metabolismo e energia</p><p>Reprodução e hereditariedade</p><p>Evolução e resposta a estímulos</p></figure></section>
      <section id="homeostase"><h2>Homeostase e organização</h2>
      <p>Homeostase é a manutenção de condições internas estáveis apesar das variações externas. A temperatura corporal e o pH do sangue são exemplos.</p>
      <p>O organismo gasta energia para manter essa estabilidade. Sem controle, as reações químicas se desorganizam e a célula morre.</p>
      <p>Essa busca por ordem local não contraria a termodinâmica: a célula reduz sua entropia interna à custa de aumentar a entropia do ambiente, liberando calor.</p></section>
      <section id="virus"><h2>O caso dos vírus</h2>
      <p>Vírus têm material genético e proteína, mas não têm célula nem metabolismo próprio. Só se reproduzem dentro de uma célula hospedeira.</p>
      <p>Por isso muitos autores os colocam na fronteira do vivo. Eles evoluem e sofrem seleção natural, mas não são organismos no sentido celular.</p>
      <div class="lesson-note"><strong>Não é só tamanho</strong><p>Bactérias são bem menores que uma célula humana e continuam plenamente vivas. O critério é a organização e a capacidade metabólica, não a dimensão.</p></div></section>
      <section id="resolucao"><h2>Testando um candidato</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um organismo unicelular foi encontrado em uma fonte termal. Como decidir se está vivo?</h3><ol><li>Verifique se possui membrana e material genético organizado.</li><li>Observe se realiza reações químicas com consumo de energia.</li><li>Teste se responde a alterações, como mudança de temperatura.</li><li>Confirme se se multiplica, gerando descendentes semelhantes.</li></ol><p>Se as quatro respostas forem positivas, o candidato cumpre os critérios centrais de vida, mesmo sendo uma única célula.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Vida é um conjunto de propriedades: célula, metabolismo, reprodução, hereditariedade, evolução e homeostase. Vírus ficam na fronteira.</p></section>`,
    review: `<h2>Revisão · o que é vida</h2><ul><li>Organização celular é critério central.</li><li>Metabolismo consome e transforma energia.</li><li>Homeostase mantém o meio interno estável.</li><li>Reprodução transmite informação genética.</li><li>Vírus não têm metabolismo próprio.</li></ul><p><strong>Teste rápido:</strong> crescer não basta para definir vida; é preciso metabolizar, reproduzir e evoluir.</p>`,
    questions: [
      {question:'A propriedade que permite manter condições internas estáveis é a:',options:['homeostase','mutação','fotossíntese','evolução','reprodução'],answer:0,explanation:'Homeostase é o equilíbrio dinâmico do meio interno.'},
      {question:'Os vírus são considerados casos-limite porque:',options:['não têm material genético','não têm célula nem metabolismo próprio','não evoluem','são maiores que bactérias','não têm proteína'],answer:1,explanation:'Dependem de uma célula hospedeira para se replicar.'},
      {question:'Um cristal que cresce em solução não é vivo porque:',options:['é pequeno','não tem metabolismo nem reprodução','é sólido','não tem carbono','não reflete luz'],answer:1,explanation:'Crescimento isolado não caracteriza vida.'},
      {question:'A manutenção da ordem interna da célula exige:',options:['ausência de energia','consumo de energia e liberação de calor','aumento da entropia interna','fim do metabolismo','perda de água'],answer:1,explanation:'A célula reduz a entropia local aumentando a do ambiente.'},
      {question:'Transmitir informação genética aos descendentes está ligado à:',options:['homeostase','hereditariedade','irritabilidade','adaptação','respiração'],answer:1,explanation:'A hereditariedade garante continuidade das características.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Níveis de Organização Biológica': {
    intro: 'A vida se organiza em camadas, de átomos a biosfera. Cada nível tem propriedades que não existem nos anteriores.',
    article: `
      <section id="escala"><h2>A escala da organização</h2>
      <p>Do menor ao maior: átomo, molécula, organela, célula, tecido, órgão, sistema, organismo, população, comunidade, ecossistema e biosfera.</p>
      <p>Cada nível é formado pelo anterior, mas ganha propriedades próprias. Uma célula tem funções que nenhuma de suas moléculas isoladas apresenta.</p>
      <p>Esse fenômeno é chamado de emergência: o todo é mais que a soma das partes.</p>
      <figure class="visual-block"><figcaption>Subindo a escala</figcaption><p>Átomo e molécula</p><p>Organela e célula</p><p>Tecido, órgão e sistema</p><p>População, comunidade e ecossistema</p></figure></section>
      <section id="ecologico"><h2>Níveis ecológicos</h2>
      <p>População é o conjunto de indivíduos da mesma espécie na mesma área. Comunidade é o conjunto de populações que ali convivem.</p>
      <p>Ecossistema soma a comunidade ao ambiente físico, com suas trocas de matéria e energia. Biosfera é o conjunto de todos os ecossistemas do planeta.</p>
      <p>A confusão mais comum é trocar população por comunidade: a primeira é de uma espécie só.</p>
      <div class="lesson-note"><strong>Nível de organização e saúde</strong><p>Uma doença pode ser descrita em vários níveis: molecular, quando falta uma enzima; celular, quando há acúmulo de substância; e sistêmico, quando um órgão falha.</p></div></section>
      <section id="excecoes"><h2>Organismos e colônias</h2>
      <p>Nem todo ser vivo segue a sequência completa. Um protozoário unicelular é célula e organismo ao mesmo tempo.</p>
      <p>Colônias de corais e formigueiros levantam a questão do organismo coletivo: há divisão de trabalho, mas os indivíduos mantêm certa autonomia.</p>
      <p>Cada organismo tem um nível máximo próprio de complexidade; o esquema é um mapa, não uma regra rígida.</p></section>
      <section id="resolucao"><h2>Classificando exemplos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Em um lago há 300 lambaris, 40 garças e algas. Que níveis aparecem?</h3><ol><li>Lambaris: população, pois são da mesma espécie.</li><li>Garças: outra população, de espécie diferente.</li><li>Juntas, lambaris, garças, algas e demais seres formam a comunidade.</li><li>Com água, sedimento e luz, o conjunto é o ecossistema.</li></ol><p>São quatro níveis distintos, embora o olhar pareça único. A chave é a espécie e a inclusão do ambiente físico.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Do átomo à biosfera, cada nível emerge do anterior. População é uma espécie; comunidade, várias; ecossistema inclui o ambiente.</p></section>`,
    review: `<h2>Revisão · níveis de organização</h2><ul><li>Átomo até biosfera.</li><li>Propriedades emergem em cada nível.</li><li>População: uma espécie.</li><li>Comunidade: várias populações.</li><li>Ecossistema: comunidade mais ambiente físico.</li></ul><p><strong>Teste rápido:</strong> 300 lambaris formam uma população; com garças e algas, uma comunidade.</p>`,
    questions: [
      {question:'O conjunto de indivíduos da mesma espécie em uma área é chamado de:',options:['comunidade','população','ecossistema','biosfera','bioma'],answer:1,explanation:'População reúne apenas indivíduos da mesma espécie.'},
      {question:'A comunidade difere da população porque:',options:['inclui o ambiente físico','reúne populações de espécies diferentes','é menor','exclui os produtores','é formada por um só indivíduo'],answer:1,explanation:'A comunidade reúne todas as populações que convivem na área.'},
      {question:'Somando a comunidade ao ambiente físico, temos o:',options:['bioma','ecossistema','organismo','tecido','população'],answer:1,explanation:'O ecossistema inclui trocas de matéria e energia com o meio.'},
      {question:'A propriedade nova que surge em um nível superior chama-se:',options:['redução','emergência','homeostase','seleção','osmose'],answer:1,explanation:'Propriedades emergentes não estão presentes nas partes isoladas.'},
      {question:'Um protozoário unicelular é, ao mesmo tempo:',options:['tecido e órgão','célula e organismo','população e comunidade','organela e tecido','ecossistema e bioma'],answer:1,explanation:'Em unicelulares, a única célula cumpre todas as funções do ser.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Introdução à Célula': {
    intro: 'Toda a diversidade da vida se apoia em uma unidade básica: a célula. Conhecer sua estrutura é entender o chão comum dos seres vivos.',
    article: `
      <section id="teoria"><h2>A teoria celular</h2>
      <p>Em 1665, Hooke observou cortiça ao microscópio e chamou de células as cavidades vazias. Depois, Leeuwenhoek viu micro-organismos vivos.</p>
      <p>Schleiden e Schwann concluíram que plantas e animais são formados por células. Virchow completou: toda célula vem de outra célula.</p>
      <p>A teoria celular resume três ideias: todos os seres vivos são formados por células, a célula é a unidade funcional da vida e a célula origina-se de outra.</p>
      <figure class="visual-block"><figcaption>Dois grandes tipos</figcaption><p>Procarionte: sem núcleo delimitado</p><p>Eucarionte: núcleo com envoltório</p><p>Procarionte: bactérias e arqueias</p><p>Eucarionte: protistas, fungos, plantas e animais</p></figure></section>
      <section id="procarioto"><h2>Procariontes e eucariontes</h2>
      <p>Procariontes não têm carioteca. O material genético fica em uma região chamada nucleoide, e o citoplasma não tem organelas membranosas.</p>
      <p>Eucariontes têm núcleo delimitado por membrana e organelas especializadas, como mitocôndrias e retículo endoplasmático.</p>
      <p>Bactérias são pequenas e eficientes; eucariontes ganharam compartimentos que permitem reações incompatíveis no mesmo espaço.</p>
      <div class="lesson-note"><strong>Por que compartimentar</strong><p>Reações que exigem pH ou enzimas diferentes podem ocorrer ao mesmo tempo em organelas separadas. É a vantagem central da célula eucarionte.</p></div></section>
      <section id="microscopia"><h2>Como se estuda a célula</h2>
      <p>O microscópio óptico usa luz e permite ver células vivas, com aumento de até cerca de mil vezes. O limite de resolução é de aproximadamente 0,2 micrômetro.</p>
      <p>O microscópio eletrônico usa feixes de elétrons e alcança detalhes de organelas, mas exige material fixado e morto.</p>
      <p>Corantes e técnicas de fluorescência permitem marcar estruturas específicas e acompanhar processos em tempo real.</p></section>
      <section id="resolucao"><h2>Distinguindo os tipos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma célula não apresenta carioteca, mas tem ribossomos e parede celular. Que tipo é?</h3><ol><li>A ausência de carioteca indica procarionte.</li><li>Ribossomos existem nos dois tipos, então não decidem.</li><li>A parede celular é comum em bactérias.</li><li>A conclusão é bactéria: procarionte com parede.</li></ol><p>O critério decisivo é sempre a presença ou ausência de núcleo delimitado.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Toda célula vem de outra célula. Procarionte não tem carioteca; eucarionte tem núcleo e organelas membranosas.</p></section>`,
    review: `<h2>Revisão · introdução à célula</h2><ul><li>Teoria celular: três postulados.</li><li>Procariontes não têm carioteca.</li><li>Eucariontes têm núcleo e organelas.</li><li>Microscópio óptico vê células vivas.</li><li>Eletrônico mostra organelas em detalhe.</li></ul><p><strong>Teste rápido:</strong> sem carioteca e com parede celular, o mais provável é bactéria.</p>`,
    questions: [
      {question:'A afirmação "toda célula origina-se de outra célula" foi proposta por:',options:['Hooke','Virchow','Darwin','Pasteur','Mendel'],answer:1,explanation:'Virchow completou a teoria celular com a origem celular.'},
      {question:'A principal diferença entre procariontes e eucariontes é:',options:['presença de ribossomos','presença de carioteca delimitando o núcleo','presença de membrana plasmática','presença de DNA','capacidade de reprodução'],answer:1,explanation:'Ribossomos, membrana e DNA existem nos dois grupos.'},
      {question:'O microscópio eletrônico tem como desvantagem:',options:['aumento pequeno','exigir material fixado, sem células vivas','não mostrar organelas','usar luz visível','ser portátil'],answer:1,explanation:'Os feixes de elétrons exigem preparo que mata a célula.'},
      {question:'A compartimentação celular é vantajosa porque:',options:['aumenta o tamanho da célula','permite reações com condições diferentes no mesmo espaço','elimina organelas','reduz o DNA','dispensa membrana'],answer:1,explanation:'Cada organela oferece ambiente próprio para suas reações.'},
      {question:'Bactérias são classificadas como:',options:['eucariontes','procariontes','vírus','fungos','protistas'],answer:1,explanation:'Não possuem núcleo delimitado por membrana.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Noções de Moléculas e Nutrientes': {
    intro: 'O corpo é feito de água, proteínas, gorduras e açúcares. Saber o papel de cada molécula explica por que a dieta precisa ser variada.',
    article: `
      <section id="agua"><h2>Água e sais</h2>
      <p>A água é o componente mais abundante: cerca de 60% a 70% da massa do corpo humano. Ela dissolve substâncias, transporta material e regula temperatura.</p>
      <p>Sua polaridade permite dissolver sais e moléculas polares, mas não gorduras. É por isso que a digestão de lipídios exige a bile, que emulsiona.</p>
      <p>Os sais minerais atuam em pequenas quantidades: cálcio nos ossos, ferro na hemoglobina, iodo nos hormônios da tireoide.</p>
      <figure class="visual-block"><figcaption>Quatro grupos orgânicos</figcaption><p>Carboidratos: energia rápida</p><p>Lipídios: reserva e membranas</p><p>Proteínas: estrutura e enzimas</p><p>Ácidos nucleicos: informação</p></figure></section>
      <section id="organicos"><h2>As biomoléculas orgânicas</h2>
      <p>Carboidratos são açúcares e polímeros de açúcares. A glicose é a moeda energética; a celulose e o amido são reservas estruturais de plantas.</p>
      <p>Lipídios incluem gorduras, óleos, fosfolipídios e esteroides. São a reserva energética mais concentrada e formam as membranas.</p>
      <p>Proteínas são cadeias de aminoácidos com funções estruturais, enzimáticas, de transporte e defesa. Os ácidos nucleicos guardam e transmitem a informação genética.</p>
      <div class="lesson-note"><strong>Essencial e não essencial</strong><p>Aminoácidos essenciais não são produzidos pelo corpo e precisam vir da dieta. Do total de 20, nove são essenciais para adultos.</p></div></section>
      <section id="nutrientes"><h2>Macronutrientes e micronutrientes</h2>
      <p>Macronutrientes são necessários em grande quantidade: carboidratos, proteínas e lipídios. Fornecem energia e matéria-prima.</p>
      <p>Micronutrientes são vitaminas e minerais, exigidos em doses pequenas, mas indispensáveis como cofatores e antioxidantes.</p>
      <p>A falta de vitamina C causa escorbuto; a de ferro, anemia. O excesso também prejudica, como no caso das vitaminas lipossolúveis acumuladas no fígado.</p></section>
      <section id="resolucao"><h2>Comparando energias</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que 1 g de gordura engorda mais que 1 g de açúcar?</h3><ol><li>Carboidratos fornecem cerca de 4 kcal por grama.</li><li>Proteínas também fornecem cerca de 4 kcal por grama.</li><li>Lipídios fornecem cerca de 9 kcal por grama.</li><li>Por isso a gordura tem mais que o dobro da densidade energética.</li></ol><p>A comparação deve ser feita por grama, não por volume: alimentos ricos em água e fibras saciam com menos calorias.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Água é solvente e regulador térmico. Carboidrato 4 kcal/g, proteína 4 kcal/g, lipídio 9 kcal/g. Vitaminas e minerais são micronutrientes.</p></section>`,
    review: `<h2>Revisão · moléculas e nutrientes</h2><ul><li>Água: solvente universal e controle térmico.</li><li>Carboidratos: energia de uso rápido.</li><li>Lipídios: reserva e membranas.</li><li>Proteínas: enzimas e estrutura.</li><li>Lipídio tem 9 kcal/g; carboidrato e proteína, 4.</li></ul><p><strong>Teste rápido:</strong> a mesma massa de gordura fornece mais que o dobro da energia do açúcar.</p>`,
    questions: [
      {question:'A molécula mais abundante no corpo humano é:',options:['proteína','água','glicose','lipídio','DNA'],answer:1,explanation:'A água representa cerca de 60% a 70% da massa corporal.'},
      {question:'A função principal dos carboidratos na dieta é:',options:['fornecer energia de uso rápido','formar membranas','transportar oxigênio','guardar informação genética','ser cofator enzimático'],answer:0,explanation:'A glicose é a principal moeda energética das células.'},
      {question:'Os lipídios são importantes nas membranas porque:',options:['são hidrofílicos','formam a bicamada de fosfolipídios','são proteínas','não têm carbono','dissolvem em água'],answer:1,explanation:'A bicamada lipídica é a base estrutural da membrana.'},
      {question:'Um grama de lipídio fornece aproximadamente:',options:['4 kcal','9 kcal','2 kcal','20 kcal','0 kcal'],answer:1,explanation:'É a maior densidade energética entre os macronutrientes.'},
      {question:'Vitaminas e minerais são chamados de micronutrientes porque:',options:['não têm função','são necessários em pequenas quantidades','não têm energia','são orgânicos sempre','só existem em plantas'],answer:1,explanation:'São exigidos em doses pequenas, mas essenciais ao metabolismo.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Noções de Metabolismo e Energia': {
    intro: 'Toda atividade celular custa energia. O metabolismo é o conjunto de reações que capta, transforma e gasta essa energia.',
    article: `
      <section id="vias"><h2>Anabolismo e catabolismo</h2>
      <p>Catabolismo são reações de degradação, que quebram moléculas grandes e liberam energia. A respiração celular é o exemplo central.</p>
      <p>Anabolismo são reações de síntese, que constroem moléculas e consomem energia, como a produção de proteínas a partir de aminoácidos.</p>
      <p>O conjunto dos dois é o metabolismo. Em um organismo saudável, eles se equilibram de acordo com a oferta de nutrientes.</p>
      <figure class="visual-block"><figcaption>ATP: a moeda energética</figcaption><p>Respiração: ADP + Pi → ATP</p><p>Trabalho celular: ATP → ADP + Pi</p><p>Energia fica disponível por curto prazo</p><p>ATP é reciclado continuamente</p></figure></section>
      <section id="atp"><h2>O papel do ATP</h2>
      <p>A energia liberada na quebra de nutrientes não é usada diretamente. Ela é transferida para a molécula de ATP, que a carrega até o local de uso.</p>
      <p>O ATP tem três fosfatos; a saída do último libera energia e forma ADP. O ADP volta a ser fosforilado na respiração.</p>
      <p>Uma célula recicla seu estoque de ATP milhares de vezes por dia. Por isso a produção contínua importa mais que a quantidade armazenada.</p>
      <div class="lesson-note"><strong>Acoplamento energético</strong><p>Reações que liberam energia são acopladas a reações que a consomem. Sem esse acoplamento, grande parte da energia se perderia como calor, sem realizar trabalho útil.</p></div></section>
      <section id="enzimas"><h2>Enzimas e energia de ativação</h2>
      <p>Para uma reação começar, é preciso vencer uma barreira chamada energia de ativação.</p>
      <p>As enzimas são proteínas catalisadoras que reduzem essa barreira, acelerando a reação sem serem consumidas.</p>
      <p>Cada enzima tem um sítio ativo específico, e sua atividade depende de pH e temperatura. Fora da faixa ideal, ela se desnatura e perde função.</p></section>
      <section id="resolucao"><h2>Interpretando o efeito enzimático</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma enzima acelera dez vezes uma reação a 37 °C, mas para de funcionar a 70 °C. Por quê?</h3><ol><li>O aumento de temperatura acelera colisões e, no início, a reação.</li><li>Acima de certo ponto, a estrutura tridimensional da proteína se rompe.</li><li>O sítio ativo perde a forma e o substrato não se encaixa.</li><li>Ocorre desnaturação, geralmente irreversível.</li></ol><p>A curva de atividade tem forma de sino: sobe com a temperatura até o ótimo e cai bruscamente depois.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Catabolismo libera energia; anabolismo consome. ATP transfere energia. Enzimas reduzem a energia de ativação e dependem de pH e temperatura.</p></section>`,
    review: `<h2>Revisão · metabolismo</h2><ul><li>Catabolismo degrada e libera energia.</li><li>Anabolismo sintetiza e gasta energia.</li><li>ATP é a moeda energética reciclável.</li><li>Enzimas reduzem a energia de ativação.</li><li>Calor excessivo desnatura a enzima.</li></ul><p><strong>Teste rápido:</strong> a atividade enzimática cresce com a temperatura até um ótimo e depois despenca.</p>`,
    questions: [
      {question:'A respiração celular é um processo predominantemente:',options:['anabólico','catabólico','de síntese de proteínas','de fotossíntese','de replicação'],answer:1,explanation:'Degrada moléculas e libera energia para formar ATP.'},
      {question:'A molécula que transfere energia para o trabalho celular é:',options:['DNA','ATP','glicose apenas','NADH','proteína'],answer:1,explanation:'O ATP cede energia ao perder seu fosfato terminal.'},
      {question:'As enzimas atuam:',options:['aumentando a energia de ativação','reduzindo a energia de ativação','sendo consumidas na reação','mudando a natureza do produto','apenas em pH neutro'],answer:1,explanation:'Elas abaixam a barreira e aceleram a reação.'},
      {question:'A alta temperatura reduz a atividade enzimática porque:',options:['aumenta a energia de ativação','desnatura a proteína','consome ATP','impede a difusão','aumenta o pH'],answer:1,explanation:'A estrutura tridimensional se perde e o sítio ativo deixa de funcionar.'},
      {question:'O anabolismo caracteriza-se por:',options:['liberar energia ao degradar','consumir energia ao sintetizar','ocorrer só em plantas','não usar enzimas','produzir apenas água'],answer:1,explanation:'São reações de construção que exigem ATP.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Método Científico': {
    intro: 'Ciência não é opinião bem formulada: é um método que obriga a testar ideias e aceitar quando elas falham.',
    article: `
      <section id="etapas"><h2>Do problema ao teste</h2>
      <p>Tudo começa com uma observação e uma pergunta bem formulada. Depois vem a hipótese: uma explicação testável, que prevê resultados.</p>
      <p>O experimento deve ser desenhado para que a hipótese possa falhar. Só assim o resultado tem valor informativo.</p>
      <p>Concluído o teste, os dados são analisados estatisticamente e confrontados com a hipótese. Resultados são publicados para que outros repitam.</p>
      <figure class="visual-block"><figcaption>Ciclo da investigação</figcaption><p>Observação e pergunta</p><p>Hipótese testável</p><p>Experimento controlado</p><p>Análise e divulgação</p><p>Replicação por outros grupos</p></figure></section>
      <section id="variaveis"><h2>Variáveis e grupo controle</h2>
      <p>A variável independente é aquela que o pesquisador manipula. A dependente é o que se mede, e deve responder à primeira.</p>
      <p>As demais condições precisam ser mantidas constantes, para que o efeito observado não seja atribuído a outra causa.</p>
      <p>O grupo controle não recebe o tratamento e serve de referência. Em testes de medicamentos, o placebo reduz o efeito da expectativa.</p>
      <div class="lesson-note"><strong>Correlação não é causa</strong><p>Dois fenômenos podem variar juntos sem que um cause o outro. Sorvete e afogamentos aumentam no verão, mas a causa comum é o calor, não o sorvete.</p></div></section>
      <section id="teoria"><h2>Hipótese, lei e teoria</h2>
      <p>Hipótese é uma explicação provisória. Lei descreve uma regularidade observada, sem explicar o mecanismo.</p>
      <p>Teoria científica é um corpo de explicações amplamente testado e sustentado por evidências, como a teoria da evolução, não uma suposição frágil.</p>
      <p>Na linguagem comum, teoria significa palpite; na ciência, significa o oposto em termos de solidez.</p></section>
      <section id="resolucao"><h2>Avaliando um experimento</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um aluno quer testar se fertilizante aumenta o crescimento de feijões. Como montar o teste?</h3><ol><li>Variável independente: presença e dose de fertilizante.</li><li>Variável dependente: altura ou massa das plantas após o período.</li><li>Manter constantes água, luz, solo e número de sementes.</li><li>Ter um grupo sem fertilizante e repetir com várias plantas por grupo.</li></ol><p>Sem repetição e sem controle, a diferença poderia vir de luz, água ou variação individual, não do fertilizante.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Hipótese testável, variáveis definidas, grupo controle e replicação. Correlação não prova causa. Teoria é corpo de evidências, não palpite.</p></section>`,
    review: `<h2>Revisão · método científico</h2><ul><li>Hipótese precisa ser falseável.</li><li>Variável independente é manipulada.</li><li>Grupo controle serve de referência.</li><li>Replicação aumenta a confiança.</li><li>Correlação não implica causalidade.</li></ul><p><strong>Teste rápido:</strong> sem grupo controle e sem repetição, o resultado não sustenta a conclusão.</p>`,
    questions: [
      {question:'A variável manipulada pelo pesquisador é chamada de:',options:['dependente','independente','constante','aleatória','controle'],answer:1,explanation:'É o fator cujo efeito se quer avaliar.'},
      {question:'A função do grupo controle é:',options:['receber o tratamento','servir de referência sem o tratamento','aumentar a amostra','medir o erro','eliminar as variáveis'],answer:1,explanation:'Ele permite comparar o efeito real do tratamento.'},
      {question:'Uma boa hipótese científica deve ser:',options:['vaga','testável e passível de refutação','baseada em opinião','sempre verdadeira','impossível de medir'],answer:1,explanation:'Se não pode falhar, não informa nada.'},
      {question:'Dizer que duas variáveis se correlacionam significa que:',options:['uma causa a outra','elas variam juntas, sem provar causa','há erro de medida','são iguais','há relação de causalidade garantida'],answer:1,explanation:'Correlação pode vir de uma terceira causa comum.'},
      {question:'Em ciência, uma teoria é:',options:['um palpite','um corpo de explicações com ampla evidência','uma lei matemática','uma opinião pessoal','um resultado isolado'],answer:1,explanation:'Teoria científica é sustentada por muitos testes independentes.'}
    ]
  }
};
