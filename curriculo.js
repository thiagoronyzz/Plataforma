// Base curricular do catálogo: Matrizes de Referência do ENEM (INEP/MEC, 2026).
// O documento autoriza reprodução total ou parcial desde que citada a fonte.
// Fonte: INEP. Matrizes de Referência. Brasília-DF: Inep/MEC, 2026.
// https://download.inep.gov.br/enem/outros_documentos/enem_matriz_de_referencia_v1.pdf
// Os textos abaixo reproduzem competências e habilidades oficiais, sem alteração de sentido.
export const fonte = 'INEP. Matrizes de Referência. Brasília-DF: Inep/MEC, 2026 (reprodução citada).';

export const eixos = [
  ['I', 'Dominar linguagens (DL)', 'Dominar a norma culta da língua portuguesa e fazer uso das linguagens matemática, artística e científica e das línguas espanhola e inglesa.'],
  ['II', 'Compreender fenômenos (CF)', 'Construir e aplicar conceitos das várias áreas do conhecimento para a compreensão de fenômenos naturais, de processos histórico-geográficos, da produção tecnológica e das manifestações artísticas.'],
  ['III', 'Enfrentar situações-problema (SP)', 'Selecionar, organizar, relacionar, interpretar dados e informações, representados de diferentes formas, para tomar decisões e enfrentar situações-problema.'],
  ['IV', 'Construir argumentação (CA)', 'Relacionar informações, representadas em diferentes formas, e conhecimentos disponíveis em situações concretas, para construir argumentação consistente.'],
  ['V', 'Elaborar propostas (EP)', 'Recorrer aos conhecimentos desenvolvidos na escola para elaboração de propostas de intervenção solidária na realidade, respeitando os valores humanos e considerando a diversidade sociocultural.'],
].map(([codigo, nome, texto]) => ({ codigo, nome, texto }));

const area = (id, nome, competencias) => ({ id, nome, competencias });
const comp = (codigo, texto, habilidades) => ({
  codigo,
  texto,
  habilidades: habilidades.map(([h, t]) => ({ codigo: h, texto: t })),
});

