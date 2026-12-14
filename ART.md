# Art and brand guide

This file is the brief for artwork on the Emergent Realms site. It lists the brand rules and every image slot. To change a picture, replace the file at the path given, keeping the file name and the pixel size. No code changes are needed.

## Brand

### Colours

| Name | Hex | Use |
| --- | --- | --- |
| Deep slate charcoal | `#1E242E` | Page background in dark mode (the default); hero base |
| Charcoal, deep | `#171C24` | Navbar, footer, code blocks, toolkit header bands |
| Charcoal, raised | `#262D39` | Cards and panels on charcoal |
| Antique gold | `#C9A46B` | Buttons, links and rules on charcoal; the crest |
| Gold, bright | `#DDBD8A` | Hover state of gold on charcoal |
| Gold ink | `#7A5A22` | Gold as text or links on the light canvas |
| Bone | `#E9E6DF` | Body text on charcoal |
| Ash | `#A9B0BB` | Secondary text on charcoal |
| Reading canvas | `#FAFAFA` | Page background in light mode (docs reading) |

Contrast (WCAG 2, AA needs 4.5:1 for body text):

- Antique gold on charcoal `#1E242E`: 6.7:1. On raised charcoal: 5.9:1.
- Charcoal text on an antique gold button: 6.7:1. Gold buttons always carry charcoal text, never white.
- Antique gold on white or `#FAFAFA` fails (about 2.3:1). On light backgrounds use gold ink `#7A5A22`: 6.1:1.
- Bone on charcoal: 12.5:1. Ash on raised charcoal: 6.3:1.

The tokens live at the top of `src/css/custom.css` as `--er-*` variables.

### Type

- Cinzel: display. The home hero, section headings, page titles, navbar wordmark, footer column titles. Cinzel has capitals only, so it is not used for headings below the page title in docs and devlog posts, where API names and long headings need lower case.
- Inter: everything else.
- Both are self-hosted through `@fontsource-variable/cinzel` and `@fontsource-variable/inter` (SIL Open Font License), loaded in `src/clientModules/fonts.ts`.

### Hero overlay

The home hero places the background image under a flat overlay of `rgba(30, 36, 46, 0.35)`. On top of that the site adds a soft dark ellipse behind the text and a gradient into `#1E242E` at the bottom edge, so white type and gold buttons stay readable at every width. Art for this slot should keep its centre calm and of middle-to-dark value; detail belongs at the left and right edges. On a phone only the middle third of the image is visible.

### Logo use

- The crest is gold on charcoal. Place it on `#1E242E` or `#171C24`. Do not place it on the light canvas without a charcoal disc or tile behind it.
- The navbar and footer are charcoal in both colour modes, so the crest always sits on charcoal there.
- Minimum size: the full crest (with the ring of roots) holds down to about 64 px. Below that use the emblem crop (inner ring and castle), which is what the navbar and the 32 and 48 px favicon use. The 16 px favicon uses a tighter crop of the castle alone.
- Clear space: one eighth of the crest's width on every side.
- Wordmark: "Emergent Realms" in Cinzel, weight 600, letter-spacing 0.04em to 0.06em.

### Each game keeps its own colours

The studio frame (navbar, footer, type) does not change between pages. A game's card and the hero band of its page use that game's own art, one accent colour and one dark surface colour, set in `src/data/games.ts`:

| Game | Accent | Surface |
| --- | --- | --- |
| EMCON Alpha | `#59FFDB` | `#030506` |
| Cobblestone Legacy | `#C9A46B` | `#17140F` |

## Image slots

### Brand

| Slot | Path | Size | Notes |
| --- | --- | --- | --- |
| Crest, master | `static/img/Emergent_realms_logo.jpeg` | 2048 x 2048 | Source file. Not shown on the site directly. |
| Crest, transparent | `static/img/brand/crest-512.png` | 512 x 512, transparent | Toolkit header bands, 404 page. Derived from the master. |
| Navbar emblem | `static/img/brand/logo-96.png` | 96 x 96, transparent | Shown at 36 px. Inner ring and castle only. |
| Favicon | `static/img/favicon.ico` | 16, 32 and 48 px in one file | Charcoal tile with the emblem. |
| Touch icon | `static/img/brand/apple-touch-icon.png` | 180 x 180, no transparency | Full crest on charcoal. |
| Social card | `static/img/brand/social-card.jpg` | 1200 x 630 | Crest and wordmark on charcoal. Link preview for every page without its own. |
| Home hero, master | `static/img/emergent_realms_bg.jpeg` | 2720 x 1530 (16:9) | Source file. Not shown on the site directly. |
| Home hero | `static/img/brand/hero-1920.webp`, `hero-1920.jpg` | 1920 x 1080 | The WebP is served; the JPEG is the fallback. |
| Home hero, small | `static/img/brand/hero-960.webp` | 960 x 540 | Served to narrow screens. |

A vector redraw of the crest (SVG) is wanted. The current emblem, favicon and navbar logo are cut from the JPEG, so fine detail blurs at 16 and 32 px. A simplified one-colour SVG mark for small sizes, plus the full crest as SVG, would replace `crest-512.png`, `logo-96.png` and the favicon.

When the hero or crest master changes, the derived files in `static/img/brand/` have to be made again at the sizes above.

### Games

Each game has one hero image. It appears on the game's card (home page and `/games`), at the top of the game's page, and as that page's link preview.

| Slot | Path | Size | Notes |
| --- | --- | --- | --- |
| EMCON Alpha hero | `static/img/games/emcon-alpha/hero.jpg` | 1920 x 1080 (16:9) | Current file is 1232 x 706 key art. |
| Cobblestone Legacy hero | `static/img/games/cobblestone-legacy/hero.jpg` | 1920 x 1080 (16:9) | Current file is 1920 x 1278 (3:2, cropped from the centre), the owner's key art of 2026-12-14. |

The image is cropped to 16:9 from its centre, so a file of another shape still works but loses its edges. Keep titles and faces inside the middle 80 percent. On a card the image is shown about 600 px wide; on the game page about 700 px wide.

To add a game: add an entry in `src/data/games.ts`, a folder `static/img/games/<id>/` with `hero.jpg`, and a page in `src/pages/games/`.

### Toolkits

| Slot | Path | Size | Notes |
| --- | --- | --- | --- |
| DataViz UI Kit | `static/img/DataVis-Toolkit.png` | 950 x 847 | Home page (shown at 120 px square, whole image fitted) and toolkit pages. |
| DataWizard SQLite Toolkit | `static/img/datawiz-toolkit.svg` | vector | Same places. |

A square image, 800 x 800, would suit both slots better than the current shapes.

### Devlog

| Slot | Path | Size | Notes |
| --- | --- | --- | --- |
| Author avatar | `static/img/Avatar_transp.png` | 1024 x 1024 | Shown as a 48 px circle beside each post. |

### Docs

`static/img/CobblestoneLegacy.jpg` (1536 x 1023) is shown at the top of the Cobblestone Legacy overview doc and on the docs home card. The pictures in `static/img/dataviz/` are screenshots that belong to the toolkit docs and are not part of this brief.
