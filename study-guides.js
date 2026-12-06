export const studyGuides = {
  matematica: {
    overview: 'Matemática no ENEM combina leitura de enunciados com a escolha de ferramentas quantitativas. As questões podem envolver situações de consumo, medidas, espaço, gráficos e incerteza. Mais do que decorar fórmulas, é necessário identificar dados, unidades e relações entre grandezas.',
    concepts: [
      { title: 'Proporcionalidade', text: 'Razões comparam grandezas; proporções mostram quando essa comparação se mantém. Em situações diretamente proporcionais, as duas grandezas aumentam ou diminuem juntas. Na relação inversa, uma cresce enquanto a outra diminui.' },
      { title: 'Funções e gráficos', text: 'Uma função associa cada entrada a uma saída. Tabelas e gráficos mostram como essa associação varia. Observe os eixos, a escala e as unidades antes de interpretar crescimento, decrescimento, máximos ou cruzamentos.' },
      { title: 'Geometria e medidas', text: 'Figuras planas e sólidos são descritos por medidas como comprimento, área e volume. Área é medida em unidades quadradas; volume, em unidades cúbicas. Desenhos podem representar mais de uma dimensão.' },
      { title: 'Estatística e probabilidade', text: 'Média, mediana e moda resumem conjuntos de dados de maneiras diferentes. Probabilidade compara casos favoráveis ao total de casos possíveis, respeitando as condições descritas no problema.' }
    ],
    example: 'Ao comparar duas tarifas de transporte, transforme cada plano em uma expressão ou tabela. A igualdade entre os custos indica em que quantidade de viagens os planos passam a custar o mesmo.',
    model: { kind: 'cube', title: 'Prisma retangular', text: 'Gire o modelo e observe faces, arestas e vértices. O volume é o produto das três dimensões; a área total soma as áreas de cada face. Modelo esquemático, sem escala.' }
  },
  fisica: {
    overview: 'Física estuda modelos para descrever movimentos, interações, energia e fenômenos naturais. No ENEM, as situações costumam vir acompanhadas de gráficos, esquemas, dados experimentais ou aplicações tecnológicas. A leitura de unidades e condições do problema faz parte da resolução.',
    concepts: [
      { title: 'Grandezas e unidades', text: 'Velocidade, força, energia e temperatura representam propriedades mensuráveis. Registre o que cada símbolo significa e confira se as unidades são compatíveis antes de substituir valores em uma relação física.' },
      { title: 'Movimento e forças', text: 'A cinemática descreve posição e mudança de posição no tempo. A dinâmica relaciona mudanças no movimento às forças resultantes, conforme as leis de Newton.' },
      { title: 'Energia e conservação', text: 'Energia pode ser transferida ou transformada entre formas. Em sistemas idealizados, a energia total se conserva; no contexto real, parte pode se dissipar, por exemplo, como calor.' },
      { title: 'Gráficos e fenômenos', text: 'A inclinação e a área de um gráfico podem representar grandezas físicas diferentes, conforme os eixos. Leia primeiro os eixos e procure o significado físico de cada trecho.' }
    ],
    example: 'Em uma conta de energia, multiplique a potência do aparelho pelo tempo de uso para obter consumo em energia. Confira a unidade do medidor e compare aparelhos usando o mesmo intervalo de tempo.',
    model: { kind: 'wave', title: 'Onda periódica', text: 'A forma mostra cristas, vales e comprimento de onda. Frequência indica quantos ciclos passam por um ponto em certo intervalo; amplitude mede o afastamento máximo da posição de equilíbrio.' }
  },
  quimica: {
    overview: 'Química relaciona a composição e a estrutura da matéria às suas propriedades e transformações. As questões do ENEM cruzam modelos microscópicos — átomos, íons e moléculas — com observações macroscópicas, como mudanças de estado, reações, materiais e impactos ambientais.',
    concepts: [
      { title: 'Matéria e misturas', text: 'Substâncias puras têm composição definida; misturas reúnem mais de uma substância. Propriedades como ponto de ebulição e solubilidade ajudam a caracterizar materiais e escolher processos de separação.' },
      { title: 'Ligações e propriedades', text: 'A organização dos átomos e as interações entre partículas ajudam a explicar propriedades como condução elétrica, solubilidade e estado físico. A estrutura deve ser relacionada à propriedade observada.' },
      { title: 'Reações e quantidades', text: 'Equações químicas representam reagentes e produtos. O balanceamento conserva o número de átomos de cada elemento; cálculos estequiométricos usam essas proporções para relacionar quantidades.' },
      { title: 'Química e ambiente', text: 'Combustíveis, fertilizantes, polímeros e tratamento de água envolvem processos químicos. Avalie reagentes, produtos, energia envolvida e efeitos sobre os ecossistemas.' }
    ],
    example: 'Para calcular a quantidade de produto formada, balanceie a equação e use a proporção entre os coeficientes. Depois compare a quantidade teórica com a quantidade efetivamente obtida.',
    model: { kind: 'molecule', title: 'Estrutura molecular', text: 'As esferas representam átomos e os segmentos representam ligações. A visualização é ilustrativa: não mostra escala, densidade eletrônica nem ângulos com precisão experimental.' }
  },
  biologia: {
    overview: 'Biologia aborda a vida em diferentes níveis: moléculas, células, organismos, populações e ecossistemas. No ENEM, os conteúdos aparecem em situações de saúde, ambiente, hereditariedade, evolução e biotecnologia, frequentemente conectadas a dados e contextos sociais.',
    concepts: [
      { title: 'Células e metabolismo', text: 'A célula é a unidade básica dos seres vivos. Membranas controlam trocas; organelas executam funções; processos metabólicos transformam matéria e energia para manter as atividades celulares.' },
      { title: 'Hereditariedade e evolução', text: 'Genes carregam informação hereditária, que pode variar por mutações e recombinação. A evolução descreve mudanças em populações ao longo das gerações, influenciadas por mecanismos como seleção natural e deriva genética.' },
      { title: 'Ecologia', text: 'Organismos interagem entre si e com fatores físicos. Cadeias alimentares mostram transferências de matéria e energia; ciclos biogeoquímicos acompanham a circulação de elementos no ambiente.' },
      { title: 'Corpo e saúde', text: 'Sistemas do corpo atuam de forma integrada. Em questões de saúde, diferencie agente causador, transmissão, prevenção e resposta do organismo, relacionando-os às evidências apresentadas.' }
    ],
    example: 'Em uma questão sobre vacinação, identifique o agente infeccioso, a resposta imune estimulada e o efeito esperado na transmissão. Diferencie proteção individual de redução da circulação do agente na população.',
    model: { kind: 'cell', title: 'Célula animal', text: 'A animação esquemática destaca membrana, núcleo e organelas. As estruturas e seus tamanhos são simplificados; o modelo serve para localizar componentes, não para reproduzir uma célula real.' }
  },
  historia: {
    overview: 'História investiga mudanças e permanências nas sociedades por meio de fontes e interpretações. No ENEM, é importante situar acontecimentos no tempo, compreender quem produziu cada fonte e relacionar processos políticos, econômicos, culturais e sociais, no Brasil e em outros lugares.',
    concepts: [
      { title: 'Tempo e contexto', text: 'Uma data situa um acontecimento, mas não explica suas causas. Contextualizar é observar processos anteriores, grupos envolvidos, disputas e consequências, sem tratar a história como uma sequência inevitável.' },
      { title: 'Fontes históricas', text: 'Documentos, imagens, objetos, relatos e dados podem ser fontes. Pergunte quem os produziu, quando, com qual finalidade e o que permitem — ou não permitem — concluir.' },
      { title: 'Brasil e formação social', text: 'Colonização, escravidão, resistências, migrações e construção do Estado influenciaram a formação do Brasil. Compare diferentes experiências e reconheça conflitos e permanências.' },
      { title: 'Mudanças políticas e econômicas', text: 'Revoluções, industrialização, guerras e regimes políticos transformam instituições e relações de poder. Relacione escalas locais e globais e observe grupos beneficiados ou afetados.' }
    ],
    example: 'Ao analisar um cartaz de época, identifique o contexto e o público a que se dirige. A linguagem visual pode revelar um projeto político, mas precisa ser lida junto às condições de produção da fonte.',
    model: { kind: 'timeline', title: 'Linha do tempo em camadas', text: 'A linha organiza períodos e acontecimentos para visualizar simultaneidades e duração. Ela não representa uma escala histórica precisa; compare processos, não apenas datas isoladas.' }
  },
  geografia: {
    overview: 'Geografia analisa como fenômenos naturais, econômicos, políticos e culturais se organizam no espaço. A prova usa mapas, gráficos, imagens e textos para relacionar escalas locais e globais, território, população, produção e ambiente.',
    concepts: [
      { title: 'Mapas e escalas', text: 'Mapas são representações seletivas do espaço. Legenda, orientação, projeção e escala indicam como interpretar o que aparece e quais distorções ou recortes estão presentes.' },
      { title: 'Território e redes', text: 'Território envolve apropriação, controle e relações de poder. Redes de transporte, comunicação e comércio conectam lugares, mas seus fluxos e benefícios são distribuídos de forma desigual.' },
      { title: 'População e cidades', text: 'Indicadores demográficos descrevem estrutura etária, crescimento e migrações. A urbanização transforma o uso do solo e pode ampliar o acesso a serviços ou aprofundar desigualdades socioespaciais.' },
      { title: 'Ambiente e produção', text: 'Clima, relevo, água e biomas interagem com atividades humanas. Analise causas e consequências de mudanças ambientais considerando a escala, os agentes e as populações envolvidas.' }
    ],
    example: 'Em um mapa temático, leia título, legenda e período antes de comparar regiões. Uma cor mais intensa indica o intervalo definido na legenda, não necessariamente uma causa para a distribuição observada.',
    model: { kind: 'globe', title: 'Globo e coordenadas', text: 'A esfera representa o planeta; meridianos e paralelos ajudam a localizar pontos. Projeções planas deformam algumas propriedades — forma, área ou distância — de maneiras diferentes.' }
  },
  filosofia: {
    overview: 'Filosofia examina argumentos e conceitos usados para pensar conhecimento, ética, política e existência. No ENEM, a leitura costuma exigir reconhecer a tese de um texto, compreender a justificativa e relacioná-la ao problema filosófico em discussão.',
    concepts: [
      { title: 'Argumento e problema', text: 'Um argumento apresenta razões que sustentam uma conclusão. Identifique a pergunta central, a tese e as premissas; distinguir opinião de justificativa ajuda a interpretar textos filosóficos.' },
      { title: 'Conhecimento', text: 'Diferentes teorias discutem origem, limites e validade do conhecimento. Observe o que cada autor considera evidência e como distingue aparência, experiência e razão.' },
      { title: 'Ética', text: 'Teorias éticas avaliam ações, deveres, consequências e virtudes. Para comparar respostas, identifique o critério usado para julgar uma ação e as consequências desse critério.' },
      { title: 'Política', text: 'Filosofia política discute autoridade, justiça, liberdade e organização coletiva. Relacione conceitos como contrato, cidadania e poder ao contexto e ao argumento do autor.' }
    ],
    example: 'Ao ler um trecho sobre justiça, sublinhe a definição proposta e as razões que a sustentam. Em seguida, compare o critério do texto com a situação descrita na questão.',
    model: { kind: 'cave', title: 'Alegoria da caverna', text: 'O espaço em perspectiva representa a diferença entre sombras e aquilo que as projeta, tema usado por Platão para discutir conhecimento. É uma representação didática, não uma reconstrução arqueológica.' }
  },
  sociologia: {
    overview: 'Sociologia investiga relações, instituições e transformações sociais. Os itens do ENEM relacionam autores e conceitos a situações concretas, como trabalho, cultura, desigualdade, cidadania e participação política.',
    concepts: [
      { title: 'Indivíduo e sociedade', text: 'A vida social envolve normas, papéis, instituições e interações. A sociologia analisa como essas relações são aprendidas, reproduzidas e também questionadas.' },
      { title: 'Autores clássicos', text: 'Durkheim, Marx e Weber propõem ferramentas diferentes para estudar a sociedade. Compare o que cada perspectiva destaca: fatos sociais, relações de classe, ação e sentido.' },
      { title: 'Desigualdade e trabalho', text: 'Renda, raça, gênero, escolaridade e ocupação influenciam oportunidades e condições de vida. Dados devem ser interpretados à luz das estruturas e dos processos que os produzem.' },
      { title: 'Cultura e cidadania', text: 'Cultura envolve práticas, significados e disputas. Cidadania inclui direitos, participação e acesso efetivo a instituições e políticas públicas.' }
    ],
    example: 'Diante de um texto sobre trabalho por aplicativo, identifique as relações entre empresa, trabalhador e consumidor. Depois, conecte a situação a conceitos como informalidade, controle e proteção social.',
    model: { kind: 'network', title: 'Rede de relações sociais', text: 'Os pontos representam pessoas ou instituições; as conexões representam relações. A rede é abstrata: a proximidade gráfica não mede distância social nem força real dos vínculos.' }
  },
  linguagens: {
    overview: 'Linguagens reúne leitura e produção de sentidos em textos verbais, visuais, sonoros e corporais. A prova exige considerar gênero, contexto, interlocutores e efeitos de sentido, além de relacionar literatura e manifestações culturais.',
    concepts: [
      { title: 'Leitura contextual', text: 'O sentido de um texto depende das escolhas linguísticas e da situação de comunicação. Identifique quem fala, para quem, com qual objetivo e em que contexto.' },
      { title: 'Gêneros e modos', text: 'Gêneros organizam expectativas de leitura: notícia, poema, campanha e postagem têm propósitos distintos. Textos multimodais combinam escrita, imagem, som, cor e disposição espacial.' },
      { title: 'Variação linguística', text: 'A língua varia conforme região, grupo, época e situação. Reconhecer essa diversidade não significa tratar variedades como erros; observe adequação ao contexto e efeitos de preconceito.' },
      { title: 'Literatura e arte', text: 'Obras literárias e manifestações artísticas dialogam com formas estéticas e contextos históricos. Observe voz, estrutura, imagens e relações com outras obras ou discursos.' }
    ],
    example: 'Em uma campanha, observe imagem, slogan, público-alvo e ação pretendida. A relação entre o que aparece escrito e o que é mostrado costuma produzir o efeito persuasivo.',
    model: { kind: 'book', title: 'Camadas de leitura', text: 'As páginas representam camadas de texto, imagem e contexto. Uma leitura completa relaciona elementos explícitos, escolhas formais e informações compartilhadas pelo público.' }
  },
  redacao: {
    overview: 'A redação do ENEM é um texto dissertativo-argumentativo sobre um problema social. A produção deve defender uma tese, desenvolver argumentos e apresentar proposta de intervenção compatível com os direitos humanos e com o tema.',
    concepts: [
      { title: 'Tema e tese', text: 'Leia a frase temática e delimite o problema antes de escrever. A tese responde ao recorte proposto e anuncia a posição que será sustentada ao longo do texto.' },
      { title: 'Desenvolvimento', text: 'Cada parágrafo argumentativo apresenta uma ideia central, explica a relação com a tese e usa repertório ou evidência pertinente. A conexão entre as partes deve ser explícita.' },
      { title: 'Coesão e norma', text: 'Conectivos organizam relações entre ideias, mas não substituem a progressão lógica. Revise concordância, regência, pontuação e referência dos pronomes.' },
      { title: 'Intervenção', text: 'A proposta deve responder ao problema e detalhar agente, ação, meio, finalidade e explicação complementar. Os elementos precisam ser viáveis e articulados à argumentação.' }
    ],
    example: 'Antes de redigir, transforme o tema em uma pergunta sobre causas ou consequências. Escolha dois argumentos diferentes, associe cada um a uma evidência e reserve a conclusão para medidas que enfrentem o problema identificado.',
    model: { kind: 'essay', title: 'Estrutura do texto', text: 'Os blocos representam introdução, desenvolvimento e conclusão. A altura é apenas visual: a redação real deve manter progressão, articulação e atendimento às cinco competências.' }
  }
};