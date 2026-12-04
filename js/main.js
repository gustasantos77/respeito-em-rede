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

  /* =========================================================
     Formulário de recados
     Validação no navegador + envio via AJAX para o FormSubmit.
     O visitante não sai da página; o retorno aparece em
     aria-live. Sem JavaScript, o form faz POST tradicional
     (é para isso que a action aponta).
     ========================================================= */
  var formRecado = document.getElementById("form-recado");

  if (formRecado && window.fetch) {
    var campoTexto = document.getElementById("recado-texto");
    var campoNome = document.getElementById("recado-nome");
    var campoHp = document.getElementById("recado-hp");
    var statusEl = document.getElementById("form-status");
    var btnEnviar = formRecado.querySelector('button[type="submit"]');
    var origem = formRecado.getAttribute("action") || "";

    function mostrarStatus(tipo, texto) {
      statusEl.hidden = false;
      statusEl.className = "form-status " + tipo;
      statusEl.textContent = texto;
    }

    formRecado.addEventListener("submit", function (event) {
      // Evita o POST tradicional quando há JS: o envio é via
      // AJAX, para o visitante não ser levado para fora do site.
      event.preventDefault();

      // Robôs preenchem o campo oculto — descarta em silêncio
      if (campoHp && campoHp.value.trim() !== "") {
        return;
      }

      var texto = campoTexto.value.trim();
      var nome = campoNome.value.trim();

      campoTexto.removeAttribute("aria-invalid");
      campoNome.removeAttribute("aria-invalid");

      if (texto.length < 10) {
        campoTexto.setAttribute("aria-invalid", "true");
        mostrarStatus("erro", "Escreva um recado com pelo menos 10 caracteres antes de enviar.");
        campoTexto.focus();
        return;
      }

      if (nome.length > 40) {
        campoNome.setAttribute("aria-invalid", "true");
        mostrarStatus("erro", "O nome pode ter no máximo 40 caracteres.");
        campoNome.focus();
        return;
      }

      if (!origem) {
        mostrarStatus("erro", "Não foi possível enviar agora. Tente novamente em instantes.");
        return;
      }

      if (btnEnviar) {
        btnEnviar.disabled = true;
        btnEnviar.textContent = "Enviando…";
      }

      var dados = new URLSearchParams();
      dados.append("_subject", "Novo recado no site Respeito em Rede");
      dados.append("_captcha", "false");
      dados.append("_honey", "");
      dados.append("nome", nome || "anônimo");
      dados.append("mensagem", texto);

      fetch(origem, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Accept: "application/json"
        },
        body: dados.toString()
      })
        .then(function (resposta) {
          if (!resposta.ok) {
            // Erro do servidor do FormSubmit (500 etc.) — não é
            // problema de conexão do visitante.
            mostrarStatus(
              "erro",
              "O serviço de envio está instável neste momento. " +
                "Aguarde alguns segundos e tente novamente."
            );
            throw new Error("HTTP " + resposta.status);
          }
          return resposta.json();
        })
        .then(function (json) {
          // O FormSubmit devolve success: "true" ou "false"
          if (json && (json.success === "true" || json.success === true)) {
            mostrarStatus(
              "ok",
              "Recado enviado! Ele será lido e publicado no mural após aprovação. Obrigado por participar."
            );
            formRecado.reset();
          } else {
            var motivo = (json && json.message) || "Não foi possível enviar.";
            mostrarStatus("erro", "Não foi possível enviar: " + motivo);
          }
        })
        .catch(function (erro) {
          // Erro de rede de verdade (sem internet, DNS, bloqueio)
          if (erro && erro.message && erro.message.indexOf("HTTP ") === 0) {
            return; // já mostrado no bloco acima
          }
          mostrarStatus(
            "erro",
            "Falha no envio. Verifique sua conexão e tente novamente."
          );
        })
        .then(function () {
          if (btnEnviar) {
            btnEnviar.disabled = false;
            btnEnviar.textContent = "Enviar recado";
          }
        });
    });

    // Remove o aviso de erro assim que a pessoa volta a digitar
    campoTexto.addEventListener("input", function () {
      campoTexto.removeAttribute("aria-invalid");
      if (statusEl && !statusEl.hidden && statusEl.classList.contains("erro")) {
        statusEl.hidden = true;
      }
    });
  }

  /* =========================================================
     Números de telefone (links tel:)
     Em celular o navegador abre o discador nativo.
     No computador não há discador — por isso abrimos um
     painel com o número do serviço e a opção de copiar.
     ========================================================= */
  var linksTel = document.querySelectorAll('a[href^="tel:"]');

  if (linksTel.length) {
    // Heurística para detectar aparelho com discador
    var ehCelular =
      /Android|iPhone|iPad|iPod|Windows Phone|IEMobile|Opera Mini/i.test(
        navigator.userAgent
      ) ||
      (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent));

    if (!ehCelular) {
      var SERVICOS = {
        "190": "Polícia Militar — Emergência",
        "192": "SAMU — Urgência médica",
        "100": "Ligue 100 — Direitos Humanos",
        "180": "Central de Atendimento à Mulher"
      };

      var overlay = null;
      var elServico = null;
      var elNumero = null;
      var elCopiar = null;
      var elFechar = null;
      var gatilho = null;

      function montarPainel() {
        if (overlay) {
          return;
        }

        overlay = document.createElement("div");
        overlay.className = "tel-overlay";
        overlay.hidden = true;

        var caixa = document.createElement("div");
        caixa.className = "tel-painel";
        caixa.setAttribute("role", "dialog");
        caixa.setAttribute("aria-modal", "true");
        caixa.setAttribute("aria-labelledby", "tel-titulo");

        elServico = document.createElement("span");
        elServico.className = "tel-servico";
        elServico.id = "tel-titulo";

        elNumero = document.createElement("strong");
        elNumero.className = "tel-numero";

        var aviso = document.createElement("p");
        aviso.className = "tel-aviso";
        aviso.textContent =
          "Este número é feito para celular. Anote ou copie " +
          "e ligue de qualquer telefone.";

        var acoes = document.createElement("div");
        acoes.className = "tel-acoes";

        elCopiar = document.createElement("button");
        elCopiar.type = "button";
        elCopiar.className = "btn btn-primary";
        elCopiar.textContent = "Copiar número";

        elFechar = document.createElement("button");
        elFechar.type = "button";
        elFechar.className = "btn btn-outline";
        elFechar.textContent = "Fechar";

        acoes.appendChild(elCopiar);
        acoes.appendChild(elFechar);
        caixa.appendChild(elServico);
        caixa.appendChild(elNumero);
        caixa.appendChild(aviso);
        caixa.appendChild(acoes);
        overlay.appendChild(caixa);
        document.body.appendChild(overlay);

        // Fechar clicando fora da caixa
        overlay.addEventListener("click", function (event) {
          if (event.target === overlay) {
            fecharPainel();
          }
        });

        elFechar.addEventListener("click", fecharPainel);
        elCopiar.addEventListener("click", copiarNumero);

        // Esc fecha e Tab fica preso dentro do painel
        overlay.addEventListener("keydown", function (event) {
          if (event.key === "Escape") {
            event.preventDefault();
            fecharPainel();
            return;
          }
          if (event.key === "Tab") {
            var focaveis = caixa.querySelectorAll("button");
            if (!focaveis.length) {
              return;
            }
            var primeiro = focaveis[0];
            var ultimo = focaveis[focaveis.length - 1];
            if (event.shiftKey && document.activeElement === primeiro) {
              event.preventDefault();
              ultimo.focus();
            } else if (!event.shiftKey && document.activeElement === ultimo) {
              event.preventDefault();
              primeiro.focus();
            }
          }
        });
      }

      function abrirPainel(link) {
        montarPainel();

        var href = link.getAttribute("href") || "";
        var numero = href.replace(/^tel:/, "").trim();
        var textoLink = (link.textContent || "").trim();

        elNumero.textContent = numero;
        elServico.textContent =
          SERVICOS[numero] || textoLink || "Número para ligar";
        elCopiar.textContent = "Copiar número";

        gatilho = link;
        overlay.hidden = false;
        document.body.classList.add("painel-tel-aberto");
        elCopiar.focus();
      }

      function fecharPainel() {
        if (!overlay || overlay.hidden) {
          return;
        }
        overlay.hidden = true;
        document.body.classList.remove("painel-tel-aberto");
        if (gatilho) {
          gatilho.focus();
          gatilho = null;
        }
      }

      function copiarNumero() {
        var texto = elNumero.textContent;

        function sucesso() {
          elCopiar.textContent = "Número copiado!";
          window.setTimeout(function () {
            elCopiar.textContent = "Copiar número";
          }, 2000);
        }

        function porSelecao() {
          // Sem permissão de área de transferência: seleciona
          // o número para o usuário copiar com Ctrl+C
          try {
            var seletor = window.getSelection();
            var faixa = document.createRange();
            faixa.selectNodeContents(elNumero);
            seletor.removeAllRanges();
            seletor.addRange(faixa);
            elCopiar.textContent = "Número selecionado — Ctrl+C";
          } catch (err) {
            elCopiar.textContent = texto;
          }
        }

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(texto).then(sucesso, porSelecao);
        } else {
          porSelecao();
        }
      }

      Array.prototype.forEach.call(linksTel, function (link) {
        link.addEventListener("click", function (event) {
          event.preventDefault();
          abrirPainel(link);
        });
      });
    }
  }
})();
