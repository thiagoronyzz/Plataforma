# Trilha · ENEM 2027

Plataforma de estudos gratuita, responsiva e sem cadastro. O conteúdo está organizado em 10 matérias, temas e subtópicos, seguindo o checklist ENEM 2027 enviado nesta conversa.

## Rodar localmente

Requer Python 3. Na raiz do projeto:

```bash
python -m http.server 4173 --bind 0.0.0.0
```

Abra `http://localhost:4173`. O progresso fica salvo no `localStorage` do navegador/dispositivo.

## O que já funciona

- Navegação por área do conhecimento, matéria e tema.
- Busca por matéria, tema ou subtópico.
- Checkboxes de estudo e indicadores de progresso, salvos localmente.
- Links de busca no YouTube para cada subtópico, com a matéria e o termo "videoaula professor ENEM". Eles abrem resultados de pesquisa para que a pessoa escolha a aula mais adequada; não apontam para um vídeo específico.
- Layout adaptado para celular, tablet e desktop.

Os tópicos vêm do checklist fornecido. A plataforma não hospeda nem vende videoaulas; a busca abre o YouTube.
