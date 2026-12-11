# Bodipogu Anok - Portfolio

A fast, static portfolio (HTML, CSS, JavaScript). No build step and no framework, so it runs anywhere.

```
anok-portfolio/
├── index.html              page structure
├── 404.html                friendly "not found" page
├── favicon.svg, site.webmanifest, robots.txt, sitemap.xml, .nojekyll
├── assets/
│   ├── css/style.css       all styling
│   ├── js/config.js        YOUR SETTINGS (the only file most people edit)
│   ├── js/main.js          site logic (data for skills, notes, projects lives here)
│   ├── img/                avatar, social preview, icons
│   └── docs/Bodipogu-Anok-Resume.pdf
├── scripts/configure.py    sets your real site URL in the SEO tags
└── worker/                 optional AI assistant server function
```

---

## 1. Run it on your computer

You need Python 3 (already on most computers) or Node.js. Open a terminal in this folder:

```bash
python3 -m http.server 8000
# or, with Node:  npx serve .
```

Then open **http://localhost:8000**. Use this instead of double-clicking `index.html`, because the resume preview and live stats need a real web address.

Stop the server with `Ctrl + C`.

## 2. Configure the site

Open `assets/js/config.js`. Every setting is optional; empty ones are skipped.

| Setting | What to put | Result |
|---|---|---|
| `formEndpoint` | Your Formspree form URL (`https://formspree.io/f/xxxx`) | Contact and recommendation forms deliver to your inbox. Empty = opens the visitor's mail app. |
| `github` | Your GitHub username | Activity section (repos, languages, contribution graph) |
| `leetcode` | Your LeetCode username | Live solved counts. Empty = "150+" |
| `repos` | GitHub links for `edugenie` and `smartdine` | "View on GitHub" opens the right repository |
| `demos` | Live links, e.g. your Render URL for EduGenie | A "Live demo" button appears |
| `shots` | Image paths, e.g. `['assets/img/shots/edugenie-1.png']` | Screenshots in the case study |
| `credentials` | `{'Python Essentials':'https://...'}` | Certification cards become clickable |
| `testimonials` | `[{q:'...',n:'Name',r:'Role'}]` | Real quotes replace the invitation card |
| `goatcounter` | Your GoatCounter code | Privacy-friendly visitor counter |
| `assistantEndpoint` | Your worker URL (step 5) | "Ask Anok" uses real AI |

**Free form setup (Formspree):** sign up at formspree.io, create a form, copy its URL into `formEndpoint`, then confirm the first test email.

To change text such as skills, internships, notes or project descriptions, search for `DATA`, `NOTES` and `CS` in `assets/js/main.js` (and the project list `P`). Keep the facts in sync with your resume.

## 3. Set your real site address

Social previews and search engines need the full URL. After you know where the site will live, run:

```bash
python3 scripts/configure.py https://anok-bodipogu-79.github.io/personal_portfolio_anok/
```

Replace the address with your own (your custom domain later, if you add one).

## 4. Deploy

### Option A: GitHub Pages (free, recommended)

1. Put these files in your repository (for example `personal_portfolio_anok`) so `index.html` is at the top level:
   ```bash
   git clone https://github.com/anok-bodipogu-79/personal_portfolio_anok.git
   cd personal_portfolio_anok
   # copy everything from anok-portfolio/ into this folder (keep the hidden .git folder)
   git add .
   git commit -m "Deploy portfolio"
   git push origin main
   ```
   No command line? On GitHub choose **Add file > Upload files**, drag in the folder contents (including `assets`), and commit.
2. In the repo: **Settings > Pages > Build and deployment > Source: Deploy from a branch > Branch: `main` / `(root)` > Save**.
3. Wait 1-2 minutes. Your site appears at `https://anok-bodipogu-79.github.io/personal_portfolio_anok/`.
4. Run step 3 (`configure.py`) with that address and push again.

### Option B: Netlify (drag and drop)
Go to app.netlify.com/drop and drag the whole folder in. You get a link immediately. Run step 3 with that link, then drag the folder in again.

### Option C: Vercel
```bash
npx vercel --prod
```
Accept the defaults (no build command, output directory `.`).

### Custom domain (optional)
1. Buy a domain (for example `anokbodipogu.dev`).
2. GitHub: **Settings > Pages > Custom domain**, enter it, Save. GitHub adds a `CNAME` file to your repo, so pull it.
3. At your domain provider add DNS records: four `A` records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a `CNAME` record for `www` pointing to `anok-bodipogu-79.github.io`.
4. Tick **Enforce HTTPS** once it becomes available, then run `configure.py` with the new address and push.

## 5. Optional: real AI for "Ask Anok"

Without this, the assistant answers from the facts in `main.js` using its built-in engine, which is accurate but keyword based.

1. Create an API key in Google AI Studio (aistudio.google.com).
2. In Cloudflare: **Workers & Pages > Create > Worker**, paste `worker/assistant-worker.js`, **Deploy**.
3. Worker **Settings > Variables and Secrets**:
   - `GEMINI_API_KEY` (secret) = your key
   - `ALLOWED_ORIGIN` = your site origin, e.g. `https://anok-bodipogu-79.github.io` (no path, no trailing slash)
   - `GEMINI_MODEL` (optional) = a current model id from AI Studio. The default in the file is `gemini-3.5-flash`.
4. Copy the worker URL into `assistantEndpoint` in `config.js` and push. An **AI** badge appears in the chat header.

Never put the API key in the website files. If the worker fails, the site falls back to the built-in engine automatically.

## 6. Check after deploying

- [ ] Home page loads, photo and orbit show, no sideways scrolling on your phone
- [ ] **Resume** button previews the PDF and **Download** works
- [ ] Contact form: send yourself a test message (the email should arrive)
- [ ] Open a project case study and the "View on GitHub" link
- [ ] **Ask Anok**: ask "Does he know Django?"
- [ ] Activity section shows your GitHub stats (or a friendly fallback)
- [ ] Paste your link into LinkedIn or WhatsApp to see the preview image
- [ ] Open a wrong URL (`/nope`) to see the 404 page

## Troubleshooting

| Problem | Fix |
|---|---|
| Blank page or missing styles after deploying | Keep the folder structure exactly as above and make sure `index.html` is at the top level of the published folder. File names are case-sensitive. |
| Logos show as small colored letters | The logo service could not load (offline or blocked). They return when online. |
| Resume preview says it cannot show PDFs | Some phone browsers cannot embed PDFs. Use **Open in new tab** or **Download**. |
| Stats say "couldn't load" | GitHub allows 60 anonymous requests per hour per visitor; the page retries later and caches for an hour. |
| Social preview image missing | Run `scripts/configure.py` with your real URL, push, then re-scrape the link (LinkedIn Post Inspector or WhatsApp refresh). |
| Contact form opens the mail app | `formEndpoint` is empty, or the Formspree request failed. Check the URL. |
