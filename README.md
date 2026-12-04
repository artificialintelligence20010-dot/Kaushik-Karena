# KbK & Consultants — Corporate Advisory & AI-Driven CA Practice

Official website for **KbK & Consultants** (Kaushik Karena — Rajkot, Gujarat, India).

## Publish Directly to GitHub Pages

This project is pre-configured for zero-error deployment on GitHub Pages using relative asset paths (`base: './'`). Choose either method below:

### Option 1: Direct Static Publish (`docs/` folder — No Build Needed)
The `docs/` folder already contains the compiled, production-ready static website (`index.html`, CSS/JS bundles, images, `.nojekyll`, and PDF deck).
1. Push this repository to GitHub (or upload the contents of `docs/` directly to a GitHub repository).
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Select branch **`main`** and folder **`/docs`** (or `/root` if you uploaded only the files inside `docs/`), then click **Save**.

### Option 2: Automatic Deployment via GitHub Actions
1. Push the repository to the `main` branch on GitHub.
2. Open **Settings → Pages → Source** and select **GitHub Actions**.
3. Every push to `main` automatically builds and publishes the latest site via `.github/workflows/deploy.yml`.

## Local Development

```bash
npm install
npm run dev
```

To rebuild the static GitHub Pages folder after future edits:

```bash
npm run build:github
```
