# Site dos mods do Xande

Site estático, publicado pelo GitHub Pages a partir da pasta `docs/`.

- `mods.json`: nome, versão, data, link de download e histórico de cada mod. É o único lugar onde a versão aparece.
- `paginas/`: textos. `inicio.html` é a lista de mods; cada mod tem o seu `<id>.html`.
- `docs/estilo.css` e `docs/img/`: visual e imagens.

A cada versão publicada: edite `mods.json`, rode `node montar.js` e envie o resultado.
