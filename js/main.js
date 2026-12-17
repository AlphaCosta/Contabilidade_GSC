// Valotto Serviços Contábeis — interações do site
(function () {
  "use strict";

  // Número do WhatsApp (DDI + DDD + número, só dígitos).
  var WHATSAPP = "5561985482658";

  // Menu mobile
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu");
  if (toggle && nav) {
    var setMenu = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenu(false);
    });
  }

  // Sombra no cabeçalho ao rolar
  var header = document.querySelector(".site-header");
  var onScroll = function () {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Animação de entrada dos blocos
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el, i) {
      el.style.transitionDelay = (i % 4) * 70 + "ms";
      io.observe(el);
    });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Formulário rápido -> abre conversa no WhatsApp com a mensagem pronta
  var form = document.getElementById("quick-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nome = form.nome.value.trim();
      var assunto = form.assunto.value;
      var cidade = form.cidade.value.trim();

      if (!nome) {
        form.nome.classList.add("is-invalid");
        form.nome.focus();
        return;
      }
      form.nome.classList.remove("is-invalid");

      var msg = "Olá! Meu nome é " + nome + ".\n" +
                "Vim pelo site da Valotto Serviços Contábeis.\n" +
                "Assunto: " + assunto + "\n" +
                (cidade ? "Cidade: " + cidade + "\n" : "");

      var url = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
      // "noopener" faz window.open retornar null, por isso o opener é limpo à mão.
      var win = window.open(url, "_blank");
      if (win) win.opener = null;
      else window.location.href = url;
    });
    form.nome.addEventListener("input", function () {
      form.nome.classList.remove("is-invalid");
    });
  }

  // Ano atual no rodapé
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();
})();
