# Setup — bychudy-clone

This is a static portfolio site (plain HTML/CSS/JS) with an online CMS at `/admin`.
After the **one-time** setup below, everything — wallpaper, projects, dock icons,
footer — is edited in your browser. No more uploading files.

Total setup time: ~10 minutes. **100% free.**

---

## What you're connecting

```
   GitHub (free)         Netlify (free)              Browser
  ─────────────       ────────────────────       ────────────────
   stores the          hosts the site at         you edit at
   files               <name>.netlify.app        /admin (login)
                       runs build on save
```

CMS edits → committed to GitHub by Netlify → site auto-rebuilds → live in ~30s.

---

## Step 1 — Push this folder to a new GitHub repo

You already have GitHub. From inside the `site/` folder:

```bash
git init
git add .
git commit -m "Initial commit"
# Create a new EMPTY repo on github.com (no README), copy its URL, then:
git remote add origin https://github.com/<YOUR_USER>/<REPO_NAME>.git
git branch -M main
git push -u origin main
```

## Step 2 — Connect Netlify

1. Sign up at <https://app.netlify.com/signup> (free, use GitHub to sign in).
2. Click **Add new site → Import an existing project → GitHub**.
3. Pick your repo. Netlify reads `netlify.toml` and uses these defaults — leave them alone:
   - Build command: `node scripts/build-index.js`
   - Publish directory: `.`
4. Click **Deploy**. After ~1 minute your site is live at `https://<random-name>.netlify.app`.
   You can rename it (Site settings → Change site name) or attach your own domain later.

## Step 3 — Turn on the online CMS (Netlify Identity + Git Gateway)

This is what lets `/admin` log you in and write back to GitHub.

1. In Netlify, open your site → **Site configuration → Identity → Enable Identity**.
2. Under **Registration**, set it to **Invite only** (so randoms can't sign up).
3. Scroll to **Services → Git Gateway → Enable Git Gateway**.
4. Back at the top of Identity, click **Invite users** and invite your own email.
5. Open the invite email, click the link, set a password.

You're done. Go to `https://<your-site>.netlify.app/admin` and log in.

---

## What you can edit from `/admin`

- **Projects** — add, edit, delete, reorder; upload cover images directly.
- **Site settings → General**
  - Site title and tagline
  - **Wallpaper image** (the full-page background)
  - Background and text colors
  - Favicon
  - Footer: Instagram URL, email, optional note
  - **iOS-style dock icons** — add/remove icons in the floating dock at the bottom.
    Each has a label, URL, and icon image. Use iOS-style square icons for the best look.

Every save commits to GitHub and triggers a Netlify rebuild. Your live site updates
in roughly 30 seconds.

---

## Local preview (optional)

If you ever want to preview locally:

```bash
cd site
node scripts/build-index.js    # regenerates content/projects.json
npx http-server . -p 8080 -c-1
```

Open <http://localhost:8080>. (The `/admin` panel won't work locally because it
needs Netlify Identity — but the front-end will render fine.)

---

## File map

```
site/
├── index.html              ← homepage
├── style.css
├── script.js               ← fetches settings.json + projects.json, renders grid + dock
├── admin/
│   ├── index.html          ← /admin login + CMS UI
│   └── config.yml          ← what's editable in the CMS
├── content/
│   ├── settings.json       ← wallpaper, dock, footer, colors  (edited by CMS)
│   ├── projects.json       ← AUTO-GENERATED on every build — don't edit by hand
│   └── projects/*.md       ← one file per project, written by the CMS
├── scripts/build-index.js  ← merges projects/*.md into projects.json
├── netlify.toml            ← Netlify build + headers
└── assets/                 ← uploaded images live here (assets/uploads/)
```

## Troubleshooting

- **`/admin` shows a login but won't let you in** → Identity not enabled, or you haven't
  accepted the invite email yet.
- **Saves in `/admin` fail with a Git error** → Git Gateway isn't turned on
  (Identity → Services → Git Gateway → Enable).
- **Saved a project but it doesn't appear on the live site** → wait ~30s for the build;
  check Netlify → Deploys for a green check. If the build failed, the log will say why
  (almost always: missing required field in a project).
- **`branch: main` in `admin/config.yml`** — if your GitHub default branch is `master`,
  change this line.
