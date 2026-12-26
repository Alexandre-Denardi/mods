// Navegador em português abre em português; qualquer outro idioma abre em inglês. A escolha no seletor vale nas próximas visitas.
{
  const s = document.currentScript, CHAVE = "idioma";
  let escolha = null;
  try { escolha = localStorage.getItem(CHAVE); } catch {}
  if (escolha !== "en" && escolha !== "pt") escolha = null;
  const quer = escolha || (/^pt\b/i.test(navigator.language || "") ? "pt" : "en");
  if (quer !== s.dataset.idioma) location.replace(s.dataset[quer] + location.hash);
  addEventListener("click", (e) => {
    const a = e.target.closest?.("a[data-escolhe]");
    if (!a) return;
    try { localStorage.setItem(CHAVE, a.dataset.escolhe); } catch {}
    a.hash = location.hash;
  });
}
