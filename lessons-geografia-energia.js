// Conteúdo autoral por subtópico. Não há geração por substituição de palavras.
export const geografiaEnergia = {
  'geografia::Energia, Transportes e Geopolítica::Matriz Energética Mundial': {
    intro: 'A matriz energética mundial ainda é fóssil, mas a elétrica já incorpora renováveis. Confundir as duas matrizes é o erro mais comum.',
    article: `
      <section id="estrutura"><h2>Composição</h2>
      <p>Na energia total consumida no mundo, petróleo, carvão e gás natural somam cerca de 80%. Renováveis e nuclear completam o restante.</p>
      <p>Na eletricidade, a participação renovável é maior: hidrelétrica, eólica e solar crescem rápido, sobretudo na China, Europa e Estados Unidos.</p></section>
      <section id="consumo"><h2>Quem consome</h2>
      <p>China, Estados Unidos, Índia, Rússia e Japão lideram o consumo total. Por habitante, o padrão dos países ricos segue muito superior ao dos países em desenvolvimento.</p>
      <p>Consumo e emissões não são idênticos: a matriz elétrica mais limpa de um país reduz a intensidade de carbono.</p></section>
      <section id="transicao"><h2>Tendências</h2>
      <p>A Agência Internacional de Energia projeta pico do petróleo e avanço de solar e eólica, com eletrificação de veículos e edificações.</p>
      <p>Gargalos são intermitência, armazenamento, redes e minerais críticos como lítio e cobre.</p></section>`,
    review: `<h2>Revisão · matriz mundial</h2><ul><li>~80% fóssil na energia total.</li><li>Elétrica tem mais renováveis.</li><li>China lidera consumo total.</li><li>Gargalos: intermitência e armazenamento.</li></ul><p><strong>Teste rápido:</strong> matriz energética ≠ matriz elétrica.</p>`,
    questions: [
      {question:'A fonte mais usada na energia total mundial é:',options:['carvão','petróleo','gás natural','hidrelétrica','nuclear'],answer:1,explanation:'O petróleo lidera, seguido por carvão e gás.'},
      {question:'Fósseis respondem por aproximadamente:',options:['40%','60%','80%','95%','20%'],answer:2,explanation:'Somam cerca de 80% do consumo mundial.'},
      {question:'A maior consumidora de energia do mundo é:',options:['EUA','China','Índia','Rússia','Japão'],answer:1,explanation:'A China lidera consumo total desde 2010.'},
      {question:'Um gargalo das renováveis intermitentes é:',options:['falta de sol','armazenamento e redes','excesso de chuva','preço do carvão','falta de vento'],answer:1,explanation:'Precisam de baterias e reforço de transmissão.'},
      {question:'Matriz elétrica é:',options:['o mesmo que energética','a composição apenas da geração de eletricidade','só fósseis','só renováveis','o consumo industrial'],answer:1,explanation:'Refere-se apenas à eletricidade produzida.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Fontes Não Renováveis': {
    intro: 'Petróleo, carvão, gás e urânio se esgotam e concentram-se em poucos países — daí sua importância geopolítica.',
    article: `
      <section id="fosseis"><h2>Fósseis</h2>
      <p>Formam-se em milhões de anos a partir de matéria orgânica. O carvão predomina na geração elétrica da China e da Índia; o petróleo domina transportes; o gás cresce na indústria e na eletricidade.</p>
      <p>Queimá-los libera CO₂, principal causa do aquecimento global.</p></section>
      <section id="distribuicao"><h2>Distribuição e cartel</h2>
      <p>Reservas de petróleo concentram-se no Oriente Médio (Arábia Saudita, Irã, Iraque, Emirados), além de Venezuela, Rússia e Canadá. A OPEP influencia preços por cotas de produção.</p>
      <p>Gás depende de gasodutos ou de liquefação (GNL), o que explica a importância de rotas como o Estreito de Ormuz.</p></section>
      <section id="nuclear"><h2>Nuclear</h2>
      <p>O urânio é não renovável, mas gera eletricidade com baixa emissão. França e EUA têm parques relevantes; acidentes de Chernobyl (1986) e Fukushima (2011) frearam a expansão.</p>
      <p>O problema do rejeito radioativo permanece sem solução definitiva.</p></section>`,
    review: `<h2>Revisão · não renováveis</h2><ul><li>Carvão na eletricidade; petróleo nos transportes.</li><li>Reservas no Oriente Médio; OPEP.</li><li>Gás depende de dutos ou GNL.</li><li>Nuclear: baixa emissão, rejeito problemático.</li></ul><p><strong>Teste rápido:</strong> Ormuz é rota estratégica do petróleo.</p>`,
    questions: [
      {question:'O carvão mineral é mais usado em:',options:['transportes','geração elétrica','aquecimento solar','aviões','data centers'],answer:1,explanation:'China e Índia geram grande parte da eletricidade com carvão.'},
      {question:'A OPEP reúne países:',options:['importadores de gás','exportadores de petróleo','produtores de urânio','exportadores de carvão','de energia nuclear'],answer:1,explanation:'Cartel que coordena cotas de produção.'},
      {question:'O Estreito de Ormuz é estratégico porque:',options:['liga o Atlântico ao Pacífico','por ele passa grande parte do petróleo mundial','é rota de gás para a Europa','fica no Ártico','liga o Mediterrâneo ao Mar Negro'],answer:1,explanation:'Estreito entre o Golfo Pérsico e o Golfo de Omã.'},
      {question:'Um argumento favorável à energia nuclear é:',options:['baixa emissão de CO₂','combustível infinito','ausência de rejeitos','baixo custo de instalação','facilidade de licenciamento'],answer:0,explanation:'A geração emite pouco CO₂, embora haja riscos.'},
      {question:'Fukushima (2011) ocorreu no:',options:['Japão','Ucrânia','França','EUA','Rússia'],answer:0,explanation:'Acidente provocado por terremoto e tsunami.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Fontes Renováveis': {
    intro: 'Sol, vento, água e biomassa se renovam, mas também têm impactos: nenhuma fonte é gratuita em termos ambientais.',
    article: `
      <section id="tipos"><h2>Tipos</h2>
      <p>Hidrelétrica: barata e despachável, mas alaga áreas e depende de chuvas. Eólica: madura e barata em terra, com impacto visual e sobre aves. Solar fotovoltaica: modular, cai de preço rapidamente.</p>
      <p>Biomassa e biocombustíveis: etanol e biodiesel ligados à agricultura. Geotérmica, maremotriz e hidrogênio verde completam o conjunto.</p></section>
      <section id="intermitencia"><h2>Intermitência e redes</h2>
      <p>Sol e vento variam; integrar exige baterias, hidrelétricas reversíveis e redes reforçadas. A chamada "curva do pato" mostra o desafio do pico solar ao entardecer.</p>
      <p>Leilões e contratos de longo prazo deram escala a eólica e solar em vários países, inclusive no Brasil.</p></section>
      <section id="impactos"><h2>Impactos e disputas</h2>
      <p>Grandes barragens deslocam populações e afetam peixes; parques eólicos no mar geram conflito com pesca; painéis exigem minerais e área.</p>
      <p>A transição precisa ser justa: quem perde emprego fóssil precisa de requalificação.</p></section>`,
    review: `<h2>Revisão · renováveis</h2><ul><li>Hidro: despachável, depende de chuva.</li><li>Eólica e solar: baratas, intermitentes.</li><li>Integração exige bateria e rede.</li><li>Nenhuma fonte é isenta de impacto.</li></ul><p><strong>Teste rápido:</strong> intermitência é o principal desafio de solar e eólica.</p>`,
    questions: [
      {question:'A principal vantagem da hidrelétrica é:',options:['não alagar áreas','ser despachável e barata','não depender de chuva','não ter impacto social','usar urânio'],answer:1,explanation:'Permite regular a geração conforme a demanda.'},
      {question:'A intermitência de solar e eólica é resolvida com:',options:['mais carvão','armazenamento e reforço de redes','desligamento de indústrias','importação','redução do consumo'],answer:1,explanation:'Baterias e redes flexíveis equilibram a oferta.'},
      {question:'Biocombustíveis brasileiros incluem:',options:['etanol de cana e biodiesel','GNL','urânio','carvão vegetal mineral','xisto'],answer:0,explanation:'O Brasil é pioneiro no etanol de cana.'},
      {question:'Um impacto de grandes barragens é:',options:['deslocamento de populações','aumento de chuvas','redução de peixes migratórios','emissão zero','fim do assoreamento'],answer:0,explanation:'Além do deslocamento, afetam a ictiofauna.'},
      {question:'Transição justa significa:',options:['abandonar trabalhadores fósseis','requalificar e incluir quem perde emprego','fechar tudo imediatamente','manter só fósseis','ignorar comunidades'],answer:1,explanation:'Considera os efeitos sociais da mudança de matriz.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Matriz Energética Brasileira': {
    intro: 'O Brasil tem uma das matrizes elétricas mais limpas do mundo, mas a energia total ainda depende de petróleo, sobretudo nos transportes.',
    article: `
      <section id="eletrica"><h2>Matriz elétrica</h2>
      <p>Cerca de 60% da eletricidade vem de hidrelétricas, com eólica (mais de 10%), solar em rápido crescimento, biomassa e um pouco de gás e nuclear (Angra).</p>
      <p>A dependência hídrica expõe o sistema a crises: em anos de pouca chuva, termelétricas caras e poluentes são acionadas.</p></section>
      <section id="total"><h2>Matriz energética total</h2>
      <p>Petróleo e derivados respondem por cerca de um terço do consumo, seguidos por derivados de cana, lenha e carvão vegetal, gás natural e hidráulica.</p>
      <p>O setor de transportes é o maior consumidor de derivados de petróleo.</p></section>
      <section id="potencial"><h2>Potencial e desafios</h2>
      <p>O país tem alto potencial solar e eólico, inclusive offshore. Desafios: transmissão de longa distância, armazenamento, preço da conta e leilões.</p>
      <p>A expansão da geração distribuída mudou o papel do consumidor, que virou também produtor.</p></section>`,
    review: `<h2>Revisão · matriz brasileira</h2><ul><li>~60% hidrelétrica na eletricidade.</li><li>Eólica e solar crescem.</li><li>Petróleo domina a energia total.</li><li>Crise hídrica aciona termelétricas.</li></ul><p><strong>Teste rápido:</strong> elétrica limpa ≠ transporte limpo.</p>`,
    questions: [
      {question:'A principal fonte da matriz elétrica brasileira é:',options:['carvão','hidrelétrica','nuclear','gás natural','solar'],answer:1,explanation:'Responde por cerca de 60% da geração.'},
      {question:'Em anos de crise hídrica, o Brasil aciona:',options:['mais hidrelétricas','termelétricas','apenas solar','importação de carvão','energia nuclear'],answer:1,explanation:'Termelétricas garantem o suprimento, com custo maior.'},
      {question:'O maior consumidor de derivados de petróleo no Brasil é:',options:['a indústria','o setor de transportes','a agricultura','o comércio','as residências'],answer:1,explanation:'Rodovias e aviação dependem de combustíveis líquidos.'},
      {question:'A geração distribuída permite ao consumidor:',options:['só pagar a conta','produzir parte da própria energia','vender combustível','importar energia','desligar a rede'],answer:1,explanation:'Painéis solares em telhados mudaram a relação com a rede.'},
      {question:'Angra dos Reis abriga:',options:['usina hidrelétrica','usina nuclear','parque eólico','termelétrica a carvão','refinaria'],answer:1,explanation:'Angra I e II são as usinas nucleares brasileiras.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Transportes e Logística': {
    intro: 'Logística é decidir como, por onde e a que custo a carga chega. Cada modal tem vocação e o Brasil escolheu mal historicamente.',
    article: `
      <section id="modais"><h2>Os modais</h2>
      <p>Rodoviário: flexível, porta a porta, caro para longas distâncias. Ferroviário: eficiente em grandes volumes e distâncias. Aquaviário: o mais barato por tonelada. Aeroviário: rápido e caríssimo. Dutoviário: líquidos e gases.</p>
      <p>A multimodalidade combina modais com um único contrato, reduzindo custo — depende de terminais e regulação.</p></section>
      <section id="custos"><h2>Custos e externalidades</h2>
      <p>O frete embute combustível, pedágio, seguro e tempo. Congestionamento, acidentes e emissões são externalidades, geralmente não pagas integralmente.</p>
      <p>Custo Brasil: burocracia, filas em portos, precariedade de estradas e insegurança.</p></section>
      <section id="tendencias"><h2>Tendências</h2>
      <p>Digitalização, rastreamento e centros de distribuição aproximam produção e consumo. A entrega urbana cresceu com o comércio eletrônico, gerando conflito com o trânsito.</p>
      <p>Descarbonizar exige eletrificação de frotas leves e biocombustíveis no transporte pesado.</p></section>`,
    review: `<h2>Revisão · transportes e logística</h2><ul><li>Rodoviário: flexível e caro.</li><li>Ferroviário e aquaviário: volume e distância.</li><li>Multimodalidade reduz custo.</li><li>Externalidades não entram no frete.</li></ul><p><strong>Teste rápido:</strong> aquaviário é o modal mais barato por tonelada.</p>`,
    questions: [
      {question:'O modal mais adequado para grandes volumes a longas distâncias é:',options:['rodoviário','ferroviário','aeroviário','motocicleta','dutoviário'],answer:1,explanation:'Alta capacidade e baixo custo por tonelada-quilômetro.'},
      {question:'O modal mais barato por tonelada transportada é o:',options:['aquaviário','rodoviário','aeroviário','ferroviário','rodoviário de carga'],answer:0,explanation:'A navegação marítima e fluvial tem o menor custo unitário.'},
      {question:'Multimodalidade é:',options:['usar um só modal','combinar modais em um contrato','proibir ferrovias','transportar só grãos','usar apenas caminhão'],answer:1,explanation:'Integra modais com responsabilidade única.'},
      {question:'Externalidade negativa do transporte é:',options:['frete baixo','congestionamento e emissões','entrega rápida','rastreamento','multimodalidade'],answer:1,explanation:'Custos sociais não pagos por quem transporta.'},
      {question:'O comércio eletrônico ampliou:',options:['entrega urbana de pequenos volumes','transporte ferroviário','navegação de cabotagem','dutos','transporte aéreo de grãos'],answer:0,explanation:'Cresceu a distribuição capilar nas cidades.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Transportes no Brasil': {
    intro: 'O Brasil transporta quase dois terços da carga por rodovia, herança de uma escolha política dos anos 1950.',
    article: `
      <section id="rodovias"><h2>Rodoviarismo</h2>
      <p>O governo JK priorizou rodovias e a indústria automobilística, reduzindo investimento em ferrovias. Hoje mais de 60% da carga vai por caminhão, com estradas muitas vezes em más condições.</p>
      <p>O transporte rodoviário é caro e sensível ao preço do diesel — a greve dos caminhoneiros de 2018 mostrou a dependência.</p></section>
      <section id="ferrovias"><h2>Ferrovias e hidrovias</h2>
      <p>Ferrovias escoam minério (Carajás, Vitória-Minas) e grãos (Ferronorte, Norte-Sul em implantação). Hidrovias têm potencial nas bacias Amazônica, do Paraná e do São Francisco.</p>
      <p>Portos como Santos, Paranaguá, Itaqui e Suape concentram o comércio exterior.</p></section>
      <section id="desafios"><h2>Desafios</h2>
      <p>Integrar modais, ampliar ferrovias para o Centro-Oeste, melhorar acessos portuários e reduzir o custo logístico são prioridades recorrentes.</p>
      <p>Concessões e PPPs buscam investimento privado, com debate sobre tarifas e retorno.</p></section>`,
    review: `<h2>Revisão · transportes no Brasil</h2><ul><li>Mais de 60% da carga em rodovias.</li><li>JK priorizou rodovias e automóveis.</li><li>Ferrovias escoam minério e grãos.</li><li>Santos é o maior porto.</li></ul><p><strong>Teste rápido:</strong> greve de 2018 evidenciou a dependência rodoviária.</p>`,
    questions: [
      {question:'A prioridade rodoviária brasileira se consolidou no governo:',options:['Vargas','JK','Médici','Sarney','Lula'],answer:1,explanation:'Plano de metas incluiu rodovias e indústria automobilística.'},
      {question:'A maior parte da carga brasileira circula por:',options:['ferrovia','rodovia','hidrovia','aerovia','duto'],answer:1,explanation:'Mais de 60% do total.'},
      {question:'A Ferrovia de Carajás escoa principalmente:',options:['soja','minério de ferro','café','algodão','açúcar'],answer:1,explanation:'Liga a Serra dos Carajás ao porto de Itaqui.'},
      {question:'A greve dos caminhoneiros de 2018 revelou:',options:['o excesso de ferrovias','a dependência do modal rodoviário','a força das hidrovias','o fim do frete','a autossuficiência de diesel'],answer:1,explanation:'O país parou por depender de caminhões.'},
      {question:'O maior porto brasileiro em movimentação é:',options:['Santos','Paranaguá','Suape','Itaqui','Rio Grande'],answer:0,explanation:'Concentra grande parte do comércio exterior.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Conceito de Estado, Nação e Território': {
    intro: 'Estado, nação e território não são sinônimos. A confusão entre eles explica erros ao analisar conflitos.',
    article: `
      <section id="estado"><h2>Estado</h2>
      <p>É a instituição que exerce soberania sobre um território, com governo, leis e monopólio legítimo da força. Pode ser unitário ou federativo, democrático ou autoritário.</p>
      <p>Reconhecimento internacional e fronteiras definidas são atributos disputados — há Estados não reconhecidos, como a Somalilândia.</p></section>
      <section id="nacao"><h2>Nação</h2>
      <p>É um grupo que se identifica por cultura, língua, história ou origem comum. Nem toda nação tem Estado (curdos, palestinos) e nem todo Estado contém uma só nação.</p>
      <p>Nacionalismo pode ser inclusivo ou excludente, servindo tanto à libertação quanto à xenofobia.</p></section>
      <section id="territorio"><h2>Território</h2>
      <p>É o espaço apropriado e delimitado, com fronteiras e recursos. Inclui mar territorial, zona econômica exclusiva e espaço aéreo.</p>
      <p>Território também é categoria de poder: territórios indígenas, de facções, de quilombolas.</p></section>`,
    review: `<h2>Revisão · Estado, nação, território</h2><ul><li>Estado: soberania e instituições.</li><li>Nação: identidade coletiva.</li><li>Nem toda nação tem Estado.</li><li>Território: espaço apropriado.</li></ul><p><strong>Teste rápido:</strong> Estado-nação é a coincidência entre os dois.</p>`,
    questions: [
      {question:'Estado é definido por:',options:['identidade cultural','soberania e instituições sobre um território','língua única','religião','etnia'],answer:1,explanation:'Envolve governo, leis e soberania.'},
      {question:'Nação se refere a:',options:['fronteiras','grupo com identidade coletiva','governo','exército','mercado'],answer:1,explanation:'Baseia-se em cultura, história e pertencimento.'},
      {question:'Um exemplo de nação sem Estado é:',options:['França','curdos','Brasil','Japão','Portugal'],answer:1,explanation:'O povo curdo está dividido entre vários países.'},
      {question:'Território inclui:',options:['apenas terra firme','mar territorial e espaço aéreo','só cidades','só fronteiras','só recursos'],answer:1,explanation:'O direito internacional inclui águas e espaço aéreo.'},
      {question:'Estado federativo caracteriza-se por:',options:['poder central único','divisão de competências entre União e entes','ausência de constituição','governo militar','colônias'],answer:1,explanation:'Estados e municípios têm autonomia constitucional.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Ordem Bipolar': {
    intro: 'Entre 1947 e 1991, o mundo se organizou em torno de duas superpotências — e quase tudo, da corrida espacial ao futebol, tinha lado.',
    article: `
      <section id="origem"><h2>Origem</h2>
      <p>Após 1945, EUA e URSS dividiram a hegemonia. Doutrina Truman e Plano Marshall de um lado; Kominform e Comecon do outro. A OTAN (1949) e o Pacto de Varsóvia (1955) militarizaram a divisão.</p>
      <p>A Cortina de Ferro separava a Europa; Berlim foi o símbolo, com o bloqueio de 1948 e o Muro de 1961.</p></section>
      <section id="conflitos"><h2>Conflitos periféricos</h2>
      <p>Guerra da Coreia (1950-53), Vietnã (1955-75), crise dos mísseis em Cuba (1962), Afeganistão (1979-89). Guerras por procuração evitavam choque direto.</p>
      <p>A corrida nuclear criou o equilíbrio do terror e a doutrina da destruição mútua assegurada.</p></section>
      <section id="fim"><h2>Fim</h2>
      <p>Crise econômica soviética, Glasnost e Perestroika, queda do Muro (1989) e dissolução da URSS (1991). O mundo passou a uma ordem com uma superpotência e várias potências regionais.</p>
      <p>O Movimento dos Não Alinhados tentou um terceiro caminho, com peso limitado.</p></section>`,
    review: `<h2>Revisão · ordem bipolar</h2><ul><li>EUA x URSS, 1947-1991.</li><li>OTAN (1949) e Varsóvia (1955).</li><li>Guerras por procuração.</li><li>Fim: Muro (1989) e URSS (1991).</li></ul><p><strong>Teste rápido:</strong> bipolaridade não significou confronto direto.</p>`,
    questions: [
      {question:'A ordem bipolar foi marcada pela disputa entre:',options:['EUA e China','EUA e URSS','Alemanha e França','Japão e Rússia','Reino Unido e EUA'],answer:1,explanation:'Duas superpotências com blocos rivais.'},
      {question:'A OTAN foi criada em:',options:['1945','1949','1955','1962','1991'],answer:1,explanation:'Aliança militar do bloco ocidental.'},
      {question:'O Pacto de Varsóvia foi criado em:',options:['1949','1955','1961','1975','1989'],answer:1,explanation:'Resposta soviética à OTAN.'},
      {question:'A crise dos mísseis ocorreu em:',options:['Cuba, 1962','Berlim, 1961','Coreia, 1950','Vietnã, 1968','Hungria, 1956'],answer:0,explanation:'Momento de maior risco de guerra nuclear.'},
      {question:'O Muro de Berlim caiu em:',options:['1985','1989','1991','1993','1979'],answer:1,explanation:'Antecedeu a dissolução da URSS em 1991.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Nova Ordem Mundial': {
    intro: 'Depois de 1991, o mundo não ficou simples: passou de uma ordem bipolar para uma configuração com múltiplos centros de poder.',
    article: `
      <section id="unipolar"><h2>Momento unipolar</h2>
      <p>Nos anos 1990, os EUA pareciam hegemônicos: poder militar, dólar, tecnologia e organismos internacionais. A globalização neoliberal se expandiu com o Consenso de Washington.</p>
      <p>Intervenções como a Guerra do Golfo (1991) e o Kosovo (1999) expressaram essa fase.</p></section>
      <section id="multipolar"><h2>Multipolaridade</h2>
      <p>Com o crescimento chinês, a recuperação russa e a afirmação de potências regionais (Índia, Brasil, Turquia, África do Sul), o poder se dispersa. Fala-se em multipolaridade ou "não polaridade".</p>
      <p>BRICS, G20 e organizações regionais ganham peso; a ONU mantém estrutura de 1945.</p></section>
      <section id="caracteristicas"><h2>Marcas do período</h2>
      <p>Guerra comercial, sanções, disputa tecnológica (5G, semicondutores), guerra híbrida e desinformação. A dependência de cadeias globais mostrou fragilidade na pandemia.</p>
      <p>O Sul Global reivindica reforma das instituições financeiras e maior representação.</p></section>`,
    review: `<h2>Revisão · nova ordem</h2><ul><li>Anos 1990: unipolaridade americana.</li><li>Hoje: multipolaridade em construção.</li><li>BRICS e G20 ganham peso.</li><li>Disputa tecnológica e sanções.</li></ul><p><strong>Teste rápido:</strong> multipolaridade não significa equilíbrio estável.</p>`,
    questions: [
      {question:'A ordem dos anos 1990 foi caracterizada como:',options:['bipolar','unipolar','multipolar clássica','medieval','colonial'],answer:1,explanation:'Os EUA exerceram hegemonia sem rival equivalente.'},
      {question:'Multipolaridade significa:',options:['um só centro de poder','vários centros de poder relevantes','fim dos Estados','retorno da URSS','blocos militares apenas'],answer:1,explanation:'Poder distribuído entre várias potências.'},
      {question:'Os BRICS reúnem originalmente:',options:['Brasil, Rússia, Índia, China e África do Sul','Brasil, Rússia, Índia, Canadá e Suíça','Alemanha, Rússia, Índia, China e Sudão','Brasil, Romênia, Irã, Chile e Sérvia','Bolívia, Rússia, Indonésia, Colômbia e Suécia'],answer:0,explanation:'Grupo formado por economias emergentes.'},
      {question:'A disputa por semicondutores é exemplo de:',options:['conflito religioso','disputa tecnológica e geopolítica','questão ambiental','migração','agricultura'],answer:1,explanation:'Chips são insumo estratégico da economia digital.'},
      {question:'A pandemia revelou fragilidade das cadeias:',options:['locais','globais de suprimento','agrícolas','militares','religiosas'],answer:1,explanation:'A dependência de poucos fornecedores interrompeu a produção.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Conflitos Territoriais e Étnicos Contemporâneos': {
    intro: 'Muitos conflitos atuais não são "guerras de civilização": combinam fronteiras herdadas, recursos e identidades.',
    article: `
      <section id="origens"><h2>Origens</h2>
      <p>Fronteiras coloniais desenhadas sem considerar povos e recursos geram disputas duradouras. No Oriente Médio, acordos de Sykes-Picot (1916) e a criação de Israel (1948) estruturam conflitos até hoje.</p>
      <p>Também pesam disputas por água e minerais: Nilo, Tigre e Eufrates, lítio do Salar, cobalto no Congo.</p></section>
      <section id="casos"><h2>Casos contemporâneos</h2>
      <p>Israel-palestinos, Ucrânia, Sahel, Sudão, Mianmar e Saara Ocidental. Em comum: deslocamento forçado, atuação de milícias e crises humanitárias.</p>
      <p>Estados frágeis perdem o monopólio da força para grupos armados, criando "territórios sem Estado".</p></section>
      <section id="respostas"><h2>Respostas internacionais</h2>
      <p>Mediação da ONU, sanções, missões de paz e tribunais penais internacionais. A eficácia depende do interesse das grandes potências, frequentemente divididas no Conselho de Segurança.</p>
      <p>O direito humanitário protege civis, mas é sistematicamente violado.</p></section>`,
    review: `<h2>Revisão · conflitos atuais</h2><ul><li>Fronteiras coloniais e recursos.</li><li>Casos: Ucrânia, Sudão, Sahel, Oriente Médio.</li><li>Estados frágeis e milícias.</li><li>ONU limitada pelo veto.</li></ul><p><strong>Teste rápido:</strong> conflito étnico raramente é só étnico.</p>`,
    questions: [
      {question:'Fronteiras coloniais no Oriente Médio foram definidas por:',options:['acordos locais','Sykes-Picot (1916) e mandatos','ONU','Liga Árabe','Tratado de Roma'],answer:1,explanation:'O acordo anglo-francês ignorou divisões locais.'},
      {question:'Um recurso central em disputas no Sahel é:',options:['petróleo','água e minerais','carvão','urânio apenas','gás natural'],answer:1,explanation:'Secas e mineração ampliam tensões na região.'},
      {question:'"Estado frágil" é aquele que:',options:['não tem território','não controla plenamente seu território','é pequeno','não tem exército','é democrático'],answer:1,explanation:'Perde o monopólio da força para grupos armados.'},
      {question:'A atuação da ONU é limitada por:',options:['falta de sede','veto no Conselho de Segurança','ausência de carta','falta de países','proibição de mediação'],answer:1,explanation:'Divergências entre potências travam decisões.'},
      {question:'Crise humanitária envolve tipicamente:',options:['só economia','deslocamento forçado e violação de direitos','apenas clima','só comércio','apenas saúde'],answer:1,explanation:'Civis são os mais afetados em conflitos armados.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Terrorismo e Fundamentalismo': {
    intro: 'Terrorismo é tática, não religião. Distinguir fundamentalismo, extremismo e terrorismo evita generalizações perigosas.',
    article: `
      <section id="definicoes"><h2>Conceitos</h2>
      <p>Fundamentalismo é a leitura literal e exclusivista de um texto religioso. Extremismo é a disposição de impor essa visão pela força. Terrorismo é o uso de violência contra civis para gerar medo e efeito político.</p>
      <p>Não há definição universal de terrorismo na ONU, o que dificulta cooperação: "terrorista de um é combatente de outro".</p></section>
      <section id="casos"><h2>Casos</h2>
      <p>11 de Setembro (2001), Madri (2004), Londres (2005), Paris (2015). O Estado Islâmico proclamou um califado entre 2014 e 2019 na Síria e no Iraque.</p>
      <p>Também há terrorismo de Estado e ações de grupos nacionalistas e de extrema-direita, fora do rótulo religioso.</p></section>
      <section id="respostas"><h2>Respostas e críticas</h2>
      <p>Leis antiterrorismo, cooperação de inteligência e controle financeiro. Críticos apontam que ocupações e desigualdades alimentam radicalização.</p>
      <p>Generalizar populações muçulmanas é erro analítico e prático: a maioria das vítimas do terrorismo é muçulmana.</p></section>`,
    review: `<h2>Revisão · terrorismo</h2><ul><li>Fundamentalismo ≠ extremismo ≠ terrorismo.</li><li>Sem definição universal na ONU.</li><li>11/9, Madri, Londres, Paris.</li><li>Maioria das vítimas é muçulmana.</li></ul><p><strong>Teste rápido:</strong> terrorismo é tática política, não uma religião.</p>`,
    questions: [
      {question:'Fundamentalismo refere-se a:',options:['violência armada','leitura literal e exclusivista de um texto','nacionalismo','guerrilha','migração'],answer:1,explanation:'É uma postura interpretativa rígida.'},
      {question:'Terrorismo caracteriza-se por:',options:['combate entre exércitos','violência contra civis para efeito político','protesto pacífico','greve','sanção econômica'],answer:1,explanation:'Busca medo e repercussão política.'},
      {question:'O ataque às Torres Gêmeas ocorreu em:',options:['1999','2001','2003','2005','2011'],answer:1,explanation:'11 de setembro de 2001, nos EUA.'},
      {question:'Uma dificuldade de cooperação internacional é:',options:['falta de leis','ausência de definição universal de terrorismo','falta de satélites','inexistência de conflitos','falta de dinheiro'],answer:1,explanation:'Rótulos políticos divergentes dificultam acordos.'},
      {question:'Generalizar muçulmanos como terroristas é incorreto porque:',options:['não há terrorismo religioso','a maioria das vítimas é muçulmana','não há grupos extremistas','a religião é proibida','não há dados'],answer:1,explanation:'Grupos extremistas matam majoritariamente correligionários.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Geopolítica do Brasil': {
    intro: 'O Brasil é potência regional com projeção limitada: influente na América do Sul, mas sem capacidade militar global.',
    article: `
      <section id="insercao"><h2>Inserção internacional</h2>
      <p>Multilateralismo, solução pacífica de controvérsias e integração regional marcam a tradição diplomática. O país integra Mercosul, BRICS, G20 e participa de missões de paz.</p>
      <p>A fronteira com dez países e a Amazônia exigem política de defesa e cooperação (OTCA, sistema de vigilância).</p></section>
      <section id="recursos"><h2>Recursos estratégicos</h2>
      <p>Pré-sal, minério de ferro, nióbio, água doce, biodiversidade e terras raras compõem a base de poder. A dependência de exportação de commodities limita o poder de barganha.</p>
      <p>A busca por assento permanente no Conselho de Segurança é reivindicação antiga.</p></section>
      <section id="desafios"><h2>Desafios</h2>
      <p>Instabilidade política e baixo investimento em defesa reduzem a projeção. A entrada na OCDE e a relação com China e EUA exigem equilíbrio.</p>
      <p>A América do Sul tem disputas internas que dificultam a integração energética e de infraestrutura.</p></section>`,
    review: `<h2>Revisão · geopolítica do Brasil</h2><ul><li>Tradição multilateral e pacífica.</li><li>Mercosul, BRICS, G20, missões de paz.</li><li>Recursos: pré-sal, nióbio, água.</li><li>Busca assento no Conselho de Segurança.</li></ul><p><strong>Teste rápido:</strong> potência regional ≠ potência global.</p>`,
    questions: [
      {question:'A tradição diplomática brasileira é marcada por:',options:['intervencionismo militar','multilateralismo e solução pacífica','isolamento','alianças militares','unilateralismo'],answer:1,explanation:'O país prioriza negociação e organismos multilaterais.'},
      {question:'O Brasil faz fronteira com:',options:['5 países','10 países','3 países','15 países','1 país'],answer:1,explanation:'São dez vizinhos sul-americanos, exceto Chile e Equador.'},
      {question:'Um recurso estratégico brasileiro é:',options:['carvão','pré-sal','urânio enriquecido','gás de xisto','petróleo do Mar do Norte'],answer:1,explanation:'Reservas em águas profundas do Atlântico Sul.'},
      {question:'A OTCA reúne países da:',options:['Amazônia','Europa','África','Ásia','Antártida'],answer:0,explanation:'Organização do Tratado de Cooperação Amazônica.'},
      {question:'Uma limitação da projeção brasileira é:',options:['excesso de poder militar','baixo investimento em defesa e dependência de commodities','falta de território','ausência de fronteiras','inexistência de diplomacia'],answer:1,explanation:'Restringe capacidade de influência global.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Transição Energética e Hidrogênio Verde': {
    intro: 'Hidrogênio verde virou aposta brasileira: abundância de sol, vento e água daria vantagem competitiva — se o custo cair.',
    article: `
      <section id="conceito"><h2>O que é hidrogênio verde</h2>
      <p>É o hidrogênio produzido por eletrólise da água com eletricidade renovável, sem emissões. Cinza vem de gás natural; azul usa captura de carbono.</p>
      <p>É vetor energético, não fonte: armazena e transporta energia, útil para siderurgia, fertilizantes e transporte pesado.</p></section>
      <section id="brasil"><h2>Potencial brasileiro</h2>
      <p>Portos do Nordeste (Pecém, Suape) e do Sul concentram projetos, com foco em exportação para a Europa. Zonas de processamento de exportação e hubs industriais são planejados.</p>
      <p>Desafios: custo da eletrólise, demanda incerta, infraestrutura portuária e regulação.</p></section>
      <section id="criticas"><h2>Críticas</h2>
      <p>Risco de "colonialismo verde": exportar hidrogênio barato e importar tecnologia cara. Também se questiona o uso de água e terra para atender mercado externo.</p>
      <p>Especialistas defendem priorizar uso interno em indústria e fertilizantes antes da exportação.</p></section>`,
    review: `<h2>Revisão · hidrogênio verde</h2><ul><li>Eletrólise com renovável.</li><li>É vetor, não fonte.</li><li>Polos: Pecém e Suape.</li><li>Riscos: custo e colonialismo verde.</li></ul><p><strong>Teste rápido:</strong> hidrogênio verde não é fonte primária.</p>`,
    questions: [
      {question:'Hidrogênio verde é produzido por:',options:['reforma de gás natural','eletrólise com eletricidade renovável','queima de carvão','fusão nuclear','fermentação'],answer:1,explanation:'Separa a água usando energia limpa.'},
      {question:'Hidrogênio é considerado:',options:['fonte fóssil','vetor energético','mineral','biocombustível','combustível nuclear'],answer:1,explanation:'Armazena e transporta energia produzida antes.'},
      {question:'Um polo brasileiro de projetos é o porto de:',options:['Santos','Pecém','Itaqui','Paranaguá','Rio Grande'],answer:1,explanation:'No Ceará, com acordo para exportação.'},
      {question:'"Colonialismo verde" designa o risco de:',options:['preservar florestas','exportar matéria-prima e importar tecnologia','proibir renováveis','reduzir emissões','fechar portos'],answer:1,explanation:'Reproduziria a divisão internacional do trabalho.'},
      {question:'Um desafio do hidrogênio verde é:',options:['falta de sol no Brasil','custo da eletrólise e demanda incerta','excesso de hidrelétricas','proibição europeia','escassez de água no mundo'],answer:1,explanation:'Ainda é caro frente aos combustíveis fósseis.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Pré-Sal e Soberania sobre o Atlântico Sul': {
    intro: 'O pré-sal colocou o Brasil entre os grandes produtores de petróleo e transformou o Atlântico Sul em área estratégica.',
    article: `
      <section id="descoberta"><h2>Descoberta e produção</h2>
      <p>Reservas confirmadas em 2006, na camada abaixo do sal, a 5-7 mil metros de profundidade. Bacia de Santos concentra os principais campos, como Tupi (Lula) e Búzios.</p>
      <p>A produção responde por parcela majoritária do petróleo nacional, com elevado custo de extração e tecnologia de ponta.</p></section>
      <section id="regime"><h2>Marco regulatório</h2>
      <p>A lei de 2010 criou o regime de partilha e o Fundo Social, destinando parte dos royalties a educação e saúde. A Petrobras atua como operadora com participação mínima.</p>
      <p>Leilões e a revisão de regras geraram debate sobre preço, conteúdo local e retorno social.</p></section>
      <section id="geopolitica"><h2>Dimensão geopolítica</h2>
      <p>O Atlântico Sul é rota de comércio e área de interesse de potências. A Zona Econômica Exclusiva e a "Amazônia Azul" exigem vigilância naval.</p>
      <p>A transição energética coloca em questão o horizonte do petróleo, mas o pré-sal ainda financia políticas públicas.</p></section>`,
    review: `<h2>Revisão · pré-sal</h2><ul><li>Camada abaixo do sal, Bacia de Santos.</li><li>Regime de partilha (2010) e Fundo Social.</li><li>Alto custo e alta tecnologia.</li><li>Amazônia Azul: soberania marítima.</li></ul><p><strong>Teste rápido:</strong> royalties do pré-sal vão a educação e saúde.</p>`,
    questions: [
      {question:'O pré-sal situa-se:',options:['no litoral norte','abaixo da camada de sal, em águas profundas','no Pantanal','no Nordeste continental','no Sul'],answer:1,explanation:'Reservas sob o sal, a milhares de metros de profundidade.'},
      {question:'O regime criado em 2010 para o pré-sal foi o de:',options:['concessão simples','partilha','monopólio estrangeiro','arrendamento','cessão onerosa apenas'],answer:1,explanation:'A União e a Petrobras dividem a produção excedente.'},
      {question:'O Fundo Social do pré-sal destina recursos a:',options:['defesa','educação e saúde','exportação','mineração','turismo'],answer:1,explanation:'Previsto na lei que criou o regime de partilha.'},
      {question:'"Amazônia Azul" refere-se:',options:['floresta alagada','área marítima de interesse econômico e estratégico','reserva indígena','bacia hidrográfica','parque nacional'],answer:1,explanation:'Corresponde à zona marítima sob jurisdição brasileira.'},
      {question:'Um desafio do pré-sal é:',options:['baixo custo','alto custo de extração e transição energética','falta de petróleo','proibição internacional','ausência de tecnologia'],answer:1,explanation:'Exige investimento elevado e enfrenta a descarbonização.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::BRICS e a Reconfiguração da Ordem Mundial': {
    intro: 'O BRICS nasceu como acrônimo de mercado e virou bloco político — sinal de que o Sul Global quer mais voz.',
    article: `
      <section id="origem"><h2>Origem</h2>
      <p>O termo foi criado em 2001 por Jim O\'Neill, do Goldman Sachs, para designar economias emergentes. Em 2006 os países se reuniram; em 2009 ocorreu a primeira cúpula; em 2010 a África do Sul entrou.</p>
      <p>Em 2024 o grupo se ampliou com Egito, Etiópia, Irã, Emirados e outros, consolidando o "BRICS+".</p></section>
      <section id="objetivos"><h2>Objetivos e instrumentos</h2>
      <p>Reforma do Conselho de Segurança e das instituições de Bretton Woods, uso de moedas locais no comércio e criação do NDB (banco de desenvolvimento) e do Arranjo Contingente de Reservas.</p>
      <p>Não é aliança militar nem bloco comercial integrado: é coalizão flexível, com divergências internas relevantes.</p></section>
      <section id="limites"><h2>Limites</h2>
      <p>China responde pela maior parte do PIB do grupo, e há rivalidades (Índia-China) e interesses distintos. Uma moeda comum é improvável no curto prazo.</p>
      <p>Ainda assim, o grupo desloca a agenda: mais multipolaridade e menos hegemonia ocidental.</p></section>`,
    review: `<h2>Revisão · BRICS</h2><ul><li>Acrônimo de 2001; cúpula em 2009.</li><li>BRICS+ em 2024.</li><li>NDB e moedas locais.</li><li>Coalizão flexível, não bloco militar.</li></ul><p><strong>Teste rápido:</strong> BRICS não é aliança militar.</p>`,
    questions: [
      {question:'O termo BRICS foi criado:',options:['pela ONU','por um economista do Goldman Sachs em 2001','pelo FMI','em 1991','pela China'],answer:1,explanation:'Jim O\'Neill agrupou economias emergentes.'},
      {question:'A primeira cúpula do grupo ocorreu em:',options:['2001','2006','2009','2014','2024'],answer:2,explanation:'Em Ecaterimburgo, na Rússia.'},
      {question:'O banco de desenvolvimento do grupo é o:',options:['BID','NDB','BIRD','FMI','ADB'],answer:1,explanation:'Novo Banco de Desenvolvimento, sediado em Xangai.'},
      {question:'O BRICS é:',options:['aliança militar','coalizão política flexível','bloco aduaneiro','organização religiosa','zona de livre comércio plena'],answer:1,explanation:'Não tem defesa mútua nem tarifa externa comum.'},
      {question:'Um limite do grupo é:',options:['ausência de países','divergências internas e peso da China','falta de sede','proibição da ONU','inexistência de comércio'],answer:1,explanation:'Interesses distintos dificultam posições conjuntas.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Potencial Solar e Eólico no Território Brasileiro': {
    intro: 'O Nordeste virou potência eólica e solar; a irradiação brasileira é alta mesmo em regiões pouco aproveitadas.',
    article: `
      <section id="solar"><h2>Solar</h2>
      <p>A irradiação é maior no semiárido nordestino, mas o país tem bom potencial em quase todo o território. A geração distribuída cresceu com a queda do preço dos painéis.</p>
      <p>Usinas centralizadas se concentram na Bahia, Piauí, Minas Gerais e São Paulo; telhados solares avançam em residências e comércios.</p></section>
      <section id="eolica"><h2>Eólica</h2>
      <p>Os melhores ventos estão no litoral do Nordeste (Rio Grande do Norte, Ceará, Bahia) e no Sul. Fatores de capacidade superiores a 40% estão entre os melhores do mundo.</p>
      <p>Eólicas offshore são a nova fronteira, com leilões e projetos no litoral nordestino.</p></section>
      <section id="desafios"><h2>Desafios</h2>
      <p>Transmissão do Nordeste ao Sudeste, curtailment (corte de geração), armazenamento e impactos socioambientais locais.</p>
      <p>Arrendamento de terras e convivência com a agricultura familiar exigem regulação clara.</p></section>`,
    review: `<h2>Revisão · solar e eólica</h2><ul><li>Maior irradiação no semiárido.</li><li>Ventos fortes no litoral do NE.</li><li>Offshore é a nova fronteira.</li><li>Desafios: transmissão e curtailment.</li></ul><p><strong>Teste rápido:</strong> fator de capacidade eólico brasileiro está entre os melhores do mundo.</p>`,
    questions: [
      {question:'A maior irradiação solar no Brasil ocorre no:',options:['Sul','semiárido nordestino','Amazônia','litoral paulista','Pantanal'],answer:1,explanation:'Baixa nebulosidade e alta incidência anual.'},
      {question:'A região com melhores ventos para eólica é:',options:['litoral do Nordeste','Centro-Oeste','Amazônia','Serra Gaúcha','Pantanal'],answer:0,explanation:'Alísios constantes e forte intensidade.'},
      {question:'Curtailment significa:',options:['aumento de geração','corte de geração por falta de capacidade de escoamento','manutenção','leilão','subsídio'],answer:1,explanation:'Energia disponível é desperdiçada por limite de rede.'},
      {question:'Geração distribuída é aquela:',options:['em grandes usinas','próxima ao consumo, como telhados solares','importada','nuclear','a carvão'],answer:1,explanation:'Produz energia no local ou perto dele.'},
      {question:'Um desafio da expansão no Nordeste é:',options:['falta de vento','transmissão para os centros consumidores','excesso de chuvas','falta de sol','proibição legal'],answer:1,explanation:'A rede precisa escoar a produção para o Sudeste.'}
    ]
  },
  'geografia::Energia, Transportes e Geopolítica::Geopolítica da Amazônia e Cooperação Internacional': {
    intro: 'A Amazônia é tema de política externa: o Brasil defende soberania e, ao mesmo tempo, negocia cooperação e financiamento.',
    article: `
      <section id="soberania"><h2>Soberania</h2>
      <p>A maior parte da floresta está em território brasileiro, com porções no Peru, Colômbia, Venezuela, Equador, Bolívia, Guiana, Suriname e Guiana Francesa. O Brasil rejeita qualquer tutela internacional sobre a região.</p>
      <p>A defesa da soberania convive com acordos bilaterais e com o SIVAM/SIPAM, sistema de vigilância da Amazônia.</p></section>
      <section id="cooperacao"><h2>Cooperação</h2>
      <p>A OTCA reúne oito países amazônicos para coordenação política. O Fundo Amazônia recebe doações (Noruega, Alemanha) vinculadas à redução do desmatamento.</p>
      <p>Acordos de comércio, como o UE-Mercosul, incluem cláusulas ambientais que geram atrito.</p></section>
      <section id="interesses"><h2>Interesses em disputa</h2>
      <p>Madeira, minérios, terras raras, água e biodiversidade atraem interesse externo. Biopirataria e patenteamento de recursos genéticos são preocupações.</p>
      <p>A floresta também é tema climático global: seu desmatamento afeta o regime de chuvas e o estoque de carbono.</p></section>`,
    review: `<h2>Revisão · geopolítica da Amazônia</h2><ul><li>Maior parte no Brasil; soberania reafirmada.</li><li>OTCA: oito países.</li><li>Fundo Amazônia e doações.</li><li>Interesses: minérios, água, biodiversidade.</li></ul><p><strong>Teste rápido:</strong> cooperação não significa perda de soberania.</p>`,
    questions: [
      {question:'A OTCA reúne:',options:['todos os países da América do Sul','oito países amazônicos','só Brasil e Peru','países ricos','a União Europeia'],answer:1,explanation:'Organização do Tratado de Cooperação Amazônica.'},
      {question:'O Fundo Amazônia financia:',options:['mineração','ações de redução do desmatamento e uso sustentável','exportação de madeira','pecuária','rodovias'],answer:1,explanation:'Recebe doações condicionadas a resultados.'},
      {question:'Biopirataria é:',options:['turismo ecológico','apropriação indevida de recursos genéticos e saberes','pesca ilegal','desmatamento','mineração legal'],answer:1,explanation:'Envolve patenteamento sem repartição de benefícios.'},
      {question:'Cláusulas ambientais em acordos comerciais geram atrito porque:',options:['são proibidas','podem ser vistas como barreira protecionista','não existem','só afetam a Europa','reduzem o comércio'],answer:1,explanation:'Exportadores alegam tratamento desigual.'},
      {question:'O SIPAM é um sistema de:',options:['vigilância da Amazônia','irrigação','transporte','mineração','saúde'],answer:0,explanation:'Sistema de Proteção da Amazônia, com radares e sensores.'}
    ]
  }
};
