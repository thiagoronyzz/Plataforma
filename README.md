# Trilha · ENEM 2027

Uma plataforma de estudos gratuita, responsiva e instalável, organizada a partir do checklist ENEM 2027. São 10 matérias, 167 temas e 978 subtópicos, com capas ilustradas próprias para cada matéria. A marca da Trilha usa o mascote de tigre com capelo e livro fornecido para o projeto.

## Rodar localmente

Requer Python 3. Na raiz do projeto:

```bash
python -m http.server 4173 --bind 0.0.0.0
```

Abra `http://localhost:4173`. O service worker e a instalação PWA funcionam em contexto seguro (HTTPS ou `localhost`). O progresso fica salvo no armazenamento local do navegador.

## Instalação no celular

- Android/Chrome: use **Instalar app** no cabeçalho ou o menu do navegador.
- iPhone/iPad: abra no Safari, toque em **Compartilhar** e escolha **Adicionar à Tela de Início**.
- A aplicação shell, os temas e os dados são armazenados em cache para acesso offline após a primeira visita. Aulas externas do YouTube precisam de internet.

## Aulas

Cada subtópico tem um botão **Assistir aula** que abre um player de vídeo incorporado, com opção de abrir o vídeo original no YouTube. O catálogo é composto por vídeos reais pesquisados em resultados do YouTube e seleciona aulas específicas quando há correspondência de tema; em outros casos, indica uma revisão geral da matéria. A disponibilidade de incorporação depende das configurações do canal.
