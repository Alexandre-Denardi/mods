// Monta o site em docs/ a partir de mods.json e paginas/. Uso: node montar.js
// Inglês fica na raiz, português em /pt/. As duas versões usam os mesmos ids de seção, para a troca de idioma manter o lugar.
// Nova versão: mude "versao" e "data" em mods.json, acrescente um item em "historico" e rode de novo.
// Mod novo: acrescente o mod em mods.json, crie paginas/en/<id>.html, paginas/pt/<id>.html e a imagem docs/img/<id>.png.
const fs = require("fs"), path = require("path");
const at = (...p) => path.join(__dirname, ...p);
const { autor, site, mods } = JSON.parse(fs.readFileSync(at("mods.json"), "utf8"));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const MES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const IDIOMAS = {
  en: { html: "en", pasta: "", baixar: "Download on Nexus Mods", breve: "Coming soon on Nexus Mods", ler: "Read the guide", versao: "version", rotulo: "Language", dia: (d) => { const [a, m, x] = d.split("-"); return `${MES[m - 1]} ${+x}, ${a}`; } },
  pt: { html: "pt-BR", pasta: "pt/", baixar: "Baixar no Nexus Mods", breve: "Em breve no Nexus Mods", ler: "Ler a documentação", versao: "versão", rotulo: "Idioma", dia: (d) => d.split("-").reverse().join("/") },
};
const fill = (text, v) => text.replace(/\{\{(\w+)\}\}/g, (_, k) => { if (!(k in v)) throw new Error("campo desconhecido: " + k); return v[k]; });
const write = (file, html) => { fs.mkdirSync(path.dirname(at("docs", file)), { recursive: true }); fs.writeFileSync(at("docs", file), html); console.log("docs/" + file); };

// pagina: "" para a lista de mods, "dirttrain/" para um mod
function pagina(lang, modelo, pagina, v) {
  const t = IDIOMAS[lang], raiz = "../".repeat((t.pasta + pagina).split("/").length - 1);
  const url = (l) => `${site}/${IDIOMAS[l].pasta}${pagina}`, para = (l) => `${raiz}${IDIOMAS[l].pasta}${pagina}index.html`;
  const cabeca = `<link rel="canonical" href="${url(lang)}">
<link rel="alternate" hreflang="en" href="${url("en")}">
<link rel="alternate" hreflang="pt" href="${url("pt")}">
<link rel="alternate" hreflang="x-default" href="${url("en")}">
<meta property="og:title" content="${v.titulo}">
<meta property="og:description" content="${v.resumo}">
<meta property="og:image" content="${site}/img/${v.imagem}.png">
<script src="${raiz}idioma.js" data-idioma="${lang}" data-en="${para("en")}" data-pt="${para("pt")}"></script>
<link rel="stylesheet" href="${raiz}estilo.css">`;
  const seletor = `<div class="idiomas" role="group" aria-label="${t.rotulo}">${[["en", "English"], ["pt", "Português"]].map(([l, nome]) => `<a href="${para(l)}" lang="${IDIOMAS[l].html}" hreflang="${IDIOMAS[l].html}" data-escolhe="${l}"${l === lang ? ' aria-current="true"' : ""}>${nome}</a>`).join("")}</div>`;
  write(`${t.pasta}${pagina}index.html`, fill(fs.readFileSync(at("paginas", lang, modelo + ".html"), "utf8"), { ...v, autor: esc(autor), raiz, cabeca, seletor }));
}

for (const lang of Object.keys(IDIOMAS)) {
  const t = IDIOMAS[lang];
  for (const m of mods) {
    if (m.historico[0].versao !== m.versao) throw new Error(`${m.id}: falta o historico da versao ${m.versao}`);
    pagina(lang, m.id, m.id + "/", {
      titulo: esc(m.nome), imagem: m.id, nome: esc(m.nome), versao: esc(m.versao), data: t.dia(m.data), resumo: esc(m.resumo[lang]),
      baixar: m.download ? `<a class="botao" href="${esc(m.download)}">${t.baixar}</a>` : `<span class="botao espera">${t.breve}</span>`,
      historico: m.historico.map((h) => `<h3>${esc(h.versao)} <small>${t.dia(h.data)}</small></h3><ul>${h.itens[lang].map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`).join("\n"),
    });
  }
  const raiz = lang === "en" ? "" : "../";
  pagina(lang, "inicio", "", {
    titulo: lang === "en" ? `${esc(autor)}'s mods` : `Mods do ${esc(autor)}`, imagem: mods[0].id, resumo: esc(mods[0].resumo[lang]),
    mods: mods.map((m) => `<article class="mod"><a href="${m.id}/index.html" tabindex="-1" aria-hidden="true"><img src="${raiz}img/${m.id}.png" alt=""></a><div><h2><a href="${m.id}/index.html">${esc(m.nome)}</a></h2><p class="meta">${esc(m.jogo)}, ${t.versao} ${esc(m.versao)}, ${t.dia(m.data)}</p><p>${esc(m.resumo[lang])}</p><p class="acoes"><a class="botao" href="${m.id}/index.html">${t.ler}</a></p></div></article>`).join("\n"),
  });
}
fs.writeFileSync(at("docs", ".nojekyll"), "");
fs.writeFileSync(at("docs", "CNAME"), new URL(site).host + "\n");
