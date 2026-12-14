// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const geografiaNaturezaClima = {
  'geografia::Natureza, Clima e Meio Ambiente::Elementos do Clima': {
    intro: 'Temperatura, pressão, umidade, vento e precipitação são os elementos que, juntos, descrevem o tempo e o clima.',
    article: `
      <section id="temperatura"><h2>Temperatura e pressão</h2>
      <p>A temperatura depende da radiação solar recebida e varia com latitude, altitude e continentalidade. O ar quente se expande e sobe, formando baixa pressão; o frio desce, gerando alta pressão.</p>
      <p>O deslocamento do ar de alta para baixa pressão produz os ventos, que tendem a seguir as curvas dos continentes e o efeito de Coriolis.</p></section>
      <section id="umidade"><h2>Umidade e chuva</h2>
      <p>Umidade relativa é a razão entre vapor presente e o máximo possível na temperatura. Ao atingir o ponto de saturação, ocorre condensação, formando nuvens e precipitação.</p>
      <p>Chuvas podem ser convectivas (típicas de verão tropical), frontais (encontro de massas de ar) e orográficas (barreira de relevo).</p></section>
      <section id="leitura"><h2>Lendo um climograma</h2>
      <p>Barras mostram precipitação e linha mostra temperatura. A distribuição das chuvas ao longo do ano revela se o clima é equatorial, tropical ou temperado.</p>
      <p>Tempo é estado momentâneo; clima é o padrão médio de pelo menos 30 anos.</p></section>`,
    review: `<h2>Revisão · elementos do clima</h2><ul><li>Temperatura varia com latitude, altitude, continentalidade.</li><li>Ar quente → baixa pressão.</li><li>Chuvas: convectivas, frontais, orográficas.</li><li>Clima = média de 30 anos.</li></ul><p><strong>Teste rápido:</strong> tempo ≠ clima.</p>`,
    questions: [
      {question:'Clima é definido como:',options:['estado do tempo de hoje','padrão médio de longo período, cerca de 30 anos','previsão do tempo','chuva de verão','temperatura momentânea'],answer:1,explanation:'É a sucessão habitual dos estados atmosféricos.'},
      {question:'O ar quente tende a formar:',options:['alta pressão','baixa pressão','vento frio','neve','orvalho'],answer:1,explanation:'O ar aquecido sobe e reduz a pressão na superfície.'},
      {question:'Chuva orográfica ocorre por:',options:['aquecimento do solo','barreira de relevo que força a subida do ar','encontro de frentes apenas','evaporação do mar','desmatamento'],answer:1,explanation:'O relevo força o ar a subir, resfriar e condensar.'},
      {question:'A umidade relativa é:',options:['a quantidade absoluta de vapor','a razão entre vapor presente e o máximo possível','a pressão do ar','a temperatura do orvalho','o volume de chuva'],answer:1,explanation:'Expressa em porcentagem de saturação.'},
      {question:'Em um climograma, as barras representam:',options:['temperatura','precipitação','pressão','vento','altitude'],answer:1,explanation:'A linha geralmente mostra a temperatura.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Fatores Climáticos': {
    intro: 'Fatores explicam por que duas cidades na mesma latitude podem ter climas opostos.',
    article: `
      <section id="latitude"><h2>Latitude e altitude</h2>
      <p>A latitude determina o ângulo de incidência solar: quanto mais perto do Equador, mais quente. A altitude reduz a temperatura cerca de 6,5 °C por mil metros, pois o ar rarefeito retém menos calor.</p>
      <p>Por isso há neve nos Andes mesmo na zona intertropical.</p></section>
      <section id="maritimidade"><h2>Maritimidade e continentalidade</h2>
      <p>A água esquenta e esfria lentamente, suavizando a amplitude térmica no litoral. No interior continental, a variação entre dia e noite e entre estações é maior.</p>
      <p>Correntes marítimas também influenciam: a Corrente do Brasil aquece o litoral, a de Humboldt resfria o Peru.</p></section>
      <section id="massas"><h2>Massas de ar, relevo e vegetação</h2>
      <p>Massas de ar transportam umidade e temperatura. O relevo barra a umidade (sombra de chuva) e a vegetação altera a evapotranspiração.</p>
      <p>No Brasil atuam a mEc (Equatorial continental), mTa (Tropical atlântica), mPa (Polar atlântica) e mT (Tropical continental).</p></section>`,
    review: `<h2>Revisão · fatores climáticos</h2><ul><li>Latitude e altitude.</li><li>Maritimidade reduz amplitude térmica.</li><li>Relevo cria efeito orográfico.</li><li>Massas de ar: mEc, mTa, mPa, mT.</li></ul><p><strong>Teste rápido:</strong> ~6,5 °C menos a cada 1.000 m.</p>`,
    questions: [
      {question:'A temperatura cai com a altitude porque:',options:['o ar é mais denso','o ar rarefeito retém menos calor','há menos vento','chove menos','a radiação é menor'],answer:1,explanation:'A pressão menor reduz a retenção de calor.'},
      {question:'Maritimidade reduz:',options:['a umidade','a amplitude térmica','a precipitação','a pressão','a latitude'],answer:1,explanation:'A água regula a temperatura ao longo do dia e do ano.'},
      {question:'A mPa, que atua no Brasil, é de origem:',options:['equatorial','polar atlântica','tropical continental','tropical atlântica','andina'],answer:1,explanation:'Massa de ar polar que provoca quedas de temperatura.'},
      {question:'Sombra de chuva ocorre:',options:['no litoral','a sotavento de uma barreira de relevo','no Equador','em áreas planas','no oceano'],answer:1,explanation:'O ar já perdeu umidade ao transpor a serra.'},
      {question:'A Corrente do Brasil tem efeito:',options:['de resfriamento','de aquecimento do litoral','neutro','de seca','de neve'],answer:1,explanation:'É uma corrente quente que eleva a temperatura e a umidade.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Tipos Climáticos Mundiais': {
    intro: 'Equatorial, tropical, desértico, temperado, polar: cada tipo tem um padrão de temperatura e chuva reconhecível em climogramas.',
    article: `
      <section id="quentes"><h2>Climas quentes</h2>
      <p>Equatorial: quente e úmido todo o ano, sem estação seca, próximo ao Equador. Tropical: quente com duas estações, chuvosa e seca. Desértico: quente e árido, grande amplitude diurna.</p>
      <p>Áridos e semiáridos ocupam cerca de 40% das terras emersas e concentram áreas de escassez hídrica.</p></section>
      <section id="temperados"><h2>Temperados e frios</h2>
      <p>Temperado continental: invernos rigorosos e verões quentes. Temperado oceânico: chuvas o ano todo e baixa amplitude. Mediterrâneo: verão seco e inverno chuvoso.</p>
      <p>Polar e de altitude: temperaturas baixas, neve e degelo curto. Subpolar com taiga.</p></section>
      <section id="particularidades"><h2>Particularidades</h2>
      <p>Monções: chuvas concentradas no verão, alternando com forte seca. O Himalaia e o Sudeste Asiático dependem delas para a agricultura.</p>
      <p>Reconhecer o tipo climático pelo climograma evita decorar nomes sem sentido.</p></section>`,
    review: `<h2>Revisão · climas mundiais</h2><ul><li>Equatorial: quente e úmido o ano todo.</li><li>Tropical: duas estações.</li><li>Mediterrâneo: verão seco.</li><li>Monções: chuva concentrada no verão.</li></ul><p><strong>Teste rápido:</strong> desértico tem grande amplitude diurna.</p>`,
    questions: [
      {question:'O clima equatorial caracteriza-se por:',options:['duas estações bem marcadas','chuvas o ano todo e baixa amplitude','inverno seco','neve','verão árido'],answer:1,explanation:'Razão: forte calor e umidade constantes.'},
      {question:'O clima mediterrâneo tem:',options:['verão seco e inverno chuvoso','chuvas todo o ano','inverno rigoroso e seco','neve intensa','sem estações'],answer:0,explanation:'Típico de áreas de 30° a 40° de latitude.'},
      {question:'O clima desértico tem como marca:',options:['alta umidade','chuvas escassas e grande amplitude térmica','neve','chuvas de monção','temperaturas amenas'],answer:1,explanation:'O ar seco permite rápida perda de calor à noite.'},
      {question:'As monções são importantes para:',options:['a agricultura do Sul e Sudeste Asiático','a Europa setentrional','o Saara','a Patagônia','o Ártico'],answer:0,explanation:'Definem o calendário agrícola da região.'},
      {question:'O clima temperado oceânico apresenta:',options:['baixa amplitude térmica e chuvas distribuídas','invernos muitos secos','neve constante','verão tórrido','seca extrema'],answer:0,explanation:'A influência marítima suaviza as temperaturas.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Clima do Brasil': {
    intro: 'Predominantemente tropical, o Brasil reúne equatorial, tropical, semiárido, subtropical e tropical de altitude — sem climas frios de altas latitudes.',
    article: `
      <section id="tipos"><h2>Os cinco tipos</h2>
      <p>Equatorial: Amazônia, chuvas o ano todo. Tropical: grande parte do país, duas estações. Semiárido: sertão nordestino, chuvas escassas e irregulares. Tropical de altitude: serras do Sudeste, verões amenos. Subtropical: Sul, com estações bem definidas e geadas.</p>
      <p>Não há clima temperado propriamente dito; há áreas de altitude com temperaturas amenas.</p></section>
      <section id="dinamica"><h2>Dinâmica</h2>
      <p>A Zona de Convergência Intertropical traz chuvas à Amazônia e ao Nordeste no verão. As frentes frias polares avançam no inverno até o Sudeste e o Centro-Oeste.</p>
      <p>A Zona de Convergência do Atlântico Sul organiza chuvas de verão no Sudeste e Centro-Oeste.</p></section>
      <section id="dados"><h2>Recordes e padrões</h2>
      <p>O semiárido registra as menores médias de chuva; a Amazônia, as maiores. As chuvas concentram-se entre dezembro e março na maior parte do país.</p>
      <p>El Niño e La Niña alteram a distribuição de chuvas: secas no Nordeste e chuvas no Sul no El Niño.</p></section>`,
    review: `<h2>Revisão · clima do Brasil</h2><ul><li>Equatorial, tropical, semiárido, altitude, subtropical.</li><li>Sem clima temperado propriamente dito.</li><li>ZCIT e frentes frias organizam chuvas.</li><li>El Niño: seca no NE, chuva no Sul.</li></ul><p><strong>Teste rápido:</strong> subtropical do Sul tem as estações mais definidas.</p>`,
    questions: [
      {question:'O clima do Sul do Brasil é:',options:['equatorial','subtropical','semiárido','desértico','polar'],answer:1,explanation:'Com estações bem marcadas e geadas.'},
      {question:'O clima semiárido predomina:',options:['na Amazônia','no sertão nordestino','no Pampa','no Pantanal','no litoral sul'],answer:1,explanation:'Chuvas escassas e irregulares.'},
      {question:'A ZCIT está associada a:',options:['chuvas intensas na Amazônia','secas no litoral','neve','tsunamis','geadas'],answer:0,explanation:'A convergência de alísios provoca chuvas convectivas.'},
      {question:'Durante El Niño, espera-se no Nordeste:',options:['chuvas acima da média','secas','geadas','neve','frio extremo'],answer:1,explanation:'O aquecimento do Pacífico altera a circulação e reduz chuvas.'},
      {question:'O Brasil não possui clima temperado porque:',options:['não tem áreas ao sul do Trópico','não está em latitudes médias frias','falta relevo','chove demais','não tem estações'],answer:1,explanation:'Está majoritariamente na zona intertropical.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Fenômenos Climáticos': {
    intro: 'El Niño, La Niña, frentes frias e friagem afetam safras, energia e cidades — e não são a mesma coisa que mudança do clima.',
    article: `
      <section id="enso"><h2>El Niño e La Niña</h2>
      <p>ENSO é a oscilação entre fases quente (El Niño) e fria (La Niña) no Pacífico equatorial. El Niño enfraquece os alísios, aquece o Pacífico e altera chuvas no mundo.</p>
      <p>No Brasil, El Niño tende a seca no Nordeste e chuva excessiva no Sul; La Niña, o oposto.</p></section>
      <section id="outros"><h2>Outros fenômenos</h2>
      <p>Frentes frias avançam do Sul ao Sudeste e causam chuvas e queda de temperatura; a friagem alcança a Amazônia. ZCAS mantém chuvas por dias e provoca enchentes, como em Minas e na Bahia.</p>
      <p>Ciclones extratropicais e tempestades severas atingem a Região Sul.</p></section>
      <section id="distincao"><h2>Fenômeno × mudança climática</h2>
      <p>Fenômenos são oscilações naturais de curto prazo; mudança climática é tendência de longo prazo ligada às emissões.</p>
      <p>Ambas se combinam: eventos extremos ganham intensidade em um clima mais quente.</p></section>`,
    review: `<h2>Revisão · fenômenos climáticos</h2><ul><li>El Niño: NE seco, Sul chuvoso.</li><li>La Niña: inversão.</li><li>ZCAS: chuvas persistentes no verão.</li><li>Não confundir com mudança climática.</li></ul><p><strong>Teste rápido:</strong> friagem é massa polar na Amazônia.</p>`,
    questions: [
      {question:'Durante El Niño, o Nordeste brasileiro tende a:',options:['chuvas acima da média','seca','geadas','frio intenso','neve'],answer:1,explanation:'O padrão de circulação desloca umidade para o Sul.'},
      {question:'A ZCAS é responsável por:',options:['geadas no Sul','chuvas persistentes de verão no Sudeste e Centro-Oeste','secas no Nordeste','neve na serra','frentes frias'],answer:1,explanation:'Zona de convergência que estabiliza a nebulosidade.'},
      {question:'A friagem é:',options:['chuva ácida','avanço de massa polar até a Amazônia','incêndio florestal','vento seco','neve'],answer:1,explanation:'Queda de temperatura provocada por massa polar.'},
      {question:'La Niña costuma provocar no Sul do Brasil:',options:['chuvas acima da média','secas','neve','calor extremo','tsunamis'],answer:1,explanation:'Tende ao oposto do El Niño, com seca na região.'},
      {question:'Mudança climática difere de fenômeno porque:',options:['é de curto prazo','é tendência de longo prazo ligada às emissões','ocorre só no Pacífico','não tem dados','é natural'],answer:1,explanation:'Fenômenos oscilam; o clima muda em décadas.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Ciclo Hidrológico': {
    intro: 'A água circula entre oceanos, atmosfera e continentes. Alterar qualquer etapa afeta rios, chuvas e agricultura.',
    article: `
      <section id="etapas"><h2>Etapas</h2>
      <p>Evaporação e transpiração → condensação → precipitação → infiltração e escoamento superficial → retorno ao oceano.</p>
      <p>A evapotranspiração das florestas é essencial: na Amazônia, grande parte da chuva vem da própria floresta.</p></section>
      <section id="balanco"><h2>Balanço hídrico</h2>
      <p>Relaciona entrada (chuva) e saída (evapotranspiração, escoamento). Regiões com déficit hídrico dependem de irrigação ou água subterrânea.</p>
      <p>Águas subterrâneas são recarregadas lentamente; a exploração acima da recarga esgota aquíferos.</p></section>
      <section id="interferencia"><h2>Interferência humana</h2>
      <p>Desmatamento reduz a evapotranspiração; impermeabilização reduz a infiltração e aumenta enchentes; barragens alteram o fluxo e a sedimentação.</p>
      <p>Alterar o ciclo hidrológico é alterar o clima local e a disponibilidade de água.</p></section>`,
    review: `<h2>Revisão · ciclo hidrológico</h2><ul><li>Evaporação, condensação, precipitação, infiltração, escoamento.</li><li>Floresta gera chuva por evapotranspiração.</li><li>Impermeabilização → enchente.</li><li>Água subterrânea se recarrega devagar.</li></ul><p><strong>Teste rápido:</strong> o ciclo é movido pela energia solar.</p>`,
    questions: [
      {question:'A energia que move o ciclo hidrológico é:',options:['nuclear','solar','geotérmica','elétrica','eólica'],answer:1,explanation:'O Sol evapora a água dos oceanos e continentes.'},
      {question:'A evapotranspiração das florestas:',options:['reduz a chuva','contribui para a chuva local','não tem efeito','aumenta a erosão','é irrelevante'],answer:1,explanation:'A umidade devolvida à atmosfera forma nuvens.'},
      {question:'A impermeabilização do solo aumenta:',options:['a infiltração','o escoamento superficial e enchentes','a recarga de aquíferos','a evaporação','a umidade do solo'],answer:1,explanation:'A água corre na superfície em vez de infiltrar.'},
      {question:'A recarga de aquíferos depende de:',options:['chuvas e infiltração','poços','barragens','desmatamento','irrigação'],answer:0,explanation:'A água entra no subsolo lentamente pela infiltração.'},
      {question:'Uma barragem altera:',options:['o fluxo e a sedimentação do rio','o ciclo solar','a rotação da Terra','a maré','o vento'],answer:0,explanation:'Interfere no regime fluvial a jusante.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Bacias Hidrográficas': {
    intro: 'Bacia hidrográfica é a área que drena para um rio principal. É a unidade natural de gestão da água.',
    article: `
      <section id="conceito"><h2>Conceitos</h2>
      <p>Divisor de águas é o limite topográfico da bacia. Afluentes, subafluentes, foz (delta ou estuário), nascente, leito e margem compõem a rede.</p>
      <p>Bacias podem ser exorréicas (drenam ao mar) ou endorréicas (para lagos interiores).</p></section>
      <section id="regime"><h2>Regime fluvial</h2>
      <p>Rios perenes têm água o ano todo; intermitentes secam no estiagem; efêmeros correm só em chuvas. O regime depende do clima e do relevo.</p>
      <p>No Brasil predominam rios perenes, com exceção de trechos do semiárido.</p></section>
      <section id="gestao"><h2>Gestão</h2>
      <p>A Lei das Águas (9.433/1997) adota a bacia como unidade de planejamento, com comitês e agências. A cobrança pelo uso da água e o enquadramento dos corpos d\'água são instrumentos.</p>
      <p>Conflitos surgem entre irrigação, abastecimento, indústria e geração de energia.</p></section>`,
    review: `<h2>Revisão · bacias</h2><ul><li>Divisor de águas delimita a bacia.</li><li>Exorréica × endorréica.</li><li>Rios perenes, intermitentes, efêmeros.</li><li>Lei 9.433/1997: bacia como unidade.</li></ul><p><strong>Teste rápido:</strong> comitê de bacia é instrumento de gestão.</p>`,
    questions: [
      {question:'Bacia hidrográfica é:',options:['um rio isolado','área drenada por um rio e seus afluentes','um lago','um aquífero','uma represa'],answer:1,explanation:'É a unidade territorial de drenagem.'},
      {question:'Rios intermitentes:',options:['nunca secam','secam em parte do ano','correm só em chuvas','são subterrâneos','nascem no mar'],answer:1,explanation:'Comuns no semiárido, onde o estio interrompe o fluxo.'},
      {question:'Bacias endorréicas drenam para:',options:['o oceano','lagos ou regiões interiores','outra bacia','o subsolo','o mar Morto apenas'],answer:1,explanation:'Não alcançam o mar.'},
      {question:'A Lei das Águas de 1997 estabelece:',options:['privatização','bacia como unidade de gestão','fim dos comitês','cobrança única','uso livre'],answer:1,explanation:'Institui a Política Nacional de Recursos Hídricos.'},
      {question:'O divisor de águas é:',options:['o leito do rio','o limite topográfico entre bacias','a foz','o afluente','o aquífero'],answer:1,explanation:'Separa o escoamento para bacias distintas.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Hidrografia Brasileira': {
    intro: 'O Brasil tem a maior reserva de água doce do mundo e rios gigantes — mas também regiões com escassez e rios poluídos.',
    article: `
      <section id="bacias"><h2>Grandes bacias</h2>
      <p>Amazônica (maior do mundo em vazão), Tocantins-Araguaia, São Francisco (o "rio da integração nacional"), Paraná (com Itaipu), Paraguai (Pantanal), Uruguai e bacias do Atlântico.</p>
      <p>Rios de planalto produzem energia; de planície, navegação e pesca.</p></section>
      <section id="caracteristicas"><h2>Características</h2>
      <p>Predomínio de rios perenes e de regime pluvial. A maioria é exorréica, com foz em estuário — apenas o São Francisco e alguns outros têm trechos importantes de navegação.</p>
      <p>O São Francisco nasce em Minas, atravessa a Bahia e deságua entre Sergipe e Alagoas.</p></section>
      <section id="problemas"><h2>Problemas</h2>
      <p>Poluição urbana e industrial, assoreamento, desmatamento de matas ciliares e ocupação de várzeas. O Tietê atravessa a maior metrópole do país poluído em boa parte do curso.</p>
      <p>Gestão por comitês e saneamento são os caminhos apontados.</p></section>`,
    review: `<h2>Revisão · hidrografia brasileira</h2><ul><li>Amazônica: maior vazão do mundo.</li><li>São Francisco: integração nacional.</li><li>Paraná: Itaipu.</li><li>Problemas: poluição e assoreamento.</li></ul><p><strong>Teste rápido:</strong> rio de planalto → potencial hidrelétrico.</p>`,
    questions: [
      {question:'A bacia de maior vazão do mundo é a:',options:['do Paraná','Amazônica','do São Francisco','do Nilo','do Mississippi'],answer:1,explanation:'Escoa cerca de um quinto da água doce superficial do planeta.'},
      {question:'O rio considerado de integração nacional é o:',options:['Tietê','São Francisco','Amazonas','Iguaçu','Doce'],answer:1,explanation:'Atravessa uma região semiárida e é vital para o Nordeste.'},
      {question:'Itaipu está no rio:',options:['Paraná','Amazonas','São Francisco','Uruguai','Tocantins'],answer:0,explanation:'Na divisa entre Brasil e Paraguai.'},
      {question:'Rios de planície são mais adequados para:',options:['hidrelétricas','navegação','mineração','irrigação apenas','psicicultura'],answer:1,explanation:'Menor declividade facilita a navegação.'},
      {question:'Um problema grave da hidrografia brasileira é:',options:['excesso de água','poluição urbana e assoreamento','falta de rios','rios congelados','excesso de navegação'],answer:1,explanation:'Esgoto sem tratamento e perda de matas ciliares degradam os cursos.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Água como Recurso': {
    intro: 'Água doce disponível é pouca e mal distribuída; a crise é de gestão e de acesso, não apenas de quantidade.',
    article: `
      <section id="disponibilidade"><h2>Disponibilidade</h2>
      <p>Cerca de 97,5% da água é salgada. Do restante, boa parte está em geleiras e aquíferos. Apenas uma fração pequena é de fácil acesso em rios e lagos.</p>
      <p>O Brasil concentra cerca de 12% da água doce do mundo, mas 80% dela está na Amazônia, onde vive parcela menor da população.</p></section>
      <section id="usos"><h2>Usos</h2>
      <p>Irrigação responde pela maior parte do consumo mundial, seguida por indústria e abastecimento urbano. No Brasil, irrigação e uso animal crescem com o agronegócio.</p>
      <p>Perdas nas redes urbanas chegam a mais de 30% em muitas cidades.</p></section>
      <section id="crise"><h2>Crise e gestão</h2>
      <p>Escassez, poluição e eventos extremos afetam metrópoles, como a crise hídrica de São Paulo (2014-15). Reúso, redução de perdas, cobrança pelo uso e proteção de mananciais são respostas.</p>
      <p>Água é direito humano reconhecido pela ONU desde 2010, e também mercadoria disputada.</p></section>`,
    review: `<h2>Revisão · água como recurso</h2><ul><li>97,5% salgada.</li><li>Brasil: 12% da doce, 80% na Amazônia.</li><li>Irrigação é o maior uso.</li><li>Perdas urbanas acima de 30%.</li></ul><p><strong>Teste rápido:</strong> crise hídrica é também crise de gestão.</p>`,
    questions: [
      {question:'A maior parte da água do planeta está:',options:['nos rios','nos oceanos','nos aquíferos','nas nuvens','nas plantas'],answer:1,explanation:'Cerca de 97,5% é salgada.'},
      {question:'No Brasil, a maior parte da água doce está:',options:['no Sudeste','na Amazônia','no Nordeste','no Sul','no Pantanal'],answer:1,explanation:'Cerca de 80% na bacia amazônica.'},
      {question:'O maior uso consuntivo de água no mundo é:',options:['irrigação','indústria','residências','energia','lazer'],answer:0,explanation:'A agricultura irrigada responde pela maior parcela.'},
      {question:'Perdas na rede urbana significam:',options:['água tratada desperdiçada','excesso de chuva','falta de rios','aumento de aquíferos','boa gestão'],answer:0,explanation:'Vazamentos comprometem o abastecimento.'},
      {question:'O direito humano à água foi reconhecido pela ONU em:',options:['1992','2000','2010','2015','2020'],answer:2,explanation:'Resolução de 2010 da Assembleia Geral.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Oceanos e Mares': {
    intro: 'Os oceanos regulam o clima, absorvem carbono e sustentam pesca — e estão sob pressão de aquecimento, acidificação e plástico.',
    article: `
      <section id="divisao"><h2>Divisão</h2>
      <p>Pacífico, Atlântico, Índico, Ártico e Austral. Mares são porções menores, como o Mediterrâneo, o Vermelho e o Caribe; alguns são fechados e com alta salinidade.</p>
      <p>Correntes superficiais redistribuem calor; as profundas formam a circulação termohalina.</p></section>
      <section id="funcoes"><h2>Funções</h2>
      <p>Regulação térmica, absorção de CO₂ (cerca de um quarto das emissões), produção de oxigênio por fitoplâncton e ciclos de nutrientes.</p>
      <p>A pesca sustenta milhões de pessoas, com risco de sobrepesca.</p></section>
      <section id="ameacas"><h2>Ameaças</h2>
      <p>Aquecimento e acidificação, branqueamento de corais, elevação do nível do mar, plásticos e ilhas de lixo, como a do Pacífico.</p>
      <p>Zonas Econômicas Exclusivas de 200 milhas definem direitos de exploração — e disputas.</p></section>`,
    review: `<h2>Revisão · oceanos</h2><ul><li>Pacífico, Atlântico, Índico, Ártico, Austral.</li><li>Absorvem CO₂ e regulam clima.</li><li>Acidificação e branqueamento de corais.</li><li>ZEE: 200 milhas.</li></ul><p><strong>Teste rápido:</strong> oceano absorve cerca de 25% do CO₂ emitido.</p>`,
    questions: [
      {question:'O maior oceano é o:',options:['Atlântico','Pacífico','Índico','Ártico','Austral'],answer:1,explanation:'Cobre cerca de um terço da superfície terrestre.'},
      {question:'A acidificação dos oceanos é causada por:',options:['aumento de CO₂','plásticos','derramamento de óleo','pesca','evaporação'],answer:0,explanation:'O CO₂ dissolvido forma ácido carbônico.'},
      {question:'Branqueamento de corais decorre de:',options:['aumento de temperatura e estresse ambiental','excesso de peixes','maré baixa','vento','salinidade baixa'],answer:0,explanation:'O estresse faz o coral expulsar suas algas simbiontes.'},
      {question:'Zona Econômica Exclusiva se estende por:',options:['12 milhas','24 milhas','200 milhas','500 milhas','1.000 milhas'],answer:2,explanation:'Direito de exploração econômica sobre recursos.'},
      {question:'O fitoplâncton é importante porque:',options:['produz oxigênio e baseia a cadeia alimentar','absorve plástico','aquece o mar','gera correntes','causa tsunamis'],answer:0,explanation:'É a base da produtividade marinha.'}
    ]
  }
};
