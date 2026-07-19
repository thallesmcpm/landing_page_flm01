/* ==========================================================================
   config.js — Configuração central do site (namespace global FLM)
   TROQUE OS VALORES ABAIXO ao entrar em produção.
   ========================================================================== */
window.FLM = window.FLM || {};

FLM.config = {
  /* Número de WhatsApp da equipe — formato internacional, só dígitos (DDI+DDD+nº).
     PLACEHOLDER: 55 (Brasil) + 11 (São Paulo) + número fictício. */
  whatsappNumber: "5511999999999",

  /* Texto exibido ao usuário (não é usado no link, apenas na interface). */
  whatsappDisplay: "(11) 99999-9999",

  /* Mensagens iniciais para os botões de "falar com especialista" (sem formulário). */
  whatsappGreeting:
    "Olá! Vim pela página do Seguro Riscos de Engenharia e gostaria de falar com um especialista do Grupo FLM.",

  /* Google Tag Manager — deixe vazio para não injetar o script.
     Ex.: "GTM-XXXXXXX" */
  gtmId: "",

  /* Link da Política de Privacidade (placeholder). */
  privacyUrl: "#",

  /* Nome público da marca. */
  brand: "Grupo FLM",
};
