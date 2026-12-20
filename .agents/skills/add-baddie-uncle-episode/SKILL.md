---
name: add-baddie-uncle-episode
description: Add or correct a released episode of The Baddie Uncle Show with CJ Bomberr on JiaJie’s site, including the guest credit and YouTube link.
---

# Add an episode

1. Confirm the title, guest spelling and full episode URL against the user’s source or the [official channel](https://www.youtube.com/@TheBaddieUncleShowwithCJBomber). Check the YouTube video ID for duplicates. Skip teasers, Shorts and unreleased placeholders.
2. Edit `podcast.videos` in `public/site-config.js`. Keep the show preview first and the episodes in release order. Copy an episode object, filling in `title`, `subtitle` (usually `with Guest Name`) and `url` (the canonical YouTube watch URL). Record the source in `SOURCES.md`.
3. The dialog renders every entry in order. The planned ten episodes are in addition to the preview. No counter or separate HTML list needs updating. Preserve JiaJie’s executive producer credit as The Genius Ye and the separate `project` entry for Boys Like Us.
4. Follow [AGENTS.md](../../../AGENTS.md) for local review and the PR. Open `/?project=the-baddie-uncle-show#screen` on desktop and mobile. Verify the new row is reachable, opens the correct video in a new tab, and appears in the PR screenshot. Run `node tests/photo-layout.browser.cjs` with Playwright and Chromium available. The suite also checks a full season.
