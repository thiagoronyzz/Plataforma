# Trilha · Estudos

Aplicativo de estudos para ENEM e vestibulares, com catálogo de 10 matérias, 63 temas e 1.042 subtópicos. Não requer conta: as marcações e o histórico de simulados ficam no navegador do aparelho.

## Fontes, originalidade e independência

Este é um projeto independente, sem vínculo, patrocínio ou representação de cursos, professores, plataformas ou do INEP. Os textos das aulas são autorais, escritos para esta aplicação, e não reproduzem materiais de terceiros.

A organização do catálogo (matérias, temas e subtópicos) acompanha a matriz de referência do ENEM, documento oficial do INEP, e referências curriculares públicas. Não distribuímos nem hospedamos apostilas, checklists ou PDFs de terceiros.

Marcas e nomes eventualmente citados pertencem aos seus titulares e aparecem apenas em contexto informativo. Pedidos de correção, crédito ou remoção de conteúdo: abra uma issue no repositório. Detalhes em [NOTICE.md](NOTICE.md).

## Como está organizado

- **Matérias → tema → subtópico**: a página do tema reúne os subtópicos, a disponibilidade das aulas e as marcações de estudo. As aulas podem ser acessadas pela busca e pela página inicial.
- **Simulados com cronômetro opcional**: as 40 provas de 25 questões têm mapa de respostas, conclusão a qualquer momento e um cronômetro que a pessoa liga quando quiser (com pausa automática ao trocar de aba). O tempo da tentativa fica no resultado e no histórico salvo no aparelho.
- **903 aulas publicadas**, cobrindo integralmente Matemática (140 de 140 subtópicos), Física (132 de 132), Química (121 de 121), Biologia (98 de 98), História (112 de 112), Geografia (124 de 124), Filosofia (73 de 73) e Sociologia (77 de 77); em produção: Linguagens (24 de 92) e Redação (2 de 73). Os temas estão organizados em unidades temáticas ancoradas na matriz de referência do ENEM (ver [CATALOGO.md](CATALOGO.md)); os subtópicos sem aula completa aparecem como "em preparação".

## Dados dos simulados

O arquivo `simulados-data.js` é gerado pela dupla de scripts da etapa de simulados — `scripts/build-simulados.py` (ENEM e UEA) e `scripts/build-fuvest-simulados.py` (FUVEST) — e não deve ser editado à mão. O banco não é autoral: reúne 1.500 questões de provas oficiais do ENEM (947, de 2009 a 2023), da UEA (303, de 2013 a 2026) e da FUVEST (250, de 2020 a 2027), mantidas na íntegra e com a fonte em cada item — ver [NOTICE.md](NOTICE.md). Os geradores são determinísticos (`SEED=20261209`) e recusam bases incompletas: o primeiro monta 50 simulados (40 nas quatro áreas do ENEM e 10 gerais), 25 questões por simulado e 1.250 IDs únicos; o segundo acrescenta 10 simulados da FUVEST (25 questões cada) e confere o total de 60 simulados e 1.500 IDs únicos.

Antes de montar as provas, o gerador confere se cada item tem tudo o que o aluno precisa na tela. Questões em que a base perdeu o texto de apoio (sobrou só o comando, do tipo “esse morador”, ou só a fonte do cartum) são trocadas por outra questão oficial completa da mesma área e matéria — a lista de itens afastados fica em `INCOMPLETE_IDS`, com o motivo de cada um. `tests/validate-simulados.mjs` repetiu a checagem de integridade, então uma questão sem apoio não volta ao banco.

As questões vêm de provas oficiais já transcritas, sem criação de itens pela plataforma:

- **ENEM 2009–2023**: base [desafio_enem](https://github.com/Alexsantossp71/desafio_enem), que transcreve as provas e os gabaritos do INEP, complementada pela base normalizada do projeto [plataforma-enem-uerj](https://github.com/leandroab07/plataforma-enem-uerj), usada também para os rótulos de matéria.
- **UEA 2013–2026 (Prova Geral e Prova Específica de Biológicas)**: banco [vestibulares-banco-de-questoes](https://github.com/codespearhead/vestibulares-banco-de-questoes), com os gabaritos dos cadernos oficiais.
- Os **simulados gerais** são a única prova que não segue uma área do ENEM: 25 questões de todas as matérias, sorteadas do que sobra do banco (ENEM e UEA, incluindo as provas específicas), na proporção de uma prova inteira.
- **FUVEST 2020–2027 (1ª fase)**: transcrição do repositório [simulado-fuvest](https://github.com/RafaelPeixoto01/simulado-fuvest), com os gabaritos publicados pela FUVEST. Entram as seis provas da 1ª fase aplicadas entre 2020 e 2026 e os três simulados oficiais divulgados pela própria FUVEST (2026 e as duas edições de 2027), sempre identificados no rótulo da questão. Como a FUVEST não separa texto de apoio e comando, o enunciado é mantido inteiro, na ordem da prova.
- Os links de fonte de cada questão apontam para a página oficial do INEP, para a página indicada no caderno da UEA ou para a página de provas e gabaritos da FUVEST.
- Erros de transcrição das bases foram conferidos nas provas oficiais e corrigidos no gerador (alternativas C/73 do ENEM 2018, E/69 da UEA 2014, C/37 e E/39 do ENEM 2023, A/25 do ENEM 2010 e A/B/E da questão 137 do ENEM 2019, que trazia o expoente em LaTeX duplicado).

Para regenerar, clone as bases e rode:

```bash
git clone --depth 1 https://github.com/Alexsantossp71/desafio_enem.git /tmp/desafio_enem
git clone --depth 1 https://github.com/leandroab07/plataforma-enem-uerj.git /tmp/plataforma-enem-uerj
git clone --depth 1 https://github.com/codespearhead/vestibulares-banco-de-questoes.git /tmp/codespear
ENEM_JSON=/tmp/plataforma-enem-uerj/content/questoes_normalizadas/enem.json \
ENEM_MAP_GLOB='/tmp/plataforma-enem-uerj/docs/mapeamentos/enem_*.csv' \
ENEM_DETAILS_DIR=/tmp/desafio_enem/public \
UEA_DIR=/tmp/codespear/banco-de-questoes/UEA \
UEA_INDEX=/tmp/codespear/banco-de-questoes/indice_tematico_questoes.json \
python3 scripts/build-simulados.py

git clone --depth 1 https://github.com/RafaelPeixoto01/simulado-fuvest.git /tmp/simfuvest
pip install pyyaml
python3 scripts/build-fuvest-simulados.py   # acrescenta a FUVEST ao arquivo gerado
```

Os dois scripts são etapas: o segundo lê o `simulados-data.js` produzido pelo primeiro e apenas acrescenta a fatia da FUVEST, que é descartada e refeita a cada execução (rodar de novo é seguro). `--dry-run` mostra quantas questões sobraram por matéria sem gravar o arquivo.

## Executar localmente

Requer Python 3. Na raiz do projeto:

```bash
python -m http.server 4173 --bind 0.0.0.0
```

Abra `http://localhost:4173`. Após a primeira visita, o service worker armazena os arquivos necessários para uso offline. PWA e service worker requerem HTTPS ou localhost. Em uma atualização, o aplicativo pode recarregar uma vez para substituir uma versão antiga armazenada em cache.

## Testes

Validação estrutural do catálogo e das aulas (Node.js):

```bash
node --experimental-default-type=module tests/validate-lessons.mjs
node tests/validate-simulados.mjs
node tests/validate-curriculo.mjs
```

Para os testes de navegador, instale `puppeteer-core` e `@axe-core/puppeteer` como dependências locais e utilize um Chromium compatível. Em outro terminal, com o servidor acima em execução:

```bash
npm install --no-save --no-package-lock puppeteer-core @axe-core/puppeteer
CHROME_PATH=/caminho/para/chromium node tests/browser.mjs
CHROME_PATH=/caminho/para/chromium node tests/simulados.mjs
CHROME_PATH=/caminho/para/chromium node tests/accessibility.mjs
CHROME_PATH=/caminho/para/chromium node tests/upgrade.mjs
```

`TEST_URL` pode apontar os testes de navegador para outra URL. Os testes abrangem navegação, progresso legado, exercícios, resultado, busca, larguras de tela, offline e atualização de cache; `tests/simulados.mjs` percorre a lista, os filtros, uma prova completa, o resultado e o histórico dos simulados; o teste de acessibilidade executa verificações automáticas, que não substituem avaliação manual. `tests/validate-curriculo.mjs` confere a base curricular: 120 habilidades e 5 competências de redação, cobertura de 100% das habilidades pelas quatro áreas, nenhum tema sem ancoragem e cada subtópico derivado ligado a uma habilidade do próprio tema. `tests/validate-simulados.mjs` confere os 60 simulados, as 25 questões por prova, os 1.500 IDs únicos, o mix de matérias de cada área, as cinco alternativas, o gabarito e a fonte de cada item. A validação estrutural não substitui revisão pedagógica ou de gabaritos.
