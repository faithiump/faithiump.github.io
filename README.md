# Deanne Faith Pandes: Portfolio

My personal portfolio site, covering my work as an IT student, my startup team's product (GiYA), my award-winning Tagalog fiction, and how to contact me.

**Live site:** https://faithiump.github.io/

It's built with plain HTML, CSS and JavaScript. There is no framework, no build step and nothing to install.

## Files

```
index.html          Home: hero + previews of work, credentials and awards
work.html           Work (GiYA + this portfolio)
writing.html        Writing (the six Athena Fedin books)
credentials.html    Education, toolkit, learning now, About me
awards.html         Awards (achievements.log)
leadership.html     Leadership roles
contact.html        Contact
giya.html           GiYA case study (planned / in development)
404.html            Page-not-found (links start with "/" so it works at any URL)
about.html          Old link: redirects to credentials.html
css/theme.css       Colors for dark + light mode, fonts, and the nav. Loaded first.
css/bg-grid-flares.css  Grid + glowing background, window cards, buttons, chips
css/site.css        Page layouts, footer, responsive rules
js/site.js          Mobile menu, light/dark toggle, nav fade on scroll, pop-up-on-scroll animations
assets/covers/web/  Compressed WebP book covers (480x750) used on the site
assets/img/         Avatar SVGs (logo-*.svg = cropped nav logo), favicon, hero photo, About portrait
assets/README-cv.txt  How to add the web copy of the CV (assets/cv-web.pdf)
```

The nav, background and footer are repeated in every page. If you change one, change it in all of them (use VS Code's search and replace across files).

Dark and light mode follow the device setting until a visitor clicks the sun/moon button at the right end of the nav; their choice is then saved in the browser (`localStorage`). To force one while testing, add `data-theme="light"` or `data-theme="dark"` to the `<html>` tag.

## Previewing locally

Open `index.html` in any browser by double-clicking it.

To preview the way it will look online (some browsers handle file paths differently), run a small local server from this folder:

```bash
# Python 3
python -m http.server 8000
# then open http://localhost:8000
```

In VS Code you can also use the **Live Server** extension: right-click `index.html` and choose **Open with Live Server**.

## Common edits

| I want to… | Where |
|---|---|
| Change the colors | `css/theme.css`: dark values at the top, light values in the two light blocks (keep both light blocks the same) |
| Add a new award | `awards.html` and the home preview in `index.html`: add an `<li>` at the **top** of `<ol class="log">` |
| Edit a leadership line | `leadership.html`, the `card-text` paragraph in each card |
| Update tools or skills | `credentials.html` (toolkit card and About chips) and the short list on `index.html` |
| Replace a placeholder box | Swap the `<div class="placeholder ...">` for an `<img>` with `width`, `height` and `alt` |

## Still to do

- [ ] Add `assets/cv-web.pdf`, a **web copy** with no home address or phone number (see `assets/README-cv.txt`). Until then the "Download my CV" button leads to a 404.
- [ ] Replace the drafted leadership one-liners with your own.
- [ ] Add GiYA concept screens, a pitching photo and a portfolio screenshot in place of the placeholder boxes.

## Publishing on GitHub Pages

The site is hosted at `faithiump.github.io`, so the GitHub repository has to be named exactly **`faithiump.github.io`**.

**First time:**

1. Create a public repository on GitHub named `faithiump.github.io`.
2. Upload every file in this folder, including `assets/`, keeping the same structure.
3. In the repository, go to **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, then pick `main` and `/ (root)`.
4. Wait a minute or two, then visit https://faithiump.github.io/.

**Updating:** commit and push your changes (or upload the changed files on GitHub). The live site refreshes within a few minutes. If you don't see the change, hard-refresh with `Ctrl + F5`.

**Checking link previews:** after publishing, paste the URL into the [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to see how the card looks and to refresh LinkedIn's cached copy.

## Accessibility notes

Keep these working when you edit:

- A **Skip to content** link appears when you press Tab on page load.
- With reduced motion turned on, the background stops moving, the avatar stops blinking, and nothing pops in on scroll.
- To make a new element pop in on scroll, add the `data-reveal` attribute to it.
- The mobile menu button has `aria-expanded`, and Escape closes the menu.
- Every image needs meaningful `alt` text.
- Each section has a heading linked through `aria-labelledby`. Keep the `id` and `aria-labelledby` pairs matching if you rename sections.

## Credits

Fonts: DM Serif Display, Pixelify Sans, Silkscreen and Figtree from Google Fonts. Avatar pixel art by Renzzo, used and animated with permission.

© Deanne Faith Pandes. All rights reserved.
