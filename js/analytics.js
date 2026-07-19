/* ==========================================================================
   analytics.js — Camada de eventos de conversão (namespace FLM)
   Empurra eventos para window.dataLayer (compatível com Google Tag Manager).
   Eventos: whatsapp_click | form_submit_whatsapp | cta_click
   ========================================================================== */
window.FLM = window.FLM || {};

(function () {
  "use strict";

  window.dataLayer = window.dataLayer || [];

  /**
   * Registra um evento de conversão.
   * @param {string} event  nome do evento
   * @param {object} [data] dados adicionais (ex.: { location: "hero" })
   */
  FLM.track = function (event, data) {
    var payload = Object.assign({ event: event }, data || {});
    window.dataLayer.push(payload);
    // Espelha no console em desenvolvimento para facilitar a verificação.
    if (window.console && console.debug) {
      console.debug("[FLM track]", payload);
    }
  };

  /**
   * Injeta o Google Tag Manager somente se um ID estiver configurado.
   */
  FLM.initGTM = function () {
    var id = FLM.config && FLM.config.gtmId;
    if (!id) return;
    window.dataLayer.push({
      "gtm.start": new Date().getTime(),
      event: "gtm.js",
    });
    var f = document.getElementsByTagName("script")[0];
    var j = document.createElement("script");
    j.async = true;
    j.src = "https://www.googletagmanager.com/gtm.js?id=" + encodeURIComponent(id);
    f.parentNode.insertBefore(j, f);
  };
})();