export const matriz = [
  area('MAT', 'Matemática e suas tecnologias', [
    comp('C1', 'Construir significados para os números naturais, inteiros, racionais e reais.', [
      ['H1', 'Reconhecer, no contexto social, diferentes significados e representações dos números e operações - naturais, inteiros, racionais ou reais.'],
      ['H2', 'Identificar padrões numéricos ou princípios de contagem.'],
      ['H3', 'Resolver situação-problema envolvendo conhecimentos numéricos.'],
      ['H4', 'Avaliar a razoabilidade de um resultado numérico na construção de argumentos sobre afirmações quantitativas.'],
      ['H5', 'Avaliar propostas de intervenção na realidade utilizando conhecimentos numéricos.'],
    ]),
    comp('C2', 'Utilizar o conhecimento geométrico para realizar a leitura e a representação da realidade e agir sobre ela.', [
      ['H6', 'Interpretar a localização e a movimentação de pessoas/objetos no espaço tridimensional e sua representação no espaço bidimensional.'],
      ['H7', 'Identificar características de figuras planas ou espaciais.'],
      ['H8', 'Resolver situação-problema que envolva conhecimentos geométricos de espaço e forma.'],
      ['H9', 'Utilizar conhecimentos geométricos de espaço e forma na seleção de argumentos propostos como solução de problemas do cotidiano.'],
    ]),
    comp('C3', 'Construir noções de grandezas e medidas para a compreensão da realidade e a solução de problemas do cotidiano.', [
      ['H10', 'Identificar relações entre grandezas e unidades de medida.'],
      ['H11', 'Utilizar a noção de escalas na leitura de representação de situação do cotidiano.'],
      ['H12', 'Resolver situação-problema que envolva medidas de grandezas.'],
      ['H13', 'Avaliar o resultado de uma medição na construção de um argumento consistente.'],
      ['H14', 'Avaliar proposta de intervenção na realidade utilizando conhecimentos geométricos relacionados a grandezas e medidas.'],
    ]),
    comp('C4', 'Construir noções de variação de grandezas para a compreensão da realidade e a solução de problemas do cotidiano.', [
      ['H15', 'Identificar a relação de dependência entre grandezas.'],
      ['H16', 'Resolver situação-problema envolvendo a variação de grandezas, direta ou inversamente proporcionais.'],
      ['H17', 'Analisar informações envolvendo a variação de grandezas como recurso para a construção de argumentação.'],
      ['H18', 'Avaliar propostas de intervenção na realidade envolvendo variação de grandezas.'],
    ]),
    comp('C5', 'Modelar e resolver problemas que envolvem variáveis socioeconômicas ou técnico-científicas, usando representações algébricas.', [
      ['H19', 'Identificar representações algébricas que expressem a relação entre grandezas.'],
      ['H20', 'Interpretar gráfico cartesiano que represente relações entre grandezas.'],
      ['H21', 'Resolver situação-problema cuja modelagem envolva conhecimentos algébricos.'],
      ['H22', 'Utilizar conhecimentos algébricos/geométricos como recurso para a construção de argumentação.'],
      ['H23', 'Avaliar propostas de intervenção na realidade utilizando conhecimentos algébricos.'],
    ]),
    comp('C6', 'Interpretar informações de natureza científica e social obtidas da leitura de gráficos e tabelas, realizando previsão de tendência, extrapolação, interpolação e interpretação.', [
      ['H24', 'Utilizar informações expressas em gráficos ou tabelas para fazer inferências.'],
      ['H25', 'Resolver problema com dados apresentados em tabelas ou gráficos.'],
      ['H26', 'Analisar informações expressas em gráficos ou tabelas como recurso para a construção de argumentos.'],
    ]),
    comp('C7', 'Compreender o caráter aleatório e não determinístico dos fenômenos naturais e sociais e utilizar instrumentos adequados para medidas, determinação de amostras e cálculos de probabilidade para interpretar informações de variáveis apresentadas em uma distribuição estatística.', [
      ['H27', 'Calcular medidas de tendência central ou de dispersão de um conjunto de dados expressos em uma tabela de frequências de dados agrupados (não em classes) ou em gráficos.'],
      ['H28', 'Resolver situação-problema que envolva conhecimentos de estatística e probabilidade.'],
      ['H29', 'Utilizar conhecimentos de estatística e probabilidade como recurso para a construção de argumentação.'],
      ['H30', 'Avaliar propostas de intervenção na realidade utilizando conhecimentos de estatística e probabilidade.'],
    ]),
  ]),
  area('CNT', 'Ciências da natureza e suas tecnologias', [
    comp('C1', 'Compreender as ciências naturais e as tecnologias a elas associadas como construções humanas, percebendo seus papéis nos processos de produção e no desenvolvimento econômico e social da humanidade.', [
      ['H1', 'Reconhecer características ou propriedades de fenômenos ondulatórios ou oscilatórios, relacionando-os a seus usos em diferentes contextos.'],
      ['H2', 'Associar a solução de problemas de comunicação, transporte, saúde ou outro, com o correspondente desenvolvimento científico e tecnológico.'],
      ['H3', 'Confrontar interpretações científicas com interpretações baseadas no senso comum, ao longo do tempo ou em diferentes culturas.'],
      ['H4', 'Avaliar propostas de intervenção no ambiente, considerando a qualidade da vida humana ou as medidas de conservação, recuperação ou utilização sustentável da biodiversidade.'],
    ]),
    comp('C2', 'Identificar a presença e aplicar as tecnologias associadas às ciências naturais em diferentes contextos.', [
      ['H5', 'Dimensionar circuitos ou dispositivos elétricos de uso cotidiano.'],
      ['H6', 'Relacionar informações para compreender manuais de instalação ou utilização de aparelhos ou sistemas tecnológicos de uso comum.'],
      ['H7', 'Selecionar testes de controle, parâmetros ou critérios para a comparação de materiais e produtos, tendo em vista a defesa do consumidor, a saúde do trabalhador ou a qualidade de vida.'],
    ]),
    comp('C3', 'Associar intervenções que resultam em degradação ou conservação ambiental a processos produtivos e sociais e a instrumentos ou ações científico-tecnológicos.', [
      ['H8', 'Identificar etapas em processos de obtenção, transformação, utilização ou reciclagem de recursos naturais, energéticos ou matérias-primas, considerando processos biológicos, químicos ou físicos neles envolvidos.'],
      ['H9', 'Compreender a importância dos ciclos biogeoquímicos ou do fluxo de energia para a vida ou da ação de agentes ou fenômenos que possam causar alterações nesses processos.'],
      ['H10', 'Analisar perturbações ambientais, identificando fontes, transporte e(ou) destino dos poluentes ou prevendo efeitos em sistemas naturais, produtivos ou sociais.'],
      ['H11', 'Reconhecer benefícios, limitações e aspectos éticos da biotecnologia, considerando estruturas e processos biológicos envolvidos em produtos biotecnológicos.'],
      ['H12', 'Avaliar impactos em ambientes naturais decorrentes de atividades sociais ou econômicas, considerando interesses contraditórios.'],
    ]),
    comp('C4', 'Compreender interações entre organismos e ambiente, em particular aquelas relacionadas à saúde humana, relacionando conhecimentos científicos, aspectos culturais e características individuais.', [
      ['H13', 'Reconhecer mecanismos de transmissão da vida, prevendo ou explicando a manifestação de características dos seres vivos.'],
      ['H14', 'Identificar padrões em fenômenos e processos vitais dos organismos, como manutenção do equilíbrio interno, defesa, relações com o ambiente, sexualidade, entre outros.'],
      ['H15', 'Interpretar modelos e experimentos para explicar fenômenos ou processos biológicos em qualquer nível de organização dos sistemas biológicos.'],
      ['H16', 'Compreender o papel da evolução na produção de padrões, processos biológicos ou na organização taxonômica dos seres vivos.'],
    ]),
    comp('C5', 'Entender métodos e procedimentos próprios das ciências naturais e aplicá-los em diferentes contextos.', [
      ['H17', 'Relacionar informações apresentadas em diferentes formas de linguagem e representação usadas nas ciências físicas, químicas ou biológicas, como texto discursivo, gráficos, tabelas, relações matemáticas ou linguagem simbólica.'],
      ['H18', 'Relacionar propriedades físicas, químicas ou biológicas de produtos, sistemas ou procedimentos tecnológicos às finalidades a que se destinam.'],
      ['H19', 'Avaliar métodos, processos ou procedimentos das ciências naturais que contribuam para diagnosticar ou solucionar problemas de ordem social, econômica ou ambiental.'],
    ]),
    comp('C6', 'Apropriar-se de conhecimentos da física para, em situações-problema, interpretar, avaliar ou planejar intervenções científico-tecnológicas.', [
      ['H20', 'Caracterizar causas ou efeitos dos movimentos de partículas, substâncias, objetos ou corpos celestes.'],
      ['H21', 'Utilizar leis físicas e(ou) químicas para interpretar processos naturais ou tecnológicos inseridos no contexto da termodinâmica e(ou) do eletromagnetismo.'],
      ['H22', 'Compreender fenômenos decorrentes da interação entre a radiação e a matéria em suas manifestações em processos naturais ou tecnológicos, ou em suas implicações biológicas, sociais, econômicas ou ambientais.'],
      ['H23', 'Avaliar possibilidades de geração, uso ou transformação de energia em ambientes específicos, considerando implicações éticas, ambientais, sociais e(ou) econômicas.'],
    ]),
    comp('C7', 'Apropriar-se de conhecimentos da química para, em situações-problema, interpretar, avaliar ou planejar intervenções científico-tecnológicas.', [
      ['H24', 'Utilizar códigos e nomenclatura da química para caracterizar materiais, substâncias ou transformações químicas.'],
      ['H25', 'Caracterizar materiais ou substâncias, identificando etapas, rendimentos ou implicações biológicas, sociais, econômicas ou ambientais de sua obtenção ou produção.'],
      ['H26', 'Avaliar implicações sociais, ambientais e(ou) econômicas na produção ou no consumo de recursos energéticos ou minerais, identificando transformações químicas ou de energia envolvidas nesses processos.'],
      ['H27', 'Avaliar propostas de intervenção no meio ambiente aplicando conhecimentos químicos, observando riscos ou benefícios.'],
    ]),
    comp('C8', 'Apropriar-se de conhecimentos da biologia para, em situações-problema, interpretar, avaliar ou planejar intervenções científico-tecnológicas.', [
      ['H28', 'Associar características adaptativas dos organismos com seu modo de vida ou com seus limites de distribuição em diferentes ambientes, em especial em ambientes brasileiros.'],
      ['H29', 'Interpretar experimentos ou técnicas que utilizam seres vivos, analisando implicações para o ambiente, a saúde, a produção de alimentos, as matérias-primas ou os produtos industriais.'],
      ['H30', 'Avaliar propostas de alcance individual ou coletivo, identificando aquelas que visam à preservação e à implementação da saúde individual, coletiva ou do ambiente.'],
    ]),
  ]),
  area('CHS', 'Ciências humanas e suas tecnologias', [
    comp('C1', 'Compreender os elementos culturais que constituem as identidades.', [
      ['H1', 'Interpretar historicamente e(ou) geograficamente fontes documentais acerca de aspectos da cultura.'],
      ['H2', 'Analisar a produção da memória pelas sociedades humanas.'],
      ['H3', 'Associar as manifestações culturais do presente aos seus processos históricos.'],
      ['H4', 'Comparar pontos de vista expressos em diferentes fontes sobre determinado aspecto da cultura.'],
      ['H5', 'Identificar as manifestações ou representações da diversidade do patrimônio cultural e artístico em diferentes sociedades.'],
    ]),
    comp('C2', 'Compreender as transformações dos espaços geográficos como produto das relações socioeconômicas e culturais de poder.', [
      ['H6', 'Interpretar diferentes representações gráficas e cartográficas dos espaços geográficos.'],
      ['H7', 'Identificar os significados histórico-geográficos das relações de poder entre as nações.'],
      ['H8', 'Analisar a ação dos Estados nacionais no que se refere à dinâmica dos fluxos populacionais e no enfrentamento de problemas de ordem econômico-social.'],
      ['H9', 'Comparar o significado histórico-geográfico das organizações políticas e socioeconômicas em escala local, regional ou mundial.'],
      ['H10', 'Reconhecer a dinâmica da organização dos movimentos sociais e a importância da participação da coletividade na transformação da realidade histórico-geográfica.'],
    ]),
    comp('C3', 'Compreender a produção e o papel histórico das instituições sociais, políticas e econômicas, associando-as aos diferentes grupos, conflitos e movimentos sociais.', [
      ['H11', 'Identificar registros de práticas de grupos sociais no tempo e no espaço.'],
      ['H12', 'Analisar o papel da justiça como instituição na organização das sociedades.'],
      ['H13', 'Analisar a atuação dos movimentos sociais que contribuíram para mudanças ou rupturas em processos de disputa pelo poder.'],
      ['H14', 'Comparar diferentes pontos de vista, presentes em textos analíticos e interpretativos, sobre situação ou fatos de natureza histórico-geográfica acerca das instituições sociais, políticas e econômicas.'],
      ['H15', 'Avaliar criticamente conflitos culturais, sociais, políticos, econômicos ou ambientais ao longo da história.'],
    ]),
    comp('C4', 'Entender as transformações técnicas e tecnológicas e seu impacto nos processos de produção, no desenvolvimento do conhecimento e na vida social.', [
      ['H16', 'Identificar registros sobre o papel das técnicas e tecnologias na organização do trabalho e(ou) da vida social.'],
      ['H17', 'Analisar fatores que explicam o impacto das novas tecnologias no processo de territorialização da produção.'],
      ['H18', 'Analisar diferentes processos de produção ou circulação de riquezas e suas implicações sócio-espaciais.'],
      ['H19', 'Reconhecer as transformações técnicas e tecnológicas que determinam as várias formas de uso e apropriação dos espaços rural e urbano.'],
      ['H20', 'Selecionar argumentos favoráveis ou contrários às modificações impostas pelas novas tecnologias à vida social e ao mundo do trabalho.'],
    ]),
    comp('C5', 'Utilizar os conhecimentos históricos para compreender e valorizar os fundamentos da cidadania e da democracia, favorecendo uma atuação consciente do indivíduo na sociedade.', [
      ['H21', 'Identificar o papel dos meios de comunicação na construção da vida social.'],
      ['H22', 'Analisar as lutas sociais e conquistas obtidas no que se refere às mudanças nas legislações ou nas políticas públicas.'],
      ['H23', 'Analisar a importância dos valores éticos na estruturação política das sociedades.'],
      ['H24', 'Relacionar cidadania e democracia na organização das sociedades.'],
      ['H25', 'Identificar estratégias que promovam formas de inclusão social.'],
    ]),
    comp('C6', 'Compreender a sociedade e a natureza, reconhecendo suas interações no espaço em diferentes contextos históricos e geográficos.', [
      ['H26', 'Identificar em fontes diversas o processo de ocupação dos meios físicos e as relações da vida humana com a paisagem.'],
      ['H27', 'Analisar de maneira crítica as interações da sociedade com o meio físico, levando em consideração aspectos históricos e(ou) geográficos.'],
      ['H28', 'Relacionar o uso das tecnologias com os impactos sócio-ambientais em diferentes contextos histórico-geográficos.'],
      ['H29', 'Reconhecer a função dos recursos naturais na produção do espaço geográfico, relacionando-os com as mudanças provocadas pelas ações humanas.'],
      ['H30', 'Avaliar as relações entre preservação e degradação da vida no planeta nas diferentes escalas.'],
    ]),
  ]),
  area('LGG', 'Linguagens, códigos e suas tecnologias', [
    comp('C1', 'Aplicar as tecnologias da comunicação e da informação na escola, no trabalho e em outros contextos relevantes para sua vida.', [
      ['H1', 'Identificar as diferentes linguagens e seus recursos expressivos como elementos de caracterização dos sistemas de comunicação.'],
      ['H2', 'Recorrer aos conhecimentos sobre as linguagens dos sistemas de comunicação e informação para resolver problemas sociais.'],
      ['H3', 'Relacionar informações geradas nos sistemas de comunicação e informação, considerando a função social desses sistemas.'],
      ['H4', 'Reconhecer posições críticas aos usos sociais que são feitos das linguagens e dos sistemas de comunicação e informação.'],
    ]),
    comp('C2', 'Conhecer e usar língua(s) estrangeira(s) moderna(s) como instrumento de acesso a informações e a outras culturas e grupos sociais.', [
      ['H5', 'Associar vocábulos e expressões de um texto em LEM ao seu tema.'],
      ['H6', 'Utilizar os conhecimentos da LEM e de seus mecanismos como meio de ampliar as possibilidades de acesso a informações, tecnologias e culturas.'],
      ['H7', 'Relacionar um texto em LEM, as estruturas linguísticas, sua função e seu uso social.'],
      ['H8', 'Reconhecer a importância da produção cultural em LEM como representação da diversidade cultural e linguística.'],
    ]),
    comp('C3', 'Compreender e usar a linguagem corporal como relevante para a própria vida, integradora social e formadora da identidade.', [
      ['H9', 'Reconhecer as manifestações corporais de movimento como originárias de necessidades cotidianas de um grupo social.'],
      ['H10', 'Reconhecer a necessidade de transformação de hábitos corporais em função das necessidades cinestésicas.'],
      ['H11', 'Reconhecer a linguagem corporal como meio de interação social, considerando os limites de desempenho e as alternativas de adaptação para diferentes indivíduos.'],
    ]),
    comp('C4', 'Compreender a arte como saber cultural e estético gerador de significação e integrador da organização do mundo e da própria identidade.', [
      ['H12', 'Reconhecer diferentes funções da arte, do trabalho da produção dos artistas em seus meios culturais.'],
      ['H13', 'Analisar as diversas produções artísticas como meio de explicar diferentes culturas, padrões de beleza e preconceitos.'],
      ['H14', 'Reconhecer o valor da diversidade artística e das inter-relações de elementos que se apresentam nas manifestações de vários grupos sociais e étnicos.'],
    ]),
    comp('C5', 'Analisar, interpretar e aplicar recursos expressivos das linguagens, relacionando textos com seus contextos, mediante a natureza, função, organização, estrutura das manifestações, de acordo com as condições de produção e recepção.', [
      ['H15', 'Estabelecer relações entre o texto literário e o momento de sua produção, situando aspectos do contexto histórico, social e político.'],
      ['H16', 'Relacionar informações sobre concepções artísticas e procedimentos de construção do texto literário.'],
      ['H17', 'Reconhecer a presença de valores sociais e humanos atualizáveis e permanentes no patrimônio literário nacional.'],
    ]),
    comp('C6', 'Compreender e usar os sistemas simbólicos das diferentes linguagens como meios de organização cognitiva da realidade pela constituição de significados, expressão, comunicação e informação.', [
      ['H18', 'Identificar os elementos que concorrem para a progressão temática e para a organização e estruturação de textos de diferentes gêneros e tipos.'],
      ['H19', 'Analisar a função da linguagem predominante nos textos em situações específicas de interlocução.'],
      ['H20', 'Reconhecer a importância do patrimônio linguístico para a preservação da memória e da identidade nacional.'],
    ]),
    comp('C7', 'Confrontar opiniões e pontos de vista sobre as diferentes linguagens e suas manifestações específicas.', [
      ['H21', 'Reconhecer, em textos de diferentes gêneros, recursos verbais e não verbais utilizados com a finalidade de criar e mudar comportamentos e hábitos.'],
      ['H22', 'Relacionar, em diferentes textos, opiniões, temas, assuntos e recursos linguísticos.'],
      ['H23', 'Inferir em um texto quais são os objetivos de seu produtor e quem é seu público-alvo, pela análise dos procedimentos argumentativos utilizados.'],
      ['H24', 'Reconhecer no texto estratégias argumentativas empregadas para o convencimento do público, tais como a intimidação, sedução, comoção, chantagem, entre outras.'],
    ]),
    comp('C8', 'Compreender e usar a língua portuguesa como língua materna, geradora de significação e integradora da organização do mundo e da própria identidade.', [
      ['H25', 'Identificar, em textos de diferentes gêneros, as marcas linguísticas que singularizam as variedades linguísticas sociais, regionais e de registro.'],
      ['H26', 'Relacionar as variedades linguísticas a situações específicas de uso social.'],
      ['H27', 'Reconhecer os usos da norma-padrão da língua portuguesa nas diferentes situações de comunicação.'],
    ]),
    comp('C9', 'Entender os princípios, a natureza, a função e o impacto das tecnologias da comunicação e da informação na sua vida pessoal e social, no desenvolvimento do conhecimento, associando-os aos conhecimentos científicos, às linguagens que lhes dão suporte, às demais tecnologias, aos processos de produção e aos problemas que se propõem solucionar.', [
      ['H28', 'Reconhecer a função e o impacto social das diferentes tecnologias da comunicação e informação.'],
      ['H29', 'Identificar, pela análise de suas linguagens, as tecnologias da comunicação e informação.'],
      ['H30', 'Relacionar as tecnologias de comunicação e informação a outras tecnologias, aos processos de produção e aos problemas que se propõem solucionar.'],
    ]),
  ]),
];

