/* ═══════════════════════════════════════════
   Render · Inicio
   ═══════════════════════════════════════════ */

window.QA = window.QA || {};
QA.render = QA.render || {};

QA.render.home = async function () {
  const el = document.getElementById("view-inicio");
  if (!el) return;

  el.innerHTML = (QA.skel ? QA.skel.page('home') : '<div class="empty-state"><p>Cargando…</p></div>');

  let activas = [];
  try {
    activas = await QA.data.getActiveJornadas();
  } catch (err) {
    console.error(err);
    el.innerHTML =
      '<div class="empty-state"><div class="empty-icon">⚠️</div><p>No se pudieron cargar las jornadas</p></div>';
    return;
  }

  if (!activas || !activas.length) {
    el.innerHTML =
      '<div class="empty-state"><div class="empty-icon">📅</div><p>No hay jornadas aún</p></div>';
    return;
  }

  const escape = QA.utils.escape;

  function greetingBlock() {
    var now = new Date();
    var h = now.getHours();
    var saludo =
      h < 12 ? "Buenos días" : h < 19 ? "Buenas tardes" : "Buenas noches";
    var fecha = now.toLocaleDateString("es-MX", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    // Capitalizar primera letra del weekday
    fecha = fecha.charAt(0).toUpperCase() + fecha.slice(1);
    return (
      '<div class="home-welcome">' +
      '<p class="home-greet">' +
      saludo +
      ". <span>Bienvenido</span></p>" +
      '<p class="home-date">' +
      fecha +
      "</p></div>"
    );
  }


  const tvLinks = [
    {
      name: "Planeta Play",
      url: "https://planetaplay.com/",
      note: "Transmisiones deportivas",
    },
    {
      name: "NoVePartidos",
      url: "https://www.noveopartidos.xyz/index.html",
      note: "Partidos en vivo",
    },
    {
      name: "LaCancha.TV",
      url: "https://lacancha.tv/es",
      note: "Se recomienda Brave (menos publicidad)",
    },
  ];

  function tvSection() {
    return (
      '<h3 class="section-title">TV Deportes en vivo</h3>' +
      '<div class="tv-block">' +
      '<p class="tv-intro">Enlaces externos para seguir partidos. Ábrelos en el navegador o copia el link.</p>' +
      tvLinks
        .map(function (t, i) {
          return (
            '<div class="tv-card" data-tv-idx="' +
            i +
            '">' +
            '<div class="tv-card-main">' +
            '<div class="tv-name">' +
            escape(t.name) +
            '</div><div class="tv-note">' +
            escape(t.note) +
            '</div></div>' +
            '<div class="tv-actions">' +
            '<a class="tv-btn tv-open" href="' +
            escape(t.url) +
            '" target="_blank" rel="noopener noreferrer">Abrir</a>' +
            '<button type="button" class="tv-btn tv-copy" data-copy="' +
            escape(t.url) +
            '">Copiar</button>' +
            "</div></div>"
          );
        })
        .join("") +
      '<div class="tv-disclaimer">' +
      "<strong>Aviso:</strong> Quiniela Arcángel <em>no opera ni controla</em> estas plataformas. " +
      "Son sitios de terceros: pueden cambiar, fallar, mostrar publicidad o contenido no verificado. " +
      "Úsalas bajo tu propio criterio; no nos hacemos responsables de su disponibilidad, " +
      "seguridad ni del material que publiquen." +
      "</div></div>"
    );
  }


  function heroCard(j) {
    const isLive = j.estado === "activa";
    const badge = isLive
      ? '<span class="live-badge"><span class="live-dot"></span> EN VIVO</span>'
      : '<span class="date-badge date-done">Finalizada</span>';
    const seasonTag = j.season ? " · " + escape(j.season) : "";
    const mode = j.modeLabel || j.mode || "Sencilla";
    const isGoleo = String(j.mode || "").toUpperCase().indexOf("GOLE") !== -1;
    return (
      '<div class="home-hero-card' +
      (isGoleo ? " home-hero-goleo" : "") +
      '" data-jornada-id="' +
      escape(j.id) +
      '">' +
      '<div class="home-hero-top">' +
      '<span class="comp-badge">' +
      escape(j.competencia) +
      seasonTag +
      "</span>" +
      badge +
      "</div>" +
      '<h2 class="home-hero-title">' +
      escape(j.nombre) +
      "</h2>" +
      '<div class="home-mode-row">' +
      '<span class="mode-chip' +
      (isGoleo ? " mode-goleo" : " mode-sencilla") +
      '">' +
      escape(mode) +
      "</span>" +
      (j.price != null
        ? '<span class="mode-price">' + QA.utils.money(j.price) + "</span>"
        : "") +
      "</div>" +
      '<p class="home-hero-meta">' +
      j.partidosJugados +
      " de " +
      j.partidosTotal +
      " partidos · " +
      j.participantes +
      " participantes" +
      (j.dateLabel ? " · " + escape(j.dateLabel) : "") +
      "</p>" +
      '<div class="home-hero-cta">Ver jornada →</div>' +
      "</div>"
    );
  }

  var heroes = "";
  if (activas && activas.length > 1) {
    heroes =
      '<h3 class="section-title">Jornadas activas</h3>' +
      '<div class="home-heroes">' +
      activas.map(heroCard).join("") +
      "</div>";
  } else if (activas && activas.length === 1) {
    heroes = heroCard(activas[0]);
  } else {
    heroes =
      '<div class="empty-state" style="padding:20px 12px"><p>No hay jornadas activas</p></div>';
  }

  el.innerHTML =
    greetingBlock() +
    '<div id="home-playoff-widget" style="display:none"></div>' +
    '<div id="home-advanced-widget" style="display:none"></div>' +
    heroes +
    '<div id="home-last-jornadas">' +
    '<p class="skel-msg" style="padding:8px 0">Cargando últimas jornadas…</p></div>' +
    '<h3 class="section-title">Accesos rápidos</h3>' +
    '<div class="quick-links">' +
    '<button type="button" class="quick-btn" data-view="jornadas">' + (QA.icons && QA.icons.calendar ? QA.icons.calendar : '') + ' Jornadas</button>' +
    '<button type="button" class="quick-btn" data-view="historial">' + (QA.icons && QA.icons.scroll ? QA.icons.scroll : '') + ' Historial</button>' +
    '<button type="button" class="quick-btn" data-view="tabla">' + (QA.icons && QA.icons.table ? QA.icons.table : '') + ' Tabla</button>' +
    '<button type="button" class="quick-btn" data-cal="1">' + (QA.icons && QA.icons.calendar ? QA.icons.calendar : '') + ' Calendario MX</button>' +
    '<button type="button" class="quick-btn" data-open-reglas="1">' + (QA.icons && QA.icons.rules ? QA.icons.rules : '') + ' Reglas / Términos</button>' +
    "</div>" +
    tvSection() +
    (QA.render.equiposHomeSection ? QA.render.equiposHomeSection() : '') +
    '<h3 class="section-title" id="home-scorers-title">Goleadores Liga MX</h3>' +
    '<div id="home-scorers"><p class="skel-msg">Cargando goleadores…</p></div>' +
    '<h3 class="section-title">Tabla Liga MX · Top 6</h3>' +
    '<div id="home-mini-tabla"></div>' +
    '<footer class="app-credit">' +
    '<div class="app-credit-brand">Resultados Quiniela Arcángel®</div>' +
    '<div class="app-credit-dev">Desarrollado por <strong>Luis Arturo</strong></div>' +
    '<div class="app-credit-ai">con ayuda de Inteligencia Artificial<br/>Grok (xAI) · ChatGPT (OpenAI) · Claude (Anthropic)</div>' +
    "</footer>";

  const box = el.querySelector("#home-mini-tabla");
  if (box) box.innerHTML = '<p class="skel-msg">Cargando tabla…</p>';
  let standings = { rows: [] };
  try {
    standings = await QA.data.getStandingsAsync();
  } catch (_) {}
  const mini = (standings.rows || []).slice(0, 6);
  if (box) {
    if (!mini.length) {
      box.innerHTML = '<p class="st-note">Sin datos de tabla</p>';
    } else box.innerHTML =
      '<div class="tabla-wrap"><table class="standings-table"><thead><tr>' +
      "<th>#</th><th>Equipo</th><th>PJ</th><th>Pts</th></tr></thead><tbody>" +
      mini
        .map(function (r) {
          return (
            '<tr class="' +
            (r.zone ? "zone-" + r.zone : "") +
            '"><td>' +
            r.pos +
            '</td><td><div class="team-cell"><img src="' +
            escape(r.logo) +
            '" alt="" onerror="this.style.display=\'none\'"><span>' +
            escape(r.team) +
            "</span></div></td><td>" +
            r.pj +
            '</td><td class="pts-cell">' +
            r.pts +
            "</td></tr>"
          );
        })
        .join("") +
      "</tbody></table></div>" +
      '<p style="margin-top:10px;text-align:right">' +
      '<button type="button" class="quick-btn" data-view="tabla" style="display:inline-block;padding:8px 14px">Ver tabla completa →</button></p>';
  }

    if (QA.reglas) QA.reglas.bindTriggers(el);

  el.querySelectorAll(".quick-btn[data-cal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      QA.render._tablaSub = "calendario";
      QA.app.showView("tabla");
    });
  });

  
  // Mi boleta destacada en cada hero
  (async function enrichMyBoleta() {
    if (!QA.myBoleta || !QA.data || !QA.data.loadPoolDetail) return;
    for (const j of activas) {
      try {
        if (!QA.myBoleta.get(j.id)) continue;
        const detail = await QA.data.loadPoolDetail(j.id);
        const lb = detail.leaderboard || [];
        const info = QA.myBoleta.rankOf(j.id, lb);
        if (!info) continue;
        const isGoleo = !!detail.isGoleo;
        const card = el.querySelector('.home-hero-card[data-jornada-id="' + j.id + '"]');
        if (!card) continue;
        if (card.querySelector(".home-my-chip")) continue;
        const chip = document.createElement("div");
        chip.innerHTML = QA.myBoleta.homeChipHtml(j.id, info, isGoleo);
        const cta = card.querySelector(".home-hero-cta");
        if (cta) card.insertBefore(chip.firstChild, cta);
        else card.appendChild(chip.firstChild);
      } catch (e) {
        console.warn("home my-boleta", e);
      }
    }
  })();

