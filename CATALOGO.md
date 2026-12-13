# Catálogo: como os temas foram organizados

Os 992 subtópicos são agrupados em 63 temas, e cada tema declara as habilidades da Matriz de Referência do Enem
(INEP/MEC, 2026) que desenvolve. A lista é derivada das competências e habilidades oficiais e dos campos de conhecimento da
BNCC do Ensino Médio, e não da estrutura de qualquer apostila, checklist ou curso específico.

## Critérios

1. **Derivação da matriz**: cada tema existe porque a matriz exige determinada habilidade. A ancoragem fica em
   `curriculo.js` (competências, habilidades e temas ligados a elas) e é verificada por `tests/validate-curriculo.mjs`.
2. **Conteúdo factual**: a lista de subtópicos descreve objetos de conhecimento que o exame cobra, informação pública.
3. **Agrupamento próprio**: cada tema reúne subtópicos que pertencem à mesma unidade temática, na ordem de progressão do conteúdo.
4. **Nomes descritivos**: os títulos dos temas descrevem a unidade temática, sem reproduzir rótulos editoriais de terceiros.
5. **Textos autorais**: as aulas, exemplos e exercícios foram escritos para esta aplicação.
6. **Compatibilidade**: links e progresso salvos com a divisão anterior continuam funcionando por meio de `compat-alias.js`.

## Estrutura atual

### Matemática — Matemática e suas tecnologias

- **Números e Operações** (11 subtópicos)
- **Proporcionalidade e Porcentagem** (14 subtópicos)
- **Matemática Financeira** (7 subtópicos)
- **Estatística e Probabilidade** (11 subtópicos)
- **Contagem e Conjuntos** (11 subtópicos)
- **Álgebra e Equações** (13 subtópicos)
- **Funções Elementares** (21 subtópicos)
- **Funções Exponencial, Logarítmica e Trigonométrica** (12 subtópicos)
- **Geometria Plana e Trigonometria** (16 subtópicos)
- **Geometria Espacial e Analítica** (19 subtópicos)

### Física — Ciências da natureza e suas tecnologias

- **Cinemática e Dinâmica** (34 subtópicos)
- **Estática, Hidrostática e Gravitação** (19 subtópicos)
- **Energia, Potência e Rendimento** (11 subtópicos)
- **Termologia e Termodinâmica** (10 subtópicos)
- **Ondas e Óptica** (21 subtópicos)
- **Eletricidade e Magnetismo** (26 subtópicos)
- **Física Moderna** (7 subtópicos)

### Química — Ciências da natureza e suas tecnologias

- **Matéria, Misturas e Atomística** (15 subtópicos)
- **Ligações, Reações e Funções Inorgânicas** (22 subtópicos)
- **Estequiometria, Gases e Soluções** (25 subtópicos)
- **Termoquímica, Cinética e Equilíbrio** (20 subtópicos)
- **Eletroquímica e Radioatividade** (12 subtópicos)
- **Química Orgânica e Polímeros** (18 subtópicos)
- **Química Ambiental** (6 subtópicos)

### Biologia — Ciências da natureza e suas tecnologias

- **Citologia, Metabolismo e Biologia Molecular** (23 subtópicos)
- **Genética e Biotecnologia** (13 subtópicos)
- **Evolução e Diversidade dos Seres Vivos** (22 subtópicos)
- **Ecologia e Meio Ambiente** (14 subtópicos)
- **Fisiologia Humana** (10 subtópicos)
- **Reprodução e Embriologia** (6 subtópicos)
- **Saúde e Patologias** (7 subtópicos)

### História — Ciências humanas e suas tecnologias

- **Antiguidade e Idade Média** (9 subtópicos)
- **Transição para a Modernidade** (16 subtópicos)
- **Brasil Colonial e Imperial** (22 subtópicos)
- **República Velha e Era Vargas** (15 subtópicos)
- **República Populista, Ditadura e Redemocratização** (18 subtópicos)
- **Imperialismo e Guerras Mundiais** (15 subtópicos)
- **Guerra Fria, Globalização e Descolonização** (14 subtópicos)

### Geografia — Ciências humanas e suas tecnologias

- **Economia, Indústria e Globalização** (19 subtópicos)
- **População, Urbanização e Desenvolvimento** (18 subtópicos)
- **Espaço Agrário e Território Brasileiro** (10 subtópicos)
- **Energia, Transportes e Geopolítica** (12 subtópicos)
- **Cartografia** (7 subtópicos)
- **Natureza, Clima e Meio Ambiente** (35 subtópicos)

### Filosofia — Ciências humanas e suas tecnologias

