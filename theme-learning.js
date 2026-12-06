// Estratégias editoriais para transformar cada módulo do currículo em uma página própria.
// A seleção usa a disciplina e o nome real do tema; não é conteúdo oficial de prova.
const clean = (value) => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const matches = (text, pattern) => pattern.test(clean(text));

const profiles = {
  matematica: {
    lens: 'Na resolução, deixe visível a passagem entre o enunciado, a representação matemática e a interpretação do resultado. Uma conta correta só responde à questão quando as unidades e as condições também conferem.',
    method: ['Identifique o que é dado e o que precisa ser encontrado.', 'Escolha uma representação que torne a relação explícita: esquema, tabela, gráfico ou expressão.', 'Calcule sem perder as unidades e as condições do problema.', 'Interprete o resultado no contexto e faça uma estimativa de conferência.'],
    stages: ['Reconheça as grandezas e as relações presentes.', 'Construa a representação adequada ao tema.', 'Aplique propriedades e procedimentos passo a passo.', 'Confira domínio, unidade, escala e sentido do resultado.']
  },
  fisica: {
    lens: 'Em Física, o modelo deve corresponder à situação descrita. Antes de substituir valores, determine o sistema, as interações e as condições idealizadas; depois relacione a previsão matemática ao fenômeno observado.',
    method: ['Defina o sistema e as condições consideradas.', 'Represente a situação com diagrama, gráfico ou circuito, quando útil.', 'Selecione a lei física e mantenha unidades compatíveis.', 'Avalie se o resultado é coerente com o comportamento do sistema.'],
    stages: ['Descreva o fenômeno e as grandezas observáveis.', 'Escolha o modelo físico e declare suas aproximações.', 'Relacione as grandezas com leis, gráficos ou conservação.', 'Verifique unidade, sinal, ordem de grandeza e interpretação.']
  },
  quimica: {
    lens: 'A explicação química conecta o que se observa no material ao modelo de partículas e, quando há reação, à conservação dos átomos. Separe evidência experimental, representação simbólica e interpretação microscópica.',
    method: ['Descreva o material, o sistema ou a transformação observada.', 'Escolha o modelo de partículas pertinente: átomos, íons ou moléculas.', 'Represente a mudança com símbolos e relações químicas corretas.', 'Confira conservação, condições experimentais e unidades do cálculo.'],
    stages: ['Observe a propriedade ou transformação no nível macroscópico.', 'Identifique as partículas e interações que explicam o comportamento.', 'Use equações, estruturas ou proporções sem perder a conservação.', 'Conecte o modelo à aplicação e aos limites das condições dadas.']
  },
  biologia: {
    lens: 'Em Biologia, explicações fortes conectam escalas — molécula, célula, organismo, população e ecossistema — sem confundir causa individual com efeito coletivo. Use as evidências fornecidas e delimite a conclusão.',
    method: ['Identifique a escala biológica e o processo em foco.', 'Reconstrua o mecanismo: estruturas, agentes e condições envolvidos.', 'Relacione o mecanismo às evidências, dados ou observações do enunciado.', 'Diferencie efeito imediato, consequência sistêmica e limite da conclusão.'],
    stages: ['Localize o fenômeno na escala biológica adequada.', 'Identifique estruturas, organismos ou variáveis que participam.', 'Explique o mecanismo e sua relação com ambiente ou organismo.', 'Use evidências para justificar a conclusão, sem extrapolar.']
  },
  historia: {
    lens: 'Uma interpretação histórica depende de contexto, agentes e fontes. Diferencie acontecimento de processo, identifique interesses em disputa e evite explicar mudanças complexas por uma causa única.',
    method: ['Situe o processo no tempo e no espaço, sem reduzir a análise à data.', 'Identifique os grupos envolvidos, seus interesses e relações de poder.', 'Leia a fonte considerando autoria, público, finalidade e silêncios.', 'Compare causas, mudanças e permanências em diferentes escalas.'],
    stages: ['Reconstrua o contexto anterior e a cronologia relevante.', 'Localize os agentes históricos e as relações de poder.', 'Interprete fontes e conceitos de acordo com sua época.', 'Explique mudanças e permanências com evidências, não com anacronismos.']
  },
  geografia: {
    lens: 'A leitura geográfica articula localização, escala, redes, agentes e processos socioambientais. Um padrão no mapa descreve uma distribuição; para explicá-la, relacione a representação às dinâmicas do território.',
    method: ['Defina a escala e o recorte espacial em análise.', 'Leia título, legenda, fonte, data e unidade da representação.', 'Identifique agentes, fluxos e processos que organizam o território.', 'Relacione distribuição, desigualdade e impacto sem confundir correlação com causa.'],
    stages: ['Localize o fenômeno e escolha a escala adequada.', 'Interprete mapas, indicadores ou paisagens como representações situadas.', 'Relacione processos naturais e ações dos agentes sociais.', 'Explique padrões espaciais, conflitos e impactos com base em evidências.']
  },
  filosofia: {
    lens: 'O estudo filosófico começa com um problema e acompanha as razões usadas para respondê-lo. Reconstrua os conceitos no sentido em que aparecem no argumento antes de comparar posições.',
    method: ['Formule o problema filosófico que orienta o texto.', 'Identifique tese, conceitos-chave e pressupostos.', 'Reconstrua as razões que sustentam a posição.', 'Teste a coerência e compare consequências com outra perspectiva.'],
    stages: ['Delimite a pergunta e o contexto intelectual.', 'Defina os conceitos sem substituí-los por sentidos cotidianos.', 'Reconstrua a tese e a cadeia de argumentos.', 'Compare posições pelo critério que cada uma utiliza.']
  },
  sociologia: {
    lens: 'A análise sociológica relaciona experiências individuais a instituições, grupos e estruturas sociais. Nomeie o conceito, identifique os agentes e mostre como a evidência sustenta a interpretação.',
    method: ['Defina o fenômeno social e o contexto em que ocorre.', 'Identifique grupos, instituições, normas e relações de poder.', 'Aplique o conceito sociológico com precisão, sem usá-lo como rótulo.', 'Observe desigualdades, dados e diferentes posições dos agentes.'],
    stages: ['Descreva o fenômeno sem naturalizá-lo.', 'Relacione experiências a instituições e estruturas sociais.', 'Use conceitos e evidências para explicar as relações observadas.', 'Compare posições sociais e consequências coletivas.']
  },
  linguagens: {
    lens: 'Em Linguagens, a leitura considera texto, gênero, situação de circulação e escolhas expressivas. A interpretação deve ser sustentada por marcas concretas do texto e pelo contexto comunicativo.',
    method: ['Identifique gênero, público, suporte e situação de circulação.', 'Localize a ideia central e a função das partes do texto.', 'Observe escolhas de linguagem, recursos visuais e efeitos de sentido.', 'Justifique a interpretação com evidências textuais e contextuais.'],
    stages: ['Reconheça o gênero e a situação comunicativa.', 'Mapeie tema, tese, vozes e organização textual.', 'Analise recursos linguísticos e efeitos de sentido.', 'Confronte sua leitura com evidências do próprio texto.']
  },
  redacao: {
    lens: 'A escrita argumentativa exige responder ao recorte proposto, sustentar uma tese e organizar uma intervenção coerente. Cada parte do texto deve cumprir uma função e manter relação explícita com o problema.',
    method: ['Delimite o tema e o problema sem ampliar ou desviar o recorte.', 'Formule uma tese que possa ser defendida ao longo do texto.', 'Organize argumentos com explicação e repertório pertinente.', 'Revise coesão, norma escrita e, quando solicitado, os elementos da proposta de intervenção.'],
    stages: ['Interprete o tema e delimite o problema central.', 'Formule tese e projeto de texto antes de redigir.', 'Desenvolva argumentos com evidências e encadeamento lógico.', 'Revise a progressão e a adequação da proposta de intervenção.']
  }
};

