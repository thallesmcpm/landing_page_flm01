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

  /**
   * Monta a URL do WhatsApp com a mensagem estruturada do formulário.
   * Campos opcionais só entram na mensagem quando preenchidos.
   * @param {object} data campos do formulário
   * @returns {string}
   */
  FLM.buildWhatsAppUrl = function (data) {
    data = data || {};
    var cfg = FLM.config || {};
    var lines = [];

    lines.push("*Solicitação de análise — Seguro Riscos de Engenharia*");
    lines.push("");
    lines.push("*Dados de contato*");
    lines.push("Nome: " + (data.nome || ""));
    lines.push("Empresa: " + (data.empresa || ""));
    lines.push("Telefone/WhatsApp: " + (data.telefone || ""));
    lines.push("E-mail: " + (data.email || ""));
    lines.push("");
    lines.push("*Dados da obra*");
    lines.push("Local: " + (data.cidade || ""));
    lines.push("Tipo de obra: " + (data.tipoObra || ""));
    lines.push("Valor estimado: " + (data.valor || ""));
    lines.push("Início previsto: " + (data.inicio || ""));
    lines.push("Conclusão prevista: " + (data.conclusao || ""));
    lines.push("Obra já iniciada: " + (data.jaIniciada || ""));
    lines.push("Descrição: " + (data.descricao || ""));

    var opt = [];
    if (data.cnpj) opt.push("CNPJ: " + data.cnpj);
    if (data.percentual) opt.push("Percentual executado: " + data.percentual);
    if (data.contratante) opt.push("Contratante: " + data.contratante);
    if (data.documentos && data.documentos.length) {
      opt.push("Documentos disponíveis: " + data.documentos.join(", "));
    }
    if (opt.length) {
      lines.push("");
      lines.push("*Informações complementares*");
      opt.forEach(function (o) {
        lines.push(o);
      });
    }

    return FLM.buildWaLink(cfg.whatsappNumber, lines.join("\n"));
  };
})();
