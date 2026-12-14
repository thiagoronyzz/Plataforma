// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const geografiaNaturezaGeologia = {
  'geografia::Natureza, Clima e Meio Ambiente::Estrutura Interna da Terra': {
    intro: 'A Terra tem camadas com composições e comportamentos distintos — e é nelas que nascem vulcões, terremotos e o magnetismo do planeta.',
    article: `
      <section id="camadas"><h2>Da superfície ao núcleo</h2>
      <p>Crosta (continental, granítica, e oceânica, basáltica), manto (superior e inferior) e núcleo (externo líquido e interno sólido). A descontinuidade de Mohorovičić separa crosta e manto.</p>
      <p>A litosfera é a camada rígida que inclui crosta e manto superior; sob ela, a astenosfera é plástica e permite o movimento das placas.</p></section>
      <section id="metodos"><h2>Como sabemos</h2>
      <p>Ondas sísmicas revelam as camadas: elas mudam de velocidade ao atravessar meios de densidade diferente. Sondagens e vulcanismo trazem material do interior.</p>
      <p>O calor interno vem da radioatividade e do calor residual da formação planetária.</p></section>
      <section id="consequencias"><h2>Consequências</h2>
      <p>Convecção do manto move as placas; o núcleo líquido gera o campo magnético que desvia parte do vento solar.</p>
      <p>Sem esse campo, a atmosfera seria erodida — condição essencial para a vida.</p></section>`,
    review: `<h2>Revisão · estrutura da Terra</h2><ul><li>Crosta, manto e núcleo.</li><li>Litosfera rígida sobre astenosfera plástica.</li><li>Ondas sísmicas revelam as camadas.</li><li>Núcleo líquido gera o magnetismo.</li></ul><p><strong>Teste rápido:</strong> a astenosfera permite o movimento das placas.</p>`,
    questions: [
      {question:'A camada líquida do interior terrestre é o:',options:['manto inferior','núcleo externo','crosta oceânica','litosfera','astenosfera'],answer:1,explanation:'O núcleo externo é líquido e gera o campo magnético.'},
      {question:'A litosfera compreende:',options:['só a crosta','crosta e manto superior','todo o manto','apenas o núcleo','a atmosfera'],answer:1,explanation:'É a camada rígida que se move em placas.'},
      {question:'As ondas sísmicas são usadas para:',options:['medir temperatura do ar','inferir a estrutura interna','medir chuvas','medir altitude','prever clima'],answer:1,explanation:'Mudam de velocidade conforme a densidade das camadas.'},
      {question:'A astenosfera é:',options:['rígida','plástica e capaz de fluir','sólida metálica','gasosa','cristalina'],answer:1,explanation:'Permite a movimentação das placas tectônicas.'},
      {question:'O campo magnético terrestre é gerado:',options:['na crosta','no núcleo externo','no manto','na atmosfera','nos oceanos'],answer:1,explanation:'Pelo movimento do ferro líquido no núcleo externo.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Tectônica de Placas': {
    intro: 'A crosta não é uma casca contínua: é um mosaico de placas que se aproximam, se afastam e deslizam — e disso resultam montanhas, oceanos e terremotos.',
    article: `
      <section id="teoria"><h2>Da deriva à tectônica</h2>
      <p>Wegener propôs a deriva continental (1912) com base no encaixe da costa africana e sul-americana e em fósseis comuns. A tectônica de placas (1960s) explicou o mecanismo com as dorsais e a expansão do assoalho oceânico.</p>
      <p>As placas se movem alguns centímetros por ano, sobre a astenosfera.</p></section>
      <section id="limites"><h2>Limites de placas</h2>
      <p>Divergentes: dorsais, como a Meso-Atlântica, onde nasce crosta nova. Convergentes: subducção, com fossas, arcos vulcânicos e dobramentos (Andes, Himalaia). Transformantes: deslizamento lateral, como a Falha de San Andreas.</p>
      <p>No Brasil, o interior é estável; os sismos relevantes são intraplaca, no Nordeste e no litoral.</p></section>
      <section id="evidencias"><h2>Evidências</h2>
      <p>Paleomagnetismo, idade crescente do assoalho oceânico a partir das dorsais, distribuição de sismos e vulcões, e alinhamento dos continentes.</p>
      <p>O Ciclo de Wilson descreve a abertura e o fechamento de oceanos ao longo de centenas de milhões de anos.</p></section>`,
    review: `<h2>Revisão · tectônica</h2><ul><li>Wegener (1912) → tectônica (1960s).</li><li>Divergente, convergente, transformante.</li><li>Brasil: interior estável.</li><li>Paleomagnetismo comprova a expansão.</li></ul><p><strong>Teste rápido:</strong> Andes resultam de subducção.</p>`,
    questions: [
      {question:'A Dorsal Meso-Atlântica é um limite:',options:['convergente','divergente','transformante','estável','continental'],answer:1,explanation:'Placas se afastam e nasce crosta oceânica.'},
      {question:'A Cordilheira dos Andes se formou por:',options:['estiramento','subducção de placa oceânica','falha transformante','vulcanismo intraplaca','sedimentação'],answer:1,explanation:'Convergência entre a placa de Nazca e a Sul-Americana.'},
      {question:'A Falha de San Andreas é um limite:',options:['divergente','convergente','transformante','passivo','hot spot'],answer:2,explanation:'Placas deslizam lateralmente.'},
      {question:'Uma evidência da expansão oceânica é:',options:['idade do assoalho','cor dos oceanos','salinidade','marés','ventos'],answer:0,explanation:'A crosta é mais velha quanto mais distante da dorsal.'},
      {question:'No Brasil, os sismos são predominantemente:',options:['de subducção','intraplaca','vulcânicos','de dorsal','glaciais'],answer:1,explanation:'Ocorrem por falhas antigas no interior da placa.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Terremotos e Vulcanismo': {
    intro: 'Terremotos e vulcões se concentram nas bordas de placas — o Cinturão de Fogo do Pacífico é a prova mais visível.',
    article: `
      <section id="sismos"><h2>Terremotos</h2>
      <p>Ocorrem quando a energia acumulada em falhas é liberada. O hipocentro é o ponto de origem; o epicentro, a projeção na superfície. Magnitude (escala Richter/momento) mede a energia; intensidade (Mercalli) mede os danos.</p>
      <p>Tsunamis surgem de deslocamentos no fundo oceânico. O Japão (2011) e o Chile (1960) ilustram o risco.</p></section>
      <section id="vulcoes"><h2>Vulcanismo</h2>
      <p>Magma ascende em limites divergentes (Islândia), convergentes (Andes, Japão) e em pontos quentes intraplaca (Havaí, Yellowstone).</p>
      <p>A erupção pode ser efusiva (lava fluida, basalto) ou explosiva (lava viscosa, nuvens piroclásticas). Cinzas afetam aviação e clima.</p></section>
      <section id="riscos"><h2>Risco e prevenção</h2>
      <p>Monitoramento sísmico, educação e códigos de construção reduzem vítimas. Países ricos em bordas de placa investem mais em alerta.</p>
      <p>O Brasil não tem vulcões ativos e sofre apenas tremores de baixa magnitude.</p></section>`,
    review: `<h2>Revisão · sismos e vulcões</h2><ul><li>Hipocentro × epicentro.</li><li>Magnitude (energia) × intensidade (dano).</li><li>Vulcões em limites e hot spots.</li><li>Brasil: sem vulcões ativos.</li></ul><p><strong>Teste rápido:</strong> Cinturão de Fogo cerca o Pacífico.</p>`,
    questions: [
      {question:'Epicentro é:',options:['o ponto de origem no subsolo','a projeção do hipocentro na superfície','a falha','o tsunami','a escala'],answer:1,explanation:'Fica na vertical do hipocentro.'},
      {question:'Magnitude mede:',options:['os danos','a energia liberada','a profundidade','o número de mortos','a distância'],answer:1,explanation:'Intensidade é que mede danos.'},
      {question:'O Cinturão de Fogo do Pacífico concentra:',options:['desertos','sismos e vulcões','florestas','minérios','furacões'],answer:1,explanation:'É a borda de várias placas convergentes.'},
      {question:'O Havaí se formou por:',options:['subducção','ponto quente intraplaca','falha transformante','erosão','sedimentação'],answer:1,explanation:'Hot spot no meio da placa do Pacífico.'},
      {question:'O Brasil tem:',options:['vulcões ativos','nenhum vulcão ativo','sismos de grande magnitude','tsunamis frequentes','cordilheira recente'],answer:1,explanation:'O território está no interior de placa estável.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Tempo Geológico': {
    intro: 'A história da Terra tem 4,6 bilhões de anos. Numa escala comprimida, o ser humano ocupa os últimos segundos.',
    article: `
      <section id="escalas"><h2>Éons e eras</h2>
      <p>Hadeano, Arqueano, Proterozoico e Fanerozoico (este dividido em Paleozoico, Mesozoico e Cenozoico). A vida surge no Arqueano; a explosão cambriana (541 Ma) marca o Fanerozoico.</p>
      <p>O Cenozoico inclui o Quaternário, com o Holoceno (últimos 11,7 mil anos) e o Antropoceno, proposto para o período de impacto humano.</p></section>
      <section id="eventos"><h2>Grandes eventos</h2>
      <p>Extinção do Permiano-Triássico (252 Ma), a maior de todas; extinção dos dinossauros (66 Ma) ligada ao impacto de Chicxulub; dispersão dos mamíferos e evolução dos hominíneos.</p>
      <p>Deriva continental, glaciações e variações do nível do mar reconfiguraram biomas.</p></section>
      <section id="metodos"><h2>Datando o passado</h2>
      <p>Datação relativa por estratos e fósseis-guia; absoluta por radiometria (carbono-14 para material orgânico recente, urânio-chumbo para rochas antigas).</p>
      <p>Escala comprimida: se a Terra tivesse um ano, a vida apareceria em março e o Homo sapiens nos últimos minutos de 31 de dezembro.</p></section>`,
    review: `<h2>Revisão · tempo geológico</h2><ul><li>4,6 bilhões de anos.</li><li>Fanerozoico: Paleozoico, Mesozoico, Cenozoico.</li><li>Extinção do Permiano foi a maior.</li><li>C-14 para matéria orgânica recente.</li></ul><p><strong>Teste rápido:</strong> dinossauros extintos há 66 milhões de anos.</p>`,
    questions: [
      {question:'A idade aproximada da Terra é:',options:['4,6 milhões de anos','4,6 bilhões de anos','13,8 bilhões de anos','500 milhões de anos','1 bilhão de anos'],answer:1,explanation:'Cerca de 4,54 bilhões de anos.'},
      {question:'A maior extinção em massa ocorreu no fim do:',options:['Ordoviciano','Devoniano','Permiano','Cretáceo','Pleistoceno'],answer:2,explanation:'Cerca de 252 milhões de anos atrás.'},
      {question:'A extinção dos dinossauros está associada a:',options:['glaciação','impacto de asteroide em Chicxulub','vulcanismo no Havaí','terremoto','tsunami'],answer:1,explanation:'Há 66 milhões de anos, no fim do Cretáceo.'},
      {question:'A datação por carbono-14 é adequada para:',options:['rochas de 4 bilhões de anos','material orgânico recente','minerais metálicos','meteoritos','fósseis de dinossauros'],answer:1,explanation:'Tem meia-vida curta, cerca de 5.730 anos.'},
      {question:'O Holoceno começou há cerca de:',options:['11,7 mil anos','100 mil anos','1 milhão de anos','541 milhões de anos','66 milhões de anos'],answer:0,explanation:'Após a última glaciação, no Quaternário.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Estrutura Geológica do Brasil': {
    intro: 'O Brasil não tem dobramentos modernos nem vulcões ativos: seu relevo é antigo, desgastado e moldado por escudos e bacias.',
    article: `
      <section id="escudos"><h2>Escudos cristalinos</h2>
      <p>Cerca de 36% do território: rochas ígneas e metamórficas pré-cambrianas, muito antigas e resistentes. Formam planaltos e serras, com minerais metálicos como ferro, manganês e ouro.</p>
      <p>Exemplos: Escudo das Guianas, Brasil Central, Atlântico.</p></section>
      <section id="bacias"><h2>Bacias sedimentares</h2>
      <p>Cerca de 64%: rochas sedimentares paleozoicas e mesozoicas, onde se acumulam petróleo, carvão e aquíferos. Relevo geralmente plano, com cuestas e chapadas.</p>
      <p>Bacias do Paraná, Amazonas, Parnaíba e Sergipe-Alagoas são as principais.</p></section>
      <section id="consequencias"><h2>Consequências</h2>
      <p>A estabilidade tectônica explica a ausência de sismos fortes e de vulcões. A antiguidade do relevo favorece solos profundos e muito intemperizados.</p>
      <p>O petróleo está nas bacias e no pré-sal; o minério, nos escudos — daí a geografia da mineração.</p></section>`,
    review: `<h2>Revisão · geologia do Brasil</h2><ul><li>36% escudos; 64% bacias.</li><li>Escudos: metais; bacias: petróleo e água.</li><li>Sem dobramentos modernos.</li><li>Relevo antigo e intemperizado.</li></ul><p><strong>Teste rápido:</strong> Quadrilátero Ferrífero está em escudo cristalino.</p>`,
    questions: [
      {question:'A maior parte do território brasileiro é formada por:',options:['escudos cristalinos','bacias sedimentares','dobramentos modernos','vulcões','geleiras'],answer:1,explanation:'Cerca de 64% do território.'},
      {question:'Os escudos cristalinos brasileiros são ricos em:',options:['petróleo','minerais metálicos','carvão mineral','gás natural','sal'],answer:1,explanation:'Ferro, manganês, ouro e bauxita estão nos escudos.'},
      {question:'O petróleo brasileiro está principalmente:',options:['nos escudos','nas bacias sedimentares','nas serras','no Pantanal','nos aquíferos'],answer:1,explanation:'Bacias como Campos e Santos concentram reservas.'},
      {question:'A ausência de vulcões ativos no Brasil decorre de:',options:['clima tropical','estabilidade tectônica','relevo baixo','vegetação','latitude'],answer:1,explanation:'O país está no interior de placa.'},
      {question:'A antiguidade geológica do relevo brasileiro favorece:',options:['solos jovens','solos profundos e intemperizados','vulcanismo','glaciação','terremotos'],answer:1,explanation:'Milhões de anos de intemperismo aprofundaram o manto.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Recursos Minerais e Mineração no Brasil': {
    intro: 'O Brasil é potência mineral: ferro, bauxita e nióbio saem de poucos municípios e geram divisas, empregos e desastres.',
    article: `
      <section id="recursos"><h2>Principais recursos</h2>
      <p>Ferro no Quadrilátero Ferrífero (MG) e em Carajás (PA); bauxita em Oriximiná (PA) e Poços de Caldas (MG); manganês, níquel, cobre, ouro, nióbio (Araxá e Catalão) e terras raras em Araxá e Poços de Caldas.</p>
      <p>O país é grande produtor de nióbio e depende de importação em fertilizantes (potássio).</p></section>
      <section id="economia"><h2>Economia e território</h2>
      <p>Minério de ferro e pelotas estão entre os principais itens de exportação, com destino à China. A mineração responde por parcela relevante do PIB de estados como MG e PA.</p>
      <p>A ferrovia de Carajás e os portos de Itaqui e Ponta da Madeira integram o corredor de exportação.</p></section>
      <section id="impactos"><h2>Impactos e regulação</h2>
      <p>Desmatamento, assoreamento, rejeitos e conflitos com comunidades. Mariana (2015) e Brumadinho (2019) expuseram falhas de fiscalização.</p>
      <p>O Código de Mineração e a ANM regulam a atividade; a CFEM é a compensação financeira pela exploração.</p></section>`,
    review: `<h2>Revisão · mineração</h2><ul><li>Ferro: Quadrilátero Ferrífero e Carajás.</li><li>Nóbio: Araxá e Catalão.</li><li>Exportação voltada à China.</li><li>CFEM e ANM; Mariana e Brumadinho.</li></ul><p><strong>Teste rápido:</strong> Carajás → porto de Itaqui/Ponta da Madeira.</p>`,
    questions: [
      {question:'O Quadrilátero Ferrífero localiza-se em:',options:['Pará','Minas Gerais','Bahia','Goiás','Mato Grosso'],answer:1,explanation:'Região central de Minas Gerais.'},
      {question:'O Brasil é grande produtor mundial de:',options:['potássio','nióbio','carvão mineral','cobre refinado','estanho'],answer:1,explanation:'Detém a maior parte da produção global de nióbio.'},
      {question:'A CFEM é:',options:['imposto de renda','compensação financeira pela exploração mineral','taxa portuária','royalty do petróleo','subsídio agrícola'],answer:1,explanation:'Paga por empresas mineradoras a estados e municípios.'},
      {question:'O desastre de Brumadinho ocorreu em:',options:['2015','2019','2011','2021','2008'],answer:1,explanation:'Rompimento de barragem da Vale em Minas Gerais.'},
      {question:'Um mineral em que o Brasil depende de importação é:',options:['ferro','potássio','bauxita','nióbio','manganês'],answer:1,explanation:'Grande parte dos fertilizantes potássicos é importada.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Agentes Internos do Relevo': {
    intro: 'O relevo nasce de dentro: tectonismo e vulcanismo criam elevações que os agentes externos depois esculpem.',
    article: `
      <section id="tectonismo"><h2>Tectonismo</h2>
      <p>Movimentos epirogenéticos são verticais e lentos, afetando grandes áreas (soerguimento de planaltos). Orogenéticos são horizontais e intensos, gerando dobramentos e falhamentos.</p>
      <p>Dobras se formam por compressão; falhas, por ruptura com deslocamento de blocos.</p></section>
      <section id="vulcanismo"><h2>Vulcanismo</h2>
      <p>Cria planaltos e ilhas vulcânicas, derrames basálticos (como na Bacia do Paraná) e solos férteis, a terra roxa.</p>
      <p>No Brasil, o vulcanismo é antigo e extinto, mas deixou marcas no relevo e nos solos.</p></section>
      <section id="sismos"><h2>Sismos</h2>
      <p>Tremores podem reativar falhas e alterar drenagens, formando lagos e desvios de rios.</p>
      <p>O resultado conjunto é a estrutura sobre a qual atuam os agentes externos.</p></section>`,
    review: `<h2>Revisão · agentes internos</h2><ul><li>Epirogênese: vertical e lenta.</li><li>Orogênese: horizontal e intensa.</li><li>Vulcanismo antigo gerou terra roxa.</li><li>Sismos alteram drenagem.</li></ul><p><strong>Teste rápido:</strong> dobra = compressão; falha = ruptura.</p>`,
    questions: [
      {question:'Movimentos epirogenéticos são:',options:['horizontais e rápidos','verticais e lentos','vulcânicos','erosivos','climáticos'],answer:1,explanation:'Afetam grandes áreas com soerguimento ou rebaixamento.'},
      {question:'Dobramentos resultam de:',options:['ruptura','compressão','erosão','sedimentação','vulcanismo'],answer:1,explanation:'Forças compressivas encurvam as camadas.'},
      {question:'A terra roxa é originada de:',options:['arenito','derrames basálticos','granito','calcário','sedimentos marinhos'],answer:1,explanation:'Solo fértil derivado de basalto.'},
      {question:'A Bacia do Paraná registra vulcanismo:',options:['ativo','antigo, com derrames basálticos','submarino atual','nunca ocorrido','apenas em ilhas'],answer:1,explanation:'Derrames mesozoicos cobriram grande área.'},
      {question:'Um efeito de sismos no relevo é:',options:['formação de dunas','desvio de rios e formação de lagos','glaciação','sedimentação eólica','erosão química'],answer:1,explanation:'Falhas podem represar drenagens.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Agentes Externos do Relevo': {
    intro: 'Água, vento e temperatura desmontam montanhas: sem eles, o relevo seria um bloco de rocha sem forma.',
    article: `
      <section id="intemperismo"><h2>Intemperismo</h2>
      <p>Físico: variação de temperatura, gelo-degelo, raízes. Químico: dissolução, hidrólise, oxidação, favorecidos por calor e umidade. Biológico: ação de organismos.</p>
      <p>Climas quentes e úmidos aceleram o intemperismo químico; frios e secos, o físico.</p></section>
      <section id="erosao"><h2>Erosão e transporte</h2>
      <p>Erosão hídrica (chuva, rios), eólica, glacial e marinha. O material é transportado e depositado em planícies, deltas e dunas.</p>
      <p>A erosão é natural, mas o desmatamento e a impermeabilização a aceleram.</p></section>
      <section id="resultado"><h2>Formas resultantes</h2>
      <p>Vales fluviais, cânions, morros arredondados (mares de morros), inselbergs no semiárido e planícies aluviais.</p>
      <p>O relevo é, portanto, produto do embate entre forças internas construtivas e externas destrutivas.</p></section>`,
    review: `<h2>Revisão · agentes externos</h2><ul><li>Intemperismo físico, químico e biológico.</li><li>Calor e umidade aceleram o químico.</li><li>Erosão hídrica, eólica, glacial, marinha.</li><li>Relevo = interno × externo.</li></ul><p><strong>Teste rápido:</strong> inselberg é típico do semiárido.</p>`,
    questions: [
      {question:'O intemperismo químico é favorecido por:',options:['frio e seca','calor e umidade','gelo','vento','altitude'],answer:1,explanation:'Reações químicas são mais rápidas com água e temperatura alta.'},
      {question:'O gelo-degelo provoca intemperismo:',options:['químico','físico','biológico','eólico','marinho'],answer:1,explanation:'A água congela, expande e fratura a rocha.'},
      {question:'Cânions são esculpidos principalmente por:',options:['ventos','erosão fluvial','glaciação','terremotos','vulcanismo'],answer:1,explanation:'Rios entalham vales profundos em rochas resistentes.'},
      {question:'Um agente de transporte e deposição é:',options:['o vento','o magma','a pressão litostática','o calor interno','a radioatividade'],answer:0,explanation:'O vento erode, transporta e deposita areia.'},
      {question:'Inselbergs são formas típicas:',options:['do litoral úmido','do semiárido','das geleiras','dos Andes','do Pantanal'],answer:1,explanation:'Relevos residuais em clima semiárido.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Formas de Relevo': {
    intro: 'Planalto, planície e depressão não se distinguem pela altitude, mas pela relação com a erosão e com o entorno.',
    article: `
      <section id="classificacao"><h2>Classificação clássica</h2>
      <p>Planaltos: superfícies elevadas em que a erosão predomina sobre a sedimentação. Planícies: áreas baixas de sedimentação recente. Depressões: áreas rebaixadas em relação ao entorno, resultado de erosão.</p>
      <p>Montanhas, chapadas, cuestas, serras e tabuleiros completam a tipologia.</p></section>
      <section id="brasil"><h2>Aplicação ao Brasil</h2>
      <p>Jurandyr Ross (1989) combinou estrutura, clima e processos: planaltos, planícies e depressões, subdivididos por região.</p>
      <p>Assim, há planaltos sedimentares (Bacia do Paraná), cristalinos (Atlântico) e basálticos (Sul).</p></section>
      <section id="leitura"><h2>Como ler no mapa</h2>
      <p>Curvas de nível próximas indicam declive acentuado; afastadas, superfície plana. Hipsometria usa cores para altitude.</p>
      <p>Perfis topográficos mostram o corte do relevo e ajudam a entender drenagem e uso do solo.</p></section>`,
    review: `<h2>Revisão · formas de relevo</h2><ul><li>Planalto: erosão; planície: sedimentação.</li><li>Depressão: rebaixamento por erosão.</li><li>Ross (1989): planaltos, planícies, depressões.</li><li>Curvas de nível indicam declividade.</li></ul><p><strong>Teste rápido:</strong> altitude não define sozinha planalto e planície.</p>`,
    questions: [
      {question:'Em um planalto predomina:',options:['sedimentação','erosão','vulcanismo','glaciação','subducção'],answer:1,explanation:'A erosão supera o acúmulo de sedimentos.'},
      {question:'Planícies caracterizam-se por:',options:['altas altitudes','sedimentação recente','dobramentos','rochas metamórficas','vulcões'],answer:1,explanation:'São áreas de deposição de sedimentos.'},
      {question:'A classificação de Jurandyr Ross usa:',options:['apenas altitude','estrutura, clima e processos','só vegetação','só solos','só hidrografia'],answer:1,explanation:'Divide em planaltos, planícies e depressões.'},
      {question:'Curvas de nível muito próximas indicam:',options:['relevo plano','declive acentuado','depressão','sedimentação','vulcanismo'],answer:1,explanation:'Grande variação de altitude em curta distância.'},
      {question:'Cuestas são formas típicas de:',options:['planaltos sedimentares','planícies aluviais','dunas','geleiras','inselbergs'],answer:0,explanation:'Bordas de bacias sedimentares com camadas inclinadas.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Relevo Brasileiro': {
    intro: 'Nada de Himalaia: o ponto mais alto do Brasil tem menos de 3 mil metros. O relevo brasileiro é antigo, baixo e desgastado.',
    article: `
      <section id="altitudes"><h2>Altitudes modestas</h2>
      <p>Pico da Neblina (AM), com 2.995 m, é o mais alto. Predominam altitudes abaixo de 800 m, com planaltos e depressões.</p>
      <p>A ausência de dobramentos modernos explica a baixa amplitude altimétrica.</p></section>
      <section id="formas"><h2>Grandes conjuntos</h2>
      <p>Planalto das Guianas ao norte; Planalto Central e Atlântico no centro-leste; Planalto Meridional com derrames basálticos; depressões interplanálticas (Sertaneja, do São Francisco); planícies do Amazonas, do Pantanal e litorâneas.</p>
      <p>O relevo favorece hidrelétricas em desníveis de planalto e limita a navegação fluvial.</p></section>
      <section id="interacao"><h2>Relação com o uso</h2>
      <p>Encostas íngremes da Serra do Mar são áreas de risco de deslizamento; o litoral concentra população e pressão urbana.</p>
      <p>O relevo condiciona a agricultura, o transporte e a ocupação.</p></section>`,
    review: `<h2>Revisão · relevo brasileiro</h2><ul><li>Neblina: 2.995 m.</li><li>Predomínio de planaltos e depressões.</li><li>Sem dobramentos modernos.</li><li>Serra do Mar: risco de deslizamento.</li></ul><p><strong>Teste rápido:</strong> desníveis de planalto favorecem hidrelétricas.</p>`,
    questions: [
      {question:'O ponto mais alto do Brasil é o pico:',options:['da Bandeira','da Neblina','do Jaraguá','da Pedra da Gávea','do Cristal'],answer:1,explanation:'Com 2.995 m, no Amazonas.'},
      {question:'O relevo brasileiro é marcado por:',options:['dobramentos modernos','baixas altitudes e antiguidade','vulcões ativos','geleiras','falhas ativas'],answer:1,explanation:'Relevo antigo e erodido, com altitudes modestas.'},
      {question:'O Planalto Meridional é formado principalmente por:',options:['arenito','derrames basálticos','granito','calcário','mármore'],answer:1,explanation:'Derrames vulcânicos mesozoicos deram origem à terra roxa.'},
      {question:'A Serra do Mar apresenta risco de:',options:['tsunami','deslizamentos','vulcanismo','terremotos fortes','glaciação'],answer:1,explanation:'Encostas íngremes e chuvas intensas favorecem deslizamentos.'},
      {question:'Uma consequência dos desníveis de planalto é:',options:['facilidade de navegação','potencial hidrelétrico','ausência de rios','clima árido','solo vulcânico'],answer:1,explanation:'Quedas d\'água permitem gerar energia.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Solos': {
    intro: 'Solo é vida em decomposição sobre rocha: minerais, matéria orgânica, água, ar e organismos.',
    article: `
      <section id="formacao"><h2>Formação</h2>
      <p>Resulta da ação do clima, do relevo, do tempo, dos organismos e da rocha-mãe sobre o substrato. Horizontes (O, A, B, C, R) compõem o perfil.</p>
      <p>Solos zonais dependem do clima (latossolo, podzol); azonais, do material de origem (litossolo); intrazonais, do relevo ou da água (hidromórfico).</p></section>
      <section id="tipos"><h2>Tipos e uso</h2>
      <p>Terra roxa: fértil, derivada de basalto. Massapê: fértil, no litoral nordestino. Latossolo: profundo, ácido, comum no Cerrado. Podzólico: com argila e suscetível à erosão.</p>
      <p>Correção de acidez, adubação e rotação melhoram a produtividade.</p></section>
      <section id="conservacao"><h2>Conservação</h2>
      <p>Plantio direto, curvas de nível, terraceamento e adubação verde reduzem a erosão. A cobertura vegetal é a principal proteção do solo.</p>
      <p>Solos levam séculos para se formar e podem se perder em uma safra mal conduzida.</p></section>`,
    review: `<h2>Revisão · solos</h2><ul><li>Clima, relevo, tempo, organismos, rocha-mãe.</li><li>Horizontes O, A, B, C, R.</li><li>Terra roxa e massapê: férteis.</li><li>Plantio direto e terraceamento conservam.</li></ul><p><strong>Teste rápido:</strong> latossolo do Cerrado é ácido e profundo.</p>`,
    questions: [
      {question:'A terra roxa origina-se de:',options:['granito','basalto','arenito','calcário','areia'],answer:1,explanation:'Solo fértil derivado de derrames vulcânicos.'},
      {question:'O massapê é típico do:',options:['litoral nordestino','Centro-Oeste','Amazônia','Sul','Pantanal'],answer:0,explanation:'Solo fértil usado na cana-de-açúcar.'},
      {question:'O horizonte A do solo é:',options:['rocha-mãe','camada orgânica e mineral superficial','subsolo argiloso','lençol freático','crosta'],answer:1,explanation:'Concentra húmus e raízes.'},
      {question:'O latossolo do Cerrado é originalmente:',options:['fértil e alcalino','ácido e profundo','raso e pedregoso','arenoso e seco','salino'],answer:1,explanation:'Exige calagem e adubação para produção.'},
      {question:'Uma prática conservacionista é:',options:['aração morro abaixo','plantio direto e curvas de nível','queimada','monocultura contínua','desmatamento'],answer:1,explanation:'Reduzem o escoamento e a perda de solo.'}
    ]
  },
  'geografia::Natureza, Clima e Meio Ambiente::Erosão e Degradação dos Solos no Brasil': {
    intro: 'Perdemos solo mais rápido do que ele se forma: cada chuva forte em área desmatada leva terra para os rios.',
    article: `
      <section id="tipos"><h2>Tipos de erosão</h2>
      <p>Laminar: perda superficial difusa. Em sulcos e voçorocas: concentração do escoamento. Eólica: no semiárido e em áreas de solo exposto.</p>
      <p>A voçoroca é a forma mais avançada e mais difícil de recuperar.</p></section>
      <section id="causas"><h2>Causas no Brasil</h2>
      <p>Desmatamento, pastoreio excessivo, cultivo em encostas, ausência de curvas de nível e urbanização sem drenagem. O Centro-Oeste e o oeste paulista registram voçorocas históricas.</p>
      <p>Assoreamento de rios, perda de produtividade e enchentes são consequências diretas.</p></section>
      <section id="recuperacao"><h2>Recuperação</h2>
      <p>Terraceamento, reflorestamento, contenção de voçorocas, plantio direto e manejo de pastagem. Programas de conservação do solo exigem assistência técnica.</p>
      <p>Educação e monitoramento reduzem custos futuros.</p></section>`,
    review: `<h2>Revisão · erosão</h2><ul><li>Laminar, sulcos, voçorocas, eólica.</li><li>Causas: desmatamento e manejo inadequado.</li><li>Consequências: assoreamento e enchentes.</li><li>Recuperação: terraceamento e reflorestamento.</li></ul><p><strong>Teste rápido:</strong> voçoroca é estágio avançado da erosão.</p>`,
    questions: [
      {question:'A forma mais avançada de erosão é:',options:['laminar','sulco','voçoroca','eólica','marinha'],answer:2,explanation:'Grande canyon formado por escoamento concentrado.'},
      {question:'Uma consequência do assoreamento é:',options:['mais navegação','enchentes e perda de capacidade de rios','aumento de peixes','mais água subterrânea','solos férteis'],answer:1,explanation:'Sedimentos reduzem a calha e elevam o nível da água.'},
      {question:'Uma causa frequente de erosão no Brasil é:',options:['plantio direto','desmatamento em encostas','terraceamento','rotação de culturas','adubação verde'],answer:1,explanation:'A cobertura vegetal é retirada e o solo fica exposto.'},
      {question:'A erosão eólica é mais comum:',options:['na Amazônia','no semiárido e áreas de solo exposto','no Sul','no litoral úmido','em áreas irrigadas'],answer:1,explanation:'Falta de cobertura e ventos constantes.'},
      {question:'Uma técnica de contenção de voçorocas é:',options:['queimada','revegetação e barreiras','aração','irrigação','drenagem superficial sem controle'],answer:1,explanation:'Reduz a velocidade da água e fixa o solo.'}
    ]
  }
};
