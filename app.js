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

  function matches(entry) {
    if (state.category !== "all" && entry.category !== state.category) return false;
    if (!state.query) return true;
    var haystack = [entry.title, entry.summary, entry.details]
      .concat(entry.tags || [])
      .join(" ")
      .toLowerCase();
    return haystack.indexOf(state.query) !== -1;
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
    var shown = data.entries.filter(matches);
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