const frames = {
  matematica: [
    [/geometr|prisma|cubo|cilindro|cone|esfera|pirâmide|área|volume|triângulo|polígono/i, 'Este tema usa propriedades geométricas para descrever forma, medida e relações espaciais. Desenhe a situação, nomeie as medidas e diferencie comprimento, área e volume antes de escolher uma relação.', 'Em problemas de projeto, embalagem ou ocupação de espaço, decompor a figura em partes conhecidas pode tornar o cálculo verificável.'],
    [/função|gráfico|sequência|progressão|matriz/i, 'Este tema descreve relações entre valores e como elas mudam. A tabela, a expressão e o gráfico são representações da mesma estrutura; cada uma evidencia aspectos diferentes.', 'Tarifas, crescimento de uma população ou variação de uma grandeza podem ser comparados identificando entradas, saídas e intervalos relevantes.'],
    [/estatística|dados|média|mediana|moda|desvio/i, 'Este tema resume e interpreta conjuntos de dados. A escolha da medida depende da distribuição, da escala e da pergunta; um valor extremo pode alterar a média sem deslocar a mediana da mesma forma.', 'Ao ler uma pesquisa, examine população, período, unidade e distribuição antes de comparar os valores apresentados.'],
    [/probabilidade|combinatória|contagem|permutação|arranjo|combinação/i, 'Este tema conta possibilidades ou mede a chance de eventos. Declare o espaço amostral e as condições; a ordem, a repetição e a dependência entre etapas mudam o modelo.', 'Sorteios, senhas e escolhas sucessivas pedem que se explicite se a ordem importa e se um elemento pode aparecer mais de uma vez.'],
    [/porcent|financeira|juros|desconto|lucro|faturamento/i, 'Este tema relaciona valores relativos e evolução de quantias. Percentuais incidem sobre uma base; em mudanças sucessivas, a base pode mudar a cada etapa.', 'Compare preços, reajustes ou opções de pagamento registrando valor inicial, taxa, período e base de cálculo.'],
    [/equação|álgebra|inequação|sistema|expressão|polinômio/i, 'Este tema traduz condições em relações algébricas. A igualdade, a desigualdade e as restrições do problema delimitam quais valores são admissíveis.', 'Em uma situação com incógnitas, defina o significado de cada variável e confira se a solução encontrada satisfaz todas as condições.']
  ],
  fisica: [
    [/cinemática|movimento|lançamento|velocidade|aceleração/i, 'Este tema descreve como a posição muda no tempo. Separe posição, deslocamento e distância percorrida; use o gráfico e o referencial indicados antes de interpretar velocidade ou aceleração.', 'O movimento de um veículo pode ser analisado por trechos, relacionando distância, intervalo de tempo e mudanças no padrão de deslocamento.'],
    [/energia|trabalho|potência|rendimento|eficiência/i, 'Este tema acompanha transferências e transformações de energia. Identifique o sistema, a forma inicial e final e as perdas ou dissipações consideradas no modelo.', 'Equipamentos e processos podem ser comparados pela energia consumida, pela potência e pelo efeito útil produzido no mesmo intervalo.'],
    [/eletro|circuito|corrente|resistor|ohm|magnet|capacitor/i, 'Este tema relaciona cargas, correntes, tensões e componentes. Represente as conexões antes de calcular e mantenha claras as grandezas medidas em cada trecho do circuito.', 'Em circuitos domésticos, a potência e o tempo de uso ajudam a interpretar consumo e dimensionamento; o esquema elétrico define como os componentes se relacionam.'],
    [/onda|acústica|som|óptica|luz|lente|espelho/i, 'Este tema descreve propagação e interação de ondas ou luz. Distinga o que se propaga, a propriedade observada e as condições do meio ou do dispositivo.', 'Som, imagem e comunicação podem ser analisados relacionando frequência, comprimento de onda, meio e configuração do sistema.'],
    [/termo|calor|temperatura|gás|dilatação|máquina térmica/i, 'Este tema estuda trocas de energia térmica e mudanças em sistemas. Diferencie temperatura de calor, defina o sistema e acompanhe as condições de pressão, volume e estado físico.', 'Em aquecimento, refrigeração ou mudanças de fase, compare estados inicial e final e identifique a energia transferida.'],
    [/força|dinâmica|estática|gravitação|hidrostática|pressão|vetor/i, 'Este tema analisa interações e equilíbrio. Faça o diagrama do sistema, indique direções e sentidos e use as condições de equilíbrio ou de movimento descritas.', 'Máquinas simples, fluidos ou corpos em movimento exigem identificar forças e condições de contorno antes de aplicar uma relação física.']
  ],
  quimica: [
    [/estequiometr|reação|mol|rendimento|reagente|equação/i, 'Este tema usa equações químicas para relacionar quantidades. Os coeficientes expressam proporções entre partículas ou mols; conserve os átomos e converta unidades apenas quando necessário.', 'Em uma produção química, balanceie a reação e compare as quantidades disponíveis para identificar limites e rendimento.'],
    [/átomo|atomística|tabela periódica|propriedade periódica|íon/i, 'Este tema organiza a estrutura eletrônica e as propriedades dos elementos. Distinga número atômico, massa, carga e distribuição de elétrons ao interpretar modelos e tendências.', 'A posição de um elemento na tabela ajuda a discutir propriedades e reatividade, mas deve ser associada à estrutura eletrônica pertinente.'],
    [/ligação|molecular|polaridade|forças intermoleculares/i, 'Este tema relaciona estrutura, ligações e interações entre partículas. Analise geometria e distribuição de cargas antes de inferir polaridade ou propriedades macroscópicas.', 'Solubilidade, condução e estado físico podem ser explicados comparando estrutura e interações entre as partículas do material.'],
    [/solução|concentração|diluição|ácido|base|ph|eletroquímica/i, 'Este tema acompanha espécies químicas em solução e suas condições. Identifique concentração, volume, espécie presente e transformação ocorrida antes de aplicar relações quantitativas.', 'Em tratamento de água ou análise de produtos, dados de concentração e pH permitem comparar amostras e avaliar condições químicas.'],
    [/orgânica|hidrocarboneto|polímero|função orgânica|combustível/i, 'Este tema interpreta estruturas de carbono e suas transformações. Reconheça o esqueleto carbônico e os grupos funcionais; a estrutura orienta propriedades e reatividade.', 'Combustíveis, fármacos e polímeros podem ser comparados pela estrutura, pelas propriedades e pelo destino após o uso.'],
    [/matéria|mistura|separação|estado físico|transformação/i, 'Este tema caracteriza materiais e separa componentes com base em propriedades. Identifique fases e componentes; escolha um processo cuja propriedade explorada corresponda ao material.', 'Tratamento de água, reciclagem ou produção de materiais envolve selecionar etapas de separação conforme tamanho, densidade, solubilidade ou ponto de ebulição.']
  ],
  biologia: [
    [/genética|gene|hereditariedade|dna|evolução|seleção natural/i, 'Este tema relaciona variação biológica, herança e mudanças ao longo das gerações. Diferencie o mecanismo molecular, o efeito no organismo e a consequência possível na população.', 'Para interpretar heredogramas ou mudanças de frequência, identifique a unidade analisada e as condições de reprodução e seleção.'],
    [/ecologia|ecossistema|população|cadeia|bioma|ambiente|ciclo/i, 'Este tema observa interações entre organismos e ambiente. Distinga fluxo de energia de circulação de matéria e identifique escalas, componentes e relações ecológicas.', 'Impactos ambientais podem ser rastreados por níveis tróficos, ciclos de matéria e alterações nas condições do ecossistema.'],
    [/célula|citologia|organelas|membrana|metabolismo|fotossíntese|respiração/i, 'Este tema parte de estruturas celulares e processos metabólicos. Relacione localização, função, substâncias envolvidas e condições necessárias; não confunda etapa com resultado global.', 'Mudanças de disponibilidade de luz, nutrientes ou oxigênio podem alterar processos celulares e seus efeitos no organismo.'],
    [/fisiologia|sistema|saúde|doença|imun|vacina|reprodução|hormônio/i, 'Este tema conecta estruturas e funções do organismo. Acompanhe o mecanismo e a integração entre sistemas, separando agente, resposta do corpo e medidas de prevenção.', 'Questões de saúde pública podem relacionar mecanismo biológico, transmissão, prevenção e diferenças entre proteção individual e coletiva.'],
    [/classificação|taxonomia|microrganismo|vírus|bactéria|fungo/i, 'Este tema compara organismos com base em características e relações. Use os critérios de classificação apresentados e distinga semelhança funcional de parentesco evolutivo.', 'Na análise de organismos e agentes infecciosos, características estruturais e reprodutivas ajudam a identificar grupos e estratégias de controle.']
  ],
  historia: [
    [/brasil|coloniza|escravidão|independência|república|ditadura|império/i, 'Este tema deve ser situado na formação histórica brasileira, considerando os grupos sociais, instituições e disputas que participaram do processo. Procure continuidades e resistências além das mudanças oficiais.', 'Compare os projetos em disputa e observe como decisões políticas afetaram grupos sociais de maneira desigual.'],
    [/revolução|industrial|capitalismo|trabalho|crise|guerra|reforma/i, 'Este tema articula transformação política, econômica e social. Identifique condições anteriores, agentes, interesses e efeitos; evite tratar o processo como uma mudança instantânea.', 'Mudanças nas formas de produção ou nos regimes políticos podem ser analisadas pelas relações de trabalho, poder e participação social.'],
    [/antiguidade|grécia|roma|medieval|feudal|renascimento|iluminismo/i, 'Este tema exige compreender instituições e valores no contexto em que foram produzidos. Evite projetar categorias atuais sobre sociedades de outros períodos sem justificar a comparação.', 'Textos e artefatos do período revelam formas de organização e visão de mundo; autoria e finalidade ajudam a interpretá-los.'],
    [/guerra fria|imperialismo|colonialismo|global|fascismo|nazismo/i, 'Este tema conecta disputas de poder em escalas nacionais e internacionais. Identifique ideologias, alianças, interesses e experiências locais para não reduzir o processo a uma oposição abstrata.', 'Uma disputa global pode ser observada em conflitos locais, propaganda, alianças e mudanças nas relações de poder.']
  ],
  geografia: [
    [/cartografia|mapa|escala|coordenada|fuso|projeção/i, 'Este tema trabalha a representação espacial. Leia escala, orientação, projeção, legenda, fonte e data; toda representação seleciona informações e pode distorcer aspectos do espaço.', 'Compare mapas apenas quando recorte, período, escala e variáveis forem compatíveis.'],
    [/urbana|cidade|urbanização|população|migração|demografia/i, 'Este tema analisa população e produção do espaço. Relacione distribuição, mobilidade, infraestrutura e acesso a serviços, observando desigualdades entre grupos e territórios.', 'Indicadores de cidades ou migrações ganham sentido quando comparados por período, escala e condições de vida.'],
    [/clima|relevo|vegetação|bioma|água|ambiente|impacto|sustentabilidade/i, 'Este tema relaciona processos naturais e uso do território. Diferencie processos físicos, atividades humanas e vulnerabilidade social; impactos e riscos não se distribuem igualmente.', 'A análise de risco ou impacto ambiental considera exposição, ocupação do espaço, infraestrutura e medidas de prevenção.'],
    [/economia|indústria|agricultura|energia|comércio|globalização|transporte|rede/i, 'Este tema observa produção e circulação no território. Identifique fluxos, agentes, infraestrutura e escalas, além de quem controla e se beneficia das redes.', 'A origem e o destino de produtos ou recursos revelam redes e desigualdades que não aparecem apenas no volume total.'],
    [/território|fronteira|geopolítica|conflito|estado|região/i, 'Este tema examina território, poder e organização espacial. Distinga fronteira, área de influência e identidade territorial e observe os agentes que disputam controle e recursos.', 'Conflitos territoriais podem ser lidos por recursos, fronteiras, soberania e diferentes escalas de poder.']
  ],
  filosofia: [
    [/ética|moral|justiça|virtude|política|poder|estado/i, 'Este tema investiga critérios para avaliar ação, justiça ou organização coletiva. Explicite o princípio usado por cada posição e teste sua aplicação em situações concretas.', 'Ao comparar propostas, mantenha o mesmo problema e mostre como princípios diferentes levam a conclusões distintas.'],
    [/conhecimento|verdade|ciência|razão|experiência|epistem/i, 'Este tema pergunta como se justifica o conhecimento e quais são seus limites. Diferencie opinião, evidência e critério de validação de acordo com a perspectiva estudada.', 'Uma afirmação pode ser examinada pelas evidências e pelo método que a sustenta, não apenas por quem a enuncia.'],
    [/antiga|platão|aristóteles|moderna|kant|marx|existencial|linguagem/i, 'Este tema situa conceitos e argumentos em uma tradição filosófica específica. Reconstrua o problema e a tese antes de atribuir ao autor uma conclusão simplificada.', 'Compare autores em torno de uma questão comum, preservando as diferenças entre seus pressupostos e conceitos.']
  ],
  sociologia: [
    [/trabalho|classe|capitalismo|desigualdade|renda|consumo/i, 'Este tema investiga como produção, renda e posição social organizam oportunidades e relações. Diferencie escolhas individuais das condições estruturais que limitam ou ampliam possibilidades.', 'Indicadores sociais devem ser relacionados a grupos, períodos e instituições para revelar distribuição e desigualdade.'],
    [/cultura|identidade|raça|etnia|gênero|religião|socialização/i, 'Este tema analisa como identidades e práticas são construídas em relações sociais. Evite tratar diferenças como naturais quando resultam de história, instituições e disputas.', 'Representações culturais podem ser examinadas por quem as produz, como circulam e quais grupos são valorizados ou silenciados.'],
    [/poder|estado|democracia|cidadania|movimento|direito|instituição/i, 'Este tema observa instituições, participação e disputas por direitos. Identifique agentes, regras e canais de ação coletiva, bem como os limites e efeitos das decisões.', 'Uma política ou mobilização pode ser analisada por seus participantes, demandas, instituições envolvidas e resultados.']
  ],
  linguagens: [
    [/interpretação|leitura|texto|semântica|coesão|coerência/i, 'Este tema desenvolve leitura baseada em evidências. Identifique contexto e organização textual; diferencie informação explícita, inferência possível e opinião do leitor.', 'Em textos multimodais, combine palavras, imagens, composição e suporte para justificar efeitos de sentido.'],
    [/literatura|poesia|poema|romance|narrativa|gênero/i, 'Este tema aproxima forma, voz, linguagem e contexto de produção. Observe como escolhas formais constroem sentidos sem reduzir a obra a uma biografia ou a um resumo de enredo.', 'Compare obras e gêneros pelos recursos usados e pelos efeitos produzidos, sustentando a leitura em elementos do texto.'],
    [/gramática|linguística|variação|norma|língua|figura|sintaxe/i, 'Este tema relaciona escolhas linguísticas à situação comunicativa. Analise quem fala, para quem, com qual propósito e em que variedade ou registro, sem tratar diferença linguística como erro automático.', 'A adequação de uma forma depende do gênero, do interlocutor e do contexto em que circula.']
  ],
  redacao: [
    [/competência|norma|gramática|ortografia/i, 'Este tema contribui para a clareza e a adequação da escrita. Revise a construção das frases considerando sentido, concordância, pontuação e registro exigido.', 'A revisão deve priorizar problemas que alteram sentido ou legibilidade antes de ajustes de estilo.'],
    [/argument|tese|repertório|desenvolvimento|coesão/i, 'Este tema organiza a defesa de um ponto de vista. A tese responde ao recorte; os argumentos precisam explicá-la e o repertório deve cumprir função no raciocínio, não aparecer como citação solta.', 'Um parágrafo argumentativo forte conecta afirmação, explicação e evidência ao projeto global do texto.'],
    [/intervenção|conclusão|proposta/i, 'Este tema transforma o diagnóstico em uma proposta pertinente. Relacione agente, ação, meio e finalidade ao problema discutido; evite soluções vagas ou incompatíveis com os direitos humanos.', 'A proposta deve responder às causas analisadas e especificar quem faz o quê, como e com qual objetivo.']
  ]
};

