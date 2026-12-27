// Navegador em português abre em português; qualquer outro idioma abre em inglês. A escolha no seletor vale nas próximas visitas.
{
  const s = document.currentScript, CHAVE = "idioma", ORIGEM = "origem";
  let escolha = null;
  try { escolha = localStorage.getItem(CHAVE); } catch {}
  if (escolha !== "en" && escolha !== "pt") escolha = null;
  const quer = escolha || (/^pt\b/i.test(navigator.language || "") ? "pt" : "en");
  if (quer !== s.dataset.idioma) {
    try { sessionStorage.setItem(ORIGEM, document.referrer); } catch {}
    location.replace(s.dataset[quer] + location.search + location.hash);
  } else {
    // A troca automática de idioma esconderia de onde a pessoa veio: devolve a origem para a contagem de visitas.
    try {
      const origem = sessionStorage.getItem(ORIGEM);
      sessionStorage.removeItem(ORIGEM);
      if (origem !== null) Object.defineProperty(document, "referrer", { value: origem, configurable: true });
    } catch {}
    // Cloudflare Web Analytics, sem cookies. Só conta a página em que a pessoa fica, e só no site publicado.
    if (location.hostname === "mods.skydev.app") {
      const c = document.createElement("script");
      c.type = "module";
      c.src = "https://static.cloudflareinsights.com/beacon.min.js";
      c.dataset.cfBeacon = '{"token": "679dae6de0d149ec997fac596cc06516"}';
      document.head.append(c);
    }
  }
  addEventListener("click", (e) => {
    const a = e.target.closest?.("a[data-escolhe]");
    if (!a) return;
    try { localStorage.setItem(CHAVE, a.dataset.escolhe); } catch {}
    a.hash = location.hash;
  });
}
