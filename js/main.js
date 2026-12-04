/* =========================================================
   Respeito em Rede — scripts do site
   Navegação responsiva (menu móvel) — sem dependências externas
   ========================================================= */
(function () {
  "use strict";

  // Proteção contra enquadramento malicioso (clickjacking).
  // O GitHub Pages não permite enviar X-Frame-Options, então usamos
  // um frame-buster: se a página estiver dentro de um iframe, ela
  // força a navegação do topo para fora do quadro.
  try {
    if (window.top !== window.self) {
      window.top.location.replace(window.self.location.href);
    }
  } catch (err) {
    // Referência cross-origin: tenta navegar direto pelo construtor.
    try {
      window.top.location = window.self.location;
    } catch (err2) {
      /* sem ação possível — a página continua segura, apenas emoldurada */
    }
  }

  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("menu-principal");

  if (toggle && menu) {
    // Abre/fecha o menu móvel
    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggle.setAttribute(
        "aria-label",
        isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"
      );
    });

    // Fecha o menu ao escolher um link
    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Abrir menu de navegação");
      }
    });

    // Fecha o menu ao pressionar Esc
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });

    // Fecha o menu ao redimensionar para desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 760 && menu.classList.contains("open")) {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Ano atual no rodapé
  var year = document.getElementById("ano-atual");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
