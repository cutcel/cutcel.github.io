# cutcel — portfólio de edição de vídeos

Site estático (HTML, CSS e JS puros), sem build e sem dependências.

## Arquivos
- `index.html`: textos, nome, contato
- `style.css`: cores e layout (as cores ficam no topo, em `:root`)
- `script.js`: lista de vídeos do YouTube

## Adicionar vídeos
Abra `script.js` e troque `COLE_O_ID_AQUI` pelo código do vídeo (em `youtube.com/watch?v=abc123`, o código é `abc123`).
O vídeo precisa estar público ou não listado, com incorporação permitida.

## Publicar no GitHub Pages
1. Crie um repositório e envie estes arquivos na raiz.
2. Em Settings > Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)`.
3. O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`.