const curatedFrames = {
  matematica: {
    'Fundamentos da Matemática':['Este tema consolida o sistema decimal, operações e conjuntos numéricos que sustentam os cálculos posteriores. Estime a ordem de grandeza e use propriedades operatórias em vez de aplicar algoritmos sem conferir o resultado.','Problemas de consumo, medidas e dados exigem comparar representações decimais, frações e números negativos sem perder o sentido da quantidade.'],
    'Razão, Proporção e Regra de Três':['Este tema compara grandezas e identifica quando a relação é direta ou inversa. A regra de três só funciona depois de verificar a proporcionalidade; misturar relações diferentes leva a resultados sem sentido.','Receitas, escalas e produtividade podem ser modeladas organizando as grandezas em tabela e justificando como uma mudança afeta a outra.'],
    'Grandezas e Medidas':['Este tema transforma medidas entre unidades e representa escalas, notação científica e vazão. Confirme a dimensão física e o fator de conversão antes de efetuar operações.','Plantas, mapas e sistemas de abastecimento conectam medidas de comprimento, área, volume e tempo em escalas distintas.'],
    'Conjuntos':['Este tema descreve pertencimento, inclusão e operações entre coleções. Diagramas de Venn ajudam a contar uniões e interseções sem somar elementos repetidos.','Pesquisas com categorias sobrepostas podem ser representadas por conjuntos para separar quem pertence a cada grupo e quem está em mais de um.'],
    'Trigonometria':['Este tema relaciona ângulos e lados de triângulos e estende essas relações ao ciclo e às funções trigonométricas. Identifique o quadrante e o ângulo de referência antes de usar sinais ou identidades.','Inclinações, alturas e fenômenos periódicos podem ser investigados com relações trigonométricas, desde que a representação corresponda à situação.']
  },
  fisica: {
    'Ondulatória I':['Este tema descreve ondas, sua classificação, frequência, comprimento de onda e fenômenos de propagação. A relação entre velocidade, frequência e comprimento depende do meio e das condições de propagação.','Som, sinais e radiação aparecem em situações em que frequência, meio e interação explicam o comportamento observado.'],
    'Ondulatória II':['Este tema aprofunda ressonância, ondas estacionárias, cordas, tubos sonoros e movimento harmônico. Nós, ventres e frequências permitidas dependem das condições de contorno do sistema.','Instrumentos musicais e vibrações de cordas ou colunas de ar podem ser analisados identificando comprimento efetivo e modo de oscilação.'],
    'Física Moderna':['Este tema introduz limites dos modelos clássicos por meio de relatividade, quantização, efeito fotoelétrico, dualidade e fenômenos nucleares. Separe evidência experimental, modelo proposto e consequência observável.','Tecnologias de imagem, energia e materiais dependem de fenômenos microscópicos que não são explicados integralmente pela mecânica clássica.']
  },
  quimica: {
    'Reações Químicas':['Este tema representa transformações químicas por equações e evidências de formação de produtos. Balancear significa conservar átomos e carga, não alterar fórmulas para ajustar o resultado.','Combustão, corrosão e produção industrial podem ser comparadas identificando reagentes, produtos, condições e evidências de transformação.'],
    'Radioatividade':['Este tema analisa transformações nucleares e emissões alfa, beta e gama, além de meia-vida e aplicações. Diferencie mudanças no núcleo de reações químicas e interprete o decaimento como processo probabilístico.','Diagnóstico, tratamento e datação usam radionuclídeos, mas exigem considerar atividade, tempo de exposição e proteção.'],
    'Soluções':['Este tema estuda composição, concentração, solubilidade e diluição de misturas homogêneas. Distinga quantidade de soluto, volume da solução e condições que alteram a solubilidade.','Rótulos, preparo de soluções e tratamento de água dependem de relacionar concentração e quantidade sem confundir unidades.'],
    'Termoquímica':['Este tema acompanha energia absorvida ou liberada em transformações químicas. Sinais de entalpia, estado físico e condições padrão precisam ser interpretados de acordo com o sistema definido.','Combustíveis e processos industriais podem ser comparados pela energia transferida, pela quantidade de matéria e pelos produtos formados.'],
    'Gases':['Este tema relaciona pressão, volume, temperatura e quantidade de matéria em modelos de gases. Use temperatura absoluta e declare quais variáveis permanecem constantes.','Balões, pneus e recipientes fechados ilustram como mudanças de temperatura ou volume alteram pressão e estado do gás.'],
    'Propriedades Coligativas':['Este tema explica mudanças em propriedades de solventes causadas pelo número de partículas de soluto. A natureza do soluto pode importar por dissociação; concentração e idealizações devem ser consideradas.','Anticongelantes e soluções salinas mostram como a presença de partículas altera congelamento, ebulição e pressão de vapor.'],
    'Cinética Química':['Este tema estuda velocidade de reação e fatores que alteram a frequência de colisões eficazes, como concentração, temperatura, superfície e catalisador. Catalisador modifica o caminho, não o equilíbrio final.','Conservação de alimentos e processos industriais dependem de controlar velocidade por temperatura, superfície de contato e catalisadores.'],
    'Equilíbrio Químico':['Este tema descreve sistemas reversíveis em equilíbrio dinâmico e o efeito de perturbações sobre as concentrações. A constante depende da temperatura; catalisador não desloca a posição de equilíbrio.','Em processos industriais, pressão, temperatura e concentração são ajustadas para favorecer rendimento sem confundir taxa com posição de equilíbrio.'],
    'Química Ambiental':['Este tema conecta ciclos e transformações químicas a poluição, tratamento e qualidade ambiental. Diferencie fonte, contaminante, transformação, exposição e impacto; dose e persistência importam.','A análise de água e ar combina dados de concentração com origem do poluente, transporte ambiental e efeitos sobre seres vivos.']
  },
  biologia: {
    'Fundamentos da Biologia':['Este tema organiza níveis de organização, características dos seres vivos e relações entre estrutura, função e ambiente. Uma explicação pode atravessar escalas, mas cada escala exige evidências próprias.','Uma questão experimental pode ligar condição ambiental, resposta do organismo e mudança em uma população; identifique o nível de cada dado.'],
    'Biologia Molecular':['Este tema relaciona DNA, RNA, expressão gênica e síntese de proteínas. Siga a informação entre moléculas e diferencie replicação, transcrição e tradução.','Mutações e regulação gênica podem ser estudadas relacionando sequência molecular, produto proteico e efeito possível no fenótipo.'],
    'Biotecnologia':['Este tema aplica técnicas biológicas para analisar ou modificar material genético e organismos. Identifique técnica, objetivo, material alterado e limites éticos e ecológicos da aplicação.','Testes genéticos, produção de insulina e organismos modificados diferem em procedimento, finalidade e questões sociais associadas.'],
    'Impactos e Problemas Ambientais':['Este tema examina causas e efeitos de pressões humanas sobre ecossistemas, incluindo poluição e perda de biodiversidade. Relacione atividade, alteração ambiental, organismos afetados e escala temporal.','Para avaliar um impacto, identifique fonte, via de exposição, indicador ecológico e possibilidades de prevenção ou recuperação.'],
    'Botânica':['Este tema estuda estrutura, funcionamento, reprodução e diversidade das plantas. Relacione órgãos e tecidos às funções e considere adaptações como resposta a água, luz e polinização.','A forma de folhas, raízes e flores pode ser interpretada junto ao ambiente e à estratégia de reprodução da espécie.'],
    'Zoologia':['Este tema compara grupos animais por organização corporal, fisiologia, reprodução e relações evolutivas. Use características diagnósticas e não confunda semelhança adaptativa com parentesco próximo.','Comparar estruturas e ciclos de vida ajuda a explicar adaptações e papéis ecológicos em diferentes ambientes.']
  },
  historia: {
    'Idade Média':['Este tema abrange sociedades medievais diversas, relações feudais, Igreja, cidades e redes de comércio. Evite tratar quase mil anos e regiões distintas como um período homogêneo ou de estagnação.','A expansão urbana e comercial pode ser comparada às relações rurais e às mudanças de poder em diferentes regiões e séculos.'],
    'Idade Moderna':['Este tema acompanha mudanças entre os séculos XV e XVIII, como centralização monárquica, expansão marítima, reformas religiosas e circulação de ideias. Relacione processos, sem assumir que ocorreram de forma igual em toda parte.','Fontes políticas, religiosas e comerciais revelam como a formação dos Estados e as conexões atlânticas alteraram relações de poder.'],
    'Expansão Marítima':['Este tema relaciona navegação europeia, interesses mercantis, formação de impérios e conquista colonial. Considere também os povos atingidos e as formas de resistência e troca.','Mapas, relatos e registros comerciais permitem analisar objetivos da expansão e consequências para sociedades conectadas pelo Atlântico.'],
    'Era Vargas':['Este tema estuda os governos de Getúlio Vargas entre 1930 e 1945 e seu retorno entre 1951 e 1954, considerando centralização, legislação trabalhista e disputas políticas. Diferencie períodos e projetos.','Discursos e leis trabalhistas mostram como o Estado buscou organizar relações de trabalho e construir legitimidade, sem apagar conflitos sociais.'],
    'Período Democrático (1945–1964)':['Este tema aborda a experiência democrática brasileira entre o fim do Estado Novo e o golpe de 1964. Observe disputas em torno de desenvolvimento, reformas, participação política e Guerra Fria.','Crises de governo, mobilização social e projetos econômicos ajudam a contextualizar a ruptura institucional de 1964.'],
    'Regime Militar':['Este tema analisa a ditadura brasileira de 1964 a 1985, incluindo repressão, censura, políticas econômicas e resistência. Diferencie fases do regime e examine fontes sob condições de censura.','A análise de testemunhos, leis e dados econômicos permite relacionar autoritarismo, crescimento, desigualdade e movimentos de redemocratização.'],
    'África, Ásia e Oriente Médio':['Este tema reúne trajetórias diversas de descolonização, construção de Estados e conflitos no século XX e XXI. Evite explicações que reduzam processos regionais a rivalidades externas ou a causas religiosas únicas.','Compare fronteiras, interesses econômicos e movimentos locais para compreender diferentes experiências de independência e conflito.']
  },
  geografia: {
    'Capitalismo e Sistemas Econômicos':['Este tema compara organização da produção, propriedade, mercado e papel do Estado em sistemas econômicos. Use contextos históricos concretos e observe desigualdade, trabalho e circulação de capital.','A leitura de cadeias produtivas permite localizar propriedade, trabalho, mercado consumidor e intervenção estatal em diferentes escalas.'],
    'Formação Territorial do Brasil':['Este tema analisa ocupação, fronteiras, redes e políticas que construíram o território brasileiro. Relacione ciclos econômicos, agentes e populações e reconheça territorialidades anteriores à colonização.','Mapas históricos e atuais podem ser comparados para identificar expansão, integração desigual e conflitos pelo uso do território.'],
    'Geografia Agrária':['Este tema examina estrutura fundiária, produção, trabalho e conflitos no campo. Diferencie agricultura familiar e empresarial sem simplificações e considere técnica, mercado e acesso à terra.','A origem dos alimentos conecta propriedade, trabalho, tecnologia e circuitos de comercialização entre campo e cidade.'],
    'Desenvolvimento Humano':['Este tema interpreta indicadores compostos e seus limites para descrever saúde, educação e renda. Uma média nacional pode ocultar desigualdades regionais, de gênero ou de grupo social.','Compare indicadores no mesmo período e escala e investigue quais dimensões melhoraram ou permaneceram desiguais.'],
    'Geologia':['Este tema estuda materiais, estrutura e dinâmica da Terra em escalas de tempo longas. Relacione processos internos e externos à formação de rochas, relevo e riscos geológicos.','A distribuição de minerais e a ocorrência de terremotos ou vulcanismo refletem processos geológicos distintos e condicionam usos do território.'],
    'Hidrografia':['Este tema analisa águas superficiais e subterrâneas, bacias e usos humanos. Relacione ciclo hidrológico, regime de rios, clima, relevo e gestão, considerando usos concorrentes.','Uma bacia hidrográfica organiza áreas conectadas pelo fluxo de água e permite avaliar poluição, abastecimento e efeitos a montante e jusante.']
  },
  filosofia: {
    'Introdução à Filosofia':['Este tema apresenta a construção de problemas, conceitos e argumentos como práticas de investigação. Filosofar não é apenas opinar: é explicitar pressupostos e justificar posições.','Transforme uma afirmação cotidiana em problema e pergunte quais razões, conceitos e evidências poderiam sustentá-la.'],
    'Pré-Socráticos':['Este tema examina explicações antigas sobre origem e constituição da natureza, como arché, mudança e permanência. Compare propostas sem reduzir os pensadores a precursores incompletos da ciência moderna.','A comparação de explicações sobre a natureza mostra como diferentes princípios organizam uma visão de mundo.'],
    'Sócrates e os Sofistas':['Este tema contrapõe práticas de investigação ética e debate público na Atenas clássica. Considere contexto democrático, retórica, conhecimento e método dialógico sem tratar grupos como blocos uniformes.','Um diálogo socrático testa definições por perguntas e consequências; a retórica sofística destaca a disputa pública dos argumentos.'],
    'Filosofia Helenística':['Este tema reúne escolas como estoicismo, epicurismo e ceticismo, que propõem modos distintos de lidar com felicidade, desejo e conhecimento. Compare seus critérios e práticas.','Diante de uma situação de sofrimento ou escolha, observe como escolas diferentes definem o que está sob controle e o que constitui vida boa.'],
    'Filosofia Medieval (Patrística e Escolástica)':['Este tema analisa debates sobre fé, razão, verdade e ordem política em tradições cristãs medievais. Distinga autores, períodos e problemas, sem tratar a filosofia medieval como homogênea.','A relação entre argumento racional e autoridade religiosa pode ser comparada em textos e contextos institucionais distintos.'],
    'Filosofia do Renascimento':['Este tema acompanha humanismo, recuperação de fontes antigas e novas concepções de natureza e ação política. Relacione mudanças intelectuais às transformações culturais e científicas de seu contexto.','Textos humanistas e políticos permitem observar mudanças no lugar atribuído à ação humana e à investigação da natureza.'],
    'Racionalismo e Empirismo':['Este tema contrasta o papel da razão e da experiência na origem e justificação do conhecimento. Compare critérios e limites de cada posição em problemas comuns.','Ao avaliar uma afirmação, pergunte se a justificativa depende de princípios racionais, observação ou articulação entre ambos.'],
    'Hegel e Positivismo':['Este tema compara concepções de história, sociedade e conhecimento associadas a Hegel e ao positivismo. Evite reduzir dialética a fórmula simples ou ciência positiva à mera coleta de fatos.','Mudanças históricas e ordem social podem ser interpretadas por métodos distintos; explicite o critério de cada abordagem.'],
    'Nietzsche':['Este tema investiga crítica da moral, genealogia dos valores e criação de sentidos. Interprete os conceitos no argumento do autor e evite transformar aforismos em frases motivacionais fora de contexto.','Uma análise genealógica pergunta de onde vêm os valores e quais relações de força sustentam sua pretensão de universalidade.'],
    'Escola de Frankfurt':['Este tema reúne críticas à razão instrumental, à indústria cultural e às formas modernas de dominação. Diferencie autores e conceitos e relacione cultura e economia sem simplificar a recepção do público.','Produtos culturais podem ser analisados por produção, circulação e padronização, considerando também apropriações e resistências.'],
    'Filosofia Contemporânea':['Este tema apresenta correntes diversas sobre linguagem, existência, poder, ciência e ética. Situe autores e problemas e não trate “contemporâneo” como uma teoria única.','Compare duas abordagens sobre o mesmo problema e identifique como conceitos e métodos diferentes alteram a conclusão.']
  },
  sociologia: {
    'Introdução à Sociologia':['Este tema introduz o olhar sociológico sobre padrões, instituições e relações que ultrapassam experiências individuais. Estranhamento e contextualização ajudam a questionar o que parece natural.','Um comportamento cotidiano pode ser explicado investigando regras, grupos, instituições e mudanças históricas que o tornam possível.'],
    'Émile Durkheim':['Este tema trabalha fato social, coerção, exterioridade e integração na análise de Durkheim. Distinga explicação sociológica de julgamento moral e use exemplos coletivos.','Normas e indicadores coletivos mostram como instituições influenciam ações individuais, mesmo sem determinar cada escolha.'],
    'Max Weber':['Este tema aborda ação social, compreensão de sentidos, tipos de dominação e burocracia em Weber. Conecte motivos atribuídos pelos agentes às estruturas e consequências das ações.','A análise de uma instituição pergunta que sentidos orientam a ação e como regras e autoridade organizam relações.'],
    'Karl Marx':['Este tema examina materialismo histórico, classes, trabalho e exploração nas relações capitalistas. Defina conceitos como mercadoria e mais-valia no contexto e relacione estrutura econômica e conflito.','Uma cadeia produtiva pode revelar propriedade dos meios de produção, organização do trabalho e apropriação do valor produzido.'],
    'Sociologia Brasileira':['Este tema acompanha interpretações da formação social brasileira, desigualdade, raça, trabalho e modernização. Compare autores e contextos sem tratar o país como experiência uniforme.','Indicadores e interpretações históricas podem mostrar como escravidão, migração e urbanização deixaram efeitos em relações sociais atuais.'],
    'Sociologia Contemporânea':['Este tema analisa mudanças em trabalho, identidade, globalização e instituições nas sociedades recentes. Diferencie diagnóstico teórico de evidência empírica e considere variações entre grupos.','Transformações no trabalho digital podem ser estudadas por controle, vínculo, renda e distribuição de riscos entre trabalhadores.'],
    'Temas Contemporâneos':['Este tema aplica conceitos sociológicos a problemas atuais, como mídia, tecnologia e desigualdade. Defina escala, atores e contexto antes de generalizar a partir de um caso.','Uma pauta pública pode ser investigada por dados, grupos envolvidos, instituições e diferentes efeitos sociais.']
  },
  linguagens: {
    'Funções da Linguagem':['Este tema relaciona elementos da comunicação às funções predominantes em um texto. Um texto pode combinar funções; justifique a predominância pelo propósito e pelas marcas linguísticas.','Anúncios, poemas e notícias organizam emissor, interlocutor e mensagem de modos diferentes para produzir efeitos específicos.'],
    'Linguagem Verbal e Não Verbal':['Este tema interpreta palavras, imagens, gestos, sons e composição como partes de uma mensagem. Analise como os modos se complementam ou criam contraste.','Cartazes e publicações digitais precisam ser lidos observando texto, cor, enquadramento, tipografia e suporte.'],
    'Tipologia Textual':['Este tema distingue modos de organização como narração, descrição, exposição, argumentação e instrução. Gêneros reais podem combinar tipologias, então identifique a função predominante.','Em um texto de divulgação, trecho expositivo pode coexistir com argumentação; observe o objetivo de cada parte.'],
    'Progressão Temática e Organização Textual':['Este tema acompanha como informações novas se conectam ao que já foi dito. Tópicos, retomadas e relações entre parágrafos sustentam a coerência global.','Mapear ideias principais e retomadas ajuda a localizar a tese e a perceber rupturas na sequência argumentativa.'],
    'Intertextualidade':['Este tema analisa relações explícitas ou implícitas entre textos, como citação, paródia, alusão e paráfrase. Identifique a referência e o efeito produzido no novo contexto.','Uma releitura pode inverter o sentido de uma obra conhecida; compare a fonte evocada e o propósito do texto atual.'],
    'Campanhas Publicitárias, Anúncios e Influência':['Este tema examina estratégias persuasivas, público-alvo e circulação de anúncios. Considere apelos verbais e visuais, interesses comerciais e representação de grupos.','Ao analisar uma campanha, identifique o comportamento pretendido e como imagem, slogan e segmentação procuram influenciar o público.'],
    'Crítica Social, Cultural e Artística':['Este tema investiga como obras e discursos questionam normas, desigualdades e relações de poder. Interprete recursos estéticos e contexto sem reduzir a obra a uma mensagem única.','Ironia, paródia e contraste podem construir crítica; localize o alvo e as evidências formais dessa leitura.'],
    'Patrimônio Cultural e Memória':['Este tema relaciona memória, identidade e seleção do que uma sociedade reconhece como patrimônio. Observe quem participa da preservação e quais narrativas ficam ausentes.','Disputas sobre monumentos e celebrações mostram que memória pública envolve escolhas, grupos e interpretações do passado.']
  },
  redacao: {
    'Princípios Gerais da Redação ENEM':['Este tema organiza leitura do comando, projeto argumentativo, desenvolvimento e revisão segundo a situação de produção. A redação deve responder ao recorte e manter progressão clara.','Antes de escrever, transforme o tema em uma pergunta-problema e verifique se tese, argumentos e conclusão respondem a ela.'],
    'Procedimentos Pré-Textuais':['Este tema planeja a redação antes da versão final: interpretação do tema, levantamento de repertório, tese e ordem dos argumentos. Planejamento reduz desvios e repetições.','Um esquema breve de tese e dois eixos argumentativos ajuda a testar coerência antes de redigir os parágrafos.'],
    'Introdução':['Este tema apresenta recorte, contextualização pertinente e tese. A contextualização deve conduzir ao problema e não ocupar espaço sem função argumentativa.','Compare a introdução com o comando: o leitor deve identificar o problema e a posição defendida sem inferir uma tese implícita.'],
    'Revisão e Reescrita':['Este tema revisa conteúdo, estrutura e linguagem em passagens separadas. Verifique primeiro atendimento ao tema e encadeamento; depois corrija problemas locais e escolha de palavras.','Uma revisão por critérios — tese, evidências, coesão, norma e proposta — torna a reescrita objetiva e evita alterações cosméticas apenas.']
  }
};

