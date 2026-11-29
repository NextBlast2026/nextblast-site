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
      const corpo = ["Nome: " + d.nome, "Empresa: " + (d.empresa || ""), "Cargo: " + (d.cargo || ""), "E-mail: " + d.email, "WhatsApp: " + (d.whatsapp || ""), "", d.mensagem || ""].join("\n");
      location.href = "mailto:contato@nextblast.com.br?subject=" + encodeURIComponent("Demonstração NextBlast") + "&body=" + encodeURIComponent(corpo);
      diz("Abrimos o seu e-mail com os dados preenchidos. É só enviar.", "certo"); btn.disabled = false; return;
    }
    const corpo = new URLSearchParams();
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
