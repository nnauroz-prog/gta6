(function () {
  "use strict";

  var data = window.GUIDE || { categories: [], entries: [] };
  var STORAGE_KEY = "gta6-guide-done";
  var CONFIDENCE_LABEL = {
    belegt: "Quellen stimmen überein",
    teilweise: "Details unsicher",
    unklar: "Quellen widersprechen sich"
  };

  var state = { query: "", category: "all", done: loadDone() };

  var els = {
    search: document.getElementById("search"),
    filters: document.getElementById("filters"),
    list: document.getElementById("list"),
    progress: document.getElementById("progress"),
    progressText: document.getElementById("progress-text"),
    notice: document.getElementById("notice")
  };

  // localStorage kann in privaten Fenstern oder bei blockierten Daten fehlen.
  function loadDone() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveDone() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state.done));
    } catch (e) {
      // Speichern nicht möglich: Fortschritt gilt nur für diese Sitzung.
    }
  }

  function hasPlaceholders() {
    return data.entries.some(function (e) { return e.placeholder; });
  }

  // Füllwörter, die bei Fragen ignoriert werden.
  var STOPWORDS = {
    wie: 1, was: 1, wo: 1, wann: 1, warum: 1, ich: 1, man: 1, der: 1, die: 1, das: 1,
    den: 1, dem: 1, ein: 1, eine: 1, einen: 1, ist: 1, sind: 1, kann: 1,
    bekomme: 1, mache: 1, gibt: 1, es: 1, und: 1, oder: 1, mit: 1, in: 1, im: 1,
    am: 1, zu: 1, von: 1, auf: 1, für: 1, fuer: 1, the: 1, a: 1, to: 1, how: 1
  };

  // Eingaben, die auf andere Begriffe in den Daten zeigen.
  var SYNONYMS = {
    toeten: ["töten", "kill", "tote"],
    töten: ["toeten", "kill", "tote"],
    tote: ["töten", "toeten"],
    kill: ["töten", "toeten"],
    ohne: ["ohne töten", "pazifist", "non-lethal"],
    pazifist: ["ohne töten", "non-lethal"],
    gewaltfrei: ["ohne töten", "non-lethal", "pazifist"],
    ende: ["enden", "finale"],
    enden: ["ende", "finale"],
    finale: ["enden", "ende"],
    geheim: ["geheime", "nebenmission", "secret"],
    geheime: ["geheim", "nebenmission", "secret"],
    secret: ["geheim", "geheime"],
    cheat: ["cheats", "codes"],
    cheats: ["cheat", "codes"],
    code: ["cheats", "codes"],
    codes: ["cheat", "cheats"],
    geld: ["money", "cash", "geld"],
    money: ["geld", "cash"]
  };

  function tokenize(text) {
    return text
      .toLowerCase()
      .replace(/[?!.,;:()"]/g, " ")
      .split(/\s+/)
      .filter(function (w) { return w.length >= 2 && !STOPWORDS[w]; });
  }

  // Liefert eine Trefferpunktzahl. 0 bedeutet kein Treffer.
  function score(entry, query) {
    var words = tokenize(query);
    if (words.length === 0) return 1;
    var title = entry.title.toLowerCase();
    var tags = (entry.tags || []).join(" ").toLowerCase();
    var body = [entry.summary, entry.details].join(" ").toLowerCase();
    var total = 0;
    var missing = 0;
    words.forEach(function (w) {
      var variants = [w].concat(SYNONYMS[w] || []);
      var best = 0;
      variants.forEach(function (v) {
        if (title.indexOf(v) !== -1) best = Math.max(best, 3);
        else if (tags.indexOf(v) !== -1) best = Math.max(best, 2);
        else if (body.indexOf(v) !== -1) best = Math.max(best, 1);
      });
      if (best === 0) missing++;
      total += best;
    });
    // Ein Eintrag muss mindestens die Hälfte der Begriffe treffen.
    if (words.length - missing < Math.ceil(words.length / 2)) return 0;
    return total;
  }

  function matches(entry) {
    if (state.category !== "all" && entry.category !== state.category) return false;
    return !state.query || score(entry, state.query) > 0;
  }

  function sortedMatches() {
    var list = data.entries.filter(matches);
    if (!state.query) return list;
    return list
      .map(function (e) { return { e: e, s: score(e, state.query) }; })
      .sort(function (a, b) { return b.s - a.s; })
      .map(function (x) { return x.e; });
  }

  function renderFilters() {
    els.filters.innerHTML = "";
    var cats = [{ id: "all", label: "Alle" }].concat(data.categories);
    cats.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = c.label;
      b.setAttribute("aria-pressed", String(state.category === c.id));
      b.addEventListener("click", function () {
        state.category = c.id;
        renderFilters();
        render();
      });
      els.filters.appendChild(b);
    });
  }

  function renderProgress() {
    var total = data.entries.length;
    var doneCount = data.entries.filter(function (e) { return state.done[e.id]; }).length;
    els.progressText.textContent = doneCount + " / " + total;
    els.progress.max = Math.max(total, 1);
    els.progress.value = doneCount;
  }

  function buildCard(entry) {
    var li = document.createElement("li");
    var isDone = !!state.done[entry.id];
    li.className = "card" + (isDone ? " done" : "");

    var header = document.createElement("header");

    var cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = isDone;
    cb.setAttribute("aria-label", "Als erledigt markieren: " + entry.title);
    cb.addEventListener("change", function () {
      if (cb.checked) state.done[entry.id] = true;
      else delete state.done[entry.id];
      saveDone();
      render();
    });

    var titleWrap = document.createElement("div");
    var h2 = document.createElement("h2");
    h2.textContent = entry.title;
    titleWrap.appendChild(h2);

    var catLabel = (data.categories.filter(function (c) { return c.id === entry.category; })[0] || {}).label;
    if (catLabel) {
      var badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = catLabel;
      h2.appendChild(badge);
    }
    if (entry.placeholder) {
      var ph = document.createElement("span");
      ph.className = "badge";
      ph.textContent = "Platzhalter";
      h2.appendChild(ph);
    }
    if (entry.spoiler) {
      var sp = document.createElement("span");
      sp.className = "badge badge-warn";
      sp.textContent = "Spoiler";
      h2.appendChild(sp);
    }
    if (entry.confidence) {
      var conf = document.createElement("span");
      conf.className = "badge";
      conf.textContent = CONFIDENCE_LABEL[entry.confidence] || entry.confidence;
      h2.appendChild(conf);
    }

    var summary = document.createElement("p");
    summary.className = "summary";
    summary.textContent = entry.summary || "";
    titleWrap.appendChild(summary);

    header.appendChild(cb);
    header.appendChild(titleWrap);
    li.appendChild(header);

    if (entry.details) {
      var det = document.createElement("details");
      var sum = document.createElement("summary");
      sum.textContent = "Details";
      var p = document.createElement("p");
      p.textContent = entry.details;
      det.appendChild(sum);
      det.appendChild(p);
      li.appendChild(det);
    }
    if (entry.sources && entry.sources.length) {
      var srcWrap = document.createElement("p");
      srcWrap.className = "sources";
      srcWrap.appendChild(document.createTextNode("Quellen: "));
      entry.sources.forEach(function (s, i) {
        var a = document.createElement("a");
        a.href = s.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.textContent = s.title;
        srcWrap.appendChild(a);
        if (i < entry.sources.length - 1) srcWrap.appendChild(document.createTextNode(" · "));
      });
      li.appendChild(srcWrap);
    }
    return li;
  }

  function render() {
    renderProgress();
    var shown = sortedMatches();
    els.list.innerHTML = "";
    if (shown.length === 0) {
      var empty = document.createElement("li");
      empty.className = "empty";
      empty.textContent = "Keine Treffer.";
      els.list.appendChild(empty);
    } else {
      shown.forEach(function (e) { els.list.appendChild(buildCard(e)); });
    }
  }

  els.search.addEventListener("input", function () {
    state.query = els.search.value.trim().toLowerCase();
    render();
  });

  if (hasPlaceholders()) {
    els.notice.hidden = false;
    els.notice.textContent =
      "Hinweis: Dies sind Platzhalter-Inhalte. Bitte in data/guide.js durch geprüfte Inhalte ersetzen.";
  }

  renderFilters();
  render();
})();
