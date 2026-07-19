/* ==========================================================================
   whatsapp.js — Montagem de links do WhatsApp (namespace FLM)
   Funções puras (testadas em tests/test.html).
   buildWhatsAppUrl (mensagem do formulário) é adicionado na Etapa 8.
   ========================================================================== */
window.FLM = window.FLM || {};

(function () {
  "use strict";

  /**
   * Monta uma URL wa.me com número e mensagem.
   * @param {string} number  dígitos internacionais (DDI+DDD+nº)
   * @param {string} message texto (será URL-encoded)
   * @returns {string}
   */
  FLM.buildWaLink = function (number, message) {
    var digits = String(number || "").replace(/\D/g, "");
    var base = "https://wa.me/" + digits;
    if (message) {
      return base + "?text=" + encodeURIComponent(message);
    }
    return base;
  };

  /**
   * Link de saudação genérico (botões "falar com especialista"),
   * usando número e mensagem padrão de FLM.config.
   * @returns {string}
   */
  FLM.greetingUrl = function () {
    var cfg = FLM.config || {};
    return FLM.buildWaLink(cfg.whatsappNumber, cfg.whatsappGreeting);
  };
})();
