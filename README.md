# Hermfy - Controle financeiro

App de gastos, despesas e entradas.
PWA instalável, dados no aparelho, lembretes por Web Push.

Versão atual: v1.0.0 (beta, não publicada)

## Estrutura

- `index.html` — só a estrutura da página
- `css/app.css` — todo o visual
- `js/app.js` — o aplicativo
- `js/config.js` — endereço e chave pública do servidor de push
- `js/reminders.js` — cálculo da agenda de lembretes
- `js/legal.js` — Termos de Uso e Política de Privacidade internos
- `js/push.js` — cliente Web Push (assinatura e sincronização)
- `sw.js` — service worker (offline + notificações); fica na raiz
  porque o escopo dele é a pasta inteira
- `manifest.webmanifest` e `icons/` — instalação do PWA

© 2026 Leduard. Hermfy - Controle financeiro. Todos os direitos reservados.
