// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaFisiologia = {
  'biologia::Fisiologia Humana::Histologia': {
    intro: 'Tecidos são grupos de células com a mesma função. Quatro tipos básicos constroem todos os órgãos do corpo.',
    article: `
      <section id="epitelial"><h2>Tecido epitelial</h2>
      <p>Reveste superfícies e forma glândulas. As células são justapostas, com pouca matriz entre elas.</p>
      <p>Pode ser simples, com uma camada, ou estratificado, com várias. O epitélio simples facilita trocas; o estratificado protege contra atrito.</p>
      <p>Na pele, o epitélio é estratificado e queratinizado; no intestino, simples com microvilosidades para absorção.</p>
      <figure class="visual-block"><figcaption>Quatro tecidos básicos</figcaption><p>Epitelial: revestimento</p><p>Conjuntivo: sustentação</p><p>Muscular: movimento</p><p>Nervoso: condução</p></figure></section>
      <section id="conjuntivo"><h2>Tecido conjuntivo</h2>
      <p>Tem muita matriz extracelular e funções de sustentação, preenchimento e transporte.</p>
      <p>Variedades incluem o conjuntivo frouxo, o denso dos tendões, o adiposo, o ósseo e o cartilaginoso.</p>
      <p>O sangue é considerado um tecido conjuntivo especializado, com matriz líquida, o plasma.</p>
      <div class="lesson-note"><strong>Matriz importa</strong><p>No osso, a matriz mineralizada com cálcio e fosfato dá rigidez. Na cartilagem, a matriz flexível permite amortecer impacto. A mesma célula, em matrizes diferentes, gera tecidos com propriedades opostas.</p></div></section>
      <section id="muscular"><h2>Muscular e nervoso</h2>
      <p>O tecido muscular tem células com proteínas contráteis, actina e miosina. Pode ser estriado esquelético, estriado cardíaco ou liso.</p>
      <p>O esquelético é voluntário e multinucleado; o cardíaco é involuntário e tem discos intercalares; o liso é involuntário e reveste órgãos.</p>
      <p>O tecido nervoso tem neurônios, que conduzem impulso, e glia, que sustenta, nutre e isola.</p></section>
      <section id="resolucao"><h2>Identificando pelo formato</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um tecido tem células achatadas em várias camadas, sem vasos, na superfície da pele. Que tecido é?</h3><ol><li>Várias camadas indicam epitélio estratificado.</li><li>Células achatadas indicam pavimentoso.</li><li>A ausência de vasos confirma epitélio.</li><li>É epitélio estratificado pavimentoso, queratinizado na pele.</li></ol><p>Epitélios são avasculares e se nutrem por difusão a partir do conjuntivo subjacente.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Epitelial reveste; conjuntivo sustenta; muscular contrai; nervoso conduz. Sangue é conjuntivo com matriz líquida.</p></section>`,
    review: `<h2>Revisão · histologia</h2><ul><li>Epitélio é avascular e justaposto.</li><li>Estratificado protege; simples troca.</li><li>Conjuntivo tem muita matriz.</li><li>Muscular: esquelético, cardíaco e liso.</li><li>Nervoso: neurônios e glia.</li></ul><p><strong>Teste rápido:</strong> pele tem epitélio estratificado pavimentoso queratinizado.</p>`,
    questions: [
      {question:'O tecido que reveste superfícies e forma glândulas é o:',options:['conjuntivo','epitelial','muscular','nervoso','adiposo'],answer:1,explanation:'Suas células são justapostas, com pouca matriz.'},
      {question:'Uma característica do tecido epitelial é:',options:['muita matriz','ausência de vasos sanguíneos','células contráteis','condução de impulso','matriz mineralizada'],answer:1,explanation:'A nutrição ocorre por difusão do conjuntivo.'},
      {question:'O tecido muscular estriado cardíaco tem como marca:',options:['ser voluntário','discos intercalares','células fusiformes apenas','ausência de núcleo','matriz óssea'],answer:1,explanation:'Os discos intercalares ligam as células e sincronizam a contração.'},
      {question:'O sangue é classificado como tecido:',options:['epitelial','conjuntivo','muscular','nervoso','ósseo'],answer:1,explanation:'É um conjuntivo especializado com matriz líquida.'},
      {question:'No osso, a rigidez vem de:',options:['células musculares','matriz mineralizada com cálcio e fosfato','colágeno apenas','água','gordura'],answer:1,explanation:'Os minerais conferem resistência à compressão.'}
    ]
  },
  'biologia::Fisiologia Humana::Sistema Digestório': {
    intro: 'Digerir é quebrar macromoléculas em unidades absorvíveis. O tubo digestório é uma linha de montagem com etapas e enzimas específicas.',
    article: `
      <section id="tubo"><h2>O trajeto</h2>
      <p>Boca, faringe, esôfago, estômago, intestino delgado, intestino grosso e ânus, com fígado e pâncreas como glândulas anexas.</p>
      <p>Na boca, a mastigação aumenta a superfície e a amilase salivar inicia a digestão do amido.</p>
      <p>O esôfago conduz por peristalse, movimento coordenado que empurra o bolo alimentar.</p>
      <figure class="visual-block"><figcaption>Onde cada nutriente é digerido</figcaption><p>Amido: boca e intestino</p><p>Proteína: estômago e intestino</p><p>Lipídio: intestino, com bile</p><p>Absorção: intestino delgado</p></figure></section>
      <section id="estomago"><h2>Estômago</h2>
      <p>O suco gástrico tem ácido clorídrico e pepsina, enzima que atua em pH ácido sobre proteínas.</p>
      <p>O muco protege o revestimento do ácido. Quando essa proteção falha, surgem gastrites e úlceras.</p>
      <p>A pepsina é liberada como pepsinogênio inativo e só se ativa no ambiente ácido, o que protege a própria célula produtora.</p>
      <div class="lesson-note"><strong>Bile não é enzima</strong><p>A bile emulsiona gorduras, aumentando a superfície de contato, mas não digere. A digestão dos lipídios é feita pela lipase pancreática no intestino.</p></div></section>
      <section id="intestino"><h2>Intestino delgado e grosso</h2>
      <p>No duodeno, enzimas pancreáticas e intestinais completam a digestão de proteínas, lipídios e carboidratos.</p>
      <p>As vilosidades e microvilosidades multiplicam a área de absorção. Nutrientes passam ao sangue ou à linfa.</p>
      <p>No intestino grosso, ocorre reabsorção de água e sais, e a flora fermenta fibras, produzindo vitaminas do complexo B e K.</p></section>
      <section id="resolucao"><h2>Acompanhando um nutriente</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por onde passa e onde é absorvida a proteína de um ovo?</h3><ol><li>Na boca, não há enzima proteolítica relevante.</li><li>No estômago, a pepsina inicia a quebra.</li><li>No duodeno, tripsina e peptidases completam.</li><li>Aminoácidos são absorvidos no intestino delgado.</li></ol><p>Pacientes com boa parte do intestino delgado removida têm dificuldade de absorver nutrientes, mesmo digerindo bem.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Amilase na boca; pepsina no estômago; bile emulsiona; absorção no intestino delgado; água no grosso.</p></section>`,
    review: `<h2>Revisão · digestório</h2><ul><li>Amilase salivar inicia o amido.</li><li>Pepsina age em pH ácido.</li><li>Bile emulsiona, não digere.</li><li>Absorção ocorre no intestino delgado.</li><li>Intestino grosso reabsorve água.</li></ul><p><strong>Teste rápido:</strong> bile facilita a ação da lipase, mas não é enzima.</p>`,
    questions: [
      {question:'A enzima que inicia a digestão do amido na boca é a:',options:['pepsina','amilase salivar','lipase','tripsina','bile'],answer:1,explanation:'Ela quebra o amido em maltose.'},
      {question:'A pepsina atua em ambiente:',options:['neutro','ácido','alcalino','sem água','apenas no intestino'],answer:1,explanation:'O pH ácido do estômago é essencial para sua ação.'},
      {question:'A bile tem função de:',options:['digerir proteínas','emulsionar gorduras','quebrar amido','absorver água','produzir pepsina'],answer:1,explanation:'Ela aumenta a superfície para a lipase atuar.'},
      {question:'A maior parte da absorção de nutrientes ocorre no:',options:['estômago','intestino delgado','intestino grosso','esôfago','boca'],answer:1,explanation:'As vilosidades ampliam muito a superfície de absorção.'},
      {question:'A reabsorção de água ocorre principalmente no:',options:['estômago','intestino delgado','intestino grosso','fígado','pâncreas'],answer:2,explanation:'O cólon recupera água e sais do quimo.'}
    ]
  },
  'biologia::Fisiologia Humana::Sistema Respiratório': {
    intro: 'Respirar, na fisiologia, é trocar gases. A ventilação leva ar aos pulmões, e as trocas acontecem nos alvéolos.',
    article: `
      <section id="vias"><h2>Vias aéreas</h2>
      <p>Nariz, faringe, laringe, traqueia, brônquios e bronquíolos conduzem o ar até os alvéolos.</p>
      <p>O ar é aquecido, umidificado e filtrado nas vias superiores. Cílios e muco retêm partículas.</p>
      <p>Na laringe ficam as cordas vocais, que vibram com a passagem do ar e produzem a voz.</p>
      <figure class="visual-block"><figcaption>Trocas gasosas</figcaption><p>Alvéolos: superfície de troca</p><p>O₂ difunde para o sangue</p><p>CO₂ difunde para o alvéolo</p><p>Hemoglobina transporta O₂</p></figure></section>
      <section id="mecanica"><h2>Mecânica da ventilação</h2>
      <p>Na inspiração, o diafragma contrai e desce, e as costelas se elevam. O volume torácico aumenta e a pressão interna cai.</p>
      <p>O ar entra por diferença de pressão. Na expiração em repouso, o processo é passivo, pela retração elástica.</p>
      <p>O surfactante reduz a tensão superficial dos alvéolos e evita que colapsem.</p>
      <div class="lesson-note"><strong>Por que não é só pulmão</strong><p>A troca gasosa depende de ventilação, difusão e transporte no sangue. Anemia reduz o transporte de O₂ mesmo com pulmões saudáveis.</p></div></section>
      <section id="controle"><h2>Controle da respiração</h2>
      <p>O centro respiratório no bulbo ajusta o ritmo principalmente pela concentração de CO₂ e pelo pH do sangue.</p>
      <p>Quando o CO₂ sobe, o pH cai, e o estímulo respiratório aumenta. O oxigênio tem papel secundário nesse controle.</p>
      <p>Quimiorreceptores periféricos e pulmonares refinam a resposta a esforço e a variações de pressão.</p></section>
      <section id="resolucao"><h2>Interpretando um caso</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma pessoa em hiperventilação fica tonta. Por quê?</h3><ol><li>A respiração rápida elimina CO₂ em excesso.</li><li>A queda de CO₂ eleva o pH do sangue.</li><li>A alcalose altera o tônus dos vasos cerebrais.</li><li>O fluxo sanguíneo cerebral cai e provoca tontura.</li></ol><p>Por isso respirar em ritmo controlado, ou em um saco, ajuda a reequilibrar o CO₂ em crises de ansiedade.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Alvéolos fazem a troca. Diafragma gera a pressão negativa. Controle pelo CO₂ e pH. Surfactante evita colapso.</p></section>`,
    review: `<h2>Revisão · respiratório</h2><ul><li>Trocas ocorrem nos alvéolos.</li><li>Diafragma contrai na inspiração.</li><li>Expiração em repouso é passiva.</li><li>Controle principal é pelo CO₂ e pH.</li><li>Surfactante reduz tensão superficial.</li></ul><p><strong>Teste rápido:</strong> hiperventilar elimina CO₂ e eleva o pH.</p>`,
    questions: [
      {question:'As trocas gasosas ocorrem nos:',options:['brônquios','alvéolos','traqueia','laringe','pleura'],answer:1,explanation:'A fina parede alveolar permite a difusão dos gases.'},
      {question:'Na inspiração, o diafragma:',options:['relaxa e sobe','contrai e desce','não se move','fecha a glote','comprime os alvéolos'],answer:1,explanation:'Sua contração aumenta o volume torácico e reduz a pressão.'},
      {question:'O principal estímulo para o ritmo respiratório é:',options:['queda do O₂','aumento do CO₂ e queda do pH','temperatura da pele','pressão arterial','luz'],answer:1,explanation:'Os quimiorreceptores centrais respondem ao CO₂ e ao pH.'},
      {question:'O surfactante tem a função de:',options:['transportar O₂','reduzir a tensão superficial e evitar colapso','produzir muco','aquecer o ar','filtrar partículas'],answer:1,explanation:'Ele estabiliza os alvéolos durante a expiração.'},
      {question:'Em anemia, a oxigenação tecidual pode cair porque:',options:['os alvéolos somem','há menos hemoglobina para transportar O₂','o diafragma para','a traqueia fecha','o CO₂ desaparece'],answer:1,explanation:'Sem transportador suficiente, a difusão não basta.'}
    ]
  },
  'biologia::Fisiologia Humana::Sistema Circulatório': {
    intro: 'O sangue precisa chegar a cada célula e voltar. O coração, os vasos e o próprio sangue formam esse sistema de transporte.',
    article: `
      <section id="coracao"><h2>O coração e o ciclo</h2>
      <p>O coração tem quatro câmaras: dois átrios, que recebem sangue, e dois ventrículos, que bombeiam.</p>
      <p>O sangue venoso chega ao átrio direito, vai ao ventrículo direito e segue para os pulmões. O arterial volta ao átrio esquerdo e sai pela aorta.</p>
      <p>As válvulas impedem o refluxo. O ciclo cardíaco alterna sístole, de contração, e diástole, de relaxamento.</p>
      <figure class="visual-block"><figcaption>Circulação dupla</figcaption><p>Pequena circulação: pulmões</p><p>Grande circulação: corpo</p><p>Artérias saem do coração</p><p>Veias chegam ao coração</p></figure></section>
      <section id="vasos"><h2>Vasos e pressão</h2>
      <p>Artérias têm parede espessa e elástica, suportando alta pressão. Arteríolas regulam o fluxo para os tecidos.</p>
      <p>Capilares são finos, com parede de uma célula, onde ocorrem as trocas. Veias têm paredes mais finas e válvulas que ajudam o retorno.</p>
      <p>A pressão arterial é a força contra as paredes. A sistólica ocorre na contração; a diastólica, no relaxamento.</p>
      <div class="lesson-note"><strong>Por que a veia não pulsa</strong><p>A pressão nas veias é baixa. O retorno depende da contração muscular, das válvulas e da pressão negativa do tórax na inspiração.</p></div></section>
      <section id="sangue"><h2>Sangue</h2>
      <p>O plasma transporta água, sais, nutrientes e proteínas. As hemácias carregam oxigênio pela hemoglobina.</p>
      <p>Leucócitos atuam na defesa, e as plaquetas participam da coagulação.</p>
      <p>A coagulação é uma cascata que converte fibrinogênio em fibrina, formando o coágulo.</p></section>
      <section id="resolucao"><h2>Seguindo o trajeto</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma gota de sangue sai do ventrículo esquerdo e chega ao cérebro. Qual o caminho?</h3><ol><li>Ventrículo esquerdo → aorta.</li><li>Aorta → artérias carótidas.</li><li>Arteríolas → capilares cerebrais, onde ocorrem as trocas.</li><li>Vênulas → veias → veia cava superior → átrio direito.</li></ol><p>Depois, o sangue passa ao ventrículo direito e segue para os pulmões, fechando o ciclo.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Circulação dupla. Artérias saem, veias chegam, capilares trocam. Sístole e diástole. Hemoglobina transporta O₂.</p></section>`,
    review: `<h2>Revisão · circulatório</h2><ul><li>Dois átrios e dois ventrículos.</li><li>Pequena circulação: pulmões.</li><li>Capilares fazem as trocas.</li><li>Veias têm válvulas e baixa pressão.</li><li>Plaquetas atuam na coagulação.</li></ul><p><strong>Teste rápido:</strong> do ventrículo esquerdo o sangue sai pela aorta.</p>`,
    questions: [
      {question:'O sangue venoso chega ao coração pelo:',options:['ventrículo esquerdo','átrio direito','átrio esquerdo','aorta','artéria pulmonar'],answer:1,explanation:'As veias cavas desembocam no átrio direito.'},
      {question:'A pequena circulação leva sangue:',options:['ao cérebro','aos pulmões','aos rins','ao fígado','aos músculos'],answer:1,explanation:'Ela começa no ventrículo direito e vai aos pulmões.'},
      {question:'As trocas entre sangue e tecidos ocorrem nos:',options:['artérias','veias','capilares','ventrículos','átrios'],answer:2,explanation:'A parede fina dos capilares permite difusão.'},
      {question:'A função das plaquetas é:',options:['transportar O₂','participar da coagulação','defender contra vírus','produzir anticorpos','transportar gordura'],answer:1,explanation:'Elas aderem ao vaso lesionado e iniciam a cascata.'},
      {question:'A pressão diastólica corresponde à:',options:['contração ventricular','relaxamento do coração','pressão nos pulmões','pressão venosa','contração atrial apenas'],answer:1,explanation:'É medida quando o coração está relaxado.'}
    ]
  },
  'biologia::Fisiologia Humana::Sistema Excretor': {
    intro: 'O rim filtra o sangue, ajusta o volume e a composição do líquido interno e elimina resíduos. É o principal órgão da homeostase.',
    article: `
      <section id="rim"><h2>Anatomia e néfron</h2>
      <p>Os rins recebem grande parte do débito cardíaco pela artéria renal. A unidade funcional é o néfron.</p>
      <p>O néfron tem glomérulo, cápsula, túbulo contorcido proximal, alça de Henle, túbulo distal e ducto coletor.</p>
      <p>Formação de urina envolve filtração, reabsorção e secreção. O que não é reabsorvido é excretado.</p>
      <figure class="visual-block"><figcaption>Etapas da formação da urina</figcaption><p>Filtração no glomérulo</p><p>Reabsorção nos túbulos</p><p>Secreção de substâncias ao túbulo</p><p>Concentração no ducto coletor</p></figure></section>
      <section id="reabsorcao"><h2>Reabsorção e concentração</h2>
      <p>Quase toda a água e a glicose filtradas são reabsorvidas. A glicose em urina é sinal de diabetes.</p>
      <p>A alça de Henle cria um gradiente de concentração que permite reabsorver água no ducto coletor.</p>
      <p>O ADH, hormônio antidiurético, aumenta a permeabilidade à água. Sem ele, a urina fica diluída e o volume aumenta.</p>
      <div class="lesson-note"><strong>Diabetes insipidus</strong><p>É diferente do diabetes melito: falta ADH ou há resistência a ele. O paciente urina muito e precisa repor água, mesmo com glicemia normal.</p></div></section>
      <section id="homeostase"><h2>Equilíbrio e outros resíduos</h2>
      <p>O rim regula sódio, potássio, pH e pressão arterial pelo sistema renina-angiotensina.</p>
      <p>O fígado produz ureia a partir da amônia; o rim elimina essa ureia na urina.</p>
      <p>Suor e respiração também eliminam água e resíduos, mas em menor escala que o rim.</p></section>
      <section id="resolucao"><h2>Interpretando um exame</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um paciente apresenta glicose na urina e glicemia alta. O que isso indica?</h3><ol><li>Em condições normais, toda a glicose filtrada é reabsorvida.</li><li>Com glicemia muito alta, o transporte de reabsorção fica saturado.</li><li>O excesso permanece na urina.</li><li>O quadro sugere diabetes melito.</li></ol><p>A presença de glicose na urina indica que a carga filtrada superou a capacidade de reabsorção.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Néfron: filtração, reabsorção e secreção. ADH concentra a urina. O rim regula pH, íons e pressão.</p></section>`,
    review: `<h2>Revisão · excretor</h2><ul><li>Unidade funcional do rim: néfron.</li><li>Filtração no glomérulo.</li><li>Glicose é reabsorvida em condições normais.</li><li>ADH aumenta a reabsorção de água.</li><li>Fígado produz ureia; rim elimina.</li></ul><p><strong>Teste rápido:</strong> sem ADH, há grande volume de urina diluída.</p>`,
    questions: [
      {question:'A unidade funcional dos rins é o:',options:['alvéolo','néfron','hepatócito','neurônio','nefrídio'],answer:1,explanation:'Cada rim tem cerca de um milhão de néfrons.'},
      {question:'A glicose aparece na urina quando:',options:['há falta de água','a carga filtrada supera a reabsorção','o ADH aumenta','o pH cai','há falta de ureia'],answer:1,explanation:'O transporte de reabsorção fica saturado.'},
      {question:'O hormônio que aumenta a reabsorção de água é o:',options:['insulina','ADH','adrenalina','glucagon','aldosterona'],answer:1,explanation:'O antidiurético torna o ducto coletor mais permeável à água.'},
      {question:'A ureia é produzida principalmente no:',options:['rim','fígado','pulmão','pâncreas','intestino'],answer:1,explanation:'A amônia do metabolismo de aminoácidos é convertida no fígado.'},
      {question:'A alça de Henle é importante porque:',options:['filtra a glicose','cria gradiente de concentração para reabsorver água','produz ADH','elimina ureia','secreta insulina'],answer:1,explanation:'O gradiente permite concentrar a urina.'}
    ]
  },
  'biologia::Fisiologia Humana::Sistema Nervoso': {
    intro: 'O sistema nervoso recebe, processa e responde. Tudo começa com um impulso elétrico que percorre a membrana do neurônio.',
    article: `
      <section id="neuronio"><h2>Neurônio e impulso</h2>
      <p>O neurônio tem dendritos, que recebem, corpo celular, que integra, e axônio, que conduz o impulso.</p>
      <p>Em repouso, o interior é negativo. A despolarização, com entrada de sódio, gera o potencial de ação.</p>
      <p>A condução é mais rápida em axônios mielinizados, com saltos entre os nódulos de Ranvier.</p>
      <figure class="visual-block"><figcaption>Divisões funcionais</figcaption><p>Sistema nervoso central</p><p>Sistema nervoso periférico</p><p>Somático: movimento voluntário</p><p>Autônomo: simpático e parassimpático</p></figure></section>
      <section id="sinapse"><h2>Sinapse</h2>
      <p>O impulso chega ao terminal do axônio e libera neurotransmissores na fenda sináptica.</p>
      <p>Esses mensageiros se ligam a receptores da célula seguinte, excitando ou inibindo. Depois são degradados ou recaptados.</p>
      <p>Muitos fármacos atuam nesse ponto, bloqueando receptores ou impedindo a recaptação.</p>
      <div class="lesson-note"><strong>Central e periférico</strong><p>O central é medula e encéfalo. O periférico liga o corpo ao central. O autônomo controla funções involuntárias: simpático prepara para ação, parassimpático para repouso.</p></div></section>
      <section id="encefalo"><h2>Encéfalo e funções</h2>
      <p>O cérebro concentra córtex, com áreas motoras e sensitivas e funções associativas.</p>
      <p>Cerebelo coordena movimento e equilíbrio; bulbo regula respiração e batimento; hipotálamo controla temperatura, fome e sede.</p>
      <p>A medula espinhal conduz impulsos e organiza reflexos, como o de retirada da mão.</p></section>
      <section id="resolucao"><h2>Interpretando um reflexo</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que retiramos a mão do fogo antes de sentir a dor?</h3><ol><li>O estímulo chega à medula por um nervo sensitivo.</li><li>A medula organiza a resposta motora sem esperar o cérebro.</li><li>O músculo se contrai rapidamente.</li><li>A informação sobe ao córtex e a dor é percebida depois.</li></ol><p>O reflexo medular ganha tempo: a resposta acontece antes do processamento consciente do estímulo.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Neurônio: dendrito, corpo, axônio. Despolarização depende de sódio. Sinapse usa neurotransmissores. Reflexo não passa primeiro pelo cérebro.</p></section>`,
    review: `<h2>Revisão · nervoso</h2><ul><li>Dendritos recebem; axônio conduz.</li><li>Despolarização depende de sódio.</li><li>Mielina acelera a condução.</li><li>Sinapse usa neurotransmissores.</li><li>Reflexo é organizado na medula.</li></ul><p><strong>Teste rápido:</strong> na mielina, o impulso salta entre os nódulos de Ranvier.</p>`,
    questions: [
      {question:'A parte do neurônio que recebe os estímulos é o:',options:['axônio','dendrito','corpo celular','bainha de mielina','terminal axônico'],answer:1,explanation:'Os dendritos ampliam a superfície de recepção.'},
      {question:'A despolarização da membrana ocorre com entrada de:',options:['potássio','sódio','cloro','cálcio','magnésio'],answer:1,explanation:'A entrada de Na⁺ inverte a polaridade local.'},
      {question:'A mielina torna a condução:',options:['mais lenta','mais rápida, com saltos','impossível','química em vez de elétrica','dependente de luz'],answer:1,explanation:'A condução saltatória reduz o número de despolarizações.'},
      {question:'A sinapse é a região de:',options:['divisão celular','comunicação entre neurônios','formação de mielina','produção de sangue','contração muscular'],answer:1,explanation:'É onde o neurotransmissor atravessa a fenda.'},
      {question:'O reflexo medular é rápido porque:',options:['não usa neurônios','é organizado na medula, sem esperar o cérebro','ocorre nos músculos','usa apenas hormônios','não depende de estímulo'],answer:1,explanation:'O circuito reflexo é local e imediato.'}
    ]
  },
  'biologia::Fisiologia Humana::Sistema Endócrino': {
    intro: 'Hormônios são mensageiros químicos que agem à distância. Uma pequena quantidade pode mudar o funcionamento de um órgão inteiro.',
    article: `
      <section id="mecanismo"><h2>Como um hormônio age</h2>
      <p>Hormônios são liberados por glândulas e viajam pelo sangue até células com receptores específicos.</p>
      <p>Hormônios proteicos atuam em receptores de membrana; esteroides atravessam a membrana e agem no núcleo, alterando a expressão gênica.</p>
      <p>Por isso os efeitos de esteroides costumam ser mais lentos e duradouros que os de hormônios proteicos.</p>
      <figure class="visual-block"><figcaption>Eixos importantes</figcaption><p>Hipotálamo → hipófise</p><p>Tireoide: metabolismo</p><p>Pâncreas: glicemia</p><p>Adrenais: resposta ao estresse</p></figure></section>
      <section id="glicemia"><h2>Controle da glicemia</h2>
      <p>A insulina, das células beta do pâncreas, reduz a glicose ao facilitar sua entrada nas células e ao favorecer o armazenamento.</p>
      <p>O glucagon, das células alfa, faz o contrário: estimula a quebra de glicogênio e eleva a glicemia.</p>
      <p>Diabetes tipo 1 resulta de destruição das células beta; tipo 2, de resistência à insulina.</p>
      <div class="lesson-note"><strong>Feedback negativo</strong><p>A maioria dos eixos hormonais funciona por retroalimentação negativa: o produto inibe a própria produção. O parto, com ocitocina, é um exemplo de retroalimentação positiva.</p></div></section>
      <section id="outros"><h2>Outras glândulas</h2>
      <p>A tireoide produz T3 e T4, que regulam o metabolismo, e calcitonina. A paratireoide produz o paratormônio, que eleva o cálcio no sangue.</p>
      <p>As adrenais liberam cortisol, ligado ao estresse, e adrenalina, de resposta rápida.</p>
      <p>As gônadas produzem testosterona, estrogênio e progesterona, que controlam caracteres sexuais e reprodução.</p></section>
      <section id="resolucao"><h2>Interpretando sintomas</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma pessoa perde peso, sente calor e tem taquicardia. Que glândula investigar?</h3><ol><li>Os sintomas indicam metabolismo acelerado.</li><li>A tireoide controla a taxa metabólica.</li><li>O excesso de T3 e T4 explica calor e taquicardia.</li><li>A hipótese é hipertireoidismo.</li></ol><p>O hipotireoidismo traria o oposto: ganho de peso, frio, cansaço e lentidão.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Hormônio age em receptor específico. Insulina baixa e glucagon eleva a glicemia. Feedback negativo estabiliza.</p></section>`,
    review: `<h2>Revisão · endócrino</h2><ul><li>Hormônios viajam pelo sangue.</li><li>Insulina reduz a glicemia.</li><li>Glucagon eleva a glicemia.</li><li>Tireoide regula metabolismo.</li><li>Feedback negativo mantém equilíbrio.</li></ul><p><strong>Teste rápido:</strong> hipertireoidismo acelera o metabolismo e causa taquicardia.</p>`,
    questions: [
      {question:'O hormônio que reduz a glicemia é a:',options:['glucagon','insulina','adrenalina','cortisol','tiroxina'],answer:1,explanation:'Ela facilita a entrada de glicose nas células.'},
      {question:'Diabetes tipo 1 caracteriza-se por:',options:['resistência à insulina','destruição das células beta','excesso de insulina','falta de glucagon','hipotireoidismo'],answer:1,explanation:'Sem células beta, não há produção suficiente de insulina.'},
      {question:'Hormônios esteroides atuam:',options:['só na membrana','no núcleo, alterando expressão gênica','apenas no sangue','sem receptores','só no fígado'],answer:1,explanation:'São lipossolúveis e atravessam a membrana.'},
      {question:'A retroalimentação negativa é um mecanismo que:',options:['amplifica sempre o sinal','inibe a produção quando o nível do produto sobe','não existe em hormônios','só ocorre no parto','elimina a glândula'],answer:1,explanation:'Ela mantém as concentrações dentro de uma faixa.'},
      {question:'O paratormônio atua elevando o nível de:',options:['glicose','cálcio no sangue','sódio','insulina','tiroxina'],answer:1,explanation:'Ele retira cálcio do osso e aumenta a absorção intestinal.'}
    ]
  },
  'biologia::Fisiologia Humana::Sistema Imunológico': {
    intro: 'O corpo reconhece o que é próprio e ataca o que não é. A imunidade é um sistema de defesa em camadas.',
    article: `
      <section id="barreiras"><h2>Primeira linha</h2>
      <p>Pele íntegra, muco, cílios, lágrima e acidez estomacal impedem a entrada de agentes infecciosos.</p>
      <p>Quando a barreira é rompida, entra em ação a resposta inata, rápida e sem memória.</p>
      <p>Inflamação, febre e fagocitose são mecanismos inespecíficos, que agem contra qualquer invasor.</p>
      <figure class="visual-block"><figcaption>Tipos de imunidade</figcaption><p>Inata: rápida e inespecífica</p><p>Adquirida: específica e com memória</p><p>Humoral: anticorpos</p><p>Celular: linfócitos T</p></figure></section>
      <section id="adquirida"><h2>Imunidade adquirida</h2>
      <p>Linfócitos B produzem anticorpos que reconhecem antígenos específicos, atuando na imunidade humoral.</p>
      <p>Linfócitos T auxiliares coordenam a resposta; T citotóxicos destroem células infectadas.</p>
      <p>A memória imunológica faz a segunda exposição ser mais rápida e intensa, base das vacinas.</p>
      <div class="lesson-note"><strong>Vacina e soro</strong><p>Vacina estimula a produção de anticorpos e memória, com proteção duradoura. Soro fornece anticorpos prontos, com ação imediata e temporária, usado em urgências.</p></div></section>
      <section id="imunidade"><h2>Imunidade ativa e passiva</h2>
      <p>Ativa é quando o próprio organismo produz a resposta, como após infecção ou vacinação.</p>
      <p>Passiva é quando recebe anticorpos prontos, como no soro ou pela placenta e pelo leite materno.</p>
      <p>A passiva protege rapidamente, mas por pouco tempo, porque não gera memória.</p></section>
      <section id="resolucao"><h2>Escolhendo a estratégia</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Após uma mordida de animal suspeito de raiva, usa-se vacina, soro ou ambos?</h3><ol><li>A raiva tem período de incubação curto em alguns casos.</li><li>A vacina leva dias para gerar resposta.</li><li>O soro fornece anticorpos imediatos.</li><li>Usam-se os dois: soro para proteção imediata e vacina para memória.</li></ol><p>Essa combinação é chamada de imunização passiva e ativa simultânea.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Barreiras, inata e adquirida. B faz anticorpos; T auxiliar coordena e T citotóxico mata. Vacina gera memória; soro dá anticorpos prontos.</p></section>`,
    review: `<h2>Revisão · imunológico</h2><ul><li>Pele e muco são barreiras.</li><li>Inata é rápida e inespecífica.</li><li>B produz anticorpos.</li><li>T citotóxico destrói células infectadas.</li><li>Vacina é ativa; soro é passiva.</li></ul><p><strong>Teste rápido:</strong> soro age rápido, mas não gera memória.</p>`,
    questions: [
      {question:'A imunidade adquirida se caracteriza por:',options:['ser inespecífica','especificidade e memória','atuar só na pele','ser sempre passiva','não envolver linfócitos'],answer:1,explanation:'Ela reconhece antígenos e mantém memória.'},
      {question:'Os anticorpos são produzidos por:',options:['linfócitos T','linfócitos B','macrófagos','plaquetas','hemácias'],answer:1,explanation:'Os plasmócitos, derivados de B, secretam anticorpos.'},
      {question:'A vacina induz imunidade:',options:['passiva natural','ativa artificial','passiva artificial','inata','inespecífica'],answer:1,explanation:'O organismo produz a própria resposta e a memória.'},
      {question:'O soro é usado em urgências porque:',options:['gera memória duradoura','fornece anticorpos prontos imediatamente','produz antígenos','estimula linfócitos lentamente','substitui a vacina'],answer:1,explanation:'A proteção é imediata, mas temporária.'},
      {question:'A febre faz parte da resposta:',options:['adquirida humoral','inata, como mecanismo inespecífico','apenas da memória','de linfócitos T citotóxicos','exclusivamente passiva'],answer:1,explanation:'É uma resposta inespecífica que dificulta a multiplicação de patógenos.'}
    ]
  },
  'biologia::Fisiologia Humana::Sistema Locomotor': {
    intro: 'Ossos dão sustentação, músculos geram movimento e articulações permitem o deslizamento entre as partes.',
    article: `
      <section id="ossos"><h2>Ossos</h2>
      <p>O esqueleto sustenta o corpo, protege órgãos, armazena cálcio e produz células sanguíneas na medula óssea.</p>
      <p>Ossos longos têm diáfise, com osso compacto, e epífises, com osso esponjoso. O periósteo é a membrana externa.</p>
      <p>O tecido ósseo é dinâmico: osteoblastos formam, osteoclastos reabsorvem, em equilíbrio constante.</p>
      <figure class="visual-block"><figcaption>Alavancas do corpo</figcaption><p>Osso: alavanca</p><p>Articulação: eixo</p><p>Músculo: força</p><p>Tendão: transmissão</p></figure></section>
      <section id="musculos"><h2>Músculos e contração</h2>
      <p>O músculo esquelético se liga ao osso por tendões. A contração depende de actina, miosina, cálcio e ATP.</p>
      <p>O estímulo nervoso libera acetilcolina, que despolariza a fibra e libera cálcio do retículo sarcoplasmático.</p>
      <p>Sem ATP, a miosina não se desliga da actina: é o que ocorre no rigor mortis.</p>
      <div class="lesson-note"><strong>Antagonismo muscular</strong><p>Músculos não empurram, apenas puxam. O retorno de um movimento depende de um músculo antagônico, como bíceps e tríceps.</p></div></section>
      <section id="articulacoes"><h2>Articulações</h2>
      <p>Articulações móveis têm cartilagem, líquido sinovial e cápsula, que reduzem o atrito.</p>
      <p>O joelho e o quadril são exemplos de articulações sinoviais; as suturas do crânio são imóveis.</p>
      <p>O desgaste da cartilagem leva à artrose, com dor e limitação de movimento.</p></section>
      <section id="resolucao"><h2>Analisando um movimento</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Ao flexionar o cotovelo com um peso, o que acontece?</h3><ol><li>O bíceps contrai e encurta.</li><li>A articulação do cotovelo serve de eixo.</li><li>O antebraço funciona como alavanca.</li><li>O tríceps relaxa, permitindo o movimento.</li></ol><p>Quanto mais distante do eixo a carga, maior o esforço muscular necessário.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Osso sustenta e armazena cálcio. Contração exige cálcio e ATP. Tendão liga músculo a osso. Músculos só puxam.</p></section>`,
    review: `<h2>Revisão · locomotor</h2><ul><li>Osso armazena cálcio e produz células do sangue.</li><li>Osteoblastos formam; osteoclastos reabsorvem.</li><li>Contração usa actina, miosina, cálcio e ATP.</li><li>Tendão liga músculo ao osso.</li><li>Artrose é desgaste de cartilagem.</li></ul><p><strong>Teste rápido:</strong> sem ATP, o músculo não relaxa, como no rigor mortis.</p>`,
    questions: [
      {question:'Os ossos participam da produção de células sanguíneas porque:',options:['têm cartilagem','abrigam medula óssea','contêm actina','têm líquido sinovial','são ocos'],answer:1,explanation:'A medula óssea vermelha é o local da hematopoese.'},
      {question:'A contração muscular depende de:',options:['apenas ATP','cálcio e ATP, com actina e miosina','somente sódio','colágeno','insulina'],answer:1,explanation:'O cálcio expõe os sítios e o ATP permite o ciclo.'},
      {question:'O tendão liga:',options:['osso a osso','músculo a osso','músculo a músculo','nervo a músculo','pele a osso'],answer:1,explanation:'Ele transmite a força da contração ao osso.'},
      {question:'O líquido sinovial está presente em articulações:',options:['imóveis','móveis, reduzindo o atrito','apenas do crânio','apenas nos ossos longos','nos tendões'],answer:1,explanation:'Ele lubrifica e nutre a cartilagem articular.'},
      {question:'Músculos antagônicos são necessários porque:',options:['músculos apenas puxam','músculos empurram','não há ossos','as articulações são imóveis','o tendão não transmite força'],answer:0,explanation:'Para voltar ao ponto inicial, é preciso outro músculo.'}
    ]
  },
  'biologia::Fisiologia Humana::Órgãos dos Sentidos': {
    intro: 'Sentidos convertem estímulos físicos e químicos em impulsos nervosos. Cada órgão tem receptores especializados.',
    article: `
      <section id="visao"><h2>Visão</h2>
      <p>A luz atravessa córnea, humor aquoso, cristalino e humor vítreo até a retina.</p>
      <p>Na retina, cones detectam cor e detalhe, e bastonetes respondem a baixa luminosidade. O nervo óptico leva o sinal ao cérebro.</p>
      <p>O cristalino ajusta o foco por acomodação. Quando o olho é alongado, a imagem se forma antes da retina: miopia.</p>
      <figure class="visual-block"><figcaption>Receptores por sentido</figcaption><p>Visão: fotorreceptores</p><p>Audição: mecanorreceptores</p><p>Paladar e olfato: quimiorreceptores</p><p>Tato: mecanorreceptores e terminações livres</p></figure></section>
      <section id="audicao"><h2>Audição e equilíbrio</h2>
      <p>O som é vibração que move o tímpano e os ossículos, e chega à cóclea, onde células ciliadas geram impulso.</p>
      <p>A pressão é equalizada pela tuba auditiva. Ruído intenso e prolongado destrói cílios da cóclea de forma irreversível.</p>
      <p>O vestíbulo e os canais semicirculares detectam posição e aceleração, mantendo o equilíbrio.</p>
      <div class="lesson-note"><strong>Sentido e percepção</strong><p>O órgão capta o estímulo, mas a interpretação ocorre no córtex. Por isso ilusões de ótica existem: o cérebro completa e organiza a informação.</p></div></section>
      <section id="quimicos"><h2>Paladar, olfato e tato</h2>
      <p>O paladar detecta cinco gostos básicos: doce, salgado, azedo, amargo e umami.</p>
      <p>O olfato tem receptores para milhares de odores e participa muito do sabor percebido, como mostra a comida sem graça quando se está gripado.</p>
      <p>O tato inclui receptores de pressão, vibração, temperatura e dor, distribuídos de forma desigual pela pele.</p></section>
      <section id="resolucao"><h2>Interpretando um defeito</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma pessoa não distingue vermelho e verde, mas enxerga bem no escuro. Onde está o problema?</h3><ol><li>A visão noturna depende de bastonetes, que funcionam.</li><li>A cor depende dos tipos de cones.</li><li>Há deficiência em um tipo de cone.</li><li>O quadro é daltonismo.</li></ol><p>Como só uma classe de fotorreceptores está comprometida, a acuidade geral pode permanecer normal.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Cones dão cor; bastonetes, luz fraca. Cóclea converte vibração em impulso. Paladar tem cinco gostos. Olfato influencia o sabor.</p></section>`,
    review: `<h2>Revisão · sentidos</h2><ul><li>Cones detectam cor; bastonetes, luz fraca.</li><li>Miopia: imagem antes da retina.</li><li>Cóclea converte som em impulso.</li><li>Equilíbrio vem do vestíbulo.</li><li>Paladar tem cinco gostos básicos.</li></ul><p><strong>Teste rápido:</strong> daltonismo envolve cones, não bastonetes.</p>`,
    questions: [
      {question:'Os fotorreceptores responsáveis pela visão de cores são os:',options:['bastonetes','cones','cilios','neurônios','fotorreceptores térmicos'],answer:1,explanation:'Cada tipo de cone responde a faixas diferentes de comprimento de onda.'},
      {question:'A miopia ocorre quando a imagem se forma:',options:['na retina','antes da retina','depois da retina','no nervo óptico','no cristalino'],answer:1,explanation:'O olho alongado desloca o ponto focal para frente da retina.'},
      {question:'A estrutura que converte vibração sonora em impulso nervoso é a:',options:['córnea','cóclea','retina','tuba auditiva','pupila'],answer:1,explanation:'As células ciliadas da cóclea geram o impulso.'},
      {question:'O equilíbrio depende principalmente do:',options:['cóclea','vestíbulo e canais semicirculares','tímpano','cristalino','nervo óptico'],answer:1,explanation:'Eles detectam posição e aceleração da cabeça.'},
      {question:'Quando se está gripado, a comida parece sem sabor porque:',options:['o paladar desaparece','o olfato contribui muito para perceber o sabor','as papilas caem','a saliva some','o estômago para'],answer:1,explanation:'Grande parte do que chamamos sabor vem do olfato.'}
    ]
  }
};
