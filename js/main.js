/* ==========================================================================
   main.js — Wiring da página (namespace FLM)
   - injeta GTM (se configurado)
   - resolve links de WhatsApp e dispara eventos de conversão
   - reveal on scroll (IntersectionObserver)
   O handler do formulário é registrado na Etapa 8 (FLM.initForm).
   ========================================================================== */
window.FLM = window.FLM || {};

(function () {
  "use strict";

  /* ---- Links e eventos de WhatsApp / CTA ---- */
  function initConversions() {
    // Preenche o href dos botões de saudação genérica.
    var greetingUrl = FLM.greetingUrl();
    document.querySelectorAll('[data-wa="greeting"]').forEach(function (el) {
      el.setAttribute("href", greetingUrl);
    });

    // Preenche o número de WhatsApp exibido (a partir de FLM.config).
    var display = (FLM.config && FLM.config.whatsappDisplay) || "";
    if (display) {
      document.querySelectorAll("[data-wa-display]").forEach(function (el) {
        el.textContent = display;
      });
    }

    // Evento de clique no WhatsApp (flutuante + CTAs de saudação).
    document.querySelectorAll('[data-track="whatsapp"]').forEach(function (el) {
      el.addEventListener("click", function () {
        FLM.track("whatsapp_click", {
          location: el.getAttribute("data-location") || "desconhecido",
        });
      });
    });

    // Evento de clique em CTA que rola para o formulário.
    document.querySelectorAll('[data-track="cta"]').forEach(function (el) {
      el.addEventListener("click", function () {
        FLM.track("cta_click", {
          location: el.getAttribute("data-location") || "desconhecido",
        });
      });
    });
  }

  /* ---- Reveal on scroll ---- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!els.length) return;

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ---- Header transparente sobre o hero ---- */
  function initHeader() {
    var header = document.querySelector(".topbar");
    var hero = document.querySelector(".hero");
    if (!header || !hero) return;
    header.classList.add("is-hero");
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(
      function (entries) {
        header.classList.toggle("is-hero", entries[0].isIntersecting);
      },
      { threshold: 0, rootMargin: "-72px 0px 0px 0px" }
    );
    io.observe(hero);
  }

  /* ---- Ano no rodapé ---- */
  function initYear() {
    var y = document.querySelector("[data-year]");
    if (y) y.textContent = new Date().getFullYear();
  }

  function init() {
    FLM.initGTM();
    initConversions();
    initReveal();
    initHeader();
    initYear();
    if (typeof FLM.initForm === "function") {
      FLM.initForm();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
