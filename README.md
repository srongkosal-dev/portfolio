# Srong Kosal · Portfolio

Plain HTML, CSS and JavaScript. No build step.

| File | What's in it |
|---|---|
| `index.html` | Page structure and text (hero, about, sections) |
| `style.css` | All styling and the print layout |
| `script.js` | **Your data**: contact details, projects, skills. Edit the top of this file. |
| `assets/portrait.jpg` | Round hero photo (square, 720 × 720) |
| `assets/og.jpg` | Preview image when the link is shared |

## Update your details

Open `script.js` and fill in `CONTACT` (email, phone, Telegram, LinkedIn). Empty fields are hidden.

When you make a project's GitHub repository public, change its `public: false` to `public: true`, and its button changes to "View code on GitHub".

## Put it online free with GitHub Pages

The code lives at https://github.com/srongkosal-dev/portfolio.

1. Make sure the repository is **public** (Settings → General → Danger Zone → Change visibility).
2. Open **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
3. After a minute or two your site is at **https://srongkosal-dev.github.io/portfolio/**.

To publish changes later:

```powershell
cd D:\srongkosal-dev.github.io
git add .
git commit -m "Update portfolio"
git push
```

## Preview locally

```powershell
py -m http.server 5510 --directory D:\srongkosal-dev.github.io
```

Then open http://localhost:5510.
