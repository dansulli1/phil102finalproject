/* Renders the season. The rules live in engine.js. */
(function () {
  const app = document.getElementById("app");
  const SAVE = "under-center-v2";
  const engine = window.QBEngine;
  let state = null;

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function signed(n) {
    return n > 0 ? "+" + n : String(n);
  }

  function load() {
    try {
      const raw = localStorage.getItem(SAVE);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || data.version !== 2) return null;
      return data;
    } catch (err) {
      return null;
    }
  }

  function persist() {
    if (!state) return;
    try {
      localStorage.setItem(SAVE, JSON.stringify(state));
    } catch (err) {
      /* A full disk should not trap the player on the choice they just made. */
    }
  }

  function wipe() {
    localStorage.removeItem(SAVE);
    state = null;
    render();
  }

  function board() {
    const leader = engine.leaderScore(state);
    const health = engine.healthLabel(state.health);
    const elig = engine.eligibility(state);
    const eligClass = elig === "Eligible" ? "chip" : "chip warn";
    const healthClass = health === "Healthy" ? "chip" : "chip warn";
    return (
      '<header class="board">' +
      '<div class="board-top"><div class="brand">Hartwell <span>Hawks</span></div>' +
      '<div class="board-meta"><span>' + esc(weekName()) + "</span><span>" +
      state.wins + "–" + state.losses + "</span></div></div>" +
      '<div class="jersey">' + esc(state.jersey) + " · QB · 12</div>" +
      '<div class="spectra">' +
      spectrum("Leader", leader, "The room drifts", "They follow") +
      spectrum("Player", state.play, "Along for it", "Runs the game") +
      "</div>" +
      '<div class="board-foot"><div class="chips"><span class="' + healthClass + '">' + esc(health) +
      '</span><span class="' + eligClass + '">' + esc(elig) + "</span></div>" +
      '<button class="ghost" type="button" data-action="log">Season log</button></div></header>'
    );
  }

  function weekName() {
    if (state.screen === "recap") return "Season over";
    const scene = engine.sceneAt(state);
    if (state.screen === "result" && state.pending) return state.pending.weekLabel;
    if (scene) return engine.asText(scene.weekLabel, state);
    return "Season";
  }

  function spectrum(name, value, low, high) {
    return (
      '<div class="spectrum"><b>' + esc(name) + '</b><div class="track"><i class="mark" style="left:' +
      value + '%"></i></div><em>' + value + '</em><div class="ends"><span>' + esc(low) +
      "</span><span>" + esc(high) + "</span></div></div>"
    );
  }

  function rail(deltas) {
    const changed = {};
    (deltas || []).forEach((d) => { changed[d.key] = true; });
    const rows = engine.VIRTUES.map((v) => {
      const value = state.stats[v.key];
      return (
        '<div class="virtue' + (changed[v.key] ? " tick" : "") + '"><div class="name"><span>' +
        esc(v.name) + "</span><span>" + value + '</span></div><div class="bar"><i style="width:' +
        value + '%"></i></div><small><span>' + esc(v.low) + "</span><span>" + esc(v.high) +
        "</span></small></div>"
      );
    }).join("");
    const coach = state.coachTrust;
    return (
      '<aside class="rail"><h2>Character</h2>' +
      '<p class="hint">A higher bar is a stronger tendency. It is not a grade. Some of these fight each other.</p>' +
      rows +
      '<div class="virtue' + (changed.coachTrust ? " tick" : "") + '"><div class="name"><span>Coach\'s trust</span><span>' +
      coach + '</span></div><div class="bar"><i style="width:' + coach + '%"></i></div></div></aside>'
    );
  }

  function field(ball) {
    const spot = Math.max(6, Math.min(94, ball == null ? 50 : ball));
    return '<div class="field" aria-hidden="true"><div class="mid"></div><i class="ball" style="left:' + spot + '%"></i></div>';
  }

  function broadcast(bug) {
    if (!bug) return "";
    return (
      '<div class="bug"><span>' + esc(bug.down) + "</span><span>" + esc(bug.qtr) + "</span><span>" +
      esc(bug.clock) + "</span><span>" + esc(bug.spot) + "</span><span>" + esc(bug.note) + "</span></div>"
    );
  }

  function titleScreen() {
    const saved = load();
    const resume = saved
      ? '<button class="secondary" type="button" data-action="resume">Continue the season</button>'
      : "";
    app.innerHTML =
      '<article class="card title-card"><p class="kicker">Philosophy IRL</p>' +
      "<h1>Under Center</h1>" +
      '<div class="story"><p class="lede">A senior season at quarterback. Hartwell has not won the Lakes Conference in eighteen years. You take the snaps. Some decisions are football. Some are what you owe people. The game will not mark a correct answer.</p>' +
      "<p>It keeps a record, a body, and seven tendencies: honesty, loyalty, courage, responsibility, self-interest, cunning, and magnanimity. Two larger readings sit on top. What kind of leader you were. What kind of player. They do not have to agree.</p></div>" +
      '<form id="start-form"><label class="name-row"><span>Name on the jersey</span>' +
      '<input id="jersey" maxlength="12" autocomplete="off" value="QUINN" aria-label="Name on the jersey" /></label>' +
      '<label class="check"><input id="lens" type="checkbox" checked /> Name the philosophical tension after I choose</label>' +
      '<div class="row"><button class="primary" type="submit">Start the season</button>' + resume + "</div></form></article>";
    document.getElementById("start-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("jersey").value;
      const showLens = document.getElementById("lens").checked;
      state = engine.freshState(name, showLens);
      persist();
      render();
    });
    const resumeBtn = app.querySelector("[data-action=resume]");
    if (resumeBtn) {
      resumeBtn.addEventListener("click", () => {
        state = load();
        render();
      });
    }
  }

  function sceneScreen() {
    const scene = engine.sceneAt(state);
    const text = engine.asText(scene.text, state);
    const choices = engine.getChoices(scene, state);
    const buttons = choices.map((choice, i) => {
      return (
        '<button class="choice" type="button" data-choice="' + esc(choice.id) + '">' +
        '<span class="choice-key">' + (i + 1) + "</span><span><span class=\"choice-label\">" +
        esc(choice.label) + '</span><span class="choice-detail">' + esc(choice.detail) +
        "</span></span></button>"
      );
    }).join("");
    const aside = scene.aside
      ? '<div class="aside"><strong>' + esc(scene.asideLabel || "Context") + "</strong><p>" +
        esc(scene.aside) + "</p></div>"
      : "";
    app.innerHTML =
      board() + '<div class="layout"><article class="card">' +
      '<p class="kicker">' + esc(engine.asText(scene.kicker, state)) + "</p>" +
      "<h1>" + esc(engine.asText(scene.title, state)) + "</h1>" +
      broadcast(scene.broadcast) + field(scene.ball) +
      '<div class="story"><p>' + esc(text) + "</p></div>" + aside +
      '<div class="choices">' + buttons + "</div></article>" + rail() + "</div>";
    app.querySelectorAll("[data-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        state = engine.choose(state, button.getAttribute("data-choice"));
        persist();
        render();
      });
    });
    const heading = app.querySelector("h1");
    if (heading) heading.setAttribute("tabindex", "-1");
    if (heading) heading.focus();
  }

  function resultScreen() {
    const pending = state.pending;
    const deltas = (pending.deltas || []).map((d) => {
      const cls = d.amount > 0 ? "up" : "down";
      return "<li class=\"" + cls + "\">" + esc(d.label) + " " + signed(d.amount) + "</li>";
    }).join("");
    let score = "";
    if (pending.game) {
      const g = pending.game;
      const tag = g.win ? "Win" : "Loss";
      score =
        '<div class="scorebug"><div><span>Hawks</span><br /><b>' + g.us + "</b></div><div><span>" +
        esc(g.short) + "</span><br /><b>" + g.them + '</b></div><div class="tag ' +
        (g.win ? "win" : "loss") + '">' + tag + "</div></div>";
    }
    const paras = pending.paragraphs.map((p) => "<p>" + esc(p) + "</p>").join("");
    const lens = state.showLens && pending.lens
      ? '<details class="lens" open><summary>What the choice puts in play</summary><p>' +
        esc(pending.lens) + "</p></details>"
      : "";
    const nextLabel = state.index < 0 || !engine.sceneAt(state) ? "See the season" : "Continue";
    app.innerHTML =
      board() + '<div class="layout"><article class="card"><p class="kicker">' +
      esc(pending.weekLabel) + " · result</p><h1>" + esc(pending.title) + "</h1>" +
      score + (deltas ? '<ul class="deltas">' + deltas + "</ul>" : "") +
      '<div class="story">' + paras + "</div>" + lens +
      '<div class="row"><button class="primary" type="button" data-action="next">' +
      nextLabel + "</button></div></article>" + rail(pending.deltas) + "</div>";
    app.querySelector("[data-action=next]").addEventListener("click", goNext);
    const heading = app.querySelector("h1");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }
  }

  function goNext() {
    state = engine.continueSeason(state);
    persist();
    render();
  }

  function recapScreen() {
    const end = engine.ending(state);
    const games = state.games.map((g) => {
      return "<tr><td class=\"" + (g.win ? "w" : "l") + "\">" + (g.win ? "W" : "L") + "</td><td>" +
        esc(g.opponent) + (g.ellis ? " · Ellis" : "") + "</td><td>" + g.us + "–" + g.them + "</td></tr>";
    }).join("");
    const factItems = engine.facts(state).map((f) => "<li>" + esc(f) + "</li>").join("");
    const log = state.log.map((entry) => {
      const body = entry.paragraphs.map((p) => "<p>" + esc(p) + "</p>").join("");
      const lens = entry.lens ? "<p>" + esc(entry.lens) + "</p>" : "";
      return "<section class=\"log-block\"><h3>" + esc(entry.weekLabel) + " · " + esc(entry.title) +
        "</h3><p class=\"picked\">" + esc(entry.choice) + "</p>" + body + lens + "</section>";
    }).join("");
    const thinkers = ["Aristotle", "Machiavelli", "Nguyen", "Sandel", "Tadros", "Sport"];
    const names = {
      Aristotle: "Aristotle",
      Machiavelli: "Machiavelli",
      Nguyen: "C. Thi Nguyen",
      Sandel: "Michael Sandel",
      Tadros: "Victor Tadros",
      Sport: "Leadership in sport"
    };
    const course = thinkers.map((id) => {
      const hits = state.log.filter((entry) => (entry.thinkers || []).indexOf(id) !== -1);
      if (!hits.length) return "";
      const items = hits.map((h) => "<li>" + esc(h.weekLabel) + ": " + esc(h.choice) + "</li>").join("");
      return "<h3>" + names[id] + "</h3><ul>" + items + "</ul>";
    }).join("");
    const paras = end.paragraphs.map((p) => "<p>" + esc(p) + "</p>").join("");
    const report = engine.ethicalReport(state).map((section) => {
      const heading = section.heading ? "<h3>" + esc(section.heading) + "</h3>" : "";
      const body = section.paragraphs.map((p) => "<p>" + esc(p) + "</p>").join("");
      return heading + body;
    }).join("");
    app.innerHTML =
      board() + '<div class="layout"><article class="card"><p class="kicker">' + esc(end.kicker) +
      "</p><h1>" + esc(end.title) + "</h1><div class=\"story\">" + paras + "</div>" +
      "<h2>How ethically you played</h2><div class=\"ethics-report story\">" + report + "</div>" +
      "<h2>The record</h2><table class=\"games\"><thead><tr><th></th><th>Opponent</th><th>Score</th></tr></thead><tbody>" +
      games + "</tbody></table><h2>What the season kept</h2><ul class=\"facts\">" + factItems +
      "</ul><h2>Week by week</h2>" + log +
      "<div class=\"course\"><h2>Where a reading can land</h2><p>These are the decisions that already sit next to the course. A passage you bring in can be set beside any of them.</p>" +
      course + "</div><div class=\"row\"><button class=\"primary\" type=\"button\" data-action=\"copy\">Copy recap</button>" +
      '<button class="secondary" type="button" data-action="again">Play again</button></div>' +
      '<p id="copy-note" class="hint"></p></div></article>' + rail() + "</div>";
    app.querySelector("[data-action=again]").addEventListener("click", wipe);
    app.querySelector("[data-action=copy]").addEventListener("click", copyRecap);
    const heading = app.querySelector("h1");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus();
    }
  }

  function copyRecap() {
    const text = engine.recapText(state);
    const note = document.getElementById("copy-note");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        note.textContent = "Copied. You can paste it into your notes.";
      }).catch(() => {
        note.textContent = "Clipboard blocked. The recap is on the page if you need to select it.";
      });
      return;
    }
    note.textContent = "Clipboard blocked. Select the recap from the page.";
  }

  function openLog() {
    let dialog = document.getElementById("log-dialog");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "log-dialog";
      document.body.appendChild(dialog);
    }
    const entries = state.log.length
      ? state.log.map((entry) => {
          return "<section class=\"log-block\"><h3>" + esc(entry.weekLabel) + "</h3><p>" +
            esc(entry.choice) + "</p></section>";
        }).join("")
      : "<p>No decisions yet.</p>";
    dialog.innerHTML =
      '<div class="dialog-body"><h2>Season log</h2>' + entries +
      '<div class="row"><button class="primary" type="button" data-action="close">Close</button>' +
      '<button class="secondary" type="button" data-action="abandon">Start over</button></div></div>';
    dialog.querySelector("[data-action=close]").addEventListener("click", () => dialog.close());
    dialog.querySelector("[data-action=abandon]").addEventListener("click", () => {
      dialog.close();
      wipe();
    });
    dialog.showModal();
  }

  function render() {
    if (!state) {
      titleScreen();
      return;
    }
    if (state.screen === "result" && state.pending) resultScreen();
    else if (state.screen === "recap") recapScreen();
    else sceneScreen();
    const logBtn = app.querySelector("[data-action=log]");
    if (logBtn) logBtn.addEventListener("click", openLog);
  }

  document.addEventListener("keydown", (event) => {
    if (!state) return;
    if (document.querySelector("dialog[open]")) return;
    if (event.target && event.target.tagName === "BUTTON") return;
    if (state.screen === "scene") {
      const scene = engine.sceneAt(state);
      if (!scene) return;
      const n = Number(event.key);
      const choices = engine.getChoices(scene, state);
      if (n >= 1 && n <= choices.length) {
        state = engine.choose(state, choices[n - 1].id);
        persist();
        render();
      }
    } else if (state.screen === "result" && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      goNext();
    }
  });

  render();
})();
