/* Hermfy — cliente Web Push.
   Registra o service worker, gerencia a assinatura e sincroniza a agenda de
   lembretes com o servidor (push-server/). Credenciais do aparelho ficam em
   localStorage próprio (leflow-push-v1), fora do estado/backup do app.
   Sem servidor configurado ou sem suporte, o app segue funcionando normal. */
(function () {
  "use strict";
  var META_KEY = "leflow-push-v1";
  var cfg = window.LEFLOW_CONFIG || {};
  var status = "loading";
  var lastError = ""; /* loading|unsupported|unconfigured|denied|off|on|error */
  var registration = null;
  var syncTimer = null;
  var syncing = false;
  var syncQueued = false;

  function configured() {
    return !!(cfg.PUSH_API_URL && cfg.VAPID_PUBLIC_KEY &&
      cfg.PUSH_API_URL.indexOf("SEU-") === -1);
  }
  function supported() {
    return !!window.LeFlowReminders &&
      "serviceWorker" in navigator && "PushManager" in window &&
      "Notification" in window &&
      (location.protocol === "https:" ||
       location.hostname === "localhost" || location.hostname === "127.0.0.1");
  }
  function loadMeta() {
    try { return JSON.parse(localStorage.getItem(META_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveMeta(meta) { localStorage.setItem(META_KEY, JSON.stringify(meta)); }
  function device() {
    var meta = loadMeta();
    if (!meta.deviceId || !meta.token) {
      var bytes = new Uint8Array(32);
      crypto.getRandomValues(bytes);
      meta.deviceId = (crypto.randomUUID ? crypto.randomUUID()
        : "dev-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
      meta.token = btoa(String.fromCharCode.apply(null, bytes))
        .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      saveMeta(meta);
    }
    return meta;
  }
  function urlBase64ToUint8Array(base64) {
    var padding = "=".repeat((4 - base64.length % 4) % 4);
    var raw = atob((base64 + padding).replace(/-/g, "+").replace(/_/g, "/"));
    var out = new Uint8Array(raw.length);
    for (var i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
    return out;
  }
  function buildAgenda() {
    var meta = loadMeta();
    var built = window.LeFlowReminders.buildReminders(state, new Date(), meta.reminderMeta);
    meta.reminderMeta = built.meta;
    saveMeta(meta);
    return built.reminders;
  }
  function api(path, method, body) {
    var meta = device();
    return fetch(cfg.PUSH_API_URL.replace(/\/$/, "") + path, {
      method: method,
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + meta.token
      },
      body: body ? JSON.stringify(Object.assign({ deviceId: meta.deviceId }, body)) : undefined
    }).then(function (res) {
      if (!res.ok) throw new Error("push-api-" + res.status);
      return res.json().catch(function () { return {}; });
    });
  }

  function refreshStatus() {
    if (!supported()) { status = "unsupported"; paint(); return Promise.resolve(); }
    if (!configured()) { status = "unconfigured"; paint(); return Promise.resolve(); }
    if (Notification.permission === "denied") { status = "denied"; paint(); return Promise.resolve(); }
    return navigator.serviceWorker.getRegistration().then(function (reg) {
      registration = reg || registration;
      if (!registration) { status = "off"; paint(); return; }
      return registration.pushManager.getSubscription().then(function (sub) {
        status = sub ? "on" : "off";
        paint();
      });
    }).catch(function (e) { registrarErro(descreverErro(e)); status = "error"; paint(); });
  }
  function descreverErro(e) {
    if (!e) return "";
    return (e.name ? e.name + ": " : "") + (e.message || String(e));
  }
  /* Na tela, só texto humano; o erro técnico vai pro console. */
  function registrarErro(tecnico) {
    lastError = "Não deu pra concluir agora. Toque no interruptor pra tentar de novo.";
    if (tecnico && window.console && console.warn)
      console.warn("[Hermfy push]", tecnico);
  }

  var STATUS_TEXT = {
    loading: "Verificando…",
    unsupported: "Sem suporte neste navegador.",
    unconfigured: "Servidor não configurado.",
    denied: "Permissão negada no navegador.",
    off: "Desativadas neste aparelho.",
    on: "Ativadas neste aparelho.",
    error: "Não consegui verificar agora."
  };
  function paint() {
    var el = document.getElementById("pushSection");
    if (!el) return;
    /* Switch da biblioteca: linha inteira alterna, igual aos outros toggles.
       Desativação pendente lê como LIGADA (ainda não desligou) e o
       toque tenta de novo — nunca switch morto fingindo sucesso. */
    var pendente = !!loadMeta().pendingDisable;
    var on = status === "on" || pendente;
    var podeAlternar = on || status === "off" || status === "error";
    var textoStatus = pendente && status === "off"
      ? "Desativação pendente." : STATUS_TEXT[status];
    var html = '<button class="switch-row" role="switch" aria-checked="' + on + '"' +
      ' data-switch-id="push-aparelho"' +
      (podeAlternar ? ' data-push-action="' + (on ? "disable" : "enable") + '"'
                    : ' aria-disabled="true" style="opacity:.55"') + ">" +
      '<div><div class="t">Neste aparelho</div>' +
      '<div class="d">' + textoStatus + "</div></div>" +
      '<span class="switch' + (on ? " on" : "") + '"><i></i></span></button>';
    if (lastError && (pendente || status === "error" || status === "on"))
      html += '<div class="push-error">' + lastError.replace(/[<>&]/g, "") + "</div>";
    if (on && !pendente)
      html += '<div class="push-actions">' +
        '<button class="ghost-btn" data-push-action="test">Testar</button></div>';
    /* re-render não mata o deslize da bolinha */
    var antes = el.querySelector("[data-switch-id='push-aparelho']");
    var estava = antes ? antes.getAttribute("aria-checked") === "true" : null;
    el.innerHTML = html;
    if (estava !== null && estava !== on) {
      var sw = el.querySelector(".switch");
      sw.classList.toggle("on", estava);
      void sw.offsetWidth;
      requestAnimationFrame(function () { sw.classList.toggle("on", on); });
    }
  }



  function subscribeOnce(reg) {
    /* Firefox aceita a chave como texto base64url; Chrome prefere bytes */
    var key = /Firefox/i.test(navigator.userAgent)
      ? cfg.VAPID_PUBLIC_KEY
      : urlBase64ToUint8Array(cfg.VAPID_PUBLIC_KEY);
    return reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: key
    });
  }
  function subscribeAndRegister() {
    return navigator.serviceWorker.ready.then(function (reg) {
      registration = reg;
      return reg.pushManager.getSubscription().then(function (sub) {
        if (sub) return sub;
        return subscribeOnce(reg).then(function (created) {
          /* Firefox Android às vezes resolve null: confirma e tenta de novo */
          if (created) return created;
          return reg.pushManager.getSubscription().then(function (again) {
            return again || subscribeOnce(reg);
          });
        });
      });
    }).then(function (sub) {
      if (!sub) throw new Error("O navegador não criou a assinatura push.");
      return api("/subscribe", "POST", {
        subscription: sub.toJSON(),
        reminders: buildAgenda()
      });
    }).then(function () {
      var meta = loadMeta();
      meta.enabled = true; meta.pendingDisable = false; saveMeta(meta);
      status = "on"; paint();
      if (typeof render === "function") render();
    });
  }

  function enable() {
    if (!supported() || !configured()) { refreshStatus(); return; }
    lastError = "";
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      registration = reg;
      return Notification.requestPermission();
    }).then(function (perm) {
      if (perm !== "granted") { status = "denied"; paint(); return; }
      return subscribeAndRegister().then(function () {
        toast("Notificações ativadas.");
      });
    }).catch(function (e) {
      registrarErro(descreverErro(e));
      status = "error"; paint();
      toastWarn("Não deu pra ativar. Tenta de novo.");
    });
  }
  /* Desligar de verdade, sem falso sucesso: cancela a assinatura
     no navegador E apaga o registro/agenda do servidor; só afirma
     "desativadas" com os dois feitos. As duas tentativas são
     independentes: unsubscribe falhando não impede o DELETE (a
     agenda some e nenhum agendado dispara), e DELETE falhando não
     desfaz o cancelamento no navegador. Retry é idempotente:
     assinatura já cancelada = getSubscription null, registro já
     apagado = DELETE 401 tratado como feito. Qualquer falha —
     sem suporte, sem servidor configurado, unsubscribe ou DELETE
     — mantém enabled+pendingDisable, erro visível no Perfil,
     switch ligado tocável pra tentar de novo, sync bloqueado e
     retry silencioso na próxima abertura; até concluir, lembrete
     já agendado pode continuar chegando (texto legal diz isso). */
  function disable(opts) {
    opts = opts || {};
    var meta = loadMeta();
    if (!meta.enabled && !meta.pendingDisable)
      return Promise.resolve(true); /* já estava desligado de verdade */
    function pendente(motivo, erro) {
      var m = loadMeta();
      m.enabled = true; m.pendingDisable = true; saveMeta(m);
      registrarErro(motivo + (erro ? " (" + descreverErro(erro) + ")" : ""));
      paint();
      if (!opts.silent)
        toastWarn("Não consegui desativar as notificações. Tente de novo.");
      return false;
    }
    if (!supported() || !configured()) {
      status = !supported() ? "unsupported" : "unconfigured";
      return Promise.resolve(pendente(!supported()
        ? "Desativação pendente: sem suporte a notificações neste navegador"
        : "Desativação pendente: servidor não configurado"));
    }
    var erroNavegador = null, erroServidor = null;
    var regPronto = registration
      ? Promise.resolve(registration)
      : navigator.serviceWorker.getRegistration();
    return regPronto.then(function (reg) {
      registration = reg || registration;
      if (!reg || !reg.pushManager) return null;
      return reg.pushManager.getSubscription();
    }).then(function (sub) {
      if (!sub) return null;
      return sub.unsubscribe().then(function (ok) {
        if (ok === false)
          throw new Error("o navegador não cancelou a assinatura");
      });
    }).catch(function (e) { erroNavegador = e; })
    .then(function () {
      /* mesmo com o unsubscribe falho, apaga a agenda: sem agenda
         no servidor, nenhum lembrete já agendado dispara */
      return api("/subscribe", "DELETE", {}).catch(function (e) {
        /* 401 no DELETE: registro já apagado (retry) — idempotente */
        if (String(e && e.message) === "push-api-401") return null;
        erroServidor = e;
      });
    }).then(function () {
      if (!erroNavegador && !erroServidor) {
        var m = loadMeta();
        m.enabled = false; m.pendingDisable = false; saveMeta(m);
        lastError = ""; status = "off"; paint();
        if (!opts.silent) toast("Notificações desativadas.");
        return true;
      }
      status = "on";
      return pendente(erroNavegador && erroServidor
        ? "Não consegui cancelar a assinatura no navegador nem apagar a agenda do servidor"
        : erroServidor
          ? "Assinatura cancelada no navegador, mas não consegui apagar a agenda do servidor"
          : "Agenda apagada do servidor, mas não consegui cancelar a assinatura no navegador",
        erroNavegador || erroServidor);
    });
  }
  function test() {
    api("/test", "POST", { title: "Hermfy" }).then(function () {
      toast("Teste enviado.");
    }).catch(function () { toastWarn("O teste não saiu. Confere a conexão."); });
  }

  /* Sincroniza a agenda (substitui a do servidor). Chamado a cada save()
     com debounce e na abertura do app. Silencioso: falha não trava o app,
     a próxima abertura/save tenta de novo. */
  function syncNow() {
    if (!supported() || !configured()) return;
    var meta = loadMeta();
    if (!meta.enabled || meta.pendingDisable) return;
    if (syncing) { syncQueued = true; return; }
    syncing = true;
    api("/sync", "POST", { reminders: buildAgenda() })
      .catch(function (err) {
        /* servidor perdeu o aparelho (ex.: assinatura expirada): re-registra */
        if (String(err && err.message).match(/push-api-(401|404)/) &&
            Notification.permission === "granted") {
          return subscribeAndRegister().catch(function () {});
        }
      })
      .then(function () {
        syncing = false;
        if (syncQueued) { syncQueued = false; syncNow(); }
      });
  }
  function scheduleSync() {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(syncNow, 1500);
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-push-action]") : null;
    if (!el) return;
    var a = el.dataset.pushAction;
    if (a === "enable") enable();
    else if (a === "disable") disable();
    else if (a === "test") test();
  });
  window.addEventListener("online", scheduleSync);

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("message", function (e) {
      if (e.data && e.data.type === "leflow-pushsubscriptionchange" &&
          supported() && configured() && loadMeta().enabled &&
          !loadMeta().pendingDisable) {
        api("/subscribe", "POST", {
          subscription: e.data.subscription,
          reminders: buildAgenda()
        }).catch(function () {});
      }
    });
  }

  /* clique na notificação (?go=...): cai na tela/grupo do aviso e
     limpa o parâmetro. Destinos antigos (pendentes/plano) seguem
     valendo — notificação já na gaveta continua abrindo certo. */
  function applyGoParam() {
    var params = new URLSearchParams(location.search);
    var go = params.get("go");
    if (!go) return;
    var grupo = null;
    if (go === "proximos") {
      ui.screen = "campo-proximos"; ui.campoOrigem = "inicio";
      grupo = params.get("grupo");
    } else if (go === "pendentes") {
      ui.screen = "extrato"; ui.query = "";
      ui.filters = { status: { values: ["pendente"], op: "is" },
                     tipo: { values: ["transferencia"], op: "isnot" } };
    } else if (go === "plano") {
      ui.screen = "plano"; ui.planoFrom = null;
      var div = params.get("divisao");
      var i = div ? state.divisions.findIndex(function (d) { return d.id === div; }) : -1;
      if (i >= 0) { ui.planIdx = i; ui.orcIdx = i; }
    } else if (go === "relatorio") {
      ui.screen = "evolucao"; ui.relTab = "saldo";
    } else if (go === "perfil-backup") {
      ui.screen = "perfil-detalhe"; ui.perfilPage = "backup";
    } else if (go === "inicio") {
      ui.screen = "inicio";
    } else return;
    history.replaceState(null, "", location.pathname);
    render();
    if (grupo) {
      var alvo = document.querySelector('[data-grupo="' + grupo + '"]');
      if (alvo && alvo.scrollIntoView) alvo.scrollIntoView();
    }
  }

  /* Atualização do SW: versão esperando ganha aviso "Atualizar";
     tocar manda SKIP_WAITING e recarrega uma vez só, sem loop. */
  var updateReloading = false;
  function offerUpdate(worker) {
    if (!worker || typeof toast !== "function") return;
    toast("Nova versão do Hermfy disponível.", {
      info: true, actionLabel: "Atualizar",
      action: function () { worker.postMessage({ type: "SKIP_WAITING" }); }
    });
  }
  function watchUpdates(reg) {
    if (!reg) return;
    if (reg.waiting && navigator.serviceWorker.controller)
      offerUpdate(reg.waiting);
    reg.addEventListener("updatefound", function () {
      var novo = reg.installing;
      if (!novo) return;
      novo.addEventListener("statechange", function () {
        if (novo.state === "installed" && navigator.serviceWorker.controller)
          offerUpdate(novo);
      });
    });
    if (reg.update) reg.update().catch(function () {});
  }
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (updateReloading) return;
      updateReloading = true;
      location.reload();
    });
  }

  function init() {
    applyGoParam();
    if (!("serviceWorker" in navigator)) {
      status = "unsupported";
      if (loadMeta().pendingDisable)
        registrarErro("Desativação pendente: sem suporte a notificações "
          + "neste navegador.");
      paint(); return;
    }
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      registration = reg;
      watchUpdates(reg);
      var meta0 = loadMeta();
      if (!supported()) {
        status = "unsupported";
        if (meta0.pendingDisable)
          registrarErro("Desativação pendente: sem suporte a notificações "
            + "neste navegador.");
        paint(); return;
      }
      if (meta0.pendingDisable)
        return disable({ silent: true }).then(function () {
          return refreshStatus();
        });
      return refreshStatus();
    }).then(function () {
      /* re-assina sozinho se o navegador trocou/perdeu a assinatura
         (nunca com desativação pendente: isso ressuscitaria) */
      var meta = loadMeta();
      if (configured() && meta.enabled && !meta.pendingDisable &&
          status === "off" && Notification.permission === "granted") {
        return subscribeAndRegister().catch(function () {});
      }
    }).then(function () { syncNow(); })
      .catch(function (e) { registrarErro(descreverErro(e)); status = "error"; paint(); });
  }

  window.LeFlowPush = {
    disable: disable,
    scheduleSync: scheduleSync,
    onRender: paint
  };
  init();
})();
