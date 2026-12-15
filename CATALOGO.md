# Catálogo: como os temas e os subtópicos foram definidos

O catálogo tem 1.042 subtópicos em 63 temas, distribuídos em 10 matérias, com 896 aulas
publicadas. Cada tema declara as competências e habilidades da Matriz de Referência do Enem (INEP/MEC, 2026) que
desenvolve, e a estrutura segue os campos de conhecimento da BNCC do Ensino Médio. A origem da lista inicial está descrita
em [NOTICE.md](NOTICE.md); este documento trata da estrutura atual e da rastreabilidade de cada item.

## Critérios

1. **Derivação da matriz**: cada tema existe porque a matriz exige determinada habilidade. A ancoragem fica em
   `curriculo.js` (competências, habilidades e temas ligados a elas) e é verificada por `tests/validate-curriculo.mjs`.
2. **Objetos de conhecimento**: dentro de cada tema, os subtópicos nomeiam objetos de conhecimento — os conteúdos que a
   habilidade mobiliza (números e operações, figuras planas, dinâmica populacional, gêneros textuais etc.).
3. **Subtópicos derivados registrados**: toda inclusão posterior à lista inicial entra em `derivados`, com a habilidade que
   a exige e o objeto correspondente, para que a decisão seja auditável.
4. **Agrupamento próprio**: cada tema reúne subtópicos da mesma unidade temática, na ordem de progressão do conteúdo.
5. **Nomes descritivos**: os títulos dos temas descrevem a unidade temática, sem reproduzir rótulos editoriais de terceiros.
6. **Textos autorais**: as aulas, exemplos e exercícios foram escritos para esta aplicação.
7. **Compatibilidade**: links e progresso salvos com a divisão anterior continuam funcionando por meio de `compat-alias.js`.

## Estrutura atual

### Matemática — Matemática e suas tecnologias (10 temas, 140 subtópicos)

- **Números e Operações** (12 subtópicos, 12 com aula)
- **Proporcionalidade e Porcentagem** (15 subtópicos, 15 com aula)
- **Matemática Financeira** (7 subtópicos, 7 com aula)
- **Estatística e Probabilidade** (13 subtópicos, 13 com aula)
- **Contagem e Conjuntos** (11 subtópicos, 11 com aula)
- **Álgebra e Equações** (13 subtópicos, 13 com aula)
- **Funções Elementares** (21 subtópicos, 21 com aula)
- **Funções Exponencial, Logarítmica e Trigonométrica** (12 subtópicos, 12 com aula)
- **Geometria Plana e Trigonometria** (17 subtópicos, 17 com aula)
- **Geometria Espacial e Analítica** (19 subtópicos, 19 com aula)

### Física — Ciências da natureza e suas tecnologias (7 temas, 132 subtópicos)

- **Cinemática e Dinâmica** (36 subtópicos, 36 com aula)
- **Estática, Hidrostática e Gravitação** (19 subtópicos, 19 com aula)
- **Energia, Potência e Rendimento** (12 subtópicos, 12 com aula)
- **Termologia e Termodinâmica** (10 subtópicos, 10 com aula)
- **Ondas e Óptica** (21 subtópicos, 21 com aula)
- **Eletricidade e Magnetismo** (26 subtópicos, 26 com aula)
- **Física Moderna** (8 subtópicos, 8 com aula)

### Química — Ciências da natureza e suas tecnologias (7 temas, 121 subtópicos)

- **Matéria, Misturas e Atomística** (15 subtópicos, 15 com aula)
- **Ligações, Reações e Funções Inorgânicas** (23 subtópicos, 23 com aula)
- **Estequiometria, Gases e Soluções** (25 subtópicos, 25 com aula)
- **Termoquímica, Cinética e Equilíbrio** (20 subtópicos, 20 com aula)
- **Eletroquímica e Radioatividade** (12 subtópicos, 12 com aula)
- **Química Orgânica e Polímeros** (18 subtópicos, 18 com aula)
- **Química Ambiental** (8 subtópicos, 8 com aula)

### Biologia — Ciências da natureza e suas tecnologias (7 temas, 98 subtópicos)

