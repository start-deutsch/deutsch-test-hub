/* ===== Site settings: edit these lines only ===== */
const SITE = {
  name: "Deutsch Test Hub",
  tagline: "Goethe exam model tests with interactive answer sheets",
  youtubeChannel: "", // e.g. "https://www.youtube.com/@yourchannel" (button appears when filled)
  contactEmail: "",   // e.g. "hello@deutschtesthub.com" (shown on the About page when filled)
};
/* ================================================= */

const MODULES = { hoeren: "Hören", lesen: "Lesen", schreiben: "Schreiben", sprechen: "Sprechen" };
const LEVELS = ["A1", "A2", "B1", "B2"];

function examModuleKeys(e) {
  return Array.isArray(e.modules) ? e.modules : [e.module].filter(Boolean);
}

function examModuleGroupKey(e) {
  return examModuleKeys(e).join("_");
}

function examModuleGroups(exams) {
  const groups = new Set(exams.map(examModuleGroupKey));
  return [
    ...Object.keys(MODULES).filter((module) => groups.has(module)),
    ...[...groups].filter((module) => module.includes("_")).sort(),
  ];
}

function examModuleGroupLabel(key) {
  const names = key.split("_").map((module) => MODULES[module] || module);
  return names.length < 2 ? names[0] || "" : names.length === 2 ? names.join(" & ") : names.slice(0, -1).join(", ") + " & " + names[names.length - 1];
}

function examModuleLabel(e) {
  const names = examModuleKeys(e).map((key) => MODULES[key] || key);
  return names.join(" | ");
}

/** Builds a DOM element. Text is always inserted as text, never as HTML. */
function el(tag, attrs, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === "class") node.className = v;
    else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v === true ? "" : v);
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    node.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return node;
}

function moduleTagElements(e) {
  return examModuleKeys(e).map((key) => el("span", { class: "tag" }, MODULES[key] || key));
}

/** Accepts a bare 11-character video ID or a normal YouTube link. Returns the ID or "". */
function ytId(input) {
  const v = String(input || "").trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(v)) return v;
  try {
    const u = new URL(v);
    const host = u.hostname.replace(/^www\.|^m\./, "");
    let id = "";
    if (host === "youtu.be") id = u.pathname.slice(1).split("/")[0];
    else if (host === "youtube.com") id = u.searchParams.get("v") || (u.pathname.match(/^\/(?:embed|shorts|live)\/([^/]+)/) || [])[1] || "";
    return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : "";
  } catch (e) {
    return "";
  }
}

function sortedTests(list) {
  return (list || window.TESTS || []).slice().sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
}

function formatDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return isNaN(d) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function testCard(t) {
  const id = ytId(t.youtube);
  const thumb = id
    ? el("img", { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, alt: "", loading: "lazy", width: 480, height: 360 })
    : el("div", { class: "thumb-empty" }, t.level);
  return el(
    "a",
    { class: "card test-card", href: `test.html?id=${encodeURIComponent(t.id)}` },
    el("div", { class: "thumb" }, thumb),
    el(
      "div",
      { class: "card-body" },
      el("div", { class: "tags" }, el("span", { class: "tag red" }, t.level), ...moduleTagElements(t)),
      el("h3", {}, t.title),
      el("p", { class: "meta" }, formatDate(t.date)),
    ),
  );
}

/** Small fixed icons (trusted, static markup). */
function icon(name) {
  const paths = {
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M8.5 12l1.5 1.5L13 10.5M8.5 17l1.5 1.5 3-3"/>',
    laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
    chart: '<path d="M5 20V12M12 20V5M19 20v-9"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="M10 8.5v7l6-3.5z"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    check: '<circle cx="12" cy="12" r="10" fill="currentColor" stroke="none"/><path d="M7.5 12.5l3 3 6-6.5" stroke="#fff"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
  };
  const wrap = document.createElement("span");
  wrap.className = "icon";
  wrap.innerHTML = `<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || ""}</svg>`;
  return wrap;
}

/** Card for a practice exam (interactive answer sheet). */
function examCard(e) {
  const levelClass = e.level === "A1"
    ? " explore-card-a1"
    : e.level === "A2"
      ? " explore-card-a2"
      : "";
  const modelTest = e.title.match(/Modelltest\s+\S+/i)?.[0] || "";
  return el(
    "article",
    { class: "explore-card" + levelClass },
    el("h3", {}, `Goethe ${e.level} · ${examModuleLabel(e)}`, el("br"), modelTest),
    el("p", { class: "muted" }, e.description || "Interactive practice quiz"),
    el("a", { class: "btn primary", href: "exam.html?id=" + encodeURIComponent(e.id) }, "Start Exam"),
  );
}

function renderChrome(active) {
  const nav = [
    ["index.html", "Home", "home"],
    ["exams.html", "Model Tests", "model-tests"],
    ["videos.html", "Video Library", "videos"],
    ["study-guides.html", "Study Guides", "study-guides"],
    ["about.html", "About", "about"],
  ];
  const search = el(
    "form",
    { class: "head-search", action: "tests.html", role: "search" },
    el("input", { type: "search", name: "q", placeholder: "Search", "aria-label": "Search tests", maxlength: 60 }),
    el("button", { type: "submit", "aria-label": "Search" }, icon("search")),
  );
  document.body.prepend(
    el(
      "header",
      { class: "site-header" },
      el(
        "div",
        { class: "wrap bar" },
        el(
          "a",
          { class: "brand", href: "index.html", "aria-label": SITE.name + " home" },
          el("img", { src: "assets/mark.png", alt: "", width: 48, height: 48 }),
          el("span", { class: "brand-text" }, el("b", {}, "Deutsch"), el("b", { class: "red" }, "Test Hub")),
        ),
        el("nav", { "aria-label": "Main" }, nav.map(([href, label, key]) => el("a", { href, class: key === active ? "active" : "" }, label))),
        search,
      ),
    ),
  );
  document.body.append(
    el(
      "footer",
      { class: "site-footer" },
      el(
        "div",
        { class: "wrap" },
        el("p", {}, `© ${new Date().getFullYear()} ${SITE.name}. Independent practice material, not affiliated with the Goethe-Institut.`),
        el("p", {}, el("a", { href: "privacy.html" }, "Privacy Policy"), " · ", el("a", { href: "about.html#disclaimer" }, "Disclaimer"), " · ", el("a", { href: "about.html#contact" }, "Contact")),
      ),
    ),
  );
}