// Prova de redação: cinco competências, cada uma valendo até 200 pontos.
export const redacao = [
  ['RI', 'Domínio da norma padrão', 'Demonstrar domínio da modalidade escrita formal da língua portuguesa.'],
  ['RII', 'Tema e estrutura', 'Compreender a proposta de redação e aplicar conceitos das várias áreas de conhecimento para desenvolver o tema dentro dos limites estruturais do texto dissertativo-argumentativo em prosa.'],
  ['RIII', 'Autoria e argumentação', 'Selecionar, relacionar, organizar e interpretar informações, fatos, opiniões e argumentos em defesa de um ponto de vista.'],
  ['RIV', 'Coesão e coerência', 'Demonstrar conhecimento dos mecanismos linguísticos necessários para a construção da argumentação.'],
  ['RV', 'Proposta de intervenção', 'Elaborar proposta de intervenção para o problema abordado, respeitando os direitos humanos.'],
].map(([codigo, nome, texto]) => ({ codigo, nome, texto }));

// Área da matriz a que cada matéria do catálogo pertence.
export const areaDaMateria = {
  matematica: 'MAT',
  fisica: 'CNT',
  quimica: 'CNT',
  biologia: 'CNT',
  historia: 'CHS',
  geografia: 'CHS',
  filosofia: 'CHS',
  sociologia: 'CHS',
  linguagens: 'LGG',
  redacao: 'RED',
};

