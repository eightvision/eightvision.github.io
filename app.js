/* Renders the page from window.SITE (content.js) and handles the theme. */
(function () {
  "use strict";

  const SITE = window.SITE;
  if (!SITE) return;

  const root = document.documentElement;
  const $ = (id) => document.getElementById(id);

  /* ----------------------------------------------------------
     Icons (static, trusted markup)
     ---------------------------------------------------------- */
  const STROKE_ICONS = {
    globe:
      '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/>',
    mail:
      '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    youtube:
      '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path fill="currentColor" stroke="none" d="M10 9.5v5l4.5-2.5z"/>',
    discord:
      '<path d="M8 6.5c2.5-1 5.5-1 8 0M8 17.5c2.5 1 5.5 1 8 0"/><path d="M6.5 6.5 5 17l3-1M17.5 6.5 19 17l-3-1"/><circle cx="9.5" cy="12" r=".75"/><circle cx="14.5" cy="12" r=".75"/>',
    terminal:
      '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="m7 9 3 3-3 3M13 15h4"/>',
    code: '<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>',
    git:
      '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M6 8v8a2 2 0 0 0 2 2h8"/>',
    box:
      '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    shell: '<path d="m4 7 4 4-4 4M12 17h8"/>',
    grid:
      '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
  };

  const FILL_ICONS = {
    github:
      '<path fill="currentColor" stroke="none" d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.36-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.36 9.36 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.02 10.02 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z"/>',
    twitter:
      '<path fill="currentColor" stroke="none" d="M18.9 2H22l-6.8 7.8L23 22h-6.3l-4.9-6.4L6.2 22H3l7.3-8.4L2.5 2h6.4l4.4 5.8L18.9 2Zm-1.1 18h1.7L7.1 3.9H5.3L17.8 20Z"/>',
    linkedin:
      '<path fill="currentColor" stroke="none" d="M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0ZM.5 8h4.5v13H.5V8Zm7 0h4.3v1.8h.06c.6-1.1 2.07-2.25 4.26-2.25 4.56 0 5.4 2.86 5.4 6.58V21h-4.5v-6.2c0-1.48-.03-3.38-2.1-3.38-2.1 0-2.42 1.6-2.42 3.27V21H7.5V8Z"/>'
  };

  function icon(name) {
    if (FILL_ICONS[name]) {
      return '<svg viewBox="0 0 24 24" aria-hidden="true">' + FILL_ICONS[name] + "</svg>";
    }
    const body = STROKE_ICONS[name] || STROKE_ICONS.globe;
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" ' +
      'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      body +
      "</svg>"
    );
  }

  function isExternal(href) {
    return /^https?:\/\//i.test(href);
  }

  function linkAttrs(href) {
    return isExternal(href) ? ' target="_blank" rel="noreferrer"' : "";
  }

  /* ----------------------------------------------------------
     Theme
     ---------------------------------------------------------- */
  const toggle = $("theme-toggle");

  function applyTheme(theme, persist) {
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    if (persist) localStorage.setItem("theme", theme);
    toggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  applyTheme(root.dataset.theme || "dark", false);

  toggle.addEventListener("click", function () {
    const next = root.dataset.theme === "dark" ? "light" : "dark";

    // Restart the icon swap on every click, including the fallback path.
    toggle.classList.remove("is-toggling");
    void toggle.offsetWidth;
    toggle.classList.add("is-toggling");
    window.setTimeout(function () {
      toggle.classList.remove("is-toggling");
    }, 500);

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!document.startViewTransition || reduceMotion) {
      applyTheme(next, true);
      return;
    }

    const rect = toggle.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    root.style.setProperty("--wipe-x", x + "px");
    root.style.setProperty("--wipe-y", y + "px");
    root.style.setProperty("--wipe-r", radius + "px");
    root.dataset.themeWipe = "";

    const transition = document.startViewTransition(function () {
      applyTheme(next, true);
    });

    transition.finished
      .catch(function () {})
      .finally(function () {
        delete root.dataset.themeWipe;
        root.style.removeProperty("--wipe-x");
        root.style.removeProperty("--wipe-y");
        root.style.removeProperty("--wipe-r");
      });
  });

  /* ----------------------------------------------------------
     Identity
     ---------------------------------------------------------- */
  $("site-name").textContent = SITE.name;
  $("site-tagline").textContent = SITE.tagline;
  $("footer-name").textContent = SITE.name;
  $("year").textContent = String(new Date().getFullYear());
  document.title = SITE.name + " | " + (SITE.role || "Software Engineer");

  const footerGithub = $("footer-github");
  const githubLink = (SITE.links || []).find(function (link) {
    return link.icon === "github";
  });
  if (footerGithub && githubLink) footerGithub.href = githubLink.href;

  const initials = $(".avatar-initials");
  if (initials) initials.textContent = SITE.initials || SITE.name.slice(0, 2).toUpperCase();

  if (SITE.avatar) {
    const avatar = document.querySelector(".avatar");
    avatar.textContent = "";
    const img = document.createElement("img");
    img.src = SITE.avatar;
    img.alt = "";
    avatar.appendChild(img);
  }

  const banner = $("banner-text");
  if (banner) banner.textContent = (SITE.banner || [SITE.name]).join("\n");

  /* ----------------------------------------------------------
     Links
     ---------------------------------------------------------- */
  const links = $("site-links");
  (SITE.links || []).forEach(function (link) {
    const a = document.createElement("a");
    a.href = link.href;
    if (isExternal(link.href)) {
      a.target = "_blank";
      a.rel = "noreferrer";
    }
    a.innerHTML = '<span class="link-icon">' + icon(link.icon) + "</span>";
    const label = document.createElement("span");
    label.textContent = link.label;
    a.appendChild(label);
    links.appendChild(a);
  });

  /* ----------------------------------------------------------
     Organizations
     ---------------------------------------------------------- */
  const orgs = SITE.organizations || [];
  if (orgs.length) {
    $("site-orgs").hidden = false;
    const list = $("site-org-list");
    orgs.forEach(function (org) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = org.href;
      if (isExternal(org.href)) {
        a.target = "_blank";
        a.rel = "noreferrer";
      }
      a.setAttribute("aria-label", org.name);
      const img = document.createElement("img");
      img.src = org.avatar;
      img.alt = org.name;
      img.loading = "lazy";
      a.appendChild(img);
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  /* ----------------------------------------------------------
     About
     ---------------------------------------------------------- */
  const about = $("about-body");
  (SITE.about || []).forEach(function (text) {
    const p = document.createElement("p");
    p.textContent = text;
    about.appendChild(p);
  });

  /* ----------------------------------------------------------
     Stack list
     ---------------------------------------------------------- */
    const stack = $("stack-list");
  (SITE.stack || []).forEach(function (tech) {
    const li = document.createElement("li");
    li.className = "stack-card";
    const logo = document.createElement("img");
    logo.src = tech.icon;
    logo.alt = "";
        if (tech.invertOnLight) logo.className = "invert-on-light";
    const label = document.createElement("span");
    label.textContent = tech.name;
    li.append(logo, label);
    if (tech.iconLight) {
      logo.classList.add("dark-only");
      const light = logo.cloneNode();
      light.src = tech.iconLight;
      light.className = "light-only";
      li.insertBefore(light, label);
    }
    stack.appendChild(li);
  });

  /* ----------------------------------------------------------
     Bongo cat showcase
     ---------------------------------------------------------- */
  const bongoStage = $("bongo-stage");
  if (bongoStage) {
    const timerEl = $("bongo-timer");
    const wpmEl = $("bongo-wpm");
    const showcase = SITE.showcase || {};
    const target =
      showcase.target || "The quick brown fox jumps over the lazy dog.";
    const input = $("bongo-input");
    const copy = $("bongo-copy");
    const count = $("bongo-count");
    const cat = $("bongo-cat");
    const catWrap = $("bongo-cat-wrap");
    const tooltip = $("bongo-tooltip");
    const leftImg = $("bongo-left");
    const rightImg = $("bongo-right");

    if (input && copy && count && cat && catWrap && tooltip && leftImg && rightImg) {
      const SPRITES = {
        leftUp: "assets/bongo/left-up.png",
        leftDown: "assets/bongo/left-down.png",
        rightUp: "assets/bongo/right-up.png",
        rightDown: "assets/bongo/right-down.png",
      };

      // Preload the paw states so the first keypress doesn't flicker.
      Object.keys(SPRITES).forEach(function (key) {
        const image = new Image();
        image.src = SPRITES[key];
      });

      const messages =
        Array.isArray(showcase.messages) && showcase.messages.length
          ? showcase.messages
          : [
              "meow~ keep typing!",
              "purrr... nice clicks!",
              "i'm helping!",
              "*bonk bonk bonk*",
              "you type, i bonk.",
            ];

      input.placeholder = showcase.placeholder || "Start typing here...";
      if (target.length) input.maxLength = target.length;

      const charSpans = [];
      target.split("").forEach(function (char) {
        const span = document.createElement("span");
        span.className = "bongo-char";
        span.textContent = char;
        copy.appendChild(span);
        charSpans.push(span);
      });

      let messageIndex = -1;
      let tooltipTimer = 0;
      let idleTimer = 0;
      let pulseTimer = 0;
      let pawDownAt = 0;
      let wasComplete = false;

      let startedAt = 0;
let statsTimer = 0;

function updateStats(correct, now) {
  if (!startedAt) {
    if (timerEl) timerEl.textContent = "0.0s";
    if (wpmEl) wpmEl.textContent = "0 wpm";
    return { seconds: "0.0", wpm: 0 };
  }

  const elapsedMs = Math.max(0, (now || Date.now()) - startedAt);
  const seconds = (elapsedMs / 1000).toFixed(1);
  // Standard 5-char word WPM; wait 250ms so the first keystroke doesn't spike.
  const wpm =
    elapsedMs >= 250 && correct > 0
      ? Math.round((correct / 5) / (elapsedMs / 60000))
      : 0;

  if (timerEl) timerEl.textContent = seconds + "s";
  if (wpmEl) wpmEl.textContent = wpm + " wpm";
  return { seconds: seconds, wpm: wpm };
}

      function showMessage(text) {
        if (text) {
          tooltip.textContent = text;
        } else {
          if (!messages.length) return;
          let next = Math.floor(Math.random() * messages.length);
          if (messages.length > 1 && next === messageIndex) {
            next = (next + 1) % messages.length;
          }
          messageIndex = next;
          tooltip.textContent = messages[next];
        }

        tooltip.classList.add("is-visible");
        clearTimeout(tooltipTimer);
        tooltipTimer = window.setTimeout(function () {
          tooltip.classList.remove("is-visible");
          tooltip.textContent = "";
        }, 2200);
      }

function renderTyping() {
  const value = input.value;
  let correct = 0;

  for (let i = 0; i < charSpans.length; i++) {
    const span = charSpans[i];
    span.className = "bongo-char";

    if (i >= value.length) {
      span.classList.add("is-pending");
    } else if (value[i] === target[i]) {
      span.classList.add("is-correct");
      correct++;
    } else {
      span.classList.add("is-wrong");
    }
  }

  count.textContent = value.length + " / " + target.length;

  const complete =
    value.length === target.length && correct === target.length;
  bongoStage.classList.toggle("is-complete", complete);

  if (!value.length) {
    clearInterval(statsTimer);
    statsTimer = 0;
    startedAt = 0;
    updateStats(0);
  } else if (!startedAt && !complete) {
    startedAt = Date.now();
    statsTimer = window.setInterval(function () {
      let currentCorrect = 0;
      for (let i = 0; i < input.value.length; i++) {
        if (input.value[i] === target[i]) currentCorrect++;
      }
      updateStats(currentCorrect);
    }, 100);
    updateStats(correct);
  } else if (complete && !wasComplete) {
    clearInterval(statsTimer);
    statsTimer = 0;
    const final = updateStats(correct, Date.now());
    showMessage("Nice! " + final.wpm + " wpm in " + final.seconds + "s");
  } else if (!complete) {
    updateStats(correct);
  }

  wasComplete = complete;
}

function resetTyping() {
  clearInterval(statsTimer);
  statsTimer = 0;
  startedAt = 0;
  input.value = "";
  wasComplete = false;
  renderTyping();
  input.focus();
}

      const LEFT_KEYS = new Set([
        "Digit1", "Digit2", "Digit3", "Digit4", "Digit5",
        "KeyQ", "KeyW", "KeyE", "KeyR", "KeyT",
        "KeyA", "KeyS", "KeyD", "KeyF", "KeyG",
        "KeyZ", "KeyX", "KeyC", "KeyV", "KeyB",
        "Tab", "CapsLock", "ShiftLeft", "ControlLeft", "AltLeft", "MetaLeft",
        "Backquote", "Escape",
      ]);

      const RIGHT_KEYS = new Set([
        "Digit6", "Digit7", "Digit8", "Digit9", "Digit0",
        "KeyY", "KeyU", "KeyI", "KeyO", "KeyP",
        "KeyH", "KeyJ", "KeyK", "KeyL",
        "KeyN", "KeyM",
        "Enter", "Backspace", "Delete", "ShiftRight", "ControlRight", "AltRight", "MetaRight",
        "BracketLeft", "BracketRight", "Backslash", "Semicolon", "Quote",
        "Comma", "Period", "Slash", "Minus", "Equal",
        "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
      ]);

      function pawForCode(code) {
        if (LEFT_KEYS.has(code)) return "left";
        if (RIGHT_KEYS.has(code)) return "right";
        return code.charCodeAt(0) % 2 === 0 ? "left" : "right";
      }

      function setPaw(side) {
        pawDownAt = Date.now();
        clearTimeout(idleTimer);
        leftImg.src = side === "left" ? SPRITES.leftDown : SPRITES.leftUp;
        rightImg.src = side === "right" ? SPRITES.rightDown : SPRITES.rightUp;
      }

      function releasePaw() {
        const remaining = Math.max(0, 100 - (Date.now() - pawDownAt));
        clearTimeout(idleTimer);
        idleTimer = window.setTimeout(function () {
          leftImg.src = SPRITES.leftUp;
          rightImg.src = SPRITES.rightUp;
        }, remaining);
      }

      function pulse() {
        catWrap.classList.add("is-pulsing");
        clearTimeout(pulseTimer);
        pulseTimer = window.setTimeout(function () {
          catWrap.classList.remove("is-pulsing");
        }, 150);
      }

      input.addEventListener("input", renderTyping);
      input.addEventListener("keydown", function (event) {
        if (event.key === "Tab") {
          event.preventDefault();
          resetTyping();
        }
      });

      cat.addEventListener("click", function () {
        showMessage();
      });
      cat.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          showMessage();
        }
      });

      document.addEventListener("keydown", function (event) {
        if (event.repeat) return;
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        pulse();
        setPaw(pawForCode(event.code));
      });

      document.addEventListener("keyup", function (event) {
        if (event.metaKey || event.ctrlKey || event.altKey) return;
        releasePaw();
      });

      window.addEventListener(
        "mousedown",
        function (event) {
          pulse();
          setPaw(event.button === 2 ? "right" : "left");
        },
        true
      );

      window.addEventListener("mouseup", releasePaw, true);
      window.addEventListener("contextmenu", releasePaw, true);

      renderTyping();
    }
  }

  /* ----------------------------------------------------------
     Projects
     ---------------------------------------------------------- */
  const projects = $("projects");
  (SITE.projects || []).forEach(function (project) {
    const li = document.createElement("li");
    li.className = "project";

    const thumb = document.createElement("a");
    thumb.className = "thumb";
    thumb.href = project.href || "#";
    thumb.setAttribute(
      "aria-label",
      (project.owner ? project.owner + "/" : "") + project.name
    );
    thumb.style.setProperty("--hue", String(project.hue == null ? 220 : project.hue));
    thumb.style.setProperty("--hue2", String(project.hue2 == null ? 260 : project.hue2));
    const initial = document.createElement("span");
    initial.className = "thumb-initial";
    initial.setAttribute("aria-hidden", "true");
    initial.textContent = (project.name || "?").charAt(0).toUpperCase();
    if (project.image) {
      const img = document.createElement("img");
      img.className = "thumb-img";
      img.src = project.image;
      img.alt = "";
      img.loading = "lazy";
      thumb.appendChild(img);
    } else {
      thumb.appendChild(initial);
    }

    const body = document.createElement("div");
    body.className = "project-body";

    const titleRow = document.createElement("div");
    titleRow.className = "project-title-row";
    if (project.owner) {
      const owner = document.createElement("span");
      owner.className = "project-owner";
      owner.textContent = project.owner + "/";
      titleRow.appendChild(owner);
    }
    const title = document.createElement("a");
    title.className = "project-title";
    title.href = project.href || "#";
    title.textContent = project.name;
    titleRow.appendChild(title);
    body.appendChild(titleRow);

    if (project.description) {
      const desc = document.createElement("p");
      desc.className = "project-desc";
      desc.textContent = project.description;
      body.appendChild(desc);
    }

    if (project.tags && project.tags.length) {
      const tags = document.createElement("ul");
      tags.className = "tags";
      project.tags.forEach(function (tag) {
        const item = document.createElement("li");
        item.className = "tag";
        item.textContent = tag;
        tags.appendChild(item);
      });
      body.appendChild(tags);
    }

    const meta = document.createElement("div");
    meta.className = "project-meta";
    if (project.language) {
      const lang = document.createElement("span");
      lang.className = "lang";
      const dot = document.createElement("span");
      dot.className = "lang-dot";
      dot.style.setProperty("--dot", project.color || "var(--muted)");
      dot.setAttribute("aria-hidden", "true");
      const name = document.createElement("span");
      name.textContent = project.language;
      lang.appendChild(dot);
      lang.appendChild(name);
      meta.appendChild(lang);
    }
    if (project.stars > 0) {
      const stars = document.createElement("span");
      stars.className = "stat";
      stars.setAttribute("aria-label", project.stars + " stars");
      stars.innerHTML = '<span aria-hidden="true">★</span> ' + project.stars;
      meta.appendChild(stars);
    }
    if (project.forks > 0) {
      const forks = document.createElement("span");
      forks.className = "stat";
      forks.setAttribute("aria-label", project.forks + " forks");
      forks.innerHTML = '<span aria-hidden="true">⑂</span> ' + project.forks;
      meta.appendChild(forks);
    }
    body.appendChild(meta);

    li.appendChild(thumb);
    li.appendChild(body);
    projects.appendChild(li);
  });
})();
