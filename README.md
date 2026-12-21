# JiaJie — A life beyond one label

A static, two-page personal website. No framework, package install, backend, or build step.

## This revision

- Eighteen Instagram-derived photos now use exact matches from the owner's 2022–2026 photo library: fourteen postcards, the Lagos Agbada portrait, and three Chicago portraits. The postcard cards show their full original framing, and landscape originals use the wide layout. Seventeen source files are copied byte for byte; Amsterdam has a lighter JPEG copy with its full 9504 × 6336 dimensions. The Hawaii original is still awaiting its folder location. Original filenames and hashes are recorded in `docs/photo-originals.json` and `SOURCES.md`.
- The outbound “my website” card has been removed. This is the main website.
- The opening portrait has three color swatches. Selecting one changes the photograph, lighting, lettering color and location. The location opens the uncropped photographs with credits. Listen opens the featured song. All motion respects reduced-motion preferences.
- My story shows the full timeline directly under its heading. Projects groups the series, podcast and music. The show cards display JiaJie’s role above each title and stack on mobile.
- The Baddie Uncle Show with CJ Bomberr credits JiaJie as executive producer under the name The Genius Ye. Its dialog includes the original flyer and links to the show preview, interviews, YouTube channel and Instagram. The card opens the YouTube channel when JavaScript is disabled.
- The Boys Like Us Season 2 card and shared links open “Behind the scenes” with three production photographs, the Season 2 poster, four behind-the-scenes photographs and one video. Selecting “Trailer” loads the official trailer with autoplay off. “YouTube playlist” opens the full season playlist in a new tab. Switching views or closing the dialog stops playback. The playlist and both trailer links also work without JavaScript.
- The story timeline, travel map, progressively loaded travel gallery, music player, and contact links remain.
- “Dressed for the journey.” appears directly above the postcards with garment names, places, and the owner-approved captions about cultural significance, preserving all nine photographs from the original “Call me cultural connoisseur” section and adding the Mexico City Charro Suit portrait from the postcards. The landscape Sarong, Charro Suit, and Galabeya photographs span two columns; all photographs open in the shared viewer and have local HTML fallbacks.
- The sticky navigation links to Overview, My story, Projects, Travel, Style, Postcards, NSFW and Connect. On narrower screens the links move into a menu. With JavaScript off they remain directly accessible.
- An image-free Body Positive card appears after Postcards. The NSFW and Connect links prepare the remaining postcard rows before scrolling, so the destination stays in place. Direct `#body-positive` and `#hello` links do the same. Photographs remain lazy-loaded.
- The card opens an explicit 18+ content warning. Approval navigates to `bodypositive.html` on the same website, not back to the former website.
- The separate gallery contains 34 photographs and one video: one opening bath photo, six photos in Chicago, five in Atlanta, Georgia, four photos and one pool video in Bali, six in Baltimore, and 12 photos across the remaining sessions. The Chicago section is dated September 2025 and credited to @photorsh. Eight owner-supplied photographs were appended to their existing sessions in the supplied order, without recompression. The opening portrait remains excluded. Unknown shoot dates remain blank.
- Dressed for the journey contains 13 photographs, including the Guinean grand boubou photographed in Brussels, Belgium. Postcards contains 32 photographs, including the owner's selected Instagram additions and directly supplied travel portraits. The sixteen Instagram homepage additions and three Chicago portraits are bundled locally; exact post and slide references are recorded in `PHOTO-CREDITS-AUDIT.md`. The nine additional Instagram postcards retain their supplied order in the configuration, include caption-supported credits, and preserve the explicit April 2024 date for Tokyo. Shanghai is dated May 2024 from the original image's capture metadata. Square postcards retain their full framing.
- The owner-supplied Bali and bath photos preserve their original bytes and framing. Bali is dated September–October 2024 and the bath photograph October 2024 from capture metadata; the bath location and new photographer credits were not supplied. The 13-second Bali video uses a local H.264/AAC MP4 and poster, opens with native controls, and stops when closed or when moving to another item. The Dubai beach portrait appears once in Postcards, dated October 2024 from the supplied shoot folder, with matching HTML fallback.
- “In the bath” opens the NSFW collection and its viewer. The first Atlanta set follows the original photo order 4, 5, 3, 1, 2: the two shower portraits first, then the remaining vertical portrait, then the two landscape photographs.
- Postcards and “Dressed for the journey” shuffle once per page load, and their photo viewers follow the displayed order. On desktop, a landscape shares a row with one single-column photo. Other rows hold three single-column photos or a centered pair. Each photo in a pair keeps the same width and gap as in a row of three, leaving half a column on each side. Four remaining portraits form two pairs. Postcards load in complete rows. Mobile keeps two columns, with landscapes filling a row. The configuration and HTML fallbacks retain editorial order. Other galleries keep their existing order.

