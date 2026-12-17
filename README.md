# Aenne Burda — Die Wirtschaftswunderfrau

A 12-slide, full-screen editorial presentation in German. Built as a lightweight static site (vanilla HTML/CSS/JS) so it loads quickly and is easy to host. The five user-provided film screenshots are preserved as supplied in `public/images/` and rendered with `object-fit: contain`.

## Run locally

```sh
npm install
npm run dev
```

Vite serves the presentation at `http://localhost:5173`.

## Controls

- Arrow keys / Space: next slide; left arrow / Page Up: previous slide
- Home / End: first / last slide
- `O`: slide overview; Escape closes the overview or exits fullscreen
- Use the progress ticks or the overview for direct navigation
- Click the fullscreen icon for presentation mode

## Deployment

The site is static and Vercel-ready from the repository root. No build step is required.