const subtopicAction = (subjectId, topic, moduleTitle) => {
  const t = clean(topic);
  const rules = {
    matematica: [
      [/porcent|juros|desconto|lucro/, 'Registre a base de cálculo e compare o valor inicial com o valor após a variação; em mudanças sucessivas, atualize a base a cada etapa.'],
      [/grafico|tabela|dados|media|mediana|moda|desvio/, 'Leia título, eixos, escala, unidade e população; descreva o que os dados permitem concluir antes de calcular uma medida.'],
      [/funcao|equacao|inequacao|sistema|expressao|raiz/, 'Defina as variáveis, escreva a condição algébrica e teste a solução no enunciado e no domínio indicado.'],
      [/area|volume|prisma|cubo|cilindro|esfera|cone|triangulo|poligono/, 'Faça um esboço, identifique dimensões e unidades e escolha a relação geométrica correspondente à figura e à medida pedida.'],
      [/probabilidade|permutacao|arranjo|combinacao|contagem/, 'Defina o espaço de possibilidades e verifique se ordem, repetição ou dependência entre escolhas alteram a contagem.'],
      [/razao|proporcao|regra de tres|escala/, 'Identifique as grandezas comparadas e determine se a relação é direta, inversa ou depende de outra condição antes de montar a proporção.']
    ],
    fisica: [
      [/grafico|movimento|cinematica|velocidade|aceleracao|lancamento/, 'Declare o referencial, leia os eixos e relacione inclinação ou área à grandeza física representada.'],
      [/energia|trabalho|potencia|rendimento|eficiencia/, 'Defina o sistema e acompanhe a transferência entre estados; confira se a unidade corresponde a energia, potência ou rendimento.'],
      [/corrente|circuito|ohm|resistor|eletric|magnet|capacitor/, 'Desenhe os componentes e identifique tensão, corrente e resistência em cada trecho antes de aplicar uma lei elétrica.'],
      [/onda|som|acustica|luz|optica|lente|espelho/, 'Identifique fonte, meio, frequência e interação em jogo; use o esquema para acompanhar direção, reflexão ou refração.'],
      [/calor|temperatura|gas|termo|dilatacao|pressao/, 'Diferencie estado térmico e energia transferida, delimitando o sistema e as condições mantidas constantes.'],
      [/forca|equilibrio|vetor|gravita|pressao|empuxo/, 'Represente forças e direções no diagrama e verifique as condições de equilíbrio, movimento ou interação.']
    ],
    quimica: [
      [/mol|estequiometr|reagente|produto|reacao|rendimento/, 'Balanceie a equação e use a razão dos coeficientes; converta massa, volume ou partículas para a unidade necessária.'],
      [/atomo|eletron|ion|periodica|isotop/, 'Identifique número de prótons, nêutrons e elétrons e conecte a estrutura eletrônica à propriedade solicitada.'],
      [/ligacao|molecular|polaridade|intermolecular/, 'Represente a estrutura, examine geometria e distribuição de cargas e só então relacione a propriedade macroscópica.'],
      [/solucao|concentracao|diluicao|ph|acido|base/, 'Registre concentração, volume e espécies presentes; diferencie quantidade de soluto de quantidade total de solução.'],
      [/mistura|separacao|destilacao|filtracao|decantacao/, 'Observe número de fases e propriedades dos componentes e escolha o método que explora a diferença relevante.'],
      [/organica|hidrocarboneto|polimero|combustivel/, 'Identifique cadeia carbônica e grupo funcional, relacionando estrutura, propriedade e transformação sem inferir apenas pelo nome.']
    ],
    biologia: [
      [/gene|genet|hered|dna|rna|evolucao|selecao/, 'Distinga variação, mecanismo de herança e efeito na população; apoie a conclusão nos dados e nas condições apresentados.'],
      [/ecologia|ecossistema|cadeia|teia|bioma|ciclo|populacao/, 'Identifique níveis tróficos, fatores bióticos e abióticos e a direção do fluxo de matéria ou energia.'],
      [/celula|membrana|organelas|fotossintese|respiracao|metabolismo/, 'Localize a estrutura, identifique sua função e conecte os reagentes, produtos e condições do processo celular.'],
      [/saude|doenca|vacina|imun|sistema|hormon|reproducao/, 'Trace agente, mecanismo no organismo e prevenção, separando efeito individual e impacto na transmissão coletiva.']
    ],
    historia: [
      [/revolucao|independencia|golpe|guerra|reforma|abolicao/, 'Compare causas de longo prazo e fatores imediatos e identifique os grupos com projetos distintos.'],
      [/fonte|documento|imagem|cartaz|memoria/, 'Examine autoria, data, público e finalidade; registre o que a fonte evidencia e o que não permite afirmar.'],
      [/brasil|colonia|escrav|republica|ditadura|imperio/, 'Situe o processo na formação social brasileira e procure conflitos, resistências e permanências além da mudança institucional.'],
      [/antiga|medieval|renascimento|iluminismo|moderna|contemporanea/, 'Relacione o conceito ao contexto histórico e evite projetar categorias atuais sem justificar a comparação.']
    ],
    geografia: [
      [/mapa|escala|coordenada|fuso|projecao|cartografia/, 'Leia legenda, escala, orientação, fonte e período; converta medidas somente depois de confirmar a escala cartográfica.'],
      [/cidade|urbana|urbanizacao|populacao|migracao|demografia/, 'Compare indicadores por recorte e período e relacione mobilidade, infraestrutura e acesso desigual a serviços.'],
      [/clima|relevo|bioma|vegetacao|agua|ambiente|impacto/, 'Relacione processo físico, ocupação humana e vulnerabilidade dos grupos expostos na escala indicada.'],
      [/industria|agricultura|energia|comercio|globalizacao|transporte|rede/, 'Trace origem, destino e agentes dos fluxos e observe como infraestrutura e controle organizam o território.'],
      [/territorio|fronteira|geopolitica|conflito|estado|regiao/, 'Identifique atores, recursos e escalas de poder e diferencie limite político de área de influência.']
    ],
    filosofia: [
      [/etica|moral|justica|virtude|politica|poder|estado/, 'Declare o princípio de avaliação utilizado e aplique-o a um caso, explicitando a consequência da posição.'],
      [/conhecimento|verdade|ciencia|razao|experiencia/, 'Diferencie afirmação, justificativa e critério de verdade e localize os limites que o argumento reconhece.'],
      [/argument|tese|conceito|texto|autor/, 'Localize a pergunta, a tese e as razões do texto; defina o conceito no contexto do argumento.']
    ],
    sociologia: [
      [/trabalho|classe|capitalismo|desigualdade|renda|consumo/, 'Relacione posições sociais, instituições e distribuição de recursos sem transformar uma condição estrutural em escolha individual.'],
      [/cultura|identidade|raca|etnia|genero|religiao|socializacao/, 'Analise como práticas e identidades são construídas e disputadas em contextos e relações sociais específicos.'],
      [/poder|estado|democracia|cidadania|movimento|direito|instituicao/, 'Identifique agentes, regras, demandas e canais de participação e avalie quem tem acesso às decisões.']
    ],
    linguagens: [
      [/poema|poesia|literatura|romance|narrativa|genero/, 'Observe voz, composição e escolhas expressivas e sustente sua interpretação com marcas do texto.'],
      [/texto|interpretacao|leitura|coesao|coerencia|semantica/, 'Separe informação explícita, inferência e efeito de sentido e justifique cada leitura com evidências textuais.'],
      [/lingua|gramatica|norma|variacao|sintaxe|figura/, 'Relacione a escolha linguística à situação comunicativa, ao gênero, ao público e ao efeito produzido.']
    ],
    redacao: [
      [/tema|recorte|tese|projeto/, 'Delimite o problema e escreva uma tese que responda diretamente ao recorte proposto.'],
      [/argument|repertorio|desenvolvimento/, 'Conecte afirmação, explicação e evidência; use repertório para avançar o raciocínio, não como citação isolada.'],
      [/intervencao|conclusao|proposta/, 'Verifique agente, ação, meio, finalidade e relação com as causas discutidas no texto.'],
      [/coesao|competencia|norma|gramatica|ortografia/, 'Revise a progressão das ideias e os recursos linguísticos que mantêm clareza e adequação ao gênero.']
    ]
  };
  const found = (rules[subjectId] || []).find(([pattern]) => pattern.test(t));
  if (found) return found[1];
  const contextual = {
    matematica:`Para “${topic}”, escreva a definição ou relação central, registre as condições em que se aplica e resolva um exemplo próprio ligado a “${moduleTitle}”. Confira o resultado por estimativa, substituição ou representação alternativa.`,
    fisica:`Para “${topic}”, identifique o fenômeno, as grandezas observáveis e as condições do sistema em “${moduleTitle}”. Represente a relação física e verifique unidade, sinal e coerência com o comportamento descrito.`,
    quimica:`Para “${topic}”, descreva o que se observa, quais partículas explicam o fenômeno e como representá-lo em “${moduleTitle}”. Confira conservação, condições experimentais e unidades antes de concluir.`,
    biologia:`Para “${topic}”, identifique a escala biológica, as estruturas ou agentes envolvidos e o mecanismo em “${moduleTitle}”. Separe evidência observada de explicação e indique o limite da conclusão.`,
    historia:`Para “${topic}”, situe período e agentes, identifique o processo em “${moduleTitle}” e selecione uma fonte ou evidência pertinente. Explique uma mudança e uma permanência sem projetar categorias atuais.`,
    geografia:`Para “${topic}”, defina a escala espacial, localize o fenômeno e identifique processos e agentes em “${moduleTitle}”. Use legenda, indicador ou evidência para distinguir distribuição de explicação causal.`,
    filosofia:`Para “${topic}”, formule o problema, defina o conceito no contexto de “${moduleTitle}” e reconstrua a tese e suas razões. Teste o argumento em um caso e indique seus pressupostos.`,
    sociologia:`Para “${topic}”, descreva o fenômeno sem naturalizá-lo, identifique instituições e grupos em “${moduleTitle}” e aplique um conceito sociológico. Apoie a análise em evidência e observe relações de poder.`,
    linguagens:`Para “${topic}”, localize marcas no texto, identifique gênero e situação comunicativa em “${moduleTitle}” e explique o efeito produzido. Sustente a leitura com elementos verbais ou visuais concretos.`,
    redacao:`Para “${topic}”, indique sua função no projeto de texto de “${moduleTitle}”, produza uma versão aplicada ao tema e revise se ela mantém recorte, coerência e clareza.`
  };
  return contextual[subjectId];
};

