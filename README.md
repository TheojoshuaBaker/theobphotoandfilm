# Theo B. — Film & Photo (`theobphotoandfilm.com`)

Standalone, zero-subscription portfolio website for **Theojoshua Baker** (Tulsa, OK & Travel Worldwide).

## Structure
- `index.html` — Single-page dark editorial portfolio (Hero, `01 / Stills`, `02 / Motion`, `03 / Contact` with Netlify Forms inquiry + budget selector & custom amount field, and fullscreen Photo Lightbox)
- `styles.css` — Dark charcoal (`#0B0C0D`), `Cinzel` + `Plus Jakarta Sans`, amber-gold (`#fbbf24`) editorial styling, mobile-first hero hierarchy
- `app.js` — Hero collage cycling + Pause/Play control, Stills category filters + keyboard Lightbox, Motion category filters + inline video/Drive player, conditional budget field & form validation
- `img/` — 43 web-optimized portfolio stills (`events/`, `portraits/`, `headshots/`, `creative/`), brand avatar (`theo-b-logo.jpg`), and film thumbnails
- `video/films/` — Hero looping reel (`year-recap.mp4`) and local short films
- `netlify.toml` — Zero-config free Netlify deployment & cache headers

## Free Deployment & Domain Transfer (`theobphotoandfilm.com`)
1. Go to [app.netlify.com](https://app.netlify.com) (free tier includes custom domain SSL + 100 free form submissions/month via **Netlify Forms**).
2. Drag and drop this folder (or connect a GitHub repo containing it) to deploy instantly.
3. In Netlify **Domain Management**, add `theobphotoandfilm.com` and update your domain registrar's DNS records (Netlify shows the exact A/CNAME records to paste).
4. In Netlify **Forms > Form notifications**, add `theojoshuabaker@gmail.com` so every inquiry emails you immediately.