- Eight owner-supplied postcards were appended in this source order: London, Dublin, Miami, Brooklyn, San Francisco, Machu Picchu, Bogotá, and Joshua Tree. Their original image bytes are preserved. London, Dublin, Brooklyn, and San Francisco display the supplied linked photographer credits on cards and in the viewer. Brooklyn and San Francisco dates remain blank because embedded timestamps conflict with the supplied folders; other dates follow capture metadata or the Miami shoot folder.

## Deploy / preview

All published site files live in `public/`. Repository documentation, screenshots in `docs/`, and development scripts in `tools/` stay outside that folder.

The existing Cloudflare project uses Workers Builds. Run Wrangler from the repository root with these settings:

- **Root directory:** repository root (leave the field blank).
- **Build command:** leave blank; no build step is required.
- **Production deploy command:** `npx wrangler deploy`.
- **Preview version command:** `npx wrangler versions upload`.

The committed root `wrangler.jsonc` identifies the `personal-site` Worker and sets `assets.directory` to `./public`. Wrangler uses that configuration for both commands; no Worker script is required. The configuration itself is not a public asset. Files such as `README.md`, `SOURCES.md`, and `PHOTO-CREDITS-AUDIT.md` remain outside the published directory.

For a local preview, run from the repository root (the globe needs an HTTP server):

```sh
python -m http.server 8080 --directory public
```

Then open `http://localhost:8080/`. Keep the files and folders together. All photographs, music artwork, globe data, the MapLibre renderer, scripts, styles, and icons are bundled locally. The photo galleries and interactive globe work offline. Selecting Trailer loads YouTube over the internet. Opening the music dialog loads SoundCloud. The travel globe opens in 3D with drag and keyboard rotation, zoom buttons, and shortcuts for The Americas, Europe & Africa, and Asia. It uses a snapshot of the owner's public BeenEverywhere places and simplified Natural Earth country boundaries. If JavaScript, WebGL, or globe data is unavailable, a text link opens the BeenEverywhere profile.

The home page sharing helper uses its current URL by default. `siteUrl` in `public/site-config.js` can optionally hold your final, absolute home URL. The body gallery has generic sharing metadata; no NSFW photograph is used as a social thumbnail.

## Local assets

All images, the behind-the-scenes video, and the Bali pool video are bundled locally and organized by the part of the site that uses them:

```text
public/assets/
  bodypositive/  Gallery photographs, Bali pool video, and its poster
  culture/       Thirteen clothing photographs in “Dressed for the journey.”
  postcards/     Travel photographs named by destination
  movie/         Boys Like Us photos, thumbnails and video, plus The Baddie Uncle Show flyer
  music/         Release artwork
  profile/       Homepage portrait
  ye.svg         Monogram for the navigation bar
  favicon.svg    Outlined 葉 site icon; no font dependency
  favicon.ico    Small-size browser fallbacks
  apple-touch-icon.png  Home-screen icon
```

All 39 previously remote images have been copied into these folders alongside the six existing production images and thumbnails. Both configuration files and the homepage HTML fallbacks use local paths, including image links and the sharing thumbnail. No image depends on Squarespace or Anghami's CDN.

Check local asset references before deployment with Python 3.10+ (no packages or network required):

```sh
python tools/check_local_assets.py
```

Deploy `public/` as a unit: both HTML pages, all JavaScript/CSS files, `_headers`, and the entire `assets/` and `vendor/` folders inside it. The host's content security policy allows images only from the site itself or embedded data. MapLibre uses its bundled worker from the same origin, with no iframe or external tiles.

For future imports, `python tools/localize_images.py` downloads configured remote images into the matching content folders under `public/assets/`, updates configuration and HTML references in `public/`, and keeps ignored backups in `tools/backups/` outside the deployment folder. Failed downloads retain their original URL and return a nonzero exit status; the asset check will also flag them. Prefer adding new files directly to the matching asset folder with descriptive filenames and referencing their local paths.

For the most reliable social preview, set the homepage `og:image` to the absolute URL of its bundled portrait on your final domain. Never use a body-positive photo as the homepage sharing thumbnail.

