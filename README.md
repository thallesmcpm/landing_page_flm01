# Landing Page — Seguro Riscos de Engenharia · Grupo FLM

Landing page de produto (one-page) para captação de leads do **Seguro Riscos
de Engenharia**. Feita em **HTML + CSS + JavaScript puro**, sem build e sem
dependências: é só abrir o `index.html`.

O envio do formulário e os botões de contato **abrem o WhatsApp** da equipe com
uma mensagem já preenchida (não há back-end nesta versão).

## Como abrir

- **Rápido:** dê um duplo clique em `index.html` (funciona direto do
  `file://`, sem servidor).
- **Servidor local (opcional):** sirva a pasta com qualquer servidor estático,
  por exemplo `python -m http.server` (se tiver Python) ou a extensão
  "Live Server" do VS Code, e acesse `http://localhost:8000`.

## Estrutura

```
index.html            # a página inteira (todas as seções em ordem)
styles/
  tokens.css          # cores, tipografia, espaçamento (@font-face IBM Plex)
  base.css            # reset, botões, utilitários, botão flutuante do WhatsApp
  sections.css        # estilos de cada seção
js/
  config.js           # ⚙️ configurações (WhatsApp, GTM, privacidade)
  analytics.js        # eventos de conversão (dataLayer / GTM)
  whatsapp.js         # montagem dos links e da mensagem do WhatsApp
  validation.js       # validação e máscaras dos campos
  form.js             # comportamento do formulário
  main.js             # inicialização geral
assets/
  fonts/              # IBM Plex (Serif/Sans/Mono) — self-hosted
  img/                # favicon e ilustração do hero
tests/
  test.html           # testes de lógica (validação + WhatsApp)
  form-test.html      # teste de integração do formulário
```

## O que trocar antes de publicar

Tudo o que muda por cliente/campanha está centralizado em **`js/config.js`**:

| Item | Onde |
|------|------|
| Número do WhatsApp (só dígitos, DDI+DDD+número) | `config.js` → `whatsappNumber` |
| Número exibido na tela | `config.js` → `whatsappDisplay` |
| Mensagem inicial dos botões "falar com especialista" | `config.js` → `whatsappGreeting` |
| ID do Google Tag Manager (deixe vazio para não carregar) | `config.js` → `gtmId` |
| Link da Política de Privacidade | `config.js` → `privacyUrl` (e o link no formulário) |

Outros ajustes:

- **Foto do hero:** substitua `assets/img/hero-blueprint.svg` pela fotografia
  final (engenheiro/responsável técnico acompanhando a obra). A legenda de
  reserva está no `index.html`, na seção do hero.
- **Textos e SEO:** título, meta description e Open Graph ficam no `<head>` do
  `index.html`.

## Eventos de conversão

Disparados no `window.dataLayer` (compatível com Google Tag Manager):

- `whatsapp_click` — clique em qualquer botão de WhatsApp (com `location`).
- `cta_click` — clique nos CTAs que levam ao formulário (com `location`).
- `form_submit_whatsapp` — envio válido do formulário (com `tipo_obra`).

Configure o GTM em `config.js` para registrá-los. Sem `gtmId`, os eventos
apenas aparecem no console (útil para conferência).

## Testes

Abra no navegador (não precisam de servidor):

- `tests/test.html` — validação, máscaras e montagem da mensagem do WhatsApp.
- `tests/form-test.html` — fluxo completo do formulário (bloqueio quando
  inválido, abertura do WhatsApp quando válido).

Cada página mostra **GREEN** (tudo passou) ou **RED** (com a lista de falhas).

## Publicação

Arquivos 100% estáticos — sirva em qualquer hospedagem (Netlify, Vercel,
GitHub Pages, S3, hospedagem tradicional). A URL de produção pretendida é
`grupoflm.com.br/lp/riscos-de-engenharia`; ajuste o caminho base no deploy se
necessário.
