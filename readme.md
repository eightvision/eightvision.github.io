# Personal site

A dependency-free personal portfolio: sidebar, interactive map banner, about section, tech stack grid, an interactive bongo cat typing panel, and a scrollable project grid. Dark and light themes with `localStorage` persistence.

No build step and no npm packages. Fonts (Inter, Silkscreen) are bundled locally under `assets/fonts/`.

## Run it

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>. Opening `index.html` directly also works in most browsers (though a local server is recommended for the map and favicons).

## Edit your content

Everything on the page comes from `content.js`:

| Key | What it controls |
| --- | --- |
| `name`, `role`, `tagline`, `avatar`, `initials` | Sidebar identity, photo (or monogram fallback), and page title |
| `links` | Sidebar links. Icons: `globe`, `github`, `mail`, `twitter`, `linkedin`, `youtube`, `discord` |
| `organizations` | Optional org icons; the section hides when empty |
| `about` | One paragraph per array entry |
| `stack` | Tech stack grid cards (`name`, `icon`, optional `invertOnLight` or `iconLight`) |
| `showcase` | Bongo cat typing `target`, input `placeholder`, and cat tooltip `messages` |
| `projects` | Cards. Optional `image: "assets/project.png"` replaces the gradient thumbnail |

To change the hero map location, zoom, or clock timezone, edit `CENTER`, `ZOOM`, and `timeZone` at the top of `map.js`.

The showcase panel is an interactive bongo cat. It reacts to every keypress and mouse click on the page, and the line above the input is a typing test against `showcase.target`. `Tab` inside the input resets it, and clicking the cat shows one of `showcase.messages`.

The six projects are samples. Replace their names, descriptions, tags, links, and numbers before publishing.

## Deploy

Upload the project folder directly to GitHub Pages, Vercel, Netlify, or Cloudflare Pages — no build step required.

## Design notes

- Layout: `200px` sidebar + fluid main column at `768px` and up, single column below.
- Colors: near-black `#0a0a0a` and neutral text in dark mode; `#fafafa` and neutral-900 in light mode.
- The hero banner renders live vector tiles via MapLibre GL and OpenFreeMap (switching between `dark` and `liberty` styles with the theme), topped with drifting clouds, an animated plane, and a live IST clock.
- The project row scrolls horizontally with edge fades and shows two rows on desktop, one on mobile.
- The theme toggle uses a circular View Transition wipe from the button's center, with a spring icon swap; it falls back to an instant switch when View Transitions or motion is unavailable.
- The bongo cat panel adapts to both themes (`#12110f` dark charcoal in dark mode, `#f3efe4` cream paper in light mode).
- Motion respects `prefers-reduced-motion`.
- Accessibility: skip link, semantic headings, visible focus, labeled controls, decorative SVGs hidden from the tree.

## Credits

- Map tiles & renderer: [MapLibre GL JS](https://maplibre.org/), [OpenFreeMap](https://openfreemap.org/), and [OpenStreetMap](https://www.openstreetmap.org/copyright).
- Bongo cat sprites and paw state machine: [bongocat-react](https://github.com/kaustubhxd/bongocat-react) by kaustubhxd, MIT. Based on [BongoCat-mac](https://github.com/Gamma-Software/BongoCat-mac) by Valentin Rudloff (MIT). Original BongoCat meme by @DitzyFlama; cat art by @StrayRogue. Full license in `assets/bongo/LICENSE.txt`.
- Fonts: Inter and Silkscreen, SIL Open Font License, bundled in `assets/fonts/`.