To refresh the public travel snapshot and pinned MapLibre assets, run `python tools/prepare_travel_globe.py` from the repository root. This requires internet access, updates the two files in `public/assets/globe/`, and records source URLs and snapshot metadata in `docs/travel-globe-source.json`. The country boundaries are simplified for a globe view; small territories may be represented only by visit points. Refreshing the snapshot does not change the separately maintained travel count or its date.

## Content warning behavior

The homepage contains no body-positive thumbnails, blurred previews, photo requests, or body-gallery data script. Only explicit approval follows the gallery link. Cancel, Escape, or clicking the backdrop leaves the visitor on the main page.

A one-use timestamp in same-tab `sessionStorage` (valid for one minute) carries that approval to the gallery. The gallery immediately consumes it, so arriving by a direct link in a fresh tab still presents the warning. Approval is not permanently remembered. Browsers blocking session storage may ask again after navigation; they fail closed rather than reveal photos automatically.

On direct entry the page has no image `src` values. The photo configuration and renderer are loaded after approval, and then images are lazy-loaded. With JavaScript disabled no photos are displayed. Navigating away hides and clears the collection before a browser back/forward-cache snapshot; a restored gallery asks again.

This is a **viewing-consent warning, not password protection or verified age checking**. Static image URLs remain public. `noindex` and `noimageindex` are indexing requests, not access control. Do not use this mechanism to protect confidential photographs.

## Editing

The site filenames below are relative to `public/`; `PHOTO-CREDITS-AUDIT.md` remains at the repository root. Keep image URLs relative to the site (for example, `assets/profile/portrait.jpg`), without a `public/` prefix.

- `site-config.js`: profile, songs/platform links, timeline, clothing and travel collections, film details, and contact information.
- Clothing captions use double asterisks around garment names and local spellings (for example, `**Kente**`) to show bold text on cards and in the viewer. Keep the corresponding `index.html` fallback in sync using `<strong>Kente</strong>`; titles and accessible image descriptions stay plain text in the configuration. Brand entries use `isBrand: true` so Charles&M and Thread King titles and descriptions stay in regular type. Local spellings appear inline for Sarong, Gho, Charro Suit, and Galabeya; names already in their local form are not repeated. The Latvian outfit is labeled Tautastērps, as confirmed by the owner.
- Each song's `credits` entries use `role`, `name`, and `url` fields and appear in the music dialog. “Arise O’ Compatriots” credits music production to @realpaulallison.
- `project.credits` stores linked creator, director, and producer credits. `project.photos` contains both production and behind-the-scenes media; BTS entries use `group: "bts"`. Video entries also use `type: "video"`, a local `src`, a `poster`, and a small `thumbnail`. Keep the displayed dimensions matched to the local asset and retain the legacy `blu-cast-and-crew` filenames for the photograph now labeled “Crew.”
- Photo `credits` lists can contain separate `{ "role": "Photographer", "name": "@handle", "url": "https://www.instagram.com/handle/" }` entries for each contributor. All displayed credit names use one leading `@`, including names without a verified account; omit `url` when no account is verified. `creditSources` records the supporting Instagram posts. Credits appear on collection cards and in the photo viewer; keep the matching `index.html` fallback captions in sync when editing. See `PHOTO-CREDITS-AUDIT.md` for the review and unresolved cases.
- `bodypositive-data.js`: the separate photo/video collection, groups, dates, photographer credits, and accessible descriptions. Video entries use `type: "video"`, `src`, `poster`, and the upright video dimensions. Posters load only after consent; the video loads on demand in the viewer, without autoplay.
- `index.html`: homepage markup and content-warning text.
- `bodypositive.html`: gallery entry page and the matching warning text. Keep the two warnings consistent when editing.
- `styles.css` holds shared type and layout rules. The homepage is styled in `home.css` and both pages use `dialogs.css` for overlays.
- Each hero image has an inline SVG clipping path in `index.html` tailored to that specific image. When replacing a portrait, match the path, dimensions and CSS placement to the new source. The swatch’s `data-photo` references the gallery entry used for credits. The Kente portrait uses the profile image from the same shoot. The Marrakech portrait uses the existing small WebP for display and opens the full original.
- `bodypositive.css`: photography-page layout.
- `app.js`: homepage interactions.
- `consent.js`: the shared warning and navigation behavior.
- `bodypositive.js`: the consent-only gallery renderer, keyboard navigation, and photo dialog.