- **Citologia, Metabolismo e Biologia Molecular** (23 subtópicos, 23 com aula)
- **Genética e Biotecnologia** (14 subtópicos, 14 com aula)
- **Evolução e Diversidade dos Seres Vivos** (22 subtópicos, 22 com aula)
- **Ecologia e Meio Ambiente** (15 subtópicos, 15 com aula)
- **Fisiologia Humana** (10 subtópicos, 10 com aula)
- **Reprodução e Embriologia** (6 subtópicos, 6 com aula)
- **Saúde e Patologias** (8 subtópicos, 8 com aula)

### História — Ciências humanas e suas tecnologias (7 temas, 112 subtópicos)

- **Antiguidade e Idade Média** (10 subtópicos, 10 com aula)
- **Transição para a Modernidade** (16 subtópicos, 16 com aula)
- **Brasil Colonial e Imperial** (23 subtópicos, 23 com aula)
- **República Velha e Era Vargas** (15 subtópicos, 15 com aula)
- **República Populista, Ditadura e Redemocratização** (18 subtópicos, 18 com aula)
- **Imperialismo e Guerras Mundiais** (15 subtópicos, 15 com aula)
- **Guerra Fria, Globalização e Descolonização** (15 subtópicos, 15 com aula)

### Geografia — Ciências humanas e suas tecnologias (6 temas, 124 subtópicos)

- **Economia, Indústria e Globalização** (20 subtópicos, 20 com aula)
- **População, Urbanização e Desenvolvimento** (21 subtópicos, 21 com aula)
- **Espaço Agrário e Território Brasileiro** (13 subtópicos, 13 com aula)
- **Energia, Transportes e Geopolítica** (18 subtópicos, 18 com aula)
- **Cartografia** (10 subtópicos, 10 com aula)
- **Natureza, Clima e Meio Ambiente** (42 subtópicos, 42 com aula)

### Filosofia — Ciências humanas e suas tecnologias (5 temas, 73 subtópicos)

- **Filosofia Antiga** (23 subtópicos, 23 com aula)
- **Filosofia Medieval e Renascentista** (6 subtópicos, 6 com aula)
- **Filosofia Moderna** (14 subtópicos, 14 com aula)
- **Século XIX: Hegel, Marx e Nietzsche** (14 subtópicos, 14 com aula)
- **Filosofia Contemporânea** (16 subtópicos, 16 com aula)

### Sociologia — Ciências humanas e suas tecnologias (4 temas, 77 subtópicos)

- **Fundamentos e Clássicos da Sociologia** (20 subtópicos, 20 com aula)
- **Cultura, Socialização e Desigualdade** (20 subtópicos, 20 com aula)
- **Trabalho, Poder e Cidadania** (21 subtópicos, 21 com aula)
- **Sociologia Brasileira e Contemporânea** (16 subtópicos, 16 com aula)

### Linguagens — Linguagens, códigos e suas tecnologias (7 temas, 92 subtópicos)

- **Linguagem, Variação e Funções** (17 subtópicos, 0 com aula)
- **Texto, Gêneros e Coesão** (22 subtópicos, 2 com aula)
- **Semântica, Estilo e Poesia** (13 subtópicos, 0 com aula)
- **Leitura Crítica, Mídia e Cultura** (13 subtópicos, 1 com aula)
- **Língua Estrangeira: Leitura e Cultura** (8 subtópicos, 8 com aula)
- **Corpo, Movimento e Linguagem** (6 subtópicos, 6 com aula)
- **Literatura** (13 subtópicos, 0 com aula)

### Redação — Redação (3 temas, 73 subtópicos)

- **Planejamento e Introdução** (31 subtópicos, 0 com aula)
- **Desenvolvimento e Proposta de Intervenção** (26 subtópicos, 1 com aula)
- **Repertório, Revisão e Norma Culta** (16 subtópicos, 1 com aula)

## Cobertura de aulas

| Matéria | Aulas | Subtópicos | Situação |
| --- | --- | --- | --- |
| Matemática | 140 | 140 | completa |
| Física | 132 | 132 | completa |
| Química | 121 | 121 | completa |
| Biologia | 98 | 98 | completa |
| História | 112 | 112 | completa |
| Geografia | 124 | 124 | completa |
| Filosofia | 73 | 73 | completa |
| Sociologia | 77 | 77 | completa |
| Linguagens | 17 | 92 | em produção |
| Redação | 2 | 73 | em produção |
| **Total** | **896** | **1.042** | em produção |

## Base curricular: ancoragem na matriz do Enem