// Ancoragem: cada tema do catálogo declara as habilidades oficiais que desenvolve.
// A lista abaixo é a origem da organização do catálogo: o tema existe porque a
// matriz exige aquela habilidade, e não o contrário.
export const ancoras = {
  matematica: {
    'Números e Operações': ['H1', 'H2', 'H3', 'H4', 'H5'],
    'Proporcionalidade e Porcentagem': ['H10', 'H11', 'H12', 'H13', 'H14', 'H15', 'H16', 'H17', 'H18'],
    'Matemática Financeira': ['H3', 'H21', 'H23'],
    'Estatística e Probabilidade': ['H24', 'H25', 'H26', 'H27', 'H28', 'H29', 'H30'],
    'Contagem e Conjuntos': ['H1', 'H2', 'H3', 'H5'],
    'Álgebra e Equações': ['H19', 'H21', 'H22', 'H23'],
    'Funções Elementares': ['H19', 'H20', 'H21', 'H22', 'H23'],
    'Funções Exponencial, Logarítmica e Trigonométrica': ['H19', 'H20', 'H21', 'H22'],
    'Geometria Plana e Trigonometria': ['H7', 'H8', 'H9', 'H12', 'H22'],
    'Geometria Espacial e Analítica': ['H6', 'H7', 'H8', 'H9', 'H20'],
  },
  fisica: {
    'Cinemática e Dinâmica': ['H2', 'H17', 'H19', 'H20'],
    'Estática, Hidrostática e Gravitação': ['H19', 'H20', 'H2'],
    'Energia, Potência e Rendimento': ['H8', 'H18', 'H23'],
    'Termologia e Termodinâmica': ['H17', 'H21', 'H23'],
    'Ondas e Óptica': ['H1', 'H18', 'H22'],
    'Eletricidade e Magnetismo': ['H5', 'H6', 'H18', 'H21'],
    'Física Moderna': ['H2', 'H3', 'H22'],
  },
  quimica: {
    'Matéria, Misturas e Atomística': ['H3', 'H7', 'H24'],
    'Ligações, Reações e Funções Inorgânicas': ['H7', 'H24', 'H25'],
    'Estequiometria, Gases e Soluções': ['H19', 'H24', 'H25'],
    'Termoquímica, Cinética e Equilíbrio': ['H21', 'H25', 'H26'],
    'Eletroquímica e Radioatividade': ['H22', 'H26', 'H27'],
    'Química Orgânica e Polímeros': ['H18', 'H24', 'H25'],
    'Química Ambiental': ['H4', 'H10', 'H12', 'H26', 'H27'],
  },
  biologia: {
    'Citologia, Metabolismo e Biologia Molecular': ['H9', 'H13', 'H15'],
    'Genética e Biotecnologia': ['H11', 'H13', 'H29'],
    'Evolução e Diversidade dos Seres Vivos': ['H15', 'H16', 'H28'],
    'Ecologia e Meio Ambiente': ['H4', 'H9', 'H10', 'H12', 'H28', 'H30'],
    'Fisiologia Humana': ['H14', 'H15', 'H19'],
    'Reprodução e Embriologia': ['H13', 'H14', 'H30'],
    'Saúde e Patologias': ['H7', 'H14', 'H30'],
  },
  historia: {
    'Antiguidade e Idade Média': ['H1', 'H2', 'H3', 'H26'],
    'Transição para a Modernidade': ['H3', 'H5', 'H16', 'H20'],
    'Brasil Colonial e Imperial': ['H1', 'H2', 'H11', 'H12', 'H26'],
    'República Velha e Era Vargas': ['H13', 'H16', 'H20', 'H22'],
    'República Populista, Ditadura e Redemocratização': ['H13', 'H15', 'H22', 'H24'],
    'Imperialismo e Guerras Mundiais': ['H7', 'H9', 'H15', 'H17'],
    'Guerra Fria, Globalização e Descolonização': ['H4', 'H7', 'H9', 'H15', 'H28'],
  },
  geografia: {
    'Economia, Indústria e Globalização': ['H16', 'H17', 'H18', 'H19'],
    'População, Urbanização e Desenvolvimento': ['H8', 'H19', 'H25'],
    'Espaço Agrário e Território Brasileiro': ['H10', 'H18', 'H19', 'H29'],
    'Energia, Transportes e Geopolítica': ['H7', 'H9', 'H17', 'H28', 'H29'],
    Cartografia: ['H6', 'H26'],
    'Natureza, Clima e Meio Ambiente': ['H27', 'H28', 'H29', 'H30'],
  },
  filosofia: {
    'Filosofia Antiga': ['H1', 'H3', 'H23'],
    'Filosofia Medieval e Renascentista': ['H3', 'H5', 'H14'],
    'Filosofia Moderna': ['H14', 'H20', 'H23', 'H24'],
    'Século XIX: Hegel, Marx e Nietzsche': ['H15', 'H18', 'H20', 'H23'],
    'Filosofia Contemporânea': ['H14', 'H15', 'H21', 'H23'],
  },
  sociologia: {
    'Fundamentos e Clássicos da Sociologia': ['H3', 'H14', 'H21', 'H23'],
    'Cultura, Socialização e Desigualdade': ['H1', 'H4', 'H5', 'H25'],
    'Trabalho, Poder e Cidadania': ['H10', 'H12', 'H13', 'H22', 'H24'],
    'Sociologia Brasileira e Contemporânea': ['H5', 'H8', 'H10', 'H25'],
  },
  linguagens: {
    'Linguagem, Variação e Funções': ['H19', 'H20', 'H25', 'H26', 'H27'],
    'Texto, Gêneros e Coesão': ['H18', 'H21', 'H22', 'H23', 'H24'],
    'Semântica, Estilo e Poesia': ['H12', 'H15', 'H16', 'H17'],
    'Leitura Crítica, Mídia e Cultura': ['H1', 'H2', 'H3', 'H4', 'H13', 'H14', 'H22', 'H24', 'H28', 'H29', 'H30'],
    Literatura: ['H12', 'H13', 'H14', 'H15', 'H16', 'H17'],
    'Língua Estrangeira: Leitura e Cultura': ['H5', 'H6', 'H7', 'H8'],
    'Corpo, Movimento e Linguagem': ['H9', 'H10', 'H11'],
  },
  redacao: {
    'Planejamento e Introdução': ['RII', 'RIII'],
    'Desenvolvimento e Proposta de Intervenção': ['RIII', 'RIV', 'RV'],
    'Repertório, Revisão e Norma Culta': ['RI', 'RII', 'RIV'],
  },
};

