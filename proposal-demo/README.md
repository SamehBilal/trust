# TRUST — proposal demo

A working prototype of the website described in the proposal deck (`../index.html`), built from the deck itself
rather than from the Codrops templates used in `../demo/`. Same palette and type as the deck
(charcoal, champagne gold, Cormorant Garamond + Inter, Cairo for Arabic), the deck's sitemap, and its features.

Open `index.html` in a browser. No build step. Images are shared with the other demo (`../demo/shared/img/`).
Fonts load from Google Fonts; without a connection the pages fall back to system fonts.

## Pages

| Page | File | Deck slide it implements |
| --- | --- | --- |
| Home — cinematic hero, signature projects, disciplines, process, estimator teaser, 360° teaser, testimonials | `index.html` | Homepage concept, Visual direction |
| Projects — filters by discipline, space, style, city | `projects.html` | Project portfolio |
| Project page — gallery + lightbox, facts, clay-vs-render slider, “Design one like this” | `project.html?p=<id>` | Project portfolio, Before / after |
| Services — six services with deliverables and duration | `services.html` | Services showcase |
| 3D & 360° tours — drag-to-look viewer with hotspots and room switcher | `tours.html` | 3D & 360° experience |
| Design-fee estimator with lead capture | `estimate.html` | Cost estimator |
| About, Contact (brief form, WhatsApp, studio) | `about.html`, `contact.html` | Website structure |
| Client portal — stage tracker, render approvals and comments, documents, payments | `portal.html` | Client portal |
| Admin — dashboard, leads pipeline (drag & drop), projects CMS (AR + EN), estimator rates | `admin/index.html` | Lead management, CMS |

## How the pieces connect
- **Arabic / English:** the `عربي / English` button switches language and RTL layout on every page; `?lang=ar` in the URL does the same.
  All copy lives in `assets/i18n.js`; project and service content is in `assets/data.js` with `en` / `ar` fields.
- **A fake backend in the browser:** forms on the site (contact, estimator, “Design one like this”) save leads to `localStorage`,
  and they appear in the admin pipeline. Projects published or hidden in the admin show or disappear on the Projects page;
  rates saved in the admin change the public estimator. “Reset demo data” in the admin sidebar clears it all.
  On the real site this is the Laravel + PostgreSQL backend from the deck.

## Still samples
- Testimonials, the client-portal project and its updates, the seeded leads, and the estimator rates.
- The clay-model view on project pages is a CSS filter on the final render; real projects would upload their own stages.
- The 360° viewer arranges each project's renders around the viewer; the live site would use true equirectangular panoramas.
- Team photos on the About page are empty slots.
