// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const biologiaCitologia = {
  'biologia::Citologia, Metabolismo e Biologia Molecular::Água e Sais Minerais': {
    intro: 'A água é o meio onde a vida acontece, e os sais são os sinais elétricos que a mantêm funcionando. As propriedades da água explicam quase tudo na célula.',
    article: `
      <section id="propriedades"><h2>As propriedades da água</h2>
      <p>A molécula é polar: o oxigênio atrai os elétrons e fica parcialmente negativo, enquanto os hidrogênios ficam positivos.</p>
      <p>Essa polaridade gera pontes de hidrogênio entre moléculas, responsáveis pela coesão, pela adesão e pela alta tensão superficial.</p>
      <p>A água tem calor específico elevado e alto calor de vaporização. Isso estabiliza a temperatura dos organismos e permite resfriamento pela transpiração e pelo suor.</p>
      <figure class="visual-block"><figcaption>Por que a água é especial</figcaption><p>Solvente de substâncias polares</p><p>Alto calor específico</p><p>Coesão e tensão superficial</p><p>Densidade menor no estado sólido</p></figure></section>
      <section id="solvente"><h2>Solvente e transporte</h2>
      <p>Por ser polar, a água dissolve sais, açúcares e proteínas, mas não gorduras. Substâncias que se dissolvem são hidrofílicas; as que não se dissolvem, hidrofóbicas.</p>
      <p>No sangue, a água é o veículo de nutrientes e de excretas. Na seiva, transporta sais e açúcares produzidos na fotossíntese.</p>
      <p>O gelo flutua porque é menos denso que a água líquida. Essa camada superficial isola o fundo e permite a vida aquática em climas frios.</p>
      <div class="lesson-note"><strong>Osmose e água</strong><p>A água se move do meio menos concentrado em solutos para o mais concentrado. Esse movimento, a osmose, explica a turgescência das plantas e o risco de hemólise em células animais.</p></div></section>
      <section id="sais"><h2>Sais minerais e íons</h2>
      <p>Sais fornecem íons essenciais. O sódio e o potássio mantêm o potencial de membrana, base do impulso nervoso e da contração muscular.</p>
      <p>O cálcio participa da coagulação, da contração e da formação óssea. O ferro compõe a hemoglobina, e o iodo, os hormônios tireoidianos.</p>
      <p>Alguns sais são estruturais, como o fosfato de cálcio dos ossos; outros atuam como cofatores enzimáticos ou tampões do pH.</p></section>
      <section id="resolucao"><h2>Prevendo o efeito osmótico</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma hemácia é colocada em solução muito diluída de sal. O que acontece?</h3><ol><li>A solução externa tem menos soluto que o interior da célula.</li><li>É um meio hipotônico.</li><li>A água entra na célula por osmose.</li><li>A hemácia incha e pode romper, em hemólise.</li></ol><p>Em meio hipertônico ocorre o contrário: a água sai e a célula murcha. O soro fisiológico é isotônico justamente para evitar esses dois extremos.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Água: polar, alto calor específico, solvente de polares. Osmose vai do menos ao mais concentrado. Sais fornecem íons para nervos, ossos e enzimas.</p></section>`,
    review: `<h2>Revisão · água e sais</h2><ul><li>Polaridade gera pontes de hidrogênio.</li><li>Alto calor específico estabiliza a temperatura.</li><li>Água dissolve substâncias polares.</li><li>Gelo é menos denso que a água líquida.</li><li>Sódio e potássio mantêm o potencial de membrana.</li></ul><p><strong>Teste rápido:</strong> em meio hipotônico, a água entra na célula; em hipertônico, sai.</p>`,
    questions: [
      {question:'A propriedade da água que permite estabilizar a temperatura corporal é:',options:['baixa densidade','alto calor específico','polaridade nula','baixa coesão','ausência de pontes de hidrogênio'],answer:1,explanation:'É preciso muita energia para variar sua temperatura.'},
      {question:'A água é chamada de solvente universal porque:',options:['dissolve tudo','dissolve bem substâncias polares e iônicas','é ácida','tem massa baixa','evapora fácil'],answer:1,explanation:'A polaridade atrai íons e moléculas polares, não gorduras.'},
      {question:'O gelo flutua porque:',options:['é mais denso','é menos denso que a água líquida','é mais quente','não tem pontes de hidrogênio','perde massa'],answer:1,explanation:'A rede cristalina ocupa mais volume e reduz a densidade.'},
      {question:'Em uma solução hipertônica, uma célula animal:',options:['ganha água e incha','perde água e murcha','não se altera','rompe','divide-se'],answer:1,explanation:'Ocorre plasmólise, com saída de água por osmose.'},
      {question:'O íon ligado ao transporte de oxigênio na hemoglobina é o:',options:['sódio','ferro','cálcio','iodo','potássio'],answer:1,explanation:'O ferro no grupo heme liga reversivelmente o oxigênio.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Biomoléculas Orgânicas': {
    intro: 'Carboidratos, lipídios, proteínas e ácidos nucleicos são polímeros construídos por ligações específicas. A estrutura química explica a função.',
    article: `
      <section id="carboidratos"><h2>Carboidratos</h2>
      <p>Monossacarídeos como glicose, frutose e galactose têm fórmula geral C₆H₁₂O₆. Ligados por ligação glicosídica, formam dissacarídeos e polissacarídeos.</p>
      <p>Sacarose é glicose mais frutose; lactose é glicose mais galactose; maltose é glicose mais glicose.</p>
      <p>Amido e glicogênio são reservas; celulose e quitina são estruturais. A celulose tem ligações que as enzimas humanas não quebram, o que a torna fibra alimentar.</p>
      <figure class="visual-block"><figcaption>Ligações que constroem</figcaption><p>Glicosídica: entre açúcares</p><p>Peptídica: entre aminoácidos</p><p>Éster: em lipídios</p><p>Fosfodiéster: nos ácidos nucleicos</p></figure></section>
      <section id="lipidios"><h2>Lipídios</h2>
      <p>Triglicerídeos são glicerol ligado a três ácidos graxos por ligações éster. São a reserva energética mais compacta e servem de isolante térmico.</p>
      <p>Ácidos graxos saturados têm só ligações simples e são sólidos; insaturados têm duplas e são líquidos. As duplas impedem o empacotamento ordenado.</p>
      <p>Fosfolipídios têm cabeça polar e caudas apolares, o que os torna a molécula perfeita para a membrana. Esteroides, como o colesterol, têm estrutura de anéis.</p>
      <div class="lesson-note"><strong>Gordura trans</strong><p>É produzida por hidrogenação parcial de óleos. Apesar de insaturada, a geometria trans deixa a cadeia mais reta, o que eleva o risco cardiovascular.</p></div></section>
      <section id="proteinas"><h2>Proteínas e ácidos nucleicos</h2>
      <p>Aminoácidos têm grupo amina e carboxila e se unem por ligação peptídica, liberando água. A sequência de aminoácidos define a estrutura primária.</p>
      <p>Dobramentos formam a estrutura secundária, terciária e, em proteínas com várias cadeias, a quaternária. A forma determina a função.</p>
      <p>Nucleotídeos têm base nitrogenada, açúcar e fosfato, unidos por ligação fosfodiéster. O DNA tem desoxirribose e as bases A, T, C, G; o RNA, ribose e uracila no lugar da timina.</p></section>
      <section id="resolucao"><h2>Reconhecendo pela ligação</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma molécula é formada por glicerol e três ácidos graxos. Que classe é e qual a ligação?</h3><ol><li>Glicerol tem três hidroxilas disponíveis.</li><li>Cada ácido graxo se liga por uma carboxila.</li><li>A ligação entre álcool e ácido orgânico é éster.</li><li>A molécula é um triglicerídeo, do grupo dos lipídios.</li></ol><p>Reconhecer a ligação dispensa decorar listas: éster indica lipídio, peptídica indica proteína, glicosídica indica carboidrato.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Glicosídica une açúcares; peptídica, aminoácidos; éster, glicerol e ácidos graxos; fosfodiéster, nucleotídeos. Forma determina função.</p></section>`,
    review: `<h2>Revisão · biomoléculas</h2><ul><li>Amido e glicogênio são reserva; celulose é estrutural.</li><li>Triglicerídeo: glicerol e três ácidos graxos.</li><li>Insaturados são líquidos; saturados, sólidos.</li><li>Proteína: ligação peptídica.</li><li>DNA tem timina; RNA tem uracila.</li></ul><p><strong>Teste rápido:</strong> glicerol com três ácidos graxos forma triglicerídeo por ligações éster.</p>`,
    questions: [
      {question:'A ligação que une dois aminoácidos é a:',options:['glicosídica','peptídica','éster','fosfodiéster','iônica'],answer:1,explanation:'Forma-se entre a carboxila de um e a amina de outro.'},
      {question:'A celulose não é digerida por humanos porque:',options:['não tem glicose','nossa enzima não quebra sua ligação glicosídica específica','é tóxica','é lipídio','não é polímero'],answer:1,explanation:'Falta a celulase capaz de hidrolisar esse tipo de ligação.'},
      {question:'Os ácidos graxos insaturados são geralmente líquidos porque:',options:['têm menos carbono','as duplas impedem o empacotamento ordenado','têm mais hidrogênio','não têm glicerol','são polares'],answer:1,explanation:'A geometria das duplas reduz a organização da cadeia.'},
      {question:'A diferença entre DNA e RNA inclui:',options:['apenas o tamanho','açúcar e base uracila no lugar da timina','ausência de fosfato no RNA','ausência de bases no DNA','o DNA é proteína'],answer:1,explanation:'DNA tem desoxirribose e timina; RNA tem ribose e uracila.'},
      {question:'O fosfolipídio é adequado à membrana porque:',options:['é totalmente apolar','tem cabeça polar e caudas apolares','é proteína','não tem carbono','é solúvel em água em qualquer forma'],answer:1,explanation:'A natureza anfifílica permite formar a bicamada.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Organização Celular': {
    intro: 'A célula tem regiões com funções distintas: membrana, citoplasma e núcleo. Comparar células animais, vegetais e bacterianas revela o essencial de cada tipo.',
    article: `
      <section id="regioes"><h2>As três regiões básicas</h2>
      <p>A membrana plasmática delimita a célula e controla o que entra e sai. O citoplasma abriga as organelas e o citosol. O núcleo guarda o material genético.</p>
      <p>Na célula eucarionte, o núcleo é envolvido pela carioteca, com poros que permitem troca de moléculas com o citoplasma.</p>
      <p>Fora da membrana, muitas células têm parede celular: celulose nas plantas, quitina nos fungos, peptideoglicano nas bactérias.</p>
      <figure class="visual-block"><figcaption>Comparando células</figcaption><p>Animal: sem parede, com centríolos</p><p>Vegetal: parede de celulose e cloroplastos</p><p>Vegetal: vacúolo grande</p><p>Bacteriana: sem núcleo, com nucleoide</p></figure></section>
      <section id="vegetal"><h2>Animal e vegetal</h2>
      <p>A célula vegetal tem parede celulósica, cloroplastos e um vacúolo central grande que mantém a turgescência.</p>
      <p>A célula animal não tem parede nem cloroplastos, mas possui centríolos e lisossomos bem desenvolvidos.</p>
      <p>Ambas têm membrana, núcleo, mitocôndrias, retículo e complexo golgiense. A presença de cloroplasto não significa que toda planta seja autótrofa em todas as células: raízes não fazem fotossíntese.</p>
      <div class="lesson-note"><strong>Glicocálix</strong><p>Na superfície externa da membrana animal há carboidratos ligados a proteínas e lipídios. Eles participam do reconhecimento celular, da adesão e da proteção.</p></div></section>
      <section id="especializacao"><h2>Forma segue função</h2>
      <p>Células especializadas perdem algumas capacidades e ganham outras. O neurônio tem prolongamentos para conduzir impulso; a hemácia perde o núcleo para carregar mais hemoglobina.</p>
      <p>Células musculares têm muitas mitocôndrias, e células do pâncreas têm retículo bem desenvolvido para produzir e secretar hormônios.</p>
      <p>Essa especialização vem da expressão diferencial de genes: todas as células têm o mesmo DNA, mas usam partes diferentes dele.</p></section>
      <section id="resolucao"><h2>Identificando uma célula</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma célula tem parede de celulose, cloroplasto e vacúolo central. Que tipo é?</h3><ol><li>Parede de celulose indica célula vegetal.</li><li>Cloroplasto confirma capacidade fotossintética.</li><li>Vacúolo central grande é típico de vegetais.</li><li>Conclusão: célula vegetal, provavelmente de folha.</li></ol><p>A combinação de características é mais confiável que um único indício isolado.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Membrana, citoplasma e núcleo. Vegetal: parede de celulose, cloroplasto e vacúolo grande. Animal: centríolos e lisossomos.</p></section>`,
    review: `<h2>Revisão · organização celular</h2><ul><li>Membrana delimita e seleciona.</li><li>Citoplasma abriga organelas.</li><li>Núcleo guarda o DNA, com poros na carioteca.</li><li>Vegetal: parede de celulose e cloroplasto.</li><li>Animal: centríolos, sem parede.</li></ul><p><strong>Teste rápido:</strong> parede de celulose com cloroplasto indica célula vegetal.</p>`,
    questions: [
      {question:'A parede celular das plantas é formada principalmente por:',options:['quitina','celulose','peptideoglicano','proteína','lipídio'],answer:1,explanation:'A celulose é o polímero estrutural da parede vegetal.'},
      {question:'Estrutura presente em células animais e ausente nas vegetais superiores:',options:['mitocôndria','centríolo','retículo endoplasmático','núcleo','membrana'],answer:1,explanation:'Os centríolos organizam o fuso em células animais.'},
      {question:'O vacúolo central da célula vegetal contribui para:',options:['fotossíntese','turgescência e armazenamento','síntese de proteínas','divisão celular','respiração'],answer:1,explanation:'Ele acumula água e solutos, mantendo a pressão interna.'},
      {question:'Células especializadas diferem porque:',options:['têm DNAs diferentes','expressam genes diferentes','perdem a membrana','não têm núcleo','não se dividem'],answer:1,explanation:'O genoma é o mesmo; muda a parte usada em cada tecido.'},
      {question:'O glicocálix participa principalmente de:',options:['respiração','reconhecimento e adesão celular','fotossíntese','divisão','transcrição'],answer:1,explanation:'Os carboidratos superficiais identificam e aderem células.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Membrana Plasmática e Transportes Celulares': {
    intro: 'A membrana não é uma parede inerte: é uma fronteira viva, que decide o que passa e como passa.',
    article: `
      <section id="mosaico"><h2>Modelo do mosaico fluido</h2>
      <p>A membrana é uma bicamada de fosfolipídios com proteínas mergulhadas ou atravessando-a. Os lipídios se movem lateralmente, o que dá fluidez.</p>
      <p>O colesterol, presente em células animais, ajusta a fluidez: reduz a mobilidade em temperaturas altas e evita o endurecimento no frio.</p>
      <p>Proteínas de membrana atuam como canais, bombas, receptores e enzimas. A glicoproteína participa do reconhecimento celular.</p>
      <figure class="visual-block"><figcaption>Tipos de transporte</figcaption><p>Difusão simples: sem proteína, sem gasto</p><p>Difusão facilitada: com proteína, sem gasto</p><p>Transporte ativo: com proteína e ATP</p><p>Endocitose e exocitose: vesículas</p></figure></section>
      <section id="passivo"><h2>Transporte passivo</h2>
      <p>Na difusão simples, moléculas pequenas e apolares atravessam a bicamada a favor do gradiente, como O₂ e CO₂.</p>
      <p>Na difusão facilitada, a substância entra por uma proteína transportadora, também sem gasto de energia. A glicose usa esse caminho.</p>
      <p>A osmose é a passagem de água pela membrana, do meio menos concentrado em solutos para o mais concentrado. Aquaporinas aceleram esse fluxo.</p>
      <div class="lesson-note"><strong>Meios e destino da célula</strong><p>Em meio isotônico, o fluxo de entrada e saída se equilibra. Em hipotônico, a célula ganha água. Em hipertônico, perde. A planta murcha no segundo caso; a hemácia rompe no primeiro.</p></div></section>
      <section id="ativo"><h2>Transporte ativo</h2>
      <p>Quando é preciso movimentar soluto contra o gradiente, a célula gasta ATP. A bomba de sódio e potássio retira três Na⁺ e coloca dois K⁺ por ciclo.</p>
      <p>Esse desequilíbrio mantém o interior negativo, condição necessária ao impulso nervoso e à contração muscular.</p>
      <p>Macromoléculas entram por endocitose, em vesículas, e saem por exocitose. Fagocitose e pinocitose são formas de endocitose.</p></section>
      <section id="resolucao"><h2>Explicando um caso</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que o inchaço celular diminui quando se aplica ATP na bomba de sódio e potássio?</h3><ol><li>A célula acumula Na⁺ internamente sem a bomba ativa.</li><li>O aumento de soluto interno atrai água por osmose.</li><li>Com ATP, a bomba retira Na⁺ e reduz a pressão osmótica interna.</li><li>A água volta a sair e o volume se normaliza.</li></ol><p>Isso mostra que o transporte ativo também regula o volume celular, não só a composição iônica.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Mosaico fluido: lipídios, proteínas e colesterol. Passivo a favor do gradiente; ativo contra, com ATP. Endocitose e exocitose usam vesículas.</p></section>`,
    review: `<h2>Revisão · membrana e transportes</h2><ul><li>Bicamada de fosfolipídios com proteínas.</li><li>Colesterol ajusta a fluidez.</li><li>Difusão simples e facilitada não gastam ATP.</li><li>Bomba de Na⁺/K⁺ gasta ATP e mantém o potencial.</li><li>Endocitose e exocitose transportam macromoléculas.</li></ul><p><strong>Teste rápido:</strong> a bomba de sódio e potássio retira três Na⁺ e coloca dois K⁺ por ciclo.</p>`,
    questions: [
      {question:'O modelo da membrana que descreve lipídios em movimento com proteínas é o do:',options:['sanduíche','mosaico fluido','unidade membranosa rígida','poro único','cristal líquido imóvel'],answer:1,explanation:'A fluidez lateral dos lipídios caracteriza o mosaico fluido.'},
      {question:'A difusão facilitada difere da difusão simples por:',options:['gastar ATP','usar proteína transportadora','ocorrer contra o gradiente','ser exclusiva de água','só ocorrer em plantas'],answer:1,explanation:'O transporte é mediado por proteína, mas sem gasto de energia.'},
      {question:'A bomba de sódio e potássio é um exemplo de:',options:['difusão simples','osmose','transporte ativo','fagocitose','exocitose'],answer:2,explanation:'Move íons contra o gradiente, consumindo ATP.'},
      {question:'O colesterol na membrana animal atua:',options:['como canal de água','ajustando a fluidez','como receptor hormonal','produzindo ATP','armazenando DNA'],answer:1,explanation:'Ele modera a fluidez em temperaturas altas e baixas.'},
      {question:'A entrada de uma bactéria por um macrófago ocorre por:',options:['difusão simples','fagocitose','transporte ativo de íons','osmose','difusão facilitada'],answer:1,explanation:'A fagocitose é uma forma de endocitose de partículas grandes.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Citoplasma e Organelas': {
    intro: 'Dentro da célula, cada organela tem uma tarefa. Conhecer o papel de cada uma é entender como a célula produz, transporta e recicla.',
    article: `
      <section id="energia"><h2>Mitocôndrias e cloroplastos</h2>
      <p>A mitocôndria produz ATP pela respiração celular. Sua membrana interna forma cristas, que aumentam a área para as reações.</p>
      <p>O cloroplasto realiza fotossíntese e contém clorofila nos tilacoides. Ambos têm DNA próprio e ribossomos, o que sustenta a teoria endossimbiótica.</p>
      <p>Segundo essa teoria, mitocôndrias e cloroplastos descendem de bactérias que foram englobadas por uma célula ancestral e passaram a viver em simbiose.</p>
      <figure class="visual-block"><figcaption>Organelas e funções</figcaption><p>Mitocôndria: ATP</p><p>Cloroplasto: fotossíntese</p><p>Retículo e Golgi: síntese e transporte</p><p>Lisossomo: digestão intracelular</p></figure></section>
      <section id="secrecao"><h2>Retículo, Golgi e vesículas</h2>
      <p>O retículo endoplasmático rugoso, com ribossomos, sintetiza proteínas. O liso produz lipídios e desintoxica substâncias.</p>
      <p>O complexo golgiense recebe, modifica e empacota proteínas em vesículas de secreção. É a central de distribuição da célula.</p>
      <p>Lisossomos contêm enzimas digestivas em pH ácido e digerem material englobado ou organelas velhas. Peroxissomos degradam peróxido, substância tóxica.</p>
      <div class="lesson-note"><strong>Ribossomos não são membranosos</strong><p>Podem estar livres no citosol ou aderidos ao retículo. São os únicos capazes de traduzir o RNA mensageiro em proteína e existem também em procariontes.</p></div></section>
      <section id="estrutura"><h2>Citoesqueleto e vacúolos</h2>
      <p>Microtúbulos, microfilamentos e filamentos intermediários formam o citoesqueleto, que sustenta a forma, permite movimento e organiza o transporte interno.</p>
      <p>O vacúolo vegetal armazena água, íons e pigmentos. Vacúolos menores em células animais participam da digestão e da osmorregulação.</p>
      <p>Centríolos organizam o fuso mitótico nas células animais e em alguns protistas.</p></section>
      <section id="resolucao"><h2>Ligando organela e função</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma célula produz grande quantidade de enzimas digestivas para secreção. Que organelas são abundantes?</h3><ol><li>A produção de proteína ocorre no retículo rugoso, com ribossomos.</li><li>A modificação e o empacotamento ocorrem no complexo golgiense.</li><li>A secreção sai por exocitose, via vesículas.</li><li>Mitocôndrias também são numerosas para fornecer ATP.</li></ol><p>Células de secreção mostram retículo e Golgi bem desenvolvidos, um padrão útil para diagnosticar tecidos ao microscópio.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Mitocôndria faz ATP; cloroplasto faz fotossíntese; retículo e Golgi produzem e distribuem; lisossomo digere. Todos têm funções complementares.</p></section>`,
    review: `<h2>Revisão · citoplasma e organelas</h2><ul><li>Mitocôndria: respiração e ATP.</li><li>Cloroplasto: fotossíntese, com clorofila.</li><li>Rugoso: proteínas; liso: lipídios.</li><li>Golgi: modifica e empacota.</li><li>Lisossomo: digestão intracelular.</li></ul><p><strong>Teste rápido:</strong> célula secretora tem retículo rugoso e Golgi bem desenvolvidos.</p>`,
    questions: [
      {question:'A organela responsável pela produção de ATP é a:',options:['lisossomo','mitocôndria','cloroplasto apenas','ribossomo','vacúolo'],answer:1,explanation:'A cadeia respiratória ocorre na membrana interna da mitocôndria.'},
      {question:'O complexo golgiense atua principalmente em:',options:['digestão','modificar e empacotar proteínas','síntese de ATP','replicação do DNA','fotossíntese'],answer:1,explanation:'É a central de distribuição de vesículas da célula.'},
      {question:'A teoria endossimbiótica é apoiada pelo fato de mitocôndrias e cloroplastos:',options:['não terem membrana','terem DNA próprio e ribossomos','serem do mesmo tamanho','fazerem fotossíntese os dois','não se dividirem'],answer:1,explanation:'Esses traços indicam origem bacteriana por endossimbiose.'},
      {question:'Os lisossomos contêm enzimas que atuam em pH:',options:['neutro','ácido','básico','alcalino forte','variável sem padrão'],answer:1,explanation:'Bombas de prótons acidificam o interior do lisossomo.'},
      {question:'O retículo endoplasmático liso está relacionado a:',options:['síntese de proteínas','síntese de lipídios e desintoxicação','digestão de bactérias','duplicação do DNA','transporte de elétrons'],answer:1,explanation:'Ele não tem ribossomos e atua em lipídios e detoxificação.'}
    ]
  },
  'biologia::Citologia, Metabolismo e Biologia Molecular::Núcleo Celular': {
    intro: 'O núcleo guarda o DNA e controla quais genes são usados. É o centro de comando da célula eucarionte.',
    article: `
      <section id="estrutura"><h2>Carioteca e nucléolo</h2>
      <p>O núcleo é delimitado por uma dupla membrana, a carioteca, perfurada por poros que permitem a passagem de RNA e proteínas.</p>
      <p>No interior há a cromatina, DNA associado a proteínas histonas, e o nucléolo, região de montagem dos ribossomos.</p>
      <p>O nucléolo é mais visível em células que produzem muita proteína, justamente por precisarem de mais ribossomos.</p>
      <figure class="visual-block"><figcaption>Anatomia do núcleo</figcaption><p>Carioteca com poros</p><p>Cromatina: DNA e histonas</p><p>Nucléolo: montagem de ribossomos</p><p>Nucleoplasma</p></figure></section>
      <section id="cromatina"><h2>Da cromatina ao cromossomo</h2>
      <p>Durante a interfase, o DNA fica descondensado, na forma de cromatina, permitindo que os genes sejam lidos.</p>
      <p>Na divisão celular, a cromatina se condensa em cromossomos visíveis ao microscópio, o que facilita a separação sem perda de material.</p>
      <p>Cada cromossomo tem uma região central, o centrômero, e duas cópias iguais, as cromátides-irmãs, unidas após a replicação.</p>
      <div class="lesson-note"><strong>Ploidia</strong><p>Células haploides têm um conjunto de cromossomos, simbolizado por n; diploides têm dois, 2n. O humano é 2n = 46, com 23 pares.</p></div></section>
      <section id="controle"><h2>Controle da expressão gênica</h2>
      <p>Nem todo gene é lido em toda célula. A seleção depende de sinais internos e externos e de proteínas reguladoras.</p>
      <p>É por isso que uma célula de fígado e uma de músculo, com o mesmo DNA, têm formas e funções tão diferentes.</p>
      <p>Alterações nesse controle levam a doenças: a ativação indevida de genes de crescimento está ligada a tumores.</p></section>
      <section id="resolucao"><h2>Interpretando números</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma célula humana em G1 tem 46 cromossomos. Quantas cromátides após a fase S?</h3><ol><li>Em G1, cada cromossomo tem uma cromátide.</li><li>Na fase S, o DNA é replicado.</li><li>Cada cromossomo passa a ter duas cromátides-irmãs.</li><li>O número de cromossomos continua 46, com 92 cromátides.</li></ol><p>Confundir cromossomo com cromátide é o erro mais comum: replicar não dobra a contagem de cromossomos.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Carioteca com poros, cromatina, nucléolo. Cromatina condensada forma cromossomos. Ploidia: n e 2n. O núcleo controla a expressão gênica.</p></section>`,
    review: `<h2>Revisão · núcleo celular</h2><ul><li>Carioteca é dupla, com poros.</li><li>Nucléolo monta os ribossomos.</li><li>Cromatina é DNA com histonas.</li><li>2n = 46 no humano.</li><li>Após a fase S, 46 cromossomos e 92 cromátides.</li></ul><p><strong>Teste rápido:</strong> replicar o DNA não aumenta o número de cromossomos, e sim de cromátides.</p>`,
    questions: [
      {question:'A estrutura que delimita o núcleo é a:',options:['carioteca','parede celular','membrana celulósica','glicocálix','tonoplasto'],answer:0,explanation:'É uma dupla membrana com poros.'},
      {question:'O nucléolo está relacionado à:',options:['respiração','montagem dos ribossomos','digestão','fotossíntese','síntese de lipídios'],answer:1,explanation:'Nele são produzidos os componentes do ribossomo.'},
      {question:'Cromatina é:',options:['DNA associado a histonas','uma organela','lipídio de membrana','ácido nucleico simples sem proteína','fibra proteica'],answer:0,explanation:'É a forma descondensada do DNA na interfase.'},
      {question:'Após a fase S, uma célula humana 2n=46 apresenta:',options:['92 cromossomos e 46 cromátides','46 cromossomos e 92 cromátides','23 cromossomos','92 cromossomos e 92 cromátides','46 cromossomos e 46 cromátides'],answer:1,explanation:'O DNA duplica, mas a contagem de cromossomos não muda.'},
      {question:'Células com mesmo DNA podem ter funções diferentes porque:',options:['perdem genes','expressam genes diferentes','mudam de espécie','não têm núcleo','trocam DNA entre si'],answer:1,explanation:'A expressão diferencial define a especialização.'}
    ]
  }
};
