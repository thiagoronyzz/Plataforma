// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const quimicaAmbiental = {
  'quimica::Química Ambiental::Chuva Ácida': {
    intro: 'A chuva naturalmente é levemente ácida. Quando o pH cai demais por causa da poluição, ela passa a corroer pedra, metais e vida aquática.',
    article: `
      <section id="origem"><h2>De onde vêm os ácidos</h2>
      <p>Óxidos de enxofre e de nitrogênio, liberados na queima de combustíveis fósseis, reagem com a água da atmosfera e formam ácido sulfúrico e ácido nítrico.</p>
      <p>O SO₂ vem sobretudo de termelétricas e siderúrgicas que queimam carvão com enxofre. Os NOx vêm dos motores a combustão, onde o nitrogênio do ar reage com o oxigênio em alta temperatura.</p>
      <p>A chuva comum tem pH próximo de 5,6, por causa do CO₂ dissolvido. Chuva ácida é a que apresenta pH abaixo de 5, em geral entre 4 e 4,5.</p>
      <figure class="visual-block"><figcaption>Formação da chuva ácida</figcaption><p>SO₂ + H₂O → H₂SO₃</p><p>SO₃ + H₂O → H₂SO₄</p><p>NO₂ + H₂O → HNO₃ + HNO₂</p><p>pH abaixo de 5,0</p></figure></section>
      <section id="efeitos"><h2>Efeitos nos materiais e na vida</h2>
      <p>O ácido ataca calcário e mármore, corroendo monumentos e fachadas. Também acelera a corrosão de estruturas metálicas e de redes elétricas.</p>
      <p>Em lagos, a acidez mata peixes e anfíbios e libera alumínio do solo, que é tóxico para as brânquias. Nas florestas, lavar nutrientes do solo enfraquece as árvores.</p>
      <p>A água potável também sofre: a acidez favorece a dissolução de metais pesados das tubulações.</p>
      <div class="lesson-note"><strong>Por que o pH importa</strong><p>A escala é logarítmica: cair de 5,6 para 4,6 significa dez vezes mais íons H⁺. Pequenas diferenças de pH escondem mudanças grandes na concentração.</p></div></section>
      <section id="controle"><h2>Como reduzir</h2>
      <p>A medida mais eficaz é reduzir a emissão na origem: queimar combustível com menos enxofre, usar filtros e dessulfurização nos gases de chaminé.</p>
      <p>Catalisadores nos automóveis convertem NOx em N₂ e O₂. Fontes renováveis de energia eliminam a etapa de queima.</p>
      <p>Em lagos já acidificados, a calagem com calcário neutraliza parte da acidez, mas é paliativo.</p></section>
      <section id="resolucao"><h2>Comparando acidez</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma chuva tem pH 4,0 e outra tem pH 6,0. Quantas vezes uma é mais ácida?</h3><ol><li>pH é o negativo do logaritmo da concentração de H⁺.</li><li>A diferença entre os dois valores é de 2 unidades.</li><li>Cada unidade corresponde a fator 10.</li><li>10² = 100 vezes mais íons H⁺ na chuva de pH 4,0.</li></ol><p>Por isso uma chuva de pH 4 causa danos muito maiores do que sugere a diferença numérica de apenas dois pontos.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>SO₂ e NOx formam ácidos na atmosfera. pH natural da chuva é cerca de 5,6. Controle se faz reduzindo emissões e com catalisadores.</p></section>`,
    review: `<h2>Revisão · chuva ácida</h2><ul><li>SO₂ gera H₂SO₄; NOx geram HNO₃.</li><li>Chuva natural tem pH perto de 5,6.</li><li>pH abaixo de 5 indica chuva ácida.</li><li>Corrói calcário e libera alumínio no solo.</li><li>Cada unidade de pH é fator 10 em H⁺.</li></ul><p><strong>Teste rápido:</strong> pH 4 é cem vezes mais ácido que pH 6.</p>`,
    questions: [
      {question:'O principal gás associado à formação do ácido sulfúrico na atmosfera é:',options:['CO₂','SO₂','CH₄','O₃','N₂'],answer:1,explanation:'O SO₂ se oxida a SO₃, que com água forma H₂SO₄.'},
      {question:'A chuva natural é levemente ácida por causa da dissolução de:',options:['oxigênio','nitrogênio','dióxido de carbono','hélio','argônio'],answer:2,explanation:'O CO₂ forma ácido carbônico fraco e leva o pH a cerca de 5,6.'},
      {question:'Uma chuva de pH 4,0 em relação a uma de pH 5,0 tem concentração de H⁺:',options:['igual','10 vezes maior','10 vezes menor','2 vezes maior','100 vezes maior'],answer:1,explanation:'Uma unidade de pH equivale a fator 10.'},
      {question:'Um efeito da chuva ácida sobre lagos é:',options:['aumento da alcalinidade','morte de peixes e liberação de alumínio','aumento do oxigênio dissolvido','redução da temperatura','aumento do pH'],answer:1,explanation:'A acidez é tóxica e o alumínio liberado ataca as brânquias.'},
      {question:'O catalisador automotivo atua convertendo NOx em:',options:['HNO₃','N₂ e O₂','NO','NH₃','O₃'],answer:1,explanation:'Ele reduz os óxidos de nitrogênio a gás nitrogênio.'}
    ]
  },
  'quimica::Química Ambiental::Efeito Estufa e Aquecimento Global': {
    intro: 'O efeito estufa mantém a Terra habitável. O problema é o reforço causado pela emissão de gases que retêm calor por muito tempo.',
    article: `
      <section id="mecanismo"><h2>Como a estufa funciona</h2>
      <p>A superfície absorve radiação solar e devolve energia na forma de radiação infravermelha. Gases como CO₂, CH₄, N₂O e vapor de água absorvem parte dessa radiação e a reemitem em todas as direções.</p>
      <p>Parte volta para a superfície e eleva a temperatura média. Sem esse efeito natural, a temperatura média seria cerca de 18 °C abaixo de zero.</p>
      <p>O problema é o aumento da concentração desses gases pela ação humana, que intensifica o balanço e desloca o equilíbrio térmico.</p>
      <figure class="visual-block"><figcaption>Balanço de energia</figcaption><p>Luz solar entra</p><p>Superfície aquece e emite infravermelho</p><p>Gases estufa absorvem e reemitem</p><p>Parte do calor retorna à superfície</p></figure></section>
      <section id="gases"><h2>Os gases e seus potenciais</h2>
      <p>O CO₂ responde pela maior parte do forçamento por causa do volume emitido. O CH₄ tem potencial de aquecimento muito maior por molécula, embora permaneça menos tempo na atmosfera.</p>
      <p>O N₂O, ligado a fertilizantes e pecuária, tem potencial alto e vida longa. Os CFCs também são gases estufa potentes, além de destruírem o ozônio.</p>
      <p>Comparar gases exige considerar dois fatores: o potencial de aquecimento e o tempo de residência na atmosfera.</p>
      <div class="lesson-note"><strong>Estufa não é buraco na camada de ozônio</strong><p>São problemas diferentes. A estufa trata da retenção de calor; o ozônio, da filtragem de radiação ultravioleta. Os gases responsáveis e os efeitos não coincidem.</p></div></section>
      <section id="evidencias"><h2>Evidências e consequências</h2>
      <p>Séries de temperatura, degelo de geleiras, elevação do nível do mar e acidificação dos oceanos formam um conjunto coerente de observações.</p>
      <p>A acidificação ocorre porque o CO₂ dissolvido forma ácido carbônico e reduz o pH da água, prejudicando corais e organismos com conchas.</p>
      <p>Eventos extremos, como secas e chuvas intensas, ficam mais frequentes porque a atmosfera mais quente retém mais vapor de água.</p></section>
      <section id="resolucao"><h2>Lendo um gráfico de emissões</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um país emite 10 t de CO₂ e 0,5 t de CH₄ por habitante. Qual o total em CO₂ equivalente, se o CH₄ vale 28?</h3><ol><li>Converta o metano: 0,5 × 28 = 14 t de CO₂ equivalente.</li><li>Some com o CO₂: 10 + 14 = 24 t.</li><li>O metano responde por mais da metade do total, apesar da massa menor.</li></ol><p>É por isso que reduzir vazamentos de metano tem efeito rápido: menos massa, muito mais impacto por tonelada.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Gases estufa absorvem infravermelho. Potencial e tempo de residência definem o impacto. CO₂ equivalente permite somar gases diferentes.</p></section>`,
    review: `<h2>Revisão · efeito estufa</h2><ul><li>Gases estufa absorvem radiação infravermelha.</li><li>Sem o efeito natural, a Terra seria muito mais fria.</li><li>CH₄ tem potencial maior que o CO₂.</li><li>CO₂ dissolvido acidifica oceanos.</li><li>CO₂ equivalente soma gases diferentes.</li></ul><p><strong>Teste rápido:</strong> 0,5 t de CH₄ equivale a 14 t de CO₂ com potencial 28.</p>`,
    questions: [
      {question:'Os gases estufa absorvem principalmente radiação:',options:['ultravioleta','visível','infravermelha','gama','de rádio'],answer:2,explanation:'A superfície emite no infravermelho, e esses gases absorvem nessa faixa.'},
      {question:'Sem o efeito estufa natural, a temperatura média da Terra seria:',options:['maior','muito menor','igual','variável sem padrão','impossível de estimar'],answer:1,explanation:'Cerca de 18 °C mais baixa, o que inviabilizaria a vida como a conhecemos.'},
      {question:'O potencial de aquecimento do metano, comparado ao CO₂, é:',options:['menor','igual','muito maior','nulo','negativo'],answer:2,explanation:'Por molécula, o CH₄ retém muito mais calor, embora dure menos na atmosfera.'},
      {question:'A acidificação dos oceanos está ligada à dissolução de:',options:['O₂','N₂','CO₂','CH₄','SO₂'],answer:2,explanation:'O CO₂ forma ácido carbônico e reduz o pH da água.'},
      {question:'Efeito estufa e destruição do ozônio são:',options:['o mesmo problema','problemas distintos','causados pelo mesmo gás apenas','ambos ligados ao oxigênio','ambos naturais apenas'],answer:1,explanation:'Um trata da retenção de calor, o outro da filtragem de ultravioleta.'}
    ]
  },
  'quimica::Química Ambiental::Camada de Ozônio': {
    intro: 'Uma fina faixa de ozônio na estratosfera filtra a radiação ultravioleta. Sua destruição por compostos sintéticos mostrou que a cooperação internacional funciona.',
    article: `
      <section id="funcao"><h2>O escudo de ozônio</h2>
      <p>Entre 15 e 35 km de altitude, o ozônio absorve a maior parte da radiação ultravioleta do tipo B, que danifica o DNA e causa câncer de pele.</p>
      <p>O ozônio é formado quando a radiação ultravioleta quebra moléculas de O₂ e os átomos livres se combinam com outras moléculas de oxigênio.</p>
      <p>Na troposfera, perto do solo, o mesmo gás é poluente: participa do smog fotoquímico e irrita as vias respiratórias.</p>
      <figure class="visual-block"><figcaption>Ozônio: duas faces</figcaption><p>Estratosfera: protege</p><p>Troposfera: polui</p><p>Formação: O₂ + UV → 2 O</p><p>O + O₂ → O₃</p></figure></section>
      <section id="destruicao"><h2>Como o cloro destrói</h2>
      <p>Os CFCs, usados em geladeiras e aerossóis, sobem intactos até a estratosfera. Lá a radiação ultravioleta quebra a molécula e libera um átomo de cloro.</p>
      <p>Um único átomo de cloro pode destruir milhares de moléculas de ozônio em cadeia, porque ele se regenera ao fim de cada ciclo.</p>
      <p>O bromo, presente nos halons usados em extintores, tem efeito ainda mais intenso por átomo.</p>
      <div class="lesson-note"><strong>O buraco da Antártida</strong><p>O frio extremo favorece nuvens estratosféricas que convertem formas inertes de cloro em formas reativas. Na primavera antártica, a destruição se acelera e abre o buraco.</p></div></section>
      <section id="protocolo"><h2>O Protocolo de Montreal</h2>
      <p>Assinado em 1987, o acordo restringiu a produção de CFCs e halons. A concentração dessas substâncias vem caindo e a camada dá sinais de recuperação.</p>
      <p>Os substitutos, como os hidroclorofluorcarbonos, ainda continham cloro. Depois vieram os hidrofluorcarbonos, que não destroem ozônio, mas são gases estufa potentes.</p>
      <p>A lição é clara: substâncias muito estáveis na baixa atmosfera são justamente as que chegam à estratosfera e causam dano.</p></section>
      <section id="resolucao"><h2>Raciocinando com a cadeia</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Por que 1 kg de CFC pode destruir muito mais que 1 kg de ozônio?</h3><ol><li>A molécula de CFC libera um átomo de cloro na estratosfera.</li><li>O cloro reage com O₃ e forma ClO e O₂.</li><li>O ClO reage com oxigênio atômico e devolve o cloro livre.</li><li>O ciclo recomeça, destruindo milhares de moléculas por átomo.</li></ol><p>É uma reação em cadeia catalisada. Por isso a proibição da fonte é mais eficaz do que tentar repor ozônio.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Ozônio estratosférico protege; troposférico polui. CFCs liberam cloro e destroem em cadeia. Montreal foi eficaz por atacar a origem.</p></section>`,
    review: `<h2>Revisão · camada de ozônio</h2><ul><li>Ozônio na estratosfera filtra radiação UV-B.</li><li>No solo, o ozônio é poluente.</li><li>CFCs liberam cloro e destroem em cadeia.</li><li>Bromo é ainda mais agressivo.</li><li>Protocolo de Montreal restringiu CFCs.</li></ul><p><strong>Teste rápido:</strong> um átomo de cloro destrói milhares de moléculas de ozônio.</p>`,
    questions: [
      {question:'A camada de ozônio protege a superfície da radiação:',options:['infravermelha','ultravioleta','visível','gama cósmica','de rádio'],answer:1,explanation:'Ela absorve a maior parte da radiação ultravioleta.'},
      {question:'Os CFCs destroem o ozônio porque liberam na estratosfera:',options:['flúor','cloro','carbono','hidrogênio','nitrogênio'],answer:1,explanation:'A radiação ultravioleta quebra a molécula e libera cloro ativo.'},
      {question:'O ozônio na troposfera é:',options:['protetor','poluente','inerte','nutriente','combustível'],answer:1,explanation:'Perto do solo ele participa do smog e irrita as vias respiratórias.'},
      {question:'O acordo internacional que restringiu os CFCs foi o:',options:['Protocolo de Kyoto','Protocolo de Montreal','Acordo de Paris','Convenção de Basel','Tratado de Roma'],answer:1,explanation:'Montreal, de 1987, atacou a produção dessas substâncias.'},
      {question:'A destruição do ozônio por cloro é um processo:',options:['estequiométrico simples','catalítico em cadeia','endotérmico sem repetição','físico de dissolução','de neutralização'],answer:1,explanation:'O cloro se regenera e repete o ciclo milhares de vezes.'}
    ]
  },
  'quimica::Química Ambiental::Poluição da Água': {
    intro: 'A água dissolve quase tudo, e por isso carrega poluentes com facilidade. Entender os tipos de contaminação é o primeiro passo para tratá-la.',
    article: `
      <section id="materia"><h2>Matéria orgânica e oxigênio</h2>
      <p>Esgoto doméstico e resíduos de alimentos são matéria orgânica biodegradável. As bactérias que os decompõem consomem oxigênio dissolvido na água.</p>
      <p>Quando o consumo supera a reposição, a água fica anaeróbia, o que mata peixes e gera mau odor, com produção de gás sulfídrico.</p>
      <p>A DBO, demanda bioquímica de oxigênio, mede esse consumo em cinco dias. Quanto maior a DBO, mais poluída está a água por matéria orgânica.</p>
      <figure class="visual-block"><figcaption>Principais poluentes</figcaption><p>Esgoto: matéria orgânica e patógenos</p><p>Fertilizantes: nitrogênio e fósforo</p><p>Metais pesados: chumbo, mercúrio, cádmio</p><p>Óleo e solventes</p></figure></section>
      <section id="nutrientes"><h2>Eutrofização</h2>
      <p>Nitrogênio e fósforo de fertilizantes e detergentes funcionam como nutrientes. O excesso provoca crescimento acelerado de algas.</p>
      <p>A camada de algas bloqueia a luz e, ao morrer, é decomposta por bactérias que consomem o oxigênio. O resultado é a morte do ecossistema aquático.</p>
      <p>O controle passa por saneamento, tratamento de esgoto e uso racional de fertilizantes.</p>
      <div class="lesson-note"><strong>Biomagnificação</strong><p>Metais pesados e pesticidas lipossolúveis se acumulam nos tecidos e sobem na cadeia alimentar. O predador de topo concentra a maior dose, mesmo que a água tenha traços mínimos.</p></div></section>
      <section id="contaminantes"><h2>Outros contaminantes</h2>
      <p>Metais pesados vêm de curtumes, galvanoplastia, mineração e pilhas descartadas. Mercúrio na água é convertido por bactérias em metilmercúrio, que é neurotóxico.</p>
      <p>Derramamentos de petróleo formam uma película que impede a troca de gases e a entrada de luz, sufocando a vida aquática.</p>
      <p>Medicamentos e microplásticos são poluentes emergentes, de difícil remoção nos tratamentos convencionais.</p></section>
      <section id="resolucao"><h2>Interpretando a DBO</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Um rio apresenta DBO de 2 mg/L a montante e 18 mg/L a jusante de um lançamento. O que isso indica?</h3><ol><li>A DBO mede o oxigênio consumido na decomposição da matéria orgânica.</li><li>O valor a jusante é nove vezes maior.</li><li>O lançamento adiciona carga orgânica significativa.</li><li>O oxigênio dissolvido tende a cair, ameaçando a vida aquática.</li></ol><p>A DBO sozinha não identifica o poluente, mas indica a urgência de tratamento na fonte.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>DBO alta indica matéria orgânica. Nutrientes causam eutrofização. Metais pesados biomagnificam. Saneamento é a base do controle.</p></section>`,
    review: `<h2>Revisão · poluição da água</h2><ul><li>DBO mede consumo de oxigênio na decomposição.</li><li>Excesso de N e P causa eutrofização.</li><li>Metais pesados se biomagnificam.</li><li>Óleo forma película e bloqueia luz e gases.</li><li>Metilmercúrio é neurotóxico.</li></ul><p><strong>Teste rápido:</strong> DBO de 2 para 18 mg/L indica lançamento de carga orgânica.</p>`,
    questions: [
      {question:'A DBO mede o consumo de oxigênio na decomposição de:',options:['metais pesados','matéria orgânica','sais minerais','microplásticos','óleos lubrificantes'],answer:1,explanation:'Bactérias consomem oxigênio ao decompor matéria orgânica.'},
      {question:'O excesso de nitrogênio e fósforo na água provoca:',options:['eutrofização','acidificação apenas','salinação','radioatividade','desertificação'],answer:0,explanation:'Os nutrientes estimulam algas, que depois consomem o oxigênio ao decompor.'},
      {question:'A biomagnificação é o processo em que poluentes:',options:['se diluem na cadeia','se concentram nos níveis tróficos superiores','evaporam','precipitam no fundo','viram nutrientes'],answer:1,explanation:'Substâncias lipossolúveis se acumulam nos tecidos ao longo da cadeia.'},
      {question:'Um derramamento de petróleo prejudica o ecossistema porque:',options:['aumenta o oxigênio','forma película que bloqueia luz e gases','reduz a salinidade','aumenta a DBO apenas','dissolve minerais'],answer:1,explanation:'A película impede trocas gasosas e a passagem de luz.'},
      {question:'O mercúrio na água é convertido por bactérias em:',options:['mercurio metálico','metilmercúrio','sulfeto de mercúrio','cloreto de mercúrio','óxido de mercúrio'],answer:1,explanation:'O metilmercúrio é lipossolúvel e neurotóxico.'}
    ]
  },
  'quimica::Química Ambiental::Tratamento de Água e Esgoto': {
    intro: 'Tornar água de rio potável e devolver esgoto limpo aos rios exige etapas em sequência. Cada uma remove um tipo de impureza.',
    article: `
      <section id="eta"><h2>Da captação à torneira</h2>
      <p>A água bruta entra na estação de tratamento. Primeiro passa por gradeamento e desarenação, que retiram sólidos grosseiros e areia.</p>
      <p>Depois vem a coagulação: sulfato de alumínio ou cloreto férrico neutraliza as cargas das partículas finas, que se aglomeram na floculação.</p>
      <p>Na decantação, os flocos afundam. A filtração em areia e carvão retém o que restou, e a desinfecção com cloro ou ozônio elimina microrganismos.</p>
      <figure class="visual-block"><figcaption>Etapas da ETA</figcaption><p>Gradeamento e desarenação</p><p>Coagulação e floculação</p><p>Decantação e filtração</p><p>Desinfecção e fluoretação</p></figure></section>
      <section id="quimica"><h2>A química de cada etapa</h2>
      <p>O sulfato de alumínio forma hidróxido de alumínio gelatinoso, que adsorve impurezas e arrasta partículas para o fundo.</p>
      <p>O cloro desinfeta por oxidação e deixa um residual que protege a água na rede. O ozônio é mais potente, mas não deixa residual.</p>
      <p>O pH precisa ser corrigido com cal para que a coagulação funcione e a água não fique corrosiva nas tubulações.</p>
      <div class="lesson-note"><strong>Subprodutos da cloração</strong><p>O cloro reage com matéria orgânica e forma trihalometanos, alguns suspeitos de serem cancerígenos. Por isso se controla a dose e se remove a matéria orgânica antes da desinfecção.</p></div></section>
      <section id="ete"><h2>Tratamento de esgoto</h2>
      <p>O tratamento primário é físico: gradeamento e decantação removem sólidos em suspensão.</p>
      <p>No secundário, bactérias consomem a matéria orgânica dissolvida, em tanques aerados ou em lagoas. É a etapa que reduz a DBO.</p>
      <p>O terciário remove nutrientes e poluentes específicos, com processos químicos ou membranas. Nem toda estação chega a essa etapa.</p></section>
      <section id="resolucao"><h2>Ajustando o pH</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma água chega com pH 5,5 e precisa de pH 7,0 para a coagulação. Por que adicionar cal?</h3><ol><li>pH 5,5 é ácido; o processo exige faixa próxima do neutro.</li><li>A cal, óxido ou hidróxido de cálcio, é base.</li><li>Ela neutraliza parte dos íons H⁺ e eleva o pH.</li><li>A dose é calculada até atingir a faixa ideal, sem passar do ponto.</li></ol><p>Excesso de cal também é problema: deixa a água alcalina e pode precipitar carbonatos.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>ETA: coagular, flocular, decantar, filtrar, desinfetar. ETE: primário físico, secundário biológico, terciário específico. Cloro deixa residual.</p></section>`,
    review: `<h2>Revisão · tratamento de água</h2><ul><li>Coagulação com sulfato de alumínio.</li><li>Floculação aglomera partículas.</li><li>Decantação e filtração retiram sólidos.</li><li>Cloro desinfeta e deixa residual.</li><li>Tratamento secundário reduz DBO com bactérias.</li></ul><p><strong>Teste rápido:</strong> a cal corrige o pH antes da coagulação.</p>`,
    questions: [
      {question:'O reagente típico da coagulação em estações de tratamento é:',options:['hidróxido de sódio','sulfato de alumínio','carbonato de cálcio','cloreto de sódio','ácido sulfúrico'],answer:1,explanation:'Ele forma hidróxido de alumínio que adsorve impurezas.'},
      {question:'A etapa que elimina microrganismos é a:',options:['decantação','filtração','desinfecção','floculação','captação'],answer:2,explanation:'Cloro ou ozônio oxidam e inativam os microrganismos.'},
      {question:'A vantagem do cloro em relação ao ozônio é:',options:['ser mais potente','deixar residual protetor','não formar subprodutos','ser mais barato e inodoro','não precisar de dosagem'],answer:1,explanation:'O residual protege a água ao longo da rede de distribuição.'},
      {question:'O tratamento secundário do esgoto tem como objetivo principal:',options:['remover areia','reduzir matéria orgânica e DBO','remover metais','corrigir cor','eliminar nitrogênio'],answer:1,explanation:'Bactérias consomem a matéria orgânica dissolvida.'},
      {question:'A cal é adicionada à água tratada para:',options:['aumentar a turbidez','corrigir o pH','desinfetar','fluoretar','filtrar'],answer:1,explanation:'É uma base que neutraliza a acidez e ajusta o pH do processo.'}
    ]
  },
  'quimica::Química Ambiental::Lixo e Reciclagem Química': {
    intro: 'Cada tipo de resíduo pede um destino diferente. A reciclagem química transforma materiais em matéria-prima, não apenas em novos objetos.',
    article: `
      <section id="classificacao"><h2>Classificar antes de destinar</h2>
      <p>Resíduos são classificados pela origem e pelo risco. Domiciliares, comerciais, industriais, hospitalares e agrícolas têm rotas distintas.</p>
      <p>Resíduos classe I são perigosos, como solventes e metais pesados. Classe II são não inertes, como papel e restos de comida. Classe II B são inertes, como rocha e vidro.</p>
      <p>A ordem de prioridade é evitar a geração, reutilizar, reciclar, recuperar energia e, por último, dispor em aterro.</p>
      <figure class="visual-block"><figcaption>Destinos possíveis</figcaption><p>Reutilização direta</p><p>Reciclagem mecânica</p><p>Reciclagem química</p><p>Compostagem e biodigestão</p><p>Aterro sanitário</p></figure></section>
      <section id="quimica"><h2>Reciclagem química</h2>
      <p>Na reciclagem mecânica, o plástico é lavado, moído e fundido. Na química, as cadeias são quebradas para voltar a monômeros ou a combustíveis.</p>
      <p>O PET pode ser despolimerizado por hidrólise ou glicólise e voltar a ácido tereftálico e etilenoglicol, matéria-prima de PET virgem.</p>
      <p>A pirólise aquece plásticos sem oxigênio e gera óleo e gás aproveitáveis. É útil para misturas que a reciclagem mecânica não separa.</p>
      <div class="lesson-note"><strong>Por que separar importa</strong><p>Misturas de polímeros diferentes perdem propriedades mecânicas. Um pouco de PVC contaminando PET gera ácido clorídrico na extrusão e degrada o lote inteiro.</p></div></section>
      <section id="organico"><h2>Resíduo orgânico e energia</h2>
      <p>Restos de alimento podem ser compostados, gerando adubo, ou digeridos em biodigestores, que produzem biogás rico em metano.</p>
      <p>O biogás é queimado para gerar eletricidade ou calor. Aproveitá-lo também evita que o metano escape para a atmosfera, onde atua como gás estufa.</p>
      <p>O aterro sanitário, quando bem operado, capta o chorume e o biogás. O lixão, sem controle, contamina solo e água.</p></section>
      <section id="resolucao"><h2>Calculando o ganho</h2>
      <div class="worked-example"><span>Exemplo resolvido 01</span><h3>Uma tonelada de PET reciclado evita cerca de 1,5 t de CO₂. O que isso significa em escala?</h3><ol><li>Produzir PET virgem consome petróleo e energia.</li><li>Reciclar reduz a demanda por matéria-prima fóssil.</li><li>Para 10 t recicladas, evitam-se cerca de 15 t de CO₂.</li><li>O ganho só se concretiza se a coleta seletiva funcionar.</li></ol><p>Número bom no papel depende de logística: transporte longo pode consumir parte do benefício.</p></div></section>
      <section id="sintese"><h2>Para levar consigo</h2><p>Prioridade: evitar, reutilizar, reciclar, recuperar energia, aterrar. Reciclagem química devolve monômeros. Separar evita contaminação de lotes.</p></section>`,
    review: `<h2>Revisão · lixo e reciclagem</h2><ul><li>Classe I: perigoso; classe II: não inerte.</li><li>Prioridade: evitar, reutilizar, reciclar.</li><li>Reciclagem química quebra cadeias em monômeros.</li><li>Biodigestão gera biogás e evita metano.</li><li>Misturar polímeros degrada o lote reciclado.</li></ul><p><strong>Teste rápido:</strong> 10 t de PET reciclado evitam cerca de 15 t de CO₂.</p>`,
    questions: [
      {question:'A reciclagem química se diferencia da mecânica porque:',options:['apenas lava o material','quebra as cadeias em monômeros ou insumos','apenas prensa','incinera sem controle','usa apenas água'],answer:1,explanation:'Ela despolimeriza e devolve matéria-prima química.'},
      {question:'A pirólise de plásticos ocorre:',options:['com excesso de oxigênio','sem oxigênio e com calor','em água','a frio','com ácido apenas'],answer:1,explanation:'Sem oxigênio, as cadeias se quebram em óleo e gás.'},
      {question:'A presença de PVC junto ao PET na reciclagem é problemática porque:',options:['aumenta o brilho','gera ácido clorídrico e degrada o lote','reduz a temperatura','é inerte','facilita a fusão'],answer:1,explanation:'O cloro do PVC forma HCl na extrusão e compromete o material.'},
      {question:'A biodigestão de resíduos orgânicos produz principalmente:',options:['etanol','biogás com metano','gasolina','ozônio','hidrogênio puro'],answer:1,explanation:'Bactérias anaeróbias geram metano e CO₂.'},
      {question:'A ordem de prioridade na gestão de resíduos começa por:',options:['aterro','incineração','evitar a geração','reciclagem química','exportação'],answer:2,explanation:'Reduzir a geração evita todo o custo e impacto posteriores.'}
    ]
  }
};
