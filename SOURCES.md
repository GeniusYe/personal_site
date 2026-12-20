# Content provenance — owner reference, not a displayed page

Site paths in this document are relative to `public/`, the deployment folder.

## Interactive travel globe — October 11, 2026

The owner requested a rotatable globe based on [his BeenEverywhere profile](https://beeneverywhere.net/user/GeniusYe). The globe uses a local snapshot of the profile's [public visit data](https://beeneverywhere.net/query-visits/GeniusYe), including point locations and the source's visited country codes. Country shapes come from the public-domain [Natural Earth 1:50m boundaries](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_countries.geojson). Only geometry and the small set of display properties are retained. Small territories may be simplified at this scale.

The renderer is [MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs/), pinned to version 6.14.0 and bundled with its worker, stylesheet, and license in `vendor/maplibre/`. All globe data and rendering assets load from this site. The profile link remains available for the live source; the separately maintained travel count and date retain their original values. Refresh instructions are in `README.md`, and snapshot provenance is in `docs/travel-globe-source.json`.

Home biography, dated travel map, and travel-image captions were carried over from the existing build and the owner's website:
https://www.geniusye.com/

The separate photography collection was copied from the public image links and available photo-session credits at:
https://www.geniusye.com/bodypositive

All previously remote photographs, the travel map, and music artwork are now bundled in `assets/profile/`, `assets/postcards/`, `assets/music/`, and `assets/bodypositive/`. Production photographs and their thumbnails are in `assets/movie/`. These source links record provenance; the site does not load images from the former hosts.

The nine photographs under “Call me cultural connoisseur” on the original homepage were copied into `assets/culture/cultural-appreciation-01.jpg` through `cultural-appreciation-09.jpg` in source order. The section is now titled “Dressed for the journey.” The owner supplied the garment names, makers, and places, including a West African caftan made in Kigali and a Latvian veste photographed in Estonia, and approved the nine one-sentence captions about cultural significance. Accessible image descriptions use those identifications alongside visible clothing and settings. No photo dates or photographer credits were supplied. The original image responses are preserved without recompression; the page and photo viewer load only these local copies.

Photo groups: opening portrait (no explicit photographer attribution recovered); three photographs credited to @reaux_woods; Baltimore, July 2022, @unix.jpg; Miami Beach, May 2022, @kearnyrivero; Greensboro, September 2021, @lostfilmsphotography_llc; Miami, May 2021, @kearnyrivero; Atlanta, March and July 2020, @derrick_lejermon. A source caption does not establish any other personal characteristic.

The three original Boys Like Us Season 2 images were provided directly by the owner in this conversation. Group labels follow the owner's descriptions: principal cast; above-the-line/creative team; crew. The owner corrected the third label from “Cast & crew” to “Crew”; its legacy `blu-cast-and-crew.webp` and `blu-cast-and-crew-small.webp` filenames are retained. No individual has been identified from a photograph and no cast/crew member's sexuality is inferred.

The owner supplied `Boys-Like-Us-2-Landscape.png` for the project gallery. It is preserved byte for byte as `assets/movie/blu-season-2-poster.png`, with a smaller WebP thumbnail. The poster is the second image; the original principal cast photograph remains first and continues to serve as the project cover.

The owner also supplied four behind-the-scenes photographs and one production video. They are bundled in `assets/movie/` as `blu-bts-on-set-02.webp`, `blu-bts-on-set-01.webp`, `blu-bts-selfie-01.webp`, `blu-bts-selfie-02.webp`, and `blu-bts-slate-100.mp4`, in that display order. Each photograph has a small thumbnail; the video has a local poster and small poster thumbnail. Captions describe the supplied media without adding participant names or shoot dates.

The Boys Like Us project credits and Instagram update link were supplied directly by the owner: created by [@carmseea](https://www.instagram.com/carmseea/), directed by [@bobothedirector](https://www.instagram.com/bobothedirector/), produced by [@preshyharry1](https://www.instagram.com/preshyharry1/), and the series account [@boyslikeustheseries](https://www.instagram.com/boyslikeustheseries/). The personal note reflects the owner's existing executive producer and actor roles for Season 2.

The owner confirmed December 23, 2026 as the release date for Boys Like Us Season 2 and supplied the [Instagram trailer](https://www.instagram.com/p/Dg-TQKWt_uA/). CARMSEE TV hosts the [official trailer](https://www.youtube.com/watch?v=-yGda60pDgk) and [Season 2 playlist](https://www.youtube.com/playlist?list=PLHIxE_LvN0gA).

The owner supplied [The Baddie Uncle Show’s Instagram](https://www.instagram.com/thebaddieuncleshowwithcjbomber/) and [official flyer](https://www.instagram.com/p/Dgx7opUolmD/). The flyer in `public/assets/movie/baddie-uncle-show-flyer.jpg` credits The Genius Ye as executive producer, Chijioke Okoli as producer and CJ Bomberr as host. The [show’s YouTube channel](https://www.youtube.com/@TheBaddieUncleShowwithCJBomber) hosts the [preview](https://www.youtube.com/watch?v=uEBY3LbNOco) and interviews with [Precious Gift](https://www.youtube.com/watch?v=1aUfUZ-28sQ) and [Henry](https://www.youtube.com/watch?v=5N2Y51uSgkI).

The content-warning page is new copy; the gallery introduction is a light rewrite of the owner's expressed idea of learning to love his own body. The old page's mock menu/pricing copy is not reproduced.

Cloudflare deployment reference:
https://developers.cloudflare.com/pages/get-started/direct-upload/

## Music release links and credit

The direct platform links were verified against the official pages for “Arise O’ Compatriots” by JiaJie, released June 26, 2026: [Spotify](https://open.spotify.com/track/4LkmD5IaiM5hZSLY1Nyqbo), [Apple Music](https://music.apple.com/us/song/arise-o-compatriots/6788196829), [YouTube](https://www.youtube.com/watch?v=OQnRSwWDuuI), and [YouTube Music](https://music.youtube.com/watch?v=OQnRSwWDuuI).

The broken Anghami link was replaced with [Pandora](https://www.pandora.com/TR:207032774) on September 27, 2026. The destination was matched through [Songlink](https://song.link/s/4LkmD5IaiM5hZSLY1Nyqbo) and verified in the browser to redirect to Pandora’s “Arise O' Compatriots by JiaJie” track page. Audio playback was not verified.

The owner supplied the music production credit [@realpaulallison](https://www.instagram.com/realpaulallison/). It is stored in the song's `credits` list with the role “Music production” and displayed in the music dialog.

## Clothing caption references

The owner reviewed and approved the exact caption wording before publication. Charles&M and Thread King captions are editorial appreciations of contemporary Ivorian and Nigerian design, based on the owner's maker identifications; the caftan caption reflects the owner-provided West African style and Kigali provenance. These do not assign historic ceremonial symbolism to the individual designs.

- Áo dài: Vietnam National Authority of Tourism — https://vietnam.travel/node/1216
- Áo dài is already the Vietnamese name. Its caption now identifies the meaning “long shirt”; see [Matsudo City's Vietnamese cultural column](https://www.city.matsudo.chiba.jp/InternationalPortal/en/MatsudoCityCIR/ColumnCatalogueLan/July2023.html).
- Latvian veste: Latvian Cultural Canon, folk costume — https://kulturaskanons.lv/archive/tautasterps/ (the cultural significance applies to the wider folk-dress tradition); dictionary name — https://tezaurs.lv/veste%3A1
- Charles&M: owner-supplied designer page — https://www.facebook.com/CharlesEtMode
- Sarong: Sri Lankan clothing retailer Lakpura — https://www.lakpura.com/pages/sarongs
- Banja koto: Nieuwe Instituut, Maroon clothing traditions — https://nieuweinstituut.nl/en/projects/soengoe-kondre/amoiloeloe-aseisente-pangi/ ; the exact garment name appears in the Guyaba section, printed page 52, of the community consultation report — https://www.nikos.sr/wp-content/uploads/2021/02/Draft-Report-on-Community-Planning-and-Consultation-SSDI.pdf
- Kente: UNESCO, craftsmanship of traditional woven textile Kente — https://ich.unesco.org/en/Decisions/19.COM/7.b.38 (documents the Ghanaian tradition; Côte d’Ivoire is the owner's identification for this photograph, not a claim about the location of UNESCO's inscription).
- Gho: Bhutan Department of Tourism — https://bhutan.travel/journal/editorial/cultural-fabric

These links document the writing; no third-party resource is downloaded by the gallery.

The owner subsequently reviewed and approved bold, capitalized garment names, the spelling Kaftan, and regular type for the brands Charles&M and Thread King. The Latvian outfit is now named Tautastērps at the owner's correction, with the caption “The Tautastērps connects regional craftsmanship with a shared sense of Latvian national identity.” Existing local names stay without duplicate translations. Three approved inline local spellings also appear in bold:

- Sarong — සරම in Sinhala: [Madura English-Sinhala Dictionary](https://www.maduraonline.com/?find=%E0%B7%83%E0%B6%BB%E0%B6%B8).
- Gho — གོ in Dzongkha: [Dzongkha Development Commission pictorial vocabulary](https://www.dzongkha.gov.bt/uploads/files/publications/Pictorial_vocabulary_3b368f7320660fd45a378c5453ee55bc.pdf).
- Charro Suit — Traje de Charro in Spanish: [Mexico's education portal](https://nemd.aprende.gob.mx/contenido/coleccion/trajes-regionales-de-mexico/).

## Instagram credit review — September 12, 2026

The owner requested a caption-based review of all 17 photographs in “Dressed for the journey” and “Postcards from the road.” The review started from master at `a5f2b29`. Public post captions were read through the owner's signed-in Instagram session and relevant images were compared with the bundled originals. No Instagram media or account data is loaded by the website.

The initial review established structured `credits` for nine photographs in `site-config.js`, with the evidence links recorded in each photograph's `creditSources`. The subsequent owner-selected additions and owner-confirmed Banja koto designer attribution bring this to 14 credited homepage photographs. Designer, photographer, stylist, textile, scarf, clothing, and editing roles remain distinct. The existing Paris, Prague, and Mexico photographer credits were retained. Charles&M links to the owner's previously supplied Facebook page; the caption's photographer name `78studio` stays unlinked because no account handle was verified. Cairo's credit uses matching photographs across two posts from the same Giza shoot, documented in the audit.

The owner directly identified **Claire Kropie** as the Banja koto designer and supplied [her Facebook profile](https://www.facebook.com/claire.kropie.5). This designer credit comes from the owner's confirmation, not from an Instagram caption. The Banja koto photographer remains unknown.

See [PHOTO-CREDITS-AUDIT.md](PHOTO-CREDITS-AUDIT.md) for the evidence for every photo, unresolved credits, and credited Instagram photographs not represented on the site. A matching location alone, a commenter, a friend mention, or a tag on a different outfit was not treated as a photographer attribution. Original photographs, captions, dates, and locations remain as supplied by the owner.

The Mexico City portrait was moved from postcards to “Dressed for the journey.” as the tenth photograph at the owner's request, identifying the outfit as a Charro Suit. The original image bytes are preserved at `assets/culture/charro-suit-mexico.jpg`; the December 2024 date and photographer credit @fotografia_beauty_art (https://www.instagram.com/fotografia_beauty_art/) were retained from the existing postcard metadata. No clothing designer was supplied for this photograph. The caption summarizes the relationship between charrería, community identity, and local craftsmanship documented by UNESCO: https://ich.unesco.org/en/RL/charreria-equestrian-tradition-in-mexico-01108 .

## Owner-selected Instagram additions

The owner initially selected ten images from eight Instagram posts, then selected nine more postcards on September 13, 2026. The exact carousel selections, local asset names, and credits are recorded in [PHOTO-CREDITS-AUDIT.md](PHOTO-CREDITS-AUDIT.md). The image bytes were exported from the rendered Instagram pages without recompression and copied into the existing asset folders. The site loads these local files, not Instagram image URLs.

The Agbada caption paraphrases the owner's post about the garment's association with Yoruba culture and its use for celebrations and formal occasions. Following the owner's correction, its clothing credit is @threadking_studios and its photographer remains @willens__; @chidi_sunday1 was removed from this photograph's displayed clothing credits. Both selected Rio photos credit @soumarianamonteiro, and the patchwork jacket also credits @hip_hop_cargo. The selected Hawaii image tags @hawaii_daytour; a second post from the same pink-shirt coastal shoot explicitly credits that account as photographer. Copenhagen, Lisbon, and Madrid had no caption credit. Publication dates were not used as shoot dates.

The three original Chicago portraits are credited to @photorsh and replace the opening section in Body Positive. Eight later owner-supplied photographs expand Chicago to six images, the second section to five, and Baltimore to six, bringing the visible collection to 29 photographs. The owner confirmed September 2025 for Chicago and renamed the second section “Atlanta, Georgia.” The new images retain the existing session credits and are copied without recompression; their exact file mapping is in `PHOTO-CREDITS-AUDIT.md`. The removed opening portrait remains as an unused original asset; it is no longer referenced by the gallery configuration.

The nine additional postcards show Santiago, Panama City, Marrakech, Tokyo, Salvador, Johannesburg, Taipei, Barcelona, and Amsterdam in the owner's supplied configuration order. The exact selected carousel images were inspected in the owner's signed-in Instagram session; the two links without a carousel index each contain one image. All nine locally bundled images are 1440 × 1440 and retain their square framing. Tokyo's caption explicitly dates the photograph to April 2024; the other new date fields remain blank because publication dates do not establish shoot dates.

The new captions credit @lola_photo_art for Santiago, @nkandayatu for the Marrakech clothing, @tyme.media for Johannesburg, and @whosyourbrad for Barcelona photography. Barcelona also preserves the explicit barber credit @max_classic_22. Taipei's caption names `mason.tpe.photographer` without a link, so the displayed photographer credit is @mason.tpe.photographer without a guessed profile URL. Panama City, Tokyo, Salvador, and Amsterdam had no caption credits. The selected Salvador photograph shows a black graphic T-shirt; the credits from the separately reviewed white-robe shoot were not transferred to it.

The owner directly supplied `C:\Users\JiaJie Ye\OneDrive\2024\Photoshoot\0524 at Shanghai\selected\DSC02858.JPG` and identified the location as Shanghai. Its original bytes are preserved at `assets/postcards/shanghai.jpg`. EXIF `DateTimeOriginal` records May 24, 2024 at 11:00:26 with offset +08:00, supporting the displayed date May 2024. The stored image is 6000 × 4000 with EXIF orientation 8; configuration and HTML use the upright display dimensions, 4000 × 6000. No photographer credit was supplied.

The postcard and clothing configurations and static HTML fallbacks retain editorial/source order. At the owner's request, both live collections shuffle once per page load, with each photo viewer following its displayed collection. Clothing photos are grouped into complete three-column desktop rows before shuffling: each wide photograph is paired with a single-column photograph, and the remaining single-column photographs form rows of three. Incomplete rows remain at the end. Mobile retains its two-column layout and the same photo order. Other photo collections retain their existing order.

## Owner-supplied Egypt clothing photograph

The owner supplied `ChatGPT Image Sep 27, 2026, 11_59_58 AM.jpg` on September 27, 2026 for “Dressed for the journey.” Its original 2048 × 1430 JPEG bytes are preserved at `assets/culture/galabeya-egypt.jpg`. The photograph was added as the twelfth clothing image, with the full landscape framing, the location Giza, Egypt, and matching content in the shared viewer and HTML fallback. No shoot date or photographer credit was supplied.

The garment is labeled **Galabeya**, with **جلابية** inline in the caption following the existing local-name style. [Reading Museum](https://collections.readingmuseum.org.uk/pdfs/G149A.pdf) describes the Egyptian galabeya as a long, loose robe with sleeves; [The Zay Initiative’s Egyptian men’s robe record](https://thezay.org/product/30756) documents the garment, while its [Arabic Egyptian collection record](https://thezay.org/product/21528?lang=ar) supports the spelling جلابية. The brief introduction describes the general clothing tradition without claiming a fabric, maker, or regional subtype.

The owner subsequently approved this wider context: “The Galabeya (جلابية in Arabic) is a long, loose robe worn in Egypt and beyond, among the diverse robe traditions across Africa and the Middle East, where names and styles vary by region.” [Khalifa House Museum](https://www.sslh.info/en/posts/the-jibba) documents a Sudanese jalabiya variant; [Paul Thissen’s UC Berkeley fieldwork in Chad](https://escholarship.org/uc/item/4mp5j8qg), printed page 57, records a Chadian host wearing a jalabiya in N’Djamena. The Zay Initiative record above documents related regional robe terms and differences. [Powerhouse Museum’s Nigerian robe record](https://collection.powerhouse.com.au/object/198484) provides context for West African boubou/agbada traditions, which the caption does not equate with the galabeya.

## Guinean grand boubou photographed in Brussels, Belgium

The owner supplied the portrait and caption for “Dressed for the journey” and identified the garment as Guinean and the location as Brussels, Belgium. [Le Robert](https://dictionnaire.lerobert.com/en/definition/boubou) gives examples of the French name *le grand boubou*. The original 2048 × 3072 JPEG is preserved at `assets/culture/grand-boubou-belgium.jpg`.

## Owner-supplied Bali, bath and Dubai media

The owner supplied four Bali photographs, a Bali pool video, a bath photograph, and a Dubai beach portrait. The Dubai image also arrived as a clipboard attachment with identical bytes; it is included once in Postcards. The remaining media are in the separate NSFW collection, loaded only after viewing consent.

| Supplied filename | Local asset under `public/` |
| --- | --- |
| `dji_mimo_20241001_084904_0_1727743798551_video~2.mp4` | `assets/bodypositive/bali-2024-video.mp4` |
| `dji_mimo_20240930_183858_0_1727693398597_photo.jpg` | `assets/bodypositive/bali-2024-1.jpg` |
| `dji_mimo_20241001_081206_0_1727741596485_photo~2.jpg` | `assets/bodypositive/bali-2024-2.jpg` |
| `dji_mimo_20241001_110130_0_1727751716515_photo.jpg` | `assets/bodypositive/bali-2024-3.jpg` |
| `dji_mimo_20241001_105932_0_1727751718322_photo.jpg` | `assets/bodypositive/bali-2024-4.jpg` |
| `dji_mimo_20241012_205326_0_1728760709328_photo.jpg` | `assets/bodypositive/bath-2024-1.jpg` |
| `snapedit_1728905892157.jpg` (also supplied as `codex-clipboard-30bcd6cd-6e1e-40e1-bcd3-b219ef18ab6f.png`) | `assets/postcards/dubai.png` |

All six unique photographs preserve the original file bytes, verified by SHA-256 comparison. The Dubai original has PNG file data despite its `.jpg` source filename, so the bundled file uses `.png`. The SnapEdit watermark is preserved. Bali photo capture dates span September 30–October 1, 2024; the bath photograph records October 12, 2024. The Bali and Dubai locations come from the owner's supplied folder names. Dubai's October 2024 date comes from its `2024/Photoshoot/1004 at Dubai` folder, not from EXIF. The bath location is unknown and its group is labeled “In the bath.” No photographer credits were supplied for these additions.

The 13.25-second source video uses HEVC with rotation metadata. Its web copy uses H.264 video and AAC audio in an MP4, keeps the upright 1080 × 1920 framing, and places the MP4 metadata at the start for playback. It is 24,129,962 bytes, compared with the 48,817,491-byte source. The 720 × 1280 poster at `assets/bodypositive/bali-2024-video-poster.jpg` is extracted at 0.5 seconds from the web copy. The original video file is unchanged.

## Owner-supplied postcards — October 2, 2026

The owner supplied eight originals, the destination for each, and four photographer accounts. They are appended to the Postcards configuration and HTML fallback in the following order; the live collection retains its existing per-visit shuffle. All eight local files preserve the supplied original bytes, verified by SHA-256 comparison, with their original dimensions and orientation.

| # | Supplied filename | Local asset under `public/` | Location | Photographer |
| --- | --- | --- | --- | --- |
| 1 | `DSC03245.jpg` | `assets/postcards/london.jpg` | London, United Kingdom | [@shane_kchung](https://www.instagram.com/shane_kchung/) |
| 2 | `JJ-242.jpg` | `assets/postcards/dublin.jpg` | Dublin, Ireland | [@fabricejolivetphotography](https://www.instagram.com/fabricejolivetphotography/) |
| 3 | `IMG-20220530-WA0016.jpg` | `assets/postcards/miami.jpg` | Miami, Florida | Not supplied |
| 4 | `F6A21EF7-E383-4C23-88C4-F4B12E389D8C.jpeg` | `assets/postcards/brooklyn.jpg` | Brooklyn, New York | [@iamchadbailey](https://www.instagram.com/iamchadbailey/) |
| 5 | `Copy of 8.jpg` | `assets/postcards/san-francisco.jpg` | San Francisco, California | [@sanfrancisco.photo](https://www.instagram.com/sanfrancisco.photo/) |
| 6 | `-+(5).jpg` | `assets/postcards/machu-picchu.jpg` | Machu Picchu, Peru | Explicitly no photographer credit |
| 7 | `-+(19).jpg` | `assets/postcards/bogota.jpg` | Bogotá, Colombia | Not supplied |
| 8 | `PXL_20231028_005048275.NIGHT (1).jpg` | `assets/postcards/joshua-tree.jpg` | Joshua Tree, California | Not supplied |

These photographer credits come directly from the owner; they were not inferred from Instagram posts or transferred from other sessions. Credits appear on postcard cards, in the shared viewer, and in the static HTML fallback. The six landscape photographs use the existing wide postcard layout.

EXIF capture timestamps support April 2022 for London (April 23) and Dublin (April 30), September 2023 for Machu Picchu (September 24) and Bogotá (September 30), and October 2023 for Joshua Tree (October 27). Miami has no capture timestamp; its May 2022 date is supported by the supplied `2022/Photoshoot/0528 at Miami` folder. Brooklyn's EXIF timestamp is invalid (`2022:11:13 23:14:78`) and conflicts with the `2022/Photoshoot/1031 at DUMBO` folder. San Francisco's EXIF says December 13, 2018, conflicting with the `2021/Photoshoots/0618 at San Francisco` folder. Both conflicting date fields stay blank pending owner clarification. None of these embedded timestamps overrides the owner's location or credit identifications.


## Original replacements — October 2, 2026

The owner requested exact matches for the Instagram-derived images in the 2022–2026 photo library. Matching was limited by location folder names, followed by image comparison and visual confirmation of the exact pose and scene. Eighteen of the nineteen Instagram-derived photographs were matched: fourteen postcards, the Lagos Agbada portrait, and three Chicago portraits. The Rio replacements use the high-resolution folder rather than its web-size duplicates.

Seventeen replacements preserve the source bytes, verified by SHA-256. Amsterdam uses a JPEG web copy at quality 95 with 4:4:4 chroma, retaining all 9504 × 6336 pixels and the full frame; the 41,640,944-byte source is unchanged in OneDrive, and its web copy is 23,276,572 bytes. No image was cropped or upscaled. Dimensions, local references, landscape layout, full-frame postcard cards, viewers, and homepage HTML fallbacks were updated. Existing dates and credits were retained, including where folder names differ from previously confirmed dates.

| Website photo | Original in OneDrive | Full display dimensions |
| --- | --- | --- |
| agbada-lagos | `2026/Photoshoots/0814 at Lagos/Willens9619 copy.jpg` | 4480 × 6720 |
| rio-patchwork-jacket | `2025/Photoshoots/0104 at Rio de Janeiro/high resolution/JiaJie-8.jpg` | 3624 × 5436 |
| rio-beach | `2025/Photoshoots/0104 at Rio de Janeiro/high resolution/JiaJie-12.jpg` | 5472 × 3648 |
| copenhagen | `2024/Photoshoot/0824 at Copenhagen/dji_mimo_20240824_100744_0_1724486880421_photo~2.jpg` | 3840 × 2160 |
| lisbon | `2024/Photoshoot/0410 at Lisbon/Lisbon Memories-23.JPG` | 5472 × 3648 |
| madrid | `2022/Photoshoot/0923 at Madrid/JIA JIE-15.jpg` | 6016 × 4016 |
| santiago | `2025/Photoshoots/0114 at Santiago/LLA_0137.jpg` | 4000 × 6000 |
| panama-city | `2025/Photoshoots/0101 at Panama City/dji_mimo_20250101_135748_0_1735873394778_photo.jpg` | 3840 × 2160 |
| marrakech | `2025/Photoshoots/0513 at Marrakech/DSC09943.jpg` | 4000 × 6000 |
| tokyo | `2024/Photoshoot/0529 at Tokyo/JiaJie_048.jpg` | 3351 × 5026 |
| salvador | `2025/Photoshoots/0108 at Salvador/IMG_9833.jpg` | 3648 × 5472 |
| johannesburg | `2024/Photoshoot/1123 at Johannesburg/IMG_5477.jpg` | 3456 × 5184 |
| taipei | `2024/Photoshoot/0917 at Taipei/DSC04033.jpg` | 4000 × 6000 |
| barcelona | `2023/Photoshoot/1117 at Barcelona/0P3A7988.JPG` | 4480 × 6720 |
| amsterdam | `2023/Photoshoot/1122 at Amsterdam/DSC02961.jpg` | 9504 × 6336 |
| chicago-1 | `2025/Photoshoots/1025 at Chicago/RSH_JJ_10.jpg` | 2025 × 2700 |
| chicago-2 | `2025/Photoshoots/1025 at Chicago/RSH_JJ_9.jpg` | 2025 × 2700 |
| chicago-3 | `2025/Photoshoots/1025 at Chicago/RSH_JJ_7B.jpg` | 2025 × 2700 |

The Hawaii original was not found in the specified years; its existing photo remains while the owner identifies its folder. The original-file mapping and source/site hashes are recorded in `docs/photo-originals.json`. Existing Instagram source links remain as selection and credit evidence.
