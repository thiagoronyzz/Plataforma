# Trilha · ENEM 2027

Plataforma de estudos para ENEM e vestibulares. O catálogo existente contém 10 matérias, 167 temas e 978 subtópicos organizados do básico ao avançado. O progresso do checklist é salvo no navegador, sem conta.

## Estado desta etapa

- Nova navegação por matéria → tema → subtópico e nova identidade visual, pensada para leitura e uso no celular.
- Oito aulas publicadas em **Matemática → Fundamentos da Matemática**: Sistema de Numeração Decimal; Operações Fundamentais; Números Decimais e Operações; Conjuntos Numéricos; Números Negativos e Operações com Inteiros; Critérios de Divisibilidade; Múltiplos e Divisores; MMC e MDC. Cada uma conta com explicação própria, exemplos, revisão e cinco questões autorais com correção comentada. Elas também podem ser acessadas diretamente na página inicial e pelos resultados de busca.
- Os demais subtópicos estão sinalizados como **em preparação**. Não há aula, revisão ou exercícios completos para todos eles ainda.
- O simulado por tema está previsto, mas indisponível enquanto não houver questões suficientes e específicas do tema. A nota planejada é a proporção de acertos multiplicada por 10; não é TRI. O histórico anterior continua guardado no navegador, mas ainda não está exposto na nova interface.
- A estrutura e as marcações do checklist existentes foram preservadas. Marcar um subtópico como estudado é uma ação manual e não significa que sua nova aula já esteja publicada.

## Rodar localmente

Requer Python 3. Na raiz do projeto:

```bash
python -m http.server 4173 --bind 0.0.0.0
```

Abra `http://localhost:4173`. A instalação PWA e o service worker funcionam em contexto seguro (HTTPS ou `localhost`). Após a primeira visita e instalação do cache, os arquivos da aplicação e das aulas publicadas podem ser acessados offline. Os dados locais podem ser perdidos se o armazenamento do navegador for apagado; eles não são sincronizados entre dispositivos.

## Verificar o conteúdo

Com Node.js, execute `node --experimental-default-type=module tests/validate-lessons.mjs`. O teste verifica a correspondência das aulas com o catálogo, a presença de seções e a estrutura das questões; ele **não substitui** uma revisão pedagógica ou de gabarito.

## Próximas etapas

Produzir e revisar aulas específicas por subtópico, com representações adequadas a cada assunto; ampliar o banco de questões e publicar simulados por tema com notas e histórico; e ampliar os testes da interface em diferentes aparelhos. A produção deve priorizar precisão e profundidade, sem preencher o catálogo com textos genéricos.
