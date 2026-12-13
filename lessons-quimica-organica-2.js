// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaOrganica2 = {
  'quimica::Química Orgânica e Polímeros::Isomeria Plana': {
    intro: 'Moléculas com a mesma fórmula molecular podem ter estruturas diferentes. A isomeria plana é o primeiro conjunto dessas diferenças.',
    article: `
      <section id="conceito"><h2>Mesma fórmula, estruturas diferentes</h2>
      <p>Isômeros têm a mesma fórmula molecular e a mesma massa molar, mas arranjos atômicos diferentes. Por isso apresentam pontos de fusão, de ebulição e reatividades distintas.</p>
      <p>A isomeria plana aparece na representação em duas dimensões: muda a cadeia, a posição de um grupo, a função química ou o tipo de heteroátomo.</p>
      <p>A fórmula C₄H₁₀ admite dois isômeros: butano e isobutano (2-metilpropano). Massas iguais, propriedades diferentes.</p>
      <figure class="visual-block"><figcaption>Tipos de isomeria plana</figcaption><p>De cadeia</p><p>De posição</p><p>De função</p><p>De metameria</p><p>De tautomeria</p></figure></section>
      <section id="cadeia"><h2>Isomeria de cadeia</h2>
      <p>O esqueleto carbônico muda e a função é mantida. Butano tem cadeia normal e ferve a −0,5 °C; isobutano tem cadeia ramificada e ferve a −12 °C.</p>
      <p>Com cinco carbonos há três isômeros: pentano, isopentano (2-metilbutano) e neopentano (2,2-dimetilpropano). Quanto maior a ramificação, menor o ponto de ebulição.</p>
      <p>O mesmo raciocínio vale para ciclos: cicloexano e metilciclopentano compartilham a fórmula C₆H₁₂.</p></section>
      <section id="posicao"><h2>Posição e função</h2>
      <p>Na isomeria de posição, o grupo funcional ou a insaturação muda de lugar na cadeia: propan-1-ol e propan-2-ol; 1-buteno e 2-buteno.</p>
      <p>Na isomeria de função, a fórmula é mantida e a função muda: etanol (álcool, C₂H₆O) e metoximetano (éter). O etanol ferve a 78 °C; o éter dimetílico, a −24 °C.</p>
      <div class="lesson-note"><strong>Metameria e tautomeria</strong><p>Na metameria, o heteroátomo muda de posição: metoxipropano e etoxietano têm a mesma fórmula C₄H₁₀O. Na tautomeria, um isômero se converte no outro por troca de posição de um hidrogênio, como no equilíbrio entre enol e cetona.</p></div></section>
      <section id="resolucao"><h2>Contando isômeros</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Quantos isômeros de cadeia tem a fórmula C₅H₁₂?</h3><ol><li>Cadeia contínua de cinco carbonos: pentano.</li><li>Cadeia de quatro carbonos com uma metila no carbono 2: 2-metilbutano.</li><li>Cadeia de três carbonos com duas metilas no carbono 2: 2,2-dimetilpropano.</li><li>Cadeia de três carbonos com metila nos carbonos 1 e 3 seria igual ao pentano, então não conta.</li></ol><p>São três isômeros. O erro comum é escrever o mesmo composto de forma diferente e contá-lo duas vezes.</p></div>
      <p>Para conferir, compare o número de carbonos na cadeia principal e a posição dos ramos. Nomes diferentes descrevem compostos diferentes.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Isomeria plana: cadeia, posição, função, metameria e tautomeria. Ramificação reduz o ponto de ebulição. Função diferente muda drasticamente o comportamento físico.</p></section>`,
    review: `<h2>Revisão · isomeria plana</h2><ul><li>Isômeros têm a mesma fórmula molecular.</li><li>Cadeia: normal ou ramificada.</li><li>Posição: o grupo muda de lugar.</li><li>Função: álcool e éter com a mesma fórmula.</li><li>Metameria: heteroátomo em outra posição.</li></ul><p><strong>Teste rápido:</strong> C₅H₁₂ tem três isômeros de cadeia: pentano, 2-metilbutano e 2,2-dimetilpropano.</p>`,
    questions: [
      {question:'Isômeros são compostos que apresentam:',options:['massas molares diferentes','mesma fórmula molecular e arranjos diferentes','mesma fórmula estrutural','mesmo ponto de ebulição','mesma função sempre'],answer:1,explanation:'A fórmula molecular é igual; a disposição dos átomos muda.'},
      {question:'Etanol e metoximetano são isômeros de:',options:['cadeia','posição','função','metameria','tautomeria'],answer:2,explanation:'Ambos têm C₂H₆O, mas um é álcool e o outro é éter.'},
      {question:'O isômero de cadeia ramificada do butano é o:',options:['pentano','2-metilpropano','propan-2-ol','ciclobutano','but-1-eno'],answer:1,explanation:'O 2-metilpropano (isobutano) mantém C₄H₁₀ e tem cadeia ramificada.'},
      {question:'Propan-1-ol e propan-2-ol são isômeros de:',options:['função','cadeia','posição','tautomeria','compensação'],answer:2,explanation:'A hidroxila muda de posição na mesma cadeia.'},
      {question:'Metoxipropano e etoxietano exemplificam isomeria de:',options:['cadeia','metameria','função','posição','espacial'],answer:1,explanation:'O oxigênio ocupa posições diferentes na cadeia, com a mesma fórmula C₄H₁₀O.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Isomeria Espacial': {
    intro: 'Duas moléculas podem ter a mesma fórmula plana e ainda assim serem diferentes no espaço. A isomeria espacial trata dessa terceira dimensão.',
    article: `
      <section id="geometrica"><h2>Isomeria geométrica</h2>
      <p>Surge quando a rotação em torno de uma ligação é impedida, como na dupla ligação ou no anel. Os grupos ficam fixos de um mesmo lado (cis) ou em lados opostos (trans).</p>
      <p>O 2-buteno tem dois isômeros: cis-2-buteno, com os grupos metila do mesmo lado, e trans-2-buteno, com eles opostos. O trans é mais estável e tem ponto de ebulição menor.</p>
      <p>A isomeria geométrica exige dois grupos diferentes em cada carbono da dupla. Se um dos carbonos tiver dois hidrogênios, não há cis e trans.</p>
      <figure class="visual-block"><figcaption>Requisitos da isomeria cis-trans</figcaption><p>Dupla ligação ou anel</p><p>Dois grupos diferentes em cada carbono</p><p>cis: grupos do mesmo lado</p><p>trans: grupos em lados opostos</p></figure></section>
      <section id="optica"><h2>Isomeria óptica</h2>
      <p>Um carbono assimétrico, ou quiral, está ligado a quatro grupos diferentes. A molécula e sua imagem no espelho não se superpõem, como mãos esquerda e direita.</p>
      <p>Os dois enantiômeros desviam a luz polarizada em sentidos opostos: um para a direita (dextrógiro) e outro para a esquerda (levógiro).</p>
      <p>Uma mistura com partes iguais dos dois enantiômeros é racêmica e não desvia a luz, porque os efeitos se cancelam.</p>
      <div class="lesson-note"><strong>Por que isso importa</strong><p>Enantiômeros podem ter efeitos biológicos bem diferentes. A talidomida é o caso clássico: um enantiômero era sedativo e o outro causava malformações.</p></div></section>
      <section id="diferenca"><h2>Geométrica não é óptica</h2>
      <p>As duas são espaciais, mas resolvem problemas diferentes. Na geométrica, os isômeros têm propriedades físicas distintas e não são imagens no espelho um do outro.</p>
      <p>Na óptica, os enantiômeros têm praticamente as mesmas propriedades físicas, com exceção do desvio da luz polarizada e da interação com outras moléculas quirais.</p>
      <p>Um composto pode apresentar as duas formas ao mesmo tempo: um alceno com carbono quiral tem isômeros cis e trans quirais.</p></section>
      <section id="resolucao"><h2>Reconhecendo centros quirais</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>O ácido lático, CH₃–CH(OH)–COOH, tem isomeria óptica?</h3><ol><li>Localize os carbonos com quatro ligações.</li><li>O carbono central se liga a H, OH, CH₃ e COOH.</li><li>Os quatro grupos são diferentes, então ele é assimétrico.</li><li>Há dois enantiômeros e a molécula é opticamente ativa.</li></ol><p>Já o propan-2-ol, CH₃–CH(OH)–CH₃, tem dois grupos metila iguais e não apresenta carbono quiral.</p></div>
      <p>Um teste rápido: desenhe a molécula e procure carbonos com quatro ligações distintas. Depois verifique se existe plano de simetria; se existir, não há quiralidade.</p></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Geométrica: cis e trans, ligada à dupla ou ao anel. Óptica: carbono com quatro grupos diferentes, enantiômeros e mistura racêmica.</p></section>`,
    review: `<h2>Revisão · isomeria espacial</h2><ul><li>cis: grupos do mesmo lado; trans: lados opostos.</li><li>É preciso dois grupos diferentes em cada carbono da dupla.</li><li>Carbono quiral tem quatro grupos diferentes.</li><li>Enantiômeros desviam a luz em sentidos opostos.</li><li>Mistura racêmica não desvia a luz.</li></ul><p><strong>Teste rápido:</strong> o 2-buteno tem isomeria cis-trans; o propeno, não.</p>`,
    questions: [
      {question:'A isomeria geométrica ocorre tipicamente em:',options:['alcanos lineares','alcenos com grupos diferentes na dupla','álcoois primários','éteres','aminas'],answer:1,explanation:'A dupla ligação impede a rotação e fixa os grupos no espaço.'},
      {question:'Para haver isomeria cis-trans, cada carbono da dupla deve ter:',options:['dois hidrogênios','dois grupos iguais','dois grupos diferentes','apenas um grupo','três grupos'],answer:2,explanation:'Com dois grupos iguais em um carbono não há duas disposições distintas.'},
      {question:'Um carbono quiral é aquele que se liga a:',options:['quatro grupos diferentes','quatro hidrogênios','três grupos','dois carbonos','um heteroátomo'],answer:0,explanation:'É o carbono assimétrico, com quatro ligações distintas.'},
      {question:'Enantiômeros desviam a luz polarizada:',options:['no mesmo sentido','em sentidos opostos','não desviam','só no ultravioleta','só em sólidos'],answer:1,explanation:'Um é dextrógiro e o outro levógiro.'},
      {question:'Uma mistura racêmica:',options:['desvia para a direita','desvia para a esquerda','não desvia a luz','tem apenas um enantiômero','é sempre sólida'],answer:2,explanation:'Os desvios iguais e opostos se anulam.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Reações Orgânicas': {
    intro: 'Reações orgânicas são transformações em que ligações se rompem e outras se formam. Reconhecer o tipo de reação ajuda a prever o produto.',
    article: `
      <section id="substituicao"><h2>Substituição</h2>
      <p>Um átomo ou grupo é trocado por outro, sem alterar a insaturação da molécula. É típica de alcanos e aromáticos.</p>
      <p>CH₄ + Cl₂ → CH₃Cl + HCl, sob luz ultravioleta. A luz quebra a molécula de cloro em radicais, que iniciam a reação em cadeia.</p>
      <p>Em aromáticos, a substituição também preserva o anel: benzeno + Br₂, com catalisador de ferro, produz bromobenzeno.</p>
      <figure class="visual-block"><figcaption>Quatro famílias de reações</figcaption><p>Substituição: troca de grupo</p><p>Adição: quebra da insaturação</p><p>Eliminação: formação de insaturação</p><p>Oxidação e redução: muda o número de oxidação</p></figure></section>
      <section id="adicao"><h2>Adição e eliminação</h2>
      <p>Na adição, uma ligação dupla ou tripla é rompida e dois grupos se ligam aos carbonos. Eteno + H₂, com níquel, produz etano; eteno + Br₂ produz 1,2-dibromoetano e descora a água de bromo.</p>
      <p>Na eliminação ocorre o caminho inverso: uma molécula pequena sai e forma-se uma insaturação. Etanol, com ácido sulfúrico e calor, produz eteno e água.</p>
      <p>Adição e eliminação competem: calor favorece a eliminação, e o excesso do reagente de adição favorece a adição.</p></section>
      <section id="redox"><h2>Oxidação e redução</h2>
      <p>A oxidação aumenta o número de oxidação do carbono. Álcoois primários oxidam a aldeídos e depois a ácidos carboxílicos; secundários, a cetonas; terciários resistem.</p>
      <p>O permanganato de potássio em meio ácido é oxidante enérgico e descora a solução, o que serve como teste. A redução segue o caminho oposto, com hidrogênio e catalisador.</p>
      <div class="lesson-note"><strong>Como identificar a família</strong><p>Se o número de átomos da molécula principal aumenta, é adição. Se diminui, é eliminação. Se fica igual e um grupo foi trocado, é substituição.</p></div></section>
      <section id="resolucao"><h2>Prevendo o produto</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Qual é o produto da oxidação do propan-2-ol com permanganato?</h3><ol><li>O propan-2-ol é um álcool secundário.</li><li>Álcoois secundários oxidam a cetonas.</li><li>O carbono funcional perde dois hidrogênios e forma C=O.</li><li>O produto é propanona, a acetona.</li></ol><p>Já o propan-1-ol, primário, iria a propanal e depois a ácido propanóico.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Substituição troca grupo; adição quebra insaturação; eliminação cria insaturação; oxidação aumenta o número de oxidação do carbono.</p></section>`,
    review: `<h2>Revisão · reações orgânicas</h2><ul><li>Substituição: CH₄ + Cl₂, com luz.</li><li>Adição: eteno + Br₂ descora a água de bromo.</li><li>Eliminação: etanol com ácido e calor forma eteno.</li><li>Álcool primário oxida a aldeído e a ácido.</li><li>Álcool secundário oxida a cetona.</li></ul><p><strong>Teste rápido:</strong> propan-2-ol com permanganato em meio ácido produz propanona.</p>`,
    questions: [
      {question:'A reação CH₄ + Cl₂ → CH₃Cl + HCl, sob luz, é de:',options:['adição','substituição','eliminação','oxidação','polimerização'],answer:1,explanation:'Um hidrogênio é trocado por cloro sem alterar a saturação.'},
      {question:'Eteno reagindo com bromo sofre:',options:['substituição','adição','eliminação','redução','hidrólise'],answer:1,explanation:'A dupla é rompida e dois átomos de bromo se ligam aos carbonos.'},
      {question:'A desidratação do etanol com ácido sulfúrico e calor produz:',options:['etano','eteno','etanal','éter dietílico','ácido etanoico'],answer:1,explanation:'É uma eliminação, que forma a insaturação do eteno.'},
      {question:'A oxidação de um álcool secundário produz:',options:['aldeído','ácido carboxílico','cetona','éter','éster'],answer:2,explanation:'O carbono funcional fica ligado a dois carbonos e forma C=O.'},
      {question:'O descoramento da água de bromo é usado como teste de:',options:['insaturação','acidez','quiralidade','aromaticidade','polaridade'],answer:0,explanation:'Alcenos e alcinos adicionam bromo e consomem a cor.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Reações de Combustão': {
    intro: 'Queimar um combustível é uma reação de oxidação rápida que libera energia. A conta por trás da chama envolve estequiometria e entalpia.',
    article: `
      <section id="completa"><h2>Combustão completa</h2>
      <p>Com oxigênio suficiente, o carbono vai a CO₂ e o hidrogênio vai a água. A reação é exotérmica e libera muita energia por mol.</p>
      <p>O metano queima assim: CH₄ + 2 O₂ → CO₂ + 2 H₂O. O etanol segue com C₂H₆O + 3 O₂ → 2 CO₂ + 3 H₂O.</p>
      <p>A chama azulada indica combustão completa; a amarela, rica em fuligem, indica falta de oxigênio.</p>
      <figure class="visual-block"><figcaption>Combustão do metano</figcaption><p>1 CH₄ + 2 O₂</p><p>→ 1 CO₂ + 2 H₂O</p><p>ΔH negativo: libera calor</p><p>Produtos: gás carbônico e vapor de água</p></figure></section>
      <section id="incompleta"><h2>Combustão incompleta</h2>
      <p>Com pouco oxigênio, forma-se monóxido de carbono e, em casos extremos, carbono na forma de fuligem.</p>
      <p>O CO é perigoso porque se liga à hemoglobina com afinidade muito maior que o oxigênio, bloqueando o transporte de O₂ no sangue.</p>
      <p>Por isso, equipamentos a gás precisam de ventilação. Em ambientes fechados, a combustão incompleta é uma causa silenciosa de intoxicação.</p>
      <div class="lesson-note"><strong>Eficiência energética</strong><p>A combustão incompleta libera menos energia por mol de combustível, porque parte da energia permanece nas ligações do CO. O desperdício aparece como economia perdida e poluição extra.</p></div></section>
      <section id="estequiometria"><h2>Calculando massas e volumes</h2>
      <p>Toda conta começa pela equação balanceada. A partir dela, convertem-se mols em massa, usando a massa molar, ou em volume de gás, nas condições dadas.</p>
      <p>Em condições ambientes, 1 mol de gás ocupa cerca de 24 L; nas CNTP, cerca de 22,4 L. O volume de CO₂ formado depende só da quantidade de combustível.</p></section>
      <section id="resolucao"><h2>Um número de CO₂ na prática</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Quanta massa de CO₂ vem de 46 g de etanol queimado completamente?</h3><ol><li>Massa molar do etanol, C₂H₆O: 46 g/mol, então 46 g são 1 mol.</li><li>A equação mostra 2 mols de CO₂ por mol de etanol.</li><li>Massa molar do CO₂: 44 g/mol.</li><li>2 × 44 = 88 g de CO₂.</li></ol><p>O mesmo raciocínio, com a densidade do etanol de 0,79 g/mL, permite estimar as emissões por litro de combustível.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Completa: CO₂ e H₂O. Incompleta: CO e fuligem. Toda previsão de massa ou volume parte da equação balanceada.</p></section>`,
    review: `<h2>Revisão · combustão</h2><ul><li>Completa produz CO₂ e água.</li><li>Incompleta produz CO e fuligem.</li><li>CO se liga à hemoglobina e impede o transporte de O₂.</li><li>1 mol de etanol gera 2 mols de CO₂.</li><li>Combustão é sempre exotérmica.</li></ul><p><strong>Teste rápido:</strong> 46 g de etanol queimado por completo produzem 88 g de CO₂.</p>`,
    questions: [
      {question:'Os produtos da combustão completa de um hidrocarboneto são:',options:['CO e H₂','CO₂ e H₂O','C e H₂','CO₂ e CO','H₂ e O₂'],answer:1,explanation:'Com oxigênio suficiente o carbono vai a CO₂ e o hidrogênio a água.'},
      {question:'A combustão incompleta é perigosa principalmente por produzir:',options:['CO₂','CO','O₃','SO₂','H₂'],answer:1,explanation:'O monóxido de carbono bloqueia o transporte de oxigênio no sangue.'},
      {question:'Na queima completa de 1 mol de metano, forma-se de CO₂:',options:['1 mol','2 mols','3 mols','4 mols','0,5 mol'],answer:0,explanation:'CH₄ tem um carbono e gera um mol de CO₂.'},
      {question:'A chama amarelada em um queimador indica:',options:['combustão completa','excesso de oxigênio','combustão incompleta','ausência de combustível','reação endotérmica'],answer:2,explanation:'A fuligem e a cor amarela apontam falta de oxigênio.'},
      {question:'A queima de combustíveis é uma reação:',options:['endotérmica','exotérmica','de substituição','de polimerização','de neutralização'],answer:1,explanation:'Libera calor para o ambiente.'}
    ]
  },
  'quimica::Química Orgânica e Polímeros::Sabão e Detergente': {
    intro: 'Limpar gordura com água parece impossível, porque óleo e água não se misturam. Sabões e detergentes resolvem o problema com uma molécula de duas caras.',
    article: `
      <section id="saponificacao"><h2>Da gordura ao sabão</h2>
      <p>O sabão nasce da hidrólise alcalina de gorduras e óleos, a saponificação. Um triglicerídeo reage com hidróxido de sódio e produz glicerol e sais de ácidos graxos.</p>
      <p>O sal de ácido graxo é o sabão. A parte carboxilada, COO⁻Na⁺, é iônica e se dissolve em água; a cadeia carbônica longa se dissolve em óleo.</p>
      <p>Essa matéria-prima é renovável, mas o sabão perde eficiência em água dura, porque os íons cálcio e magnésio formam sais insolúveis.</p>
      <figure class="visual-block"><figcaption>Ação do sabão</figcaption><p>Cauda apolar: dissolve a gordura</p><p>Cabeça polar: interage com a água</p><p>Micela: gotícula de óleo envolvida</p><p>A gotícula sai com a água de enxágue</p></figure></section>
      <section id="micela"><h2>Como a sujeira sai</h2>
      <p>As moléculas se organizam em micelas: as caudas apolares ficam voltadas para a gota de óleo e as cabeças polares, para a água.</p>
      <p>A gotícula fica isolada e carregada na superfície, o que impede que ela se junte de novo à roupa. O enxágue leva a micela embora.</p>
      <p>Essa é a razão de a agitação e a temperatura ajudarem: elas aumentam o contato e a formação de micelas.</p>
      <div class="lesson-note"><strong>Água dura</strong><p>Em regiões com muito cálcio e magnésio, o sabão forma um precipitado branco, a espuma some e o consumo de produto aumenta. Os detergentes sintéticos sofrem menos com isso.</p></div></section>
      <section id="detergente"><h2>Detergentes sintéticos</h2>
      <p>Os detergentes têm a mesma estrutura de duas caras, mas são derivados do petróleo, como os alquilbenzenossulfonatos.</p>
      <p>Eles funcionam em água dura e em meio ácido, por isso dominam a limpeza doméstica e industrial. A contrapartida é a origem fóssil e a espuma persistente.</p>
      <p>Detergentes com cadeia ramificada resistiam à degradação bacteriana e causavam espuma nos rios. A substituição por cadeias lineares, biodegradáveis, reduziu o problema.</p></section>
      <section id="resolucao"><h2>Comparando os dois</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que o sabão espuma pouco em água dura e o detergente espuma bem?</h3><ol><li>Água dura tem Ca²⁺ e Mg²⁺ em concentração alta.</li><li>O sabão forma sais de cálcio insolúveis e precipita.</li><li>Sem sabão livre, não há micelas nem espuma.</li><li>O detergente sintético tem cabeça sulfonada, que permanece solúvel com esses íons.</li></ol><p>A escolha do produto depende da água e do tipo de sujeira, não só do preço.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Sabão: saponificação de gordura com NaOH. Estrutura anfifílica forma micelas. Detergente funciona em água dura e pode ser biodegradável.</p></section>`,
    review: `<h2>Revisão · sabão e detergente</h2><ul><li>Saponificação: triglicerídeo + NaOH.</li><li>Produtos: glicerol e sal de ácido graxo.</li><li>Cauda apolar e cabeça polar formam micelas.</li><li>Água dura precipita o sabão.</li><li>Detergentes lineares são mais biodegradáveis.</li></ul><p><strong>Teste rápido:</strong> a micela envolve a gota de óleo e a mantém suspensa na água.</p>`,
    questions: [
      {question:'A saponificação é a reação entre um triglicerídeo e:',options:['ácido clorídrico','hidróxido de sódio','peróxido de hidrogênio','ácido sulfúrico','cloreto de sódio'],answer:1,explanation:'A hidrólise alcalina com NaOH produz glicerol e sabão.'},
      {question:'Na molécula de sabão, a parte que interage com a gordura é:',options:['a cabeça iônica','a cauda carbônica apolar','o sódio','o glicerol','a água'],answer:1,explanation:'A cadeia longa apolar se dissolve no óleo.'},
      {question:'A estrutura que envolve a gota de óleo é chamada de:',options:['micela','cristal','emulsão','suspensão','coloides'],answer:0,explanation:'As caudas apolares apontam para dentro da gotícula.'},
      {question:'Em água dura, o sabão perde eficiência porque:',options:['evapora','forma sais insolúveis com cálcio e magnésio','vira detergente','perde a cauda','reage com o oxigênio'],answer:1,explanation:'Os íons Ca²⁺ e Mg²⁺ precipitam o sabão.'},
      {question:'Detergentes com cadeia ramificada foram substituídos porque:',options:['custavam mais','eram pouco espumantes','não eram biodegradáveis','não limpavam','eram ácidos'],answer:2,explanation:'A cadeia ramificada resiste à degradação bacteriana e gera espuma nos rios.'}
    ]
  }
};
