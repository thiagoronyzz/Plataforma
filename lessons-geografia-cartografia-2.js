// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const geografiaCartografia2 = {
  'geografia::Cartografia::Leitura e Interpretação de Mapas Temáticos': {
    intro: 'Mapa temático é argumento visual: escolhe o que mostrar, com que cores e em que escala. Esta aula ensina a ler os elementos obrigatórios e a desconfiar do que o mapa esconde.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Dois mapas do Brasil mostram a Amazônia em vermelho. Em um, o vermelho é desmatamento; no outro, área protegida. Sem ler a legenda, o mapa mente.</p>
      <p>Mapa temático representa um ou poucos fenômenos — população, clima, uso do solo, fluxos — sobre uma base geográfica.</p>
      <p>Diferente do mapa geral, que mostra vários elementos ao mesmo tempo, o temático escolhe um tema e o destaca.</p></section>

      <section id="elementos"><h2>Os elementos obrigatórios</h2>
      <p>Todo mapa precisa de título, legenda, escala, orientação (norte) e fonte. Em mapas temáticos, a legenda é o elemento mais importante.</p>
      <p>A fonte diz quem produziu o dado e em que ano. Um mapa de desmatamento sem ano é inútil: a situação muda a cada semestre.</p>
      <p>Na prova, quando falta a fonte, isso é informação: o dado não é verificável.</p></section>

      <section id="tipos"><h2>Tipos de mapa temático</h2>
      <p><strong>Coroplético:</strong> áreas coloridas por valor — densidade demográfica por estado, por exemplo.</p>
      <p><strong>Isarítmico:</strong> linhas que unem pontos de mesmo valor — isotermas (temperatura), isoietas (chuva), curvas de nível (altitude).</p>
      <p><strong>De símbolos:</strong> pontos ou círculos proporcionais a um valor — cidades por população, portos por movimento.</p>
      <p><strong>De fluxos:</strong> setas com espessura proporcional — migrações, exportações, correntes marítimas.</p></section>

      <section id="coropletico"><h2>Cuidados com o coroplético</h2>
      <p>O coroplético usa médias por área, e médias escondem desigualdades. Um estado com média alta pode ter regiões muito pobres.</p>
      <p>Áreas grandes chamam mais atenção visual que áreas pequenas, mesmo com populações parecidas — é o problema do mapa eleitoral dos EUA, em que o vermelho parece dominante.</p>
      <p>Por isso existem mapas de densidade e cartogramas, que distorcem o território conforme o dado.</p></section>

      <section id="isopletas"><h2>Isolinhas e curvas de nível</h2>
      <p>Isolinhas nunca se cruzam: cada ponto pertence a um único valor. Quanto mais próximas, maior a variação no espaço.</p>
      <p>Em curvas de nível, linhas próximas indicam encosta íngreme; linhas afastadas, terreno plano.</p>
      <p>Esse é o fundamento da leitura topográfica e aparece muito em questão que pede declividade ou risco de erosão.</p></section>

      <section id="escala"><h2>Escala e generalização no tema</h2>
      <p>Um mapa de biomas em escala nacional não mostra fragmentos de floresta; um mapa municipal mostra. A escala define o que é visível.</p>
      <p>Assim, a conclusão "não há desmatamento" pode ser apenas efeito de escala pequena demais.</p>
      <p>Pergunte sempre: em que escala o fenômeno aparece? Quem ganha com a escolha dessa escala?</p></section>

      <section id="critica"><h2>Leitura crítica</h2>
      <p>Mapas são produzidos por instituições com interesses: agências estatais, empresas, ONGs.</p>
      <p>Mudar a classificação das faixas de cor muda a mensagem. Se o intervalo entre classes é irregular, o destaque visual é dirigido.</p>
      <p>Comparar dois mapas do mesmo tema, de fontes diferentes, é o exercício mais eficaz de leitura crítica.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>O Enem costuma trazer mapa com legenda e pedir uma conclusão. A resposta correta cruza legenda, escala e distribuição espacial.</p>
      <p>Alternativas que ignoram a legenda ou supõem homogeneidade costumam estar erradas.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Mapa temático mostra tudo."</strong> Ele seleciona um fenômeno.</p>
      <p><strong>"Cor mais escura significa mais."</strong> Só se a legenda disser; a convenção não é universal.</p>
      <p><strong>"Média estadual descreve o estado inteiro."</strong> Médias escondem variação interna.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Coroplético:</strong> mapa de áreas coloridas por valor.</p>
      <p><strong>Isolinha:</strong> linha que une pontos de mesmo valor.</p>
      <p><strong>Cartograma:</strong> mapa com áreas distorcidas pelo dado.</p>
      <p>Em uma frase: sem legenda e fonte, mapa é ilustração.</p></section>`,
    review: `<h2>Revisão · mapas temáticos</h2><ul><li>Elementos: título, legenda, escala, orientação e fonte.</li><li>Coroplético: áreas por valor; isolinhas: pontos de mesmo valor.</li><li>Símbolos proporcionais e fluxos completam os tipos.</li><li>Médias por área escondem desigualdades.</li><li>Escala define o que é visível.</li></ul><p><strong>Teste rápido:</strong> a legenda é o coração do mapa temático.</p>`,
    questions: [
      {question:'Um mapa que colore estados conforme a densidade demográfica é do tipo:',options:['isarítmico','coroplético','de fluxos','topográfico','mental'],answer:1,explanation:'Coroplético usa áreas preenchidas por classes de valor.'},
      {question:'Isolinhas em um mapa unem pontos de:',options:['mesma altitude apenas','mesmo valor de um fenômeno','mesma população','mesma área','mesma cor'],answer:1,explanation:'Podem representar temperatura, chuva, pressão ou altitude.'},
      {question:'Curvas de nível muito próximas indicam:',options:['terreno plano','encosta íngreme','rio caudaloso','área urbana','clima seco'],answer:1,explanation:'Quanto mais próximas, maior a variação de altitude no espaço.'},
      {question:'Uma limitação do mapa coroplético é:',options:['não usar cores','esconder desigualdades internas pelas médias','não ter escala','não ter título','ser sempre mundial'],answer:1,explanation:'A média por área apaga a variação dentro da área.'},
      {question:'A ausência de fonte em um mapa temático indica que:',options:['o dado é oficial','o dado não é verificável','o mapa é antigo','a escala é grande','o tema é irrelevante'],answer:1,explanation:'Sem origem e data, não se pode avaliar a confiabilidade.'}
    ]
  },

  'geografia::Cartografia::Sensoriamento Remoto e Geoprocessamento': {
    intro: 'Satélites medem a Terra sem tocá-la. Esta aula explica resolução, bandas espectrais e como o geoprocessamento transforma imagem em decisão — do desmatamento ao risco de enchente.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Quando o Inpe anuncia em julho um aumento do desmatamento na Amazônia, o dado não veio de visita ao local: veio de satélite.</p>
      <p>Sensoriamento remoto é a obtenção de informação sobre a superfície sem contato físico, por meio de sensores em satélites, drones ou aviões.</p>
      <p>Geoprocessamento é o tratamento desses dados em sistemas de informação geográfica (SIG), cruzando camadas para produzir análise.</p></section>

      <section id="passivo"><h2>Sensores passivos e ativos</h2>
      <p>Sensores passivos captam radiação refletida ou emitida pela superfície, dependendo da luz solar. Funcionam mal à noite e sob nuvens.</p>
      <p>Sensores ativos emitem energia e medem o retorno: radar e LiDAR. Por isso imageiam à noite e atravessam nuvens — essencial na Amazônia.</p>
      <p>O radar de abertura sintética (SAR), do programa europeu Copernicus Sentinel-1, é usado para monitorar floresta e inundação.</p></section>

      <section id="resolucao"><h2>As quatro resoluções</h2>
      <p><strong>Espacial:</strong> tamanho do menor elemento distinguível — o pixel. Landsat: 30 m; Sentinel-2: 10 m; satélites comerciais: menos de 1 m.</p>
      <p><strong>Espectral:</strong> número de bandas e largura das faixas. Mais bandas permitem distinguir tipos de vegetação e de solo.</p>
      <p><strong>Temporal:</strong> frequência de revisita. Sentinel-2 revisita a cada 5 dias; Landsat, a cada 16.</p>
      <p><strong>Radiométrica:</strong> sensibilidade a diferenças de intensidade — quantos níveis a imagem registra.</p></section>

      <section id="bandas"><h2>Bandas e índices</h2>
      <p>Cada material reflete de modo característico. A vegetação saudável reflete muito no infravermelho próximo e absorve no vermelho.</p>
      <p>Dessa diferença nasce o NDVI, índice de vegetação, usado para medir vigor e detectar degradação.</p>
      <p>A água absorve quase tudo no infravermelho, o que permite delimitar corpos d'água com precisão.</p></section>

      <section id="inpe"><h2>O monitoramento brasileiro</h2>
      <p>O Inpe opera o PRODES, que mede o desmatamento por corte raso anualmente desde 1988, e o DETER, que alerta em tempo quase real.</p>
      <p>Os dados são públicos, na plataforma TerraBrasilis, e servem a fiscalização, pesquisa e imprensa.</p>
      <p>O MapBiomas, rede de ONGs e universidades, produz mapas anuais de uso do solo com classificação por algoritmos de aprendizado de máquina.</p></section>

      <section id="sig"><h2>O que o SIG faz</h2>
      <p>Um SIG organiza dados em camadas (layers): relevo, hidrografia, uso do solo, população, rede viária. Cada camada tem geometria e atributos.</p>
      <p>Sobreposição (overlay) permite cruzar camadas: áreas de declive alto com áreas ocupadas geram mapa de risco.</p>
      <p>Análise de distância e de vizinhança responde a perguntas como "quantas escolas há em um raio de 2 km?".</p></section>

      <section id="aplicacoes"><h2>Aplicações concretas</h2>
      <p>Defesa civil: mapas de suscetibilidade a deslizamento em encostas ocupadas.</p>
      <p>Agricultura: monitoramento de safra e estimativa de produtividade por talhão.</p>
      <p>Saúde pública: correlação entre focos de dengue e áreas com saneamento precário.</p>
      <p>Esses usos mostram que o dado, sozinho, não decide: a decisão depende de quem interpreta.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>Questões costumam pedir a diferença entre sensor ativo e passivo, ou a relação entre resolução e aplicação.</p>
      <p>Se o texto fala de nuvens e Amazônia, a resposta provável é radar.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Satélite fotografa como uma câmera."</strong> Sensores medem radiação em bandas, não só luz visível.</p>
      <p><strong>"Mais resolução espacial é sempre melhor."</strong> Depende do objetivo: para mapear um continente, 30 m basta.</p>
      <p><strong>"Imagem de satélite é prova definitiva."</strong> Precisa de interpretação e validação de campo.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Pixel:</strong> menor elemento da imagem, ligado à resolução espacial.</p>
      <p><strong>NDVI:</strong> índice de vegetação por diferença normalizada.</p>
      <p><strong>SAR:</strong> radar de abertura sintética, imageia com nuvens.</p>
      <p>Em uma frase: o satélite mede radiação; o SIG transforma medida em mapa.</p></section>`,
    review: `<h2>Revisão · sensoriamento remoto</h2><ul><li>Sensoriamento remoto: informação sem contato físico.</li><li>Passivo depende do Sol; ativo emite (radar, LiDAR).</li><li>Quatro resoluções: espacial, espectral, temporal, radiométrica.</li><li>NDVI mede vigor da vegetação.</li><li>INPE: PRODES e DETER; SIG cruza camadas.</li></ul><p><strong>Teste rápido:</strong> radar atravessa nuvens, câmera óptica não.</p>`,
    questions: [
      {question:'Sensoriamento remoto é definido como:',options:['coleta de amostras no campo','obtenção de informação à distância, sem contato','uso de mapas antigos','medição com trena','fotografia artística'],answer:1,explanation:'Sensores captam radiação sem tocar a superfície.'},
      {question:'Um sensor ativo se diferencia por:',options:['depender do Sol','emitir energia e medir o retorno','ser mais barato','usar apenas luz visível','funcionar só de dia'],answer:1,explanation:'Radar e LiDAR emitem pulsos e medem a resposta.'},
      {question:'A resolução espacial de 10 m significa que:',options:['a imagem tem 10 pixels','cada pixel representa 10 m no terreno','a revisita é de 10 dias','há 10 bandas','a escala é 1:10'],answer:1,explanation:'É o tamanho do menor elemento distinguível.'},
      {question:'O NDVI é usado para:',options:['medir temperatura da água','avaliar vigor e presença de vegetação','calcular população','mapear ruas','medir altitude'],answer:1,explanation:'O índice explora a diferença entre infravermelho e vermelho.'},
      {question:'O PRODES, do Inpe, tem como função:',options:['prever terremotos','medir o desmatamento por corte raso anualmente','mapear áreas urbanas','controlar satélites','distribuir imagens comerciais'],answer:1,explanation:'É o sistema oficial de monitoramento anual da Amazônia Legal.'}
    ]
  },

  'geografia::Cartografia::Mapas Mentais e Percepção do Lugar': {
    intro: 'Cada pessoa carrega um mapa na cabeça — incompleto, afetivo e cheio de atalhos. Esta aula trata da geografia da percepção e de por que o mapa mental importa na prova.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Peça a alguém que desenhe o caminho de casa até a escola. O desenho terá proporções erradas, ruas esquecidas e lugares exagerados.</p>
      <p>Mapa mental é a representação interna que cada pessoa constrói do espaço em que vive, com base em experiência, memória e afeto.</p>
      <p>Ele não é um mapa errado: é outro tipo de mapa, com outra lógica.</p></section>

      <section id="lynch"><h2>Kevin Lynch e a imagem da cidade</h2>
      <p>O urbanista Kevin Lynch estudou, nos anos 1960, como moradores de Boston, Jersey City e Los Angeles descreviam suas cidades.</p>
      <p>Ele identificou cinco elementos: vias (ruas e avenidas), limites (bordas, rios, ferrovias), bairros, pontos nodais (cruzamentos e praças) e marcos (monumentos, edifícios).</p>
      <p>A conclusão é que a cidade legível — com referências claras — é mais fácil de usar e de lembrar.</p></section>

      <section id="topofilia"><h2>Topofilia e lugar</h2>
      <p>O geógrafo Yi-Fu Tuan propôs o conceito de topofilia: o vínculo afetivo entre pessoas e lugares.</p>
      <p>Espaço é abstração; lugar é espaço com significado, carregado de memória. A praça do bairro é espaço para quem passa e lugar para quem a vive.</p>
      <p>Por isso, remoções forçadas produzem sofrimento que não se mede em metros quadrados.</p></section>

      <section id="distorcao"><h2>Distorções sistemáticas</h2>
      <p>Mapas mentais distorcem de modo previsível: exageram o centro e os lugares familiares, encolhem periferias e trechos pouco usados.</p>
      <p>Rotas conhecidas parecem mais curtas do que são; trajetos novos parecem mais longos.</p>
      <p>Também aparecem barreiras invisíveis: ruas que a pessoa nunca atravessa por medo, preconceito ou falta de infraestrutura.</p></section>

      <section id="criancas"><h2>Percepção e idade</h2>
      <p>Crianças pequenas constroem mapas egocêntricos, centrados em si, com pouca noção de distância.</p>
      <p>Com o tempo, o mapa se torna objetivo e amplia-se o raio de autonomia — o que hoje acontece mais tarde, com a redução do espaço de brincar na rua.</p>
      <p>Esse encolhimento tem consequência: menos exploração autônoma, menos conhecimento do território.</p></section>

      <section id="genero"><h2>Gênero, classe e mobilidade</h2>
      <p>O mapa mental de uma mulher em área urbana costuma excluir ruas e horários considerados inseguros — restrição real, não imaginária.</p>
      <p>Quem depende de transporte público tem um mapa organizado por linhas e horários, não por distância.</p>
      <p>Assim, percepção espacial não é só psicologia: é geografia social.</p></section>

      <section id="aplicacao"><h2>Onde isso é usado</h2>
      <p>Planejamento participativo usa mapas mentais para ouvir moradores sobre problemas do bairro, antes de propor intervenções.</p>
      <p>Educação geográfica trabalha o mapa mental para alfabetizar cartograficamente: do desenho do quintal ao mapa do município.</p>
      <p>Marketing e turismo também recorrem a ele, ao construir imagens de cidade que vendem destinos.</p>      <p>No debate sobre risco, mapas mentais revelam quais ruas a população evita antes de qualquer dado oficial de ocorrência. Em processos participativos, desenhar o bairro em conjunto faz aparecer conflitos e usos que o mapa técnico não registra — e é aí que o conceito vira instrumento de política pública.</p>
      </section>

      <section id="prova"><h2>Na prova</h2>
      <p>O tema aparece em questões sobre lugar, identidade e percepção. A chave é distinguir espaço (abstrato) de lugar (com significado).</p>
      <p>Se o texto fala de vínculo afetivo, a resposta tende a envolver topofilia ou identidade territorial.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Mapa mental é mapa errado."</strong> É representação com outra lógica.</p>
      <p><strong>"Percepção do espaço é igual para todos."</strong> Varia por idade, gênero, classe e experiência.</p>
      <p><strong>"Topofilia é só nostalgia."</strong> É vínculo que orienta práticas e mobiliza defesa do lugar.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Mapa mental:</strong> representação interna e afetiva do espaço vivido.</p>
      <p><strong>Topofilia:</strong> vínculo afetivo entre pessoa e lugar.</p>
      <p><strong>Legibilidade urbana:</strong> facilidade de reconhecer e navegar na cidade.</p>
      <p>Em uma frase: antes do mapa de papel, existe o mapa de quem vive.</p></section>`,
    review: `<h2>Revisão · mapas mentais</h2><ul><li>Mapa mental é representação afetiva do espaço vivido.</li><li>Lynch: vias, limites, bairros, nodais e marcos.</li><li>Tuan: topofilia liga pessoa e lugar.</li><li>Distorções: centro exagerado, periferia encolhida.</li><li>Percepção varia por idade, gênero e classe.</li></ul><p><strong>Teste rápido:</strong> lugar é espaço com significado.</p>`,
    questions: [
      {question:'Mapa mental, em geografia, é:',options:['um mapa com erro de escala','a representação interna e afetiva do espaço vivido','um mapa sem legenda','um croqui oficial','uma projeção distorcida'],answer:1,explanation:'É a imagem do espaço construída pela experiência.'},
      {question:'Os cinco elementos da imagem da cidade, segundo Lynch, incluem:',options:['clima, relevo, solo, vegetação e água','vias, limites, bairros, pontos nodais e marcos','título, legenda, escala, fonte e norte','população, renda, IDH, PIB e área','rotação, translação, solstício, equinócio e fuso'],answer:1,explanation:'São os elementos que tornam a cidade legível.'},
      {question:'O conceito de topofilia, de Yi-Fu Tuan, designa:',options:['medo do espaço público','vínculo afetivo entre pessoas e lugares','estudo de mapas topográficos','planejamento urbano','migração pendular'],answer:1,explanation:'É a relação afetiva com o lugar.'},
      {question:'Uma distorção comum nos mapas mentais é:',options:['exagerar a periferia','ampliar o centro e encolher áreas distantes','eliminar o caminho de casa','ignorar marcos','não ter escala'],answer:1,explanation:'O que é familiar e central ocupa mais espaço mental.'},
      {question:'Dizer que lugar é espaço com significado implica que:',options:['todo espaço é lugar','a experiência e a memória transformam espaço em lugar','lugar é sinônimo de território','espaço é sempre afetivo','lugar não tem escala'],answer:1,explanation:'O sentido atribuído pela vivência cria o lugar.'}
    ]
  },

  'geografia::Cartografia::GNSS, GPS e Geolocalização': {
    intro: 'O GPS é um sistema norte-americano; GNSS é a família inteira. Esta aula separa os conceitos, explica como o sinal é calculado e por que errar 3 metros pode custar caro.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>O aplicativo de transporte sabe onde você está com poucos metros de erro. Isso é possível porque receptores calculam distâncias a satélites.</p>
      <p>GNSS (Global Navigation Satellite System) é o nome genérico dos sistemas de navegação por satélite. GPS é apenas o sistema dos Estados Unidos.</p>
      <p>Os principais são GPS (EUA), GLONASS (Rússia), Galileo (União Europeia), BeiDou (China) e o regional QZSS (Japão).</p></section>

      <section id="triangulacao"><h2>Como o receptor calcula</h2>
      <p>Cada satélite transmite sua posição e o instante do envio. O receptor mede o tempo de viagem do sinal e calcula a distância.</p>
      <p>Com três satélites, a posição é determinada; com quatro, corrige-se também o erro do relógio do receptor.</p>
      <p>O erro típico é de 3 a 10 metros em receptores civis, porque o sinal civil é propositalmente menos preciso que o militar.</p></section>

      <section id="precisao"><h2>Precisão e correções</h2>
      <p>Técnicas diferenciais elevam a precisão: DGPS usa uma estação de referência em terra; RTK chega a centímetros.</p>
      <p>RTK é usado em topografia, agricultura de precisão e obras de engenharia — máquinas que nivelam terreno sem operador humano guiando.</p>
      <p>Em áreas urbanas densas, prédios causam reflexão do sinal (multipath), aumentando o erro.</p></section>

      <section id="limites"><h2>Limites e dependência</h2>
      <p>GNSS não funciona bem em interiores, túneis e cânions urbanos. Por isso os celulares combinam GNSS com Wi-Fi, torres de celular e sensores.</p>
      <p>Quando o sinal cai, o aparelho passa a estimar por inércia — daí o rastreamento "pular" em viagens de metrô.</p>
      <p>Também há vulnerabilidade a interferência e a ataque de falsificação de sinal (spoofing), com riscos para navegação de navios e aviões.</p></section>

      <section id="soberania"><h2>Soberania e dependência tecnológica</h2>
      <p>A existência de vários sistemas é resposta a risco estratégico: depender do GPS americano significa depender de decisão estrangeira.</p>
      <p>A União Europeia criou o Galileo justamente para não perder o serviço em caso de restrição política.</p>
      <p>O Brasil não tem constelação própria; usa os sistemas disponíveis e mantém o Instituto Brasileiro de Geografia e Estatística e o Sistema Geodésico Brasileiro para referenciais precisos.</p></section>

      <section id="geodesia"><h2>Do dado ao mapa</h2>
      <p>Coordenadas de GPS precisam de datum: o modelo de forma da Terra usado como referência. O padrão atual é o SIRGAS2000 no Brasil, que substituiu o SAD69.</p>
      <p>Comparar coordenadas de data diferentes sem conversão gera deslocamentos de dezenas de metros.</p>
      <p>Também se converte o elipsoide para o geoide, corrigindo a altitude.</p></section>

      <section id="aplicacoes"><h2>O que a geolocalização mudou</h2>
      <p>Logística: rastreamento de frota e otimização de rotas, com redução de custo.</p>
      <p>Gestão pública: cadastro territorial, fiscalização ambiental, defesa civil.</p>
      <p>Vida cotidiana: transporte por aplicativo, mapas e recomendação de lugares. E vigilância: os mesmos dados permitem monitorar pessoas.</p>      <p>Aplicativos de entrega e transporte usam o GNSS para distribuir corridas e avaliar entregadores, o que criou uma forma nova de controle do trabalho. Ao mesmo tempo, o rastreamento de frotas reduziu roubos de carga e melhorou a logística de grãos no interior do país.</p>
      </section>

      <section id="prova"><h2>Na prova</h2>
      <p>Se a questão trata de precisão, procure a tecnologia usada (RTK, DGPS). Se trata de soberania, procure a pluralidade de constelações.</p>
      <p>Confundir GPS com GNSS é o erro conceitual mais comum.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"GPS e GNSS são sinônimos."</strong> GPS é um dos sistemas de GNSS.</p>
      <p><strong>"O celular usa só satélites."</strong> Combina redes e sensores.</p>
      <p><strong>"Coordenada é sempre a mesma."</strong> Depende do datum.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>GNSS:</strong> conjunto dos sistemas de navegação por satélite.</p>
      <p><strong>RTK:</strong> técnica de correção que chega a centímetros.</p>
      <p><strong>Datum:</strong> referencial geodésico para coordenadas.</p>
      <p>Em uma frase: satélite dá posição; datum dá o mapa.</p></section>`,
    review: `<h2>Revisão · GNSS e GPS</h2><ul><li>GNSS é o conjunto; GPS é o sistema americano.</li><li>Quatro satélites corrigem posição e relógio.</li><li>Erro civil de 3 a 10 m; RTK chega a centímetros.</li><li>Galileo e BeiDou reduzem dependência estratégica.</li><li>Datum (SIRGAS2000) converte coordenada em mapa.</li></ul><p><strong>Teste rápido:</strong> GPS é um GNSS, não o contrário.</p>`,
    questions: [
      {question:'A relação entre GPS e GNSS é que:',options:['são sinônimos','GPS é um dos sistemas de GNSS','GNSS é uma versão antiga do GPS','GPS é europeu','GNSS só existe na Ásia'],answer:1,explanation:'GNSS é o termo genérico; GPS é o sistema dos EUA.'},
      {question:'São necessários quatro satélites para:',options:['aumentar a velocidade','determinar posição e corrigir o relógio do receptor','medir temperatura','acessar internet','calibrar a bússola'],answer:1,explanation:'O quarto satélite corrige o erro de sincronia do relógio.'},
      {question:'A técnica RTK permite precisão:',options:['de dezenas de metros','centimétrica','de quilômetros','apenas em alto-mar','só diurna'],answer:1,explanation:'DGPS e RTK usam correções diferenciais, chegando a centímetros.'},
      {question:'A criação do Galileo pela União Europeia está ligada a:',options:['turismo','soberania e independência tecnológica','redução de custos de celular','agricultura','clima'],answer:1,explanation:'Evita depender de decisão estrangeira sobre o sinal.'},
      {question:'No Brasil, o datum adotado atualmente é o:',options:['SAD69','WGS72','SIRGAS2000','NAD27','ED50'],answer:2,explanation:'O SIRGAS2000 substituiu o SAD69 como referencial oficial.'}
    ]
  },

  'geografia::Cartografia::Cartografia Digital e Webmaps': {
    intro: 'Mapa hoje é camada, não folha. Esta aula explica tiles, WebMap Services, OpenStreetMap e o que muda quando qualquer pessoa pode editar o mapa do mundo.',
    article: `
      <section id="comecando"><h2>Começando do zero</h2>
      <p>Você abre um mapa no celular e arrasta com o dedo. Em segundos, aparecem quadras, nomes de rua e horários de ônibus.</p>
      <p>Cartografia digital é a produção de mapas em ambiente computacional, com dados georreferenciados e atualização contínua.</p>
      <p>A diferença central em relação ao mapa de papel: o mapa digital é interativo, escalável e atualizável — às vezes em tempo real.</p></section>

      <section id="tiles"><h2>Como o webmap carrega</h2>
      <p>O mapa é dividido em quadros chamados tiles, organizados em níveis de zoom. Cada nível dobra a resolução do anterior.</p>
      <p>Ao arrastar, o navegador baixa apenas os tiles da área visível. É por isso que o mapa abre rápido mesmo cobrindo o planeta.</p>
      <p>O padrão mais difundido (z/x/y) foi popularizado pelo Google Maps e é usado por quase todos os serviços.</p></section>

      <section id="camadas"><h2>Camadas e serviços</h2>
      <p>Sobre a base do mapa, sobrepõem-se camadas: trânsito, relevo, pontos de interesse, dados do usuário.</p>
      <p>Em ambiente profissional, os dados vêm por serviços padronizados: WMS (imagem) e WFS (vetor), do consórcio OGC.</p>
      <p>Assim, um órgão público publica a camada uma vez e diversos sistemas a consomem.</p></section>

      <section id="osm"><h2>OpenStreetMap e produção colaborativa</h2>
      <p>O OpenStreetMap, criado em 2004, é um mapa do mundo construído por voluntários, com dados abertos sob licença livre.</p>
      <p>Funciona como a Wikipédia dos mapas: qualquer pessoa pode editar, e a qualidade depende da comunidade local.</p>
      <p>Em países com cartografia oficial incompleta, o OSM preenche lacunas — e serve a ajuda humanitária após terremotos e enchentes.</p></section>

      <section id="neocartografia"><h2>Neocartografia e poder</h2>
      <p>A produção de mapas deixou de ser monopólio do Estado. Qualquer celular gera dados georreferenciados.</p>
      <p>Isso democratiza, mas concentra: as grandes plataformas detêm dados de deslocamento de milhões de pessoas.</p>
      <p>Críticas apontam que mapas comerciais podem privilegiar áreas de interesse econômico e invisibilizar periferias e territórios tradicionais.</p></section>

      <section id="brasil"><h2>Cartografia digital no Brasil</h2>
      <p>O IBGE mantém a Base Cartográfica Contínua e o portal de dados georreferenciados; o Inpe oferece o TerraBrasilis.</p>
      <p>O Cadastro Ambiental Rural (CAR) registra propriedades e passivos ambientais em base digital, com dados declaratórios.</p>
      <p>Ferramentas como o Google Earth Engine permitem analisar séries históricas de imagens sem baixar arquivos.</p></section>

      <section id="privacidade"><h2>Geolocalização e privacidade</h2>
      <p>Serviços de mapa registram trajetos, tempos e locais frequentes. Esses dados são valiosos para publicidade e para investigação.</p>
      <p>A Lei Geral de Proteção de Dados (Lei 13.709/2018) trata dados de localização como dados pessoais, exigindo base legal e transparência.</p>
      <p>Há ainda o risco de "vigilância por design": funções de compartilhamento ativadas por padrão.</p></section>

      <section id="prova"><h2>Na prova</h2>
      <p>O tema aparece em questões sobre tecnologia, redes e território. A chave é a mudança de escala de produção: do Estado ao usuário.</p>
      <p>Se a questão fala de participação cidadã, procure produção colaborativa; se fala de risco, procure concentração de dados.</p></section>

      <section id="equivocos"><h2>Equívocos frequentes</h2>
      <p><strong>"Mapa digital é o mapa de papel na tela."</strong> Ele é interativo, em camadas e atualizável.</p>
      <p><strong>"OpenStreetMap é menos confiável por ser aberto."</strong> A qualidade varia, mas os dados são auditáveis.</p>
      <p><strong>"Geolocalização é só conveniência."</strong> Envolve privacidade e poder.</p></section>

      <section id="glossario"><h2>Glossário e síntese</h2>
      <p><strong>Tile:</strong> fragmento quadrado da imagem do mapa.</p>
      <p><strong>WMS:</strong> serviço padronizado que entrega mapas como imagem.</p>
      <p><strong>Neocartografia:</strong> produção de mapas por usuários não especialistas.</p>
      <p>Em uma frase: o mapa virou serviço, e serviço tem dono.</p></section>`,
    review: `<h2>Revisão · cartografia digital</h2><ul><li>Webmap usa tiles por nível de zoom.</li><li>Camadas vêm de serviços como WMS e WFS.</li><li>OpenStreetMap: produção colaborativa desde 2004.</li><li>Neocartografia amplia autores e concentra dados.</li><li>LGPD trata localização como dado pessoal.</li></ul><p><strong>Teste rápido:</strong> mapa digital é camada viva, não folha impressa.</p>`,
    questions: [
      {question:'Os tiles de um webmap servem para:',options:['armazenar fotos','carregar apenas a área visível do mapa','medir distâncias','definir a projeção','calcular fusos'],answer:1,explanation:'O mapa é dividido em quadros por nível de zoom.'},
      {question:'O OpenStreetMap se caracteriza por:',options:['ser produzido apenas por empresas','ser colaborativo e de dados abertos','não ter licença','ser restrito à Europa','não usar satélites'],answer:1,explanation:'Voluntários editam e os dados são livres.'},
      {question:'O conceito de neocartografia se refere à:',options:['cartografia feita por satélites','produção de mapas por usuários não especialistas','volta do mapa de papel','cartografia náutica','projeção de Mercator'],answer:1,explanation:'Amplia quem produz mapas, para além do Estado.'},
      {question:'A LGPD trata dados de localização como:',options:['dados anônimos','dados pessoais, com proteção legal','informação pública irrestrita','dados estatísticos','propriedade do Estado'],answer:1,explanation:'Localização identifica hábitos e pode expor a pessoa.'},
      {question:'Serviços padronizados como WMS e WFS permitem:',options:['editar fotos','publicar e consumir camadas geoespaciais','calcular população','medir temperatura','armazenar vídeos'],answer:1,explanation:'São padrões do OGC para compartilhar dados geográficos.'}
    ]
  }
};
