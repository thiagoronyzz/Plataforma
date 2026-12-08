# Trilha · Estudos

Aplicativo de estudos para ENEM e vestibulares, com catálogo de 10 matérias, 167 temas e 978 subtópicos. Não requer conta: as marcações e o histórico de simulados ficam no navegador do aparelho.

## Como está organizado

- **Matérias → tema → subtópico**: a página do tema reúne os subtópicos, a disponibilidade das aulas e as marcações de estudo. As aulas podem ser acessadas pela busca e pela página inicial.
- **Oito aulas publicadas**, todas no tema Fundamentos da Matemática, com explicações, exemplos, revisão e cinco exercícios comentados por aula. Os demais subtópicos são identificados como em preparação; não há conteúdo completo para todo o catálogo.
- **Simulado parcial por tema** quando há questões disponíveis: usa uma questão dos exercícios de cada subtópico publicado, informa quantos subtópicos estão cobertos e mostra nota proporcional de 0 a 10 e correção. Atualmente há um simulado parcial para Fundamentos da Matemática; não é uma nota TRI nem representa os subtópicos sem questões. As respostas de um simulado em andamento não são salvas.
- Marcações anteriores continuam usando a chave `trilha-enem-progress-v1`. O histórico anterior (`trilha-assessment-history-v1`) é preservado, mas não é exibido na nova interface; novos resultados usam `trilha-theme-results-v1`. As escolhas nos exercícios são mantidas enquanto a página estiver aberta, mas não após recarregar.
- O armazenamento local não sincroniza aparelhos e pode ser apagado pelos dados do navegador. Se o navegador recusar o salvamento, a interface apresenta um aviso.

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
```

Para os testes de navegador, instale `puppeteer-core` e `@axe-core/puppeteer` como dependências locais e utilize um Chromium compatível. Em outro terminal, com o servidor acima em execução:

```bash
npm install --no-save --no-package-lock puppeteer-core @axe-core/puppeteer
CHROME_PATH=/caminho/para/chromium node tests/browser.mjs
CHROME_PATH=/caminho/para/chromium node tests/accessibility.mjs
CHROME_PATH=/caminho/para/chromium node tests/upgrade.mjs
```

`TEST_URL` pode apontar os dois primeiros testes para outra URL. Os testes abrangem navegação, progresso legado, exercícios, resultado, busca, larguras de tela, offline e atualização de cache; o teste de acessibilidade executa verificações automáticas, que não substituem avaliação manual. A validação estrutural não substitui revisão pedagógica ou de gabaritos.
