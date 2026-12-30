# Mila Haffar — Portfolio

Eight projects from Mila's notebook, brown on white. Plain HTML, CSS and two small scripts. No build step.

## Direction

From Mila's portfolio direction survey (Ember, October 2026) and her notes on each version since:

- **Brown on white:** she first chose Velvet, a dark direction, and in December 2026 moved every page to brown text on plain white, under a solid brown top bar. Square corners on every image and box.
- **Separate pages, not one long scroll:** the homepage is a short opening and a sliding row of projects, the work has its own page, and each project has its own page.
- **Her M first:** the homepage opens with her signature and a short note about her in Playfair Display, with an arrow down to the featured work. At the top, her four handwritten letters, large, left of center and in brown, stay apart and come together into her M when the page is first scrolled, and stay together, also when a visitor comes back from another page of the site. Below, the featured projects (Trotters, Sanofi and Matter of Form first; arrows slide on to the other five, in the Work page's order) are shown as cards: cover, title, one line and skills.
- **Two pages of projects:** the Work page holds Selected Case Studies, and the Breadth page holds Concept & Creative Work. Selected Case Studies (Trotters, Sanofi and Matter of Form as full-width banners, then Cornell Botanic Gardens and IthaCard side by side at the same size) are the in-depth case studies of her research, thinking, decisions and contributions. Concept & Creative Work (ReSET Studio, Cornell Food Hackathon 2025, Studio Kintsu) are shorter, more visual case studies, in three smaller columns with the text below. Each project has its picture, its name, one line on what she did, and its skills (title case, cream, separated by bullets). Photographs run edge to edge under one flat dark layer; mockups and drawings are shown whole on a plain color. Every picture has its own focal point in `css/styles.css`. The whole banner is the link; pointing at it turns the title green and enlarges the picture by 2%. On Trotters, whose banner is the app's lilac with dark text, the green goes behind the title instead. Projects rise 90px into place as they are scrolled to and are never faded. Each project opens its own page with the full story.
- **Each project is its own world, unsaid:** no rooms, no doors. Each project has its own accent color, which its page uses for labels, numbers and drawings.
- **Less text-heavy case studies:** a line drawing sits beside each part of a case study (the brief, the process, the solution), in the project's color, and draws itself in like her handwriting. On the Trotters page the drawings are smaller (`case-illo--small`), to leave the attention to its product screens and diagrams.
- **Kept:** covers that open like a box, cream and oxblood, her handwriting, a diary voice.

## Pages

- `index.html`: the opening: her M, a short note about her, and the featured projects in a sliding row.
- `work.html`: the five case studies.
- `breadth.html`: the three concept and creative projects.
- `about.html`: "About me", set as a letter with her photo taped on, and signed.
- There is no contact page; the nav is Work, Breadth and About me, in medium-weight capitals, and her name links to the homepage. Every page's footer links to her Cornell email and LinkedIn.
- `work/*.html`: one page per project (brief, process, solution), numbered I to VIII (Matter of Form, Cornell Botanic Gardens, IthaCard, Trotters, Sanofi, then the concept work). On Sanofi's page a line under each section's label says whether the part is team or individual work. Its reinforcing cycle is an inline SVG redrawn from Mila's final presentation (a second, taller drawing below 960px), its fullness chart is HTML bars, and its pictures (`sanofi-whiteboard`, `-rooms`, `-lighting`, `-section`, `-floor-*`) are cut from her cover and slides without the slides' headings. Each takes its project's world and links to the projects on either side, by title only; the first links back to the Work page and the last to Breadth.

## Files

- `css/styles.css`: tokens, the eight projects' accent colors (`[data-world="…"]`), and all page styles.
- `js/mila.js`: the handwritten name, cut from `assets/handwriting/p_*.png`. `Mila.create(el)` returns `set(p, { spread, gesture })`: `spread` is how far apart the four letters sit, `p` is the gesture (0 apart, 1 her M), and `gesture` is `'expand'` while p falls or `'gather'` while it rises. The homepage's timeline is `GATHER` in `js/site.js`. With `data-tone="dark"` every letter is white; on paper (`data-tone="light"`) each keeps its own ink. `data-mila="static"` draws the joined M with no motion.
- `js/site.js`: fade-ins on every page. On the homepage it brings the M together on the first scroll and slides the featured row; on case pages it draws in the drawings.
- `assets/`: project covers (Trotters' is its home screen on a monitor, `trotters-cover.webp`, shown whole on its case page; Sanofi's is Mila's banner of the logo and a whiteboard, `sanofi-cover.webp`, cropped to the logo and the start of the whiteboard for the homepage card in `sanofi-card.webp`), the handwriting pieces, Mila's portrait (`mila-portrait.jpg`), the tab icon (`favicon.svg`, her signature, dark ink in light mode and white in dark mode, with `favicon.ico` and `apple-touch-icon.png` as fallbacks), two slides from the Matter of Form deck (`mof-slide-*.webp`), Studio Kintsu's cover, moodboard, sketches, process photos and finished lamp (`kintsu-*.webp`; the cover is Mila's lamp photo with the flower at the top right painted out and the wall and table carried out to the sides, saved without metadata), Mila's photo of the Commons (`ithacard-commons.jpg`), the four LLM steps (`trotters-llm-steps.webp`, with a two-by-two `-phone` version), six screens of the original Trotters group prototype (`trotters-profile.webp`, `-chat`, `-review`, `-itinerary`, `-map`, `-budget`; the chat is cropped to the conversation, with a browser extension's icon painted out), the 41-second demo (`trotters-demo.mp4`, compressed for the web, no sound, with `trotters-demo-poster.webp` as its still), three screens of Mila's independent personalization work (`trotters-activity.webp`, `-experience`, `-personalize`), the IthaCard research summary, two personas, app screens, reward tiers, reviews screens and engagement plan (`ithacard-*.webp`, cut from Mila's slides and saved without metadata), ReSET's three persona cards (`reset-persona-*.webp`, cut from Mila's personas slide without its title, with "speach" corrected to "speech" and saved without metadata), journey map, moodboard, floor plan and room renders (`reset-*.webp`), the Cornell Food Hackathon logo, flavors slide, Photoshop screenshot, key ingredients slide and final pouches (`yoca-*.webp`; the pouches photo is the YOCA banner, with each pouch's protein badge changed from 15G to 20G; the logo is trimmed to an even white margin and saved without metadata; the ingredients slide is trimmed of a grey screenshot edge and saved without metadata), the Botanic Gardens Climate Narrative diagram, Climate Route map, sign mockup and passport spread (`botanic-narrative.webp`, `botanic-map.webp`, `botanic-sign.webp`, `botanic-passport.webp`, cut from Mila's slides without the slide number, title, footer or slide text). The homepage cards and Work page banners use word-free versions of the covers: `mof-arches.jpg` and the wider `mof-wide.jpg` (the MOF cover cropped below its title; the wide one has its brightest areas toned down), `botanic-garden-plain.jpg` (the greenhouse photo from the Canva deck, without its title), `ithacard-cover-plain.jpg` (the cover with its words painted out), and for the Work page banners `trotters-monitor.webp` (the monitor without its lilac background), `sanofi-board.webp` (the whiteboard from Mila's Sanofi banner), `sanofi-logo.webp` and its green hover copy, `trotters-logo.svg` (the app's own wordmark, Manrope 800 as outlines, with its dots and plane), `mof-logo.svg` (redrawn from Matter of Form's logo), `botanic-wide.jpg` (the greenhouse photo with its brightest areas toned down so text can sit on it) and `ithacard-wide.jpg` / `-mid` / `-tall` (the same phone, with the surface around it extended and darkened to brown), `reset-room.jpg` (the room from the carpet slide), and `kintsu-cover.webp`, which has no words. The case-study drawings are inline SVG in each `work/*.html`, so they take the project's color.

Every page is brown on white, under a solid brown top bar with cream text that turns white with brown text once the page is scrolled; each case page adds its project's accent color. Lime is kept as an accent: the circle behind the arrow, and a highlight behind links and titles on hover (as lettering it can't be read on white).

Motion respects `prefers-reduced-motion`: covers stay still on hover, the M is shown still, and the drawings appear already drawn.

## Type

Google Fonts, the same two on every page. Playfair Display (`--font-voice`) is the face for headlines, sub-headings and project titles; Montserrat (`--font-text`) is the face for all other text.

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Editing copy

All copy is inline HTML. The headline, opening note and featured projects are in `index.html`; each project's card (cover, title, one-line description, skills) is a banner in `work.html`, and the featured cards repeat it in `index.html`; each case study is its own file under `work/`.

## Notes

- The opening note and chapter titles are new copy written in Mila's voice from her own case studies and story. She should read them and change anything that doesn't sound like her.
