# cahyars.github.io

Personal portfolio website of **Cahya Ramdan Syah, M.Kom.** — Information Systems
Lecturer, Full Stack Web Developer, and Head of Data & Information Center at
Politeknik Mitra Industri.

Live site: https://cahyars.github.io

## Stack

Static site — plain HTML, CSS, and vanilla JavaScript. No build step, no
dependencies, no backend.

```
index.html              # single page: home, about, services, skills,
                        # education, experience, projects, contact
assets/css/style.css    # styling, light/dark theme via CSS custom properties
assets/js/main.js       # theme toggle, mobile nav, scroll spy, reveal animations
assets/img/             # profile.jpg, hero.jpg
assets/img/projects/    # project thumbnails (16:9)
.nojekyll               # tell GitHub Pages to serve files as-is
```

## Local preview

Open `index.html` directly in a browser, or serve it:

```powershell
python -m http.server 8000
```

Then visit http://localhost:8000

## Editing content

- **Project cards** — each is an `<a class="project">` in `index.html`. Change its
  `href` to point at the live project, and swap the thumbnail in
  `assets/img/projects/`.
- **Photos** — replace `assets/img/profile.jpg` (square) and
  `assets/img/hero.jpg` (4:5 portrait). Missing images fall back to a gradient
  monogram, so the layout never breaks.
- **Skill levels** — edit the `data-level` attribute on each `.bar` element.

## Deployment

Pushing to the `main` branch publishes automatically via GitHub Pages
(Settings → Pages → Deploy from a branch → `main` / root).

## Contact

- Email: cahyaramdansyah@gmail.com
- LinkedIn: https://www.linkedin.com/in/cahyaramdansyah
