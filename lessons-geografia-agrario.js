// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const geografiaAgrario = {
  'geografia::Espaço Agrário e Território Brasileiro::Sistemas Agrícolas': {
    intro: 'Roça de subsistência e monocultura exportadora convivem no mesmo país. Entender os sistemas agrícolas é entender por que o campo produz fome e divisas ao mesmo tempo.',
    article: `
      <section id="tipos"><h2>Classificação</h2>
      <p>Sistemas agrícolas se diferenciam por finalidade (subsistência ou comercial), uso de tecnologia (intensivo ou extensivo), mão de obra (familiar ou assalariada) e relação com o mercado.</p>
      <p>Agricultura itinerante, de jardinagem, de plantation e empresarial são tipos clássicos, com produtividade e impacto ambiental distintos.</p></section>
      <section id="intensivo"><h2>Intensivo e extensivo</h2>
      <p>Intensivo usa muita tecnologia, capital e trabalho por hectare: horticultura, fruticultura, agroindústria. Extensivo usa grandes áreas com baixa densidade de investimento: soja, pecuária.</p>
      <p>Alta produtividade por hectare não significa baixo impacto: irrigação, fertilizantes e desmatamento pesam na conta ambiental.</p></section>
      <section id="brasil"><h2>No Brasil</h2>
      <p>A agricultura familiar responde por parte relevante dos alimentos da cesta básica, enquanto o agronegócio domina as commodities exportadas. A coexistência é desigual em crédito e terra.</p>
      <p>Sistemas agroflorestais e a integração lavoura-pecuária-floresta surgem como alternativas de menor impacto.</p></section>`,
    review: `<h2>Revisão · sistemas agrícolas</h2><ul><li>Finalidade, tecnologia, mão de obra e mercado.</li><li>Intensivo: capital por hectare; extensivo: área.</li><li>Familiar x patronal na estrutura agrária.</li><li>ILPF e agrofloresta reduzem impacto.</li></ul><p><strong>Teste rápido:</strong> produtividade alta não implica sustentabilidade.</p>`,
    questions: [
      {question:'Um sistema agrícola intensivo caracteriza-se por:',options:['grandes áreas e baixo investimento','alto investimento por hectare','só mão de obra escrava','ausência de mercado','rotação de terras'],answer:1,explanation:'Concentra capital, tecnologia e trabalho em áreas menores.'},
      {question:'A agricultura itinerante é marcada por:',options:['irrigação permanente','derrubada e queima seguidas de abandono','monocultura mecanizada','estufas','drones'],answer:1,explanation:'Também chamada de coivara, desloca-se após o esgotamento do solo.'},
      {question:'Plantation é um sistema:',options:['familiar de subsistência','monocultor exportador com mão de obra abundante','agroflorestal','urbano','hidropônico'],answer:1,explanation:'Origem colonial, voltada ao mercado externo.'},
      {question:'A agricultura familiar no Brasil:',options:['produz apenas para exportação','é relevante no abastecimento interno','não recebe crédito','desapareceu','usa só trabalho escravo'],answer:1,explanation:'Responde por boa parte dos alimentos consumidos no país.'},
      {question:'A integração lavoura-pecuária-floresta busca:',options:['ampliar desmatamento','diversificar e recuperar solo','reduzir produtividade','eliminar pecuária','monocultivo'],answer:1,explanation:'Combina atividades na mesma área e melhora o solo.'}
    ]
  },
  'geografia::Espaço Agrário e Território Brasileiro::Modernização da Agricultura': {
    intro: 'A "revolução verde" mudou o campo brasileiro: máquinas, sementes e fertilizantes aumentaram a produção e expulsaram trabalhadores.',
    article: `
      <section id="pacotes"><h2>O pacote tecnológico</h2>
      <p>A partir dos anos 1960, crédito subsidiado, pesquisa (Embrapa, 1973), mecanização, fertilizantes e sementes melhoradas elevaram a produtividade, sobretudo no Centro-Sul.</p>
      <p>A correção da acidez do Cerrado com calcário permitiu ocupar solos antes considerados impróprios — a chamada marcha para o oeste.</p></section>
      <section id="efeitos"><h2>Efeitos sociais</h2>
      <p>A mecanização reduziu o emprego rural e acelerou o êxodo. Boias-frias e trabalhadores temporários substituíram colonos; a concentração fundiária se manteve.</p>
      <p>Pequenos produtores sem crédito migraram ou arrendaram terra.</p></section>
      <section id="ambiente"><h2>Custos ambientais</h2>
      <p>Desmatamento, erosão, contaminação por agrotóxicos e consumo de água cresceram. O Brasil é um dos maiores consumidores mundiais de agrotóxicos.</p>
      <p>Desde os anos 2000, plantio direto, ILPF e agricultura de precisão tentam conciliar produtividade e conservação.</p></section>`,
    review: `<h2>Revisão · modernização agrícola</h2><ul><li>Crédito, Embrapa, máquinas e insumos.</li><li>Calcário abriu o Cerrado.</li><li>Mecanização → êxodo e boias-frias.</li><li>Custos: desmatamento, erosão, agrotóxicos.</li></ul><p><strong>Teste rápido:</strong> modernização produtiva não é o mesmo que reforma agrária.</p>`,
    questions: [
      {question:'A modernização agrícola brasileira foi viabilizada por:',options:['reforma agrária','crédito subsidiado e pesquisa','fim das exportações','proibição de máquinas','importação de terra'],answer:1,explanation:'Estado financiou insumos, máquinas e pesquisa.'},
      {question:'A ocupação agrícola do Cerrado foi possível com:',options:['irrigação do Nilo','calagem para corrigir acidez','adubação orgânica apenas','solo vulcânico','clima frio'],answer:1,explanation:'A correção do solo com calcário viabilizou a produção.'},
      {question:'Um efeito social direto da mecanização foi:',options:['aumento do emprego rural','êxodo rural','fim da concentração de terra','aumento de colonos','redução de exportações'],answer:1,explanation:'Máquinas substituíram mão de obra no campo.'},
      {question:'Boias-frias são:',options:['proprietários','trabalhadores rurais temporários','técnicos agrícolas','pecuaristas','indígenas'],answer:1,explanation:'Trabalhadores sazonais, muitas vezes sem vínculo formal.'},
      {question:'Um custo ambiental da modernização é:',options:['queda do uso de água','contaminação por agrotóxicos','redução do desmatamento','aumento da biodiversidade','fim da erosão'],answer:1,explanation:'O uso intensivo de defensivos contamina solo e água.'}
    ]
  },
  'geografia::Espaço Agrário e Território Brasileiro::Estrutura Fundiária e Questão da Terra': {
    intro: 'Poucos proprietários, muita terra vazia e milhões sem acesso ao solo: essa é a equação que a Lei de Terras de 1850 ajudou a criar.',
    article: `
      <section id="historia"><h2>Formação</h2>
      <p>As sesmarias coloniais concentraram terra nas mãos de poucos. Em 1850, a Lei de Terras passou a exigir compra e registro, excluindo ex-escravizados e imigrantes pobres do acesso à propriedade.</p>
      <p>O Estatuto da Terra (1964) previu reforma agrária, mas foi aplicado de forma limitada e voltado à modernização conservadora.</p></section>
      <section id="indices"><h2>Concentração hoje</h2>
      <p>O Índice de Gini da terra brasileira é próximo de 0,85, entre os mais altos do mundo. Grandes propriedades ocupam a maior parte da área rural, enquanto milhões de estabelecimentos familiares dividem pouco espaço.</p>
      <p>Grilos e terras devolutas, grilagem e sobreposição de títulos alimentam disputas judiciais.</p></section>
      <section id="debate"><h2>O debate</h2>
      <p>Defensores da reforma apontam a função social da propriedade, prevista na Constituição de 1988. Opositores alegam produtividade e segurança jurídica.</p>
      <p>Regularização fundiária, crédito e assistência técnica disputam espaço com a desapropriação para assentamentos.</p></section>`,
    review: `<h2>Revisão · estrutura fundiária</h2><ul><li>Sesmarias e Lei de Terras (1850).</li><li>Estatuto da Terra (1964), aplicação limitada.</li><li>Gini da terra ~0,85.</li><li>Função social na Constituição de 1988.</li></ul><p><strong>Teste rápido:</strong> a Lei de Terras dificultou o acesso de pobres à terra.</p>`,
    questions: [
      {question:'A Lei de Terras de 1850 estabeleceu que a aquisição de terras devolutas se daria por:',options:['doação','compra e registro','ocupação','herança','sorteio'],answer:1,explanation:'Isso excluiu quem não tinha recursos, como ex-escravizados.'},
      {question:'O Índice de Gini da terra mede:',options:['produtividade','concentração da propriedade fundiária','uso de agrotóxicos','área plantada','emprego rural'],answer:1,explanation:'Quanto mais próximo de 1, maior a concentração.'},
      {question:'O Estatuto da Terra (1964) previa:',options:['fim da propriedade','reforma agrária','proibição de sindicatos','estatização','divisão de latifúndios em lotes urbanos'],answer:1,explanation:'Previa desapropriação por interesse social, pouco aplicada.'},
      {question:'A "função social da propriedade" está prevista:',options:['no Código Civil de 1916','na Constituição de 1988','na Lei de Terras','no Estatuto da Cidade','na CLT'],answer:1,explanation:'É condição para o direito de propriedade rural.'},
      {question:'Grilagem é:',options:['plantio em encostas','falsificação de títulos de terra','arrendamento','agricultura orgânica','regularização fundiária'],answer:1,explanation:'Envolve fraude documental para apropriação de terras públicas.'}
    ]
  },
  'geografia::Espaço Agrário e Território Brasileiro::Agricultura Brasileira': {
    intro: 'O Brasil é ao mesmo tempo potência agroexportadora e país que importa trigo e depende de alimentos básicos produzidos pela agricultura familiar.',
    article: `
      <section id="pauta"><h2>Pauta exportadora</h2>
      <p>Soja, carne bovina, milho, açúcar, café, algodão e celulose lideram as exportações. Soja e milho ocupam a maior área plantada, com forte presença no Centro-Oeste.</p>
      <p>A China é o principal destino, o que torna o setor sensível a crises e à demanda asiática.</p></section>
      <section id="regioes"><h2>Geografia da produção</h2>
      <p>Centro-Oeste: grãos e pecuária intensiva. Sul: soja, milho, trigo e aves. Sudeste: café, cana e laranja. Nordeste: fruticultura irrigada no São Francisco e cana na Zona da Mata. Norte: pecuária e soja em expansão.</p>
      <p>A fronteira agrícola avança sobre o Cerrado e a Amazônia, com conflitos fundiários e desmatamento.</p></section>
      <section id="desafios"><h2>Desafios</h2>
      <p>Logística deficiente, dependência de insumos importados e volatilidade de preços afetam o produtor. A segurança alimentar interna depende de alimentos que vêm sobretudo da agricultura familiar.</p>
      <p>Rastreabilidade e exigências ambientais de importadores pressionam por produção certificada.</p></section>`,
    review: `<h2>Revisão · agricultura brasileira</h2><ul><li>Soja, carne, milho, açúcar, café.</li><li>Centro-Oeste lidera grãos.</li><li>Fronteira avança sobre Cerrado e Amazônia.</li><li>Familiar abastece o mercado interno.</li></ul><p><strong>Teste rápido:</strong> exportar commodities não garante segurança alimentar.</p>`,
    questions: [
      {question:'O principal produto agrícola de exportação brasileiro é:',options:['trigo','soja','arroz','feijão','uva'],answer:1,explanation:'A soja lidera valor e área plantada.'},
      {question:'A região que mais produz grãos no Brasil é:',options:['Sudeste','Centro-Oeste','Nordeste','Norte','Sul'],answer:1,explanation:'Mato Grosso e Goiás lideram soja e milho.'},
      {question:'O principal destino das exportações agrícolas brasileiras é:',options:['Estados Unidos','China','Argentina','Japão','Europa'],answer:1,explanation:'A demanda chinesa sustenta soja e carne.'},
      {question:'A fruticultura irrigada se destaca no:',options:['Vale do São Francisco','Pantanal','Pampa','Acre','Litoral gaúcho'],answer:0,explanation:'A irrigação permitiu polos de manga e uva no semiárido.'},
      {question:'Um desafio do agronegócio brasileiro é:',options:['excesso de ferrovias','logística deficiente','falta de terra','proibição de exportar','clima temperado'],answer:1,explanation:'O escoamento depende do modal rodoviário, mais caro.'}
    ]
  },
  'geografia::Espaço Agrário e Território Brasileiro::Reforma Agrária e Movimentos Sociais no Campo': {
    intro: 'Assentamentos, ocupações e conflitos no campo revelam um Brasil que a balança comercial não mostra.',
    article: `
      <section id="reforma"><h2>O que é reforma agrária</h2>
      <p>É a redistribuição de terras improdutivas para trabalhadores sem terra, com crédito, infraestrutura e assistência técnica. No Brasil, baseia-se no Estatuto da Terra e no artigo 184 da Constituição.</p>
      <p>O Incra executa desapropriações e cria assentamentos, mas o ritmo caiu muito nas últimas décadas.</p></section>
      <section id="movimentos"><h2>Movimentos sociais</h2>
      <p>MST, CONTAG, CPT e MLT organizam ocupações, marchas e denúncias de trabalho escravo. A CPT registra conflitos por terra, água e trabalho.</p>
      <p>O MST surgiu no Sul nos anos 1980 e se nacionalizou, combinando produção, educação e pressão política.</p></section>
      <section id="conflitos"><h2>Conflitos e violência</h2>
      <p>Disputas envolvem pistoleiros, grilagem e assassinatos de lideranças, como o de Chico Mendes e de Dorothy Stang. A impunidade é apontada como estímulo à violência.</p>
      <p>Também há resistência de povos indígenas e quilombolas pela demarcação de territórios.</p></section>`,
    review: `<h2>Revisão · reforma agrária</h2><ul><li>Base: Estatuto da Terra e art. 184 da CF.</li><li>Incra executa assentamentos.</li><li>MST, CONTAG, CPT, MLT.</li><li>Conflitos e violência no campo.</li></ul><p><strong>Teste rápido:</strong> reforma agrária exige terra + crédito + infraestrutura.</p>`,
    questions: [
      {question:'A reforma agrária brasileira se fundamenta em:',options:['Lei de Terras','Estatuto da Terra e Constituição de 1988','Código Civil','CLT','Lei de Migração'],answer:1,explanation:'Permitem desapropriação de terras que não cumprem função social.'},
      {question:'O órgão responsável por assentamentos é:',options:['IBGE','Incra','Embrapa','Funai','Ibama'],answer:1,explanation:'Instituto Nacional de Colonização e Reforma Agrária.'},
      {question:'A CPT atua principalmente:',options:['na certificação orgânica','na denúncia de conflitos e trabalho escravo','no crédito agrícola','na exportação','no seguro rural'],answer:1,explanation:'Comissão Pastoral da Terra documenta violência no campo.'},
      {question:'O MST surgiu:',options:['no Nordeste nos anos 1950','no Sul nos anos 1980','na Amazônia nos anos 1990','em Brasília','no exterior'],answer:1,explanation:'Nasceu da luta de agricultores sem terra no Rio Grande do Sul.'},
      {question:'Um obstáculo à reforma agrária é:',options:['excesso de terras devolutas','impunidade e pressão de setores ruralistas','falta de movimentos','fim do Incra','ausência de leis'],answer:1,explanation:'A correlação de forças políticas limita desapropriações.'}
    ]
  },
  'geografia::Espaço Agrário e Território Brasileiro::Pecuária e Extrativismo': {
    intro: 'O boi ocupa mais área que a lavoura no Brasil, e o extrativismo vai do açaí ao minério de ferro — com impactos muito diferentes.',
    article: `
      <section id="pecuaria"><h2>Pecuária</h2>
      <p>Predomina a criação extensiva de corte em pastagens, com forte presença no Centro-Oeste e no Norte. A pecuária leiteira concentra-se no Sul, Sudeste e no Triângulo Mineiro.</p>
      <p>A pecuária responde por parcela grande do desmatamento amazônico e é a maior fonte de emissões do setor de uso da terra.</p></section>
      <section id="extrativismo"><h2>Extrativismo</h2>
      <p>Vegetal: madeira, açaí, castanha, látex, erva-mate, carnaúba. Animal: pesca. Mineral: minério de ferro, bauxita, manganês, ouro, nióbio.</p>
      <p>O extrativismo mineral tem alto valor econômico e passivo ambiental, como os rejeitos de Mariana (2015) e Brumadinho (2019).</p></section>
      <section id="contraste"><h2>Dois modelos</h2>
      <p>O extrativismo comunitário, como o do açaí e da castanha, mantém a floresta em pé e gera renda local. O grande projeto mineral e a pecuária extensiva concentram renda e degradam.</p>
      <p>Unidades de conservação de uso sustentável e reservas extrativistas buscam conciliar conservação e trabalho.</p></section>`,
    review: `<h2>Revisão · pecuária e extrativismo</h2><ul><li>Pecuária extensiva predomina.</li><li>Leite no Sul/Sudeste; corte no CO/N.</li><li>Extrativismo vegetal, animal e mineral.</li><li>Mariana (2015) e Brumadinho (2019).</li></ul><p><strong>Teste rápido:</strong> reserva extrativista é unidade de uso sustentável.</p>`,
    questions: [
      {question:'A pecuária brasileira é predominantemente:',options:['intensiva em confinamento','extensiva em pastagens','orgânica','leiteira no Norte','sem fins comerciais'],answer:1,explanation:'Ocupa grandes áreas com baixa lotação por hectare.'},
      {question:'A maior parte do rebanho de corte está no:',options:['Sul','Centro-Oeste e Norte','Nordeste litorâneo','Sudeste','Pantanal apenas'],answer:1,explanation:'Mato Grosso, Pará e Goiás lideram o rebanho.'},
      {question:'O rompimento de barragens em Mariana e Brumadinho ocorreu em:',options:['2010 e 2012','2015 e 2019','2008 e 2011','2020 e 2021','2003 e 2005'],answer:1,explanation:'Desastres ligados à mineração de ferro em Minas Gerais.'},
      {question:'Reserva extrativista é uma unidade de conservação de:',options:['proteção integral','uso sustentável','uso militar','pesquisa apenas','propriedade privada'],answer:1,explanation:'Permite o extrativismo comunitário e a conservação.'},
      {question:'O extrativismo comunitário do açaí e da castanha:',options:['exige desmatamento','mantém a floresta e gera renda local','é ilegal','substitui a pecuária','não gera renda'],answer:1,explanation:'É compatível com a floresta em pé.'}
    ]
  },
  'geografia::Espaço Agrário e Território Brasileiro::Expansão e Configuração do Território': {
    intro: 'O território brasileiro se formou por tratados, bandeiras, ciclos econômicos e "marchas para o oeste" — cada um deixando marcas na ocupação atual.',
    article: `
      <section id="tratados"><h2>Do Tratado de Tordesilhas ao território atual</h2>
      <p>Tordesilhas (1494) dividia o mundo entre Portugal e Espanha. Bandeirantes, missões e fortificações avançaram para o interior, além da linha.</p>
      <p>O Tratado de Madri (1750) usou o princípio do uti possidetis e reconheceu a ocupação efetiva, definindo boa parte das fronteiras.</p></section>
      <section id="ciclos"><h2>Ciclos econômicos</h2>
      <p>Pau-brasil no litoral, açúcar no Nordeste, ouro em Minas, café em São Paulo, borracha na Amazônia. Cada ciclo desenhou redes de cidades, portos e ferrovias.</p>
      <p>A transferência da capital para Brasília (1960) buscou interiorizar a ocupação e integrar o Centro-Oeste.</p></section>
      <section id="ocupacao"><h2>Ocupação recente</h2>
      <p>Marcha para o Oeste (1930-45), rodovias e projetos de colonização levaram migrantes ao Centro-Oeste e à Amazônia. A Sudam e a Suframa incentivaram a região Norte.</p>
      <p>Hoje 85% da população é urbana, mas a fronteira agrícola segue avançando sobre vegetação nativa, com conflitos.</p></section>`,
    review: `<h2>Revisão · formação do território</h2><ul><li>Tordesilhas (1494) → Madri (1750), uti possidetis.</li><li>Ciclos econômicos organizaram a rede.</li><li>Brasília (1960) interiorizou a capital.</li><li>Marcha para o Oeste e colonização da Amazônia.</li></ul><p><strong>Teste rápido:</strong> uti possidetis legitima a ocupação efetiva.</p>`,
    questions: [
      {question:'O princípio que orientou o Tratado de Madri foi:',options:['uti possidetis','mare clausum','livre navegação','terra nullius','reforma agrária'],answer:0,explanation:'Reconhecia a terra a quem efetivamente a ocupasse.'},
      {question:'A economia açucareira se concentrou:',options:['no Sudeste','na Zona da Mata nordestina','no Sul','na Amazônia','no Centro-Oeste'],answer:1,explanation:'Solo e clima de massapé favoreceram a cana no litoral.'},
      {question:'Brasília foi inaugurada em:',options:['1945','1955','1960','1970','1985'],answer:2,explanation:'Obra de JK com objetivo de interiorizar a ocupação.'},
      {question:'A borracha impulsionou a ocupação da:',options:['Caatinga','Amazônia','Mata Atlântica','Pampa','Serra do Mar'],answer:1,explanation:'Ciclo de 1870 a 1910 com base em Manaus e Belém.'},
      {question:'A Marcha para o Oeste ocorreu no governo:',options:['Getúlio Vargas','Juscelino Kubitschek','Castelo Branco','Sarney','Collor'],answer:0,explanation:'Era Vargas incentivou a colonização do interior.'}
    ]
  },
  'geografia::Espaço Agrário e Território Brasileiro::Regionalização do Brasil': {
    intro: 'Regiões não são fronteiras naturais dadas: são construções analíticas. O IBGE propõe uma divisão; Milton Santos, outra.',
    article: `
      <section id="ibge"><h2>Divisão do IBGE</h2>
      <p>Cinco macrorregiões: Norte, Nordeste, Centro-Oeste, Sudeste e Sul, definidas por critérios físicos, demográficos e econômicos, desde 1970 (Sudeste desde 1942; Tocantins no Norte desde 1988).</p>
      <p>É a base estatística oficial, mas criticada por homogeneizar áreas muito desiguais internamente.</p></section>
      <section id="complexos"><h2>Complexos regionais</h2>
      <p>Milton Santos propôs a divisão em Amazônia, Nordeste e Centro-Sul, baseada na paisagem e na economia: centro-sul industrial e agrário moderno, Nordeste com agricultura tradicional e Amazônia como fronteira.</p>
      <p>A "região concentrada" reforça a centralidade do Sudeste e Centro-Oeste na economia.</p></section>
      <section id="outras"><h2>Outras leituras</h2>
      <p>Regionalizações por bacias hidrográficas, biomas ou graves problemas sociais também são usadas. A Região Metropolitana e os consórcios intermunicipais são recortes de gestão.</p>
      <p>Escolher uma regionalização é escolher uma pergunta: analisar o quê, para quê e para quem.</p></section>`,
    review: `<h2>Revisão · regionalização</h2><ul><li>IBGE: 5 macrorregiões.</li><li>Complexos: Amazônia, Nordeste, Centro-Sul.</li><li>Região concentrada de Milton Santos.</li><li>Recorte depende do objetivo.</li></ul><p><strong>Teste rápido:</strong> regionalização é convenção analítica, não fato natural.</p>`,
    questions: [
      {question:'A divisão oficial em cinco macrorregiões é do:',options:['IBGE','Incra','Embrapa','Inpe','IPEA'],answer:0,explanation:'É a base estatística oficial do país.'},
      {question:'Milton Santos propôs a divisão em:',options:['cinco macrorregiões','Amazônia, Nordeste e Centro-Sul','estados','biomas','bacias'],answer:1,explanation:'Baseada em paisagem e organização econômica.'},
      {question:'O Tocantins integra hoje a região:',options:['Nordeste','Norte','Centro-Oeste','Sudeste','Sul'],answer:1,explanation:'Com a criação do estado em 1988, passou ao Norte.'},
      {question:'A "região concentrada" caracteriza-se por:',options:['baixa densidade','concentração de população e infraestrutura','economia extrativista','ausência de indústria','predomínio agrário tradicional'],answer:1,explanation:'É o núcleo dinâmico da economia brasileira.'},
      {question:'Toda regionalização depende de:',options:['critério neutro','objetivo e critérios escolhidos','fronteiras naturais','clima apenas','população'],answer:1,explanation:'É uma construção com finalidade específica.'}
    ]
  },
  'geografia::Espaço Agrário e Território Brasileiro::Desigualdade Regional': {
    intro: 'A terra é o eixo da desigualdade territorial brasileira: onde a propriedade é mais concentrada, a renda e os serviços também são piores.',
    article: `
      <section id="campos"><h2>Desigualdade no campo</h2>
      <p>O Nordeste concentra os maiores índices de pobreza rural e o semiárido sofre com secas recorrentes, enquanto o Centro-Oeste registra alta produtividade agrícola.</p>
      <p>A mecanização no Sudeste e no Sul expulsou trabalhadores que migraram para periferias urbanas ou para a Amazônia.</p></section>
      <section id="cidade"><h2>Campo e cidade</h2>
      <p>Regiões com agricultura moderna geram cidades médias com serviços; regiões com agricultura tradicional produzem êxodo e dependência de transferências sociais.</p>
      <p>Políticas como seguro-safra e Bolsa Família atenuam a renda, mas não alteram a estrutura fundiária.</p></section>
      <section id="politicas"><h2>Políticas territoriais</h2>
      <p>Sudene, Sudam, Codevasf e fundos constitucionais financiam o desenvolvimento regional. O resultado é desigual: infraestrutura melhora, mas emprego qualificado continua concentrado.</p>
      <p>A disputa por água no semiárido — barragens, cisternas, transposição do São Francisco — é exemplo de política territorial em conflito.</p></section>`,
    review: `<h2>Revisão · desigualdade regional no campo</h2><ul><li>Pobreza rural concentrada no Nordeste.</li><li>Modernização expulsa trabalhadores.</li><li>Transferências atenuam renda, não a estrutura.</li><li>Transposição do São Francisco em disputa.</li></ul><p><strong>Teste rápido:</strong> política regional ≠ reforma da estrutura fundiária.</p>`,
    questions: [
      {question:'A pobreza rural no Brasil concentra-se sobretudo:',options:['no Sul','no Nordeste','no Centro-Oeste','no litoral paulista','no Pampa'],answer:1,explanation:'Semiárido e Zona da Mata têm os piores indicadores.'},
      {question:'A transposição do rio São Francisco visa:',options:['gerar energia','abastecer o semiárido','irrigar o Pampa','navegar até o mar','exportar água'],answer:1,explanation:'Leva água a regiões com déficit hídrico.'},
      {question:'Cisternas no semiárido são exemplo de:',options:['obra faraônica','tecnologia social de convivência com a seca','irrigação em larga escala','monocultura','reforma agrária'],answer:1,explanation:'Armazenam chuva para consumo familiar.'},
      {question:'A mecanização no Sudeste e Sul provocou:',options:['fixação dos trabalhadores','êxodo de trabalhadores','aumento de colonos','redução de produtividade','fim das cidades médias'],answer:1,explanation:'Menos empregos no campo estimularam a migração.'},
      {question:'Um limite das políticas regionais é:',options:['não haver fundos','melhorar infraestrutura sem mudar a estrutura fundiária','excesso de reforma agrária','falta de órgãos','proibição legal'],answer:1,explanation:'Investimentos não alteram a concentração de terra.'}
    ]
  },
  'geografia::Espaço Agrário e Território Brasileiro::A Questão da Amazônia': {
    intro: 'A Amazônia é ao mesmo tempo floresta, fronteira agrícola, território indígena e palco de disputa internacional — por isso a questão é tão complexa.',
    article: `
      <section id="ocupacao"><h2>Ocupação</h2>
      <p>A integração começou com a borracha e se intensificou na ditadura militar: SUDAM, SUFRAMA, rodovia Transamazônica, projetos de colonização e grandes fazendas.</p>
      <p>A pecuária e, depois, a soja avançaram sobre a floresta, com desmatamento concentrado no arco do desmatamento.</p></section>
      <section id="povos"><h2>Povos e territórios</h2>
      <p>Terras indígenas e unidades de conservação cobrem boa parte da floresta e são barreiras ao desmatamento. A Funai e o ICMBio enfrentam pressão e falta de recursos.</p>
      <p>Garimpo ilegal contamina rios com mercúrio e ameaça comunidades yanomami.</p></section>
      <section id="internacional"><h2>Dimensão internacional</h2>
      <p>O debate sobre "internacionalização" da Amazônia é rejeitado pela soberania brasileira, mas a cooperação (OTCA, Fundo Amazônia) é real.</p>
      <p>O desmatamento afeta o regime de chuvas, inclusive no Sudeste, pela chamada "chuva voadora" — os rios voadores.</p></section>`,
    review: `<h2>Revisão · Amazônia</h2><ul><li>Integração: SUDAM, SUFRAMA, Transamazônica.</li><li>Arco do desmatamento: pecuária e soja.</li><li>TI e UC são barreiras.</li><li>Rios voadores ligam floresta e chuva.</li></ul><p><strong>Teste rápido:</strong> soberania não exclui cooperação internacional.</p>`,
    questions: [
      {question:'A integração da Amazônia na ditadura militar incluiu:',options:['fim da SUDAM','Transamazônica e projetos de colonização','proibição de rodovias','estatização da floresta','fechamento da SUFRAMA'],answer:1,explanation:'Rodovias e incentivos levaram migrantes e fazendas.'},
      {question:'O arco do desmatamento concentra:',options:['áreas intactas','frente de expansão agropecuária','reservas indígenas','cidades litorâneas','mineração de carvão'],answer:1,explanation:'Está na borda sul e leste da floresta.'},
      {question:'O garimpo ilegal ameaça os yanomami principalmente por:',options:['ruído','contaminação por mercúrio e desmatamento','turismo','excesso de peixes','construção de escolas'],answer:1,explanation:'O mercúrio contamina rios e pessoas.'},
      {question:'Rios voadores são:',options:['aviões de carga','umidade que a floresta libera e transporta','chuvas ácidas','correntes marítimas','ventos alísios'],answer:1,explanation:'A evapotranspiração leva umidade ao interior do país.'},
      {question:'A tese de internacionalização da Amazônia é:',options:['aceita pelo Brasil','rejeitada em nome da soberania','prevista na Constituição','defendida pela OTCA','lei federal'],answer:1,explanation:'O Brasil rejeita tutela externa, mantendo cooperação.'}
    ]
  },
  'geografia::Espaço Agrário e Território Brasileiro::Agronegócio, Commodities e Balança Comercial': {
    intro: 'O agronegócio responde por quase metade das exportações brasileiras. Essa força também cria dependência de poucos produtos e de poucos compradores.',
    article: `
      <section id="cadeia"><h2>Além da porteira</h2>
      <p>Agronegócio inclui insumos, máquinas, produção, processamento, logística e comércio. O PIB do setor é calculado pela cadeia inteira, não só pela lavoura.</p>
      <p>Commodities são produtos padronizados, com preço definido em bolsas internacionais — soja, milho, café, minério de ferro.</p></section>
      <section id="balanca"><h2>Balança comercial</h2>
      <p>O agro superavitário compensa parte do déficit em bens industriais. Em anos de safra recorde, o saldo comercial cresce; em quebra de safra, o país sente.</p>
      <p>A concentração em poucos produtos e compradores (China) é risco: mudanças de demanda ou tarifas afetam diretamente o resultado.</p></section>
      <section id="criticas"><h2>Críticas e desafios</h2>
      <p>Especialistas apontam reprimarização da pauta, baixo valor agregado, dependência de insumos importados (fertilizantes) e pressão ambiental.</p>
      <p>Certificação, rastreabilidade e agregação de valor (proteína processada, café especial) são caminhos para melhorar a posição na cadeia.</p></section>`,
    review: `<h2>Revisão · agronegócio</h2><ul><li>Cadeia completa, não só a lavoura.</li><li>Commodities: preço internacional.</li><li>Concentração em produtos e compradores.</li><li>Riscos: reprimarização e insumos importados.</li></ul><p><strong>Teste rápido:</strong> superávit agrícola esconde déficit industrial.</p>`,
    questions: [
      {question:'Commodity é um produto:',options:['diferenciado e artesanal','padronizado, com preço internacional','nacional e protegido','industrializado','de nicho'],answer:1,explanation:'Tem cotação em bolsas e baixa diferenciação.'},
      {question:'O agronegócio abrange:',options:['apenas a lavoura','toda a cadeia produtiva','só a exportação','só a pecuária','só insumos'],answer:1,explanation:'Vai de insumos a máquinas, produção, indústria e logística.'},
      {question:'Um risco da pauta concentrada é:',options:['estabilidade de preços','dependência de poucos mercados','excesso de indústria','alta diversificação','redução de exportações'],answer:1,explanation:'Mudanças na demanda chinesa afetam o resultado.'},
      {question:'A dependência de fertilizantes importados afeta:',options:['a produção agrícola','o turismo','a indústria têxtil','a mineração de ouro','o transporte aéreo'],answer:0,explanation:'O Brasil importa grande parte dos fertilizantes que usa.'},
      {question:'Reprimarização significa:',options:['aumento da indústria','volta à exportação de produtos primários','fim do agro','diversificação industrial','redução de commodities'],answer:1,explanation:'A pauta se concentra em bens de baixo valor agregado.'}
    ]
  },
  'geografia::Espaço Agrário e Território Brasileiro::Agricultura Familiar e Agroecologia': {
    intro: 'A agricultura familiar emprega muita gente e produz comida; a agroecologia propõe fazer isso sem veneno e sem erosão.',
    article: `
      <section id="familia"><h2>Agricultura familiar</h2>
      <p>Definida pela Lei 11.326/2006: propriedade até quatro módulos fiscais, mão de obra predominantemente familiar e renda vinculada ao estabelecimento.</p>
      <p>Responde por parte significativa da produção de feijão, mandioca, hortaliças e leite, e é majoritária no emprego rural, mas recebe parcela pequena do crédito.</p></section>
      <section id="agroecologia"><h2>Agroecologia</h2>
      <p>Vai além da agricultura orgânica: integra ecologia, saber tradicional e justiça social. Usa rotação, adubação verde, controle biológico e consórcios.</p>
      <p>Sistemas agroflorestais, quintais produtivos e cisternas são exemplos de tecnologias sociais adaptadas ao semiárido.</p></section>
      <section id="politicas"><h2>Políticas de apoio</h2>
      <p>PRONAF, PAA e PNAE compram parte da produção familiar para escolas e programas sociais, criando mercado estável.</p>
      <p>Assistência técnica, regularização fundiária e acesso à água continuam sendo os gargalos.</p></section>`,
    review: `<h2>Revisão · familiar e agroecologia</h2><ul><li>Lei 11.326/2006: até 4 módulos fiscais.</li><li>Maior emprego, menor crédito.</li><li>Agroecologia: ecologia e justiça social.</li><li>PRONAF, PAA, PNAE.</li></ul><p><strong>Teste rápido:</strong> orgânico é técnica; agroecologia é princípio.</p>`,
    questions: [
      {question:'A agricultura familiar é definida pela:',options:['área acima de 4 módulos','Lei 11.326/2006','Lei de Terras','CLT','Constituição de 1946'],answer:1,explanation:'A lei fixa módulos fiscais, mão de obra familiar e renda.'},
      {question:'A agricultura familiar se destaca na produção de:',options:['soja e minério','feijão, mandioca e hortaliças','carne para exportação','celulose','combustíveis'],answer:1,explanation:'Abastece o mercado interno com alimentos básicos.'},
      {question:'Agroecologia se diferencia da agricultura orgânica por:',options:['proibir irrigação','integrar ecologia e justiça social ao saber tradicional','usar mais agrotóxicos','ser só para exportação','exigir monocultura'],answer:1,explanation:'É uma abordagem socioambiental, não só uma técnica.'},
      {question:'O PRONAF é:','options':['programa de crédito à agricultura familiar','imposto rural','seguro de exportação','programa de mineração','fundo de infraestrutura'],answer:0,explanation:'Financia custeio e investimento de agricultores familiares.'},
      {question:'O PNAE compra alimentos para:',options:['exportação','merenda escolar','restaurantes','presídios','fábricas'],answer:1,explanation:'Exige percentual mínimo da agricultura familiar.'}
    ]
  },
  'geografia::Espaço Agrário e Território Brasileiro::Conflitos por Terra e Territórios Indígenas': {
    intro: 'No campo brasileiro, conflito é disputa por terra, água e território — e a Constituição de 1988 fixou direitos que ainda estão por garantir.',
    article: `
      <section id="indigenas"><h2>Territórios indígenas</h2>
      <p>A Constituição de 1988 reconhece aos indígenas os direitos originários sobre as terras que tradicionalmente ocupam, cabendo à União demarcá-las e protegê-las.</p>
      <p>O processo de demarcação envolve estudos pela Funai, contestações e homologação. A tese do "marco temporal" foi rejeitada pelo STF em 2023, com efeitos sobre processos em curso.</p></section>
      <section id="quilombolas"><h2>Quilombolas e outras comunidades</h2>
      <p>Comunidades remanescentes de quilombos têm direito à titulação, garantido no ADCT. Também há conflitos com unidades de conservação e obras de infraestrutura.</p>
      <p>Pescadores, ribeirinhos e quebradeiras de coco enfrentam restrições de acesso a recursos.</p></section>
      <section id="numeros"><h2>Dimensão dos conflitos</h2>
      <p>A CPT registra anualmente conflitos por terra, água e trabalho, com destaque para Amazônia e Centro-Oeste. Lideranças sofrem ameaças e assassinatos.</p>
      <p>Garimpo, grilagem e desmatamento ilegal alimentam a violência em áreas protegidas.</p></section>`,
    review: `<h2>Revisão · conflitos e territórios</h2><ul><li>Direitos originários: CF/1988.</li><li>Demarcação: Funai e União.</li><li>Marco temporal rejeitado pelo STF (2023).</li><li>Quilombolas: titulação via ADCT.</li></ul><p><strong>Teste rápido:</strong> demarcação é dever da União.</p>`,
    questions: [
      {question:'Os direitos indígenas sobre suas terras são ditos:',options:['concedidos pela Funai','originários','temporários','municipais','privados'],answer:1,explanation:'Reconhecidos pela Constituição como anteriores ao Estado.'},
      {question:'A tese do marco temporal foi rejeitada pelo:',options:['STJ','STF em 2023','Congresso','Executivo','TSE'],answer:1,explanation:'O STF considerou que não se aplica ao caso brasileiro.'},
      {question:'Quilombolas obtêm titulação com base em:',options:['Lei de Terras','ADCT da Constituição de 1988','Código Civil','Estatuto da Cidade','Lei de Migração'],answer:1,explanation:'O Ato das Disposições Constitucionais Transitórias assegura o direito.'},
      {question:'A CPT registra conflitos relativos a:',options:['terra, água e trabalho','apenas terra','apenas água','apenas trabalho','apenas mineração'],answer:0,explanation:'Os conflitos ocorrem nos três eixos.'},
      {question:'Um fator de violência em áreas protegidas é:',options:['falta de turismo','garimpo e grilagem ilegais','excesso de fiscalização','demarcação de terras','licenciamento'],answer:1,explanation:'Atividades ilegais disputam o território e intimidam comunidades.'}
    ]
  }
};
