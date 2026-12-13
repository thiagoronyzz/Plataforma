// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaMolecular = {
  'biologia::Citologia, Metabolismo e Biologia Molecular::Ácidos Nucleicos (DNA e RNA)': {
    intro: 'O DNA guarda a receita da vida, e o RNA leva essa receita até a fábrica de proteínas. A estrutura explica a função.',
    article: `
      <section id="estrutura"><h2>A dupla hélice</h2>
      <p>O DNA é um polímero de nucleotídeos, cada um com desoxirribose, fosfato e uma base nitrogenada: adenina, timina, citosina ou guanina.</p>
      <p>Duas fitas se enrolam em dupla hélice, unidas por pontes de hidrogênio entre pares complementares: A com T e C com G.</p>
      <p>Esse emparelhamento é a chave de tudo: permite copiar a molécula com precisão e reparar erros de forma localizada.</p>
      <figure class="visual-block"><figcaption>DNA e RNA</figcaption><p>DNA: dupla fita, desoxirribose, timina</p><p>RNA: fita simples, ribose, uracila</p><p>Bases: A, C, G comuns aos dois</p><p>Diferença decide estabilidade e função</p></figure></section>
      <section id="rna"><h2>Os tipos de RNA</h2>
      <p>RNA mensageiro leva a informação do núcleo ao ribossomo. RNA transportador carrega aminoácidos e tem anticódon.</p>
      <p>RNA ribossômico compõe a estrutura do ribossomo e catalisa a ligação peptídica, funcionando como ribozima.</p>
      <p>Existem ainda RNAs reguladores, que controlam a expressão gênica e atuam em defesa contra vírus.</p>
      <div class="lesson-note"><strong>Por que RNA é menos estável</strong><p>A ribose tem um grupo hidroxila que torna a molécula mais reativa, e a fita simples não tem a proteção da dupla. Por isso o RNA dura pouco, o que combina com sua função temporária.</p></div></section>
      <section id="emparelhamento"><h2>Complementaridade</h2>
      <p>Se uma fita tem a sequência 5'-ATGCC-3', a fita complementar será 3'-TACGG-5'.</p>
      <p>Na transcrição, a fita molde é lida em direção 3' para 5', e o RNA é construído no sentido 5' para 3'.</p>
      <p>A antiparalelidade das fitas é o motivo de os sentidos serem sempre opostos.</p></section>
      <section id="resolucao"><h2>Escrevendo a complementar</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual o RNA mensageiro transcrito de 3'-TACGG-5'?</h3><ol><li>T emparelha com A no RNA: A.</li><li>A emparelha com U: U.</li><li>C emparelha com G: G.</li><li>G emparelha com C: C; G com C: C.</li></ol><p>O resultado é 5'-AUGCC-3'. Note que o uracila entra no lugar da timina por ser RNA.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>DNA: dupla fita, A-T e C-G. RNA: fita simples, uracila, três tipos principais. Complementaridade permite cópia e transcrição.</p></section>`,
    review: `<h2>Revisão · ácidos nucleicos</h2><ul><li>Nucleotídeo: açúcar, fosfato e base.</li><li>A pareia com T; C pareia com G.</li><li>RNA tem uracila e ribose.</li><li>mRNA, tRNA e rRNA têm funções distintas.</li><li>A dupla fita dá estabilidade ao DNA.</li></ul><p><strong>Teste rápido:</strong> 3'-TACGG-5' gera o RNA 5'-AUGCC-3'.</p>`,
    questions: [
      {question:'As bases que pareiam no DNA são:',options:['A com G e C com T','A com T e C com G','A com C e G com T','U com A e C com G','A com U apenas'],answer:1,explanation:'As pontes de hidrogênio se formam entre pares complementares.'},
      {question:'O açúcar presente no RNA é a:',options:['desoxirribose','ribose','glicose','frutose','maltose'],answer:1,explanation:'O RNA tem ribose em vez de desoxirribose.'},
      {question:'A molécula que leva aminoácidos ao ribossomo é o:',options:['mRNA','tRNA','rRNA','DNA','spliceossomo'],answer:1,explanation:'O tRNA carrega o aminoácido e reconhece o códon.'},
      {question:'A estabilidade maior do DNA em relação ao RNA vem:',options:['do maior tamanho apenas','da dupla fita e da ausência da hidroxila reativa','da presença de uracila','de ter mais fosfato','de ser nuclear'],answer:1,explanation:'A dupla fita protege a informação e a desoxirribose é menos reativa.'},
      {question:"Se uma fita tem 5'-ATGCC-3', a complementar é:",options:["3'-TACGG-5'","5'-TACGG-3'","5'-ATGCC-3'","3'-UACGG-5'","3'-ATGCC-5'"],answer:0,explanation:'As fitas são antiparalelas e complementares base a base.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Replicação do DNA': {
    intro: 'Antes de cada divisão, a célula copia seu DNA. A replicação é semiconservativa e extremamente fiel.',
    article: `
      <section id="semiconservativa"><h2>Semiconservativa</h2>
      <p>Cada fita antiga serve de molde para uma nova. Ao final, cada molécula tem uma fita original e uma nova.</p>
      <p>Esse modelo foi demonstrado por Meselson e Stahl, usando isótopos de nitrogênio para distinguir as fitas.</p>
      <p>Isso garante que a informação genética seja preservada integralmente ao passar para as células-filhas.</p>
      <figure class="visual-block"><figcaption>A maquinaria</figcaption><p>Helicase abre a dupla hélice</p><p>Primase sintetiza o iniciador</p><p>DNA polimerase alonga a cadeia</p><p>Ligase une os fragmentos</p></figure></section>
      <section id="forquilha"><h2>A forquilha de replicação</h2>
      <p>A helicase separa as fitas, criando uma forquilha. Proteínas impedem que a dupla hélice volte a se fechar.</p>
      <p>A DNA polimerase só adiciona nucleotídeos no sentido 5' para 3'. Por isso uma fita é copiada de forma contínua e a outra, em fragmentos.</p>
      <p>Os fragmentos de Okazaki são os pedaços da fita descontínua, depois unidos pela DNA ligase.</p>
      <div class="lesson-note"><strong>Revisão de erros</strong><p>A DNA polimerase confere o pareamento e corrige a maioria dos erros. Falhas nesse mecanismo elevam a taxa de mutação e estão ligadas a alguns tipos de câncer.</p></div></section>
      <section id="telomeros"><h2>Telômeros</h2>
      <p>As extremidades dos cromossomos, os telômeros, não são copiadas por completo pela polimerase comum.</p>
      <p>A telomerase alonga essas regiões em células germinativas e em algumas células-tronco. Nas células somáticas, o telômero encurta a cada divisão.</p>
      <p>Esse encurtamento é associado ao envelhecimento celular e ao limite de divisões conhecido como senescência.</p></section>
      <section id="resolucao"><h2>Raciocinando com os sentidos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que uma das fitas é copiada em fragmentos?</h3><ol><li>A DNA polimerase só sintetiza no sentido 5' para 3'.</li><li>As duas fitas molde têm orientações opostas.</li><li>Em uma delas, a síntese acompanha a abertura da forquilha: contínua.</li><li>Na outra, a síntese se afasta da forquilha: descontínua, em fragmentos.</li></ol><p>Entender o sentido da enzima explica o padrão sem precisar decorar o nome dos fragmentos.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Replicação semiconservativa. Helicase abre, primase inicia, polimerase alonga 5'→3', ligase une. Telômeros encurtam.</p></section>`,
    review: `<h2>Revisão · replicação</h2><ul><li>Cada nova molécula tem uma fita antiga.</li><li>Helicase separa as fitas.</li><li>Polimerase só atua 5' para 3'.</li><li>Fragmentos de Okazaki são unidos pela ligase.</li><li>Telômeros encurtam a cada divisão somática.</li></ul><p><strong>Teste rápido:</strong> a fita descontínua existe porque a polimerase tem sentido único de síntese.</p>`,
    questions: [
      {question:'A replicação do DNA é chamada de semiconservativa porque:',options:['descarta as duas fitas','cada nova molécula tem uma fita antiga e uma nova','copia metade da informação','ocorre só uma vez','não usa molde'],answer:1,explanation:'Cada fita antiga serve de molde para uma nova.'},
      {question:'A enzima que separa as fitas do DNA é a:',options:['ligase','helicase','polimerase','primase','nuclease'],answer:1,explanation:'A helicase rompe as pontes de hidrogênio na forquilha.'},
      {question:'A DNA polimerase sintetiza no sentido:',options:["3' para 5'","5' para 3'","nos dois sentidos","aleatório","somente em RNA"],answer:1,explanation:"A enzima adiciona nucleotídeos na extremidade 3' livre, lendo 3'→5'."},
      {question:'Os fragmentos de Okazaki pertencem à fita:',options:['contínua','descontínua','de RNA','do telômero','do centrômero'],answer:1,explanation:'A fita descontínua é sintetizada em pedaços.'},
      {question:'O encurtamento dos telômeros está relacionado a:',options:['aumento da telomerase','senescência celular','maior recombinação','síntese de proteína','replicação do RNA'],answer:1,explanation:'A cada divisão somática as extremidades ficam menores.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Transcrição': {
    intro: 'Transcrever é passar a informação do DNA para o RNA. É o primeiro passo para transformar gene em proteína.',
    article: `
      <section id="etapas"><h2>Iniciação, alongamento e término</h2>
      <p>A RNA polimerase reconhece uma região promotora, separa as fitas e começa a construir o RNA a partir da fita molde.</p>
      <p>No alongamento, ela adiciona ribonucleotídeos complementares, no sentido 5' para 3'. Não é preciso iniciador, diferente da replicação.</p>
      <p>No término, uma sequência sinaliza a parada, o RNA é liberado e a dupla hélice se fecha novamente.</p>
      <figure class="visual-block"><figcaption>Transcrição em eucariontes</figcaption><p>Ocorre no núcleo</p><p>RNA polimerase II faz o mRNA</p><p>Splicing remove íntrons</p><p>Cap e cauda poli-A protegem o RNA</p></figure></section>
      <section id="splicing"><h2>Splicing e maturação</h2>
      <p>Em eucariontes, o gene é interrompido por íntrons, que não codificam proteína. Os éxons são as partes que permanecem.</p>
      <p>O splicing remove os íntrons e junta os éxons. Um mesmo gene pode gerar RNAs diferentes, dependendo de quais éxons são combinados.</p>
      <p>Antes de sair do núcleo, o mRNA recebe uma cauda de adeninas e uma estrutura de proteção na ponta 5'.</p>
      <div class="lesson-note"><strong>Procarionte e eucarionte</strong><p>Em bactérias, transcrição e tradução podem ocorrer ao mesmo tempo, pois não há núcleo. Em eucariontes, o mRNA precisa ser processado e exportado antes de ser traduzido.</p></div></section>
      <section id="controle"><h2>Controle da transcrição</h2>
      <p>Fatores de transcrição se ligam a regiões reguladoras e ativam ou reprimem a produção de RNA.</p>
      <p>É nesse nível que ocorre a maior parte do controle da expressão gênica: cada tecido liga e desliga conjuntos diferentes de genes.</p>
      <p>Sinais externos, como hormônios, alteram esses fatores e mudam o padrão de transcrição da célula.</p></section>
      <section id="resolucao"><h2>Calculando o RNA</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um gene tem 900 pares de bases, dos quais 300 são íntrons. Quantos nucleotídeos tem o mRNA maduro?</h3><ol><li>Só os éxons permanecem no mRNA.</li><li>900 − 300 = 600 pares de bases de éxons.</li><li>O mRNA é fita simples: 600 nucleotídeos.</li><li>Esse total corresponde a 200 códons, ou 199 aminoácidos mais o códon de parada.</li></ol><p>Descontar os íntrons é essencial: usar o gene inteiro daria um resultado errado.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>RNA polimerase usa a fita molde. Splicing remove íntrons. Cap e cauda poli-A protegem o mRNA. O controle é transcricional.</p></section>`,
    review: `<h2>Revisão · transcrição</h2><ul><li>RNA polimerase não precisa de iniciador.</li><li>Promotor sinaliza o início.</li><li>Splicing remove íntrons e une éxons.</li><li>Cap 5' e cauda poli-A protegem o mRNA.</li><li>Em bactérias, transcrição e tradução são simultâneas.</li></ul><p><strong>Teste rápido:</strong> 900 pares de bases com 300 de íntrons geram 600 nucleotídeos de mRNA.</p>`,
    questions: [
      {question:'A enzima que sintetiza o RNA é a:',options:['DNA polimerase','RNA polimerase','ligase','helicase','protease'],answer:1,explanation:'Ela usa a fita molde de DNA para construir o RNA.'},
      {question:'Os íntrons são:',options:['regiões codificantes','regiões removidas no splicing','proteínas reguladoras','códons de parada','telômeros'],answer:1,explanation:'Eles não fazem parte do mRNA maduro.'},
      {question:'A vantagem do splicing alternativo é:',options:['aumentar o genoma','produzir proteínas diferentes a partir do mesmo gene','evitar mutações','impedir a transcrição','formar íntrons'],answer:1,explanation:'A combinação de éxons pode variar, gerando vários mRNAs.'},
      {question:'Em procariontes, a tradução pode começar antes do fim da transcrição porque:',options:['não há íntrons','não há núcleo separando os processos','o RNA é maior','não existe ribossomo','o DNA é circular'],answer:1,explanation:'Sem envoltório nuclear, os processos ocorrem no mesmo espaço.'},
      {question:'A cauda poli-A do mRNA serve para:',options:['codificar aminoácidos','proteger e aumentar a estabilidade','abrir a dupla hélice','formar o ribossomo','encerrar a tradução'],answer:1,explanation:'Ela retarda a degradação do mRNA no citoplasma.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Tradução e Código Genético': {
    intro: 'Traduzir é converter a linguagem das bases em sequência de aminoácidos. O ribossomo é a máquina que faz essa leitura.',
    article: `
      <section id="codigo"><h2>O código de três letras</h2>
      <p>Cada trio de bases no mRNA é um códon e corresponde a um aminoácido. Com quatro bases e trincas, há 64 combinações possíveis.</p>
      <p>Como existem apenas 20 aminoácidos, o código é degenerado: vários códons indicam o mesmo aminoácido, o que protege contra alguns erros.</p>
      <p>O código é praticamente universal, o que permite produzir proteínas humanas em bactérias geneticamente modificadas.</p>
      <figure class="visual-block"><figcaption>Elementos da tradução</figcaption><p>Códon: trio no mRNA</p><p>Anticódon: trio no tRNA</p><p>AUG: códon de início</p><p>UAA, UAG e UGA: códons de parada</p></figure></section>
      <section id="etapas"><h2>Início, alongamento e término</h2>
      <p>A tradução começa quando o ribossomo reconhece o códon AUG e o tRNA iniciador se posiciona. Depois, o ribossomo se desloca códon a códon.</p>
      <p>Cada tRNA traz o aminoácido correspondente, e o ribossomo catalisa a ligação peptídica entre eles, formando a cadeia.</p>
      <p>Quando um códon de parada é alcançado, não há tRNA correspondente e a cadeia é liberada para se dobrar em proteína.</p>
      <div class="lesson-note"><strong>Um mRNA, muitos ribossomos</strong><p>Vários ribossomos podem traduzir o mesmo mRNA ao mesmo tempo, formando polirribossomos. Isso multiplica a produção de proteína a partir de uma única cópia.</p></div></section>
      <section id="erros"><h2>Onde podem ocorrer erros</h2>
      <p>Uma leitura errada do códon insere o aminoácido errado. Se a troca for em região crítica, a proteína pode perder a função.</p>
      <p>Mudanças no códon de início impedem a tradução; mudanças no códon de parada geram proteínas alongadas.</p>
      <p>O código degenerado reduz o impacto de mutações pontuais, mas não elimina o risco: uma troca pode mudar a especificidade do códon.</p></section>
      <section id="resolucao"><h2>Contando aminoácidos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um mRNA tem 300 nucleotídeos na região codificante. Quantos aminoácidos produz?</h3><ol><li>Cada códon tem três bases.</li><li>300 ÷ 3 = 100 códons.</li><li>O último códon é de parada e não codifica aminoácido.</li><li>São 99 aminoácidos na proteína.</li></ol><p>Quando o enunciado não menciona parada, aceita-se 100; com a ressalva explícita, desconta-se um.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Códon no mRNA, anticódon no tRNA. AUG inicia, UAA/UAG/UGA param. Código degenerado e universal. 300 bases geram 100 códons.</p></section>`,
    review: `<h2>Revisão · tradução</h2><ul><li>Cada códon tem três bases.</li><li>64 códons para 20 aminoácidos.</li><li>AUG é início; UAA, UAG e UGA são parada.</li><li>O ribossomo catalisa a ligação peptídica.</li><li>Polirribossomos amplificam a produção.</li></ul><p><strong>Teste rápido:</strong> 300 nucleotídeos codificantes formam 100 códons, ou 99 aminoácidos com a parada.</p>`,
    questions: [
      {question:'Um códon é formado por:',options:['duas bases','três bases','quatro bases','um aminoácido','uma proteína'],answer:1,explanation:'A trinca de bases codifica um aminoácido.'},
      {question:'O códon de início da tradução é o:',options:['UAA','AUG','UAG','UGA','AAA'],answer:1,explanation:'AUG codifica metionina e sinaliza o início.'},
      {question:'O anticódon está presente no:',options:['mRNA','tRNA','rRNA','DNA','ribossomo apenas'],answer:1,explanation:'Ele pareia com o códon do mRNA.'},
      {question:'O código genético é degenerado porque:',options:['tem mais códons que aminoácidos','tem menos códons','não tem parada','muda entre espécies','usa duas bases'],answer:0,explanation:'64 códons codificam apenas 20 aminoácidos.'},
      {question:'Um mRNA com 90 nucleotídeos codificantes gera no máximo:',options:['30 códons','90 códons','270 códons','45 códons','10 códons'],answer:0,explanation:'90 dividido por 3 resulta em 30 códons.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Mutações': {
    intro: 'Erros na sequência do DNA são a origem da variação genética. Sem mutação não haveria evolução, mas ela também causa doenças.',
    article: `
      <section id="tipos"><h2>Tipos de mutação pontual</h2>
      <p>Na substituição, uma base é trocada por outra. Se o aminoácido não muda, a mutação é silenciosa.</p>
      <p>Se muda o aminoácido, é chamada de missense. Se cria um códon de parada prematuro, é nonsense e a proteína fica truncada.</p>
      <p>Inserções e deleções deslocam a fase de leitura quando o número de bases não é múltiplo de três, alterando todos os aminoácidos seguintes.</p>
      <figure class="visual-block"><figcaption>Efeitos possíveis</figcaption><p>Silenciosa: proteína igual</p><p>Missense: troca de aminoácido</p><p>Nonsense: parada prematura</p><p>Frameshift: leitura deslocada</p></figure></section>
      <section id="causas"><h2>Agentes mutagênicos</h2>
      <p>Radiação ultravioleta forma dímeros de timina, que distorcem a dupla hélice. Raios X e gama quebram a cadeia.</p>
      <p>Substâncias químicas, como certos componentes da fumaça do cigarro, alteram bases e interferem na replicação.</p>
      <p>Muitas mutações surgem espontaneamente, por erros da própria polimerase ou por desaminação de bases.</p>
      <div class="lesson-note"><strong>Reparo do DNA</strong><p>A célula tem sistemas que reconhecem e corrigem lesões. Quando esses sistemas falham, como na xeroderma pigmentoso, o risco de câncer de pele aumenta muito.</p></div></section>
      <section id="consequencias"><h2>Consequências</h2>
      <p>Mutações em células germinativas passam aos descendentes e alimentam a variabilidade das populações.</p>
      <p>Mutações em células somáticas não são herdadas, mas podem levar ao câncer ao ativar oncogenes ou desativar genes supressores.</p>
      <p>A anemia falciforme resulta de uma única substituição: o ácido glutâmico é trocado por valina na hemoglobina.</p></section>
      <section id="resolucao"><h2>Avaliando o impacto</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma deleção de uma base ocorre no início do gene. Qual o efeito provável?</h3><ol><li>Uma base a menos desloca todos os códons seguintes.</li><li>A fase de leitura muda por completo.</li><li>Os aminoácidos após o ponto passam a ser outros.</li><li>É provável que a proteína perca a função.</li></ol><p>Deletar três bases seguidas costuma ser menos grave, pois remove um aminoácido sem deslocar a leitura.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Substituição pode ser silenciosa, missense ou nonsense. Frameshift é mais grave. Mutações geram variação e podem causar câncer.</p></section>`,
    review: `<h2>Revisão · mutações</h2><ul><li>Silenciosa: mesmo aminoácido.</li><li>Missense troca o aminoácido.</li><li>Nonsense gera parada prematura.</li><li>Deleção ou inserção pode causar frameshift.</li><li>UV forma dímeros de timina.</li></ul><p><strong>Teste rápido:</strong> a anemia falciforme vem de uma única substituição na hemoglobina.</p>`,
    questions: [
      {question:'Uma mutação silenciosa é aquela que:',options:['muda a proteína','não altera o aminoácido','cria parada prematura','desloca a leitura','elimina o gene'],answer:1,explanation:'O códon muda, mas codifica o mesmo aminoácido.'},
      {question:'A substituição que cria um códon de parada é chamada de:',options:['silenciosa','missense','nonsense','frameshift','inversão'],answer:2,explanation:'A proteína é truncada por parada prematura.'},
      {question:'A inserção de uma base no meio do gene causa:',options:['mutação silenciosa','deslocamento da fase de leitura','replicação do gene','splicing','reparo automático'],answer:1,explanation:'Isso altera todos os códons seguintes.'},
      {question:'A radiação ultravioleta causa mutação principalmente por:',options:['quebrar a membrana','formar dímeros de timina','aumentar o pH','remover fosfato','inibir o ribossomo'],answer:1,explanation:'Os dímeros distorcem a hélice e interferem na replicação.'},
      {question:'Mutações em células somáticas:',options:['são herdadas pelos filhos','não são herdadas, mas podem causar câncer','não ocorrem','afetam só o DNA mitocondrial','são sempre silenciosas'],answer:1,explanation:'Apenas mutações em células germinativas são transmitidas.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Divisão Celular (Mitose e Meiose)': {
    intro: 'Mitose gera cópias idênticas; meiose produz diversidade. As duas divisões sustentam, respectivamente, o crescimento e a reprodução sexuada.',
    article: `
      <section id="ciclo"><h2>O ciclo celular</h2>
      <p>A interfase tem três fases: G1, com crescimento; S, com replicação do DNA; e G2, com preparação para a divisão.</p>
      <p>Depois vem a fase M, com mitose e citocinese. Pontos de verificação controlam o processo e impedem que células com dano prossigam.</p>
      <p>Em G1, a célula decide entre se dividir, permanecer em G0 ou entrar em morte programada.</p>
      <figure class="visual-block"><figcaption>Duas divisões</figcaption><p>Mitose: uma divisão, 2 células 2n</p><p>Meiose: duas divisões, 4 células n</p><p>Mitose: função de crescimento e reparo</p><p>Meiose: gametas e variabilidade</p></figure></section>
      <section id="mitose"><h2>Fases da mitose</h2>
      <p>Na prófase, a cromatina se condensa e o fuso se forma. Na metáfase, os cromossomos se alinham no equador da célula.</p>
      <p>Na anáfase, as cromátides-irmãs se separam e migram para polos opostos. Na telófase, os núcleos se reorganizam.</p>
      <p>A citocinese divide o citoplasma. O resultado são duas células geneticamente idênticas à original.</p>
      <div class="lesson-note"><strong>Mitose e câncer</strong><p>O câncer resulta de divisões descontroladas, geralmente por falhas nos pontos de verificação ou em genes de reparo. A célula perde o freio, não ganha velocidade nova.</p></div></section>
      <section id="meiose"><h2>Meiose e variabilidade</h2>
      <p>Na meiose I, os cromossomos homólogos se separam. O crossing-over na prófase I troca trechos entre homólogos e gera novas combinações.</p>
      <p>Na meiose II, as cromátides-irmãs se separam, como em uma mitose. O resultado são quatro células haploides.</p>
      <p>A segregação independente dos pares na meiose I produz 2ⁿ combinações; em humanos, mais de oito milhões, sem contar o crossing-over.</p></section>
      <section id="resolucao"><h2>Contando cromossomos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma célula humana 2n = 46 passa por meiose. Quantos cromossomos em cada gameta?</h3><ol><li>A meiose reduz o número de cromossomos pela metade.</li><li>A primeira divisão separa os homólogos.</li><li>A segunda separa as cromátides.</li><li>Cada uma das quatro células tem 23 cromossomos.</li></ol><p>Se a meiose falhar e os homólogos não se separarem, ocorre aneuploidia, como na trissomia do 21.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Interfase: G1, S e G2. Mitose gera 2 células iguais. Meiose gera 4 haploides, com crossing-over e segregação independente.</p></section>`,
    review: `<h2>Revisão · divisão celular</h2><ul><li>Replicação do DNA ocorre na fase S.</li><li>Metáfase: cromossomos no equador.</li><li>Mitose gera duas células iguais.</li><li>Crossing-over ocorre na prófase I.</li><li>Meiose gera quatro células n.</li></ul><p><strong>Teste rápido:</strong> em humanos, a meiose produz gametas com 23 cromossomos.</p>`,
    questions: [
      {question:'A replicação do DNA ocorre na fase:',options:['G1','S','G2','M','G0'],answer:1,explanation:'Na fase S o material genético é duplicado.'},
      {question:'Na metáfase da mitose, os cromossomos:',options:['se condensam','se alinham no equador','migram aos polos','formam núcleos','se separam em cromátides'],answer:1,explanation:'O alinhamento equatorial é a marca da metáfase.'},
      {question:'O crossing-over ocorre na:',options:['prófase I da meiose','anáfase da mitose','telófase','fase G1','citocinese'],answer:0,explanation:'Homólogos pareados trocam trechos na prófase I.'},
      {question:'Ao final da meiose, formam-se:',options:['2 células 2n','4 células n','2 células n','4 células 2n','1 célula 4n'],answer:1,explanation:'Duas divisões reduzem o número à metade em quatro células.'},
      {question:'A trissomia do 21 está ligada a:',options:['crossing-over excessivo','não disjunção dos homólogos na meiose','mutação silenciosa','erro de transcrição','falha na citocinese da mitose'],answer:1,explanation:'A separação incorreta gera gameta com cromossomo extra.'}
    ]
  }
};
