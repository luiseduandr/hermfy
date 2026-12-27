/* Hermfy — geração da agenda de lembretes (lógica pura, sem DOM).
   Usado pelo app (window.LeFlowReminders) e pelos testes em Node (module.exports).
   A agenda inteira do aparelho é recalculada a cada sincronização e substitui
   a anterior no servidor: editar/efetivar/excluir um lançamento cancela o
   lembrete dele porque ele simplesmente sai da agenda nova.
   IDs estáveis por assunto/data; o servidor guarda os IDs já enviados e nunca
   reenvia o mesmo ID (evita repetição quando um lembrete já vencido volta
   numa sincronização seguinte).
   v0.46.1: sino vira caixa de exibição (inbox local do Cash); a agenda
   push abaixo segue a mesma verdade dos alertas atuais.
   v0.46.0: pacote recomendado — vencimento e receita agrupados por data,
   orçamento pelo comprometido (limiar + estourou), saldo projetado negativo,
   diário condicional (horário no silêncio empurra pras 8h, ≥22h vira
   resumo de ontem), backup mensal e silêncio 22h–8h. Agrupar é regra fixa
   (um aviso por tipo/dia); teto de 6/dia só adia backup e omite o diário —
   vencimento, receita, atrasados, estourou e saldo nunca são engolidos. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.LeFlowReminders = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var HORIZON_DAYS = 60;      // vencimentos até 60 dias à frente
  var DAILY_DAYS = 30;        // diário condicional: próximos 30 dias
  var DUE_HOUR = 9;           // vencimento/receita/atrasados às 9h locais
  var DAILY_HOUR = 20;        // diário e backup às 20h locais
  var BACKUP_DAYS = 30;       // backup mensal
  var DAY_CAP = 6;            // teto de avisos por dia (só tipos adiáveis)

  function pad(n) { return String(n).padStart(2, "0"); }
  function isoDay(d) {
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function atHour(dayISO, hour) {
    var p = dayISO.split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2], hour, 0, 0, 0);
  }
  function atTime(dayISO, hhmm, fallbackHour) {
    var m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || ""));
    var p = dayISO.split("-").map(Number);
    if (!m) return new Date(p[0], p[1] - 1, p[2], fallbackHour, 0, 0, 0);
    return new Date(p[0], p[1] - 1, p[2],
      Math.min(23, Number(m[1])), Math.min(59, Number(m[2])), 0, 0);
  }
  function addDays(dayISO, days) {
    var p = dayISO.split("-").map(Number);
    return isoDay(new Date(p[0], p[1] - 1, p[2] + days));
  }
  function diffDays(fromISO, toISO) {
    var a = fromISO.split("-").map(Number), b = toISO.split("-").map(Number);
    return Math.round((new Date(b[0], b[1] - 1, b[2]) -
      new Date(a[0], a[1] - 1, a[2])) / 86400000);
  }
  function fmtMoney(cents) {
    var v = Math.abs(Number(cents) || 0) / 100;
    return "R$ " + v.toLocaleString("pt-BR", {
      minimumFractionDigits: 2, maximumFractionDigits: 2
    });
  }
  function hashIds(ids) {
    var s = ids.slice().sort().join("|"), h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }
  function nomes(lista) {
    var ns = lista.map(function (m) { return m.desc; });
    if (ns.length <= 2) return ns.join(" e ");
    if (ns.length === 3) return ns[0] + ", " + ns[1] + " e " + ns[2];
    return ns.slice(0, 3).join(", ") + " e mais " + (ns.length - 3);
  }

  /* Limite da divisão no mês, mesma fórmula do divisionCalc do app
     (base = receitas previstas do mês; transferências de orçamento contam). */
  function divisionLimit(state, div, month, base) {
    /* Só Percentuais (v0.45.0), D-02 sem piso, mesma fórmula do app:
       maior resto, soma dos limites fecha na base. */
    var partes = (state.divisions || []).map(function (d) {
      var exato = base * (Number(d.percent) || 0) / 100;
      return { id: d.id, piso: Math.floor(exato), resto: exato - Math.floor(exato) };
    });
    var falta = Math.round(base) - partes.reduce(function (a, x) { return a + x.piso; }, 0);
    partes.slice().sort(function (a, b) { return b.resto - a.resto; })
      .forEach(function (x) { if (falta > 0) { x.piso++; falta--; } });
    var minha = partes.filter(function (x) { return x.id === div.id; })[0];
    var limit = minha ? minha.piso : 0;
    (state.budgetTransfers || []).forEach(function (t) {
      if (t.month !== month) return;
      if (t.toId === div.id) limit += Number(t.amount) || 0;
      if (t.fromId === div.id) limit -= Number(t.amount) || 0;
    });
    return limit;
  }

  /* state: estado do app (movements, divisions, notif, hide, lastBackup...)
     now: Date de referência
     meta: estado local do aparelho (fora do backup) para alertas que disparam
           uma vez por assunto/mês não ficarem adiando a cada sync:
           { budget: {div:mes: {fireAt, level}}, overdue: {key, fireAt},
             receivableOverdue: {key, fireAt}, projected: {key, fireAt},
             backup: {key, fireAt}, backupAnchor: "YYYY-MM-DD" }
           Formato antigo de budget (string fireAt) é lido como limiar.
     Retorna { reminders: [...], meta: {...} } sem mutar o meta recebido. */
  function buildReminders(state, now, meta) {
    now = now || new Date();
    var today = isoDay(now);
    var month = today.slice(0, 7);
    var horizon = addDays(today, HORIZON_DAYS);
    var notif = state.notif || {};
    var hide = !!state.hide;
    /* tipos novos nascem ligados; escolha salva (false) é respeitada */
    var on = {
      due: !!notif.due,
      receivable: notif.receivable !== false,
      budget: !!notif.budget,
      projected: notif.projected !== false,
      daily: !!notif.add,
      backup: notif.backup !== false,
      quiet: notif.quiet !== false
    };
    var reminders = [];
    var nextMeta = {
      budget: {},
      overdue: (meta && meta.overdue) || null,
      receivableOverdue: (meta && meta.receivableOverdue) || null,
      projected: (meta && meta.projected) || null,
      backup: (meta && meta.backup) || null,
      backupAnchor: (meta && meta.backupAnchor) || null
    };
    Object.keys((meta && meta.budget) || {}).forEach(function (k) {
      var v = meta.budget[k];
      nextMeta.budget[k] = typeof v === "string"
        ? { fireAt: v, level: "limiar" }
        : { fireAt: v && v.fireAt, level: (v && v.level) || "limiar" };
    });

    /* silêncio 22h–8h: aviso que cairia na janela espera até as 8h */
    function quietAdjust(date) {
      if (!on.quiet) return date;
      var h = date.getHours();
      if (h >= 22) return atHour(addDays(isoDay(date), 1), 8);
      if (h < 8) return atHour(isoDay(date), 8);
      return date;
    }
    function push(r) {
      /* meta antigo pode guardar horário dentro do silêncio: ajusta aqui */
      r.fireAt = quietAdjust(new Date(r.fireAt)).toISOString();
      r.title = String(r.title || "Hermfy").slice(0, 80);
      r.body = String(r.body || "").slice(0, 240);
      r.tag = String(r.tag || "leflow").slice(0, 80);
      r.url = String(r.url || "./").slice(0, 120);
      reminders.push(r);
    }
    /* próximo horário útil consciente do silêncio: candidato de hoje
       já ajustado (23:00 com silêncio = amanhã 8h, mesmo se agora já
       passou das 23:00); se o ajustado já passou, o próximo dia —
       sem pular a manhã seguinte. Vale projetado/orçamento/backup. */
    function nextSlot(hhmm, fallbackHour) {
      for (var i = 0; i < 3; i++) {
        var slot = quietAdjust(atTime(addDays(today, i), hhmm, fallbackHour));
        if (slot.getTime() > now.getTime()) return slot;
      }
      return quietAdjust(atTime(addDays(today, 3), hhmm, fallbackHour));
    }

    var pendentes = (state.movements || []).filter(function (m) {
      return m && m.status === "pendente" &&
        (m.type === "despesa" || m.type === "receita") && !m.noDue &&
        typeof m.date === "string";
    });

    /* (a) vencimento agrupado por data + atrasados agrupados.
       Um aviso por data (hoje/amanhã conforme antecedência), nunca um
       por conta. O rótulo hoje/amanhã/ontem é relativo ao dia em que o
       aviso dispara (silêncio pode empurrar pra manhã seguinte). */
    function agrupado(tipo) {
      var ehReceita = tipo === "receita";
      var antes = (ehReceita ? (notif.receivableBefore || notif.dueBefore) : notif.dueBefore) || "dia";
      var horario = ehReceita ? (notif.receivableTime || notif.dueTime) : notif.dueTime;
      var porData = {};
      pendentes.forEach(function (m) {
        if (m.type !== tipo || m.date < today || m.date > horizon) return;
        (porData[m.date] = porData[m.date] || []).push(m);
      });
      Object.keys(porData).sort().forEach(function (date) {
        var lista = porData[date];
        var total = lista.reduce(function (a, m) { return a + (Number(m.amount) || 0); }, 0);
        [["dia", 0], ["antes", -1]].forEach(function (opt) {
          if (antes !== "ambos" && antes !== opt[0]) return;
          var fire = quietAdjust(atTime(addDays(date, opt[1]), horario, DUE_HOUR));
          /* "antes" já vencido com o "no dia" ainda por vir é duplicado:
             o aviso do dia cobre. Sozinho, ele entra como catch-up com
             rótulo relativo a hoje (dispara na sincronização). */
          if (fire.getTime() <= now.getTime() && antes === "ambos" &&
              opt[0] === "antes") return;
          var entrega = isoDay(fire) < today ? today : isoDay(fire);
          var diff = diffDays(entrega, date);
          var quando = diff === 0 ? "hoje" : diff === 1 ? "amanhã" : "ontem";
          var title, body;
          if (hide) {
            title = ehReceita
              ? (lista.length === 1 ? "Você tem um recebimento " : "Você tem recebimentos ") + quando
              : "Você tem vencimentos " + quando;
            body = ehReceita
              ? "Toque para ver o que está previsto no Hermfy."
              : "Toque para ver os compromissos no Hermfy.";
          } else if (ehReceita) {
            title = lista.length === 1
              ? "Receber " + quando + ": " + lista[0].desc + " · " + fmtMoney(total)
              : "Receber " + quando + ": " + lista.length + " valores · " + fmtMoney(total);
            body = lista.length === 1
              ? "Toque para ver em Próximos compromissos."
              : nomes(lista) + " a receber " + quando + ".";
          } else if (lista.length === 1) {
            title = (quando === "ontem" ? "Venceu ontem: " : "Vence " + quando + ": ") +
              lista[0].desc + " · " + fmtMoney(total);
            body = "Toque para ver em Próximos compromissos.";
          } else {
            title = (quando === "ontem" ? "Ontem venceram " :
              (quando === "hoje" ? "Hoje vencem " : "Amanhã vencem ")) +
              lista.length + " contas · " + fmtMoney(total);
            body = nomes(lista) + (quando === "ontem" ? " venceram ontem." : " vencem " + quando + ".");
          }
          push({
            id: (ehReceita ? "receivable-group:" : "due-group:") + date + ":" + opt[0],
            fireAt: fire.toISOString(),
            title: title,
            body: body,
            tag: ehReceita ? "leflow-receita" : "leflow-vencimento",
            url: "./?go=proximos&grupo=" + (diff === 0 ? "hoje" : "proximos")
          });
        });
      });
    }
    function atrasados(tipo, metaKey) {
      var lista = pendentes.filter(function (m) {
        return m.type === tipo && m.date < today;
      });
      if (!lista.length) { nextMeta[metaKey] = null; return; }
      var ehReceita = tipo === "receita";
      var key = hashIds(lista.map(function (m) { return m.id + ":" + m.date; }));
      var fireAt;
      if (nextMeta[metaKey] && nextMeta[metaKey].key === key && nextMeta[metaKey].fireAt) {
        fireAt = nextMeta[metaKey].fireAt; /* mesmo conjunto: mantém a data já marcada */
      } else {
        var horario = ehReceita ? (notif.receivableTime || notif.dueTime) : notif.dueTime;
        fireAt = quietAdjust(atTime(addDays(today, 1), horario, DUE_HOUR)).toISOString();
        nextMeta[metaKey] = { key: key, fireAt: fireAt };
      }
      var total = lista.reduce(function (a, m) { return a + (Number(m.amount) || 0); }, 0);
      var title, body;
      if (hide) {
        title = ehReceita ? "Você tem recebimentos atrasados" : "Você tem contas atrasadas";
        body = "Toque para revisar o que ficou pendente no Hermfy.";
      } else if (ehReceita) {
        title = lista.length === 1
          ? "A receber atrasado: " + lista[0].desc + " · " + fmtMoney(total)
          : lista.length + " valores a receber atrasados · " + fmtMoney(total);
        body = "Há valores previstos esperando recebimento. Toque para revisar.";
      } else {
        title = lista.length === 1
          ? "Conta atrasada: " + lista[0].desc + " · " + fmtMoney(total)
          : lista.length + " contas atrasadas · " + fmtMoney(total);
        body = "Há contas vencidas esperando efetivação. Toque para revisar os atrasados.";
      }
      push({
        id: (ehReceita ? "receivable-overdue:" : "overdue:") + key + ":" + fireAt.slice(0, 10),
        fireAt: fireAt,
        title: title,
        body: body,
        tag: ehReceita ? "leflow-receita-atrasada" : "leflow-atrasados",
        url: "./?go=proximos&grupo=atrasados"
      });
    }
    if (on.due) {
      agrupado("despesa");
      if (notif.overdue !== false) atrasados("despesa", "overdue");
      else nextMeta.overdue = null;
    } else nextMeta.overdue = null;
    if (on.receivable) {
      agrupado("receita");
      atrasados("receita", "receivableOverdue");
    } else nextMeta.receivableOverdue = null;

    /* (b) orçamento pelo comprometido (gasto do mês + pendente até
       o mês corrente, atrasada anterior inclusa — espelha o
       divisionCalc do app):
       limiar configurável (default 80) e estourou (100), uma vez por
       nível/divisão/mês. Cruzar 80 e depois 100 gera o segundo aviso;
       pular direto pra 100 gera só o de estourou; se o de limiar ainda
       não disparou, ele é substituído pelo de estourou no mesmo horário. */
    if (on.budget) {
      var base = (state.movements || [])
        .filter(function (m) {
          return m && m.type === "receita" && String(m.date).startsWith(month);
        })
        .reduce(function (a, m) { return a + (Number(m.amount) || 0); }, 0);
      var limiarPct = Math.min(100, Math.max(50, Number(notif.budgetPct) || 80));
      (state.divisions || []).forEach(function (div) {
        var limit = divisionLimit(state, div, month, base);
        if (limit <= 0) return;
        /* vocabulário do app: gasto = efetivada, comprometido = pendente;
           o limiar olha a soma, o texto nomeia as duas parcelas */
        var gasto = 0, comprometido = 0;
        (state.movements || []).forEach(function (m) {
          if (!m || m.type !== "despesa" || m.divisionId !== div.id) return;
          if (m.status === "efetivada" && String(m.date).startsWith(month))
            gasto += Number(m.amount) || 0;
          else if (m.status === "pendente" &&
                   String(m.date).slice(0, 7) <= month)
            comprometido += Number(m.amount) || 0;
        });
        var used = gasto + comprometido;
        var level = used >= limit ? "estourou"
          : used >= limit * limiarPct / 100 ? "limiar" : null;
        if (!level) return; /* meta fica: uma vez por mês, sem repetir */
        var bkey = div.id + ":" + month;
        var entry = nextMeta.budget[bkey];
        if (entry && entry.level === "estourou" && level === "limiar") return;
        var fireAt;
        if (entry && entry.level === level && entry.fireAt) {
          fireAt = entry.fireAt;
        } else if (entry && level === "estourou" && entry.fireAt &&
                   new Date(entry.fireAt).getTime() > now.getTime()) {
          fireAt = entry.fireAt; /* upgrade antes de disparar: mesmo horário */
          nextMeta.budget[bkey] = { fireAt: fireAt, level: level };
        } else {
          fireAt = nextSlot(notif.dueTime, DUE_HOUR).toISOString();
          nextMeta.budget[bkey] = { fireAt: fireAt, level: level };
        }
        if (new Date(fireAt).getTime() <= now.getTime() - 24 * 3600 * 1000) return;
        var pct = Math.round(used / limit * 100);
        var title, body;
        if (hide) {
          title = level === "estourou"
            ? "Uma divisão estourou o limite" : "Uma divisão está perto do limite";
          body = "Toque para ver como está o orçamento no Hermfy.";
        } else {
          var parcelas = [];
          if (gasto) parcelas.push("Gasto " + fmtMoney(gasto));
          if (comprometido) parcelas.push((gasto ? "comprometido " : "Comprometido ") +
            fmtMoney(comprometido));
          var soma = parcelas.join(" + ") + " de " + fmtMoney(limit);
          if (level === "estourou") {
            title = div.name + " estourou o limite";
            body = soma + " (" + pct + "%).";
          } else {
            title = div.name + " em " + pct + "% do limite";
            body = soma + ". Ainda dá tempo de segurar o ritmo.";
          }
        }
        push({
          id: "budget:" + bkey + (level === "estourou" ? ":100" : ""),
          fireAt: fireAt,
          title: title,
          body: body,
          tag: "leflow-orcamento-" + div.id,
          url: "./?go=plano&divisao=" + encodeURIComponent(div.id)
        });
      });
    }
    /* limpa flags de meses antigos */
    Object.keys(nextMeta.budget).forEach(function (k) {
      if (!k.endsWith(":" + month)) delete nextMeta.budget[k];
    });

    /* (c) saldo projetado negativo: mesma curva do Relatório (aba Saldo) —
       sobra anterior (saldo inicial + efetivados de meses anteriores),
       realizado até hoje, projetado com efetivados futuros + pendentes
       nas datas deles; pendente atrasado do mês e de meses anteriores
       (v0.48.0) entram no primeiro passo da projeção — mesma verdade
       do Previsto do cartão. Avisa no próximo horário útil, uma vez por mês/dia de
       cruzamento; se recuperar, sai da agenda. */
    if (on.projected) {
      var p = month.split("-").map(Number);
      var days = new Date(p[0], p[1], 0).getDate();
      var corte = Number(today.slice(8, 10));
      var inicial = (Number(state.initialBalance) || 0) +
        (state.movements || [])
          .filter(function (m) {
            return m && m.status === "efetivada" && String(m.date) < month + "-01";
          })
          .reduce(function (a, m) {
            return a + (m.type === "receita" ? m.amount
              : m.type === "despesa" ? -m.amount : 0);
          }, 0);
      var efNet = Array(days + 1).fill(0), pendNet = Array(days + 1).fill(0);
      (state.movements || []).forEach(function (m) {
        if (!m || !String(m.date).startsWith(month) ||
            (m.type !== "receita" && m.type !== "despesa")) return;
        var d = Number(String(m.date).slice(8, 10));
        var sinal = m.type === "receita" ? m.amount : -m.amount;
        if (m.status === "efetivada") efNet[d] += sinal; else pendNet[d] += sinal;
      });
      var pendAtrasado = pendNet.slice(1, corte + 1)
        .reduce(function (a, v) { return a + v; }, 0);
      var pendAnterior = (state.movements || [])
        .filter(function (m) {
          return m && m.status === "pendente" &&
            String(m.date) < month + "-01" &&
            (m.type === "receita" || m.type === "despesa");
        })
        .reduce(function (a, m) {
          return a + (m.type === "receita" ? m.amount : -m.amount);
        }, 0);
      var bal = [inicial];
      for (var d = 1; d <= days; d++) {
        if (d <= corte) bal.push(bal[d - 1] + efNet[d]);
        else bal.push(bal[d - 1] + efNet[d] + pendNet[d] +
          (d === corte + 1 ? pendAtrasado + pendAnterior : 0));
      }
      var crossDay = 0;
      /* projetado de hoje já carrega as atrasadas: se ele está
         negativo, o cruzamento é hoje, não amanhã */
      if (bal[corte] + pendAtrasado + pendAnterior < 0) crossDay = corte;
      else for (var d2 = corte + 1; d2 <= days; d2++)
        if (bal[d2] < 0) { crossDay = d2; break; }
      if (!crossDay) {
        nextMeta.projected = null; /* recuperou: some da agenda */
      } else {
        var fechamento = bal[days] +
          (corte === days ? pendAtrasado + pendAnterior : 0);
        var pkey = month + ":" + crossDay;
        var pFire;
        if (nextMeta.projected && nextMeta.projected.key === pkey &&
            nextMeta.projected.fireAt) {
          pFire = nextMeta.projected.fireAt;
        } else {
          pFire = nextSlot(notif.projectedTime || notif.dueTime, DUE_HOUR).toISOString();
          nextMeta.projected = { key: pkey, fireAt: pFire };
        }
        if (new Date(pFire).getTime() > now.getTime() - 24 * 3600 * 1000) {
          var pTitle, pBody;
          if (hide) {
            pTitle = "Seu saldo projetado pede atenção";
            pBody = "Toque para ver a projeção do mês no Hermfy.";
          } else {
            pTitle = crossDay === corte
              ? "Saldo projetado negativo"
              : "Saldo projetado fica negativo dia " + crossDay;
            pBody = fechamento < 0
              ? "Na projeção atual, o mês fecha em −" + fmtMoney(fechamento) +
                ". Veja a curva no Relatório."
              : "O mês ainda fecha positivo. Veja a curva no Relatório.";
          }
          push({
            id: "projected:" + pkey,
            fireAt: pFire,
            title: pTitle,
            body: pBody,
            tag: "leflow-saldo-projetado",
            url: "./?go=relatorio"
          });
        }
      }
    } else nextMeta.projected = null;

    /* (d) diário condicional: só dispara com movimento efetivado no dia
       ou vencimento/receita amanhã, conforme os dados conhecidos no sync.
       Dia futuro sem nada conhecido não entra na agenda — se registrar
       algo no dia, o sync daquele dia agenda o resumo da noite.
       Horário dentro do silêncio não apaga o diário: ≥22h dispara às
       8h do dia seguinte como resumo de ontem (vencimento/receita do
       dia da entrega viram "hoje"); <8h dispara às 8h do mesmo dia.
       O laço começa ontem pra um sync de manhã, antes das 8h, não
       apagar da agenda o resumo empurrado que ainda vai disparar. */
    if (on.daily) {
      for (var i = -1; i < DAILY_DAYS; i++) {
        var day = addDays(today, i);
        var fire = quietAdjust(atTime(day, notif.dailyTime, DAILY_HOUR));
        if (fire.getTime() <= now.getTime()) continue;
        var entrega = isoDay(fire);
        var rotulo = entrega === day ? "hoje" : "ontem";
        var quando = diffDays(entrega, addDays(day, 1)) === 0 ? "Hoje" : "Amanhã";
        var amanha = addDays(day, 1);
        var saiu = 0, entrou = 0;
        (state.movements || []).forEach(function (m) {
          if (!m || m.date !== day || m.status !== "efetivada") return;
          if (m.type === "despesa") saiu += Number(m.amount) || 0;
          if (m.type === "receita") entrou += Number(m.amount) || 0;
        });
        var vencAmanha = pendentes.filter(function (m) {
          return m.date === amanha && m.type === "despesa";
        });
        var recAmanha = pendentes.filter(function (m) {
          return m.date === amanha && m.type === "receita";
        });
        if (!saiu && !entrou && !vencAmanha.length && !recAmanha.length) continue;
        var dTitle, partes = [];
        var vencTxt = vencAmanha.length === 1
          ? quando + " vence " + vencAmanha[0].desc + "."
          : vencAmanha.length
            ? quando + " vencem " + vencAmanha.length + " contas · " +
              fmtMoney(vencAmanha.reduce(function (a, m) { return a + m.amount; }, 0)) + "."
            : "";
        var recTxt = recAmanha.length
          ? quando + " você tem " +
            fmtMoney(recAmanha.reduce(function (a, m) { return a + m.amount; }, 0)) +
            " a receber."
          : "";
        if (hide) {
          dTitle = "Seu resumo de " + rotulo + " está pronto";
          partes.push("Toque para ver o movimento de " + rotulo + " no Hermfy.");
        } else if (saiu || entrou) {
          dTitle = saiu
            ? "Resumo de " + rotulo + ": saiu " + fmtMoney(saiu)
            : "Resumo de " + rotulo + ": entrou " + fmtMoney(entrou);
          if (saiu && entrou) partes.push("Entrou " + fmtMoney(entrou) + ".");
          if (vencTxt) partes.push(vencTxt);
          if (recTxt) partes.push(recTxt);
          if (!partes.length) partes.push("Você registrou movimento " + rotulo + ".");
        } else {
          dTitle = (vencTxt || recTxt).replace(/\.$/, "");
          if (vencTxt && recTxt) partes.push(recTxt);
          if (!partes.length) partes.push("Veja em Próximos compromissos.");
        }
        push({
          id: "daily:" + day,
          fireAt: fire.toISOString(),
          title: dTitle,
          body: partes.join(" "),
          tag: "leflow-diario",
          url: "./?go=inicio"
        });
      }
    }

    /* (e) backup mensal: 30 dias após o último backup exportado
       (state.lastBackup) ou, sem backup nenhum, 30 dias após a primeira
       ativação conhecida (âncora no meta). Exportar reagenda sozinho. */
    if (on.backup) {
      var lastDay = typeof state.lastBackup === "string" && state.lastBackup
        ? isoDay(new Date(state.lastBackup)) : null;
      if (lastDay && isNaN(new Date(state.lastBackup).getTime())) lastDay = null;
      var anchor = lastDay || nextMeta.backupAnchor || today;
      if (!lastDay && !nextMeta.backupAnchor) nextMeta.backupAnchor = today;
      var dueDay = addDays(anchor, BACKUP_DAYS);
      var bkey2 = "backup:" + dueDay;
      var bFire;
      if (nextMeta.backup && nextMeta.backup.key === bkey2 && nextMeta.backup.fireAt) {
        bFire = nextMeta.backup.fireAt;
      } else {
        var slot = quietAdjust(atTime(dueDay, notif.backupTime, DAILY_HOUR));
        if (slot.getTime() <= now.getTime())
          slot = nextSlot(notif.backupTime, DAILY_HOUR); /* já passou: próximo horário */
        bFire = slot.toISOString();
        nextMeta.backup = { key: bkey2, fireAt: bFire };
      }
      if (new Date(bFire).getTime() > now.getTime() - 24 * 3600 * 1000) {
        var dias = lastDay ? diffDays(lastDay, today) : 0;
        push({
          id: bkey2,
          fireAt: bFire,
          title: hide ? "Hora de revisar seu backup"
            : lastDay
              ? "Último backup há " + Math.max(dias, BACKUP_DAYS) + " dias"
              : "Você ainda não fez backup",
          body: hide
            ? "Toque para abrir o backup no Hermfy."
            : "Seus dados ficam só neste aparelho. Faça um backup quando puder.",
          tag: "leflow-backup",
          url: "./?go=perfil-backup"
        });
      }
    } else {
      nextMeta.backup = null;
      nextMeta.backupAnchor = null;
    }

    /* (f) teto por dia: tipos adiáveis cedem; importantes nunca somem.
       Diário é omitido no dia cheio (resumo de outro dia não faz sentido);
       backup espera o dia seguinte (no máximo uma semana). */
    var contagem = {};
    reminders.forEach(function (r) {
      if (r.id.startsWith("daily:") || r.id.startsWith("backup:")) return;
      var dia = isoDay(new Date(r.fireAt));
      contagem[dia] = (contagem[dia] || 0) + 1;
    });
    reminders = reminders.filter(function (r) {
      if (!r.id.startsWith("daily:")) return true;
      var dia = isoDay(new Date(r.fireAt));
      if ((contagem[dia] || 0) >= DAY_CAP) return false;
      contagem[dia] = (contagem[dia] || 0) + 1;
      return true;
    });
    reminders.forEach(function (r) {
      if (!r.id.startsWith("backup:")) return;
      var fire = new Date(r.fireAt), tentativas = 0;
      while ((contagem[isoDay(fire)] || 0) >= DAY_CAP && tentativas < 7) {
        fire = quietAdjust(atTime(addDays(isoDay(fire), 1),
          notif.backupTime, DAILY_HOUR));
        tentativas++;
      }
      r.fireAt = fire.toISOString();
      if (nextMeta.backup) nextMeta.backup.fireAt = r.fireAt;
    });

    reminders.sort(function (a, b) { return a.fireAt < b.fireAt ? -1 : 1; });
    return { reminders: reminders, meta: nextMeta };
  }

  /* ===== Caixa de exibição do sino (v0.46.1) =====
     O sino NÃO configura: ele exibe o histórico local do Cash.
     Candidatos nascem dos mesmos alertas atuais da agenda push
     (buildReminders), filtrados pro que já é verdade agora:
     vencimento/receita hoje ou amanhã conforme antecedência,
     atrasados, orçamento no limiar/estourou, saldo projetado,
     resumo diário de hoje/ontem e backup vencido. Silêncio só
     segura o push — nunca esconde a inbox. Cada candidato guarda
     texto real e genérico: com valores ocultos, a exibição usa o
     genérico mesmo em entrada antiga, sem nome nem valor. */
  var INBOX_CAP = 50;
  var INBOX_KINDS = ["vencimento", "atrasado", "receita",
    "receita-atrasada", "orcamento", "saldo", "diario", "backup"];

  function inboxGenericText(kind) {
    return {
      vencimento: "Ei! Você tem vencimentos chegando. Confira em Próximos compromissos.",
      atrasado: "Ei! Você tem contas atrasadas. Confira em Próximos compromissos.",
      receita: "Ei! Você tem recebimentos chegando. Confira em Próximos compromissos.",
      "receita-atrasada": "Ei! Você tem recebimentos atrasados. Confira em Próximos compromissos.",
      orcamento: "Ei! Uma divisão do orçamento pede atenção. Confira no Planejamento.",
      saldo: "Ei! Seu saldo projetado pede atenção. Confira no Relatório.",
      diario: "Ei! Seu resumo está pronto. Confira na Início.",
      backup: "Ei! Hora de revisar seu backup. Confira no Perfil."
    }[kind] || "Ei! Você tem um aviso no Hermfy.";
  }
  function limparCorpo(body) {
    return String(body || "")
      .replace(/\s*Toque para [^.]*\./g, "")
      .replace(/\s*Veja a curva no Relatório\./g, "")
      .replace(/\s*Veja em Próximos compromissos\./g, "")
      .trim();
  }
  function frase(texto) {
    texto = String(texto || "").trim();
    if (!texto) return "";
    return /[.!?]$/.test(texto) ? texto : texto + ".";
  }
  function minuscula(texto) {
    texto = String(texto || "").trim();
    return texto ? texto.charAt(0).toLowerCase() + texto.slice(1) : texto;
  }
  function textoInbox(r, kind, nome, generico) {
    var titulo = String(r.title || "").trim();
    var corpo = limparCorpo(r.body);
    if (kind === "diario" && r._ontem) {
      titulo = titulo.replace(/Resumo de hoje/g, "Resumo de ontem")
        .replace(/resumo de hoje/g, "resumo de ontem")
        .replace(/^Amanhã vence/, "Hoje vence")
        .replace(/^Amanhã vencem/, "Hoje vencem")
        .replace(/^Amanhã você/, "Hoje você");
      corpo = corpo.replace(/Amanhã vence/g, "Hoje vence")
        .replace(/Amanhã vencem/g, "Hoje vencem")
        .replace(/Amanhã você/g, "Hoje você")
        .replace(/movimento de hoje/g, "movimento de ontem");
    }
    var base = frase(titulo) + (corpo && corpo !== titulo ? " " + frase(corpo) : "");
    if (generico) return "Ei! " + base;
    var quem = String(nome || "").trim();
    if (!quem) return base;
    if (kind === "atrasado" || kind === "receita-atrasada")
      return "Ei, " + quem + ": " + minuscula(base);
    if (kind === "orcamento") return "Olha só, " + quem + ": " + minuscula(base);
    if (kind === "saldo") return quem + ", atenção: " + minuscula(base);
    return quem + ", " + minuscula(base);
  }
  function kindInbox(id) {
    if (id.startsWith("due-group:")) return "vencimento";
    if (id.startsWith("overdue:")) return "atrasado";
    if (id.startsWith("receivable-group:")) return "receita";
    if (id.startsWith("receivable-overdue:")) return "receita-atrasada";
    if (id.startsWith("budget:")) return "orcamento";
    if (id.startsWith("projected:")) return "saldo";
    if (id.startsWith("daily:")) return "diario";
    if (id.startsWith("backup:")) return "backup";
    return null;
  }
  function buildInboxAlerts(state, now) {
    now = now || new Date();
    var today = isoDay(now), tomorrow = addDays(today, 1);
    var yesterday = addDays(today, -1);
    function agenda(hide, quando) {
      var copia = Object.assign({}, state, {
        hide: hide,
        notif: Object.assign({}, state.notif || {}, { quiet: false })
      });
      var meta = state.inboxBackupAnchor
        ? { backupAnchor: state.inboxBackupAnchor } : null;
      return buildReminders(copia, quando, meta).reminders;
    }
    /* agora + começo de hoje/ontem: o diário cujo horário já passou
       continua sendo o resumo atual; ontem só entra se ainda não
       tiver sido gerado ontem (a chave daily:DATA dedupe). */
    var fontes = [
      { quando: now, ontem: false },
      { quando: atHour(today, 0), ontem: false },
      { quando: atHour(yesterday, 0), ontem: true }
    ];
    var reais = {}, genericos = {};
    fontes.forEach(function (f) {
      agenda(false, f.quando).forEach(function (r) {
        /* ontem só empresta o resumo diário: os outros alertas são
           julgados com a verdade de hoje, sem duplicar projetado */
        if (f.ontem && r.id !== "daily:" + yesterday) return;
        if (!reais[r.id]) reais[r.id] = Object.assign({}, r, { _ontem: f.ontem });
      });
      agenda(true, f.quando).forEach(function (r) {
        if (f.ontem && r.id !== "daily:" + yesterday) return;
        if (!genericos[r.id]) genericos[r.id] = Object.assign({}, r, { _ontem: f.ontem });
      });
    });
    var candidatos = [], chaves = {};
    Object.keys(reais).forEach(function (id) {
      var r = reais[id], kind = kindInbox(id);
      if (!kind) return;
      var key = id, rank = 50;
      if (kind === "vencimento" || kind === "receita") {
        var partes = id.split(":");
        var data = partes[1], opt = partes[2];
        var antes = kind === "receita"
          ? ((state.notif || {}).receivableBefore || (state.notif || {}).dueBefore)
          : (state.notif || {}).dueBefore;
        if (data === today) {
          /* com "os dois", o aviso do dia cobre o da véspera */
          if (antes === "ambos" && opt !== "dia") return;
          rank = kind === "vencimento" ? 30 : 31;
        } else if (data === tomorrow && opt === "antes") {
          rank = kind === "vencimento" ? 40 : 41;
        } else return;
      } else if (kind === "atrasado" || kind === "receita-atrasada") {
        /* mesmo conjunto atrasado: uma entrada por dia, não por save */
        key = id.replace(/:\d{4}-\d{2}-\d{2}$/, "") + ":" + today;
        rank = kind === "atrasado" ? 10 : 11;
      } else if (kind === "orcamento") {
        rank = id.endsWith(":100") ? 21 : 35;
      } else if (kind === "saldo") {
        rank = 20;
      } else if (kind === "diario") {
        var dia = id.slice("daily:".length);
        if (dia !== today && dia !== yesterday) return;
        /* diário da inbox só no horário configurado ou depois
           (uma entrada por dia pela chave daily:DATA) */
        if (dia === today) {
          var horaDiario = atTime(today,
            (state.notif || {}).dailyTime, DAILY_HOUR);
          if (now.getTime() < horaDiario.getTime()) return;
        }
        r._ontem = dia === yesterday;
        rank = dia === today ? 45 : 46;
      } else if (kind === "backup") {
        var devido = id.slice("backup:".length);
        if (devido > today) return; /* ainda não venceu: só push futuro */
        rank = 48;
      }
      if (chaves[key]) return;
      chaves[key] = true;
      var g = genericos[id];
      if (g) g._ontem = r._ontem;
      candidatos.push({
        key: key,
        kind: kind,
        text: textoInbox(r, kind, state.userName, false),
        genericText: g ? textoInbox(g, kind, "", true)
          : inboxGenericText(kind),
        url: r.url,
        _rank: rank
      });
    });
    candidatos.sort(function (a, b) {
      return a._rank - b._rank || (a.key < b.key ? -1 : 1);
    });
    candidatos.forEach(function (c) { delete c._rank; });
    return candidatos;
  }
  function normalizeInbox(list) {
    var vistos = {}, out = [];
    (Array.isArray(list) ? list : []).forEach(function (n) {
      if (!n || typeof n.key !== "string" || !n.key || n.key.length > 220)
        return;
      if (vistos[n.key]) return;
      var kind = INBOX_KINDS.includes(n.kind) ? n.kind : "diario";
      var created = new Date(n.createdAt);
      if (isNaN(created.getTime())) created = new Date(0);
      if (created.getTime() > Date.now() + 5 * 60 * 1000)
        created = new Date(); /* futuro importado não pina no topo */
      var url = typeof n.url === "string" &&
        /^\.\/\?go=(proximos|pendentes|plano|relatorio|perfil-backup|inicio)(&|$)/.test(n.url)
        ? n.url.slice(0, 120) : "./?go=inicio";
      vistos[n.key] = true;
      out.push({
        key: n.key,
        kind: kind,
        text: String(n.text || inboxGenericText(kind)).slice(0, 600),
        genericText: String(n.genericText || inboxGenericText(kind)).slice(0, 600),
        url: url,
        createdAt: created.toISOString(),
        read: !!n.read
      });
    });
    out.sort(function (a, b) {
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
    return capInbox(out);
  }
  function capInbox(list) {
    var out = list.slice();
    while (out.length > INBOX_CAP) {
      var idx = -1;
      for (var i = out.length - 1; i >= 0; i--)
        if (out[i].read) { idx = i; break; }
      out.splice(idx >= 0 ? idx : out.length - 1, 1);
    }
    return out;
  }
  /* Mescla candidatos sem duplicar e sem apagar histórico resolvido:
     alerta que some da verdade atual continua na caixa. */
  function mergeInbox(existing, candidates, now) {
    now = now || new Date();
    var out = normalizeInbox(existing);
    var vistos = {};
    out.forEach(function (n) { vistos[n.key] = true; });
    var novos = [];
    (candidates || []).forEach(function (c) {
      if (!c || vistos[c.key]) return;
      vistos[c.key] = true;
      novos.push({
        key: c.key, kind: c.kind, text: c.text,
        genericText: c.genericText, url: c.url,
        createdAt: now.toISOString(), read: false
      });
    });
    return capInbox(novos.concat(out));
  }


  return {
    buildReminders: buildReminders,
    buildInboxAlerts: buildInboxAlerts,
    normalizeInbox: normalizeInbox,
    mergeInbox: mergeInbox,
    inboxGenericText: inboxGenericText
  };
});
