# Midnight Shift | 2.5D Parallax Landing Page

Official scroll-driven 2.5D parallax microsite for **Midnight Shift (深夜便利店 Web 版)**, a three-night narrative RPG built in Unity WebGL.

## Stack & Structure

- `index.html`: Self-contained semantic markup for five parallax chapters and native `<dialog>` modals (Play Web Demo, Cast, About).
- `styles.css`: Fixed 16:9 overscan stage, height-aware responsive typography, feathered contrast scrims, and reduced-motion rules.
- `app.js`: Pure scroll-progress stage engine, pointer parallax, EN/中文 switcher, and deterministic Playwright QA hooks.
- `assets/layers/`: Multi-plane 16:9 WebP assets (`z-scene`, `z-mid`, `z-near`).
- `assets/cast/`: Character portrait thumbnails for the cast modal.

## Local Preview

```bash
npx serve .
```

## Deploy

Zero build step required. Push to GitHub and deploy directly with Vercel or Cloudflare Pages (Output Directory: `.`).
