# Trilha · ENEM 2027

Plataforma gratuita, responsiva e instalável, baseada no checklist ENEM 2027: 10 matérias, 167 temas e 978 subtópicos. As matérias organizam o catálogo; o estudo acontece em páginas dedicadas aos temas.

## Navegação

- **Estudos** abre o catálogo dos 167 temas; as matérias funcionam como filtros, não como páginas de aula.
- Cada tema tem uma página própria e compartilhável, com objetivos, roteiro de aprendizagem, subtópicos marcáveis, aplicação, conexões curriculares, visualização conceitual interativa e questões específicas quando disponíveis.
- **Checklist** permite acompanhar o programa completo e abrir a página de estudo de cada tema.
- Os visuais 3D são usados apenas quando ajudam a representar estruturas espaciais; os demais temas usam diagramas e linhas do tempo, com limites explicitados.
- O banco contém questões autorais com alternativas, feedback e resolução comentada em Matemática, Física, Química, Biologia, História e Geografia. Os simulados permitem escolher formato contextualizado ou avançado, registram resultados e exibem desempenho por tema; o histórico fica salvo neste aparelho.
- Cada subtópico tem acesso à aula relacionada selecionada para a matéria.

## Rodar localmente

Requer Python 3. Na raiz do projeto:

```bash
python -m http.server 4173 --bind 0.0.0.0
```

Abra `http://localhost:4173`. O service worker e a instalação PWA funcionam em contexto seguro (HTTPS ou `localhost`). O progresso fica salvo no armazenamento local do navegador.

## Instalação no celular

- Android/Chrome: use **Instalar app** no cabeçalho ou o menu do navegador.
- iPhone/iPad: abra no Safari, toque em **Compartilhar** e escolha **Adicionar à Tela de Início**.
- A aplicação, os dados, as páginas de estudo e as capas são armazenados em cache para acesso offline após a primeira visita. Aulas do YouTube precisam de internet.
