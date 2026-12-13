// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaMetabolismo = {
  'biologia::Citologia, Metabolismo e Biologia Molecular::Metabolismo e ATP': {
    intro: 'A célula não usa energia de uma vez: ela a converte em ATP, moeda pequena e recarregável. Entender esse ciclo é entender o metabolismo.',
    article: `
      <section id="atp"><h2>A estrutura do ATP</h2>
      <p>O ATP é formado por adenina, ribose e três grupos fosfato. As ligações entre os fosfatos guardam energia química utilizável.</p>
      <p>Quando o último fosfato é hidrolisado, forma-se ADP e fosfato inorgânico, com liberação de energia. A reação é reversível quando há energia disponível.</p>
      <p>A célula mantém a concentração de ATP e ADP em equilíbrio dinâmico, reciclando a mesma molécula milhares de vezes.</p>
      <figure class="visual-block"><figcaption>Ciclo do ATP</figcaption><p>Catabolismo gera ATP</p><p>ATP cede energia ao trabalho</p><p>ADP + Pi retornam à síntese</p><p>ATP não é armazenado em grande quantidade</p></figure></section>
      <section id="transportadores"><h2>NAD e FAD</h2>
      <p>Além do ATP, a célula usa transportadores de elétrons. O NAD⁺ recebe elétrons e hidrogênio e se converte em NADH; o FAD se converte em FADH₂.</p>
      <p>Esses transportadores levam elétrons até a cadeia respiratória, onde a energia é convertida em ATP.</p>
      <p>Sem NAD⁺ disponível, a glicólise para. É por isso que a fermentação existe: ela regenera o NAD⁺ para manter a via funcionando.</p>
      <div class="lesson-note"><strong>Energia e ordem</strong><p>O anabolismo consome ATP e constrói moléculas complexas. O catabolismo produz ATP ao simplificar moléculas. O saldo geral depende do estado fisiológico: crescimento, manutenção ou jejum.</p></div></section>
      <section id="glicolise"><h2>A porta de entrada</h2>
      <p>A glicólise ocorre no citosol e não precisa de oxigênio. Uma glicose é quebrada em duas moléculas de piruvato.</p>
      <p>Há gasto inicial de dois ATP e produção de quatro: o saldo líquido é dois ATP, com dois NADH formados.</p>
      <p>É a via mais antiga e universal do metabolismo, presente de bactérias a células humanas.</p></section>
      <section id="resolucao"><h2>Contabilizando o saldo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual o saldo de ATP da glicólise e por que a via é considerada pouco eficiente?</h3><ol><li>Etapa de investimento: 2 ATP consumidos.</li><li>Etapa de rendimento: 4 ATP produzidos.</li><li>Saldo: 2 ATP por glicose.</li><li>Dois NADH também são formados e valem ATP na cadeia respiratória.</li></ol><p>A eficiência baixa da via isolada é compensada pela rapidez e pela independência de oxigênio.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>ATP é reciclado continuamente. NADH e FADH₂ levam elétrons. Glicólise: citosol, saldo 2 ATP e 2 NADH.</p></section>`,
    review: `<h2>Revisão · metabolismo e ATP</h2><ul><li>ATP: adenina, ribose e três fosfatos.</li><li>Hidrólise do ATP libera energia.</li><li>NAD⁺ e FAD transportam elétrons.</li><li>Glicólise ocorre no citosol e não usa O₂.</li><li>Saldo da glicólise: 2 ATP e 2 NADH.</li></ul><p><strong>Teste rápido:</strong> 4 ATP produzidos menos 2 consumidos deixam saldo de 2 ATP.</p>`,
    questions: [
      {question:'O ATP é formado por adenina, ribose e:',options:['uma base nitrogenada','três grupos fosfato','dois aminoácidos','um ácido graxo','um nucleotídeo de timina'],answer:1,explanation:'Os três fosfatos guardam a energia utilizável.'},
      {question:'A glicólise ocorre em qual região da célula?',options:['matriz mitocondrial','citosol','membrana interna da mitocôndria','núcleo','complexo golgiense'],answer:1,explanation:'Todas as enzimas da glicólise estão no citosol.'},
      {question:'O saldo líquido de ATP na glicólise é:',options:['0','2','4','6','32'],answer:1,explanation:'São produzidos 4 e consumidos 2.'},
      {question:'O NADH funciona como:',options:['fonte de aminoácidos','transportador de elétrons','enzima da glicólise','ácido nucleico','hormônio'],answer:1,explanation:'Ele leva elétrons à cadeia respiratória.'},
      {question:'A fermentação é necessária porque:',options:['produz muito ATP','regenera NAD⁺ e mantém a glicólise','consome oxigênio','forma glicose','elimina o piruvato'],answer:1,explanation:'Sem NAD⁺, a glicólise pararia.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Respiração Celular': {
    intro: 'A respiração celular extrai energia da glicose em etapas. É o processo que sustenta a vida de quase todos os organismos complexos.',
    article: `
      <section id="etapas"><h2>Três etapas e seus lugares</h2>
      <p>Glicólise no citosol, ciclo de Krebs na matriz mitocondrial e cadeia respiratória na membrana interna da mitocôndria.</p>
      <p>O piruvato entra na mitocôndria e perde CO₂, formando acetil-CoA, que inicia o ciclo de Krebs.</p>
      <p>A equação geral resume o processo: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + energia. O oxigênio é o aceptor final de elétrons.</p>
      <figure class="visual-block"><figcaption>Rendimento aproximado</figcaption><p>Glicólise: 2 ATP</p><p>Ciclo de Krebs: 2 ATP</p><p>Cadeia respiratória: cerca de 26 a 28 ATP</p><p>Total: cerca de 30 a 32 ATP</p></figure></section>
      <section id="krebs"><h2>O ciclo de Krebs</h2>
      <p>O acetil-CoA se junta ao oxalacetato e forma citrato. O ciclo devolve oxalacetato ao final, por isso é cíclico.</p>
      <p>A cada volta saem dois CO₂, um ATP, três NADH e um FADH₂. Como cada glicose gera dois acetil-CoA, o ciclo roda duas vezes.</p>
      <p>O ciclo também fornece precursores para a síntese de aminoácidos e outras moléculas, o que o torna um ponto central do metabolismo.</p>
      <div class="lesson-note"><strong>Por que não é só energia</strong><p>Intermediários do ciclo servem de matéria-prima para o anabolismo. Por isso a respiração se conecta à síntese de proteínas e lipídios, não apenas à produção de ATP.</p></div></section>
      <section id="cadeia"><h2>Cadeia respiratória e quimiosmose</h2>
      <p>Os elétrons do NADH e do FADH₂ passam por proteínas da membrana interna, liberando energia a cada transferência.</p>
      <p>Essa energia bombeia prótons para o espaço entre as membranas, criando um gradiente. Os prótons retornam pela ATP sintase, que produz ATP.</p>
      <p>Esse mecanismo é a quimiosmose. No fim da cadeia, os elétrons são recebidos pelo oxigênio, que se combina com prótons e forma água.</p></section>
      <section id="resolucao"><h2>Prevendo o efeito do cianeto</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>O cianeto bloqueia o último complexo da cadeia respiratória. Quais as consequências?</h3><ol><li>Os elétrons não chegam ao oxigênio.</li><li>A cadeia para e o bombeamento de prótons cessa.</li><li>A ATP sintase deixa de produzir ATP.</li><li>A célula passa a depender da glicólise e da fermentação.</li></ol><p>Como esses processos rendem pouco ATP, tecidos muito consumidores, como o nervoso e o cardíaco, falham rapidamente.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Glicólise no citosol, Krebs na matriz, cadeia na membrana interna. O₂ é aceptor final. Saldo próximo de 30 a 32 ATP.</p></section>`,
    review: `<h2>Revisão · respiração celular</h2><ul><li>Glicólise no citosol.</li><li>Krebs na matriz mitocondrial.</li><li>Cadeia respiratória na membrana interna.</li><li>Oxigênio é aceptor final de elétrons.</li><li>Saldo de cerca de 30 a 32 ATP.</li></ul><p><strong>Teste rápido:</strong> sem oxigênio, a cadeia para e a célula depende da fermentação.</p>`,
    questions: [
      {question:'O ciclo de Krebs ocorre na:',options:['citosol','matriz mitocondrial','membrana interna','núcleo','membrana externa'],answer:1,explanation:'As enzimas do ciclo estão na matriz.'},
      {question:'O aceptor final de elétrons na respiração é o:',options:['CO₂','oxigênio','NAD⁺','ATP','piruvato'],answer:1,explanation:'Ao receber elétrons e prótons, o oxigênio forma água.'},
      {question:'A quimiosmose se refere ao:',options:['bombeamento de prótons e retorno pela ATP sintase','transporte de glicose','ciclo do carbono','transporte de elétrons por NAD','consumo de ATP na glicólise'],answer:0,explanation:'O gradiente de prótons move a ATP sintase.'},
      {question:'Cada volta do ciclo de Krebs produz:',options:['2 ATP, 6 NADH e 2 FADH₂','1 ATP, 3 NADH e 1 FADH₂','2 CO₂ e nada mais','4 ATP e 2 NADH','1 glicose'],answer:1,explanation:'Além disso, dois CO₂ são liberados por volta.'},
      {question:'O cianeto é letal porque:',options:['inibe a glicólise','bloqueia a cadeia respiratória e a produção de ATP','destrói o DNA','impede a fotossíntese','aumenta o ATP'],answer:1,explanation:'Sem cadeia respiratória, a produção de ATP despenca.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Fermentação': {
    intro: 'Sem oxigênio, a célula não desiste: muda de rota. A fermentação garante energia rápida, ao custo de baixo rendimento.',
    article: `
      <section id="alcolica"><h2>Fermentação alcoólica</h2>
      <p>O piruvato perde CO₂ e forma acetaldeído, que recebe hidrogênio do NADH e se transforma em etanol.</p>
      <p>O saldo é de dois ATP por glicose, todos vindos da glicólise. O ganho é pequeno, mas suficiente para leveduras em ambiente sem oxigênio.</p>
      <p>É a base da produção de pão, cerveja e vinho. No pão, o CO₂ liberado faz a massa crescer; no vinho, o etanol permanece.</p>
      <figure class="visual-block"><figcaption>Tipos de fermentação</figcaption><p>Alcoólica: etanol e CO₂</p><p>Lática: ácido lático</p><p>Saldo: 2 ATP por glicose</p><p>Função: regenerar NAD⁺</p></figure></section>
      <section id="latica"><h2>Fermentação lática</h2>
      <p>O piruvato recebe diretamente os hidrogênios do NADH e se converte em ácido lático, sem liberar CO₂.</p>
      <p>Ocorre em bactérias usadas em iogurte e queijos e também em células musculares humanas durante esforço intenso.</p>
      <p>A produção de lactato está ligada à fadiga, mas não é a única causa: a queda de pH e o esgotamento de fosfocreatina também contribuem.</p>
      <div class="lesson-note"><strong>Fermentação e exercício</strong><p>Em exercício intenso, o oxigênio não chega rápido o bastante. A glicólise anaeróbia sustenta o músculo por pouco tempo, e o lactato é depois convertido no fígado.</p></div></section>
      <section id="comparacao"><h2>Fermentação e respiração</h2>
      <p>A respiração rende cerca de trinta ATP por glicose; a fermentação, dois. A diferença vem do aproveitamento completo do piruvato.</p>
      <p>Em troca, a fermentação é rápida e não depende de oxigênio, o que explica sua presença em tecidos com alta demanda e em micro-organismos.</p>
      <p>Industrialmente, a fermentação é usada em escala enorme: biocombustíveis, laticínios, panificação e fármacos.</p></section>
      <section id="resolucao"><h2>Comparando rendimentos</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma levedura consome 10 glicoses anaerobicamente. Quantos ATP obtém?</h3><ol><li>Cada glicose gera 2 ATP na glicólise.</li><li>A fermentação não adiciona ATP.</li><li>10 × 2 = 20 ATP.</li><li>A mesma quantidade, na respiração, renderia cerca de 300 ATP.</li></ol><p>O rendimento menor explica por que a levedura cresce mais devagar sem oxigênio, apesar de produzir etanol rapidamente.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Alcoólica: etanol e CO₂. Lática: lactato. Ambas regeneram NAD⁺ e rendem 2 ATP por glicose.</p></section>`,
    review: `<h2>Revisão · fermentação</h2><ul><li>Alcoólica produz etanol e CO₂.</li><li>Lática produz ácido lático.</li><li>Saldo de 2 ATP por glicose.</li><li>Função principal: regenerar NAD⁺.</li><li>Rende muito menos que a respiração.</li></ul><p><strong>Teste rápido:</strong> 10 glicoses fermentadas rendem 20 ATP.</p>`,
    questions: [
      {question:'Os produtos da fermentação alcoólica são:',options:['ácido lático e ATP','etanol e CO₂','CO₂ e água','piruvato e NAD','glicose e O₂'],answer:1,explanation:'O piruvato se converte em etanol com liberação de CO₂.'},
      {question:'A fermentação lática ocorre em células musculares porque:',options:['há excesso de oxigênio','o oxigênio é insuficiente para a respiração','a mitocôndria não existe','há falta de glicose','o piruvato é tóxico'],answer:1,explanation:'A via anaeróbia sustenta o esforço intenso por curto tempo.'},
      {question:'O saldo de ATP da fermentação por glicose é:',options:['0','2','4','30','38'],answer:1,explanation:'Todo o ATP vem da glicólise.'},
      {question:'A função essencial da fermentação é:',options:['produzir muito ATP','regenerar NAD⁺ para a glicólise continuar','consumir oxigênio','sintetizar glicose','produzir proteínas'],answer:1,explanation:'Sem NAD⁺, a glicólise não prossegue.'},
      {question:'A fermentação usada na panificação é importante porque o CO₂:',options:['mata a levedura','faz a massa crescer','produz álcool','gera ATP','consome oxigênio'],answer:1,explanation:'As bolhas de gás expandem a massa.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Fotossíntese': {
    intro: 'A fotossíntese converte luz em energia química e sustenta quase toda a vida na Terra. Toda cadeia alimentar começa nela.',
    article: `
      <section id="equacao"><h2>A equação e o balanço</h2>
      <p>Seis moléculas de CO₂ e seis de água, com luz, produzem uma glicose e seis de oxigênio: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.</p>
      <p>O oxigênio liberado vem da água, não do CO₂. Isso foi demonstrado com isótopos marcados, na década de 1930.</p>
      <p>A reação é endotérmica: armazena energia da luz nas ligações da glicose. É o inverso da respiração, que libera essa energia.</p>
      <figure class="visual-block"><figcaption>Duas fases</figcaption><p>Claras: nos tilacoides, produzem ATP e NADPH</p><p>Escuras: no estroma, fixam CO₂</p><p>Fotólise da água libera O₂</p><p>Calvin usa ATP e NADPH</p></figure></section>
      <section id="claras"><h2>Fase clara</h2>
      <p>Nos tilacoides, a clorofila absorve luz e excita elétrons, que passam por uma cadeia de transporte.</p>
      <p>A energia dos elétrons bombeia prótons e produz ATP por quimiosmose, como na mitocôndria. O NADP⁺ recebe elétrons e hidrogênio e vira NADPH.</p>
      <p>A água é quebrada para repor os elétrons perdidos pela clorofila. Dessa fotólise sai o oxigênio que respiramos.</p>
      <div class="lesson-note"><strong>Clorofila e cores</strong><p>A clorofila absorve sobretudo azul e vermelho e reflete o verde. No outono, a clorofila se degrada e outros pigmentos, como carotenoides, tornam-se visíveis.</p></div></section>
      <section id="escura"><h2>Fase escura e fixação do carbono</h2>
      <p>No estroma, o ciclo de Calvin usa ATP e NADPH para incorporar CO₂ a uma molécula de cinco carbonos.</p>
      <p>A enzima RuBisCO catalisa essa etapa. É a proteína mais abundante do planeta e tem baixa eficiência, o que exige grande quantidade.</p>
      <p>O carbono fixado forma açúcares e depois amido, celulose e outros compostos. A fase não depende de luz direta, mas depende dos produtos da fase clara.</p></section>
      <section id="resolucao"><h2>Testando a origem do oxigênio</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Usando água com oxigênio marcado, onde aparece o isótopo no final?</h3><ol><li>A água participa da fotólise na fase clara.</li><li>Seus elétrons repõem os da clorofila.</li><li>O oxigênio da água se combina formando O₂.</li><li>O gás liberado sai marcado.</li></ol><p>O experimento mostra que o O₂ vem da água. O oxigênio do CO₂ é incorporado aos açúcares.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Fase clara: tilacoides, ATP e NADPH, fotólise da água. Fase escura: estroma, ciclo de Calvin, RuBisCO. O₂ vem da água.</p></section>`,
    review: `<h2>Revisão · fotossíntese</h2><ul><li>6 CO₂ + 6 H₂O → glicose + 6 O₂.</li><li>Fase clara nos tilacoides.</li><li>Fase escura no estroma, ciclo de Calvin.</li><li>RuBisCO fixa o CO₂.</li><li>O oxigênio liberado vem da água.</li></ul><p><strong>Teste rápido:</strong> a fotólise da água na fase clara é a origem do O₂.</p>`,
    questions: [
      {question:'O oxigênio liberado na fotossíntese origina-se de:',options:['CO₂','água','glicose','ATP','NADPH'],answer:1,explanation:'A fotólise da água libera elétrons, prótons e O₂.'},
      {question:'A fase clara ocorre nos:',options:['estroma','tilacoides','citosol','mitocôndrias','núcleo'],answer:1,explanation:'Os complexos fotossintéticos estão nas membranas dos tilacoides.'},
      {question:'A fase escura também é chamada de:',options:['ciclo de Calvin','ciclo de Krebs','glicólise','fotólise','quimiosmose'],answer:0,explanation:'É o ciclo que fixa o carbono usando ATP e NADPH.'},
      {question:'A enzima que fixa o CO₂ na fotossíntese é a:',options:['ATP sintase','RuBisCO','catalase','amilase','helicase'],answer:1,explanation:'A RuBisCO incorpora o CO₂ a uma molécula de cinco carbonos.'},
      {question:'A fotossíntese é uma reação:',options:['exotérmica','endotérmica','de neutralização','anaeróbia obrigatória','apenas química'],answer:1,explanation:'Ela armazena energia da luz nas ligações orgânicas.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Quimiossíntese': {
    intro: 'Existem organismos que produzem matéria orgânica sem luz solar. Eles usam a energia de reações químicas inorgânicas.',
    article: `
      <section id="conceito"><h2>Energia sem sol</h2>
      <p>Na quimiossíntese, a energia vem da oxidação de substâncias inorgânicas, como amônia, sulfeto de hidrogênio, ferro ferroso ou hidrogênio.</p>
      <p>Como na fotossíntese, o CO₂ é fixado e convertido em matéria orgânica. A diferença está na fonte de energia, não no destino do carbono.</p>
      <p>O termo costuma aparecer como quimiossíntese ou quimiolitotrofia, dependendo da fonte de energia e do composto utilizado.</p>
      <figure class="visual-block"><figcaption>Fontes de energia</figcaption><p>Amônia oxidada a nitrito</p><p>Nitrito oxidado a nitrato</p><p>Sulfeto a enxofre</p><p>Ferro ferroso a férrico</p></figure></section>
      <section id="bacterias"><h2>As bactérias nitrificantes</h2>
      <p>Nitrossomonas oxidam amônia a nitrito; Nitrobacter oxidam nitrito a nitrato. A energia liberada sustenta a síntese de matéria orgânica.</p>
      <p>Nitrato é aproveitado por plantas, que o usam para produzir aminoácidos. Por isso essas bactérias são essenciais ao ciclo do nitrogênio.</p>
      <p>Outras bactérias oxidam sulfeto em fontes hidrotermais profundas, onde não há luz. Ali a quimiossíntese sustenta ecossistemas inteiros.</p>
      <div class="lesson-note"><strong>Fotossíntese versus quimiossíntese</strong><p>Ambas fixam CO₂ e produzem matéria orgânica. A fotossíntese usa luz; a quimiossíntese usa energia de reações químicas inorgânicas.</p></div></section>
      <section id="ecologia"><h2>Papel ecológico</h2>
      <p>Em ambientes sem luz, como cavernas e o fundo do mar, os quimiossintetizantes são os produtores da cadeia alimentar.</p>
      <p>Certos bivalves abrigam bactérias quimiossintetizantes em seus tecidos e dependem delas como fonte de alimento.</p>
      <p>Na agricultura, a nitrificação aumenta a disponibilidade de nitrogênio, mas também pode levar à acidificação e à perda de nitrato para a água.</p></section>
      <section id="resolucao"><h2>Comparando as vias</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma bactéria vive no escuro e produz matéria orgânica a partir de CO₂. Como isso é possível?</h3><ol><li>Ela não usa luz, então não é fotossintetizante.</li><li>Ela obtém energia oxidando compostos inorgânicos do ambiente.</li><li>Essa energia permite fixar CO₂ em compostos orgânicos.</li><li>Trata-se de quimiossíntese.</li></ol><p>O critério de separação é a fonte de energia. O uso de CO₂ como fonte de carbono é comum às duas vias.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Quimiossíntese usa energia de reações inorgânicas e fixa CO₂. Bactérias nitrificantes e de fontes hidrotermais são exemplos centrais.</p></section>`,
    review: `<h2>Revisão · quimiossíntese</h2><ul><li>Energia vem de oxidação de compostos inorgânicos.</li><li>CO₂ é fixado em matéria orgânica.</li><li>Nitrossomonas oxidam amônia.</li><li>Nitrobacter oxidam nitrito a nitrato.</li><li>Sustenta cadeias alimentares sem luz.</li></ul><p><strong>Teste rápido:</strong> no escuro, uma bactéria que fixa CO₂ usa quimiossíntese.</p>`,
    questions: [
      {question:'A fonte de energia na quimiossíntese é:',options:['luz solar','oxidação de substâncias inorgânicas','fermentação','respiração','fotólise da água'],answer:1,explanation:'A energia vem de reações químicas com compostos inorgânicos.'},
      {question:'A principal semelhança entre fotossíntese e quimiossíntese é:',options:['o uso de luz','a fixação de CO₂ em matéria orgânica','a produção de O₂','a dependência de clorofila','a ocorrência em animais'],answer:1,explanation:'As duas convertem carbono inorgânico em orgânico.'},
      {question:'Bactérias que oxidam amônia a nitrito são importantes porque:',options:['produzem oxigênio','participam do ciclo do nitrogênio','causam fotossíntese','produzem metano','fixam N₂ diretamente'],answer:1,explanation:'A nitrificação disponibiliza nitrato para as plantas.'},
      {question:'Em fontes hidrotermais profundas, os produtores são:',options:['plantas aquáticas','bactérias quimiossintetizantes','algas','fungos','animais filtradores'],answer:1,explanation:'Sem luz, a energia vem de compostos inorgânicos.'},
      {question:'A quimiossíntese não libera oxigênio porque:',options:['não usa água como doadora de elétrons','não fixa carbono','ocorre no escuro','usa apenas CO₂','não produz ATP'],answer:0,explanation:'Sem fotólise da água, não há liberação de O₂.'}
    ]
  }
};