const areaPorId = new Map(matriz.map((item) => [item.id, item]));

export function areaDoTema(subjectId) {
  const id = areaDaMateria[subjectId];
  return id === 'RED' ? null : areaPorId.get(id) || null;
}

export function habilidadesDoTema(subjectId, tema) {
  return (ancoras[subjectId] && ancoras[subjectId][tema]) || [];
}

export function competenciasDoTema(subjectId, tema) {
  const codigos = habilidadesDoTema(subjectId, tema);
  const area = areaDoTema(subjectId);
  if (!area) {
    return redacao.filter((item) => codigos.includes(item.codigo)).map((item) => item.codigo);
  }
  return area.competencias
    .filter((competencia) => competencia.habilidades.some((h) => codigos.includes(h.codigo)))
    .map((competencia) => competencia.codigo);
}

export function rotuloBase(subjectId, tema) {
  const codigos = habilidadesDoTema(subjectId, tema);
  if (!codigos.length) return '';
  const area = areaDoTema(subjectId);
  const nome = area ? area.nome : 'Redação';
  return `${codigos.join(' · ')} — ${nome}`;
}

// Detalhe textual da base de um tema, para exibição na interface.
export function detalhesBase(subjectId, tema) {
  const codigos = habilidadesDoTema(subjectId, tema);
  const area = areaDoTema(subjectId);
  const itens = codigos.map((codigo) => {
    if (!area) {
      const competencia = redacao.find((item) => item.codigo === codigo);
      return { codigo, competencia: codigo, texto: competencia ? competencia.texto : '' };
    }
    for (const competencia of area.competencias) {
      const habilidade = competencia.habilidades.find((h) => h.codigo === codigo);
      if (habilidade) return { codigo, competencia: competencia.codigo, texto: habilidade.texto };
    }
    return { codigo, competencia: '', texto: '' };
  }).filter((item) => item.texto);
  return { rotulo: rotuloBase(subjectId, tema), itens, area };
}