A matriz organiza cada área em competências e habilidades e não nomeia conteúdos dentro delas; os objetos de conhecimento
aparecem no anexo do documento e nos campos da BNCC. A tabela registra a ancoragem usada aqui: cada tema aponta as
habilidades que desenvolve, e toda habilidade das quatro áreas tem pelo menos um tema correspondente.

### Matemática e suas tecnologias — 30 habilidades em 7 competências

| Matéria | Tema | Habilidades | Competências |
| --- | --- | --- | --- |
| Matemática | Números e Operações | H1, H2, H3, H4, H5 | C1 |
| Matemática | Proporcionalidade e Porcentagem | H10, H11, H12, H13, H14, H15, H16, H17, H18 | C3, C4 |
| Matemática | Matemática Financeira | H3, H21, H23 | C1, C5 |
| Matemática | Estatística e Probabilidade | H24, H25, H26, H27, H28, H29, H30 | C6, C7 |
| Matemática | Contagem e Conjuntos | H1, H2, H3, H5 | C1 |
| Matemática | Álgebra e Equações | H19, H21, H22, H23 | C5 |
| Matemática | Funções Elementares | H19, H20, H21, H22, H23 | C5 |
| Matemática | Funções Exponencial, Logarítmica e Trigonométrica | H19, H20, H21, H22 | C5 |
| Matemática | Geometria Plana e Trigonometria | H7, H8, H9, H12, H22 | C2, C3, C5 |
| Matemática | Geometria Espacial e Analítica | H6, H7, H8, H9, H20 | C2, C5 |

### Ciências da natureza e suas tecnologias — 30 habilidades em 8 competências

| Matéria | Tema | Habilidades | Competências |
| --- | --- | --- | --- |
| Física | Cinemática e Dinâmica | H2, H17, H19, H20 | C1, C5, C6 |
| Física | Estática, Hidrostática e Gravitação | H19, H20, H2 | C1, C5, C6 |
| Física | Energia, Potência e Rendimento | H8, H18, H23 | C3, C5, C6 |
| Física | Termologia e Termodinâmica | H17, H21, H23 | C5, C6 |
| Física | Ondas e Óptica | H1, H18, H22 | C1, C5, C6 |
| Física | Eletricidade e Magnetismo | H5, H6, H18, H21 | C2, C5, C6 |
| Física | Física Moderna | H2, H3, H22 | C1, C6 |
| Química | Matéria, Misturas e Atomística | H3, H7, H24 | C1, C2, C7 |
| Química | Ligações, Reações e Funções Inorgânicas | H7, H24, H25 | C2, C7 |
| Química | Estequiometria, Gases e Soluções | H19, H24, H25 | C5, C7 |
| Química | Termoquímica, Cinética e Equilíbrio | H21, H25, H26 | C6, C7 |
| Química | Eletroquímica e Radioatividade | H22, H26, H27 | C6, C7 |
| Química | Química Orgânica e Polímeros | H18, H24, H25 | C5, C7 |
| Química | Química Ambiental | H4, H10, H12, H26, H27 | C1, C3, C7 |
| Biologia | Citologia, Metabolismo e Biologia Molecular | H9, H13, H15 | C3, C4 |
| Biologia | Genética e Biotecnologia | H11, H13, H29 | C3, C4, C8 |
| Biologia | Evolução e Diversidade dos Seres Vivos | H15, H16, H28 | C4, C8 |
| Biologia | Ecologia e Meio Ambiente | H4, H9, H10, H12, H28, H30 | C1, C3, C8 |
| Biologia | Fisiologia Humana | H14, H15, H19 | C4, C5 |
| Biologia | Reprodução e Embriologia | H13, H14, H30 | C4, C8 |
| Biologia | Saúde e Patologias | H7, H14, H30 | C2, C4, C8 |

### Ciências humanas e suas tecnologias — 30 habilidades em 6 competências

