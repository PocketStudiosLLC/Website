(function () {
  "use strict";

  const PLATFORMS = { windows: "Windows", linux: "Linux", android: "Android", apple: "Apple" };
  const BROWSERS = { firefox: "Firefox", chrome: "Chrome" };
  const BADGE_LABELS = { ...PLATFORMS, ...BROWSERS };
  const TYPES = { applications: "application", games: "game" };
  const LINK_LABELS = { learnMore: "Learn More", store: "View in Store", download: "Download", source: "View on GitHub", sourceFirefox: "Firefox Source", sourceChrome: "Chrome Source" };

  const ROUTES = {
    about: {
      title: "Pocket Studios LLC",
      description: "Pocket Studios LLC is a software development studio that builds applications and games for PC and mobile platforms."
    },
    applications: {
      title: "Applications | Pocket Studios LLC",
      description: "Browse applications and games from Pocket Studios LLC for Windows, Linux, Android, and Apple platforms."
    },
    extensions: {
      title: "Extensions | Pocket Studios LLC",
      description: "Browse web browser extensions from Pocket Studios LLC for Firefox and Chrome."
    },
    contact: {
      title: "Contact | Pocket Studios LLC",
      description: "Contact Pocket Studios LLC for bug reports, support, and business inquiries."
    }
  };

  const products = Array.isArray(window.PRODUCTS) ? window.PRODUCTS : [];
  const filters = { types: new Set(), platforms: new Set() };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // ---------- Routing ----------

  function parseHash() {
    // The privacy policy lives on its own page so it can be linked directly.
    if (/^#\/?privacy\b/.test(location.hash)) location.replace("privacy.html");

    const raw = location.hash.replace(/^#\/?/, "");
    const [path, query = ""] = raw.split("?");
    return {
      route: ROUTES[path] ? path : "about",
      params: new URLSearchParams(query)
    };
  }

  function showRoute() {
    const { route, params } = parseHash();

    $$(".view").forEach((view) => { view.hidden = view.dataset.route !== route; });
    $$("[data-nav]").forEach((link) => {
      if (link.dataset.nav === route) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });

    document.title = ROUTES[route].title;
    $('meta[name="description"]').setAttribute("content", ROUTES[route].description);

    closeMenu();
    closeFilter();

    if (route === "applications") {
      readFilters(params);
      renderProducts();
    }
    if (route === "extensions") renderExtensions();

    window.scrollTo(0, 0);

    // On navigation (not first load), move focus to the new view's heading so
    // keyboard and screen reader users land on the new content.
    if (hasNavigated) {
      const heading = $(`.view[data-route="${route}"] h1`);
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
    }
    hasNavigated = true;
  }

  let hasNavigated = false;

  // ---------- Mobile menu ----------

  const navToggle = $(".nav-toggle");
  const nav = $("#site-nav");

  function closeMenu() {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  navToggle.addEventListener("click", () => {
    const open = !nav.classList.contains("is-open");
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  });

  // ---------- Filters ----------

  const filterButton = $(".filter-button");
  const filterPanel = $("#filter-panel");
  const filterCount = $(".filter-count");

  function openFilter() {
    filterPanel.hidden = false;
    filterButton.setAttribute("aria-expanded", "true");
    $("input", filterPanel).focus();
  }

  function closeFilter() {
    filterPanel.hidden = true;
    filterButton.setAttribute("aria-expanded", "false");
  }

  filterButton.addEventListener("click", () => {
    if (filterPanel.hidden) openFilter();
    else closeFilter();
  });

  document.addEventListener("click", (event) => {
    if (!filterPanel.hidden && !event.target.closest(".filter")) closeFilter();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (!filterPanel.hidden) {
      closeFilter();
      filterButton.focus();
    }
    if (nav.classList.contains("is-open")) {
      closeMenu();
      navToggle.focus();
    }
  });

  filterPanel.addEventListener("change", (event) => {
    const input = event.target;
    const set = input.name === "type" ? filters.types : filters.platforms;
    if (input.checked) set.add(input.value);
    else set.delete(input.value);
    writeFilters();
    renderProducts();
  });

  $(".filter-clear").addEventListener("click", () => {
    filters.types.clear();
    filters.platforms.clear();
    writeFilters();
    renderProducts();
  });

  function readFilters(params) {
    const pick = (key, allowed) =>
      (params.get(key) || "").split(",").filter((value) => value in allowed);

    filters.types = new Set(pick("type", TYPES));
    filters.platforms = new Set(pick("platform", PLATFORMS));
  }

  function writeFilters() {
    const parts = [];
    if (filters.types.size) parts.push("type=" + [...filters.types].join(","));
    if (filters.platforms.size) parts.push("platform=" + [...filters.platforms].join(","));
    const hash = "#/applications" + (parts.length ? "?" + parts.join("&") : "");
    history.replaceState(null, "", hash);
  }

  function syncFilterControls() {
    $$("input", filterPanel).forEach((input) => {
      const set = input.name === "type" ? filters.types : filters.platforms;
      input.checked = set.has(input.value);
    });

    const count = filters.types.size + filters.platforms.size;
    filterCount.hidden = count === 0;
    filterCount.textContent = String(count);
    filterButton.setAttribute("aria-label", count ? `Filter, ${count} active` : "Filter");
  }

  // ---------- Products ----------

  function matchesPlatform(product) {
    if (!filters.platforms.size) return true;
    return (product.platforms || []).some((platform) => filters.platforms.has(platform));
  }

  function renderProducts() {
    syncFilterControls();
    let shown = 0;

    const showAll = filters.types.size === 0 || filters.types.size === Object.keys(TYPES).length;
    const split = $(".split");
    split.classList.toggle("is-single", !showAll);

    for (const [key, type] of Object.entries(TYPES)) {
      const col = $(`[data-col="${type}"]`);
      col.hidden = !showAll && !filters.types.has(key);

      const all = products.filter((product) => product.type === type);
      const visible = all.filter(matchesPlatform);
      if (!col.hidden) shown += visible.length;

      const list = $(".card-list", col);
      list.replaceChildren(...visible.map(buildCard));

      const empty = $(".empty", col);
      empty.hidden = visible.length > 0;
      empty.textContent = all.length === 0
        ? "New releases are coming soon."
        : "No items match the selected filters.";
    }

    $("#results-status").textContent = `${shown} ${shown === 1 ? "item" : "items"} shown`;
  }

  function renderExtensions() {
    const visible = products.filter((product) => product.type === "extension");
    $("#extension-list").replaceChildren(...visible.map(buildCard));
    $("#extension-empty").hidden = visible.length > 0;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function markNewTab(link) {
    link.target = "_blank";
    link.rel = "noopener";
    link.append(el("span", "sr-only", " (opens in new tab)"));
  }

  function buildCard(product) {
    const card = el("article", "product-card");

    let thumb;
    if (product.image) {
      thumb = el("img", "product-thumb");
      thumb.src = product.image;
      thumb.alt = "";
      thumb.loading = "lazy";
    } else {
      thumb = el("div", "product-thumb", (product.name || "?").charAt(0).toUpperCase());
      thumb.setAttribute("aria-hidden", "true");
    }
    card.append(thumb);

    const body = el("div", "product-body");
    body.append(el("h3", null, product.name));
    if (product.description) body.append(el("p", null, product.description));

    const platforms = (product.platforms || []).filter((p) => p in BADGE_LABELS);
    if (platforms.length) {
      const badges = el("ul", "badges");
      badges.setAttribute("aria-label", "Platforms");
      platforms.forEach((p) => badges.append(el("li", "badge", BADGE_LABELS[p])));
      body.append(badges);
    }

    const links = Object.entries(product.links || {}).filter(([key, url]) => url && key in LINK_LABELS);
    if (links.length) {
      const wrap = el("div", "product-links");
      links.forEach(([key, url]) => {
        const a = el("a", null, LINK_LABELS[key]);
        a.href = url;
        if (/^https?:/.test(url)) markNewTab(a);
        wrap.append(a);
      });
      body.append(wrap);
    }

    card.append(body);
    return card;
  }

  // ---------- About tiles ----------

  function primaryLink(product) {
    const links = product.links || {};
    return ["learnMore", "store", "download", "source", "sourceFirefox", "sourceChrome"].map((key) => links[key]).find(Boolean) || "";
  }

  function buildTile(product) {
    const url = primaryLink(product);
    const tile = el(url ? "a" : "div", "tile");
    if (url) {
      tile.href = url;
    } else {
      tile.tabIndex = 0;
      tile.setAttribute("role", "group");
      tile.setAttribute("aria-label", product.name || "Product");
    }

    const slot = el("div", "tile-slot");
    const card = el("div", "tile-card");
    const media = el("div", "tile-media");
    media.setAttribute("aria-hidden", "true");
    if (product.image) {
      const img = el("img");
      img.src = product.image;
      img.alt = "";
      img.loading = "lazy";
      media.append(img);
    } else {
      media.append(el("span", "tile-letter", (product.name || "?").charAt(0).toUpperCase()));
    }

    const info = el("div", "tile-info");
    info.append(el("h3", null, product.name));
    if (product.description) info.append(el("p", null, product.description));
    const platforms = (product.platforms || []).filter((p) => p in BADGE_LABELS);
    if (platforms.length) {
      const badges = el("ul", "badges");
      badges.setAttribute("aria-label", "Platforms");
      platforms.forEach((p) => badges.append(el("li", "badge", BADGE_LABELS[p])));
      info.append(badges);
    }

    card.append(media, info);
    slot.append(card);
    const caption = el("span", "tile-caption", product.name);
    caption.setAttribute("aria-hidden", "true");
    tile.append(slot, caption);
    if (url && /^https?:/.test(url)) markNewTab(tile);
    return tile;
  }

  // Expand toward whichever side has room, so a tile near the right edge opens leftward.
  function aimTile(event) {
    const tile = event.target.closest && event.target.closest(".tile");
    if (!tile) return;
    const row = tile.closest(".tiles");
    const openWidth = parseFloat(getComputedStyle(row).getPropertyValue("--tile-open")) || 0;
    const roomRight = row.getBoundingClientRect().right - tile.getBoundingClientRect().left;
    tile.classList.toggle("open-left", roomRight < openWidth);
  }

  function renderHome() {
    // One icon per distinct image for the title box artwork.
    const art = [...new Set(products
      .filter((product) => product.banner !== false)
      .map((product) => product.image)
      .filter(Boolean))].slice(0, 4);
    $(".title-art").replaceChildren(...art.map((src) => {
      const img = el("img");
      img.src = src;
      img.alt = "";
      return img;
    }));

    $$(".tiles").forEach((row) => {
      const items = products.filter((product) => product.type === row.dataset.type);
      const count = $(`[data-count="${row.dataset.type}"]`);
      if (count) count.textContent = items.length ? String(items.length) : "";
      if (items.length) row.replaceChildren(...items.map(buildTile));
      else row.replaceChildren(el("p", "tiles-empty", "New releases are coming soon."));
      row.addEventListener("pointerover", aimTile);
      row.addEventListener("focusin", aimTile);
    });
  }

  // ---------- Contact ----------

  function renderContact() {
    const names = products.map((product) => product.name).filter(Boolean);
    $("#contact-apps").replaceChildren(...names.map((name) => el("li", "badge", name)));
  }

  // ---------- Init ----------

  $("#year").textContent = String(new Date().getFullYear());
  renderContact();
  renderHome();
  window.addEventListener("hashchange", showRoute);
  showRoute();
})();
