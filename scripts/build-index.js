#!/usr/bin/env node
/**
 * Reads every markdown file in /content/projects, parses its YAML front-matter,
 * and writes /content/projects.json (the file the front-end fetches).
 *
 * Runs automatically as part of the Netlify build (see netlify.toml).
 * Also safe to run locally:  node scripts/build-index.js
 *
 * Zero deps — a tiny YAML-front-matter parser is included below.
 */
const fs   = require("fs");
const path = require("path");

const ROOT       = path.resolve(__dirname, "..");
const PROJECTS_D = path.join(ROOT, "content", "projects");
const OUT_FILE   = path.join(ROOT, "content", "projects.json");

function parseFrontMatter(src) {
  const m = src.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: src };
  const data = {};
  for (const line of m[1].split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
    else if (val.startsWith("'") && val.endsWith("'")) val = val.slice(1, -1);
    else if (/^-?\d+(\.\d+)?$/.test(val)) val = Number(val);
    else if (val === "true" || val === "false") val = val === "true";
    data[key] = val;
  }
  return { data, body: m[2] };
}

function main() {
  if (!fs.existsSync(PROJECTS_D)) {
    console.warn("No projects directory at", PROJECTS_D, "— writing empty index.");
    fs.writeFileSync(OUT_FILE, "[]\n");
    return;
  }
  const files = fs.readdirSync(PROJECTS_D)
    .filter(f => f.endsWith(".md"))
    .sort();

  const out = [];
  for (const f of files) {
    const src = fs.readFileSync(path.join(PROJECTS_D, f), "utf8");
    const { data, body } = parseFrontMatter(src);
    out.push({
      slug: f.replace(/\.md$/, ""),
      title: data.title || "",
      date:  data.date  || "",
      order: data.order != null ? Number(data.order) : null,
      image: data.image || "",
      link:  data.link  || "",
      body:  body.trim()
    });
  }
  fs.writeFileSync(OUT_FILE, JSON.stringify(out, null, 2) + "\n");
  console.log(`Wrote ${out.length} projects to ${path.relative(ROOT, OUT_FILE)}`);
}

main();
