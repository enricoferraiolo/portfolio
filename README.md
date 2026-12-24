# Enrico Ferraiolo — Portfolio

Static single-page portfolio for **Enrico Ferraiolo**, Data Engineer at Musixmatch and MSc graduate in Computer Science.

Built with plain HTML, CSS, and JavaScript: no framework, no build step, no external requests, no trackers, and no third-party fonts or icon libraries.

**Live site:** https://enricoferraiolo.github.io/portfolio/

## Design

- Typographic, editorial layout in white, ink, and a single navy accent (`#1E3A8A`).
- System font stack only. No font files are downloaded or redistributed.
- All graphics are original or generated for this site: the portrait photo, the geometric `EF` favicon, and the Open Graph card.
- Semantic HTML, skip link, visible focus styles, reduced-motion support, and a navigation fallback when JavaScript is unavailable.

## Structure

```text
.
├── index.html
├── styles.css
├── script.js
├── .nojekyll
└── assets/
    ├── enrico-ferraiolo-cv.pdf
    ├── favicon.svg
    ├── og-card.png
    └── photo.png
```

## Preview locally

Open `index.html` directly in a browser, or serve the folder:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000/>.

## Updating content

- Page copy lives in `index.html`.
- Colors, spacing, and typography are defined at the top of `styles.css`.
- Replace `assets/enrico-ferraiolo-cv.pdf` to update the downloadable CV.
- If the repository or custom domain changes, update the canonical, Open Graph, and Twitter URLs in `index.html`, the URL shown in `assets/og-card.png`, and the live link above.

## Deployment

The site is published with GitHub Pages from the `main` branch, root folder (`/`).

The page is fully static, so no build command is required. `.nojekyll` tells GitHub Pages to serve the files as-is.

## Credits

- Portrait: Enrico Ferraiolo.
- Favicon and Open Graph card: original graphics created for this site.
