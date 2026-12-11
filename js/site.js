// Heitor Ferreira Advogado: pequenos comportamentos da página, sem bibliotecas.
(function () {
  var NUMERO = "5531975016758";
  var BASE = "Olá, Dr. Heitor. Vim pelo site";

  // Links "Falar sobre isso": mensagem do WhatsApp já com o tema
  document.querySelectorAll("[data-tema]").forEach(function (a) {
    var texto = BASE + " e quero falar sobre " + a.getAttribute("data-tema") + ".";
    a.href = "https://wa.me/" + NUMERO + "?text=" + encodeURIComponent(texto);
  });

  // Tamanho da letra: três níveis, guardado no aparelho
  var corpo = document.body;
  var nivel = 0;
  try { nivel = parseInt(localStorage.getItem("letra") || "0", 10) || 0; } catch (e) {}
  var menor = document.querySelector("[data-letra='menos']");
  var maior = document.querySelector("[data-letra='mais']");
  function aplicar() {
    corpo.classList.remove("letra-1", "letra-2");
    if (nivel > 0) corpo.classList.add("letra-" + nivel);
    if (menor) menor.disabled = nivel === 0;
    if (maior) maior.disabled = nivel === 2;
    try { localStorage.setItem("letra", String(nivel)); } catch (e) {}
  }
  if (menor) menor.addEventListener("click", function () { nivel = Math.max(0, nivel - 1); aplicar(); });
  if (maior) maior.addEventListener("click", function () { nivel = Math.min(2, nivel + 1); aplicar(); });
  aplicar();

  // Topo sólido e botão flutuante depois da abertura
  var topo = document.querySelector(".topo");
  var flutuante = document.querySelector(".whatsapp-flutuante");
  function rolar() {
    var y = window.scrollY;
    if (topo) topo.classList.toggle("rolado", y > 24);
    if (flutuante) flutuante.classList.toggle("visivel", y > window.innerHeight * 0.7);
  }
  window.addEventListener("scroll", rolar, { passive: true });
  rolar();
})();