if (QA.render.bindEquiposHome) QA.render.bindEquiposHome(el);

  // Goleadores Liga MX
  (async function () {
    var box = el.querySelector("#home-scorers");
    var title = el.querySelector("#home-scorers-title");
    if (!box) return;
    try {
      var data =
        QA.data && QA.data.getLigaMxScorersAsync
          ? await QA.data.getLigaMxScorersAsync(10)
          : null;
      if (!data || !data.rows || !data.rows.length) {
        box.innerHTML =
          '<p class="skel-msg">No hay goleadores disponibles</p>';
        return;
      }
      if (title && data.season) {
        title.textContent = "Goleadores Liga MX · " + data.season;
      }
      var rows = data.rows
        .map(function (r) {
          return (
            "<tr>" +
            "<td>" +
            r.rank +
            "</td><td>" +
            (window.QA && QA.utils && QA.utils.escape ? QA.utils.escape : function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');})(r.name) +
            "</td><td>" +
            (window.QA && QA.utils && QA.utils.escape ? QA.utils.escape : function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');})(r.pos) +
            "</td><td>" +
            (window.QA && QA.utils && QA.utils.escape ? QA.utils.escape : function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');})(r.nat) +
            "</td><td>" +
            (window.QA && QA.utils && QA.utils.escape ? QA.utils.escape : function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');})(r.team) +
            '</td><td class="eqd-goals">' +
            r.goals +
            "</td></tr>"
          );
        })
        .join("");
      box.innerHTML =
        '<div class="eqd-table-wrap home-scorers-wrap"><table class="eqd-table"><thead><tr>' +
        "<th>#</th><th>Jugador</th><th>Pos</th><th>Nac.</th><th>Equipo</th><th>Goles</th>" +
        "</tr></thead><tbody>" +
        rows +
        "</tbody></table></div>" +
        (data.source
          ? '<p class="eqd-note">Fuente: ' + (window.QA && QA.utils && QA.utils.escape ? QA.utils.escape : function(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');})(data.source) + "</p>"
          : "");
    } catch (err) {
      console.warn("home scorers", err);
      box.innerHTML =
        '<p class="skel-msg">No se pudieron cargar los goleadores</p>';
    }
  })();



  
  // Widget de fase actual + equipos que ya avanzaron
  (async function loadPlayoffWidget() {
    var box = el.querySelector("#home-playoff-widget");
    var advBox = el.querySelector("#home-advanced-widget");
    if (!box) return;
    try {
      // Traer scoreboard de los últimos 10 días para capturar todas las series de la fase
      var allEvents = [];
      var typeName = "";
      var now = new Date();
      for (var d = 0; d < 10; d++) {
        var dt = new Date(now);
        dt.setDate(dt.getDate() - d);
        var ds = dt.getFullYear() + ("0"+(dt.getMonth()+1)).slice(-2) + ("0"+dt.getDate()).slice(-2);
        try {
          var res = await fetch("https://site.api.espn.com/apis/site/v2/sports/soccer/mex.1/scoreboard?dates=" + ds, {
            headers: { Accept: "application/json" }
          });
          if (!res.ok) continue;
          var data = await res.json();
          if (!typeName && data.leagues && data.leagues[0] && data.leagues[0].season && data.leagues[0].season.type) {
            typeName = data.leagues[0].season.type.name || "";
          }
          (data.events || []).forEach(function (ev) {
            // Evitar duplicados por id
            if (!allEvents.some(function (x) { return x.id === ev.id; })) allEvents.push(ev);
          });
        } catch (_) {}
      }
      if (!typeName) { box.style.display = "none"; if (advBox) advBox.style.display = "none"; return; }
      var phaseMap = {
        "Apertura - Quarterfinals": { label: "Cuartos de Final", next: "Semifinal al momento", key: "cuartos" },
        "Apertura - Semifinals": { label: "Semifinales", next: "Final al momento", key: "semis" },
        "Apertura - Final": { label: "Final", next: null, key: "final" },
        "Clausura - Quarterfinals": { label: "Cuartos de Final", next: "Semifinal al momento", key: "cuartos" },
        "Clausura - Semifinals": { label: "Semifinales", next: "Final al momento", key: "semis" },
        "Clausura - Final": { label: "Final", next: null, key: "final" }
      };
      var phase = phaseMap[typeName];
      if (!phase) { box.style.display = "none"; if (advBox) advBox.style.display = "none"; return; }

      // Filtrar eventos de la fase actual; si aún no hay series de la fase nueva,
      // usar los ganadores de la fase anterior como equipos actuales
      var phaseKey = (typeName || "").toLowerCase();
      var events = allEvents.filter(function (ev) {
        var series = (ev.competitions && ev.competitions[0] && ev.competitions[0].series) || {};
        var title = (series.title || "").toLowerCase();
        if (phaseKey.indexOf("quarter") >= 0) return title.indexOf("quarter") >= 0;
        if (phaseKey.indexOf("semi") >= 0) return title.indexOf("semi") >= 0 || title.indexOf("quarter") >= 0;
        if (phaseKey.indexOf("final") >= 0 && phaseKey.indexOf("semi") < 0) {
          return title.indexOf("final") >= 0 || title.indexOf("semi") >= 0;
        }
        return false;
      });

      // Si estamos en Semifinales y no hay series de semi aún, los equipos actuales son los que avanzaron de Cuartos
      var isTransitionToSemi = phaseKey.indexOf("semi") >= 0 && !events.some(function (ev) {
        var t = ((ev.competitions && ev.competitions[0] && ev.competitions[0].series && ev.competitions[0].series.title) || "").toLowerCase();
        return t.indexOf("semi") >= 0;
      });
      var teams = {};
      var advanced = {};

      events.forEach(function (ev) {
        var comp = (ev.competitions && ev.competitions[0]) || {};
        var series = comp.series || {};
        var comps = comp.competitors || [];
        comps.forEach(function (c) {
          var t = c.team || {};
          var name = t.displayName || t.shortDisplayName || "";
          if (!name) return;
          var logo = (t.logos && t.logos[0] && t.logos[0].href) || (QA.data && QA.data.teamLogo ? QA.data.teamLogo(name) : "");
          if (!teams[name]) teams[name] = { name: name, logo: logo };
          // Solo marcar como "avanzó" si la serie es de la FASE ACTUAL y ya terminó
          var seriesTitle = (series.title || "").toLowerCase();
          var isCurrentPhaseSeries = false;
          if (phaseKey.indexOf("quarter") >= 0) isCurrentPhaseSeries = seriesTitle.indexOf("quarter") >= 0;
          else if (phaseKey.indexOf("semi") >= 0) isCurrentPhaseSeries = seriesTitle.indexOf("semi") >= 0;
          else if (phaseKey.indexOf("final") >= 0 && phaseKey.indexOf("semi") < 0) isCurrentPhaseSeries = seriesTitle.indexOf("final") >= 0 && seriesTitle.indexOf("semi") < 0;

          if (series.completed && isCurrentPhaseSeries) {
            var scs = series.competitors || [];
            var sc = scs.find(function (x) { return x.id === t.id || x.uid === t.uid; });
            var isWinner = false;
            if (sc && sc.winner) {
              isWinner = true;
            } else if (sc && sc.aggregateScore != null) {
              var maxAgg = Math.max.apply(null, scs.map(function (x) { return Number(x.aggregateScore) || 0; }));
              if (Number(sc.aggregateScore) === maxAgg && maxAgg > 0) {
                var same = scs.filter(function (x) { return Number(x.aggregateScore) === maxAgg; });
                if (same.length === 1) isWinner = true;
              }
            }
            if (isWinner) {
              advanced[name] = { name: name, logo: logo };
            }
          }
        });
      });

      var list = Object.keys(teams).map(function (k) { return teams[k]; });
      var advList = Object.keys(advanced).map(function (k) { return advanced[k]; });

      // Cuando la fase es Semifinales, el widget principal muestra los que avanzaron de Cuartos
      if (phaseKey.indexOf("semi") >= 0) {
        // Equipos que están actualmente en series de Semifinal (pueden no estar todos aún)
        var semiTeams = {};
        events.forEach(function (ev) {
          var series = (ev.competitions && ev.competitions[0] && ev.competitions[0].series) || {};
          var title = (series.title || "").toLowerCase();
          if (title.indexOf("semi") >= 0) {
            var comps = (ev.competitions[0].competitors) || [];
            comps.forEach(function (c) {
              var n = (c.team && (c.team.displayName || c.team.shortDisplayName)) || "";
              if (n) semiTeams[n] = true;
            });
          }
        });

        // Los clasificados a Semifinal son los ganadores de series de Cuartos
        var quarterWinners = {};
        events.forEach(function (ev) {
          var series = (ev.competitions && ev.competitions[0] && ev.competitions[0].series) || {};
          var title = (series.title || "").toLowerCase();
          if (title.indexOf("quarter") >= 0 && series.completed) {
            var scs = series.competitors || [];
            var maxAgg = Math.max.apply(null, scs.map(function (x) { return Number(x.aggregateScore) || 0; }));
            scs.forEach(function (sc) {
              var isW = sc.winner || (maxAgg > 0 && Number(sc.aggregateScore) === maxAgg && scs.filter(function (x) { return Number(x.aggregateScore) === maxAgg; }).length === 1);
              if (isW) {
                // Buscar nombre del equipo
                var comps = (ev.competitions[0].competitors) || [];
                comps.forEach(function (c) {
                  if (c.team && (c.team.id === sc.id || c.team.uid === sc.uid)) {
                    var n = c.team.displayName || c.team.shortDisplayName || "";
                    if (n) quarterWinners[n] = true;
                  }
                });
              }
            });
          }
        });

        // Widget principal: unión de ganadores de Cuartos + equipos ya en series de Semi
        var current = {};
        Object.keys(quarterWinners).forEach(function (n) { current[n] = true; });
        Object.keys(semiTeams).forEach(function (n) { current[n] = true; });
        if (Object.keys(current).length) {
          list = list.filter(function (t) { return current[t.name]; });
        }

        // "Final al momento": solo quienes ya avanzaron de una serie de Semifinal
        advList = advList.filter(function (t) { return semiTeams[t.name]; });
      }

      function makeChips(arr) {
        return arr.map(function (t) {
          var logoHtml = t.logo
            ? '<img src="' + t.logo + '" alt="" onerror="this.style.display=\'none\'">'
            : '<span class="pw-ini">' + t.name.slice(0, 2).toUpperCase() + "</span>";
          return '<div class="pw-team">' + logoHtml + '<span>' + t.name + "</span></div>";
        }).join("");
      }

      if (list.length) {
        box.innerHTML =
          '<div class="playoff-widget">' +
          '<div class="pw-label">' + phase.label + " · Liga MX</div>" +
          '<div class="pw-teams">' + makeChips(list) + "</div></div>";
        box.style.display = "block";
      } else {
        box.style.display = "none";
      }

      if (advBox && phase.next && advList.length) {
        advBox.innerHTML =
          '<div class="playoff-widget advanced">' +
          '<div class="pw-label">' + phase.next + " · Liga MX</div>" +
          '<div class="pw-teams">' + makeChips(advList) + "</div></div>";
        advBox.style.display = "block";
      } else if (advBox) {
        advBox.style.display = "none";
      }

      // Modal de ganadores cuando toda la fase terminó
      var allDone = events.length > 0 && events.every(function (ev) {
        var st = ev.status && ev.status.type && ev.status.type.name;
        return st === "STATUS_FULL_TIME";
      });
      var modalKey = "qa_playoff_modal_" + phase.key + "_" + (new Date().getFullYear());
      if (allDone && advList.length && !localStorage.getItem(modalKey)) {
        var nextLabel = phase.next ? phase.next.replace(" al momento", "") : "siguiente fase";
        showPlayoffWinnersModal(nextLabel, advList);
        localStorage.setItem(modalKey, "1");
      }
    } catch (err) {
      console.warn("playoff widget", err);
      box.style.display = "none";
      if (advBox) advBox.style.display = "none";
    }
  })();

  function showPlayoffWinnersModal(phaseLabel, teams) {
    var existing = document.getElementById("playoff-winners-modal");
    if (existing) existing.remove();
    var chips = teams.map(function (t) {
      var logo = t.logo ? '<img src="' + t.logo + '" alt="">' : "";
      return '<div class="pwm-team">' + logo + "<span>" + t.name + "</span></div>";
    }).join("");
    var modal = document.createElement("div");
    modal.id = "playoff-winners-modal";
    modal.className = "pwm-backdrop";
    modal.innerHTML =
      '<div class="pwm-card">' +
      '<div class="pwm-kicker">Avanzan a</div>' +
      '<h3 class="pwm-title">' + phaseLabel + "</h3>" +
      '<p class="pwm-sub">Equipos clasificados</p>' +
      '<div class="pwm-teams">' + chips + "</div>" +
      '<button type="button" class="pwm-close" id="pwm-close">Cerrar</button>' +
      "</div>";
    document.body.appendChild(modal);
    document.getElementById("pwm-close").onclick = function () { modal.remove(); };
    modal.onclick = function (e) { if (e.target === modal) modal.remove(); };
  }


  el.querySelectorAll(".home-hero-card").forEach(function (hero) {
    hero.addEventListener("click", function () {
      QA.app.openJornada(hero.getAttribute("data-jornada-id"));
    });
  });

  // Últimas jornadas finalizadas + resumen
  (async function loadLastJornadas() {
    var box = el.querySelector("#home-last-jornadas");
    if (!box || !QA.resumen || !QA.resumen.loadRecentFinished) {
      if (box) box.innerHTML = "";
      return;
    }
    try {
      var recent = await QA.resumen.loadRecentFinished(2);
      if (!recent.length) {
        box.innerHTML = "";
        return;
      }
      box.innerHTML =
        '<h3 class="section-title">Últimas jornadas</h3>' +
        '<div class="last-jornadas-list">' +
        recent.map(function (item) {
          return QA.resumen.homeCardHtml(item);
        }).join("") +
        "</div>";

      box._recentDetails = {};
      recent.forEach(function (item) {
        if (item.detail && item.jornada) {
          box._recentDetails[item.jornada.id] = item.detail;
        }
      });

      box.querySelectorAll("[data-action]").forEach(function (btn) {
        btn.addEventListener("click", function (e) {
          e.preventDefault();
          e.stopPropagation();
          var id = btn.getAttribute("data-id");
          var action = btn.getAttribute("data-action");
          if (action === "open") {
            QA.app.openJornada(id);
            return;
          }
          if (action === "resumen") {
            var detail = box._recentDetails && box._recentDetails[id];
            if (detail && QA.resumen) {
              QA.resumen.show(detail);
            } else if (QA.data && QA.data.loadPoolDetail) {
              btn.disabled = true;
              QA.data
                .loadPoolDetail(id)
                .then(function (d) {
                  btn.disabled = false;
                  if (QA.resumen) QA.resumen.show(d);
                })
                .catch(function () {
                  btn.disabled = false;
                });
            }
          }
        });
      });
    } catch (err) {
      console.warn("home last jornadas", err);
      if (box) box.innerHTML = "";
    }
  })();

  el.querySelectorAll(".tv-copy").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      var url = btn.getAttribute("data-copy") || "";
      function ok() {
        var prev = btn.textContent;
        btn.textContent = "Copiado";
        btn.classList.add("copied");
        setTimeout(function () {
          btn.textContent = prev;
          btn.classList.remove("copied");
        }, 1600);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(ok).catch(function () {
          window.prompt("Copia el enlace:", url);
        });
      } else {
        window.prompt("Copia el enlace:", url);
      }
    });
  });
};
