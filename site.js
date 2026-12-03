/* Formulário de demonstração.
   Envia as respostas para um Formulário Google (respostas numa planilha + aviso por e-mail).
   Para ativar: preencha FORM.acao e os códigos entry.* de cada campo (veja LEIA-ME.md).
   Enquanto FORM.acao estiver vazio, o botão abre o e-mail com os dados preenchidos. */
const FORM = {
  acao: "https:/" + "/docs.google.com/forms/d/e/1FAIpQLSf_y2Q3uZaYNv-8u8tccN92PTpfaoB-9wBAX6DZmUz6EMAzuQ/formResponse",
  campos: { nome: "entry.1080579344", empresa: "entry.10048672", cargo: "entry.1032928049", email: "entry.1010808816", whatsapp: "entry.1874145714", mensagem: "entry.392907992" }
};

(function () {
  const f = document.getElementById("form"), msg = document.getElementById("msg");
  if (!f) return;
  const diz = (t, c) => { msg.textContent = t; msg.className = "msg full " + (c || ""); };
  f.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    const d = Object.fromEntries(new FormData(f).entries());
    if (d.site) return;
    if (!d.nome || !d.nome.trim()) { diz("Informe seu nome.", "erro"); f.nome.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || "")) { diz("Informe um e-mail válido.", "erro"); f.email.focus(); return; }
    if (!f.aceite.checked) { diz("Marque a concordância com a Política de Privacidade.", "erro"); return; }
    const btn = f.querySelector("button"); btn.disabled = true;
    if (!FORM.acao) {
      const corpo = ["Prefere: " + (d.prefere || ""), "Nome: " + d.nome, "Empresa: " + (d.empresa || ""), "Cargo: " + (d.cargo || ""), "E-mail: " + d.email, "WhatsApp: " + (d.whatsapp || ""), "", d.mensagem || ""].join("\n");
      location.href = "mailto:contato@nextblast.com.br?subject=" + encodeURIComponent("Avaliação NextBlast") + "&body=" + encodeURIComponent(corpo);
      diz("Abrimos o seu e-mail com os dados preenchidos. É só enviar.", "certo"); btn.disabled = false; return;
    }
    const corpo = new URLSearchParams();
    d.mensagem = "[Prefere: " + (d.prefere || "Link de avaliação") + "] " + (d.mensagem || "");
    for (const [k, id] of Object.entries(FORM.campos)) if (id) corpo.append(id, (d[k] || "").trim());
    diz("Enviando…");
    try {
      await fetch(FORM.acao, { method: "POST", mode: "no-cors", body: corpo });
      f.reset(); diz("Recebemos seu pedido! Vamos responder em breve pelo e-mail informado.", "certo");
    } catch (e) {
      diz("Não foi possível enviar agora. Escreva para contato@nextblast.com.br.", "erro");
    }
    btn.disabled = false;
  });
})();

/* Ampliar imagens: clique num recurso (ou na imagem do topo) para ver em tela cheia */
(function () {
  const dlg = document.getElementById("zoom"); if (!dlg || !dlg.showModal) return;
  const zi = document.getElementById("zImg"), zc = document.getElementById("zCap");
  const itens = [...document.querySelectorAll(".hero-img img, .card img")].map(img => {
    const card = img.closest(".card"), h = card && card.querySelector("h3");
    return { el: card || img, img, cap: (h ? h.textContent + ": " : "") + img.alt };
  });
  let i = 0;
  const mostra = k => { i = (k + itens.length) % itens.length; zi.src = itens[i].img.currentSrc || itens[i].img.src; zi.alt = itens[i].img.alt; zc.textContent = itens[i].cap; };
  itens.forEach((it, k) => {
    it.el.classList.add("ampliavel"); it.el.tabIndex = 0; it.el.setAttribute("role", "button");
    it.el.setAttribute("aria-label", "Ampliar imagem: " + it.cap);
    const abre = () => { mostra(k); dlg.showModal(); };
    it.el.addEventListener("click", abre);
    it.el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abre(); } });
  });
  dlg.querySelector(".z-fecha").addEventListener("click", () => dlg.close());
  dlg.querySelector(".z-ant").addEventListener("click", () => mostra(i - 1));
  dlg.querySelector(".z-prox").addEventListener("click", () => mostra(i + 1));
  dlg.addEventListener("click", e => { if (e.target === dlg || e.target.tagName === "FIGURE") dlg.close(); });
  dlg.addEventListener("keydown", e => { if (e.key === "ArrowLeft") mostra(i - 1); if (e.key === "ArrowRight") mostra(i + 1); });
})();
