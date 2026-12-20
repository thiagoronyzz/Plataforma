# Fontes, créditos e independência

## Independência

Este projeto (Trilha · Estudos) é independente. Não tem vínculo, patrocínio, representação ou aprovação de cursos preparatórios,
professores, plataformas de ensino, editoras ou do INEP/MEC. Nomes de terceiros, quando aparecem, são usados apenas para
contextualizar o exame ou o tema tratado.

## Conteúdo das aulas

Os textos das aulas, exercícios, explicações e exemplos resolvidos são autorais, escritos especificamente para esta aplicação.
Não reproduzem trechos de apostilas, PDFs, videoaulas, cursos ou livros de terceiros.

## Organização do catálogo

### Origem da lista inicial

A primeira versão da lista de subtópicos foi levantada a partir de um checklist de estudos de terceiro, usado **apenas como
referência factual** de quais assuntos o exame costuma cobrar. Nada foi copiado desse material: não há texto, aula,
exercício, imagem, logo ou diagramação de terceiros no repositório, e o arquivo original não é distribuído nem hospedado aqui.

O que foi feito depois, e é o que está no ar:

- os subtópicos foram **reagrupados** em unidades temáticas próprias, com ordem, nomes de temas e descrições reescritos;
- cada tema foi **ancorado** em competências e habilidades da matriz oficial do Enem (`curriculo.js`);
- subtópicos acrescentados depois da lista inicial estão registrados em `derivados`, com a habilidade que os exige e o
  objeto de conhecimento correspondente;
- as aulas, exercícios e simulados autorais foram escritos para esta aplicação.

Títulos curtos de conteúdo programático ("MMC e MDC", "Lei de Ohm") são informação factual e não expressão protegida; a
seleção, a divisão, a ordem e a redação das descrições são produções próprias. O catálogo tem hoje 63 temas e 1.042
subtópicos.

### Referências curriculares

- Matriz de Referência do Enem, publicada pelo INEP (documento oficial, fora da proteção autoral — Lei 9.610/1998, art. 8º, IV,
  e com reprodução expressamente autorizada pelo próprio documento);
- campos de conhecimento e habilidades da BNCC do Ensino Médio e currículos estaduais;
- provas e gabaritos oficiais de edições anteriores do Enem, para os itens de simulado.

## Banco de simulados

O banco (`simulados-data.js`) reúne **1.500 questões de provas oficiais**, mantidas na íntegra e com a fonte em cada item:

| Prova | Questões | Período |
| --- | --- | --- |
| ENEM | 947 | 2009–2023 |
| UEA (Universidade do Estado do Amazonas) — Prova Geral e Prova Específica | 303 | 2013–2026 |
| FUVEST (1ª fase e simulados oficiais) | 250 | 2020–2027 |

Cada questão guarda prova, ano, número, área e link para a página oficial de provas e gabaritos. As questões **não** foram
escritas por este projeto — os enunciados, alternativas, gabaritos e textos de apoio pertencem aos respectivos exames.

Pontos de atenção registrados de forma transparente:

- muitas questões trazem **textos de apoio de terceiros** (trechos de livros, artigos, reportagens, letras, poemas, cartuns),
  citados pelo próprio exame; a atribuição original é preservada no item;
- as provas do ENEM são documentos oficiais de uma autarquia federal, e o uso educacional com citação é a prática corrente;
- a prova da UEA é de uma universidade estadual e **não** tem licença de reuso declarada — é o item de maior atenção do
  acervo;
- as provas e os simulados da FUVEST são publicados pela própria fundação em fuvest.br, com gabarito oficial; a plataforma
  mantém o rótulo de origem de cada item (prova de 1ª fase ou simulado oficial de 2026/2027);
- nenhuma imagem de prova é redistribuída: o banco guarda apenas o texto;
- os **simulados gerais** usam a sobra do acervo em uma prova de 25 questões, sem área única; a seleção também
  descarta todo item com imagem;
- por causa disso, itens cuja resolução dependia de uma imagem ou de um texto de apoio que não existe nas
  bases transcritas foram **substituídos** por outra questão oficial completa da mesma área — nunca
  reescritos nem completados com texto autoral. A lista com o motivo de cada troca está em
  `scripts/build-simulados.py` (`INCOMPLETE_IDS`). O mesmo critério vale para a FUVEST: como o banco não
  exibe figuras, os itens da 1ª fase que dependem de figura no enunciado, no texto de apoio ou em alguma
  alternativa ficam de fora — 323 itens do enunciado, 34 de texto de apoio e 14 de alternativa em 790.

O uso pretendido é educacional e não comercial. Pedidos de titular de direitos são atendidos com prioridade, incluindo a
remoção do item (ver "Correções, créditos e remoção").

## Imagens e identidade visual

As capas das dez matérias e a marca do projeto foram produzidas para esta aplicação, sem fotos, logotipos ou identidade
visual de professores, cursos ou editoras. Não há marcas de terceiros nas imagens e nenhum rosto identificável.

## O que este projeto não faz

- Não hospeda, distribui ou vende PDFs, checklists, apostilas ou materiais de terceiros.
- Não usa logotipos, marcas, fotos ou identidade visual de professores ou cursos.
- Não afirma endosso, parceria ou origem oficial de qualquer material de terceiros.

## Marcas

Marcas, nomes comerciais e títulos citados pertencem aos seus respectivos titulares. A menção tem finalidade informativa e
não implica associação.

## Correções, créditos e remoção

Se você é titular de direitos e identifica conteúdo que deveria ser creditado, licenciado ou removido, abra uma issue no
repositório ou entre em contato pelo próprio GitHub. Pedidos de remoção são tratados com prioridade.

## Aviso

Este documento é uma declaração de práticas editoriais do projeto e não constitui parecer jurídico. Para uso comercial em
larga escala, recomenda-se revisão por advogado especializado em propriedade intelectual.

## Reorganização do catálogo

Em dezembro de 2026 o catálogo foi reorganizado em unidades temáticas derivadas da matriz de referência do ENEM e da BNCC,
substituindo a divisão anterior. Em seguida, a lista passou a ser ancorada nas competências e habilidades oficiais: cada tema
declara as habilidades que desenvolve, em `curriculo.js`, e dois temas de Linguagens foram criados para cobrir habilidades
que o catálogo ainda não atendia (língua estrangeira moderna e linguagem corporal). O catálogo chegou a 63 temas e 1.042 subtópicos: os 978 objetos de conhecimento da
lista inicial preservados, mais 14 subtópicos dos dois temas novos e 50 subtópicos derivados registrados em `derivados`.

As competências e habilidades transcritas em `curriculo.js` vêm de INEP. *Matrizes de Referência*. Brasília-DF: Inep/MEC,
2026, documento que autoriza reprodução total ou parcial desde que citada a fonte. A citação aparece no arquivo e na
interface, junto de cada tema, e os textos são reproduzidos sem alteração de sentido.

Links antigos continuam funcionando: `compat-alias.js` mapeia nomes de temas anteriores para os atuais, e o progresso salvo
é migrado automaticamente no primeiro acesso após a atualização.
