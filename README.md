# Mila Haffar — Portfolio

Six projects from Mila's notebook, in velvet. Plain HTML, CSS and two small scripts. No build step.

## Direction

From Mila's portfolio direction survey (Ember, October 2026) and her notes on the first velvet version:

- **Velvet:** golden hour after dark. Velvet, film grain, letters in colored ink. She chose it over the Notebook and Stone directions, so those are gone.
- **Separate pages, not one long scroll:** the homepage is a single screen, the work has its own page, and each project has its own page.
- **Her M, for everyone:** the homepage is just the opening, so every visitor sees it: her four handwritten letters, all in white, start apart and come together once into her M, then rest.
- **Every project in one place:** the Work page shows all six together, each with its cover (a wash of the project's ink bleeds across it from wherever the pointer comes in, the photo softens under it, and the project's title appears in the wash, in the same face for every project, within half a second), and its skills, so a visitor with two minutes can choose. The whole card, cover included, is the link to the project. Covers carry no words; titles show only on the open cover; there are no descriptions or taglines. Each opens its own page with the full story.
- **Each project is its own world, unsaid:** no rooms, no doors. Each project has its own light, accent color, title typeface and faint texture. Its page carries them, and pointing at it on the Work page lends the page its light.
- **Less text-heavy case studies:** a line drawing sits beside each part of a case study (the brief, the process, the solution), in the project's color, and draws itself in like her handwriting.
- **Kept:** covers that open like a box, cream and oxblood, her handwriting, a diary voice.

## Pages

- `index.html`: the opening, one screen: her M comes together, a short note about her, and the way to the work.
- `work.html`: all six projects in one place.
- `about.html`: "My story", set as a letter with her photo taped on, and signed.
- There is no contact page; the nav is Home, Work and My story. Every page's footer links to her Cornell email and LinkedIn.
- `work/*.html`: one page per project (brief, process, solution). Each takes its project's world and links to the projects on either side, by title only; the first and last link back to the Work page.

## Files

- `css/styles.css`: tokens, the six worlds (`[data-world="…"]`), and all page styles.
- `js/mila.js`: the handwritten name, cut from `assets/handwriting/p_*.png`. `Mila.create(el)` returns `set(p, { spread, gesture })`: `spread` is how far apart the four letters sit, `p` is the gesture (0 apart, 1 her M), and `gesture` is `'expand'` while p falls or `'gather'` while it rises. The homepage's timeline is `GATHER` in `js/site.js`. On the dark ground every letter is white; on paper (`data-tone="light"`) each keeps its own ink. `data-mila="static"` draws the joined M with no motion.
- `js/site.js`: fade-ins on every page. On the homepage it plays the M; on the Work page it lends the page a project's light while it's pointed at, tells each cover where the pointer came in, and opens covers on touch screens as they pass; on case pages it draws in the drawings.
- `assets/`: project covers, the handwriting pieces, Mila's portrait (`mila-portrait.jpg`), the tab icon (`favicon.svg`, her signature, dark ink in light mode and white in dark mode, with `favicon.ico` and `apple-touch-icon.png` as fallbacks), two slides from the Matter of Form deck (`mof-slide-*.webp`), Studio Kintsu's cover, moodboard, sketches, process photos and finished lamp (`kintsu-*.webp`; the cover is Mila's lamp photo with the flower at the top right painted out and the wall and table carried out to the sides, saved without metadata), Mila's photo of the Commons (`ithacard-commons.jpg`), the IthaCard research summary, two personas, app screens, reward tiers, reviews screens and engagement plan (`ithacard-*.webp`, cut from Mila's slides and saved without metadata), ReSET's three persona cards (`reset-persona-*.webp`, cut from Mila's personas slide without its title, with "speach" corrected to "speech" and saved without metadata), journey map, moodboard, floor plan and room renders (`reset-*.webp`), the Cornell Food Hackathon logo, flavors slide, Photoshop screenshot and key ingredients slide (`yoca-*.webp`; the logo is trimmed to an even white margin and saved without metadata; the ingredients slide is trimmed of a grey screenshot edge and saved without metadata), the Botanic Gardens Climate Narrative diagram, Climate Route map, sign mockup and passport spread (`botanic-narrative.webp`, `botanic-map.webp`, `botanic-sign.webp`, `botanic-passport.webp`, cut from Mila's slides without the slide number, title, footer or slide text), and `kintsu-cracks.svg` (the faint gold cracks behind the Studio Kintsu page's title). The Work page uses word-free versions of the covers, since its titles appear on hover: `mof-arches.jpg` (the MOF cover cropped below its title), `botanic-garden-plain.jpg` (the greenhouse photo from the Canva deck, without its title), `ithacard-cover-plain.jpg` and `yoca-cover-plain.jpg` (the covers with their words painted out), `reset-room.jpg` (the room from the carpet slide), and `kintsu-cover.webp`, which has no words. The case-study drawings are inline SVG in each `work/*.html`, so they take the project's color.

Motion respects `prefers-reduced-motion`: no grain or drifting, covers fade instead of the ink spreading, the M is shown still, and the drawings appear already drawn.

## Type

Google Fonts. Newsreader is the voice for all text. On the case pages, each project's title has its own face, loaded only for the letters it uses (the Work page sets every title in Newsreader): Bodoni Moda (Matter of Form), Marcellus (ReSET Studio), Fraunces (Cornell Food Hackathon 2025), DM Sans (IthaCard), Cormorant Garamond (Botanic Gardens), Shippori Mincho (Studio Kintsu).

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Editing copy

All copy is inline HTML. The opening note is in `index.html`; each project's card (cover, title, skills) is in `work.html`; each case study is its own file under `work/`.

## Notes

- The opening note and chapter titles are new copy written in Mila's voice from her own case studies and story. She should read them and change anything that doesn't sound like her.
