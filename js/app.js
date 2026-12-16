(function () {
  var club = window.CLUB;
  var filter = "all";

  var filtersEl = document.getElementById("filters");
  var listEl = document.getElementById("list");
  var snapshotEl = document.getElementById("snapshot");
  var disclaimerEl = document.getElementById("disclaimer");
  var postEl = document.getElementById("postseason");
  var postListEl = document.getElementById("post-list");
  var postIntroEl = document.getElementById("post-intro");

  if (!club || !filtersEl || !listEl) return;

  var FILTERS = [
    { id: "all", label: "All " + club.tournaments.length + " tournaments" },
    { id: "open", label: "Open now" },
    { id: "notopen", label: "Not open yet" },
    { id: "post", label: "Postseason" },
  ];

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function ext(href, className, text) {
    var a = el("a", className, text);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  var SVGNS = "http://www.w3.org/2000/svg";

  function mapsUrl(query) {
    return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
  }

  function svgEl(name) {
    return document.createElementNS(SVGNS, name);
  }

  function icon(kind) {
    var svg = svgEl("svg");
    svg.setAttribute("viewBox", "0 0 16 16");
    svg.setAttribute("class", "icon icon-" + kind);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    if (kind === "pin") {
      var pin = svgEl("path");
      pin.setAttribute("fill", "currentColor");
      pin.setAttribute(
        "d",
        "M8 1.15c-2.55 0-4.55 1.95-4.55 4.5 0 3.35 4.55 9.05 4.55 9.05s4.55-5.7 4.55-9.05c0-2.55-2-4.5-4.55-4.5zm0 6.15a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4z"
      );
      svg.appendChild(pin);
    } else if (kind === "clock") {
      var face = svgEl("circle");
      face.setAttribute("cx", "8");
      face.setAttribute("cy", "8");
      face.setAttribute("r", "6.15");
      face.setAttribute("fill", "none");
      face.setAttribute("stroke", "currentColor");
      face.setAttribute("stroke-width", "1.7");
      var hands = svgEl("path");
      hands.setAttribute("d", "M8 4.35V8.2L10.75 9.75");
      hands.setAttribute("fill", "none");
      hands.setAttribute("stroke", "currentColor");
      hands.setAttribute("stroke-width", "1.7");
      hands.setAttribute("stroke-linecap", "round");
      hands.setAttribute("stroke-linejoin", "round");
      svg.appendChild(face);
      svg.appendChild(hands);
    }
    return svg;
  }

  function withIcon(node, kind, text) {
    node.appendChild(icon(kind));
    node.appendChild(document.createTextNode(text));
    return node;
  }

  function tag(className, text) {
    return el("span", className, text);
  }

  function dateRail(item, post) {
    var rail = el("div", post ? "date date-post" : "date");
    rail.appendChild(el("div", "date-dow", item.dow));
    var day = el("div", "date-day", item.day);
    if (item.daySize) day.style.fontSize = item.daySize + "px";
    rail.appendChild(day);
    rail.appendChild(el("div", "date-mon", item.mon));
    rail.appendChild(el("div", "date-year", item.year));
    return rail;
  }

  function chipRow(fee, deadline, extras, deadlinePrefix) {
    var row = el("div", "chips");
    row.appendChild(tag("chip", fee));
    row.appendChild(withIcon(el("span", "chip chip-deadline"), "clock", deadlinePrefix + deadline));
    (extras || []).forEach(function (extra) {
      row.appendChild(tag("chip", extra));
    });
    return row;
  }

  function weighBox(onsite, text) {
    var box = el("div", "box");
    box.appendChild(
      tag(
        onsite ? "tag tag-onsite" : "tag tag-satellite",
        onsite ? "ON-SITE WEIGH-INS" : "SATELLITE WEIGH-INS"
      )
    );
    box.appendChild(document.createTextNode(text));
    return box;
  }

  function capBox(item) {
    var box = el("div", "box box-cap");
    box.appendChild(el("div", "cap", item.cap));
    box.appendChild(el("div", "count", item.countLine));
    if (typeof item.pct === "number") {
      var bar = el("div", "bar");
      bar.setAttribute("aria-hidden", "true");
      var fill = el("span");
      fill.style.width = item.pct + "%";
      bar.appendChild(fill);
      box.appendChild(bar);
    }
    if (item.countNote) box.appendChild(el("div", "note", item.countNote));
    return box;
  }

  function flyerLink(url) {
    if (url) return ext(url, "btn btn-outline", "Flyer");
    return el("span", "soon", "Flyer coming soon");
  }

  function renderTournament(item) {
    var card = el("article", "card");
    card.appendChild(dateRail(item, false));

    var body = el("div", "card-body");
    var titleRow = el("div", "name-row");
    titleRow.appendChild(el("h2", "event-name", item.name));
    if (item.closes) titleRow.appendChild(tag("tag tag-close", "Closes " + item.closes));
    titleRow.appendChild(
      tag(
        item.status === "open" ? "tag tag-open" : "tag tag-muted",
        item.statusLabel
      )
    );
    body.appendChild(titleRow);

    body.appendChild(
      withIcon(ext(mapsUrl(item.vname + ", " + item.addr), "addr"), "pin", item.venue)
    );
    body.appendChild(chipRow(item.fee, item.deadline, item.extras, "Deadline: "));
    body.appendChild(weighBox(item.onsite, item.weighin));
    body.appendChild(capBox(item));

    var actions = el("div", "actions");
    if (item.home) {
      actions.appendChild(
        el("div", "home-note", "Our home tournament — Bulldogs don't need to sign up.")
      );
      actions.appendChild(flyerLink(item.flyer));
    } else {
      var label = item.btn ? item.btn : "Sign Up — " + item.platform + " →";
      actions.appendChild(ext(item.href, "btn btn-red", label));
      if (item.more) actions.appendChild(ext(item.more.href, "btn btn-outline", item.more.label));
      actions.appendChild(flyerLink(item.flyer));
    }
    body.appendChild(actions);
    if (item.footnote) body.appendChild(el("p", "footnote", item.footnote));

    card.appendChild(body);
    return card;
  }

  function renderPost(item) {
    var card = el("article", "card");
    card.appendChild(dateRail(item, true));

    var body = el("div", "card-body");
    var titleRow = el("div", "name-row");
    titleRow.appendChild(el("h3", "event-name", item.name));
    titleRow.appendChild(tag("tag tag-muted", item.pillLabel));
    titleRow.appendChild(tag("tag tag-close", "Club-entered"));
    body.appendChild(titleRow);

    if (item.mapsQuery) {
      body.appendChild(withIcon(ext(mapsUrl(item.mapsQuery), "addr"), "pin", item.venue));
    } else {
      body.appendChild(withIcon(el("div", "venue"), "pin", item.venue));
    }

    body.appendChild(chipRow(item.fee, item.deadline, item.extras, ""));
    body.appendChild(weighBox(item.onsite, item.weighin));

    var entry = el("div", "box box-cap");
    entry.appendChild(el("h4", "entry-title", item.entryTitle));
    (item.entryLines || []).forEach(function (line) {
      entry.appendChild(el("div", "entry-line", line));
    });
    body.appendChild(entry);

    if (item.assign && item.assign.length) {
      var assign = el("div", "assign");
      assign.appendChild(el("h4", "entry-title", "Where Streator goes"));
      item.assign.forEach(function (line) {
        assign.appendChild(el("div", "entry-line", line));
      });
      body.appendChild(assign);
    }

    var actions = el("div", "actions");
    actions.appendChild(ext(item.official.href, "btn btn-outline", item.official.label));
    (item.more || []).forEach(function (link) {
      actions.appendChild(ext(link.href, "btn btn-outline", link.label));
    });
    body.appendChild(actions);
    if (item.footnote) body.appendChild(el("p", "footnote", item.footnote));

    card.appendChild(body);
    return card;
  }

  function shownTournaments() {
    return club.tournaments.filter(function (item) {
      return filter === "all" || (filter !== "post" && item.status === filter);
    });
  }

  function renderList() {
    var cards = shownTournaments().map(renderTournament);
    listEl.replaceChildren.apply(listEl, cards);
  }

  function syncFilters() {
    var buttons = filtersEl.querySelectorAll(".filter-btn");
    for (var i = 0; i < buttons.length; i++) {
      var on = FILTERS[i].id === filter;
      buttons[i].classList.toggle("is-on", on);
      buttons[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function renderFilters() {
    filtersEl.replaceChildren.apply(
      filtersEl,
      FILTERS.map(function (item) {
        var button = el("button", "filter-btn" + (item.id === filter ? " is-on" : ""), item.label);
        button.type = "button";
        button.dataset.filter = item.id;
        button.setAttribute("aria-pressed", item.id === filter ? "true" : "false");
        button.addEventListener("click", function () {
          filter = item.id;
          syncFilters();
          renderList();
          syncPost();
        });
        return button;
      })
    );
  }

  function syncPost() {
    var show = filter === "all" || filter === "post";
    postEl.hidden = !show;
    postEl.classList.toggle("is-only", filter === "post");
  }

  snapshotEl.textContent = club.snapshot;
  disclaimerEl.textContent = club.disclaimer;
  postIntroEl.textContent = club.postseasonIntro;
  postListEl.replaceChildren.apply(postListEl, club.postseason.map(renderPost));
  renderFilters();
  renderList();
  syncPost();
})();
