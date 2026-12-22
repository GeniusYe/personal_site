# Agent instructions

## Local review and pull requests

For every change to this repository, including documentation and tooling, follow this workflow.

1. Start a local preview from the repository root with `python -m http.server 8318 --bind 127.0.0.1 --directory public` or reuse a running preview of the same worktree. Use the installed Python 3 executable if `python` is unavailable. If the port is busy, choose a free one. Verify the latest changes, leave the server running and give the user a direct local link to review.
2. Always submit the changes in a pull request. Open a draft by default or update the existing PR for this work. Share the PR link with the user.
3. Leave the PR open for review. Merge only when the user explicitly asks to merge that specific PR. Approval of the design, a request to submit a PR or permission to merge a previous PR does not authorize a merge. Keep auto-merge off.

## Screenshots in every PR

Embed at least one current screenshot directly in the PR description using Markdown image syntax and a URL GitHub can render. Capture the finished result after the final edits and show the affected area clearly. For documentation or tooling changes, capture the rendered documentation or the relevant local preview. Refresh the images when the result changes and verify that the images load. Screenshots shared only in chat, file links or PR comments do not satisfy this requirement.

## Travel globe

The globe uses a local snapshot of [JiaJie’s BeenEverywhere visits](https://beeneverywhere.net/query-visits/GeniusYe). Visit points drive the heatmap. Each region’s fill comes from its own `visited` flag, so a glowing point can appear over an incorrectly shaded region.

1. For a refresh, run `python tools/prepare_travel_globe.py` from the repository root with internet access. It generates `visits.geojson` and `countries.geojson` in `public/assets/globe/`, records the snapshot in `docs/travel-globe-source.json`, and downloads the pinned MapLibre files. The displayed travel count and date are maintained separately.
2. The generator matches Natural Earth’s `ISO_A2_EH` or `ISO_A2` against BeenEverywhere’s `stats.unp` keys. When the code is `-99`, it uses `VISIT_CODE_FALLBACKS` keyed by `ADM0_A3`. Preserve **Northern Cyprus (`CYN` → `XC`)** and **Kosovo (`KOS` → `XK`)**. Cyprus uses `CY` independently of `XC`.
3. Compare `visitedCountryCodes` in the snapshot with the codes marked `visited` in `countries.geojson`. Investigate differences against the source. Some small territories lack a separate polygon at 1:50 million scale. Fix mapping errors in the generator and regenerate the data. Hand edits to GeoJSON disappear on refresh. Check that `pointCount` matches the number of features in `visits.geojson`.
4. Run `node tests/travel-globe.browser.cjs` with Playwright and Chromium or set `BROWSER_CHANNEL=msedge` for Edge. It checks the rendered Northern Cyprus and Cyprus regions separately on desktop and mobile. Zoom in on the affected area in the local preview before submitting.

## The Baddie Uncle Show

For episode updates, follow the [episode skill](.agents/skills/add-baddie-uncle-episode/SKILL.md).
