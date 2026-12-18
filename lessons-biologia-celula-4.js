// Conteúdo autoral por subtópico, escrito para quem está começando do zero.
export const biologiaCelula4 = {
  'biologia::Citologia, Metabolismo e Biologia Molecular::Replicação do DNA': {
    intro: 'Antes de cada divisão, a célula tira uma cópia fiel do seu manual de instruções.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Replicação é a cópia do DNA que antecede a divisão celular.</p>
      <p>Acontece na fase S da interfase.</p>
      <p>É semiconservativa: cada nova molécula tem uma fita antiga e uma nova.</p>
      <p>O objetivo é que as células-filhas recebam a mesma informação genética.</p></section>

      <section id="semiconservativa"><h2>A ideia semiconservativa</h2>
      <p>Cada fita serve de molde para a construção da fita complementar.</p>
      <p>Se a fita molde tem ATCG, a nova terá TAGC.</p>
      <p>Meselson e Stahl confirmaram a hipótese em 1958, com isótopos de nitrogênio.</p>
      <p>Antes disso, havia três hipóteses concorrentes: conservativa, dispersiva e semiconservativa.</p></section>

      <section id="abertura"><h2>Abrindo a hélice</h2>
      <p>A helicase rompe as pontes de hidrogênio entre as bases.</p>
      <p>A topoisomerase alivia a tensão à frente da forquilha.</p>
      <p>Proteínas estabilizadoras mantêm as fitas separadas.</p>
      <p>A região aberta é chamada forquilha de replicação.</p></section>

      <section id="primase"><h2>O primer</h2>
      <p>A DNA polimerase não consegue iniciar sozinha.</p>
      <p>A primase sintetiza um pequeno trecho de RNA, o primer.</p>
      <p>Esse primer fornece o ponto de partida com extremidade 3' livre.</p>
      <p>Depois ele é removido e substituído por DNA.</p></section>

      <section id="polimerase"><h2>A DNA polimerase</h2>
      <p>Adiciona nucleotídeos sempre no sentido 5' para 3'.</p>
      <p>Confere o pareamento e corrige erros, atividade chamada revisão.</p>
      <p>Taxa de erro final é de cerca de um erro por bilhão de bases.</p>
      <p>Sem essa correção, a vida seria inviável.</p></section>

      <section id="fitas"><h2>Fita contínua e descontínua</h2>
      <p>Como as fitas são antiparalelas, só uma pode ser sintetizada de forma contínua.</p>
      <p>A outra é feita em pedaços curtos, os fragmentos de Okazaki.</p>
      <p>A DNA ligase une os fragmentos depois.</p>
      <p>É por isso que a replicação é descrita como "uma frente e várias retaguardas".</p></section>

      <section id="telomeros"><h2>Telômeros</h2>
      <p>São as extremidades dos cromossomos, com sequências repetidas.</p>
      <p>Protegem o DNA de degradação e de fusões.</p>
      <p>A cada divisão, eles encurtam um pouco em células somáticas.</p>
      <p>A telomerase, presente em células-tronco e em tumores, repõe essas sequências.</p></section>

      <section id="procarionte"><h2>E procariontes?</h2>
      <p>Têm DNA circular e uma única origem de replicação.</p>
      <p>A replicação é bidirecional a partir dessa origem.</p>
      <p>Não há telômeros, porque o DNA circular não tem extremidades livres.</p>
      <p>É mais simples, mas segue o mesmo princípio de pareamento.</p></section>

      <section id="pcr"><h2>A replicação no laboratório</h2>
      <p>A PCR copia DNA in vitro, com calor e uma polimerase termoestável.</p>
      <p>Cada ciclo dobra a quantidade de material genético.</p>
      <p>É usada em testes de paternidade, diagnósticos e perícia criminal.</p>
      <p>É a versão tecnológica do mesmo princípio biológico.</p>
      <p>No exame forense, comparam-se regiões repetitivas do DNA, que variam muito entre pessoas.</p>
      <p>Quanto menor a quantidade de material disponível, mais ciclos de amplificação são necessários.</p>
      <p>Contaminação da amostra é o principal risco: por isso os laboratórios trabalham em salas separadas.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Identificar enzimas e suas funções é a cobrança mais frequente.</p>
      <p>A direção 5'→3' e os fragmentos de Okazaki aparecem em questões de detalhe.</p>
      <p>Comparar replicação com transcrição é comum.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Replicação e transcrição são a mesma coisa."</strong> Replicar copia o DNA; transcrever produz RNA.</p>
      <p><strong>"A DNA polimerase inicia sozinha."</strong> Precisa do primer de RNA.</p>
      <p><strong>"Replicação ocorre na mitose."</strong> Ocorre antes, na interfase.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Forquilha:</strong> ponto de abertura da dupla hélice.</p>
      <p><strong>Primer:</strong> iniciador de RNA.</p>
      <p><strong>Okazaki:</strong> fragmentos da fita descontínua.</p>
      <p><strong>Telômero:</strong> extremidade protetora do cromossomo.</p>
      <p>Em uma frase: abrir, copiar e conferir — nessa ordem.</p></section>`,
    review: `<h2>Revisão · Replicação</h2><ul><li>Semiconservativa.</li><li>Helicase e polimerase.</li><li>Primer de RNA.</li><li>Okazaki e ligase.</li><li>Telômeros.</li></ul><p><strong>Teste rápido:</strong> síntese sempre 5'→3'.</p>`,
    questions: [
      {question:'A replicação do DNA é dita semiconservativa porque:',options:['cada nova molécula tem uma fita antiga e uma nova','metade das células não replica','conserva apenas o RNA','ocorre só uma vez na vida','copia apenas metade das bases'],answer:0,explanation:'Confirmado por Meselson e Stahl.'},
      {question:'A enzima que separa as fitas do DNA é a:',options:['helicase','ligase','primase','polimerase','transcriptase'],answer:0,explanation:'Rompe as pontes de hidrogênio.'},
      {question:'Os fragmentos de Okazaki são unidos pela:',options:['DNA ligase','helicase','RNA polimerase','topoisomerase','nuclease'],answer:0,explanation:'Formam a fita descontínua.'},
      {question:'A replicação ocorre na fase:',options:['S da interfase','M da mitose','G0','anáfase','telófase'],answer:0,explanation:'Antes da divisão.'},
      {question:'Os telômeros:',options:['protegem as extremidades dos cromossomos','codificam proteínas','formam o fuso','produzem ATP','reparam o RNA'],answer:0,explanation:'Encurtam a cada divisão em células somáticas.'}
    ]
  },

  'biologia::Citologia, Metabolismo e Biologia Molecular::Transcrição': {
    intro: 'Do arquivo à mensagem: como um gene vira uma fita de RNA.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Transcrição é a síntese de RNA a partir de uma fita de DNA.</p>
      <p>Ocorre no núcleo, em eucariontes.</p>
      <p>É o primeiro passo da expressão gênica.</p>
      <p>Só o RNA mensageiro leva a mensagem; os outros tipos têm funções próprias.</p></section>

      <section id="rna-pol"><h2>A RNA polimerase</h2>
      <p>Enzima que percorre o DNA e monta a fita de RNA.</p>
      <p>Não precisa de primer.</p>
      <p>Lê a fita molde no sentido 3'→5' e sintetiza o RNA em 5'→3'.</p>
      <p>Usa ribonucleotídeos, com uracila no lugar da timina.</p></section>

      <section id="etapas"><h2>As três etapas</h2>
      <p>Iniciação: a polimerase reconhece o promotor, região que sinaliza o início do gene.</p>
      <p>Alongamento: a fita de RNA cresce complementar à molde.</p>
      <p>Terminação: a polimerase se desliga no sinal de término.</p>
      <p>O resultado é o transcrito primário.</p></section>

      <section id="promotor"><h2>Promotor e controle</h2>
      <p>O promotor é o "endereço" onde a transcrição começa.</p>
      <p>Fatores de transcrição se ligam a ele e regulam a taxa de produção.</p>
      <p>Genes com promotores fortes são transcritos com frequência.</p>
      <p>É assim que cada célula transcreve apenas o que precisa.</p>
      <p>Em bactérias, genes relacionados a uma mesma função ficam juntos em operons.</p>
      <p>O operon lac, por exemplo, só é transcrito quando há lactose disponível.</p>
      <p>É um dos sistemas mais estudados para entender regulação gênica.</p></section>

      <section id="processamento"><h2>Processamento do RNA</h2>
      <p>Em eucariontes, o transcrito é modificado antes de sair do núcleo.</p>
      <p>Recebe um cap na extremidade 5' e uma cauda de poli-A na 3'.</p>
      <p>Os íntrons são removidos e os éxons unidos pelo splicing.</p>
      <p>Só depois o mRNA maduro vai ao citoplasma.</p></section>

      <section id="introns"><h2>Íntrons e éxons</h2>
      <p>Íntrons são trechos não codificantes que são removidos.</p>
      <p>Éxons são os trechos que permanecem na mensagem final.</p>
      <p>O splicing alternativo permite produzir proteínas diferentes a partir do mesmo gene.</p>
      <p>Isso ajuda a explicar como 20 mil genes geram centenas de milhares de proteínas.</p></section>

      <section id="procarionte"><h2>Em procariontes</h2>
      <p>Não há núcleo nem processamento semelhante.</p>
      <p>A tradução pode começar antes de a transcrição terminar.</p>
      <p>Os genes costumam estar organizados em operons.</p>
      <p>Isso torna a resposta bacteriana mais rápida.</p></section>

      <section id="tipos"><h2>O que é transcrito</h2>
      <p>RNA mensageiro: leva a informação para o ribossomo.</p>
      <p>RNA transportador: carrega aminoácidos.</p>
      <p>RNA ribossômico: compõe o ribossomo.</p>
      <p>Há ainda RNAs reguladores, que influenciam a expressão.</p></section>

      <section id="farmaco"><h2>Quando a transcrição é alvo</h2>
      <p>A rifampicina, usada no tratamento de tuberculose, inibe a RNA polimerase bacteriana.</p>
      <p>Como a enzima bacteriana é diferente da humana, o efeito é seletivo.</p>
      <p>Muitos antibióticos exploram diferenças entre procariontes e eucariontes.</p>
      <p>É um bom exemplo de aplicação clínica da biologia molecular.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Diferenciar transcrição de replicação é cobrança constante.</p>
      <p>O papel do promotor e do splicing aparece em questões de detalhe.</p>
      <p>Comparar eucariontes e procariontes é frequente.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Transcrição produz proteína."</strong> Produz RNA; proteína é na tradução.</p>
      <p><strong>"Todo RNA vira proteína."</strong> Só o mRNA é traduzido.</p>
      <p><strong>"Íntrons são lixo."</strong> Regulam e participam do splicing alternativo.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Promotor:</strong> região de início da transcrição.</p>
      <p><strong>Splicing:</strong> remoção dos íntrons.</p>
      <p><strong>Transcrito primário:</strong> RNA recém-sintetizado.</p>
      <p><strong>Cauda poli-A:</strong> proteção da extremidade 3'.</p>
      <p>Em uma frase: transcrever é copiar apenas a página necessária.</p></section>`,
    review: `<h2>Revisão · Transcrição</h2><ul><li>RNA polimerase, sem primer.</li><li>Promotor e terminação.</li><li>Splicing e cap.</li><li>Procarionte × eucarionte.</li><li>mRNA, tRNA, rRNA.</li></ul><p><strong>Teste rápido:</strong> RNA usa uracila.</p>`,
    questions: [
      {question:'A enzima da transcrição é a:',options:['RNA polimerase','DNA ligase','helicase','primase','peptidase'],answer:0,explanation:'Não precisa de primer.'},
      {question:'A região que sinaliza o início da transcrição é o:',options:['promotor','íntron','éxon','telômero','códon'],answer:0,explanation:'Onde se ligam os fatores de transcrição.'},
      {question:'O splicing remove:',options:['íntrons','promotores','ribossomos','aminoácidos','cap'],answer:0,explanation:'Unindo os éxons.'},
      {question:'Em eucariontes, a transcrição ocorre:',options:['no núcleo','no citosol','na mitocôndria apenas','no ribossomo','no Golgi'],answer:0,explanation:'O mRNA maduro depois vai ao citoplasma.'},
      {question:'A rifampicina atua inibindo:',options:['a RNA polimerase bacteriana','o ribossomo humano','a DNA ligase','a membrana','a parede celular'],answer:0,explanation:'Usada contra tuberculose.'}
    ]
  },

  'biologia::Citologia, Metabolismo e Biologia Molecular::Tradução e Código Genético': {
    intro: 'Quatro letras viram vinte aminoácidos — e daí surgem todas as proteínas.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Tradução é a síntese de proteína a partir da mensagem do mRNA.</p>
      <p>Ocorre nos ribossomos, no citoplasma.</p>
      <p>Cada trinca de bases do mRNA é um códon, que corresponde a um aminoácido.</p>
      <p>Com quatro bases e trincas, há 64 combinações possíveis.</p></section>

      <section id="codigo"><h2>O código genético</h2>
      <p>64 códons codificam 20 aminoácidos.</p>
      <p>AUG é o códon de início e codifica metionina.</p>
      <p>UAA, UAG e UGA são códons de parada.</p>
      <p>Por isso 61 códons codificam aminoácidos e 3 sinalizam o fim.</p></section>

      <section id="propriedades"><h2>Propriedades do código</h2>
      <p>É degenerado: mais de um códon pode codificar o mesmo aminoácido.</p>
      <p>É universal: o mesmo código vale para quase todos os organismos.</p>
      <p>Não tem sobreposição: cada base é lida em uma única trinca.</p>
      <p>A universalidade é evidência forte de ancestralidade comum.</p></section>

      <section id="trna"><h2>O RNA transportador</h2>
      <p>Carrega um aminoácido específico.</p>
      <p>Tem um anticódon que pareia com o códon do mRNA.</p>
      <p>A enzima aminoacil-tRNA sintetase liga o aminoácido correto ao tRNA.</p>
      <p>Se essa ligação errar, a proteína sai com o aminoácido errado.</p></section>

      <section id="ribossomo"><h2>O ribossomo</h2>
      <p>Tem duas subunidades, com rRNA e proteínas.</p>
      <p>Possui três sítios: A (entrada), P (peptídico) e E (saída).</p>
      <p>É uma ribozima: o próprio rRNA catalisa a ligação peptídica.</p>
      <p>Percorre o mRNA no sentido 5'→3'.</p></section>

      <section id="etapas"><h2>As etapas da tradução</h2>
      <p>Iniciação: ribossomo se liga ao mRNA no códon AUG.</p>
      <p>Alongamento: tRNAs trazem aminoácidos e formam ligações peptídicas.</p>
      <p>Translocacão: o ribossomo avança um códon.</p>
      <p>Terminação: ao encontrar o códon de parada, a proteína é liberada.</p></section>

      <section id="polissomo"><h2>Polissomos</h2>
      <p>Vários ribossomos podem traduzir o mesmo mRNA ao mesmo tempo.</p>
      <p>Isso aumenta a produção de proteína.</p>
      <p>O conjunto é chamado polissomo ou polirribossomo.</p>
      <p>Células com alta síntese proteica têm muitos polissomos.</p></section>

      <section id="falcao"><h2>Um exemplo clássico</h2>
      <p>Na anemia falciforme, há troca de uma única base no gene da hemoglobina.</p>
      <p>O códon GAG vira GUG, e o glutamato é substituído por valina.</p>
      <p>A hemoglobina muda de forma e as hemácias ficam em foice.</p>
      <p>Uma base muda tudo — é a demonstração do poder do código.</p>
      <p>Existem outras hemoglobinopatias com lógica parecida, como a talassemia.</p>
      <p>Em ambos os casos, o diagnóstico pode ser feito por eletroforese de hemoglobina ou por análise do DNA.</p>
      <p>O aconselhamento genético ajuda casais com histórico familiar a entender o risco dos filhos.</p></section>

      <section id="antibioticos"><h2>Alvos terapêuticos</h2>
      <p>Muitos antibióticos atuam no ribossomo bacteriano.</p>
      <p>Como o ribossomo bacteriano é diferente do humano, o efeito é seletivo.</p>
      <p>Estreptomicina e tetraciclina são exemplos.</p>
      <p>O uso indevido favorece a resistência bacteriana.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Traduzir uma sequência de mRNA em aminoácidos, com a tabela, é cobrança comum.</p>
      <p>Reconhecer códon de início e de parada aparece sempre.</p>
      <p>Explicar o efeito de uma mutação pontual também é frequente.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Cada códon tem um aminoácido exclusivo."</strong> O código é degenerado.</p>
      <p><strong>"A tradução ocorre no núcleo."</strong> Ocorre no citoplasma.</p>
      <p><strong>"O tRNA carrega o códon."</strong> Ele tem o anticódon.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Códon:</strong> trinca do mRNA.</p>
      <p><strong>Anticódon:</strong> trinca do tRNA.</p>
      <p><strong>Degenerado:</strong> mais de um códon por aminoácido.</p>
      <p><strong>Ribozima:</strong> RNA com atividade catalítica.</p>
      <p>Em uma frase: o mRNA dita, o tRNA entrega, o ribossomo costura.</p></section>`,
    review: `<h2>Revisão · Tradução</h2><ul><li>64 códons, 20 aminoácidos.</li><li>AUG início; UAA, UAG, UGA parada.</li><li>Código degenerado e universal.</li><li>Sítios A, P e E.</li><li>Anemia falciforme.</li></ul><p><strong>Teste rápido:</strong> tRNA tem anticódon.</p>`,
    questions: [
      {question:'O códon de início da tradução é:',options:['AUG','UAA','UAG','UGA','AAA'],answer:0,explanation:'Codifica metionina.'},
      {question:'O código genético é degenerado porque:',options:['um aminoácido pode ter mais de um códon','cada códon tem dois aminoácidos','não há códons de parada','varia entre espécies','tem apenas 20 códons'],answer:0,explanation:'Reduz o efeito de mutações.'},
      {question:'O anticódon fica no:',options:['tRNA','mRNA','rRNA','DNA','ribossomo apenas'],answer:0,explanation:'Pareia com o códon.'},
      {question:'A ligação peptídica é catalisada por:',options:['rRNA do ribossomo','DNA polimerase','tRNA','proteína do sítio A','mRNA'],answer:0,explanation:'O ribossomo é uma ribozima.'},
      {question:'Na anemia falciforme, a mutação troca:',options:['glutamato por valina','glicina por alanina','metionina por leucina','citosina por uracila','um aminoácido por dois'],answer:0,explanation:'GAG → GUG na hemoglobina.'}
    ]
  },

  'biologia::Citologia, Metabolismo e Biologia Molecular::Mutações': {
    intro: 'Erros de cópia que geram doenças, diversidade e evolução.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Mutação é qualquer alteração na sequência do DNA.</p>
      <p>Pode ocorrer por erro de replicação ou por agentes externos.</p>
      <p>Nem toda mutação é ruim: ela é a matéria-prima da evolução.</p>
      <p>O efeito depende de onde e como acontece.</p></section>

      <section id="tipos"><h2>Mutações gênicas</h2>
      <p>Substituição: uma base troca por outra.</p>
      <p>Inserção: uma ou mais bases são adicionadas.</p>
      <p>Deleção: uma ou mais bases são perdidas.</p>
      <p>Inserções e deleções deslocam a leitura, gerando mutações de quadro.</p></section>

      <section id="efeitos"><h2>Efeitos possíveis</h2>
      <p>Silenciosa: o aminoácido não muda, por causa da degeneração do código.</p>
      <p>De sentido trocado: troca um aminoácido na proteína.</p>
      <p>Sem sentido: cria um códon de parada e encurta a proteína.</p>
      <p>De quadro: altera toda a sequência a partir do ponto da mutação.</p></section>

      <section id="cromossomicas"><h2>Mutações cromossômicas</h2>
      <p>Estruturais: deleção, duplicação, inversão e translocação de segmentos.</p>
      <p>Numéricas: alteração na quantidade de cromossomos.</p>
      <p>Aneuploidia: falta ou sobra um cromossomo.</p>
      <p>Poliploidia: conjuntos completos extras, comum em plantas.</p></section>

      <section id="aneuploidias"><h2>Aneuploidias conhecidas</h2>
      <p>Síndrome de Down: trissomia do cromossomo 21.</p>
      <p>Síndrome de Turner: 45, X0.</p>
      <p>Síndrome de Klinefelter: 47, XXY.</p>
      <p>A causa mais comum é a não disjunção na meiose.</p></section>

      <section id="causas"><h2>Agentes mutagênicos</h2>
      <p>Radiação ultravioleta, que forma dímeros de timina.</p>
      <p>Radiação ionizante, que quebra o DNA.</p>
      <p>Substâncias químicas como benzeno, aflatoxinas e componentes do cigarro.</p>
      <p>Vírus também podem interferir no genoma da célula hospedeira.</p></section>

      <section id="reparo"><h2>Sistemas de reparo</h2>
      <p>Enzimas detectam e corrigem muitos danos.</p>
      <p>Quando o reparo falha, a mutação se fixa na próxima replicação.</p>
      <p>Doenças como xeroderma pigmentoso resultam de reparo defeituoso.</p>
      <p>Pacientes têm extrema sensibilidade ao sol e alto risco de câncer de pele.</p></section>

      <section id="cancer"><h2>Mutações e câncer</h2>
      <p>Câncer resulta do acúmulo de mutações em genes de controle do ciclo celular.</p>
      <p>Oncogenes aceleram a divisão; genes supressores de tumor a freiam.</p>
      <p>Mutações somáticas afetam apenas o indivíduo.</p>
      <p>Mutações germinativas são herdadas e podem aumentar a predisposição familiar.</p></section>

      <section id="evolucao"><h2>Mutação e evolução</h2>
      <p>A mutação cria variabilidade genética.</p>
      <p>A seleção natural atua sobre essa variabilidade.</p>
      <p>Sem mutação, não haveria matéria-prima para a evolução.</p>
      <p>Por isso "mutação é sempre defeito" é uma visão equivocada.</p>
      <p>Em populações pequenas, uma mutação neutra pode se fixar por acaso, fenômeno chamado deriva genética.</p>
      <p>Em ambientes com antibióticos, mutações de resistência são rapidamente selecionadas.</p>
      <p>É a mesma lógica que explica a resistência de bactérias e de insetos a pesticidas.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Classificar o tipo de mutação a partir de sequências é cobrança típica.</p>
      <p>Reconhecer aneuploidias e seus cariótipos também aparece.</p>
      <p>A relação entre mutação, câncer e evolução é tema recorrente.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Toda mutação causa doença."</strong> Muitas são silenciosas ou neutras.</p>
      <p><strong>"Mutação é sempre herdada."</strong> Somáticas não passam aos filhos.</p>
      <p><strong>"Trissomia 21 é mutação gênica."</strong> É cromossômica numérica.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Anauploidia:</strong> número anormal de cromossomos.</p>
      <p><strong>Mutagênico:</strong> agente que causa mutação.</p>
      <p><strong>Oncogene:</strong> gene que estimula a divisão.</p>
      <p><strong>Germinativa:</strong> mutação em células reprodutivas.</p>
      <p>Em uma frase: errar a cópia às vezes adoece, às vezes inventa.</p></section>`,
    review: `<h2>Revisão · Mutações</h2><ul><li>Substituição, inserção, deleção.</li><li>Silenciosa, trocada, sem sentido, quadro.</li><li>Aneuploidias.</li><li>Mutagênicos e reparo.</li><li>Mutação e evolução.</li></ul><p><strong>Teste rápido:</strong> Down é trissomia do 21.</p>`,
    questions: [
      {question:'A síndrome de Down corresponde à:',options:['trissomia do cromossomo 21','monossomia do X','trissomia do 18','deleção do 5','translocações múltiplas'],answer:0,explanation:'Cariótipo 47, XX ou XY, +21.'},
      {question:'Mutações de quadro são causadas por:',options:['inserção ou deleção de bases','substituição simples','duplicação de cromossomo','radiação apenas','erro de tradução'],answer:0,explanation:'Deslocam a leitura dos códons.'},
      {question:'Uma mutação silenciosa:',options:['não altera o aminoácido','elimina a proteína','cria códon de parada','duplica o gene','ocorre só em vírus'],answer:0,explanation:'Devido à degeneração do código.'},
      {question:'A síndrome de Turner tem cariótipo:',options:['45, X0','47, XXY','47, +21','46, XY','47, XXX'],answer:0,explanation:'Monossomia do cromossomo sexual.'},
      {question:'Mutações em células somáticas:',options:['não são transmitidas aos descendentes','são sempre hereditárias','ocorrem só na meiose','afetam gametas','são sempre letais'],answer:0,explanation:'Afetam apenas o indivíduo.'}
    ]
  },

  'biologia::Citologia, Metabolismo e Biologia Molecular::Divisão Celular (Mitose e Meiose)': {
    intro: 'Duas divisões, dois objetivos: copiar para crescer, reduzir para reproduzir.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>A célula se divide para formar novas células.</p>
      <p>Mitose gera duas células idênticas à original.</p>
      <p>Meiose gera quatro células com metade dos cromossomos.</p>
      <p>Antes de qualquer divisão, o DNA é replicado na fase S.</p></section>

      <section id="ciclo"><h2>O ciclo celular</h2>
      <p>Interfase: G1 (crescimento), S (replicação) e G2 (preparação).</p>
      <p>Fase M: mitose e citocinese.</p>
      <p>G0 é a fase de repouso, em que a célula não se divide.</p>
      <p>O ciclo é controlado por proteínas e pontos de checagem.</p></section>

      <section id="mitose-fases"><h2>As fases da mitose</h2>
      <p>Prófase: cromossomos condensam e o fuso se forma.</p>
      <p>Metáfase: cromossomos se alinham no equador da célula.</p>
      <p>Anáfase: cromátides-irmãs se separam para polos opostos.</p>
      <p>Telófase: núcleos se reorganizam; depois vem a citocinese.</p></section>

      <section id="mitose-funcao"><h2>Para que serve a mitose</h2>
      <p>Crescimento do organismo a partir do zigoto.</p>
      <p>Reparo de tecidos, como a pele e o intestino.</p>
      <p>Reprodução assexuada em alguns seres.</p>
      <p>As células-filhas têm o mesmo número de cromossomos da mãe.</p></section>

      <section id="meiose"><h2>A meiose em duas divisões</h2>
      <p>Meiose I: separa cromossomos homólogos.</p>
      <p>Meiose II: separa cromátides-irmãs, como na mitose.</p>
      <p>Resultado: quatro células haploides.</p>
      <p>Ocorre na formação de gametas e de esporos.</p></section>

      <section id="crossing"><h2>Crossing-over</h2>
      <p>Na prófase I, cromossomos homólogos trocam trechos.</p>
      <p>Isso reorganiza combinações de genes.</p>
      <p>Junto com a segregação independente, gera enorme variabilidade.</p>
      <p>É uma das razões da diversidade entre irmãos.</p></section>

      <section id="comparação"><h2>Mitose × meiose</h2>
      <p>Mitose: uma divisão, duas células 2n, idênticas.</p>
      <p>Meiose: duas divisões, quatro células n, diferentes.</p>
      <p>Mitose mantém o número; meiose reduz pela metade.</p>
      <p>Mitose para crescer; meiose para reproduzir.</p></section>

      <section id="erros"><h2>Erros na divisão</h2>
      <p>Não disjunção: cromossomos não se separam corretamente.</p>
      <p>Gera gametas com cromossomo extra ou faltante.</p>
      <p>É a origem mais comum das aneuploidias.</p>
      <p>A idade materna avançada aumenta o risco de algumas delas.</p></section>

      <section id="gametogenese"><h2>Gametogênese</h2>
      <p>Espermatogênese produz quatro espermatozoides por célula inicial.</p>
      <p>Ovogênese produz um óvulo e três corpúsculos polares.</p>
      <p>A meiose feminina começa antes do nascimento e só termina na fecundação.</p>
      <p>Por isso a mulher nasce com todos os óvulos já formados em prófase I.</p>
      <p>Esse detalhe também explica por que a meiose feminina é interrompida por anos em prófase I.</p>
      <p>Isso ajuda a explicar por que a qualidade dos óvulos diminui com a idade.</p>
      <p>Nos homens, a espermatogênese é contínua a partir da puberdade.</p>
      <p>Nos vegetais, a meiose ocorre na formação de esporos, que darão origem aos gametófitos.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Identificar a fase por imagem de cromossomos é cobrança clássica.</p>
      <p>Comparar números de cromossomos e de DNA ao longo das fases também.</p>
      <p>Relação entre meiose e variabilidade genética é tema frequente.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Mitose e meiose são a mesma divisão."</strong> Diferem no número de etapas e no resultado.</p>
      <p><strong>"Crossing-over ocorre na mitose."</strong> É típico da prófase I da meiose.</p>
      <p><strong>"Meiose ocorre em todas as células."</strong> Só em células germinativas.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Diploide:</strong> dois conjuntos de cromossomos (2n).</p>
      <p><strong>Haploide:</strong> um conjunto (n).</p>
      <p><strong>Cromátide-irmã:</strong> cópia idêntica unida pelo centrômero.</p>
      <p><strong>Não disjunção:</strong> falha na separação.</p>
      <p>Em uma frase: mitose copia; meiose sorteia.</p></section>`,
    review: `<h2>Revisão · Divisão celular</h2><ul><li>Interfase e fases M.</li><li>Prófase a telófase.</li><li>Meiose em duas etapas.</li><li>Crossing-over.</li><li>Mitose × meiose.</li></ul><p><strong>Teste rápido:</strong> meiose → 4 células n.</p>`,
    questions: [
      {question:'A meiose produz:',options:['quatro células haploides','duas células diploides','uma célula gigante','duas células haploides','quatro células diploides'],answer:0,explanation:'Reduz o número de cromossomos pela metade.'},
      {question:'O crossing-over ocorre na:',options:['prófase I','metáfase II','anáfase da mitose','telófase','interfase G1'],answer:0,explanation:'Troca de trechos entre homólogos.'},
      {question:'Na anáfase da mitose, separam-se:',options:['cromátides-irmãs','cromossomos homólogos','núcleos','organelas','membranas'],answer:0,explanation:'Cada polo recebe uma cópia.'},
      {question:'A não disjunção gera:',options:['gametas com número anormal de cromossomos','mutação silenciosa','crossing-over','poliploidia vegetal','replicação parcial'],answer:0,explanation:'Origem das aneuploidias.'},
      {question:'A ovogênese produz:',options:['um óvulo e três corpúsculos polares','quatro óvulos','dois óvulos','quatro espermatozoides','oito óvulos'],answer:0,explanation:'Divisão citoplasmática desigual.'}
    ]
  }
};
