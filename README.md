# YourBrand – Flask One‑Pager

A modular Flask site with **native smooth scrolling** (no snap), a **fixed header** with active nav highlighting, **floating social buttons**, a **sticky footer**, and **labeled sections**. Built to mirror a modern “agency” landing page while staying simple to customize.

---

## ✨ Features

* **Native smooth scroll** (no fullPage.js snapping)
* **Header navbar** with IntersectionObserver scroll‑spy highlighting
* **Sticky footer** that never covers content
* **Floating socials** (left side)
* **Section labels** for quick orientation
* **Modular templates** (`base.html` + partials)
* **Bootstrap 5**, **Font Awesome**, **Animate.css + WOW\.js**
* Clean, production‑ready structure; easy to deploy

---

## 🧰 Tech Stack

* **Python** 3.12+
* **Flask** 3.0.x (Jinja2 templating, static routing)
* **Bootstrap 5.3** (layout & components)
* **Font Awesome 6** (icons)
* **Animate.css** + **WOW\.js** (reveal animations)

> Note: We intentionally removed fullPage.js to avoid scroll snapping and simplify behavior.

---

## 📦 Project Structure

```
flask-hero/              # (You can rename this folder)
├─ app.py                # Flask entrypoint
├─ requirements.txt      # Python deps (Flask)
├─ static/
│  ├─ css/
│  │  └─ styles.css      # All site styles
│  └─ js/
│     └─ main.js         # Scrollspy, smooth anchors, helpers
└─ templates/
   ├─ base.html          # Global layout & asset includes
   ├─ index.html         # Home page (includes all sections)
   └─ partials/
      ├─ _header.html    # Fixed navbar
      ├─ _footer.html    # Sticky footer
      ├─ _socials.html   # Floating social icons
      └─ _hero.html      # Hero section (modular include)
```

---

## 🚀 Getting Started

### 1) Clone & set up

```bash
# Windows PowerShell
 git clone https://github.com/<you>/<repo>.git
 cd <repo>
 python -m venv .venv
 .\.venv\Scripts\Activate.ps1
 python -m pip install -r requirements.txt

# macOS / Linux
 git clone https://github.com/<you>/<repo>.git
 cd <repo>
 python3 -m venv .venv
 source .venv/bin/activate
 python -m pip install -r requirements.txt
```

### 2) Run the server

```bash
python app.py
```

Visit **[http://127.0.0.1:5000/](http://127.0.0.1:5000/)**.

> If PowerShell blocks the venv activation script:
> `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass`

---

## ⚙️ Configuration & Customization

### Site name & nav

* **`templates/partials/_header.html`** → change the brand text (`YourBrand`) and nav labels.

### Sections & content

* **`templates/index.html`** contains 6 sections in order: `hero`, `client-engagement`, `about`, `services`, `work`, `contact`.
* Each section has a small **`.section-label`** badge. Move it or remove as you like.
* The **Hero** is modular in **`partials/_hero.html`**. Swap the background image URL or text.

### Images

* Unsplash placeholder images are used. Replace inline `background-image:` URLs and `<img src="...">` with your own assets.

### Styles

* **`static/css/styles.css`** defines variables:

  ```css
  :root{
    --brand-accent: #EC2227;  /* accent color */
    --text-on-dark: #ffffff;  /* text color on dark bg */
    --header-h: 64px;         /* fixed navbar height */
    --footer-h: 56px;         /* fixed footer height */
  }
  ```
* Footer clearance for the contact section is handled with extra bottom padding on `#contact` so content never sits under the sticky footer.

### Icons

* Socials use Font Awesome brand icons; change links in **`partials/_socials.html`**.

### JavaScript

* **`static/js/main.js`**

  * Enables WOW animations
  * Adds **scroll‑spy** to highlight the active nav item
  * Smooths anchor navigation with header offset

---

## 🧪 Development Tips

* **Auto‑reload**: Flask’s debug mode is already on (`app.run(debug=True)`), so code changes reload the server.
* **Working directory**: run `python app.py` from the project root so Flask finds `templates/` & `static/`.
* **Adding a new section**:

  1. Add a new `<section class="section" id="new-section">…` in `index.html` (or as a partial and `{% include %}` it).
  2. Add a matching nav link in `_header.html` → `<a class="nav-link" href="#new-section">New</a>`.
  3. Optionally add styles in `styles.css`.

---

## ❗ Troubleshooting

### `TemplateNotFound: index.html`

* Ensure the path is `templates/index.html` and you’re running from the project root.

### `ModuleNotFoundError: No module named 'flask'`

* You’re likely outside the venv. Activate it and reinstall deps:

  ```powershell
  .\.venv\Scripts\Activate.ps1
  python -m pip install -r requirements.txt
  ```

### Port already in use

* Change the port in `app.py`:

  ```python
  if __name__ == "__main__":
      app.run(debug=True, port=8000)
  ```

### Smooth scroll offset feels off

* Adjust `--header-h` in `styles.css` to match your actual navbar height.

### Animations feel heavy

* The CSS includes a `prefers-reduced-motion` media query. You can also remove WOW/Animate.css completely if desired.

---

## 🧪 Optional helper scripts

**Windows: `run.ps1`**

```powershell
# Create venv if missing, activate, install, run
if (-not (Test-Path .venv)) { python -m venv .venv }
. .\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python app.py
```

**macOS/Linux: `run.sh`**

```bash
#!/usr/bin/env bash
set -e
[ -d .venv ] || python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python app.py
```

> Don’t forget to `chmod +x run.sh`.

---

## 🚢 Deploying to Production

* **Turn off debug**: `app.run(debug=False)` (or set `FLASK_ENV=production`).
* **Use a WSGI server**:

  * Linux: `gunicorn -w 2 -b 0.0.0.0:8000 app:app`
  * Windows: `waitress-serve --listen=0.0.0.0:8000 app:app`
* **Reverse proxy** (NGINX/Apache) to the WSGI server.
* **Static assets** are served by Flask here; for heavier traffic, serve them directly via the proxy/CDN.

---

## 📝 Git & GitHub

```bash
git init -b main
git add .
git commit -m "Initial commit: Flask one-pager"
git remote add origin https://github.com/<you>/<repo>.git
git push -u origin main
```

**.gitignore** (already provided in instructions): exclude `.venv/`, `__pycache__/`, editor folders, and `.env` files.

---

## 📄 License

MIT — feel free to adapt and reuse. Replace with your organization’s license if needed.

---

## 🙌 Acknowledgements

* Imagery via [Unsplash](https://unsplash.com/) placeholders
* Bootstrap, Font Awesome, Animate.css, WOW\.js communities

---

## ✅ Checklist

* [ ] Update brand name & social links
* [ ] Swap hero/section images
* [ ] Confirm `--header-h` & `--footer-h` match your UI
* [ ] Add/remove sections as needed
* [ ] Push to GitHub
