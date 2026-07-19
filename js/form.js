/* ==========================================================================
   form.js — Comportamento do formulário de qualificação (namespace FLM)
   Aplica máscaras, valida e abre o WhatsApp com a mensagem estruturada.
   FLM.initForm é chamado por main.js no carregamento.
   ========================================================================== */
window.FLM = window.FLM || {};

(function () {
  "use strict";

  // Campos obrigatórios e seus validadores adicionais.
  var REQUIRED = [
    "nome",
    "empresa",
    "telefone",
    "email",
    "cidade",
    "tipoObra",
    "valor",
    "jaIniciada",
    "inicio",
    "conclusao",
    "descricao",
  ];
  var MESSAGES = {
    required: "Campo obrigatório.",
    email: "Informe um e-mail válido.",
    telefone: "Informe um telefone com DDD.",
  };

  function byId(id) {
    return document.getElementById(id);
  }

  function bindMask(id, maskFn) {
    var el = byId(id);
    if (!el) return;
    el.addEventListener("input", function () {
      var start = el.selectionStart;
      var before = el.value.length;
      el.value = maskFn(el.value);
      // mantém o cursor próximo do fim ao digitar
      if (start != null && start >= before) {
        // deixa no fim (comportamento simples e previsível)
      }
    });
  }

  function showError(id, message) {
    var input = byId(id);
    var err = byId("err-" + id);
    if (input) {
      input.setAttribute("aria-invalid", "true");
      input.classList.add("is-invalid");
      if (err) input.setAttribute("aria-describedby", "err-" + id);
    }
    if (err) {
      err.textContent = message;
      err.hidden = false;
    }
  }

  function clearError(id) {
    var input = byId(id);
    var err = byId("err-" + id);
    if (input) {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      input.classList.remove("is-invalid");
    }
    if (err) {
      err.textContent = "";
      err.hidden = true;
    }
  }

  function validate(values) {
    var errors = [];
    REQUIRED.forEach(function (id) {
      if (!FLM.validators.required(values[id])) {
        errors.push({ id: id, msg: MESSAGES.required });
      }
    });
    // validações específicas (só quando o campo tem algo)
    if (values.email && !FLM.validators.email(values.email)) {
      errors.push({ id: "email", msg: MESSAGES.email });
    }
    if (values.telefone && !FLM.validators.phone(values.telefone)) {
      errors.push({ id: "telefone", msg: MESSAGES.telefone });
    }
    // remove duplicatas por id (mantém a primeira)
    var seen = {};
    return errors.filter(function (e) {
      if (seen[e.id]) return false;
      seen[e.id] = true;
      return true;
    });
  }

  function collect(form) {
    function v(id) {
      var el = byId(id);
      return el ? el.value.trim() : "";
    }
    var docs = [];
    form.querySelectorAll('input[name="documentos"]:checked').forEach(function (c) {
      docs.push(c.value);
    });
    return {
      nome: v("nome"),
      empresa: v("empresa"),
      telefone: v("telefone"),
      email: v("email"),
      cidade: v("cidade"),
      tipoObra: v("tipoObra"),
      valor: v("valor"),
      inicio: v("inicio"),
      conclusao: v("conclusao"),
      jaIniciada: v("jaIniciada"),
      descricao: v("descricao"),
      cnpj: v("cnpj"),
      percentual: v("percentual"),
      contratante: v("contratante"),
      documentos: docs,
    };
  }

  function onSubmit(e) {
    e.preventDefault();
    var form = e.currentTarget;
    var values = collect(form);

    // limpa erros anteriores
    REQUIRED.forEach(clearError);

    var errors = validate(values);
    if (errors.length) {
      errors.forEach(function (er) {
        showError(er.id, er.msg);
      });
      var first = byId(errors[0].id);
      if (first && first.focus) first.focus();
      return;
    }

    FLM.track("form_submit_whatsapp", { tipo_obra: values.tipoObra });
    var url = FLM.buildWhatsAppUrl(values);
    window.open(url, "_blank", "noopener");
  }

  FLM.initForm = function () {
    var form = byId("lead-form");
    if (!form) return;

    bindMask("telefone", FLM.mask.phone);
    bindMask("valor", FLM.mask.currency);
    bindMask("cnpj", FLM.mask.cnpj);
    bindMask("percentual", FLM.mask.percent);

    // limpa o erro do campo assim que o usuário o edita
    REQUIRED.forEach(function (id) {
      var el = byId(id);
      if (el) {
        el.addEventListener("input", function () {
          clearError(id);
        });
        el.addEventListener("change", function () {
          clearError(id);
        });
      }
    });

    form.addEventListener("submit", onSubmit);
  };
})();
