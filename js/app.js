/* Imposter?! — game logic */
(function () {
  "use strict";

  /* ---------------- persistence ---------------- */

  const LS = {
    players: "iw_players",
    settings: "iw_settings",
    used: "iw_used_words_v2",
    usedSongs: "iw_used_songs",
    score: "iw_score"
  };

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (_) {}
  }

  /* ---------------- state ---------------- */

  /* diff: 1-4 difficulty pips for the imposter (0 = no pips)
     ex:   example shown under the grid — every hint mode uses the same word so you can compare */
  const MODES = [
    {
      id: "classic",
      emoji: "🕵️",
      title: "Classic",
      diff: 1,
      desc: "The imposter gets an easy hint that names the kind of thing. Good for first games.",
      ex: "Pizza → “Italian dish”"
    },
    {
      id: "tricky",
      emoji: "🧩",
      title: "Tricky",
      diff: 2,
      badge: "NEW",
      desc: "The imposter gets a riddle-style hint that fits the word and a few other things too. Enough to get close, but you can't just repeat it — you have to work out the word.",
      ex: "Pizza → “Ordered in way more often than it's cooked at home”"
    },
    {
      id: "hardhint",
      emoji: "🌶️",
      title: "Hard",
      diff: 3,
      desc: "One far-off association. The imposter has to listen to everyone's clues to crack it.",
      ex: "Pizza → “Friday night”"
    },
    {
      id: "nohint",
      emoji: "🕳️",
      title: "No Hint",
      diff: 4,
      desc: "The imposter knows they're the imposter, and that's it. Bluff from the first clue."
    },
    {
      id: "undercover",
      emoji: "🎭",
      title: "Undercover",
      desc: "Nobody is told they're the imposter — the imposter just gets a similar word and might not even realise.",
      ex: "Crew sees Pizza · imposter sees Lasagna"
    }
  ];

  const SONG_MODES = [
    {
      id: "hint",
      emoji: "🎵",
      title: "Hint Song",
      diff: 2,
      desc: "Everyone gets the theme. The imposter knows they're the imposter and gets one song that fits it."
    },
    {
      id: "nohint",
      emoji: "🕳️",
      title: "No Hint",
      diff: 4,
      desc: "The imposter gets nothing. Listen to the first few songs and pray."
    },
    {
      id: "undercover",
      emoji: "🎭",
      title: "Undercover",
      desc: "Nobody is told they're the imposter — they just get a different theme from the same category."
    }
  ];

  const HINT_LABELS = { classic: "Hint", tricky: "Tricky hint", hardhint: "Hard hint", hint: "Hint song" };

  const GAMES = {
    words: { tagline: "the pass-the-phone party game", catsTitle: "Categories", unit: "words" },
    songs: { tagline: "pick a song · spot the fake", catsTitle: "Theme categories", unit: "themes" }
  };

  const IMPOSTER_OPTS = [
    { id: "1", label: "1", note: "one imposter" },
    { id: "2", label: "2", note: "two imposters (5+ players)" },
    { id: "random", label: "?", note: "1 or 2 — nobody knows how many" }
  ];

  const TIMER_OPTS = [
    { id: 0, label: "OFF" },
    { id: 3, label: "3 MIN" },
    { id: 5, label: "5 MIN" },
    { id: 8, label: "8 MIN" }
  ];

  const CARD_COLORS = 6;
  const HOLD_MS = 250;
  const MAX_PLAYERS = 12;
  const CONFETTI_COLORS = ["#ffd93b", "#3fe8ee", "#ff9fd0", "#8ee87c", "#ffb057", "#c9a6ff", "#d8f43c", "#e8332a"];

  let players = load(LS.players, ["Player 1", "Player 2", "Player 3"]);
  let settings = Object.assign(
    {
      game: "words",
      mode: "tricky", cats: ["food", "animals", "movies", "places", "internet"],
      songMode: "hint", songCats: Object.keys(SONG_DB),
      imposters: "1", timer: 0
    },
    load(LS.settings, {})
  );
  // drop categories that no longer exist in the DB
  settings.cats = settings.cats.filter((c) => WORD_DB[c]);
  if (!settings.cats.length) settings.cats = ["food"];
  settings.songCats = settings.songCats.filter((c) => SONG_DB[c]);
  if (!settings.songCats.length) settings.songCats = Object.keys(SONG_DB);
  if (!GAMES[settings.game]) settings.game = "words";
  if (!MODES.some((m) => m.id === settings.mode)) settings.mode = "tricky";

  /* the two games share players / imposters / timer, but each has its own
     modes, categories and database */
  const isSongs = () => settings.game === "songs";
  const activeDB = () => (isSongs() ? SONG_DB : WORD_DB);
  const listOf = (cat) => cat.words || cat.themes;
  const activeModes = () => (isSongs() ? SONG_MODES : MODES);
  const getMode = () => (isSongs() ? settings.songMode : settings.mode);
  function setMode(id) {
    if (isSongs()) settings.songMode = id;
    else settings.mode = id;
  }
  const getCats = () => (isSongs() ? settings.songCats : settings.cats);
  function setCats(cats) {
    if (isSongs()) settings.songCats = cats;
    else settings.cats = cats;
  }
  let score = load(LS.score, { crew: 0, imp: 0 });

  let round = null;      // { game, mode, catKey, word, hint, trickyHint, hardHint, similar, imposters:[], idx, seen:[], starter }
  let timerState = null; // { remaining, paused, handle }
  let wakeLock = null;

  /* ---------------- dom helpers ---------------- */

  const $ = (id) => document.getElementById(id);
  const screens = {
    setup: $("screen-setup"),
    reveal: $("screen-reveal"),
    discuss: $("screen-discuss"),
    results: $("screen-results")
  };

  function showScreen(name) {
    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle("hidden", key !== name);
    });
    window.scrollTo(0, 0);
  }

  function vibrate(pattern) {
    if (navigator.vibrate) { try { navigator.vibrate(pattern); } catch (_) {} }
  }

  function escapeHTML(s) {
    return s.replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[ch]));
  }

  /* confetti burst inside a screen (host must be position:relative) */
  function confettiBurst(host, topPercent, count) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < count; i++) {
      const p = document.createElement("i");
      p.className = "confetti";
      const angle = Math.random() * Math.PI * 2;
      const dist = 80 + Math.random() * 160;
      p.style.setProperty("--dx", Math.cos(angle) * dist + "px");
      p.style.setProperty("--dy", Math.sin(angle) * dist - 70 + "px");
      p.style.setProperty("--rot", (Math.random() * 720 - 360) + "deg");
      p.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
      p.style.left = 30 + Math.random() * 40 + "%";
      p.style.top = topPercent + "%";
      p.style.animationDelay = Math.random() * 80 + "ms";
      if (Math.random() < .4) { p.style.borderRadius = "50%"; p.style.height = "9px"; }
      frag.appendChild(p);
    }
    host.appendChild(frag);
    setTimeout(() => host.querySelectorAll(".confetti").forEach((el) => el.remove()), 1200);
  }

  /* ---------------- modal ---------------- */

  const modal = $("modal");
  let modalOkHandler = null;

  function askModal(title, text, okLabel, onOk) {
    $("modal-title").textContent = title;
    $("modal-text").textContent = text;
    $("modal-ok").textContent = okLabel;
    modalOkHandler = onOk;
    modal.classList.remove("closing", "hidden");
  }
  function hideModal() {
    if (modal.classList.contains("hidden")) return;
    modal.classList.add("closing");
    setTimeout(() => {
      modal.classList.add("hidden");
      modal.classList.remove("closing");
    }, 150);
  }
  $("modal-cancel").addEventListener("click", hideModal);
  $("modal-ok").addEventListener("click", () => {
    hideModal();
    if (modalOkHandler) modalOkHandler();
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) hideModal();
  });

  /* ---------------- setup: players ---------------- */

  function renderPlayers(animateIdx) {
    const list = $("player-list");
    list.innerHTML = "";
    players.forEach((name, i) => {
      const row = document.createElement("div");
      row.className = "player-row" + (i === animateIdx ? " row-in" : "");
      const dot = document.createElement("span");
      dot.className = "player-dot";
      dot.style.background = `var(--c${i % CARD_COLORS})`;
      const initial = (n) => (n.trim()[0] || "?").toUpperCase();
      dot.textContent = initial(name);
      const input = document.createElement("input");
      input.type = "text";
      input.maxLength = 16;
      input.value = name;
      input.setAttribute("aria-label", `Player ${i + 1} name`);
      input.addEventListener("input", () => {
        players[i] = input.value;
        dot.textContent = initial(input.value);
        save(LS.players, players);
      });
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "player-remove";
      btn.textContent = "×";
      btn.setAttribute("aria-label", `Remove ${name}`);
      btn.addEventListener("click", () => {
        row.classList.add("bye");
        setTimeout(() => {
          players.splice(i, 1);
          save(LS.players, players);
          renderPlayers();
          updateImposterSeg();
        }, 150);
      });
      row.append(dot, input, btn);
      list.appendChild(row);
    });
    $("player-count").textContent = `${players.length} / ${MAX_PLAYERS}`;
  }

  $("player-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("player-input");
    const name = input.value.trim();
    if (!name) return;
    if (players.length >= MAX_PLAYERS) {
      setError(`Max ${MAX_PLAYERS} players`);
      return;
    }
    players.push(name);
    save(LS.players, players);
    input.value = "";
    renderPlayers(players.length - 1);
    updateImposterSeg();
    setError("");
  });

  /* ---------------- setup: modes / segments / categories ---------------- */

  function pipsHTML(diff) {
    if (!diff) return `<span class="mode-pips sneaky">sneaky</span>`;
    let html = `<span class="mode-pips" aria-label="difficulty ${diff} of 4">`;
    for (let k = 1; k <= 4; k++) html += `<i${k <= diff ? ' class="on"' : ""}></i>`;
    return html + `</span>`;
  }

  function renderModeDesc() {
    const m = activeModes().find((x) => x.id === getMode()) || activeModes()[0];
    const box = $("mode-desc");
    box.innerHTML =
      `<p>${m.desc}</p>` +
      (m.ex ? `<p class="mode-ex"><span>example</span>${escapeHTML(m.ex)}</p>` : "");
    box.classList.remove("swap");
    void box.offsetWidth;
    box.classList.add("swap");
  }

  function buildModes() {
    const list = $("mode-list");
    list.innerHTML = "";
    const modes = activeModes();
    modes.forEach((m, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const wide = modes.length % 2 === 1 && idx === modes.length - 1;
      btn.className = "mode-card" + (getMode() === m.id ? " selected" : "") + (wide ? " wide" : "");
      btn.dataset.mode = m.id;
      btn.innerHTML =
        (m.badge ? `<span class="mode-badge">${m.badge}</span>` : "") +
        `<span class="mode-emoji">${m.emoji}</span>` +
        `<b class="mode-title">${m.title}</b>` +
        pipsHTML(m.diff);
      btn.addEventListener("click", () => {
        if (getMode() === m.id) return;
        setMode(m.id);
        save(LS.settings, settings);
        list.querySelectorAll(".mode-card").forEach((b) =>
          b.classList.toggle("selected", b.dataset.mode === m.id));
        renderModeDesc();
        vibrate(10);
      });
      list.appendChild(btn);
    });
    renderModeDesc();
  }

  function buildImposterSeg() {
    const row = $("seg-imposters");
    row.innerHTML = "";
    IMPOSTER_OPTS.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "seg-btn";
      btn.dataset.opt = opt.id;
      btn.textContent = opt.label;
      btn.addEventListener("click", () => {
        settings.imposters = opt.id;
        save(LS.settings, settings);
        updateImposterSeg();
        vibrate(10);
      });
      row.appendChild(btn);
    });
    const old = $("imposter-note");
    if (old) old.remove();
    const note = document.createElement("span");
    note.className = "seg-note";
    note.id = "imposter-note";
    row.after(note);
    updateImposterSeg();
  }

  function updateImposterSeg() {
    const enough = players.length >= 5;
    if (!enough && settings.imposters !== "1") {
      settings.imposters = "1";
      save(LS.settings, settings);
    }
    document.querySelectorAll("#seg-imposters .seg-btn").forEach((btn) => {
      btn.disabled = btn.dataset.opt !== "1" && !enough;
      btn.classList.toggle("selected", settings.imposters === btn.dataset.opt);
    });
    const current = IMPOSTER_OPTS.find((o) => o.id === settings.imposters);
    $("imposter-note").textContent =
      enough ? current.note : "add 5+ players to unlock more imposters";
  }

  function buildTimerSeg() {
    const row = $("seg-timer");
    row.innerHTML = "";
    TIMER_OPTS.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "seg-btn" + (settings.timer === opt.id ? " selected" : "");
      btn.textContent = opt.label;
      btn.addEventListener("click", () => {
        settings.timer = opt.id;
        save(LS.settings, settings);
        row.querySelectorAll(".seg-btn").forEach((b, i) =>
          b.classList.toggle("selected", TIMER_OPTS[i].id === opt.id));
        vibrate(10);
      });
      row.appendChild(btn);
    });
  }

  function buildCats() {
    const grid = $("cat-grid");
    grid.innerHTML = "";
    Object.entries(activeDB()).forEach(([key, cat]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cat-chip" + (getCats().includes(key) ? " selected" : "");
      btn.dataset.cat = key;
      btn.innerHTML =
        `<span class="cat-emoji">${cat.emoji}</span>` +
        `<span class="cat-name">${cat.name}</span>` +
        `<span class="cat-count">${listOf(cat).length}</span>`;
      btn.addEventListener("click", () => {
        const cats = getCats();
        const i = cats.indexOf(key);
        if (i >= 0) cats.splice(i, 1);
        else cats.push(key);
        save(LS.settings, settings);
        btn.classList.toggle("selected", i < 0);
        updatePoolSize();
        updateCatsAllBtn();
        vibrate(10);
      });
      grid.appendChild(btn);
    });
    updatePoolSize();
    updateCatsAllBtn();
  }

  function updatePoolSize() {
    const db = activeDB();
    const n = getCats().reduce((sum, key) => sum + listOf(db[key]).length, 0);
    $("pool-size").textContent = n
      ? `${n} ${GAMES[settings.game].unit} in play · no repeats until they're all used`
      : "pick at least one category";
  }

  function updateCatsAllBtn() {
    const all = Object.keys(activeDB());
    const allSelected = all.every((k) => getCats().includes(k));
    $("cats-all").textContent = allSelected ? "CLEAR ALL" : "SELECT ALL";
  }

  $("cats-all").addEventListener("click", () => {
    const all = Object.keys(activeDB());
    const allSelected = all.every((k) => getCats().includes(k));
    setCats(allSelected ? [] : all.slice());
    save(LS.settings, settings);
    document.querySelectorAll("#cat-grid .cat-chip").forEach((chip) =>
      chip.classList.toggle("selected", !allSelected));
    updatePoolSize();
    updateCatsAllBtn();
  });

  /* ---------------- setup: game switch (words / songs) ---------------- */

  const gameSwitch = $("game-switch");

  function renderGameSwitch() {
    gameSwitch.querySelectorAll("button").forEach((b) =>
      b.classList.toggle("selected", b.dataset.game === settings.game));
    gameSwitch.dataset.active = settings.game;
    $("tagline").textContent = GAMES[settings.game].tagline;
    $("cats-title").textContent = GAMES[settings.game].catsTitle;
  }

  gameSwitch.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (settings.game === btn.dataset.game) return;
      settings.game = btn.dataset.game;
      save(LS.settings, settings);
      renderGameSwitch();
      buildModes();
      buildCats();
      setError("");
      vibrate(10);
    });
  });

  /* ---------------- scoreboard ---------------- */

  function renderScore(bumped) {
    const board = $("scoreboard");
    const any = score.crew > 0 || score.imp > 0;
    board.classList.toggle("hidden", !any);
    $("score-crew").textContent = score.crew;
    $("score-imp").textContent = score.imp;
    if (bumped) {
      const el = $(bumped === "crew" ? "score-crew" : "score-imp");
      el.classList.remove("bump");
      void el.offsetWidth;
      el.classList.add("bump");
    }
  }
  $("score-reset").addEventListener("click", () => {
    score = { crew: 0, imp: 0 };
    save(LS.score, score);
    renderScore();
  });

  /* ---------------- word picking (no repeats) ---------------- */

  function pickWord(cats) {
    return pickFrom(WORD_DB, cats, LS.used);
  }
  function pickTheme(cats) {
    return pickFrom(SONG_DB, cats, LS.usedSongs);
  }

  function pickFrom(db, cats, usedKey) {
    const used = load(usedKey, {});
    let pool = [];
    const buildPool = () => {
      pool = [];
      cats.forEach((key) => {
        const usedSet = new Set(used[key] || []);
        listOf(db[key]).forEach((entry, i) => {
          if (!usedSet.has(i)) pool.push({ key, i, entry });
        });
      });
    };
    buildPool();
    if (!pool.length) {
      // every word in the selected categories has been played — start fresh
      cats.forEach((key) => { used[key] = []; });
      buildPool();
    }
    const pick = pool[Math.floor(Math.random() * pool.length)];
    used[pick.key] = (used[pick.key] || []).concat(pick.i);
    save(usedKey, used);
    return pick;
  }

  /* ---------------- round lifecycle ---------------- */

  function setError(msg) {
    const el = $("setup-error");
    el.textContent = msg;
    el.classList.remove("shake");
    if (msg) {
      void el.offsetWidth;
      el.classList.add("shake");
    }
  }

  function validateSetup() {
    const names = players.map((p) => p.trim());
    if (names.length < 3) return "You need at least 3 players";
    if (names.some((n) => !n)) return "Give every player a name";
    if (!getCats().length) return "Pick at least one category";
    return null;
  }

  function imposterCountFor(n) {
    if (settings.imposters === "2") return n >= 5 ? 2 : 1;
    if (settings.imposters === "random") return n >= 5 && Math.random() < 0.35 ? 2 : 1;
    return 1;
  }

  function startRound() {
    players = players.map((p) => p.trim());
    save(LS.players, players);

    const n = players.length;
    const count = imposterCountFor(n);
    const indices = [...Array(n).keys()];
    const imposters = [];
    for (let k = 0; k < count; k++) {
      imposters.push(indices.splice(Math.floor(Math.random() * indices.length), 1)[0]);
    }

    let content;
    if (isSongs()) {
      const pick = pickTheme(settings.songCats);
      const themes = SONG_DB[pick.key].themes;
      // undercover decoy: a different theme from the same category
      let d = Math.floor(Math.random() * (themes.length - 1));
      if (d >= pick.i) d += 1;
      content = {
        catKey: pick.key,
        word: pick.entry.t,
        hint: pick.entry.s[Math.floor(Math.random() * pick.entry.s.length)],
        trickyHint: null,
        hardHint: null,
        similar: themes[d].t
      };
    } else {
      const pick = pickWord(settings.cats);
      content = {
        catKey: pick.key,
        word: pick.entry.w,
        hint: pick.entry.h,
        trickyHint: pick.entry.t,
        hardHint: pick.entry.hh,
        similar: pick.entry.s
      };
    }

    round = Object.assign(content, {
      game: settings.game,
      mode: getMode(),
      imposters,
      idx: 0,
      seen: players.map(() => false),
      starter: players[Math.floor(Math.random() * n)]
    });

    requestWakeLock();
    renderPassCard();
    showScreen("reveal");
  }

  $("btn-start").addEventListener("click", () => {
    const err = validateSetup();
    if (err) {
      setError(err);
      vibrate(60);
      return;
    }
    setError("");
    startRound();
  });

  /* ---------------- reveal (pass the phone) ---------------- */

  const revealCard = $("reveal-card");
  const btnNext = $("btn-next");

  function renderPassCard() {
    const i = round.idx;
    const name = players[i];
    for (let c = 0; c < CARD_COLORS; c++) revealCard.classList.remove("c" + c);
    revealCard.classList.add("c" + (i % CARD_COLORS));
    revealCard.classList.remove("revealed", "holding");
    btnNext.classList.remove("armed");

    // retrigger the deal-in animation (card + staggered contents)
    revealCard.classList.remove("dealt");
    void revealCard.offsetWidth;
    revealCard.classList.add("dealt");

    $("rc-name").textContent = name;
    $("rc-name-back").textContent = name;
    $("rc-warn").textContent = round.game === "songs"
      ? "Only you look. Don't tell anyone the theme."
      : "Only you look. Don't tell anyone the word.";
    $("rc-secret").innerHTML = buildSecretHTML(i);
    btnNext.disabled = !round.seen[i];
    const last = i === players.length - 1;
    $("btn-next-label").textContent = last ? "EVERYONE'S READY" : `PASS TO ${players[i + 1].toUpperCase()}`;
    $("next-note").textContent = round.seen[i]
      ? (last ? "put the phone in the middle" : "hand it over — no peeking")
      : "peek first, then pass it on";
    $("reveal-progress").innerHTML =
      players.map((_, k) =>
        `<span class="dot${k < i ? " done" : k === i ? " now" : ""}"></span>`
      ).join("") +
      `<em>${i + 1}/${players.length}</em>`;
  }

  function buildSecretHTML(playerIdx) {
    const isImposter = round.imposters.includes(playerIdx);
    if (round.game === "songs") return buildSongSecretHTML(isImposter);
    if (!isImposter) {
      return `<div class="word-pill">${escapeHTML(round.word)}</div>`;
    }
    if (round.mode === "undercover") {
      // looks exactly like a crew card — just a different word
      return `<div class="word-pill">${escapeHTML(round.similar)}</div>`;
    }
    const hintText = wordHintFor(round);
    const hint = hintText
      ? `<span class="ip-hint-box"><span class="ip-hint-label">${HINT_LABELS[round.mode]}</span>` +
        `<span class="ip-hint">${escapeHTML(hintText)}</span></span>`
      : `<span class="ip-task">No hint. Listen closely, blend in, don't get caught.</span>`;
    return `<div class="imposter-pill"><span class="ip-kicker">shh…</span><span class="ip-title">You're the imposter</span>${hint}</div>`;
  }

  function wordHintFor(r) {
    if (r.mode === "classic") return r.hint;
    if (r.mode === "tricky") return r.trickyHint;
    if (r.mode === "hardhint") return r.hardHint;
    return null;
  }

  /* "Title — Artist" → two lines */
  function songHTML(song) {
    const [title, artist] = song.split(" — ");
    return `<span class="ip-song"><b>${escapeHTML(title)}</b>` +
      (artist ? `<span>${escapeHTML(artist)}</span>` : "") + `</span>`;
  }

  function buildSongSecretHTML(isImposter) {
    const themePill = (theme) =>
      `<div class="word-pill"><span class="pill-label">the theme</span>${escapeHTML(theme)}</div>`;
    if (!isImposter) return themePill(round.word);
    if (round.mode === "undercover") return themePill(round.similar);
    const hint = round.mode === "hint"
      ? `<span class="ip-hint-box"><span class="ip-hint-label">Hint song</span>${songHTML(round.hint)}</span>`
      : `<span class="ip-task">No hint. Listen to the others' songs and pick one that blends in.</span>`;
    return `<div class="imposter-pill"><span class="ip-kicker">shh…</span><span class="ip-title">You're the imposter</span>${hint}</div>`;
  }

  function showSecret() {
    revealCard.classList.add("revealed");
    if (!round.seen[round.idx]) {
      round.seen[round.idx] = true;
      btnNext.disabled = false;
      btnNext.classList.add("armed");
      $("next-note").textContent = round.idx === players.length - 1
        ? "put the phone in the middle" : "hand it over — no peeking";
    }
    vibrate(25);
  }
  function hideSecret() {
    revealCard.classList.remove("revealed");
  }

  let holdTimer = null;
  revealCard.addEventListener("pointerdown", (e) => {
    if (!round || screens.reveal.classList.contains("hidden")) return;
    e.preventDefault();
    try { revealCard.setPointerCapture(e.pointerId); } catch (_) {}
    revealCard.classList.add("holding");
    clearTimeout(holdTimer);
    holdTimer = setTimeout(showSecret, HOLD_MS);
  });
  function endHold() {
    revealCard.classList.remove("holding");
    clearTimeout(holdTimer);
    if (round) hideSecret();
  }
  revealCard.addEventListener("pointerup", endHold);
  revealCard.addEventListener("pointercancel", endHold);
  revealCard.addEventListener("contextmenu", (e) => e.preventDefault());
  revealCard.addEventListener("dragstart", (e) => e.preventDefault());

  btnNext.addEventListener("click", () => {
    if (!round || !round.seen[round.idx]) return;
    if (round.idx < players.length - 1) {
      round.idx += 1;
      renderPassCard();
    } else {
      goDiscuss();
    }
  });

  /* ---------------- discuss ---------------- */

  let drumrollHandle = null;

  function goDiscuss() {
    showScreen("discuss");
    const nameEl = $("starter-name");
    const sub = $("discuss-sub");
    const songs = round.game === "songs";
    $("discuss-kicker").textContent = songs ? "FIRST TO PLAY A SONG" : "FIRST TO SPEAK";
    sub.textContent = songs
      ? "go around and play your song — don't say the theme!"
      : "give one clue — don't say the word!";
    $("discuss-steps").innerHTML = songs
      ? "<li>Go round the circle — everyone plays <b>one song</b>.</li>" +
        "<li>Too random? Sus. Too on-the-nose? You just helped the imposter.</li>" +
        "<li>Ready to accuse? Vote, then reveal.</li>"
      : "<li>Go round the circle — everyone gives <b>one clue</b>.</li>" +
        "<li>Too vague? Sus. Too obvious? You just helped the imposter.</li>" +
        "<li>Do a second lap if nobody's sure. Then vote and reveal.</li>";
    sub.classList.remove("timeup");

    // drumroll: cycle through names, then land on the starter
    nameEl.classList.remove("landed");
    nameEl.classList.add("rolling");
    let tick = 0;
    clearInterval(drumrollHandle);
    drumrollHandle = setInterval(() => {
      nameEl.textContent = players[tick % players.length];
      tick += 1;
    }, 90);
    setTimeout(() => {
      clearInterval(drumrollHandle);
      nameEl.classList.remove("rolling");
      nameEl.textContent = round.starter;
      nameEl.classList.add("landed");
      confettiBurst(screens.discuss, 22, 30);
      vibrate([30, 40, 80]);
    }, 1500);

    setupTimer();
  }

  function setupTimer() {
    stopTimer();
    const box = $("timer-box");
    if (!settings.timer) {
      box.classList.add("hidden");
      return;
    }
    box.classList.remove("hidden", "paused", "urgent");
    timerState = { remaining: settings.timer * 60, total: settings.timer * 60, paused: false, handle: null };
    updateTimerDisplay();
    $("timer-toggle").textContent = "PAUSE";
    timerState.handle = setInterval(() => {
      if (timerState.paused) return;
      timerState.remaining -= 1;
      updateTimerDisplay();
      if (timerState.remaining <= 0) {
        clearInterval(timerState.handle);
        const sub = $("discuss-sub");
        sub.textContent = "TIME'S UP — vote now!";
        sub.classList.add("timeup");
        vibrate([120, 60, 120, 60, 240]);
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const t = Math.max(0, timerState.remaining);
    const m = Math.floor(t / 60);
    const s = String(t % 60).padStart(2, "0");
    const el = $("timer-display");
    el.textContent = `${m}:${s}`;
    el.classList.toggle("urgent", t <= 30);
    const fill = $("timer-fill");
    const C = 2 * Math.PI * 54;
    fill.style.strokeDasharray = C;
    fill.style.strokeDashoffset = C * (1 - t / timerState.total);
    $("timer-box").classList.toggle("urgent", t <= 30);
  }

  function stopTimer() {
    if (timerState && timerState.handle) clearInterval(timerState.handle);
    timerState = null;
  }

  $("timer-toggle").addEventListener("click", () => {
    if (!timerState) return;
    timerState.paused = !timerState.paused;
    $("timer-toggle").textContent = timerState.paused ? "RESUME" : "PAUSE";
    $("timer-box").classList.toggle("paused", timerState.paused);
  });

  /* ---------------- results ---------------- */

  let verdictGiven = false;

  $("btn-to-results").addEventListener("click", () => {
    askModal("Reveal the imposter?", "This ends the round for everyone.", "Reveal!", goResults);
  });

  function goResults() {
    stopTimer();
    clearInterval(drumrollHandle);
    verdictGiven = false;

    const impNames = round.imposters.map((i) => players[i]);
    $("results-kicker").textContent =
      impNames.length > 1 ? "THE IMPOSTERS WERE" : "THE IMPOSTER WAS";
    $("results-imposters").textContent = impNames.join(" & ");
    $("results-word").textContent = round.word;
    $("results-word-label").textContent = round.game === "songs" ? "the theme" : "the word";

    const decoyBox = $("results-decoy-box");
    if (round.mode === "undercover") {
      decoyBox.classList.remove("hidden");
      $("results-decoy").textContent = round.similar;
    } else {
      decoyBox.classList.add("hidden");
    }

    const songs = round.game === "songs";
    const cat = (songs ? SONG_DB : WORD_DB)[round.catKey];
    const usedHint = songs ? (round.mode === "hint" ? round.hint : null) : wordHintFor(round);
    const hintEl = $("results-hint");
    if (usedHint) {
      hintEl.innerHTML = `<span>${HINT_LABELS[round.mode]}</span>“${escapeHTML(usedHint)}”`;
      hintEl.classList.remove("hidden");
    } else {
      hintEl.classList.add("hidden");
    }
    $("results-cat").textContent = `${cat.emoji} ${cat.name}`;

    const crewBtn = $("btn-crew-won");
    const impBtn = $("btn-imp-won");
    [crewBtn, impBtn].forEach((b) => b.classList.remove("chosen", "faded"));

    showScreen("results");
    setTimeout(() => confettiBurst(screens.results, 18, 26), 250);
    vibrate([20, 30, 60]);
  }

  function giveVerdict(winner) {
    if (verdictGiven) return;
    verdictGiven = true;
    if (winner === "crew") score.crew += 1;
    else score.imp += 1;
    save(LS.score, score);
    renderScore(winner);
    $("btn-crew-won").classList.add(winner === "crew" ? "chosen" : "faded");
    $("btn-imp-won").classList.add(winner === "imp" ? "chosen" : "faded");
    vibrate(30);
  }
  $("btn-crew-won").addEventListener("click", () => giveVerdict("crew"));
  $("btn-imp-won").addEventListener("click", () => giveVerdict("imp"));

  $("btn-play-again").addEventListener("click", () => startRound());
  $("btn-new-setup").addEventListener("click", backToSetup);
  $("btn-close-results").addEventListener("click", backToSetup);

  /* ---------------- abort / navigation ---------------- */

  function backToSetup() {
    stopTimer();
    clearInterval(drumrollHandle);
    round = null;
    releaseWakeLock();
    renderPlayers();
    updateImposterSeg();
    renderScore();
    showScreen("setup");
  }

  $("btn-abort-reveal").addEventListener("click", () => {
    askModal("Quit this round?", "The word will be thrown away.", "Yes, quit", backToSetup);
  });
  $("btn-abort-discuss").addEventListener("click", () => {
    askModal("Quit this round?", "Nobody gets revealed and nobody scores.", "Yes, quit", backToSetup);
  });

  /* ---------------- wake lock ---------------- */

  async function requestWakeLock() {
    if (!("wakeLock" in navigator)) return;
    try { wakeLock = await navigator.wakeLock.request("screen"); } catch (_) {}
  }
  function releaseWakeLock() {
    if (wakeLock) { try { wakeLock.release(); } catch (_) {} wakeLock = null; }
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && round) requestWakeLock();
  });

  /* ---------------- boot ---------------- */

  renderPlayers();
  renderGameSwitch();
  buildModes();
  buildImposterSeg();
  buildTimerSeg();
  buildCats();
  renderScore();

  if ("serviceWorker" in navigator &&
      (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    });
  }

  // hooks for automated tests
  window.__IW = {
    pickWord,
    pickTheme,
    getRound: () => round,
    getSettings: () => settings,
    getPlayers: () => players.slice(),
    getScore: () => Object.assign({}, score)
  };
})();
