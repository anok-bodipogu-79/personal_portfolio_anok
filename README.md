# Bodipogu Anok — Portfolio

Personal portfolio website built with HTML, CSS, and vanilla JavaScript.

**Live Site:** [https://anok-bodipogu-79.github.io/personal_portfolio_anok/](https://anok-bodipogu-79.github.io/personal_portfolio_anok/)

## Structure

```text
anok-portfolio/
├── index.html                    # Main portfolio page
├── 404.html                      # Custom 404 page
├── assets/
│   ├── css/style.css             # Styling and responsive layout
│   ├── js/config.js              # Site configuration (GitHub, endpoints, links)
│   ├── js/main.js                # Interactive logic and portfolio data
│   ├── img/                      # Avatar, icons, and Open Graph image
│   └── docs/Bodipogu-Anok-Resume.pdf
├── scripts/configure.py          # Updates canonical/SEO URLs
├── worker/                       # Optional Cloudflare Worker for AI assistant
├── favicon.svg
├── robots.txt
├── site.webmanifest
└── sitemap.xml
```

## Run Locally

```bash
python -m http.server 8000
# or
npx serve .
```

Then open **http://localhost:8000**.
