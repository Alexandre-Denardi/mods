// Monta o site em docs/ a partir de mods.json e paginas/. Uso: node montar.js
// Nova versão: mude "versao" e "data" em mods.json, acrescente um item em "historico" e rode de novo.
// Mod novo: acrescente o mod em mods.json, crie paginas/<id>.html e a imagem docs/img/<id>.png.
const fs = require("fs"), path = require("path");
const at = (...p) => path.join(__dirname, ...p);
const { autor, mods } = JSON.parse(fs.readFileSync(at("mods.json"), "utf8"));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const dia = (d) => d.split("-").reverse().join("/");
const baixar = (m) => m.download ? `<a class="botao" href="${esc(m.download)}">Baixar no Nexus Mods</a>` : `<span class="botao espera">Em breve no Nexus Mods</span>`;
const fill = (text, v) => text.replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in v)) throw new Error("campo desconhecido: " + k); return v[k]; });
const write = (file, html) => { fs.mkdirSync(path.dirname(at("docs", file)), { recursive: true }); fs.writeFileSync(at("docs", file), html); console.log("docs/" + file); };

for (const m of mods) {
  if (m.historico[0].versao !== m.versao) throw new Error(`${m.id}: falta o historico da versao ${m.versao}`);
  write(`${m.id}/index.html`, fill(fs.readFileSync(at("paginas", m.id + ".html"), "utf8"), {
    nome: esc(m.nome), versao: esc(m.versao), data: dia(m.data), resumo: esc(m.resumo), autor: esc(autor), baixar: baixar(m),
    historico: m.historico.map((h) => `<h3>${esc(h.versao)} <small>${dia(h.data)}</small></h3><ul>${h.itens.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`).join("\n"),
  }));
}
write("index.html", fill(fs.readFileSync(at("paginas", "inicio.html"), "utf8"), {
  autor: esc(autor),
  mods: mods.map((m) => `<article class="mod"><a href="${m.id}/index.html"><img src="img/${m.id}.png" alt=""></a><div><h2><a href="${m.id}/index.html">${esc(m.nome)}</a></h2><p class="meta">${esc(m.jogo)}, versão ${esc(m.versao)}, ${dia(m.data)}</p><p>${esc(m.resumo)}</p><p class="acoes"><a class="botao" href="${m.id}/index.html">Ler a documentação</a></p></div></article>`).join("\n"),
}));
fs.writeFileSync(at("docs", ".nojekyll"), "");