| Matéria | Tema | Habilidades | Competências |
| --- | --- | --- | --- |
| História | Antiguidade e Idade Média | H1, H2, H3, H26 | C1, C6 |
| História | Transição para a Modernidade | H3, H5, H16, H20 | C1, C4 |
| História | Brasil Colonial e Imperial | H1, H2, H11, H12, H26 | C1, C3, C6 |
| História | República Velha e Era Vargas | H13, H16, H20, H22 | C3, C4, C5 |
| História | República Populista, Ditadura e Redemocratização | H13, H15, H22, H24 | C3, C5 |
| História | Imperialismo e Guerras Mundiais | H7, H9, H15, H17 | C2, C3, C4 |
| História | Guerra Fria, Globalização e Descolonização | H4, H7, H9, H15, H28 | C1, C2, C3, C6 |
| Geografia | Economia, Indústria e Globalização | H16, H17, H18, H19 | C4 |
| Geografia | População, Urbanização e Desenvolvimento | H8, H19, H25 | C2, C4, C5 |
| Geografia | Espaço Agrário e Território Brasileiro | H10, H18, H19, H29 | C2, C4, C6 |
| Geografia | Energia, Transportes e Geopolítica | H7, H9, H17, H28, H29 | C2, C4, C6 |
| Geografia | Cartografia | H6, H26 | C2, C6 |
| Geografia | Natureza, Clima e Meio Ambiente | H27, H28, H29, H30 | C6 |
| Filosofia | Filosofia Antiga | H1, H3, H23 | C1, C5 |
| Filosofia | Filosofia Medieval e Renascentista | H3, H5, H14 | C1, C3 |
| Filosofia | Filosofia Moderna | H14, H20, H23, H24 | C3, C4, C5 |
| Filosofia | Século XIX: Hegel, Marx e Nietzsche | H15, H18, H20, H23 | C3, C4, C5 |
| Filosofia | Filosofia Contemporânea | H14, H15, H21, H23 | C3, C5 |
| Sociologia | Fundamentos e Clássicos da Sociologia | H3, H14, H21, H23 | C1, C3, C5 |
| Sociologia | Cultura, Socialização e Desigualdade | H1, H4, H5, H25 | C1, C5 |
| Sociologia | Trabalho, Poder e Cidadania | H10, H12, H13, H22, H24 | C2, C3, C5 |
| Sociologia | Sociologia Brasileira e Contemporânea | H5, H8, H10, H25 | C1, C2, C5 |

### Linguagens, códigos e suas tecnologias — 30 habilidades em 9 competências

| Matéria | Tema | Habilidades | Competências |
| --- | --- | --- | --- |
| Linguagens | Linguagem, Variação e Funções | H19, H20, H25, H26, H27 | C6, C8 |
| Linguagens | Texto, Gêneros e Coesão | H18, H21, H22, H23, H24 | C6, C7 |
| Linguagens | Semântica, Estilo e Poesia | H12, H15, H16, H17 | C4, C5 |
| Linguagens | Leitura Crítica, Mídia e Cultura | H1, H2, H3, H4, H13, H14, H22, H24, H28, H29, H30 | C1, C4, C7, C9 |
| Linguagens | Língua Estrangeira: Leitura e Cultura | H5, H6, H7, H8 | C2 |
| Linguagens | Corpo, Movimento e Linguagem | H9, H10, H11 | C3 |
| Linguagens | Literatura | H12, H13, H14, H15, H16, H17 | C4, C5 |

### Redação — 5 competências

| Tema | Competências |
| --- | --- |
| Planejamento e Introdução | RII, RIII |
| Desenvolvimento e Proposta de Intervenção | RIII, RIV, RV |
| Repertório, Revisão e Norma Culta | RI, RII, RIV |

Os textos das competências e habilidades são reproduzidos de INEP. *Matrizes de Referência*. Brasília-DF: Inep/MEC,
2026, publicação que autoriza reprodução total ou parcial com citação da fonte. A íntegra fica em `curriculo.js` e aparece
na página de cada tema, em "Base na matriz do ENEM".

## Subtópicos derivados da matriz

Os 50 itens abaixo foram acrescentados depois da lista inicial, cada um porque uma habilidade da matriz o
exige. O registro completo está em `derivados`, no `curriculo.js`, e é conferido pelo teste: a chave precisa existir no
catálogo e a habilidade precisa pertencer ao tema em que o subtópico foi colocado.