- **Filosofia Antiga** (23 subtópicos)
- **Filosofia Medieval e Renascentista** (6 subtópicos)
- **Filosofia Moderna** (13 subtópicos)
- **Século XIX: Hegel, Marx e Nietzsche** (14 subtópicos)
- **Filosofia Contemporânea** (15 subtópicos)

### Sociologia — Ciências humanas e suas tecnologias

- **Fundamentos e Clássicos da Sociologia** (20 subtópicos)
- **Cultura, Socialização e Desigualdade** (19 subtópicos)
- **Trabalho, Poder e Cidadania** (20 subtópicos)
- **Sociologia Brasileira e Contemporânea** (16 subtópicos)

### Linguagens — Linguagens, códigos e suas tecnologias

- **Linguagem, Variação e Funções** (17 subtópicos)
- **Texto, Gêneros e Coesão** (20 subtópicos)
- **Semântica, Estilo e Poesia** (13 subtópicos)
- **Leitura Crítica, Mídia e Cultura** (12 subtópicos)
- **Língua Estrangeira: Leitura e Cultura** (8 subtópicos)
- **Corpo, Movimento e Linguagem** (6 subtópicos)
- **Literatura** (13 subtópicos)

### Redação — Redação

- **Planejamento e Introdução** (31 subtópicos)
- **Desenvolvimento e Proposta de Intervenção** (25 subtópicos)
- **Repertório, Revisão e Norma Culta** (15 subtópicos)


## Base curricular: ancoragem na matriz do Enem

A Matriz de Referência (INEP/MEC, 2026) organiza cada área em competências e habilidades e não nomeia conteúdos dentro
delas; os objetos de conhecimento aparecem no anexo do próprio documento e nos campos da BNCC. A tabela abaixo registra
a ancoragem usada neste catálogo: cada tema aponta as habilidades que desenvolve, e toda habilidade das quatro áreas tem
pelo menos um tema correspondente.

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
| Física | Cinemática e Dinâmica | H2, H17, H20 | C1, C5, C6 |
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
| Química | Química Ambiental | H4, H10, H12, H27 | C1, C3, C7 |
| Biologia | Citologia, Metabolismo e Biologia Molecular | H9, H13, H15 | C3, C4 |
| Biologia | Genética e Biotecnologia | H11, H13, H29 | C3, C4, C8 |
| Biologia | Evolução e Diversidade dos Seres Vivos | H15, H16, H28 | C4, C8 |
| Biologia | Ecologia e Meio Ambiente | H4, H9, H10, H12, H30 | C1, C3, C8 |
| Biologia | Fisiologia Humana | H14, H15, H19 | C4, C5 |
| Biologia | Reprodução e Embriologia | H13, H14, H30 | C4, C8 |
| Biologia | Saúde e Patologias | H7, H14, H30 | C2, C4, C8 |

### Ciências humanas e suas tecnologias — 30 habilidades em 6 competências

| Matéria | Tema | Habilidades | Competências |
| --- | --- | --- | --- |
| História | Antiguidade e Idade Média | H1, H2, H3, H26 | C1, C6 |
| História | Transição para a Modernidade | H3, H5, H16, H20 | C1, C4 |
| História | Brasil Colonial e Imperial | H1, H11, H12, H26 | C1, C3, C6 |
| História | República Velha e Era Vargas | H13, H16, H20, H22 | C3, C4, C5 |
| História | República Populista, Ditadura e Redemocratização | H13, H15, H22, H24 | C3, C5 |
| História | Imperialismo e Guerras Mundiais | H7, H9, H15, H17 | C2, C3, C4 |
| História | Guerra Fria, Globalização e Descolonização | H4, H7, H9, H28 | C1, C2, C6 |
| Geografia | Economia, Indústria e Globalização | H16, H17, H18, H19 | C4 |
| Geografia | População, Urbanização e Desenvolvimento | H8, H19, H25 | C2, C4, C5 |
| Geografia | Espaço Agrário e Território Brasileiro | H18, H19, H29 | C4, C6 |
| Geografia | Energia, Transportes e Geopolítica | H7, H17, H28, H29 | C2, C4, C6 |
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
| Linguagens | Texto, Gêneros e Coesão | H18, H21, H22, H23 | C6, C7 |
| Linguagens | Semântica, Estilo e Poesia | H12, H15, H16, H17 | C4, C5 |
| Linguagens | Leitura Crítica, Mídia e Cultura | H1, H2, H3, H4, H13, H14, H24, H28, H29, H30 | C1, C4, C7, C9 |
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
2026, publicação que autoriza reprodução total ou parcial com citação da fonte. A íntegra fica em `curriculo.js` e
aparece na página de cada tema, em "Base na matriz do ENEM".