const goalFrames = {
  matematica:[`Modelar um problema de [[tema]] com variáveis, medidas ou representações apropriadas.`,`Escolher propriedades e procedimentos adequados aos subtópicos deste tema.`,`Justificar cada etapa do cálculo e manter unidades e condições explícitas.`,`Interpretar e validar a resposta no contexto apresentado.`],
  fisica:[`Identificar o fenômeno e delimitar o sistema estudado em [[tema]].`,`Selecionar grandezas, modelo e lei física compatíveis com as condições.`,`Relacionar equações, diagramas e observações sem misturar unidades.`,`Avaliar se o resultado descreve o comportamento físico esperado.`],
  quimica:[`Descrever o material ou transformação abordada em [[tema]] no nível observável.`,`Relacionar estrutura de partículas, propriedades e condições relevantes.`,`Representar processos com fórmulas, equações ou relações quantitativas corretas.`,`Conferir conservação e interpretar consequências químicas ou ambientais.`],
  biologia:[`Localizar os processos de [[tema]] na escala biológica apropriada.`,`Explicar mecanismos por estruturas, agentes, condições e interações.`,`Relacionar evidências experimentais ou dados à conclusão biológica.`,`Distinguir efeito individual, populacional e ambiental.`],
  historia:[`Situar [[tema]] em contexto temporal, espacial e social.`,`Identificar agentes, interesses e relações de poder do processo.`,`Interpretar fontes considerando autoria, finalidade e limites.`,`Explicar mudanças e permanências com evidências históricas.`],
  geografia:[`Definir escala e recorte espacial para analisar [[tema]].`,`Interpretar mapas, indicadores ou paisagens de acordo com fonte e legenda.`,`Relacionar processos territoriais, agentes e fluxos.`,`Avaliar distribuição desigual de impactos e recursos.`],
  filosofia:[`Formular o problema filosófico relacionado a [[tema]].`,`Definir conceitos no contexto da tradição ou argumento estudado.`,`Reconstruir tese, pressupostos e razões com precisão.`,`Comparar posições sem apagar diferenças de critério.`],
  sociologia:[`Descrever o fenômeno social tratado em [[tema]] sem naturalizá-lo.`,`Aplicar conceitos a agentes, instituições e relações concretas.`,`Relacionar experiências individuais a estruturas e processos coletivos.`,`Usar evidências para analisar desigualdades e relações de poder.`],
  linguagens:[`Reconhecer gênero, público, suporte e contexto comunicativo em [[tema]].`,`Localizar tema, organização, vozes e recursos expressivos.`,`Explicar efeitos de sentido com marcas verbais e não verbais.`,`Sustentar a interpretação com evidências do texto.`],
  redacao:[`Interpretar o recorte temático e a função de [[tema]] no texto.`,`Organizar tese, projeto e progressão argumentativa com coerência.`,`Usar repertório e evidências vinculados ao raciocínio.`,`Revisar clareza, adequação e elementos exigidos na proposta.`]
};

