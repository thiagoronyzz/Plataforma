// Conteúdo autoral por subtópico, escrito para quem está começando do zero.
export const biologiaCelula3 = {
  'biologia::Citologia, Metabolismo e Biologia Molecular::Metabolismo e ATP': {
    intro: 'Como a célula cobra, paga e economiza energia em cada reação.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Metabolismo é o conjunto de reações que mantêm a célula viva.</p>
      <p>Elas se dividem em anabolismo (síntese) e catabolismo (degradação).</p>
      <p>Toda reação precisa de energia para começar: a energia de ativação.</p>
      <p>A célula resolve isso com enzimas e com uma moeda energética chamada ATP.</p></section>

      <section id="atp"><h2>A estrutura do ATP</h2>
      <p>ATP é adenosina trifosfato: adenina + ribose + três fosfatos.</p>
      <p>As ligações entre fosfatos são ricas em energia.</p>
      <p>Ao perder o último fosfato, vira ADP e libera energia utilizável.</p>
      <p>O ciclo ATP ⇄ ADP acontece milhões de vezes por segundo em cada célula.</p></section>

      <section id="reciclagem"><h2>Reciclagem constante</h2>
      <p>A célula não estoca grandes quantidades de ATP; ela o produz conforme a demanda.</p>
      <p>Um adulto recicla por dia o equivalente a dezenas de quilos de ATP.</p>
      <p>Isso explica por que a morte celular é rápida quando falta oxigênio e a produção cessa.</p>
      <p>Estocar energia, sim: em glicogênio e gordura. Gastar, em ATP.</p></section>

      <section id="acoplamento"><h2>Reações acopladas</h2>
      <p>Uma reação que libera energia pode financiar outra que consome.</p>
      <p>Na síntese de proteínas, o ATP paga a ligação entre aminoácidos.</p>
      <p>No transporte ativo, o ATP muda a forma da proteína carregadora.</p>
      <p>Esse acoplamento é o que transforma energia química em trabalho biológico.</p></section>

      <section id="coenzimas"><h2>NAD e FAD: os carregadores</h2>
      <p>NAD+ e FAD recebem elétrons durante a degradação de nutrientes.</p>
      <p>Viram NADH e FADH2, formas "carregadas" de energia.</p>
      <p>Esses elétrons serão usados na cadeia respiratória para produzir ATP.</p>
      <p>Sem NAD+ disponível, a glicólise para: é o que a fermentação resolve.</p></section>

      <section id="catabolismo"><h2>O caminho do catabolismo</h2>
      <p>Carboidratos viram glicose; lipídios, ácidos graxos; proteínas, aminoácidos.</p>
      <p>Todos convergem para acetil-CoA, que entra no ciclo de Krebs.</p>
      <p>Por isso "tudo vira energia" no fim, mas por rotas diferentes.</p>
      <p>O rendimento varia: a gordura rende mais ATP por grama que o açúcar.</p></section>

      <section id="enzimas"><h2>Controle enzimático</h2>
      <p>Inibição competitiva: a molécula ocupa o sítio ativo e disputa com o substrato.</p>
      <p>Inibição não competitiva: liga-se em outro ponto e altera a forma da enzima.</p>
      <p>Muitos medicamentos funcionam por inibição enzimática, como antibióticos.</p>
      <p>Regular enzimas é regular o fluxo do metabolismo inteiro.</p></section>

      <section id="aerobia"><h2>Aeróbio e anaeróbio</h2>
      <p>Metabolismo aeróbio usa oxigênio como aceptor final de elétrons.</p>
      <p>Metabolismo anaeróbio usa outra molécula ou nenhuma.</p>
      <p>A respiração aeróbia rende cerca de 30 ATP por glicose; a fermentação, apenas 2.</p>
      <p>Essa diferença explica por que organismos complexos dependem de oxigênio.</p></section>

      <section id="exemplo"><h2>Um exemplo integrado</h2>
      <p>Você come arroz: o amido é digerido em glicose, que entra na célula.</p>
      <p>Na glicólise, a glicose é quebrada em piruvato, gerando ATP e NADH.</p>
      <p>Com oxigênio, o piruvato segue para a mitocôndria e rende muito mais ATP.</p>
      <p>Sem oxigênio, vira lactato, e a produção de ATP despenca.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Cobram a função do ATP e a diferença entre anabolismo e catabolismo.</p>
      <p>Aparecem gráficos de inibição enzimática.</p>
      <p>Comparação de rendimento entre respiração e fermentação é clássica.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"ATP é combustível como a glicose."</strong> É intermediário energético de curto prazo.</p>
      <p><strong>"Fermentação produz muito ATP."</strong> Produz apenas 2 por glicose.</p>
      <p><strong>"Inibidor competitivo destrói a enzima."</strong> Ele disputa o sítio ativo.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Acetil-CoA:</strong> molécula de entrada no ciclo de Krebs.</p>
      <p><strong>NADH:</strong> carregador de elétrons reduzido.</p>
      <p><strong>Inibição competitiva:</strong> disputa pelo sítio ativo.</p>
      <p><strong>Rendimento:</strong> ATP produzido por molécula de glicose.</p>
      <p>Em uma frase: ATP é a moeda; NADH é o cheque que será descontado.</p></section>`,
    review: `<h2>Revisão · Metabolismo e ATP</h2><ul><li>Estrutura do ATP.</li><li>Acoplamento energético.</li><li>NAD e FAD.</li><li>Inibição enzimática.</li><li>Aeróbio × anaeróbio.</li></ul><p><strong>Teste rápido:</strong> respiração rende ~30 ATP; fermentação, 2.</p>`,
    questions: [
      {question:'O ATP é formado por adenina, ribose e:',options:['três fosfatos','uma base uracila','dois aminoácidos','um lipídio','uma glicose'],answer:0,explanation:'Daí o nome trifosfato.'},
      {question:'A molécula que entra no ciclo de Krebs é:',options:['acetil-CoA','glicose','lactato','piruvato apenas','ATP'],answer:0,explanation:'Produto da descarboxilação do piruvato.'},
      {question:'NADH e FADH2 são importantes porque:',options:['carregam elétrons para a cadeia respiratória','sintetizam proteínas','formam membranas','transportam oxigênio','digerem nutrientes'],answer:0,explanation:'Fornecem energia para o ATP.'},
      {question:'Na inibição competitiva, a molécula:',options:['ocupa o sítio ativo','altera a enzima em outro ponto','aumenta a temperatura','destrói a membrana','desnatura a proteína'],answer:0,explanation:'Disputa com o substrato.'},
      {question:'A fermentação produz, por glicose, cerca de:',options:['2 ATP','30 ATP','38 ATP','15 ATP','nenhum ATP'],answer:0,explanation:'Apenas o saldo da glicólise.'}
    ]
  },

  'biologia::Citologia, Metabolismo e Biologia Molecular::Respiração Celular': {
    intro: 'Como a glicose vira ATP em três etapas — e por que o oxigênio é tão importante.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Respiração celular é o processo de extrair energia da glicose.</p>
      <p>A equação geral: glicose + oxigênio → gás carbônico + água + energia.</p>
      <p>Ela ocorre em três etapas: glicólise, ciclo de Krebs e cadeia respiratória.</p>
      <p>O rendimento é de cerca de 30 ATP por molécula de glicose.</p></section>

      <section id="glicolise"><h2>Glicólise</h2>
      <p>Ocorre no citosol, sem necessidade de oxigênio.</p>
      <p>A glicose (6 carbonos) é quebrada em duas moléculas de piruvato (3 carbonos).</p>
      <p>Saldo: 2 ATP e 2 NADH.</p>
      <p>É a etapa comum à respiração e à fermentação.</p></section>

      <section id="piruvato"><h2>Da glicólise à mitocôndria</h2>
      <p>O piruvato entra na mitocôndria e perde um carbono, virando acetil-CoA.</p>
      <p>Esse carbono sai como CO2.</p>
      <p>Forma-se mais NADH.</p>
      <p>Aqui começa a fase dependente de oxigênio.</p></section>

      <section id="krebs"><h2>Ciclo de Krebs</h2>
      <p>Ocorre na matriz mitocondrial.</p>
      <p>O acetil-CoA entra em um ciclo de reações que libera CO2.</p>
      <p>Produz NADH, FADH2 e uma pequena quantidade de ATP (GTP).</p>
      <p>O ciclo também fornece precursores para a síntese de aminoácidos.</p></section>

      <section id="cadeia"><h2>Cadeia respiratória</h2>
      <p>Ocorre nas cristas da membrana interna da mitocôndria.</p>
      <p>Os elétrons do NADH e do FADH2 passam por proteínas transportadoras.</p>
      <p>A energia liberada bombeia prótons para o espaço entre as membranas.</p>
      <p>O oxigênio é o aceptor final, formando água.</p></section>

      <section id="quimiosmose"><h2>Quimiosmose</h2>
      <p>O gradiente de prótons volta pela ATP sintase.</p>
      <p>A passagem move a enzima, que fosforila ADP em ATP.</p>
      <p>É o principal mecanismo de produção de ATP na célula.</p>
      <p>Por isso se diz que a mitocôndria funciona como uma usina hidrelétrica química.</p></section>

      <section id="oxigenio"><h2>Por que o oxigênio importa</h2>
      <p>Sem oxigênio, os elétrons não têm para onde ir.</p>
      <p>A cadeia para, o NADH não se oxida e a glicólise também trava.</p>
      <p>A célula recorre à fermentação, com rendimento muito menor.</p>
      <p>É o que acontece no músculo em esforço intenso.</p></section>

      <section id="rendimento"><h2>O rendimento</h2>
      <p>Glicólise: 2 ATP; Krebs: 2 ATP; cadeia: cerca de 26 a 28 ATP.</p>
      <p>Total: aproximadamente 30 ATP, variando conforme a célula e o cálculo.</p>
      <p>A maior parte vem da cadeia respiratória, não do ciclo.</p>
      <p>Comparar com os 2 ATP da fermentação mostra o ganho do metabolismo aeróbio.</p>
      <p>Uma conta que ajuda a memorizar: cada NADH rende cerca de 2,5 ATP e cada FADH2, cerca de 1,5.</p>
      <p>Como a glicólise produz 2 NADH, o ciclo produz 8 NADH e 2 FADH2, chega-se ao total aproximado de 30.</p>
      <p>Os valores variam entre livros porque dependem do custo de transportar elétrons para dentro da mitocôndria.</p>
      <p>O que a prova cobra é a ordem de grandeza: muito mais ATP que na fermentação.</p></section>

      <section id="venenos"><h2>Inibidores e desacopladores</h2>
      <p>O cianeto bloqueia a cadeia respiratória e impede a produção de ATP.</p>
      <p>O monóxido de carbono compete com o oxigênio na hemoglobina e na cadeia.</p>
      <p>Desacopladores deixam os prótons vazarem e a energia virar calor.</p>
      <p>É por isso que febre e toxinas podem ser fatais.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Localizar cada etapa é cobrança frequente: glicólise no citosol, Krebs na matriz, cadeia nas cristas.</p>
      <p>Aparecem questões com inibidores e com falta de oxigênio.</p>
      <p>Balanceamento da equação geral também é comum.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Respiração celular é respirar."</strong> É processo químico intracelular, não ventilação.</p>
      <p><strong>"O oxigênio vira ATP."</strong> Ele é aceptor de elétrons e forma água.</p>
      <p><strong>"O CO2 vem da cadeia respiratória."</strong> Vem da descarboxilação e do Krebs.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Piruvato:</strong> produto da glicólise.</p>
      <p><strong>Matriz:</strong> interior da mitocôndria.</p>
      <p><strong>Quimiosmose:</strong> síntese de ATP a partir do gradiente de prótons.</p>
      <p><strong>Aceptor final:</strong> oxigênio.</p>
      <p>Em uma frase: a glicose é quebrada, os elétrons descem a cadeia e o oxigênio fecha o circuito.</p></section>`,
    review: `<h2>Revisão · Respiração celular</h2><ul><li>Glicólise no citosol.</li><li>Krebs na matriz.</li><li>Cadeia nas cristas.</li><li>Oxigênio como aceptor final.</li><li>~30 ATP por glicose.</li></ul><p><strong>Teste rápido:</strong> CO2 sai no Krebs.</p>`,
    questions: [
      {question:'A glicólise ocorre:',options:['no citosol','na matriz mitocondrial','nas cristas','no núcleo','no cloroplasto'],answer:0,explanation:'Não depende de oxigênio.'},
      {question:'O ciclo de Krebs ocorre:',options:['na matriz mitocondrial','no citosol','no núcleo','no retículo','no Golgi'],answer:0,explanation:'Libera CO2 e produz NADH e FADH2.'},
      {question:'O aceptor final de elétrons na respiração aeróbia é:',options:['oxigênio','NAD+','piruvato','CO2','ATP'],answer:0,explanation:'Forma água ao final.'},
      {question:'O cianeto é letal porque:',options:['bloqueia a cadeia respiratória','destrói a glicólise','impede a digestão','desnatura o DNA','inibe a fotossíntese'],answer:0,explanation:'A produção de ATP cessa.'},
      {question:'A maior parte do ATP da respiração vem da:',options:['cadeia respiratória','glicólise','fermentação','digestão','fotossíntese'],answer:0,explanation:'Cerca de 26 a 28 ATP.'}
    ]
  },

  'biologia::Citologia, Metabolismo e Biologia Molecular::Fermentação': {
    intro: 'Como a vida continua produzindo energia sem oxigênio — do pão ao músculo.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Fermentação é a produção de ATP sem oxigênio.</p>
      <p>Ela não substitui a respiração em rendimento: gera apenas 2 ATP por glicose.</p>
      <p>Sua função principal é regenerar o NAD+, permitindo que a glicólise continue.</p>
      <p>Os dois tipos cobrados são a fermentação alcoólica e a lática.</p></section>

      <section id="motivo"><h2>Por que fermentar</h2>
      <p>Sem oxigênio, a cadeia respiratória para e o NADH acumula.</p>
      <p>Sem NAD+, a glicólise não avança.</p>
      <p>A fermentação transfere os elétrons do NADH para outra molécula.</p>
      <p>Assim o NAD+ volta e a célula continua produzindo ATP, ainda que pouco.</p></section>

      <section id="alcolica"><h2>Fermentação alcoólica</h2>
      <p>O piruvato perde CO2 e vira acetaldeído.</p>
      <p>O acetaldeído recebe elétrons e vira etanol.</p>
      <p>É feita por leveduras, como Saccharomyces cerevisiae.</p>
      <p>Equação simplificada: glicose → 2 etanol + 2 CO2 + 2 ATP.</p></section>

      <section id="pao"><h2>Pão, cerveja e combustível</h2>
      <p>No pão, o CO2 liberado forma as bolhas que fazem a massa crescer.</p>
      <p>Na cerveja e no vinho, o etanol é o produto desejado.</p>
      <p>Na produção de etanol combustível, a cana é fermentada por leveduras.</p>
      <p>O Brasil é um dos maiores produtores mundiais, com tecnologia consolidada.</p></section>

      <section id="latica"><h2>Fermentação lática</h2>
      <p>O piruvato recebe os elétrons do NADH e vira lactato.</p>
      <p>Não há liberação de CO2.</p>
      <p>Ocorre em bactérias do gênero Lactobacillus e em células musculares humanas.</p>
      <p>É usada na fabricação de iogurte, queijo, coalhada e picles.</p></section>

      <section id="musculo"><h2>O que acontece no músculo</h2>
      <p>Em esforço intenso, o oxigênio não chega na velocidade necessária.</p>
      <p>A célula muscular passa a produzir lactato, que se acumula.</p>
      <p>A sensação de queimação está ligada à acidez gerada.</p>
      <p>Depois do exercício, o lactato é reconvertido em glicose no fígado.</p></section>

      <section id="mito"><h2>O mito do ácido lático</h2>
      <p>O que se produz é lactato, não "ácido lático" acumulado por dias.</p>
      <p>A dor muscular tardia vem de microlesões e inflamação, não do lactato.</p>
      <p>O lactato é removido em horas, não em dias.</p>
      <p>É um bom exemplo de como o senso comum distorce a biologia.</p></section>

      <section id="bacterias"><h2>Outras fermentações</h2>
      <p>Bactérias acéticas transformam etanol em ácido acético: é o vinagre.</p>
      <p>Fungos podem produzir ácido cítrico e outros compostos industriais.</p>
      <p>Fermentação também ocorre no rúmen de ruminantes.</p>
      <p>Cada via depende do organismo e do substrato disponível.</p></section>

      <section id="comparação"><h2>Fermentação × respiração</h2>
      <p>Respiração: precisa de oxigênio, rende cerca de 30 ATP, produz CO2 e água.</p>
      <p>Fermentação: sem oxigênio, rende 2 ATP, produz etanol ou lactato.</p>
      <p>Ambas começam pela glicólise.</p>
      <p>Organismos anaeróbios obrigatórios não sobrevivem com oxigênio.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Identificar o tipo de fermentação pelo produto é a cobrança mais comum.</p>
      <p>Aparecem questões sobre panificação, iogurte e musculação.</p>
      <p>Comparação de rendimento com a respiração também é frequente.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Fermentação é respiração sem ar."</strong> São processos distintos.</p>
      <p><strong>"O músculo fermenta sempre."</strong> Só quando falta oxigênio suficiente.</p>
      <p><strong>"A dor tardia é lactato."</strong> É inflamação por microlesões.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Etanol:</strong> álcool produzido na fermentação alcoólica.</p>
      <p><strong>Lactato:</strong> produto da fermentação lática.</p>
      <p><strong>NAD+:</strong> coenzima regenerada na fermentação.</p>
      <p><strong>Anaeróbio:</strong> que vive sem oxigênio.</p>
      <p>Em uma frase: fermentar é sobreviver com pouco, mantendo a glicólise rodando.</p></section>`,
    review: `<h2>Revisão · Fermentação</h2><ul><li>Sem oxigênio, 2 ATP.</li><li>Alcoólica: etanol e CO2.</li><li>Lática: lactato.</li><li>Pão, cerveja, iogurte.</li><li>Mito do ácido lático.</li></ul><p><strong>Teste rápido:</strong> levedura → etanol + CO2.</p>`,
    questions: [
      {question:'A fermentação alcoólica produz:',options:['etanol e CO2','lactato','ácido acético','água e CO2','glicose'],answer:0,explanation:'Realizada por leveduras.'},
      {question:'O saldo energético da fermentação é de:',options:['2 ATP','30 ATP','38 ATP','6 ATP','0 ATP'],answer:0,explanation:'Apenas a glicólise.'},
      {question:'A fermentação lática humana ocorre:',options:['em músculo com falta de oxigênio','no fígado sempre','no pulmão','no intestino','no cérebro em repouso'],answer:0,explanation:'Produz lactato.'},
      {question:'O CO2 na fabricação de pão é produzido por:',options:['fermentação alcoólica','respiração aeróbia','fotossíntese','fermentação lática','quimiossíntese'],answer:0,explanation:'Faz a massa crescer.'},
      {question:'A dor muscular tardia é causada principalmente por:',options:['microlesões e inflamação','acúmulo de lactato','excesso de ATP','falta de glicose','desidratação apenas'],answer:0,explanation:'O lactato é removido em horas.'}
    ]
  },

  'biologia::Citologia, Metabolismo e Biologia Molecular::Fotossíntese': {
    intro: 'Como a luz do sol vira alimento — e por que isso sustenta quase toda a vida.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Fotossíntese é o processo que converte luz, água e gás carbônico em glicose e oxigênio.</p>
      <p>Equação geral: 6 CO2 + 6 H2O + luz → C6H12O6 + 6 O2.</p>
      <p>Ocorre em plantas, algas e algumas bactérias.</p>
      <p>É a base da cadeia alimentar e a origem do oxigênio da atmosfera.</p></section>

      <section id="cloroplasto"><h2>O cloroplasto</h2>
      <p>Tem membrana dupla, estroma e tilacoides empilhados em grana.</p>
      <p>Nos tilacoides fica a clorofila; no estroma, as enzimas do ciclo de Calvin.</p>
      <p>O DNA próprio indica origem endossimbiótica.</p>
      <p>Cada etapa ocorre em um compartimento diferente.</p></section>

      <section id="pigmentos"><h2>Pigmentos</h2>
      <p>Clorofila a é o pigmento principal; clorofila b e carotenoides auxiliam.</p>
      <p>Elas absorvem sobretudo luz vermelha e azul e refletem a verde.</p>
      <p>Por isso as folhas parecem verdes.</p>
      <p>No outono, a clorofila se degrada e os carotenoides ficam visíveis.</p></section>

      <section id="fase-clara"><h2>Fase clara (fotoquímica)</h2>
      <p>Ocorre nos tilacoides e depende diretamente de luz.</p>
      <p>A energia luminosa excita elétrons da clorofila.</p>
      <p>A água é quebrada (fotólise), liberando oxigênio e prótons.</p>
      <p>Produzem-se ATP e NADPH, que serão usados na fase seguinte.</p></section>

      <section id="fase-escura"><h2>Fase escura (ciclo de Calvin)</h2>
      <p>Ocorre no estroma e não depende diretamente de luz, mas de ATP e NADPH.</p>
      <p>A enzima Rubisco fixa o CO2 em uma molécula orgânica.</p>
      <p>O ciclo gera glicose e regenera o composto inicial.</p>
      <p>É por isso que "escura" não significa que aconteça à noite.</p></section>

      <section id="fatores"><h2>Fatores limitantes</h2>
      <p>Intensidade luminosa, concentração de CO2 e temperatura.</p>
      <p>O aumento de um fator só eleva a taxa até outro se tornar limitante.</p>
      <p>Por isso estufas controlam luz, CO2 e calor.</p>
      <p>Excesso de luz pode causar fotoinibição e danos.</p></section>

      <section id="c3-c4"><h2>Plantas C3, C4 e CAM</h2>
      <p>C3 fixam o CO2 diretamente pela Rubisco.</p>
      <p>C4 separam espacialmente a fixação, reduzindo a perda por fotorrespiração: cana e milho.</p>
      <p>CAM abrem os estômatos à noite: cactos e bromélias.</p>
      <p>Essas adaptações explicam a distribuição das plantas em ambientes secos.</p></section>

      <section id="estomatos"><h2>Estômatos e trocas</h2>
      <p>Estômatos são poros nas folhas que permitem entrada de CO2 e saída de vapor.</p>
      <p>Fecham em situação de seca para economizar água, mas reduzem a fotossíntese.</p>
      <p>A cutícula cerosa também limita a perda de água.</p>
      <p>É um compromisso permanente entre captar carbono e economizar água.</p></section>

      <section id="ponto"><h2>Ponto de compensação</h2>
      <p>A planta respira o tempo todo; a fotossíntese depende de luz.</p>
      <p>No ponto de compensação, a taxa de fotossíntese iguala a de respiração.</p>
      <p>Acima dele, há ganho líquido de matéria orgânica.</p>
      <p>À noite, a planta apenas consome: por isso não há "respiração só de dia".</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Equação geral e local das etapas são cobrança quase certa.</p>
      <p>Experimentos com planta no escuro e com luz colorida aparecem muito.</p>
      <p>A origem do oxigênio liberado — água, não CO2 — é pegadinha clássica.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"O oxigênio vem do CO2."</strong> Vem da fotólise da água.</p>
      <p><strong>"Fase escura é noturna."</strong> Depende de ATP e NADPH, não do horário.</p>
      <p><strong>"Planta só faz fotossíntese."</strong> Ela respira continuamente.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Fotólise:</strong> quebra da água pela luz.</p>
      <p><strong>Rubisco:</strong> enzima que fixa o CO2.</p>
      <p><strong>NADPH:</strong> carregador de elétrons da fotossíntese.</p>
      <p><strong>Estômato:</strong> poro de troca gasosa.</p>
      <p>Em uma frase: a luz quebra a água, e o carbono vira alimento.</p></section>`,
    review: `<h2>Revisão · Fotossíntese</h2><ul><li>Equação geral.</li><li>Fase clara nos tilacoides.</li><li>Calvin no estroma.</li><li>Fatores limitantes.</li><li>C3, C4 e CAM.</li></ul><p><strong>Teste rápido:</strong> oxigênio vem da água.</p>`,
    questions: [
      {question:'O oxigênio liberado na fotossíntese vem de:',options:['água','CO2','glicose','ATP','clorofila'],answer:0,explanation:'Fotólise da água.'},
      {question:'A fase clara ocorre:',options:['nos tilacoides','no estroma','na matriz','no núcleo','no citosol'],answer:0,explanation:'Depende diretamente de luz.'},
      {question:'A enzima que fixa o CO2 no ciclo de Calvin é:',options:['Rubisco','ATP sintase','catalase','pepsina','amilase'],answer:0,explanation:'No estroma do cloroplasto.'},
      {question:'Plantas CAM abrem os estômatos:',options:['à noite','ao meio-dia','só na primavera','nunca','apenas com chuva'],answer:0,explanation:'Reduzem perda de água.'},
      {question:'No ponto de compensação:',options:['fotossíntese iguala a respiração','a planta para de respirar','não há luz','não há CO2','a planta morre'],answer:0,explanation:'Saldo líquido zero.'}
    ]
  },

  'biologia::Citologia, Metabolismo e Biologia Molecular::Quimiossíntese': {
    intro: 'Produzir matéria orgânica sem luz, usando energia de reações químicas.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Quimiossíntese é a produção de matéria orgânica a partir de energia química.</p>
      <p>Ocorre em bactérias que oxidam compostos inorgânicos.</p>
      <p>Não usa luz nem clorofila.</p>
      <p>É a base de ecossistemas inteiros onde não chega sol, como fontes hidrotermais.</p></section>

      <section id="quem"><h2>Quem faz</h2>
      <p>Bactérias nitrificantes, sulfurosas, ferrobactérias e metanogênicas.</p>
      <p>Cada grupo oxida um composto diferente: amônia, enxofre, ferro ou metano.</p>
      <p>Arqueias quimiossintetizantes vivem em ambientes extremos.</p>
      <p>São organismos autótrofos, apesar de não usarem luz.</p></section>

      <section id="nitrificantes"><h2>As nitrificantes</h2>
      <p>Nitrosomonas oxidam amônia em nitrito.</p>
      <p>Nitrobacter oxidam nitrito em nitrato.</p>
      <p>Essa energia é usada para fixar CO2 em matéria orgânica.</p>
      <p>O processo é essencial ao ciclo do nitrogênio e à fertilidade do solo.</p></section>

      <section id="sulfurosas"><h2>Bactérias sulfurosas</h2>
      <p>Oxidam sulfeto de hidrogênio ou enxofre elementar.</p>
      <p>Vivem em fontes termais e regiões vulcânicas.</p>
      <p>Nas fontes hidrotermais abissais, sustentam cadeias alimentares sem luz solar.</p>
      <p>Ali vivem vermes tubulares e moluscos com bactérias simbiontes.</p></section>

      <section id="ferro"><h2>Ferrobactérias</h2>
      <p>Oxidam ferro ferroso em férrico, obtendo energia.</p>
      <p>Formam depósitos avermelhados em rios e minas.</p>
      <p>Participam da formação de minérios de ferro sedimentares.</p>
      <p>Também contribuem para a corrosão de estruturas metálicas.</p></section>

      <section id="diferença"><h2>Diferença da fotossíntese</h2>
      <p>Fotossíntese usa energia luminosa; quimiossíntese usa energia química.</p>
      <p>Ambas fixam CO2 em matéria orgânica.</p>
      <p>A quimiossíntese não libera oxigênio.</p>
      <p>Por isso não confunda com fotossíntese de bactérias, que existe e usa outros pigmentos.</p></section>

      <section id="ciclo"><h2>Papel no ciclo do nitrogênio</h2>
      <p>Fixadores transformam N2 em amônia.</p>
      <p>Nitrificantes transformam amônia em nitrito e depois em nitrato.</p>
      <p>Plantas absorvem nitrato, e animais obtêm nitrogênio pela dieta.</p>
      <p>Sem essas bactérias, o solo perderia fertilidade rapidamente.</p></section>

      <section id="ecossistema"><h2>Ecossistemas sem sol</h2>
      <p>Fontes hidrotermais profundas recebem energia química do interior da Terra.</p>
      <p>Bactérias quimiossintetizantes são os produtores primários.</p>
      <p>Isso mostra que a vida não depende exclusivamente da luz solar.</p>
      <p>Reforça a ideia de que a vida é química antes de ser paisagem.</p>
      <p>Nesses ambientes, a temperatura pode passar de 100 graus e a pressão é altíssima.</p>
      <p>As enzimas dessas bactérias são adaptadas a essas condições, o que interessa à biotecnologia.</p>
      <p>É comum encontrar comunidades em torno de chaminés que expelem sulfetos.</p>
      <p>A descoberta, nos anos 1970, ampliou o conceito de habitabilidade no planeta e fora dele.</p></section>

      <section id="aplicação"><h2>Aplicações</h2>
      <p>Bactérias nitrificantes são usadas em tratamento de esgoto e agricultura.</p>
      <p>Bactérias sulfurosas atuam na biorremediação de metais.</p>
      <p>A lixiviação bacteriana extrai metais de minérios pobres.</p>
      <p>É biotecnologia aplicada a processos industriais antigos.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>A cobrança típica é distinguir quimio de fotossíntese.</p>
      <p>Também aparece a participação no ciclo do nitrogênio.</p>
      <p>Questões sobre vida em ambientes extremos usam quimiossíntese.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Quimiossíntese é respiração."</strong> É síntese de matéria orgânica.</p>
      <p><strong>"Toda bactéria é heterótrofa."</strong> Muitas são autótrofas.</p>
      <p><strong>"Sem sol não há vida."</strong> Há ecossistemas baseados em energia química.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Autótrofo:</strong> produz seu próprio alimento.</p>
      <p><strong>Nitrificação:</strong> conversão de amônia em nitrato.</p>
      <p><strong>Fonte hidrotermal:</strong> fissura que libera água quente e minerais.</p>
      <p><strong>Biorremediação:</strong> uso de organismos para descontaminar.</p>
      <p>Em uma frase: onde falta luz, sobra química.</p></section>`,
    review: `<h2>Revisão · Quimiossíntese</h2><ul><li>Energia química, não luminosa.</li><li>Nitrosomonas e Nitrobacter.</li><li>Ciclo do nitrogênio.</li><li>Fontes hidrotermais.</li><li>Não libera O2.</li></ul><p><strong>Teste rápido:</strong> nitrificantes oxidam amônia e nitrito.</p>`,
    questions: [
      {question:'A quimiossíntese obtém energia de:',options:['oxidação de compostos inorgânicos','luz solar','glicose','ATP pronto','fermentação'],answer:0,explanation:'Sem clorofila e sem luz.'},
      {question:'Nitrosomonas oxida:',options:['amônia em nitrito','nitrito em nitrato','enxofre','ferro','metano'],answer:0,explanation:'Primeira etapa da nitrificação.'},
      {question:'Uma diferença em relação à fotossíntese é que a quimiossíntese:',options:['não libera oxigênio','não fixa CO2','ocorre só em plantas','depende de luz','produz glicose sem carbono'],answer:0,explanation:'Não há fotólise da água.'},
      {question:'Nas fontes hidrotermais, os produtores primários são:',options:['bactérias quimiossintetizantes','algas','plantas aquáticas','fungos','corais'],answer:0,explanation:'A energia vem dos minerais.'},
      {question:'No ciclo do nitrogênio, a nitrificação produz:',options:['nitrato assimilável pelas plantas','nitrogênio gasoso','amônia apenas','proteínas','oxigênio'],answer:0,explanation:'Etapa final da oxidação bacteriana.'}
    ]
  },

  'biologia::Citologia, Metabolismo e Biologia Molecular::Ácidos Nucleicos (DNA e RNA)': {
    intro: 'A molécula que guarda a receita da vida e a que a leva para a fábrica.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Ácidos nucleicos são polímeros que armazenam e transmitem informação genética.</p>
      <p>Há dois tipos: DNA (ácido desoxirribonucleico) e RNA (ácido ribonucleico).</p>
      <p>A unidade básica é o nucleotídeo.</p>
      <p>Toda a diversidade da vida está escrita nessa "alfabeto" de quatro letras.</p></section>

      <section id="nucleotideo"><h2>O nucleotídeo</h2>
      <p>É formado por fosfato, pentose e base nitrogenada.</p>
      <p>No DNA, a pentose é a desoxirribose; no RNA, é a ribose.</p>
      <p>As bases púricas são adenina e guanina.</p>
      <p>As pirimídicas são citosina, timina (DNA) e uracila (RNA).</p></section>

      <section id="dna"><h2>A dupla hélice</h2>
      <p>O modelo foi proposto por Watson e Crick, em 1953, com dados de Rosalind Franklin.</p>
      <p>Duas fitas antiparalelas se enrolam em hélice.</p>
      <p>As bases se emparelham: A com T e C com G.</p>
      <p>Ligações de hidrogênio mantêm os pares unidos.</p></section>

      <section id="pareamento"><h2>Por que o pareamento importa</h2>
      <p>A-T forma duas pontes de hidrogênio; C-G forma três.</p>
      <p>Isso torna o DNA mais estável onde há mais C-G.</p>
      <p>O pareamento permite copiar a informação com precisão.</p>
      <p>Se uma fita tem ATCG, a outra tem TAGC.</p></section>

      <section id="rna"><h2>O RNA</h2>
      <p>Geralmente é uma fita simples.</p>
      <p>Tem ribose e uracila no lugar da timina.</p>
      <p>É mais instável que o DNA, o que é útil para funções temporárias.</p>
      <p>Existem três tipos principais na síntese de proteínas.</p></section>

      <section id="tipos"><h2>Tipos de RNA</h2>
      <p>RNA mensageiro (mRNA) leva a mensagem do núcleo ao ribossomo.</p>
      <p>RNA transportador (tRNA) carrega aminoácidos.</p>
      <p>RNA ribossômico (rRNA) forma parte da estrutura do ribossomo.</p>
      <p>Há também RNAs reguladores, que controlam a expressão gênica.</p></section>

      <section id="comparação"><h2>DNA × RNA</h2>
      <p>DNA: dupla fita, desoxirribose, timina, estável, fica no núcleo.</p>
      <p>RNA: fita simples, ribose, uracila, menos estável, atua no citoplasma.</p>
      <p>DNA guarda; RNA executa.</p>
      <p>Vírus podem ter genoma de DNA ou de RNA.</p></section>

      <section id="experimentos"><h2>Como se descobriu o papel do DNA</h2>
      <p>Griffith, em 1928, mostrou a transformação bacteriana.</p>
      <p>Avery, em 1944, identificou o DNA como princípio transformante.</p>
      <p>Hershey e Chase, em 1952, confirmaram com bacteriófagos marcados.</p>
      <p>Watson e Crick fecharam a estrutura em 1953.</p></section>

      <section id="genoma"><h2>Genoma e genes</h2>
      <p>Genoma é todo o conjunto de material genético de um organismo.</p>
      <p>Gene é um trecho que codifica um produto funcional.</p>
      <p>Boa parte do genoma humano é regulatória, não codificante.</p>
      <p>O Projeto Genoma Humano foi concluído em 2003.</p></section>

      <section id="replicacao-visao"><h2>Uma primeira ideia de replicação</h2>
      <p>Antes de dividir, a célula precisa copiar o DNA inteiro.</p>
      <p>A replicação é semiconservativa: cada fita antiga serve de molde para uma nova.</p>
      <p>A enzima DNA polimerase adiciona nucleotídeos seguindo o pareamento das bases.</p>
      <p>O resultado são duas moléculas idênticas, cada uma com uma fita original e uma nova.</p>
      <p>Esse mecanismo foi demonstrado por Meselson e Stahl, em 1958.</p>
      <p>Erros nessa cópia geram mutações, tema das próximas aulas.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Diferenciar DNA e RNA é cobrança constante.</p>
      <p>Calcular a fita complementar a partir do pareamento aparece muito.</p>
      <p>Reconhecer os experimentos históricos também é frequente.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"RNA só existe no citoplasma."</strong> Ele é produzido no núcleo.</p>
      <p><strong>"DNA tem uracila."</strong> Uracila é do RNA; DNA tem timina.</p>
      <p><strong>"Gene é o mesmo que cromossomo."</strong> Cromossomo é o conjunto de DNA e proteínas.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Nucleotídeo:</strong> unidade dos ácidos nucleicos.</p>
      <p><strong>Purina:</strong> adenina e guanina.</p>
      <p><strong>Pirimídica:</strong> citosina, timina e uracila.</p>
      <p><strong>Genoma:</strong> todo o material genético.</p>
      <p>Em uma frase: DNA é o arquivo; RNA é a mensagem em trânsito.</p></section>`,
    review: `<h2>Revisão · Ácidos nucleicos</h2><ul><li>Nucleotídeo: fosfato, pentose, base.</li><li>Dupla hélice, 1953.</li><li>A-T, C-G.</li><li>mRNA, tRNA, rRNA.</li><li>DNA × RNA.</li></ul><p><strong>Teste rápido:</strong> ATCG → TAGC.</p>`,
    questions: [
      {question:'A pentose do DNA é:',options:['desoxirribose','ribose','glicose','frutose','maltose'],answer:0,explanation:'Daí o nome desoxirribonucleico.'},
      {question:'No DNA, a adenina pareia com:',options:['timina','uracila','guanina','citosina','adenina'],answer:0,explanation:'Duas pontes de hidrogênio.'},
      {question:'A base nitrogenada exclusiva do RNA é:',options:['uracila','timina','adenina','guanina','citosina'],answer:0,explanation:'Substitui a timina.'},
      {question:'O RNA que transporta aminoácidos é o:',options:['tRNA','mRNA','rRNA','siRNA','DNA polimerase'],answer:0,explanation:'RNA transportador.'},
      {question:'A confirmação de que o DNA é o material genético em bacteriófagos foi feita por:',options:['Hershey e Chase','Mendel','Pasteur','Darwin','Hooke'],answer:0,explanation:'Com marcação radioativa, em 1952.'}
    ]
  }
};
