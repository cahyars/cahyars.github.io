(function () {
  "use strict";

  /* ---------- year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- image fallbacks (hide <img> so CSS monogram shows) ---------- */
  function withFallback(img) {
    if (!img) return;
    var fail = function () {
      img.classList.add("is-missing");
    };
    img.addEventListener("error", fail);
    if (img.complete && img.naturalWidth === 0) fail();
  }

  ["avatarImg", "heroImg"].forEach(function (id) {
    withFallback(document.getElementById(id));
  });

  Array.prototype.forEach.call(
    document.querySelectorAll(".project__thumb img"),
    withFallback,
  );

  /* ---------- theme ---------- */
  var root = document.documentElement;
  var toggle = document.getElementById("themeToggle");
  var stored = null;
  try {
    stored = localStorage.getItem("theme");
  } catch (e) {
    /* storage blocked */
  }

  var initial =
    stored ||
    (window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light");
  root.setAttribute("data-theme", initial);

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        /* storage blocked */
      }
    });
  }

  /* ---------- mobile sidebar ---------- */
  var navToggle = document.getElementById("navToggle");
  var sidebar = document.getElementById("sidebar");
  var backdrop = document.getElementById("backdrop");

  function setNav(open) {
    document.body.classList.toggle("nav-open", open);
    if (navToggle) navToggle.setAttribute("aria-expanded", String(open));
    if (backdrop) backdrop.hidden = !open;
  }

  if (navToggle)
    navToggle.addEventListener("click", function () {
      setNav(!document.body.classList.contains("nav-open"));
    });
  if (backdrop)
    backdrop.addEventListener("click", function () {
      setNav(false);
    });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setNav(false);
  });

  /* ---------- nav links: close drawer on click ---------- */
  var links = Array.prototype.slice.call(
    document.querySelectorAll(".nav__link"),
  );
  links.forEach(function (link) {
    link.addEventListener("click", function () {
      if (window.innerWidth <= 1024) setNav(false);
    });
  });

  /* ---------- scroll spy ---------- */
  var sections = links
    .map(function (l) {
      return document.querySelector(l.getAttribute("href"));
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = "#" + entry.target.id;
          links.forEach(function (l) {
            l.classList.toggle("is-active", l.getAttribute("href") === id);
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach(function (s) {
      spy.observe(s);
    });
  }

  /* ---------- reveal on scroll + skill bars ---------- */
  var revealTargets = document.querySelectorAll(
    ".section__head, .about > *, .card, .timeline__item, .project, .contact > *, .hero__text, .hero__photo",
  );

  if ("IntersectionObserver" in window) {
    var reveal = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );

    Array.prototype.forEach.call(revealTargets, function (el, i) {
      el.classList.add("reveal");
      el.style.transitionDelay = (i % 6) * 60 + "ms";
      reveal.observe(el);
    });

    var barObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var bar = entry.target;
          var level = parseInt(bar.getAttribute("data-level"), 10) || 0;
          var fill = bar.querySelector(".bar__fill");
          if (fill) fill.style.width = Math.min(Math.max(level, 0), 100) + "%";
          obs.unobserve(bar);
        });
      },
      { threshold: 0.4 },
    );

    Array.prototype.forEach.call(
      document.querySelectorAll(".bar"),
      function (bar) {
        barObserver.observe(bar);
      },
    );
  } else {
    Array.prototype.forEach.call(
      document.querySelectorAll(".bar"),
      function (bar) {
        var fill = bar.querySelector(".bar__fill");
        if (fill) fill.style.width = bar.getAttribute("data-level") + "%";
      },
    );
  }

  /* ---------- contact form -> mailto (no backend needed on GitHub Pages) ---------- */
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        if (note) {
          note.textContent =
            "Please complete all fields with a valid email address.";
          note.className = "form-note is-error";
        }
        form.reportValidity();
        return;
      }

      var data = new FormData(form);
      var name = String(data.get("name") || "").trim();
      var email = String(data.get("email") || "").trim();
      var subject = String(data.get("subject") || "").trim();
      var message = String(data.get("message") || "").trim();

      var body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
      var href =
        "mailto:cahyaramdansyah@gmail.com" +
        "?subject=" +
        encodeURIComponent("[Portfolio] " + subject) +
        "&body=" +
        encodeURIComponent(body);

      window.location.href = href;

      if (note) {
        note.textContent =
          "Your email client is opening — send the message to finish.";
        note.className = "form-note is-ok";
      }
      form.reset();
    });
  }

  /* ---------- site stats (GoatCounter, no backend required) ---------- */
  var cfg = window.PORTFOLIO_ANALYTICS || {};
  var code = cfg.goatCounterCode;
  var cvEvent = cfg.cvEvent || "download-cv";
  var statsSection = document.getElementById("stats");

  /* Traffic sources we want to show a counter for.
     `event` is the GoatCounter event name recorded on arrival,
     `match` is tested against the referrer hostname. */
  var SOURCES = [
    { label: "Google", event: "src-google", match: /(^|\.)google\./ },
    {
      label: "LinkedIn",
      event: "src-linkedin",
      match: /(^|\.)linkedin\.|(^|\.)lnkd\.in$/,
    },
    { label: "GitHub", event: "src-github", match: /(^|\.)github\.(com|io)$/ },
    { label: "WhatsApp", event: "src-whatsapp", match: /(^|\.)whatsapp\.com$/ },
    {
      label: "Instagram",
      event: "src-instagram",
      match: /(^|\.)instagram\.com$/,
    },
    {
      label: "Facebook",
      event: "src-facebook",
      match: /(^|\.)facebook\.com$|(^|\.)fb\.me$/,
    },
    {
      label: "X / Twitter",
      event: "src-twitter",
      match: /(^|\.)(twitter|x)\.com$|(^|\.)t\.co$/,
    },
    { label: "Other sites", event: "src-other", match: null },
    { label: "Direct / bookmark", event: "src-direct", match: null },
  ];

  function counterUrl(path, query) {
    return (
      "https://" +
      encodeURIComponent(code) +
      ".goatcounter.com/counter/" +
      encodeURIComponent(path) +
      ".json" +
      (query || "")
    );
  }

  /* Resolves to a number; 0 when the path has no hits yet or the request fails. */
  function fetchCount(path, query) {
    if (!window.fetch) return Promise.resolve(0);
    return fetch(counterUrl(path, query), { mode: "cors" })
      .then(function (res) {
        return res.ok ? res.json() : null;
      })
      .then(function (data) {
        if (!data || typeof data.count === "undefined") return 0;
        return parseInt(String(data.count).replace(/[^\d]/g, ""), 10) || 0;
      })
      .catch(function () {
        return 0;
      });
  }

  function setStat(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function isoToday() {
    var d = new Date();
    var m = String(d.getMonth() + 1);
    var day = String(d.getDate());
    return (
      d.getFullYear() +
      "-" +
      (m.length < 2 ? "0" + m : m) +
      "-" +
      (day.length < 2 ? "0" + day : day)
    );
  }

  /* Detect where this visit came from and record it once per session. */
  function detectSource() {
    var ref = document.referrer || "";
    if (!ref) return SOURCES[SOURCES.length - 1]; /* direct */

    var host = "";
    try {
      host = new URL(ref).hostname.toLowerCase();
    } catch (e) {
      host = "";
    }
    if (!host || host === window.location.hostname)
      return SOURCES[SOURCES.length - 1];

    for (var i = 0; i < SOURCES.length; i++) {
      if (SOURCES[i].match && SOURCES[i].match.test(host)) return SOURCES[i];
    }
    return SOURCES[SOURCES.length - 2]; /* other sites */
  }

  function recordSource() {
    var source = detectSource();
    var key = "gc-source-sent";
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, source.event);
    } catch (e) {
      /* storage blocked — event may be sent again */
    }

    var tries = 0;
    var timer = setInterval(function () {
      if (window.goatcounter && window.goatcounter.count) {
        clearInterval(timer);
        window.goatcounter.count({
          path: source.event,
          title: "Traffic source: " + source.label,
          event: true,
        });
      } else if (++tries > 40) {
        clearInterval(timer);
      }
    }, 150);
  }

  function renderSources(rows) {
    var list = document.getElementById("statSources");
    if (!list) return;

    var visible = rows
      .filter(function (r) {
        return r.count > 0;
      })
      .sort(function (a, b) {
        return b.count - a.count;
      })
      .slice(0, 5);

    if (!visible.length) {
      list.innerHTML =
        '<li class="stats__source stats__source--empty">No data yet</li>';
      return;
    }

    var total = visible.reduce(function (sum, r) {
      return sum + r.count;
    }, 0);
    list.innerHTML = "";

    visible.forEach(function (row) {
      var pct = total ? Math.round((row.count / total) * 100) : 0;
      var li = document.createElement("li");
      li.className = "stats__source";

      var name = document.createElement("span");
      name.className = "stats__source-name";
      name.textContent = row.label;

      var track = document.createElement("span");
      track.className = "stats__source-bar";
      var fill = document.createElement("span");
      fill.style.width = pct + "%";
      track.appendChild(fill);

      var value = document.createElement("span");
      value.className = "stats__source-value";
      value.textContent = row.count.toLocaleString() + " · " + pct + "%";

      li.appendChild(name);
      li.appendChild(track);
      li.appendChild(value);
      list.appendChild(li);
    });
  }

  function loadStats() {
    fetchCount("TOTAL").then(function (n) {
      setStat("statVisits", n.toLocaleString());
    });
    fetchCount("TOTAL", "?start=" + isoToday()).then(function (n) {
      setStat("statToday", n.toLocaleString());
    });
    fetchCount(cvEvent).then(function (n) {
      setStat("statCvDownloads", n.toLocaleString());
    });

    Promise.all(
      SOURCES.map(function (s) {
        return fetchCount(s.event).then(function (n) {
          return { label: s.label, count: n };
        });
      }),
    ).then(renderSources);
  }

  if (statsSection) {
    /* Placeholder site code left in place -> hide the widget instead of showing zeros. */
    if (!code || code === "MYCODE") {
      statsSection.hidden = true;
    } else {
      recordSource();
      if (window.fetch && window.Promise) {
        loadStats();
      } else {
        statsSection.hidden = true;
      }
    }
  }
})();
