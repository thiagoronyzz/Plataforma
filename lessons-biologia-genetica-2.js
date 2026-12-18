// Conteúdo autoral por subtópico, escrito para quem está começando do zero.
export const biologiaGenetica2 = {
  'biologia::Genética e Biotecnologia::Alelos Múltiplos e Codominância': {
    intro: 'Quando um gene tem mais de duas versões e nenhuma esconde a outra.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Até aqui, cada gene tinha dois alelos: um dominante e um recessivo.</p>
      <p>Mas muitos genes têm três ou mais alelos na população.</p>
      <p>Além disso, há casos em que os dois alelos se manifestam juntos.</p>
      <p>O exemplo mais cobrado é o sistema ABO, dos grupos sanguíneos.</p></section>

      <section id="multiplos"><h2>Alelos múltiplos</h2>
      <p>Um indivíduo continua tendo apenas dois alelos, um em cada cromossomo homólogo.</p>
      <p>O que existe é mais de duas versões possíveis na população.</p>
      <p>Exemplo: no sistema ABO há três alelos, IA, IB e i.</p>
      <p>As combinações possíveis geram seis genótipos e quatro fenótipos.</p></section>

      <section id="abo"><h2>O sistema ABO</h2>
      <p>IA e IB são codominantes entre si; ambos dominam i.</p>
      <p>IAIA ou IAi: grupo A. IBIB ou IBi: grupo B.</p>
      <p>IAIB: grupo AB. ii: grupo O.</p>
      <p>O tipo sanguíneo é definido por antígenos na superfície das hemácias.</p></section>

      <section id="anticorpos"><h2>Antígeno e anticorpo</h2>
      <p>Quem tem antígeno A produz anticorpo anti-B, e vice-versa.</p>
      <p>Quem é AB não produz nenhum dos dois; quem é O produz os dois.</p>
      <p>Por isso O é doador universal de hemácias e AB é receptor universal.</p>
      <p>Para plasma, a lógica se inverte, e essa pegadinha aparece em prova.</p></section>

      <section id="transfusao"><h2>Transfusões</h2>
      <p>Uma transfusão incompatível provoca aglutinação e hemólise.</p>
      <p>Os sintomas incluem febre, dor e queda de pressão.</p>
      <p>Hoje se testam outros sistemas além do ABO, como o Rh.</p>
      <p>Por isso a tipagem completa é feita antes de qualquer transfusão.</p></section>

      <section id="rh"><h2>O fator Rh</h2>
      <p>É outro antígeno, independente do ABO.</p>
      <p>Rh positivo (Rh+) tem o antígeno; Rh negativo (Rh-) não tem.</p>
      <p>Rh- que recebe sangue Rh+ produz anti-Rh.</p>
      <p>Em gestações, isso pode causar doença hemolítica do recém-nascido.</p></section>

      <section id="codominancia"><h2>Codominância</h2>
      <p>Os dois alelos se expressam integralmente no heterozigoto.</p>
      <p>No grupo AB, aparecem os antígenos A e B ao mesmo tempo.</p>
      <p>Outro exemplo é o gado com pelos vermelhos e brancos simultâneos.</p>
      <p>Não há mistura: as duas informações aparecem.</p></section>

      <section id="incompleta"><h2>Dominância incompleta</h2>
      <p>Aqui o heterozigoto tem fenótipo intermediário.</p>
      <p>Flor vermelha com flor branca gera flores rosas.</p>
      <p>A proporção fenotípica passa a coincidir com a genotípica: 1:2:1.</p>
      <p>É diferente de codominância, e essa distinção é cobrada.</p></section>

      <section id="comparando"><h2>Comparando os três casos</h2>
      <p>Dominância completa: Aa igual a AA.</p>
      <p>Dominância incompleta: Aa intermediário.</p>
      <p>Codominância: Aa mostra os dois fenótipos.</p>
      <p>Na dúvida, observe se há mistura (intermediário) ou soma (os dois juntos).</p>
      <p>Um jeito de memorizar: codominância soma, incompleta mistura.</p>
      <p>Na prova, o enunciado costuma descrever o heterozigoto: se aparecem as duas cores lado a lado, é codominância.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Resolver cruzamentos com IA, IB e i é presença garantida.</p>
      <p>Determinar doador e receptor universal aparece muito.</p>
      <p>Distinguir codominância de dominância incompleta é cobrança conceitual frequente.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Alelos múltiplos significa três alelos no mesmo indivíduo."</strong> Cada indivíduo tem dois.</p>
      <p><strong>"O é receptor universal."</strong> O é doador universal de hemácias.</p>
      <p><strong>"Codominância e dominância incompleta são iguais."</strong> Uma soma, a outra mistura.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Alelos múltiplos:</strong> mais de duas versões de um gene na população.</p>
      <p><strong>Antígeno:</strong> molécula reconhecida pelo sistema imune.</p>
      <p><strong>Aglutinação:</strong> agrupamento das hemácias.</p>
      <p><strong>Codominância:</strong> os dois alelos se expressam.</p>
      <p>Em uma frase: ABO é um sistema de três alelos e dois deles mandam juntos.</p></section>`,
    review: `<h2>Revisão · Alelos múltiplos</h2><ul><li>IA, IB e i.</li><li>Seis genótipos, quatro fenótipos.</li><li>O doa, AB recebe.</li><li>Rh e gestação.</li><li>Codominância × incompleta.</li></ul><p><strong>Teste rápido:</strong> IAIB = grupo AB.</p>`,
    questions: [
      {question:'No sistema ABO, o genótipo IAIB corresponde ao grupo:',options:['AB','A','B','O','A positivo'],answer:0,explanation:'Codominância entre IA e IB.'},
      {question:'O doador universal de hemácias é o grupo:',options:['O','AB','A','B','Rh negativo apenas'],answer:0,explanation:'Não tem antígenos A nem B.'},
      {question:'A dominância incompleta gera no heterozigoto:',options:['fenótipo intermediário','os dois fenótipos juntos','o fenótipo do dominante','nenhum fenótipo','o fenótipo do recessivo'],answer:0,explanation:'Como flores rosas.'},
      {question:'A codominância é caracterizada por:',options:['expressão simultânea dos dois alelos','mistura dos fenótipos','ausência de fenótipo','dominância de um alelo','mutação gênica'],answer:0,explanation:'Exemplo: grupo AB.'},
      {question:'A doença hemolítica do recém-nascido envolve:',options:['incompatibilidade Rh entre mãe e feto','grupo ABO apenas','herança ligada ao Y','alelos múltiplos do ABO','deficiência de ferro'],answer:0,explanation:'Mãe Rh- com feto Rh+.'}
    ]
  },

  'biologia::Genética e Biotecnologia::Herança Ligada ao Sexo': {
    intro: 'Por que daltonismo e hemofilia são muito mais comuns em homens.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Os cromossomos sexuais são X e Y.</p>
      <p>A mulher tem XX; o homem tem XY.</p>
      <p>Genes localizados no X têm padrão de herança diferente dos autossomos.</p>
      <p>É a chamada herança ligada ao sexo ou ligada ao X.</p></section>

      <section id="hemizigoto"><h2>O homem é hemizigoto</h2>
      <p>Ele tem apenas um X, então possui uma única cópia desses genes.</p>
      <p>Não há alelo correspondente no Y para compensar.</p>
      <p>Por isso um alelo recessivo no X se manifesta no homem.</p>
      <p>Na mulher, é preciso ter o alelo nos dois X.</p></section>

      <section id="daltonismo"><h2>Daltonismo</h2>
      <p>É a dificuldade de distinguir certas cores, sobretudo vermelho e verde.</p>
      <p>O gene está no cromossomo X e é recessivo.</p>
      <p>Homens daltônicos são XdY; mulheres daltônicas são XdXd, mais raras.</p>
      <p>Mulheres XDXd são portadoras e geralmente têm visão normal.</p></section>

      <section id="hemofilia"><h2>Hemofilia</h2>
      <p>Doença em que a coagulação falha por falta de um fator.</p>
      <p>Também é recessiva ligada ao X.</p>
      <p>A rainha Vitória, do Reino Unido, é o caso histórico mais famoso de portadora.</p>
      <p>Por isso a doença se espalhou por casas reais europeias.</p></section>

      <section id="transmissao"><h2>Como se transmite</h2>
      <p>Mãe portadora (XDXd) e pai normal (XDY) têm 50% de chance de filho afetado.</p>
      <p>Metade das filhas serão portadoras e metade normais.</p>
      <p>Nenhuma filha será afetada nesse cruzamento.</p>
      <p>Pai afetado transmite o X alterado a todas as filhas, que serão portadoras.</p></section>

      <section id="regras"><h2>Três regras rápidas</h2>
      <p>Se a mãe é portadora, os filhos homens têm 50% de risco.</p>
      <p>Pai afetado nunca transmite a doença ao filho homem, pois passa o Y.</p>
      <p>Mulher afetada só ocorre se o pai for afetado e a mãe for ao menos portadora.</p>
      <p>Essas regras resolvem a maioria dos heredogramas.</p></section>

      <section id="y"><h2>Herança ligada ao Y</h2>
      <p>Genes no Y passam de pai para filho homem.</p>
      <p>É chamada herança holândrica.</p>
      <p>Exemplo é a hipertricose auricular, com pelos na orelha.</p>
      <p>Nesse caso, nenhuma mulher é afetada.</p></section>

      <section id="outros"><h2>Outros exemplos</h2>
      <p>Distrofia muscular de Duchenne: recessiva ligada ao X.</p>
      <p>Deficiência de G6PD: ligada ao X, comum em certas populações.</p>
      <p>Alguns tipos de daltonismo têm herança diferente e são exceções.</p>
      <p>Por isso a leitura do heredograma deve vir antes da memorização.</p></section>

      <section id="autossomica"><h2>Não confunda com autossômica</h2>
      <p>Na herança autossômica recessiva, homens e mulheres são afetados igualmente.</p>
      <p>Na ligada ao X recessiva, a frequência é muito maior em homens.</p>
      <p>Se o heredograma mostra muitos homens afetados e mães portadoras, pense em X.</p>
      <p>Esse padrão é o principal critério de diferenciação em prova.</p>
      <p>Herança ligada ao X dominante também existe, embora seja mais rara.</p>
      <p>Nela, homens afetados transmitem a todas as filhas, e não aos filhos.</p>
      <p>Se o heredograma mostra uma mulher afetada com pai afetado e muitos afetados nas duas gerações, considere essa hipótese.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Calcular risco de daltonismo ou hemofilia em heredogramas é clássico.</p>
      <p>Identificar se a herança é autossômica ou ligada ao X aparece sempre.</p>
      <p>Reconhecer portadora assintomática é ponto central.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Mulher nunca tem daltonismo."</strong> Pode ter, se herdar dois X alterados.</p>
      <p><strong>"Pai afetado transmite ao filho homem."</strong> Ele transmite o Y ao filho.</p>
      <p><strong>"Portadora tem a doença leve."</strong> Ela geralmente não manifesta.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Hemizigoto:</strong> com apenas uma cópia do gene.</p>
      <p><strong>Portadora:</strong> heterozigota que não manifesta.</p>
      <p><strong>Holândrica:</strong> herança ligada ao Y.</p>
      <p><strong>Ligada ao X:</strong> gene no cromossomo X.</p>
      <p>Em uma frase: o homem não tem segunda cópia para esconder o defeito.</p></section>`,
    review: `<h2>Revisão · Ligada ao sexo</h2><ul><li>XX e XY.</li><li>Homem hemizigoto.</li><li>Daltonismo e hemofilia.</li><li>Padrão de transmissão.</li><li>Holândrica.</li></ul><p><strong>Teste rápido:</strong> pai afetado → filhas portadoras.</p>`,
    questions: [
      {question:'A herança ligada ao X afeta mais homens porque eles são:',options:['hemizigotos','homozigotos','diploides','heterozigotos','haploides totais'],answer:0,explanation:'Só têm um X.'},
      {question:'A hemofilia é uma herança:',options:['recessiva ligada ao X','dominante autossômica','ligada ao Y','codominante','mitocondrial'],answer:0,explanation:'Falha na coagulação.'},
      {question:'Uma mulher XDXd é chamada de:',options:['portadora','afetada','homozigota dominante','hemizigota','mutante'],answer:0,explanation:'Não manifesta a doença.'},
      {question:'Um pai daltônico transmite o gene alterado:',options:['a todas as filhas','a todos os filhos homens','a nenhum filho','somente aos netos homens','aleatoriamente aos filhos'],answer:0,explanation:'Ele passa o X a todas as filhas.'},
      {question:'A herança holândrica está no cromossomo:',options:['Y','X','21','mitocondrial','autossômico'],answer:0,explanation:'Passa de pai para filho.'}
    ]
  },

  'biologia::Genética e Biotecnologia::Interação Gênica e Pleiotropia': {
    intro: 'Quando um gene depende do outro — e quando um gene afeta muitas coisas.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Nem toda característica depende de um único gene.</p>
      <p>Muitas resultam da interação entre dois ou mais genes.</p>
      <p>E um único gene pode influenciar várias características.</p>
      <p>Esses dois fenômenos explicam por que a genética real é mais complexa que as ervilhas.</p></section>

      <section id="interacao"><h2>Interação gênica</h2>
      <p>Ocorre quando dois ou mais genes atuam sobre a mesma característica.</p>
      <p>Um gene pode modificar, inibir ou permitir a expressão do outro.</p>
      <p>As proporções esperadas deixam de ser 9:3:3:1.</p>
      <p>Isso é comum em cor de pelagem, crista de galinhas e cor de flores.</p></section>

      <section id="epistasia"><h2>Epistasia</h2>
      <p>Um gene impede a expressão de outro.</p>
      <p>No exemplo clássico dos labradores, o gene E permite a deposição de pigmento.</p>
      <p>Se o cão é ee, a pelagem fica dourada, independentemente do gene B.</p>
      <p>Por isso a proporção vira 9:3:4.</p></section>

      <section id="crista"><h2>A crista das galinhas</h2>
      <p>Dois genes interagem e produzem quatro tipos de crista.</p>
      <p>Ervilha, rosa, noz e simples.</p>
      <p>A combinação de alelos dominantes gera a crista noz.</p>
      <p>A proporção 9:3:3:1 aparece, mas com fenótipos combinados.</p></section>

      <section id="poligenia"><h2>Herança poligênica</h2>
      <p>Vários genes somam efeitos sobre uma mesma característica.</p>
      <p>Altura, cor da pele e pressão arterial são exemplos.</p>
      <p>A distribuição na população forma uma curva contínua.</p>
      <p>Por isso não se fala em "gene da altura", mas em conjunto de genes.</p></section>

      <section id="pleiotropia"><h2>Pleiotropia</h2>
      <p>Um único gene afeta várias características.</p>
      <p>Na anemia falciforme, o gene alterado afeta hemácias, baço, ossos e circulação.</p>
      <p>Na síndrome de Marfan, um gene altera tecido conjuntivo, olhos e coração.</p>
      <p>É o inverso da interação gênica: muitos efeitos, um gene.</p></section>

      <section id="ambiental"><h2>Influência do ambiente</h2>
      <p>O fenótipo resulta da interação entre genótipo e ambiente.</p>
      <p>Plantas iguais, em solos diferentes, crescem de modo distinto.</p>
      <p>Gêmeos idênticos podem desenvolver doenças diferentes conforme hábitos.</p>
      <p>Por isso a expressão gênica é variável.</p></section>

      <section id="aplicacao"><h2>Aplicação em melhoramento</h2>
      <p>A interação gênica é considerada no melhoramento de culturas.</p>
      <p>Selecionar apenas um gene pode não melhorar a característica desejada.</p>
      <p>Por isso os programas avaliam o conjunto e o ambiente.</p>
      <p>É genética aplicada à produção de alimentos.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Identificar epistasia por proporções fora do padrão é cobrança comum.</p>
      <p>Reconhecer pleiotropia a partir de um caso clínico aparece bastante.</p>
      <p>Diferenciar herança monogênica de poligênica é essencial.</p>
      <section id="casos"><h2>Casos que ajudam a fixar</h2>
      <p>Cor de olhos em humanos é frequentemente ensinada como monogênica, mas é poligênica na realidade.</p>
      <p>Cor de pele envolve vários genes com efeito aditivo, o que explica a gradação.</p>
      <p>Altura tem forte componente poligênico e grande influência ambiental, sobretudo nutricional.</p>
      <p>Já a fenilcetonúria é monogênica e demonstra pleiotropia: sem tratamento, afeta cérebro e desenvolvimento.</p>
      <p>Comparar esses exemplos ajuda a perceber quando o modelo simples funciona e quando ele falha.</p></section>
</section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Um gene = uma característica."</strong> Modelo simplificado, válido só em casos básicos.</p>
      <p><strong>"Pleiotropia é o mesmo que poligenia."</strong> Uma é um gene com vários efeitos; a outra são vários genes com um efeito.</p>
      <p><strong>"Ambiente não influencia genética."</strong> Influencia a expressão.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Epistasia:</strong> um gene inibe outro.</p>
      <p><strong>Poligenia:</strong> vários genes para uma característica.</p>
      <p><strong>Pleiotropia:</strong> um gene com vários efeitos.</p>
      <p><strong>Norma de reação:</strong> variação fenotípica conforme o ambiente.</p>
      <p>Em uma frase: genes conversam entre si e com o mundo.</p></section>`,
    review: `<h2>Revisão · Interação gênica</h2><ul><li>Interação entre genes.</li><li>Epistasia 9:3:4.</li><li>Poligenia e curva contínua.</li><li>Pleiotropia.</li><li>Ambiente e fenótipo.</li></ul><p><strong>Teste rápido:</strong> labrador dourado = ee.</p>`,
    questions: [
      {question:'Epistasia ocorre quando:',options:['um gene impede a expressão de outro','dois genes se somam','um gene tem vários efeitos','há codominância','ocorre mutação'],answer:0,explanation:'Altera as proporções esperadas.'},
      {question:'A pleiotropia é caracterizada por:',options:['um gene afetando várias características','vários genes afetando uma característica','dois alelos iguais','herança ligada ao X','mutação cromossômica'],answer:0,explanation:'Como na anemia falciforme.'},
      {question:'Herança poligênica produz:',options:['variação contínua','fenótipos discretos apenas','proporção 3:1','apenas dois fenótipos','ausência de variação'],answer:0,explanation:'Altura e cor da pele.'},
      {question:'No exemplo dos labradores, ee resulta em pelagem:',options:['dourada','preta','marrom','malhada','branca'],answer:0,explanation:'Sem deposição de pigmento.'},
      {question:'O fenótipo resulta da interação entre:',options:['genótipo e ambiente','apenas genes','apenas ambiente','alelos múltiplos e mutação','cromossomos sexuais'],answer:0,explanation:'Norma de reação.'}
    ]
  }
};
