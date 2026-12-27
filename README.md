# Site dos mods do Xande

Site estático, publicado pelo GitHub Pages a partir da pasta `docs/`, em https://mods.skydev.app.

- `mods.json`: nome, versão, data, link de download e histórico de cada mod. É o único lugar onde a versão aparece.
- `paginas/en/` e `paginas/pt/`: textos em inglês (na raiz do site) e em português (em `/pt/`). Mude sempre os dois.
- `docs/idioma.js`: escolhe o idioma pelo navegador e guarda a escolha do seletor. Também liga a contagem de visitas (Cloudflare Web Analytics, sem cookies).
- `docs/estilo.css` e `docs/img/`: visual e imagens.

A cada versão publicada: edite `mods.json`, rode `node montar.js` e envie o resultado.