// Subtópicos acrescentados na revisão de dezembro de 2026. Cada um registra a
// habilidade da matriz que o exige e o objeto de conhecimento correspondente,
// para que a inclusão seja auditável e não apenas editorial.
export const derivados = {
  'matematica::Números e Operações::Números Irracionais e Aproximações': {
    habilidades: ['H1'],
    objeto: 'Números reais: representações, dízimas não periódicas e aproximações de π e de raízes irracionais.',
  },
  'matematica::Proporcionalidade e Porcentagem::Algarismos Significativos e Arredondamento': {
    habilidades: ['H13'],
    objeto: 'Grandezas e medidas: precisão, arredondamento e avaliação da razoabilidade de um resultado.',
  },
  'matematica::Estatística e Probabilidade::População, Amostra e Viés de Seleção': {
    habilidades: ['H28'],
    objeto: 'Estatística: população, amostra, representatividade e determinação de amostras.',
  },
  'matematica::Estatística e Probabilidade::Gráficos Enganosos e Leitura Crítica': {
    habilidades: ['H26'],
    objeto: 'Representação e análise de dados: escalas truncadas, eixos suprimidos e comparações distorcidas.',
  },
  'matematica::Geometria Plana e Trigonometria::Setor Circular, Coroa e Segmento Circular': {
    habilidades: ['H8'],
    objeto: 'Figuras planas: comprimentos, áreas de setores, coroas e segmentos circulares.',
  },
  'fisica::Cinemática e Dinâmica::Método Científico, Hipóteses e Variáveis': {
    habilidades: ['H19'],
    objeto: 'Métodos e procedimentos das ciências naturais: hipóteses, variáveis, controles e conclusões.',
  },
  'fisica::Cinemática e Dinâmica::Unidades, Ordem de Grandeza e Algarismos Significativos': {
    habilidades: ['H17'],
    objeto: 'Grandezas, unidades e linguagem simbólica: notação científica, ordem de grandeza e algarismos significativos.',
  },
  'fisica::Energia, Potência e Rendimento::Matriz Elétrica e Geração Nuclear': {
    habilidades: ['H23'],
    objeto: 'Geração, uso e transformação de energia: composição da matriz elétrica e implicações da geração nuclear.',
  },
  'fisica::Física Moderna::Efeitos Biológicos das Radiações e Proteção Radiológica': {
    habilidades: ['H22'],
    objeto: 'Interação radiação-matéria: doses, efeitos biológicos e medidas de proteção.',
  },
  'quimica::Ligações, Reações e Funções Inorgânicas::Linguagem Química: Fórmulas, Símbolos e Equações': {
    habilidades: ['H24'],
    objeto: 'Códigos e nomenclatura da química: fórmulas, símbolos de estado físico e escrita de equações.',
  },
  'quimica::Química Ambiental::Tratamento de Água e Efluentes': {
    habilidades: ['H27'],
    objeto: 'Intervenção no meio ambiente: etapas de tratamento de água e de efluentes, riscos e benefícios.',
  },
  'quimica::Química Ambiental::Química Verde e Processos Industriais': {
    habilidades: ['H26'],
    objeto: 'Produção e consumo: princípios da química verde, catálise e redução de resíduos.',
  },
  'biologia::Genética e Biotecnologia::Identificação Humana por DNA e Aplicações Forenses': {
    habilidades: ['H29'],
    objeto: 'Técnicas que utilizam seres vivos: perfil de DNA, testes de paternidade e implicações éticas.',
  },
  'biologia::Ecologia e Meio Ambiente::Adaptações aos Ambientes Brasileiros': {
    habilidades: ['H28'],
    objeto: 'Características adaptativas e limites de distribuição em ambientes brasileiros.',
  },
  'biologia::Saúde e Patologias::Epidemiologia e Indicadores de Saúde': {
    habilidades: ['H30'],
    objeto: 'Saúde coletiva: incidência, prevalência, surtos e indicadores de saúde.',
  },
  'historia::Antiguidade e Idade Média::Fontes Históricas, Tempo e Periodização': {
    habilidades: ['H1'],
    objeto: 'Fontes documentais, temporalidade e crítica das periodizações tradicionais.',
  },
  'historia::Brasil Colonial e Imperial::Patrimônio, Memória e Museus no Brasil': {
    habilidades: ['H2'],
    objeto: 'Produção da memória: patrimônio material e imaterial, museus e disputas de memória.',
  },
  'historia::Guerra Fria, Globalização e Descolonização::Direitos Humanos e Justiça de Transição': {
    habilidades: ['H15'],
    objeto: 'Avaliação crítica de conflitos: ditaduras, reparação, comissões de verdade e direitos humanos.',
  },
  'geografia::Economia, Indústria e Globalização::Cadeias Globais de Valor e Deslocalização': {
    habilidades: ['H17'],
    objeto: 'Territorialização da produção: cadeias globais de valor, deslocalização industrial e logística.',
  },
  'geografia::Natureza, Clima e Meio Ambiente::Eventos Extremos e Desastres Naturais': {
    habilidades: ['H27'],
    objeto: 'Interação sociedade-meio físico: riscos, vulnerabilidade e desastres socioambientais.',
  },
  'geografia::Energia, Transportes e Geopolítica::Minerais Estratégicos e Disputas por Terras Raras': {
    habilidades: ['H29'],
    objeto: 'Recursos naturais na produção do espaço: lítio, terras raras e disputas geoestratégicas.',
  },
  'filosofia::Filosofia Moderna::Lógica, Argumentação e Falácias': {
    habilidades: ['H14'],
    objeto: 'Análise de argumentos: validade, verdade, falácias formais e informais.',
  },
  'filosofia::Filosofia Contemporânea::Ética Aplicada: Bioética e Direitos Humanos': {
    habilidades: ['H23'],
    objeto: 'Valores éticos na vida pública: bioética, dignidade e direitos humanos.',
  },
  'sociologia::Trabalho, Poder e Cidadania::Movimentos Sociais e Participação no Brasil': {
    habilidades: ['H10', 'H13'],
    objeto: 'Movimentos sociais: organização, repertórios de ação e participação política no Brasil.',
  },
  'sociologia::Cultura, Socialização e Desigualdade::Identidade, Gênero e Sexualidade': {
    habilidades: ['H5', 'H25'],
    objeto: 'Diversidade cultural e identidades: gênero, sexualidade e inclusão social.',
  },
  'linguagens::Texto, Gêneros e Coesão::Leitura de Charges, Cartuns e Memes': {
    habilidades: ['H21'],
    objeto: 'Recursos verbais e não verbais: humor, ironia e crítica social em gêneros multimodais.',
  },
  'linguagens::Texto, Gêneros e Coesão::Argumentação, Falácias e Persuasão': {
    habilidades: ['H24'],
    objeto: 'Estratégias argumentativas: tipos de argumento, falácias e persuasão.',
  },
  'linguagens::Leitura Crítica, Mídia e Cultura::Intertextualidade, Paródia e Citação': {
    habilidades: ['H22'],
    objeto: 'Relações entre textos: intertextualidade, paródia, paráfrase e citação.',
  },
  'redacao::Repertório, Revisão e Norma Culta::Competência I: Desvios Frequentes e Reescrita': {
    habilidades: ['RI'],
    objeto: 'Norma padrão: desvios recorrentes de concordância, regência e pontuação, com reescrita.',
  },
  'redacao::Desenvolvimento e Proposta de Intervenção::Competência V: Elementos da Proposta de Intervenção': {
    habilidades: ['RV'],
    objeto: 'Proposta de intervenção: agente, ação, meio, finalidade e detalhamento, com respeito aos direitos humanos.',
  },
  'geografia::População, Urbanização e Desenvolvimento::Envelhecimento Populacional e Bônus Demográfico': {
    habilidades: ['H8'],
    objeto: 'Estrutura etária e transição demográfica: envelhecimento, bônus demográfico e pressão previdenciária.',
  },
  'geografia::População, Urbanização e Desenvolvimento::Segurança Alimentar e Combate à Fome': {
    habilidades: ['H25'],
    objeto: 'Acesso a alimentos: insegurança alimentar, transferência de renda e produção local.',
  },
  'geografia::População, Urbanização e Desenvolvimento::Cidades Médias e Desconcentração Urbana': {
    habilidades: ['H19'],
    objeto: 'Rede urbana: crescimento de cidades médias e desconcentração relativa das metrópoles.',
  },
  'geografia::Espaço Agrário e Território Brasileiro::Agronegócio, Commodities e Balança Comercial': {
    habilidades: ['H18'],
    objeto: 'Produção e circulação de riquezas: complexo agroindustrial, commodities e inserção exportadora.',
  },
  'geografia::Espaço Agrário e Território Brasileiro::Agricultura Familiar e Agroecologia': {
    habilidades: ['H19'],
    objeto: 'Apropriação do espaço rural: agricultura familiar, agroecologia e diversificação produtiva.',
  },
  'geografia::Espaço Agrário e Território Brasileiro::Conflitos por Terra e Territórios Indígenas': {
    habilidades: ['H10'],
    objeto: 'Movimentos sociais e disputa por terra: ocupações, regularização fundiária e demarcação indígena.',
  },
  'geografia::Energia, Transportes e Geopolítica::Transição Energética e Hidrogênio Verde': {
    habilidades: ['H17'],
    objeto: 'Novas tecnologias e territorialização da produção de energia: renováveis, hidrogênio verde e cadeias industriais.',
  },
  'geografia::Energia, Transportes e Geopolítica::Pré-Sal e Soberania sobre o Atlântico Sul': {
    habilidades: ['H29'],
    objeto: 'Recursos naturais e produção do espaço: exploração do pré-sal e disputas no Atlântico Sul.',
  },
  'geografia::Energia, Transportes e Geopolítica::BRICS e a Reconfiguração da Ordem Mundial': {
    habilidades: ['H9'],
    objeto: 'Organizações políticas e econômicas em escala mundial: BRICS, ampliação e multipolaridade.',
  },
  'geografia::Energia, Transportes e Geopolítica::Potencial Solar e Eólico no Território Brasileiro': {
    habilidades: ['H29'],
    objeto: 'Recursos naturais na produção do espaço: irradiação solar e regimes de vento como base territorial da geração.',
  },
  'geografia::Energia, Transportes e Geopolítica::Geopolítica da Amazônia e Cooperação Internacional': {
    habilidades: ['H28'],
    objeto: 'Impactos socioambientais e interesses externos: cooperação amazônica, monitoramento e soberania.',
  },
  'geografia::Cartografia::Mapas Mentais e Percepção do Lugar': {
    habilidades: ['H6'],
    objeto: 'Representações do espaço: mapas mentais, percepção ambiental e leitura do lugar vivido.',
  },
  'geografia::Cartografia::GNSS, GPS e Geolocalização': {
    habilidades: ['H6'],
    objeto: 'Representações cartográficas: sistemas globais de navegação, coordenadas e geolocalização.',
  },
  'geografia::Cartografia::Cartografia Digital e Webmaps': {
    habilidades: ['H6'],
    objeto: 'Representações digitais: camadas, escalas de webmap e produção colaborativa de mapas.',
  },
  'geografia::Natureza, Clima e Meio Ambiente::Aquíferos Guarani e Alter do Chão': {
    habilidades: ['H29'],
    objeto: 'Recursos naturais: águas subterrâneas, recarga de aquíferos e uso do território.',
  },
  'geografia::Natureza, Clima e Meio Ambiente::Desertificação e Arenização no Semiárido': {
    habilidades: ['H27'],
    objeto: 'Interação sociedade–meio físico: degradação do solo, desertificação e arenização.',
  },
  'geografia::Natureza, Clima e Meio Ambiente::Ilhas de Calor e Clima Urbano': {
    habilidades: ['H27'],
    objeto: 'Clima urbano: ilhas de calor, impermeabilização do solo e qualidade do ar.',
  },
  'geografia::Natureza, Clima e Meio Ambiente::Recursos Hídricos Transfronteiriços': {
    habilidades: ['H29'],
    objeto: 'Águas compartilhadas: bacias transfronteiriças, usos e tensões pela água.',
  },
  'geografia::Natureza, Clima e Meio Ambiente::Serviços Ecossistêmicos e Biomas': {
    habilidades: ['H30'],
    objeto: 'Preservação e degradação: serviços ecossistêmicos, valoração e conservação de biomas.',
  },
  'geografia::Natureza, Clima e Meio Ambiente::Mudanças no Uso da Terra e Cobertura Vegetal': {
    habilidades: ['H27'],
    objeto: 'Transformação da paisagem: desmatamento, regeneração e monitoramento da cobertura vegetal.',
  },
};
