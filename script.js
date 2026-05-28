/* Front-end loader.
 *
 *  Reads:
 *    /content/settings.json   (site title, wallpaper, footer, dock icons)
 *    /content/projects.json   (array of projects, ordered)
 *
 *  Both files are written by Decap CMS (the /admin panel). Decap stores
 *  each project as a separate markdown file under /content/projects/, and
 *  a small Netlify build step (`scripts/build-index.js`) collects them
 *  into the single projects.json that this script consumes. That step is
 *  defined in netlify.toml and runs automatically on every CMS save.
 */

(async function () {
  const settings = await fetchJSON("/content/settings.json", {});
  const projects = await fetchJSON("/content/projects.json", []);

  applySettings(settings);
  renderProjects(projects);
  renderDock(settings.dock || []);
  renderFooter(settings.footer || {});
})();

async function fetchJSON(url, fallback) {
  try {
    const r = await fetch(url, { cache: "no-store" });
    if (!r.ok) throw new Error(r.status);
    return await r.json();
  } catch (e) {
    console.warn("Could not load", url, e);
    return fallback;
  }
}

function applySettings(s) {
  if (s.site_title) document.getElementById("site-title").textContent = s.site_title;
  if (s.site_tagline) document.getElementById("site-tagline").textContent = s.site_tagline;
  if (s.wallpaper) {
    document.getElementById("wallpaper").style.backgroundImage =
      `url(${cssUrl(s.wallpaper)})`;
  }
  if (s.background_color) {
    document.documentElement.style.setProperty("--bg", s.background_color);
  }
  if (s.text_color) {
    document.documentElement.style.setProperty("--text", s.text_color);
  }
  if (s.favicon) {
    const link = document.querySelector("link[rel='icon']");
    if (link) link.href = s.favicon;
  }
  if (s.site_title) document.title = s.site_title;
}

function renderProjects(projects) {
  const root = document.getElementById("projects");
  root.innerHTML = "";
  // Sort: respect explicit `order` if present, otherwise newest first by date.
  projects.sort((a, b) => {
    if (a.order != null && b.order != null) return a.order - b.order;
    return new Date(b.date || 0) - new Date(a.date || 0);
  });
  for (const p of projects) {
    const a = document.createElement("a");
    a.className = "card";
    a.href = p.link || "#";
    if (p.link) { a.target = "_blank"; a.rel = "noopener"; }
    a.innerHTML = `
      ${p.image ? `<img src="${escapeAttr(p.image)}" alt="${escapeAttr(p.title || "")}" loading="lazy">` : ""}
      ${p.title ? `<div class="title">${escapeHTML(p.title)}</div>` : ""}
    `;
    root.appendChild(a);
  }
}

function renderDock(items) {
  const dock = document.getElementById("dock");
  dock.innerHTML = "";
  if (!items.length) { dock.style.display = "none"; return; }
  dock.style.display = "";
  for (const item of items) {
    const a = document.createElement("a");
    a.href = item.url || "#";
    a.title = item.label || "";
    if (item.url && !item.url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
    if (item.icon) {
      a.innerHTML = `<img src="${escapeAttr(item.icon)}" alt="${escapeAttr(item.label || "")}">`;
    } else {
      a.textContent = (item.label || "?").slice(0, 2);
    }
    dock.appendChild(a);
  }
}

function renderFooter(f) {
  const foot = document.getElementById("site-footer");
  foot.innerHTML = "";
  if (f.instagram) {
    const a = document.createElement("a");
    a.href = f.instagram;
    a.target = "_blank"; a.rel = "noopener";
    a.textContent = f.instagram.replace(/^https?:\/\//, "");
    foot.appendChild(a);
  }
  if (f.email) {
    const a = document.createElement("a");
    a.href = `mailto:${f.email}`;
    a.textContent = f.email;
    foot.appendChild(a);
  }
  if (f.note) {
    const span = document.createElement("span");
    span.textContent = f.note;
    foot.appendChild(span);
  }
}

/* ---------- Helpers ---------- */
function escapeHTML(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function escapeAttr(s) { return escapeHTML(s); }
function cssUrl(s)    { return String(s).replace(/"/g, '\\"'); }