export function buildThemeGuide(subject, module) {
  const title = module.title;
  const candidates = frames[subject.id] || [];
  const frame = candidates.find(([pattern]) => pattern.test(title)) || curatedFrames[subject.id]?.[title];
  const profile = profiles[subject.id];
  const focus = frame?.[1] || `${title} reúne conteúdos que precisam ser compreendidos em relação, não como uma lista de definições isoladas. Use os subtópicos abaixo para construir o conceito, identificar condições e reconhecer como cada ideia participa de uma explicação ou resolução.`;
  const application = frame?.[2] || `Ao estudar “${title}”, comece pelo fenômeno, texto ou situação apresentado. Identifique as informações pertinentes, use os conceitos específicos do tema e justifique a conclusão com evidências, condições ou relações explícitas.`;
  const topics = module.topics;
  const goals = (goalFrames[subject.id] || []).map((goal) => goal.replaceAll('[[tema]]', title));
  const stages = topics.map((topic, index) => ({
    number: String(index + 1).padStart(2, '0'),
    title: topic,
    text: subtopicAction(subject.id, topic, title)
  }));
  const stageSequence = profile.stages.map((text, index) => ({ number: String(index + 1).padStart(2, '0'), title: ['Situar', 'Representar', 'Relacionar', 'Verificar'][index], text }));
  return { title, focus, application, goals, stages, stageSequence, method: profile.method, lens: profile.lens };
}