| Subtópico | Tema | Habilidade | Objeto de conhecimento |
| --- | --- | --- | --- |
| Números Irracionais e Aproximações | Números e Operações | H1 | Números reais: representações, dízimas não periódicas e aproximações de π e de raízes irracionais. |
| Algarismos Significativos e Arredondamento | Proporcionalidade e Porcentagem | H13 | Grandezas e medidas: precisão, arredondamento e avaliação da razoabilidade de um resultado. |
| População, Amostra e Viés de Seleção | Estatística e Probabilidade | H28 | Estatística: população, amostra, representatividade e determinação de amostras. |
| Gráficos Enganosos e Leitura Crítica | Estatística e Probabilidade | H26 | Representação e análise de dados: escalas truncadas, eixos suprimidos e comparações distorcidas. |
| Setor Circular, Coroa e Segmento Circular | Geometria Plana e Trigonometria | H8 | Figuras planas: comprimentos, áreas de setores, coroas e segmentos circulares. |
| Método Científico, Hipóteses e Variáveis | Cinemática e Dinâmica | H19 | Métodos e procedimentos das ciências naturais: hipóteses, variáveis, controles e conclusões. |
| Unidades, Ordem de Grandeza e Algarismos Significativos | Cinemática e Dinâmica | H17 | Grandezas, unidades e linguagem simbólica: notação científica, ordem de grandeza e algarismos significativos. |
| Matriz Elétrica e Geração Nuclear | Energia, Potência e Rendimento | H23 | Geração, uso e transformação de energia: composição da matriz elétrica e implicações da geração nuclear. |
| Efeitos Biológicos das Radiações e Proteção Radiológica | Física Moderna | H22 | Interação radiação-matéria: doses, efeitos biológicos e medidas de proteção. |
| Linguagem Química: Fórmulas, Símbolos e Equações | Ligações, Reações e Funções Inorgânicas | H24 | Códigos e nomenclatura da química: fórmulas, símbolos de estado físico e escrita de equações. |
| Tratamento de Água e Efluentes | Química Ambiental | H27 | Intervenção no meio ambiente: etapas de tratamento de água e de efluentes, riscos e benefícios. |
| Química Verde e Processos Industriais | Química Ambiental | H26 | Produção e consumo: princípios da química verde, catálise e redução de resíduos. |
| Identificação Humana por DNA e Aplicações Forenses | Genética e Biotecnologia | H29 | Técnicas que utilizam seres vivos: perfil de DNA, testes de paternidade e implicações éticas. |
| Adaptações aos Ambientes Brasileiros | Ecologia e Meio Ambiente | H28 | Características adaptativas e limites de distribuição em ambientes brasileiros. |
| Epidemiologia e Indicadores de Saúde | Saúde e Patologias | H30 | Saúde coletiva: incidência, prevalência, surtos e indicadores de saúde. |
| Fontes Históricas, Tempo e Periodização | Antiguidade e Idade Média | H1 | Fontes documentais, temporalidade e crítica das periodizações tradicionais. |
| Patrimônio, Memória e Museus no Brasil | Brasil Colonial e Imperial | H2 | Produção da memória: patrimônio material e imaterial, museus e disputas de memória. |
| Direitos Humanos e Justiça de Transição | Guerra Fria, Globalização e Descolonização | H15 | Avaliação crítica de conflitos: ditaduras, reparação, comissões de verdade e direitos humanos. |
| Cadeias Globais de Valor e Deslocalização | Economia, Indústria e Globalização | H17 | Territorialização da produção: cadeias globais de valor, deslocalização industrial e logística. |
| Eventos Extremos e Desastres Naturais | Natureza, Clima e Meio Ambiente | H27 | Interação sociedade-meio físico: riscos, vulnerabilidade e desastres socioambientais. |
| Minerais Estratégicos e Disputas por Terras Raras | Energia, Transportes e Geopolítica | H29 | Recursos naturais na produção do espaço: lítio, terras raras e disputas geoestratégicas. |
| Lógica, Argumentação e Falácias | Filosofia Moderna | H14 | Análise de argumentos: validade, verdade, falácias formais e informais. |
| Ética Aplicada: Bioética e Direitos Humanos | Filosofia Contemporânea | H23 | Valores éticos na vida pública: bioética, dignidade e direitos humanos. |
| Movimentos Sociais e Participação no Brasil | Trabalho, Poder e Cidadania | H10, H13 | Movimentos sociais: organização, repertórios de ação e participação política no Brasil. |
| Identidade, Gênero e Sexualidade | Cultura, Socialização e Desigualdade | H5, H25 | Diversidade cultural e identidades: gênero, sexualidade e inclusão social. |
| Leitura de Charges, Cartuns e Memes | Texto, Gêneros e Coesão | H21 | Recursos verbais e não verbais: humor, ironia e crítica social em gêneros multimodais. |
| Argumentação, Falácias e Persuasão | Texto, Gêneros e Coesão | H24 | Estratégias argumentativas: tipos de argumento, falácias e persuasão. |
| Intertextualidade, Paródia e Citação | Leitura Crítica, Mídia e Cultura | H22 | Relações entre textos: intertextualidade, paródia, paráfrase e citação. |
| Competência I: Desvios Frequentes e Reescrita | Repertório, Revisão e Norma Culta | RI | Norma padrão: desvios recorrentes de concordância, regência e pontuação, com reescrita. |
| Competência V: Elementos da Proposta de Intervenção | Desenvolvimento e Proposta de Intervenção | RV | Proposta de intervenção: agente, ação, meio, finalidade e detalhamento, com respeito aos direitos humanos. |
| Envelhecimento Populacional e Bônus Demográfico | População, Urbanização e Desenvolvimento | H8 | Estrutura etária e transição demográfica: envelhecimento, bônus demográfico e pressão previdenciária. |
| Segurança Alimentar e Combate à Fome | População, Urbanização e Desenvolvimento | H25 | Acesso a alimentos: insegurança alimentar, transferência de renda e produção local. |
| Cidades Médias e Desconcentração Urbana | População, Urbanização e Desenvolvimento | H19 | Rede urbana: crescimento de cidades médias e desconcentração relativa das metrópoles. |
| Agronegócio, Commodities e Balança Comercial | Espaço Agrário e Território Brasileiro | H18 | Produção e circulação de riquezas: complexo agroindustrial, commodities e inserção exportadora. |
| Agricultura Familiar e Agroecologia | Espaço Agrário e Território Brasileiro | H19 | Apropriação do espaço rural: agricultura familiar, agroecologia e diversificação produtiva. |
| Conflitos por Terra e Territórios Indígenas | Espaço Agrário e Território Brasileiro | H10 | Movimentos sociais e disputa por terra: ocupações, regularização fundiária e demarcação indígena. |
| Transição Energética e Hidrogênio Verde | Energia, Transportes e Geopolítica | H17 | Novas tecnologias e territorialização da produção de energia: renováveis, hidrogênio verde e cadeias industriais. |
| Pré-Sal e Soberania sobre o Atlântico Sul | Energia, Transportes e Geopolítica | H29 | Recursos naturais e produção do espaço: exploração do pré-sal e disputas no Atlântico Sul. |
| BRICS e a Reconfiguração da Ordem Mundial | Energia, Transportes e Geopolítica | H9 | Organizações políticas e econômicas em escala mundial: BRICS, ampliação e multipolaridade. |
| Potencial Solar e Eólico no Território Brasileiro | Energia, Transportes e Geopolítica | H29 | Recursos naturais na produção do espaço: irradiação solar e regimes de vento como base territorial da geração. |
| Geopolítica da Amazônia e Cooperação Internacional | Energia, Transportes e Geopolítica | H28 | Impactos socioambientais e interesses externos: cooperação amazônica, monitoramento e soberania. |
| Mapas Mentais e Percepção do Lugar | Cartografia | H6 | Representações do espaço: mapas mentais, percepção ambiental e leitura do lugar vivido. |
| GNSS, GPS e Geolocalização | Cartografia | H6 | Representações cartográficas: sistemas globais de navegação, coordenadas e geolocalização. |
| Cartografia Digital e Webmaps | Cartografia | H6 | Representações digitais: camadas, escalas de webmap e produção colaborativa de mapas. |
| Aquíferos Guarani e Alter do Chão | Natureza, Clima e Meio Ambiente | H29 | Recursos naturais: águas subterrâneas, recarga de aquíferos e uso do território. |
| Desertificação e Arenização no Semiárido | Natureza, Clima e Meio Ambiente | H27 | Interação sociedade–meio físico: degradação do solo, desertificação e arenização. |
| Ilhas de Calor e Clima Urbano | Natureza, Clima e Meio Ambiente | H27 | Clima urbano: ilhas de calor, impermeabilização do solo e qualidade do ar. |
| Recursos Hídricos Transfronteiriços | Natureza, Clima e Meio Ambiente | H29 | Águas compartilhadas: bacias transfronteiriças, usos e tensões pela água. |
| Serviços Ecossistêmicos e Biomas | Natureza, Clima e Meio Ambiente | H30 | Preservação e degradação: serviços ecossistêmicos, valoração e conservação de biomas. |
| Mudanças no Uso da Terra e Cobertura Vegetal | Natureza, Clima e Meio Ambiente | H27 | Transformação da paisagem: desmatamento, regeneração e monitoramento da cobertura vegetal. |

