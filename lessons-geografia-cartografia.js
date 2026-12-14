// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const geografiaCartografia = {
  'geografia::Cartografia::Movimentos da Terra': {
    intro: 'Rotação e translação não são apenas dois nomes: organizam horas, estações, solstícios e a inclinação do eixo.',
    article: `
      <section id="rotacao"><h2>Rotação</h2>
      <p>A Terra gira em torno do próprio eixo de oeste para leste, em cerca de 23h56min. Esse movimento produz a sucessão de dias e noites e a diferença de horas entre fusos.</p>
      <p>Como o eixo é inclinado, a duração do dia varia com a latitude ao longo do ano.</p></section>
      <section id="translacao"><h2>Translação e estações</h2>
      <p>O movimento ao redor do Sol leva cerca de 365,25 dias. A inclinação de 23,5°, e não a distância ao Sol, causa as estações.</p>
      <p>Aproximação e afastamento máximo definem periélio (janeiro) e afélio (julho), sem relação direta com o verão.</p></section>
      <section id="pontos"><h2>Solstícios e equinócios</h2>
      <p>Nos solstícios, um hemisfério recebe mais luz: junho marca inverno no Sul e verão no Norte; dezembro, o contrário.</p>
      <p>Nos equinócios de março e setembro, o dia e a noite têm duração quase igual. Trópicos e círculos polares delimitam a incidência solar e a ocorrência de dia e noite polares.</p></section>`,
    review: `<h2>Revisão · movimentos da Terra</h2><ul><li>Rotação: 23h56min, gera dias e fusos.</li><li>Translação: 365,25 dias.</li><li>Estações pela inclinação de 23,5°.</li><li>Periélio em janeiro, afélio em julho.</li></ul><p><strong>Teste rápido:</strong> as estações não resultam da distância ao Sol.</p>`,
    questions: [
      {question:'O movimento de rotação produz:',options:['as estações','a sucessão de dias e noites','os solstícios','a inclinação do eixo','o afélio'],answer:1,explanation:'A rotação gera a alternância entre dia e noite.'},
      {question:'As estações do ano devem-se a:',options:['distância ao Sol','inclinação do eixo de 23,5°','velocidade da rotação','maré','rotação da galáxia'],answer:1,explanation:'A inclinação altera a incidência solar ao longo do ano.'},
      {question:'Em dezembro, é verão:',options:['no Hemisfério Norte','no Hemisfério Sul','nos dois','em nenhum','no Polo Norte'],answer:1,explanation:'O Sul recebe mais radiação inclinada ao Sol.'},
      {question:'O periélio ocorre em:',options:['janeiro','março','julho','setembro','dezembro'],answer:0,explanation:'A Terra está mais próxima do Sol no início do ano.'},
      {question:'A duração do dia varia ao longo do ano por causa de:',options:['rotação mais rápida','inclinação do eixo e translação','marés','a Lua','movimento do Sol'],answer:1,explanation:'A inclinação muda o ângulo de incidência e as horas de luz.'}
    ]
  },
  'geografia::Cartografia::Coordenadas Geográficas': {
    intro: 'Latitude, longitude e altitude localizam qualquer ponto. Sem esses três dados, um mapa perde precisão.',
    article: `
      <section id="latitude"><h2>Latitude</h2>
      <p>Latitude é o ângulo entre o ponto e a linha do Equador, medida de 0° a 90° norte ou sul. Define zonas climáticas: intertropical, temperada e polar.</p>
      <p>Paralelos são círculos paralelos ao Equador: trópicos e círculos polares marcam limites luminosos.</p></section>
      <section id="longitude"><h2>Longitude</h2>
      <p>Longitude é o ângulo em relação ao Meridiano de Greenwich, de 0° a 180° leste ou oeste. Determina a hora e, com a latitude, a posição.</p>
      <p>Meridianos se encontram nos polos. Ao contrário dos paralelos, todos têm o mesmo comprimento.</p></section>
      <section id="aplicacao"><h2>Leitura e aplicação</h2>
      <p>Escreve-se primeiro a latitude e depois a longitude, com hemisfério. São Paulo, por exemplo, está próxima de 23°33′S e 46°38′W.</p>
      <p>Cada grau se divide em 60 minutos e cada minuto em 60 segundos. A altitude completa a localização, embora não seja coordenada geográfica.</p></section>`,
    review: `<h2>Revisão · coordenadas</h2><ul><li>Latitude: Equador, 0–90° N/S.</li><li>Longitude: Greenwich, 0–180° L/O.</li><li>Meridianos iguais em comprimento; paralelos não.</li><li>Altura: 1° = 60′; 1′ = 60″.</li></ul><p><strong>Teste rápido:</strong> Greenwich define a longitude, não a latitude.</p>`,
    questions: [
      {question:'Latitude é medida a partir:',options:['Greenwich','do Equador','do trópico','do polo','do nível do mar'],answer:1,explanation:'Varia de 0° no Equador a 90° nos polos.'},
      {question:'Os meridianos:',options:['são paralelos entre si','têm o mesmo comprimento e se encontram nos polos','medem latitude','são 180','não existem'],answer:1,explanation:'Todos partem de um polo ao outro.'},
      {question:'A longitude determina:',options:['a altitude','a hora local e a posição leste-oeste','a zona climática','a maré','o relevo'],answer:1,explanation:'Cada 15° correspondem a uma hora.'},
      {question:'A notação 23°33′S, 46°38′W refere-se a:',options:['Rio de Janeiro','São Paulo','Salvador','Manaus','Brasília'],answer:1,explanation:'Coordenadas aproximadas da cidade de São Paulo.'},
      {question:'A zona intertropical situa-se:',options:['entre os círculos polares','entre os trópicos','acima do círculo polar','no polo','em Greenwich'],answer:1,explanation:'Entre o Trópico de Câncer e o de Capricórnio.'}
    ]
  },
  'geografia::Cartografia::Fusos Horários': {
    intro: 'Cada 15° de longitude equivalem a uma hora. Com isso, é possível calcular a hora em qualquer lugar do mundo.',
    article: `
      <section id="logica"><h2>Lógica dos fusos</h2>
      <p>A Terra gira 360° em 24h, ou 15° por hora. Por isso o mundo foi dividido em 24 fusos de 15° cada, contados a partir de Greenwich.</p>
      <p>A leste de Greenwich as horas são adiantadas; a oeste, atrasadas.</p></section>
      <section id="brasil"><h2>Fusos no Brasil</h2>
      <p>O país tem quatro fusos oficiais: UTC−2 (Fernando de Noronha), UTC−3 (Brasília, Sudeste, Nordeste, Sul e parte do Norte), UTC−4 (Amazonas, Rondônia, Mato Grosso e Mato Grosso do Sul) e UTC−5 (Acre e oeste do Amazonas).</p>
      <p>O horário de verão, quando adotado, adiantava uma hora nas regiões Sul, Sudeste e Centro-Oeste.</p></section>
      <section id="calculo"><h2>Cálculo</h2>
      <p>Some ou subtraia a diferença de fusos conforme a direção. Se em Brasília são 12h, em Londres (UTC+0) são 15h; em Manaus (UTC−4), 11h.</p>
      <p>A Linha Internacional de Data, no Pacífico, separa dias diferentes: cruzá-la para oeste avança um dia.</p></section>`,
    review: `<h2>Revisão · fusos</h2><ul><li>15° = 1 hora.</li><li>Leste adianta; oeste atrasa.</li><li>Brasil: UTC−2 a UTC−5.</li><li>Linha de Data: muda o dia.</li></ul><p><strong>Teste rápido:</strong> Brasília 12h → Londres 15h.</p>`,
    questions: [
      {question:'Cada fuso horário corresponde a:',options:['10°','15°','20°','30°','45°'],answer:1,explanation:'360° dividido por 24 horas resulta em 15° por hora.'},
      {question:'Em relação a Greenwich, locais a leste têm horas:',options:['atrasadas','adiantadas','iguais','sem fuso','nulas'],answer:1,explanation:'O Sol nasce primeiro a leste.'},
      {question:'O fuso oficial de Brasília é:',options:['UTC−2','UTC−3','UTC−4','UTC−5','UTC+3'],answer:1,explanation:'Brasília está em UTC−3.'},
      {question:'Se em Londres são 10h, em Manaus (UTC−4) são:',options:['6h','7h','10h','14h','15h'],answer:0,explanation:'Manaus está quatro horas atrás de Greenwich.'},
      {question:'A Linha Internacional de Data serve para:',options:['marcar o Equador','definir a mudança de dia','medir latitude','dividir hemisférios','marcar fusos'],answer:1,explanation:'Cruzá-la altera a data em um dia.'}
    ]
  },
  'geografia::Cartografia::Projeções Cartográficas': {
    intro: 'Nenhum mapa plano reproduz a esfera sem perdas. Toda projeção escolhe o que preservar: área, forma, distância ou direção.',
    article: `
      <section id="conceito"><h2>Por que projetar</h2>
      <p>Projetar é transferir a superfície curva para o plano. Sempre há distorção; a escolha depende do objetivo do mapa.</p>
      <p>Cilíndricas, cônicas e azimutais descrevem superfícies de projeção; conformes preservam ângulos, e equivalentes preservam áreas.</p></section>
      <section id="exemplos"><h2>Exemplos</h2>
      <p>Mercator (1569) é conforme: preserva rumos e serve à navegação, mas amplia áreas polares — a Groenlândia parece maior que o continente africano.</p>
      <p>Peters é equivalente e mostra áreas reais, com formas alongadas. Robinson e Mollweide buscam equilíbrio, e a azimutal polar é usada em rotas aéreas.</p></section>
      <section id="politica"><h2>Dimensão política</h2>
      <p>A escolha da projeção é ideológica: Mercator reforçou a centralidade europeia; projeções com Sul no topo questionam essa hierarquia.</p>
      <p>Por isso todo mapa deve informar a projeção e a fonte.</p></section>`,
    review: `<h2>Revisão · projeções</h2><ul><li>Toda projeção distorce.</li><li>Mercator: conforme, amplia polos.</li><li>Peters: equivalente, áreas reais.</li><li>Robinson: equilíbrio.</li></ul><p><strong>Teste rápido:</strong> Groenlândia parece maior que a África em Mercator.</p>`,
    questions: [
      {question:'Toda projeção cartográfica:',options:['preserva todas as propriedades','apresenta algum tipo de distorção','elimina a escala','dispensa coordenadas','é equivalente'],answer:1,explanation:'É impossível representar a esfera no plano sem perdas.'},
      {question:'Mercator é uma projeção:',options:['equivalente','conforme','azimutal','cônica','sem distorção'],answer:1,explanation:'Preserva ângulos e rumos, sendo útil à navegação.'},
      {question:'Uma crítica comum a Mercator é:',options:['exagerar a África','ampliar áreas de altas latitudes','reduzir a Europa','não ter escala','ser recente'],answer:1,explanation:'Regiões polares aparecem muito maiores que as reais.'},
      {question:'Projeção equivalente preserva:',options:['ângulos','áreas','direções','distâncias','rumos'],answer:1,explanation:'Mantém proporção entre áreas representadas.'},
      {question:'Colocar o Sul no topo do mapa é uma escolha:',options:['técnica e neutra','política e cultural','obrigatória','matemática','histórica apenas'],answer:1,explanation:'Questiona a centralidade europeia imposta pela cartografia clássica.'}
    ]
  },
  'geografia::Cartografia::Escalas': {
    intro: 'Escala é a razão entre o mapa e o real. Escolher bem evita tanto um mapa ilegível quanto uma planta inútil.',
    article: `
      <section id="tipos"><h2>Numérica e gráfica</h2>
      <p>Escala numérica é uma fração: 1:50.000 significa que 1 cm no mapa equivale a 50.000 cm, ou 500 m, no terreno. A gráfica usa uma barra graduada e resiste à redução por fotocópia.</p>
      <p>Quanto maior o denominador, menor a escala e menor o nível de detalhe.</p></section>
      <section id="calculo"><h2>Cálculos</h2>
      <p>Distância real = distância no mapa × denominador. Se 4 cm em 1:100.000, então 4 × 100.000 = 400.000 cm = 4 km.</p>
      <p>Área varia com o quadrado da escala: dobrar a escala quadruplica a área representada.</p></section>
      <section id="uso"><h2>Escolha de escala</h2>
      <p>Mapas pequenos (1:5.000.000) mostram países; médios (1:250.000) regiões; grandes (1:10.000) bairros. Plantas usam 1:1.000 ou menos.</p>
      <p>Generalização cartográfica implica selecionar e simplificar feições ao reduzir a escala.</p></section>`,
    review: `<h2>Revisão · escalas</h2><ul><li>1:50.000 → 1 cm = 500 m.</li><li>Denominador grande = menos detalhe.</li><li>Distância real = medida × denominador.</li><li>Área cresce com o quadrado.</li></ul><p><strong>Teste rápido:</strong> 1:10.000 é maior escala que 1:1.000.000.</p>`,
    questions: [
      {question:'Na escala 1:50.000, 1 cm no mapa corresponde a:',options:['50 m','500 m','5 km','50 km','500 km'],answer:1,explanation:'50.000 cm equivalem a 500 metros.'},
      {question:'Quanto maior o denominador da escala:',options:['maior o detalhe','menor o detalhe','maior a área do papel','maior a altitude','menor a legenda'],answer:1,explanation:'A redução aumenta a área representada e reduz detalhes.'},
      {question:'4 cm em 1:100.000 correspondem a:',options:['400 m','4 km','40 km','400 km','40 m'],answer:1,explanation:'4 × 100.000 cm = 400.000 cm = 4 km.'},
      {question:'A escala gráfica tem vantagem de:',options:['ser mais bonita','manter a validade em ampliações ou reduções','dispensar cálculo','usar graus','não ter erro'],answer:1,explanation:'Ela se amplia junto com a imagem reproduzida.'},
      {question:'Uma planta de bairro usaria escala:',options:['1:10.000 ou maior','1:250.000','1:1.000.000','1:5.000.000','1:50.000.000'],answer:0,explanation:'Detalhamento exige denominador pequeno.'}
    ]
  },
  'geografia::Cartografia::Leitura e Interpretação de Mapas Temáticos': {
    intro: 'Mapa temático não é enfeite: ele representa um fenômeno por meio de variáveis visuais e precisa ser lido com método.',
    article: `
      <section id="elementos"><h2>Elementos obrigatórios</h2>
      <p>Título, legenda, escala, orientação, fonte e data. A legenda conecta cores e símbolos ao significado; sem ela o mapa é apenas desenho.</p>
      <p>A data é crucial: mapas de desmatamento ou população mudam rapidamente.</p></section>
      <section id="tipos"><h2>Tipos de mapa</h2>
      <p>Coropléticos usam cores por área (densidade demográfica); isarítmicos usam linhas de igual valor (isotermas, isoietas); de fluxo usam setas (migração); de pontos mostram distribuição.</p>
      <p>Anamorfoses distorcem o território conforme o dado, como população ou PIB.</p></section>
      <section id="leitura"><h2>Roteiro de leitura</h2>
      <p>Identifique o fenômeno, a variável visual, a escala e a fonte; depois relacione com o contexto histórico. Cuidado com classes desiguais na legenda, que podem exagerar contrastes.</p>
      <p>Comparar dois mapas do mesmo fenômeno em datas distintas revela tendências.</p></section>`,
    review: `<h2>Revisão · mapas temáticos</h2><ul><li>Título, legenda, escala, fonte, data.</li><li>Coroplético × isarítmico × fluxo.</li><li>Anamorfose distorce pelo dado.</li><li>Classes de legenda afetam a leitura.</li></ul><p><strong>Teste rápido:</strong> isoterma é linha de igual temperatura.</p>`,
    questions: [
      {question:'Um mapa coroplético representa o dado por:',options:['setas','cores por área','pontos','linhas de igual valor','símbolos pontuais'],answer:1,explanation:'Cada área recebe cor conforme a classe do valor.'},
      {question:'Isotermas são linhas de igual:',options:['chuva','temperatura','altitude','pressão','população'],answer:1,explanation:'Iso = igual; termo = temperatura.'},
      {question:'Sem legenda, um mapa temático:',options:['fica mais claro','perde a capacidade de comunicar o dado','mantém a informação','dispensa fonte','vira planta'],answer:1,explanation:'A legenda é o que atribui significado às cores.'},
      {question:'Uma anamorfose representa:',options:['relevo em 3D','território distorcido pelo valor do dado','rotas','curvas de nível','fronteiras exatas'],answer:1,explanation:'O tamanho das áreas é proporcional ao fenômeno.'},
      {question:'Comparar mapas de desmatamento de anos diferentes permite:',options:['medir altitude','identificar tendência temporal','definir latitude','calcular fuso','saber a projeção'],answer:1,explanation:'A série temporal revela avanço ou recuo do fenômeno.'}
    ]
  },
  'geografia::Cartografia::Sensoriamento Remoto e Geoprocessamento': {
    intro: 'Satélites e SIG transformaram a geografia: hoje é possível medir desmatamento em tempo quase real.',
    article: `
      <section id="sensoriamento"><h2>Sensoriamento remoto</h2>
      <p>É a obtenção de informação à distância, pela energia refletida ou emitida. Sensores passivos dependem da luz solar; ativos, como o radar, emitem sinal e funcionam à noite e sob nuvens.</p>
      <p>A resolução pode ser espacial (tamanho do pixel), espectral (faixas), temporal (frequência) e radiométrica.</p></section>
      <section id="aplicacoes"><h2>Aplicações</h2>
      <p>O INPE monitora a Amazônia pelo PRODES e pelo DETER, e o Brasil usa imagens para agricultura, desastres e queimadas. O Landsat, desde 1972, é referência histórica.</p>
      <p>Índices como o NDVI indicam vigor da vegetação e ajudam a separar floresta de pasto.</p></section>
      <section id="sig"><h2>Geoprocessamento</h2>
      <p>SIG integra camadas de dados georreferenciados e permite sobrepor, medir e modelar. É base do cadastro ambiental rural e do planejamento urbano.</p>
      <p>Dados raster (pixels) e vetoriais (pontos, linhas, polígonos) são combinados em análises de risco e logística.</p></section>`,
    review: `<h2>Revisão · sensoriamento e SIG</h2><ul><li>Passivo (luz solar) × ativo (radar).</li><li>Resoluções: espacial, espectral, temporal.</li><li>PRODES e DETER monitoram a Amazônia.</li><li>SIG sobrepõe camadas georreferenciadas.</li></ul><p><strong>Teste rápido:</strong> radar é sensor ativo.</p>`,
    questions: [
      {question:'Sensor ativo é aquele que:',options:['depende do Sol','emite energia e mede o retorno','só funciona de dia','usa filme','mede temperatura'],answer:1,explanation:'O radar emite pulsos e capta o eco.'},
      {question:'Resolução espacial refere-se a:',options:['número de bandas','tamanho do pixel no terreno','frequência de imageamento','bits','altitude'],answer:1,explanation:'Indica o detalhe mínimo identificável.'},
      {question:'O INPE monitora a Amazônia por meio de:',options:['GPS','PRODES e DETER','cadastro rural','NDVI apenas','radar meteorológico'],answer:1,explanation:'Programas de monitoramento por satélite do desmatamento.'},
      {question:'NDVI é usado para:',options:['medir chuva','avaliar vigor da vegetação','calcular fuso','mapear relevo','estimar população'],answer:1,explanation:'Compara reflectâncias no infravermelho e no visível.'},
      {question:'Em SIG, dados vetoriais são:',options:['pixels','pontos, linhas e polígonos','imagens de radar','tabelas','coordenadas apenas'],answer:1,explanation:'Representam feições por geometria e atributos.'}
    ]
  },
  'geografia::Cartografia::Mapas Mentais e Percepção do Lugar': {
    intro: 'Antes do mapa oficial existe o mapa da cabeça: a cidade desenhada por quem a vive, com medos e afetos.',
    article: `
      <section id="conceito"><h2>Mapa mental</h2>
      <p>É a representação interna que cada pessoa constrói do espaço vivido. Distorce distâncias e exagera pontos significativos, como a escola ou o local inseguro.</p>
      <p>Kevin Lynch mostrou que as cidades são percebidas por caminhos, limites, bairros, pontos focais e marcos.</p></section>
      <section id="percepcao"><h2>Percepção e cultura</h2>
      <p>A percepção varia por idade, gênero, classe e cultura: crianças desenham raios menores; moradores de periferia mapeiam trajetos longos e transporte.</p>
      <p>Topofilia, conceito de Yi-Fu Tuan, descreve o vínculo afetivo com o lugar.</p></section>
      <section id="uso"><h2>Uso no planejamento</h2>
      <p>Mapas mentais revelam barreiras invisíveis e áreas percebidas como inseguras, orientando projetos urbanos participativos.</p>
      <p>Também são recurso didático: desenhar o bairro desenvolve leitura espacial antes da linguagem cartográfica formal.</p></section>`,
    review: `<h2>Revisão · mapas mentais</h2><ul><li>Representação interna do espaço vivido.</li><li>Lynch: caminhos, limites, bairros, focos, marcos.</li><li>Varia por idade, gênero, classe.</li><li>Topofilia: vínculo afetivo com o lugar.</li></ul><p><strong>Teste rápido:</strong> mapa mental distorce proporções.</p>`,
    questions: [
      {question:'Mapa mental é:',options:['mapa oficial','representação interna do espaço vivido','carta topográfica','imagem de satélite','planta cadastral'],answer:1,explanation:'Reflete a percepção individual do território.'},
      {question:'Segundo Lynch, marcos são:',options:['barreiras','pontos de referência','vias','bairros','limites'],answer:1,explanation:'Objetos que orientam a leitura da cidade.'},
      {question:'Topofilia designa:',options:['medo do lugar','vínculo afetivo com o lugar','mapa de risco','fotografia aérea','escala grande'],answer:1,explanation:'Conceito de Yi-Fu Tuan sobre laço afetivo com o espaço.'},
      {question:'Mapas mentais são úteis no planejamento porque:',options:['substituem o SIG','revelam percepções e barreiras','têm precisão métrica','dispensam escala','são neutros'],answer:1,explanation:'Mostram como os moradores vivem e evitam certos espaços.'},
      {question:'A percepção espacial varia com:',options:['apenas idade','idade, gênero, classe e cultura','só a escala','só a projeção','nada'],answer:1,explanation:'A experiência social molda o mapa mental.'}
    ]
  },
  'geografia::Cartografia::GNSS, GPS e Geolocalização': {
    intro: 'O GPS é um entre vários sistemas de navegação por satélite. Saber como funciona ajuda a entender limites e usos.',
    article: `
      <section id="gnss"><h2>GNSS e constelações</h2>
      <p>GNSS é o conjunto dos sistemas: GPS (EUA), GLONASS (Rússia), Galileo (UE) e BeiDou (China). Cada constelação tem satélites que emitem sinais de tempo e posição.</p>
      <p>O receptor calcula a distância a pelo menos quatro satélites e resolve a posição por trilateração.</p></section>
      <section id="precisao"><h2>Precisão</h2>
      <p>Erros vêm de obstruções, ionosfera e multipercurso. O DGPS e o RTK elevam a precisão de metros para centímetros, usados em topografia e agricultura de precisão.</p>
      <p>Em ambientes urbanos densos, prédios causam erro e perda de sinal.</p></section>
      <section id="usos"><h2>Usos e limites</h2>
      <p>Geolocalização em celulares combina GNSS, Wi-Fi e torres de celular. Aplicativos usam isso para transporte, entregas e rastreamento.</p>
      <p>Há riscos de privacidade e de dependência; mapas de satélite também exigem verificação de campo.</p></section>`,
    review: `<h2>Revisão · GNSS</h2><ul><li>GNSS reúne GPS, GLONASS, Galileo e BeiDou.</li><li>Mínimo de 4 satélites.</li><li>RTK alcança centímetros.</li><li>Celular combina GNSS, Wi-Fi e torres.</li></ul><p><strong>Teste rápido:</strong> GPS é um sistema de GNSS, não sinônimo.</p>`,
    questions: [
      {question:'GNSS é:',options:['um satélite','o conjunto de sistemas de navegação por satélite','um aplicativo','um mapa','um radar'],answer:1,explanation:'Abreviação de Global Navigation Satellite System.'},
      {question:'Para calcular a posição em 3D são necessários ao menos:',options:['1 satélite','2 satélites','3 satélites','4 satélites','10 satélites'],answer:3,explanation:'Três para posição e um para corrigir o relógio.'},
      {question:'O método de cálculo de posição é:',options:['triangulação por ângulos','trilateração por distâncias','fotogrametria','interferometria','interpolação'],answer:1,explanation:'Usa distâncias estimadas a partir do tempo do sinal.'},
      {question:'RTK serve para:',options:['reduzir precisão','elevar precisão a centímetros','aumentar o sinal','mapear nuvens','medir temperatura'],answer:1,explanation:'Correção diferencial em tempo real.'},
      {question:'Em ruas com prédios altos, o GPS tende a:',options:['melhorar','sofrer erros e perda de sinal','funcionar sem satélite','medir altitude exata','aumentar a precisão'],answer:1,explanation:'Obstruções geram multipercurso e bloqueio do sinal.'}
    ]
  },
  'geografia::Cartografia::Cartografia Digital e Webmaps': {
    intro: 'Mapas hoje são camadas interativas. Entender tiles, camadas e licenças é parte da alfabetização cartográfica.',
    article: `
      <section id="estrutura"><h2>Como funciona um webmap</h2>
      <p>Webmaps montam camadas: mapa-base em tiles, dados vetoriais em GeoJSON ou TopoJSON e controles de interação. Bibliotecas como Leaflet e OpenLayers renderizam no navegador.</p>
      <p>Servidores de mapas usam WMS e WFS para entregar imagens ou feições; o slippy map popularizou a navegação por arraste e zoom.</p></section>
      <section id="dados"><h2>Dados e licenças</h2>
      <p>OpenStreetMap é colaborativo e aberto; Google Maps é proprietário. A escolha afeta custo, licença e possibilidade de uso em pesquisa.</p>
      <p>Dados abertos governamentais e iniciativas como o MapBiomas ampliam o acesso a informação geográfica.</p></section>
      <section id="cuidados"><h2>Cuidados</h2>
      <p>Zoom alto nem sempre significa precisão: o mapa-base pode ser generalizado. Verifique data, fonte e projeção, e cuidado com mapas que apagam comunidades ou reforçam estereótipos.</p>
      <p>A cartografia participativa permite que grupos locais produzam seus próprios mapas.</p></section>`,
    review: `<h2>Revisão · cartografia digital</h2><ul><li>Camadas: base em tiles + vetores.</li><li>GeoJSON é formato vetorial aberto.</li><li>OSM aberto × Google proprietário.</li><li>Zoom alto não garante precisão.</li></ul><p><strong>Teste rápido:</strong> Leaflet renderiza webmaps no navegador.</p>`,
    questions: [
      {question:'Um webmap é composto por:',options:['uma imagem única','camadas de mapa-base e dados','só texto','um PDF','um satélite'],answer:1,explanation:'Combina base cartográfica e camadas temáticas interativas.'},
      {question:'GeoJSON é um formato de:',options:['imagem raster','dados vetoriais geográficos','planilha','vídeo','áudio'],answer:1,explanation:'Representa feições e atributos em JSON.'},
      {question:'A diferença central entre OSM e Google Maps é:',options:['a cor','licença aberta versus proprietária','a escala','o idioma','a precisão'],answer:1,explanation:'A licença condiciona uso, redistribuição e custo.'},
      {question:'Aumentar o zoom em um webmap:',options:['garante precisão real','pode apenas ampliar dado generalizado','melhora a projeção','altera a escala real','corrige erros'],answer:1,explanation:'O nível de zoom não cria informação inexistente.'},
      {question:'Cartografia participativa busca:',options:['apagar comunidades','incluir grupos locais na produção do mapa','substituir o IBGE','vender dados','proibir o OSM'],answer:1,explanation:'Dá voz a quem vive o território mapeado.'}
    ]
  }
};
