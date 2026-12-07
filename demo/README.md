# TRUST — website demo

A clickable concept of the proposed TRUST website (luxury interior, exterior and landscape design studio, New Cairo).
Open `demo/index.html` in a browser — every page works offline from `file://`, no build step.

| Page | Folder | Based on template |
| --- | --- | --- |
| Home | `index.html` | Egypt Layered Text (hero doors open on scroll) |
| Signature Projects | `projects/` | Codrops Multi-Layout Slideshow |
| Services | `services/` | Codrops Grid Layout Motion |
| Virtual Showroom (3D) | `showroom/` | Codrops 3D Gallery Room |
| Interactive Floor Plan (3D) | `floorplan/` | Codrops Interactive 3D Mall Map |
| Design Styles | `styles/` | Codrops Isometric Grids |
| Lookbook | `lookbook/` | Codrops Draggable Image Strip |
| Project Gallery | `gallery/` | Codrops Image Wall |

## Shared files
- `shared/trust.css` — brand tokens (colors, fonts), the nav bar, and title classes (`t-` prefix).
- `shared/nav.js` — injects the same nav into every page: `<script src="../shared/nav.js" data-page="projects"></script>`.
- `shared/fonts/` — Inter + Playfair Display (self-hosted).
- `shared/vendor/` — jQuery copies used by the older templates.
- `shared/img/` — every image used by the demo.

## Images and content
All project images and texts come from TRUST's own portfolio (*TRUST Portfolio_2026*, Canva):
`shared/img/<project>-<n>.jpg`, e.g. `majlis-grand-1.jpg`, `reception-doha-2.jpg`, `courtyard-3.jpg`
(800 px renders, re-saved as JPEG), plus the white logo `shared/img/logo.png`.
Ask TRUST for the full-resolution renders before launch.

Still samples: the testimonials on the home page, the room areas and materials on the floor plan, and the project
groupings on the Projects page. `tools/render-rooms.html` (CSS-3D concept-room generator) is no longer used by the pages.

## Licensing
The Codrops-based pages keep a header comment with the source. Codrops demos may be integrated and built upon,
but not republished or sold as-is — fine for a client demo, keep the repo private.
