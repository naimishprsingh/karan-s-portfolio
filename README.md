# karan-portfolio

Personal portfolio site for **Karan Pratap Singh** — websites, UI/UX, delivery
system implementation, and WhatsApp order integrations.

## Structure

```
karan-portfolio/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── script.js
│
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
│
└── README.md
```

## Design concept

The site's spine is a "delivery route" — a vertical progress line that fills
as you scroll, with each section framed as a stop on a route (Origin → In
Transit → Manifest → Route → Delivered). The hero features a mock WhatsApp
order flow with a live-cycling status tracker, tying the visual language
directly to the WhatsApp ordering / delivery systems work in the services
and project sections.

- **Palette:** ink navy, warm paper, dispatch orange, signal green, WhatsApp
  green (used sparingly, only in the chat widget)
- **Type:** Archivo Black (display), Space Grotesk (body), IBM Plex Mono
  (labels / data / timestamps)

## Running locally

No build step — it's plain HTML/CSS/JS. Just open `index.html` in a browser,
or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## To customize

- Swap placeholder project thumbnails in `assets/images/` and update the
  `.work-card` blocks in `index.html`.
- Update contact links (email, GitHub, WhatsApp) in the `#contact` section —
  double check the WhatsApp `wa.me` link has the correct country code.
- Fonts are loaded from Google Fonts; drop local copies in `assets/fonts/`
  if you'd rather self-host.