“Arise O’ Compatriots” links directly to its verified Spotify, Apple Music, YouTube, and YouTube Music pages. For future releases, blank URLs on platforms with search support remain labeled as search links.

Set `project.youtubeTrailerId` to the YouTube video ID for the embedded trailer, `project.watchUrl` to the season playlist, and `project.trailerUrl` to the Instagram trailer. Keep the fallback links in `index.html` in sync.

Edit the release date only in `project.outNowAt` in `site-config.js`. Include the UTC offset in the timestamp. The homepage card, accessible label, and series dialog all use the same release time and display the date in US Eastern time. At release, the status changes to `project.status`. Without JavaScript, the card shows the series format and location.

## Verification

Run the dependency-free gallery layout regression tests with `node --test tests/photo-layout.test.cjs`. They cover centered pairs, three-plus-one rebalancing, preservation of every photo, the real collections, and complete progressive-loading batches. GitHub Actions runs these checks on pushes and pull requests.

The browser regression test is `node tests/photo-layout.browser.cjs`; it starts its own local server and requires Playwright and its Chromium browser. Set `BROWSER_CHANNEL=msedge` to use an installed Microsoft Edge browser instead. It checks the portrait controls, music dialog, mobile menu, consent warning, desktop row widths, reduced landscape sizing, every loading batch, mobile overflow, and viewer order/wraparound at 1440, 950, 768, 701, 700, 390, and 320 pixels.

Run `node tests/travel-globe.browser.cjs` with the same browser setup to check globe startup. It checks three refreshes with delayed scripts and data at desktop and mobile sizes, verifies that the first visible map frame is fully rendered as a globe, exercises region buttons and zoom, and checks the text link when JavaScript, WebGL, or map data is unavailable.

The migration was verified in headless Chromium against a local HTTP server using the site's content security policy, with all requests to other origins blocked. The homepage images, travel map, all eight travel lightbox photos, all 19 separate gallery photos and their lightbox, warning accept/cancel, one-use consent navigation, and fresh-entry gating passed. No gallery data or photographs were requested before consent. The homepage HTML image fallbacks also loaded with JavaScript disabled. There were no script errors or failed local HTTP responses. Opening the music dialog requested only its expected external SoundCloud player; its artwork loaded locally.

The photo migrations downloaded all 39 remote images successfully. All 45 photograph, map, and artwork files, including the existing production photographs and thumbnails, were checked for valid image data. The asset checker verifies local file references. SoundCloud playback must be checked with internet access.

The cultural-appreciation section was checked at 320, 390, 768, and 1440 pixels with external requests blocked: all nine photos loaded in source order above the postcards, the grid used two columns on mobile and three on larger screens without horizontal overflow, and all full-size photographs opened in the viewer. Keyboard navigation, wraparound, Escape/focus return, switching between cultural, movie, and map views, and HTML fallbacks with JavaScript disabled passed. No script errors or local HTTP failures were found.

The nine September 13 postcard additions were checked against their exact exported images: all preserve the original bytes and 1440 × 1440 dimensions, and all 22 postcard HTML fallbacks match the configuration. The local asset checker passed with 92 referenced files. Browser checks confirmed progressive loading through all 22 postcards, the nine new viewer images and credits, wraparound, Escape/focus return, and square framing without horizontal overflow at 390 pixels. No browser errors or warnings were reported.

After adding Shanghai and per-load shuffling, browser checks confirmed 23 unique postcards, a new order on reload, and matching card and viewer order through wraparound. Shanghai displayed upright on desktop and mobile with its verified May 2024 date. All 23 HTML fallbacks match the configuration, and the local asset checker passed with 93 referenced files.

The Bali/bath/Dubai additions passed the local asset check with 101 referenced files. Browser checks with the site CSP confirmed 35 NSFW items (34 photos and one video), all six new previews, all five new photo lightboxes, upright video playback with native controls, cleanup on close/navigation/page hide, focus return, restored-page consent, and fresh-tab gating. No NSFW requests occurred before approval. Layouts had no horizontal overflow at 320, 390, 768, and 1440 pixels. The 24 postcards include one Dubai image in both the live gallery and no-JavaScript fallback. No browser errors or failed local responses were reported.

The clothing gallery checks cover all 13 photos, including the Guinean grand boubou. On desktop the three landscapes each share a row with a portrait. The seven remaining portraits form one row of three and two centered pairs. Browser tests measure the widths and positions of these cards across shuffles and after resizing from mobile to desktop.