export function themeVisual(subject, module) {
  const name = clean(module.title);
  const s = subject.id;
  if (s === 'matematica') {
    if (/geometr|triangulo|poligono|prisma|cubo|cilindro|cone|esfera|piramide/.test(name)) return { kind:'cube', label:'MODELO ESPACIAL · ESQUEMÁTICO', title:'Forma, dimensão e medida', caption:'A visualização ajuda a comparar faces e dimensões. As medidas não estão em escala; use a figura como apoio, não como dado numérico.' };
    if (/funcao|grafico|sequencia|progressao/.test(name)) return { kind:'network', label:'MAPA INTERATIVO · RELAÇÕES', title:'Variáveis e relações', caption:'O diagrama representa relações entre elementos. Ele não substitui eixos ou dados do enunciado; consulte sempre as escalas e variáveis reais.' };
    if (/probabilidade|combinatoria|contagem/.test(name)) return { kind:'network', label:'DIAGRAMA INTERATIVO', title:'Possibilidades e condições', caption:'Use a rede como esquema de possibilidades. O número de caminhos depende das condições de ordem, repetição e dependência.' };
    return { kind:'essay', label:'ESQUEMA DE RACIOCÍNIO', title:'Do dado à conclusão', caption:'O esquema organiza etapas de análise e verificação; não representa uma fórmula universal.' };
  }
  if (s === 'fisica') {
    if (/onda|acustica/.test(name)) return { kind:'wave', label:'MODELO DE ONDA · ESQUEMÁTICO', title:'Propagação periódica', caption:'A curva ilustra periodicidade, não a forma de uma onda específica. Amplitude e comprimento precisam ser lidos conforme os eixos do problema.' };
    if (/eletr|circuit|magnet|capacitor/.test(name)) return { kind:'network', label:'ESQUEMA INTERATIVO · CIRCUITO', title:'Elementos e conexões', caption:'O arranjo é conceitual e não informa valores elétricos. Use o circuito e as condições do exercício para definir corrente e tensão.' };
    if (/cinematica|movimento|gravita/.test(name)) return { kind:'timeline', label:'VISUALIZAÇÃO · GRANDEZAS NO TEMPO', title:'Estado e evolução', caption:'O esquema destaca a sequência temporal. Não é um gráfico quantitativo; inclinação, área e escala dependem dos dados reais.' };
    if (/optica|luz|lente|espelho/.test(name)) return { kind:'cube', label:'MODELO ÓPTICO · ESQUEMÁTICO', title:'Sistema e interação', caption:'Use a visualização para localizar elementos do sistema; trajetórias e medidas reais devem ser construídas a partir do enunciado.' };
    return { kind:'network', label:'MAPA DE CONCEITOS · INTERATIVO', title:'Grandezas e relações', caption:'O diagrama é qualitativo. As relações físicas devem ser escolhidas conforme o sistema, as condições e as unidades informadas.' };
  }
  if (s === 'quimica') {
    if (/atomo|atomistica|ligacao|molecular|organica|hidrocarboneto|polimero/.test(name)) return { kind:'molecule', label:'MODELO MOLECULAR · ESQUEMÁTICO', title:'Partículas e estrutura', caption:'Esferas e ligações são símbolos didáticos, sem escala nem geometria experimental precisa. O modelo serve para organizar a estrutura em estudo.' };
    return { kind:'network', label:'MAPA CONCEITUAL · QUÍMICA', title:'Condições, transformações e evidências', caption:'O diagrama é qualitativo e não substitui equações, dados ou estruturas específicas do tema. Use as condições experimentais para interpretar cada relação.' };
  }
  if (s === 'biologia') {
    if (/celula|citologia|organelas/.test(name)) return { kind:'cell', label:'MODELO CELULAR · ESQUEMÁTICO', title:'Organização celular', caption:'Estruturas e tamanhos são simplificados. Consulte o conteúdo para confirmar quais componentes pertencem ao tipo celular estudado.' };
    return { kind:'network', label:'MAPA DE RELAÇÕES BIOLÓGICAS', title:'Estruturas, processos e efeitos', caption:'As conexões representam relações conceituais, não uma cadeia causal universal. Leia as condições e evidências do caso estudado.' };
  }
  if (s === 'historia') return { kind:'timeline', label:'LINHA DO TEMPO · CONCEITUAL', title:'Processos e temporalidades', caption:'A sequência não está em escala. Compare durações, simultaneidades e mudanças com base nas fontes e no recorte estudado.' };
  if (s === 'geografia') {
    if (/cartografia|mapa|escala|coordenada|projecao|fuso/.test(name)) return { kind:'globe', label:'MODELO ESPACIAL · ESQUEMÁTICO', title:'Escalas e localização', caption:'A esfera é apenas referência visual; não representa projeção cartográfica, escala ou distribuição de fenômenos reais.' };
    return { kind:'network', label:'DIAGRAMA ESPACIAL · CONCEITUAL', title:'Processos e conexões no território', caption:'O diagrama é qualitativo; redes, limites e distribuições dependem do recorte espacial e dos dados apresentados no tema.' };
  }
  if (s === 'filosofia') return { kind:'cave', label:'DIAGRAMA CONCEITUAL', title:'Problema, argumento e perspectiva', caption:'A imagem é uma metáfora visual. Use o texto e os argumentos do tema, não a representação, como evidência filosófica.' };
  if (s === 'sociologia') return { kind:'network', label:'MAPA DE RELAÇÕES SOCIAIS', title:'Agentes, instituições e estruturas', caption:'A rede é esquemática: as relações sociais variam conforme contexto, poder e instituições e não formam uma estrutura fixa.' };
  if (s === 'redacao') return { kind:'essay', label:'ARQUITETURA DO TEXTO', title:'Tese, argumentos e conclusão', caption:'Os blocos mostram uma organização possível. A estrutura deve responder ao tema e não substitui a elaboração autoral.' };
  return { kind:'book', label:'MAPA DE LEITURA', title:'Texto, contexto e interpretação', caption:'O diagrama é esquemático. Interprete o material com evidências do gênero e da situação comunicativa.' };
}
