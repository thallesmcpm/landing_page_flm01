/* ==========================================================================
   validation.js — Validação e máscaras dos campos (namespace FLM)
   Funções puras, testadas em tests/test.html.
   ========================================================================== */
window.FLM = window.FLM || {};

(function () {
  "use strict";

  /** Mantém apenas os dígitos de um valor. */
  function digits(v) {
    return String(v == null ? "" : v).replace(/\D/g, "");
  }
  FLM.digits = digits;

  /* ---- Validadores (retornam boolean) ---- */
  FLM.validators = {
    required: function (v) {
      return String(v == null ? "" : v).trim().length > 0;
    },
    email: function (v) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v == null ? "" : v).trim());
    },
    phone: function (v) {
      var d = digits(v);
      return d.length === 10 || d.length === 11;
    },
  };

  /* ---- Máscaras (retornam string formatada) ---- */
  FLM.mask = {
    phone: function (v) {
      var d = digits(v).slice(0, 11);
      if (!d) return "";
      if (d.length <= 2) return "(" + d;
      var sub = d.slice(2);
      if (sub.length > 4) {
        var at = sub.length - 4;
        sub = sub.slice(0, at) + "-" + sub.slice(at);
      }
      return "(" + d.slice(0, 2) + ") " + sub;
    },

    /* Trata os dígitos como centavos: "123456" -> "R$ 1.234,56". */
    currency: function (v) {
      var d = digits(v);
      if (!d) return "";
      d = d.replace(/^0+/, "") || "0";
      while (d.length < 3) d = "0" + d;
      var cents = d.slice(-2);
      var intp = d.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      return "R$ " + intp + "," + cents;
    },

    cnpj: function (v) {
      var d = digits(v).slice(0, 14);
      if (d.length > 12)
        return d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{1,2}).*/, "$1.$2.$3/$4-$5");
      if (d.length > 8)
        return d.replace(/^(\d{2})(\d{3})(\d{3})(\d{1,4}).*/, "$1.$2.$3/$4");
      if (d.length > 5)
        return d.replace(/^(\d{2})(\d{3})(\d{1,3}).*/, "$1.$2.$3");
      if (d.length > 2) return d.replace(/^(\d{2})(\d{1,3}).*/, "$1.$2");
      return d;
    },

    percent: function (v) {
      var d = digits(v);
      if (!d) return "";
      var n = parseInt(d, 10);
      if (n > 100) n = 100;
      return n + "%";
    },
  };
})();
