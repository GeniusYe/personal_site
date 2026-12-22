// Requires Playwright. Set BROWSER_CHANNEL=msedge to use an installed Edge browser.
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const http = require("node:http");
const path = require("node:path");
const { chromium } = require("playwright");

const publicDir = path.resolve(__dirname, "../public");
const mime = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".jpg": "image/jpeg", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".ico": "image/x-icon" };
const server = http.createServer(async (request, response) => {
  const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  const file = path.resolve(publicDir, "." + (pathname === "/" ? "/index.html" : pathname));
  if (path.relative(publicDir, file).startsWith("..")) { response.writeHead(403).end(); return; }
  try {
    const content = await fs.readFile(file);
    if (file.endsWith(".html")) {
      const headers = await fs.readFile(path.join(publicDir, "_headers"), "utf8");
      response.setHeader("Content-Security-Policy", headers.match(/Content-Security-Policy: (.+)/)[1]);
    }
    response.writeHead(200, { "Content-Type": mime[path.extname(file)] || "application/octet-stream" }).end(content);
  } catch { response.writeHead(404).end(); }
});

async function inspect(page, selector) {
  return page.locator(selector).evaluateAll(cards => {
    const grid = cards[0]?.parentElement;
    const gridRect = grid?.getBoundingClientRect();
    const gapValue = grid ? getComputedStyle(grid).columnGap : "0px";
    const gap = parseFloat(gapValue) * (gapValue.endsWith("%") ? gridRect.width / 100 : 1);
    const rows = [];
    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      // Measure the grid position independently of the scroll reveal transform.
      const top = card.offsetTop;
      let row = rows.find(row => row.top === top);
      if (!row) { row = { top, cards: [], span: 0 }; rows.push(row); }
      const wide = card.matches(".postcard-wide,.culture-card-wide") ||
        (card.matches(".body-portrait") && card.style.getPropertyValue("--photo-columns") === "4");
      const style = getComputedStyle(card);
      const span = [style.gridColumnStart, style.gridColumnEnd].find(value => value.startsWith("span "));
      row.span += Number(span?.slice(5));
      const frame = card.querySelector(".image-frame, .body-portrait-button");
      row.cards.push({ wide, width: rect.width, left: rect.left - gridRect.left, frameHeight: frame?.offsetHeight });
    }
    return { rows, gridWidth: gridRect?.width, gap, count: cards.length, unique: new Set(cards.map(card => card.querySelector("img").getAttribute("src"))).size, overflow: document.documentElement.scrollWidth > innerWidth };
  });
}

function assertDesktopRows(state, widths = state.rows.map(() => 4)) {
  const pitch = (state.gridWidth + state.gap) / 4;
  const frameHeight = (pitch - state.gap) * 7 / 5;
  assert(!state.overflow);
  assert.deepEqual(state.rows.map(row => row.span / 2), widths);
  for (const row of state.rows) {
    let column = (4 - row.span / 2) / 2;
    for (const card of row.cards) {
      const size = card.wide ? 2 : 1;
      assert(Math.abs(card.frameHeight - frameHeight) < 1, "all portrait and landscape photos align");
      assert(Math.abs(card.width - (size * pitch - state.gap)) < 1, "each card has the right span");
      assert(Math.abs(card.left - column * pitch) < 1, "rows are centered and have no internal holes");
      column += size;
    }
  }
}

function assertTwoColumnRows(state, unpaired = 0) {
  for (const [index, row] of state.rows.entries()) {
    if (row.cards.some(card => card.wide)) {
      assert.equal(row.cards.length, 1, "a wide card has its own row");
      assert.equal(row.span, 2);
    } else {
      const expected = index === state.rows.length - 1 ? 2 - unpaired : 2;
      assert.equal(row.cards.length, expected, "narrow cards share a row whenever a pair is available");
      assert.equal(row.span, expected);
    }
  }
}

async function assertBehindTheScenes(page) {
  assert.equal(await page.locator("#show-gallery").getAttribute("aria-pressed"), "true");
  assert.equal(await page.locator("#show-trailer").getAttribute("aria-pressed"), "false");
  assert(await page.locator("#gallery-image").isVisible());
  assert(await page.locator("#project-viewing").isHidden());
  assert.equal(await page.locator("#project-player iframe").count(), 0);
}

async function checkSessionLayout(browser, origin) {
  // Exercise the ordered gallery with placeholder images only.
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const examples = [
    { pattern: "11111", widths: [3, 2] },
    { pattern: "111111", widths: [3, 3] },
    { pattern: "11122", widths: [3, 4] },
    { pattern: "11222", widths: [4, 4] },
    { pattern: "2", widths: [2] }
  ];
  const data = {
    groups: examples.map(({ pattern }) => ({ id: pattern })),
    photos: examples.flatMap(({ pattern }) => Array.from(pattern, (size, i) => ({
      group: pattern, title: `${pattern}-${i}`, src: `assets/favicon.svg?sample=${pattern}-${i}`,
      width: size === "2" ? 600 : 300, height: 400
    })))
  };
  await page.route("**/bodypositive-data.js", route => route.fulfill({
    contentType: "text/javascript", body: "window.JIAJIE_BODY_PHOTOS = " + JSON.stringify(data)
  }));
  await page.route("**/assets/bodypositive/**", route => route.abort());
  await page.goto(origin + "/bodypositive.html");
  assert.equal(await page.locator(".body-portrait").count(), 0);
  await page.locator("#consent-approve").click();
  await page.locator(".body-portrait").first().waitFor();
  for (const [index, { widths }] of examples.entries()) {
    assertDesktopRows(await inspect(page, `#shoot-${index} .body-portrait`), widths);
  }
  assert.deepEqual(await page.locator(".body-portrait img").evaluateAll(images => images.map(img => img.src)),
    data.photos.map(photo => new URL(photo.src, origin).href));
  await page.setViewportSize({ width: 390, height: 844 });
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.close();
  console.log("PASS session order, centered short rows and full mixed rows with placeholder images");
}

async function checkPhotoPreviews(browser, origin, deviceScaleFactor, javaScriptEnabled = true) {
  const page = await browser.newPage({
    viewport: { width: deviceScaleFactor === 1 ? 1440 : 390, height: 900 },
    deviceScaleFactor, javaScriptEnabled, reducedMotion: "reduce"
  });
  const requests = [];
  page.on("request", request => {
    const url = new URL(request.url());
    if (/^\/assets\/(postcards|culture)\//.test(url.pathname)) requests.push(url.pathname);
  });
  await page.goto(origin + "/#hello");
  const images = page.locator(".culture-image img, .postcard-image img");
  assert.equal(await images.count(), 45);
  const cards = await images.evaluateAll(nodes => Promise.all(nodes.map(async img => {
    img.loading = "eager";
    await img.decode();
    const wide = img.closest(".culture-card-wide, .postcard-wide");
    return {
      preview: new URL(img.currentSrc).pathname, original: img.closest("a").pathname,
      ratio: img.offsetWidth / img.offsetHeight, expected: wide ? 3 / 2 : 5 / 7,
      fit: getComputedStyle(img).objectFit
    };
  })));
  assert.equal(new Set(cards.map(card => card.preview)).size, 45);
  for (const card of cards) {
    const suffix = deviceScaleFactor === 1 ? ".webp" : "-2x.webp";
    assert.equal(card.preview, card.original.replace(/\/([^/]+?)(?:-original)?\.(jpg|png)$/, "/previews/$1" + suffix));
    assert(Math.abs(card.ratio - card.expected) < 0.01);
    assert.equal(card.fit, "cover");
  }
  assert(requests.every(url => url.endsWith(".webp")), "browsing the grids never requests an original");
  if (javaScriptEnabled) {
    // Hold the large file so the viewer has to show the cached WebP first.
    const card = cards.find(item => item.original.endsWith("/cairo.jpg"));
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    await page.route(origin + card.original, async route => { await gate; await route.continue(); });
    try {
      await page.locator('a[href$="/cairo.jpg"].postcard-open').evaluate(link => link.click());
      const preview = page.locator("#gallery-preview");
      await preview.evaluate(img => img.decode());
      assert.equal(await preview.evaluate(img => new URL(img.currentSrc).pathname), card.preview);
      assert.equal(await page.locator("#gallery-original").evaluate(link => link.pathname), card.original);
    } finally { release(); }
    const original = page.locator("#gallery-image");
    await original.evaluate(img => img.decode());
    await page.locator("#gallery-preview").waitFor({ state: "detached" });
    assert.equal(await original.evaluate(img => new URL(img.currentSrc).pathname), card.original);
    assert.equal(await original.evaluate(img => getComputedStyle(img).objectFit), "contain");
  }
  await page.close();
  console.log(`PASS ${deviceScaleFactor}x gallery crops and WebP previews (JavaScript ${javaScriptEnabled})`);
}

async function checkHomepage(browser, origin, width, height) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
  const errors = [];
  const galleryRequests = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.route("**/*", route => {
    const url = route.request().url();
    if (/bodypositive-data|assets\/bodypositive/.test(url)) galleryRequests.push(url);
    return url.startsWith(origin + "/") ? route.continue() : route.abort();
  });
  await page.goto(origin);
  assert.equal(await page.locator("iframe").count(), 0);
  assert(await page.locator(".story-link").evaluate(node => node.getBoundingClientRect().bottom <= innerHeight));
  assert.equal(await page.locator("#home img").count(), 1);
  assert.equal(await page.locator("#home button").count(), 0);
  assert.equal(await page.locator("#profile-location").textContent(), "New York");
  const portrait = page.locator("#portrait");
  await portrait.evaluate(img => img.decode());
  await page.locator("#view-portrait").click();
  assert.equal(await page.locator("#gallery-image").getAttribute("src"), await portrait.getAttribute("src"));
  assert(await page.locator("#gallery-credit").isVisible());
  assert(await page.locator(".gallery-controls").isHidden());
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => document.activeElement.id === "view-portrait");
  const scrollBehavior = () => page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior);
  assert.equal(await scrollBehavior(), "auto");
  await page.locator(".story-link").click();
  assert.equal(await page.locator("#story details, #profile-bio, #story img").count(), 0);
  assert.equal(await page.locator("#story-title").innerText(), "A few chapters.\nStill unfolding.");
  assert(await page.locator("#story-timeline").isVisible());
  assert.doesNotMatch(await page.locator("#story-timeline").textContent(), /Television/);
  assert(await page.locator("#story-timeline li").last().isVisible());

  const song = page.locator("#featured .music-card").first();
  await song.click();
  const player = page.locator("#soundcloud-slot iframe");
  assert.equal(new URL(await player.getAttribute("src")).searchParams.get("auto_play"), "false");
  await page.keyboard.press("Escape");
  await player.waitFor({ state: "detached" });
  await page.waitForFunction(() => document.activeElement.matches(".music-card"));

  await page.emulateMedia({ reducedMotion: "no-preference" });
  assert.equal(await scrollBehavior(), "smooth");
  const menu = page.locator(".menu-toggle");
  if (await menu.isVisible()) {
    await menu.click();
    await page.keyboard.press("Escape");
    assert(await page.locator("#chapters").isHidden());
    await menu.click();
  }
  await page.locator('#chapters a[href="#hello"]').click();
  await page.locator('#chapters a[href="#hello"][aria-current="location"]').waitFor({ state: "attached" });
  assert(await page.locator("#instagram-link").evaluate(link => link.getBoundingClientRect().bottom <= innerHeight));
  assert.equal(await page.locator(".postcard").count(), 32);
  if (await menu.isVisible()) assert(await page.locator("#chapters").isHidden());
  await page.locator("#body-positive-link").click();
  assert(await page.locator("#body-consent-dialog").isVisible());
  await page.locator("#consent-cancel").click();
  await page.goto(origin + "/bodypositive.html");
  assert(await page.locator("#body-consent-dialog").isVisible());
  assert.deepEqual(galleryRequests, []);
  assert.deepEqual(errors, []);
  await page.close();
  console.log(`PASS ${width}×${height}: portraits, song, timeline, navigation and gallery warning`);
}

(async () => {
  await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_CHANNEL ? { channel: process.env.BROWSER_CHANNEL } : {}) });
  try {
    await checkSessionLayout(browser, origin);
    await checkPhotoPreviews(browser, origin, 1);
    await checkPhotoPreviews(browser, origin, 2);
    await checkPhotoPreviews(browser, origin, 1, false);
    for (const [width, height] of [[1440, 900], [390, 844], [667, 375], [320, 568]]) {
      await checkHomepage(browser, origin, width, height);
    }
    for (const width of [1440, 950, 768, 701, 700, 390, 320]) {
      const page = await browser.newPage({ viewport: { width, height: 950 } });
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      await page.route("**/*", route => route.request().url().startsWith(origin + "/") ? route.continue() : route.abort());
      // Check every intermediate load before the automatic observer can add more.
      await page.addInitScript(() => { delete window.IntersectionObserver; });
      for (let reload = 0; reload < (width === 1440 ? 5 : 1); reload++) {
        await page.goto(origin);
        const culture = await inspect(page, ".culture-card");
        assert.equal(culture.count, 13);
        assert.equal(culture.unique, culture.count);
        if (width > 700) assertDesktopRows(culture, [4, 4, 4, 4]);
        else assertTwoColumnRows(culture);
        while (true) {
          const state = await inspect(page, ".postcard");
          assert.equal(state.count, state.unique);
          assert(!state.overflow);
          if (width > 700) assertDesktopRows(state);
          else assertTwoColumnRows(state);
          if (await page.locator("#travel-sentinel").isHidden()) {
            assert.equal(state.count, 32);
            if (width > 700) assert.equal(state.rows.length, 11);
            break;
          }
          await page.locator("#load-more-photos").evaluate(button => button.click());
        }
      }
      const shows = await inspect(page, ".show-cards .project-card");
      assert.equal(shows.unique, 2);
      assert.equal(shows.rows.length, width > 700 ? 1 : 2);
      assert.equal(await page.locator("#project-card-title").textContent(), "Boys Like Us Season 2");
      assert.equal(await page.locator("#project-role").textContent(), "Executive producer & actor");

      // Intercept the player request so the test exercises the site's frame policy offline.
      const player = page.locator("#project-player iframe");
      assert.equal(await player.count(), 0);
      await page.locator("#project-card").click();
      await assertBehindTheScenes(page);
      assert.equal(await page.locator("#detail-role").textContent(), await page.locator("#project-role").textContent());
      const request = page.waitForRequest("https://www.youtube-nocookie.com/embed/*");
      await page.locator("#show-trailer").click();
      const embedURL = new URL((await request).url());
      assert.equal(embedURL.pathname, "/embed/-yGda60pDgk");
      assert(!embedURL.searchParams.has("list"));
      assert.notEqual(embedURL.searchParams.get("autoplay"), "1");
      const controls = page.locator("#project-switch");
      assert.deepEqual(await controls.locator(":scope > *").evaluateAll(items => items.map(item => item.id)),
        ["show-gallery", "show-trailer", "project-watch"]);
      const playlist = controls.getByRole("link", { name: /YouTube playlist/ });
      assert.equal(await playlist.getAttribute("href"), "https://www.youtube.com/playlist?list=PLHIxE_LvN0gA");
      assert.equal(await playlist.getAttribute("target"), "_blank");
      assert.equal(await playlist.getAttribute("aria-pressed"), null);
      assert(await controls.evaluate(group => group.scrollWidth <= group.clientWidth));
      // Measure the iframe viewport independently of the dialog's opening animation.
      assert(await player.evaluate(frame => frame.clientWidth >= 200 && frame.clientHeight >= 200));
      assert(await page.locator("#gallery-dialog").evaluate(dialog => dialog.scrollWidth <= dialog.clientWidth));
      assert(await page.locator("#gallery-media").isHidden());
      await page.locator("#show-gallery").click();
      await assertBehindTheScenes(page);
      assert(await playlist.isVisible());
      await page.keyboard.press("ArrowLeft");
      assert(await page.locator("#gallery-video").isVisible());
      await page.locator("#show-trailer").click();
      assert.equal(await page.locator("#gallery-video").getAttribute("src"), null);
      assert.equal(await player.count(), 1);
      await page.keyboard.press("Escape");
      await player.waitFor({ state: "detached" });

      // The second show has its own credits and external interviews, separate from the series player.
      const podcast = page.locator("#podcast-card");
      const details = page.locator("#podcast-dialog");
      assert.equal(await podcast.locator(".project-role").textContent(), "Executive producer");
      await podcast.locator("img").evaluate(img => img.decode());
      await podcast.click();
      assert.equal(new URL(page.url()).searchParams.get("project"), "the-baddie-uncle-show");
      assert(await details.isVisible());
      assert(await details.evaluate(dialog => dialog.scrollWidth <= dialog.clientWidth));
      assert.equal(await page.locator("#podcast-title").textContent(), await podcast.locator(".project-card-title").textContent());
      assert.equal(await page.locator("#podcast-role").textContent(), await podcast.locator(".project-role").textContent());
      assert.equal(await page.locator("#podcast-credit").textContent(), "The Genius Ye");
      assert.equal(await page.locator("#podcast-flyer").getAttribute("href"), "https://www.instagram.com/p/Dgx7opUolmD/");
      await page.locator("#podcast-flyer img").evaluate(img => img.decode());
      const episodeLinks = page.locator("#podcast-videos a");
      const videos = await page.evaluate(() => window.JIAJIE_SITE.podcast.videos);
      assert.equal(videos[0].title, "Show preview");
      assert.equal(new Set(videos.map(video => new URL(video.url).searchParams.get("v"))).size, videos.length);
      assert.deepEqual(await episodeLinks.evaluateAll(links => links.map(link => link.href)), videos.map(video => video.url));
      assert(await details.locator("a").evaluateAll(links => links.every(link => link.target === "_blank" && link.protocol === "https:")));
      assert.equal(await player.count(), 0);
      await page.keyboard.press("Escape");
      await page.waitForFunction(() => document.activeElement.id === "podcast-card" && !new URL(location.href).searchParams.has("project"));

      // Keyboard navigation and wraparound must follow the visible card order.
      const titles = await page.locator(".postcard-caption strong").allTextContents();
      await page.locator(".postcard-open").first().evaluate(link => link.click());
      assert(await page.locator("#project-switch").isHidden());
      assert.equal(await player.count(), 0);
      for (const title of titles) {
        assert.equal(await page.locator("#gallery-photo-title").textContent(), title);
        await page.keyboard.press("ArrowRight");
      }
      assert.equal(await page.locator("#gallery-photo-title").textContent(), titles[0]);
      await page.keyboard.press("Escape");
      assert.equal(await page.locator("#gallery-dialog").isVisible(), false);
      if (width === 1440 || width === 320) {
        // Exercise a preview plus ten interviews without adding unreleased episodes to the site.
        const season = Array.from({ length: 10 }, (_, i) => ({
          title: `Episode ${i + 1} with a title long enough to wrap on a phone`,
          subtitle: `with Guest ${i + 1}`,
          url: `https://www.youtube.com/watch?v=testEpisode${i + 1}`
        }));
        const config = await fs.readFile(path.join(publicDir, "site-config.js"), "utf8");
        await page.route("**/site-config.js*", route => route.fulfill({
          contentType: "text/javascript",
          body: config + "\nwindow.JIAJIE_SITE.podcast.videos = " + JSON.stringify([videos[0], ...season]) + ";"
        }));
        await page.goto(origin + "/?project=the-baddie-uncle-show#screen");
        assert(await details.isVisible());
        assert(await page.locator("#gallery-dialog").isHidden());
        assert.equal(await episodeLinks.count(), 11);
        assert.equal(await episodeLinks.last().getAttribute("href"), season.at(-1).url);
        await episodeLinks.last().scrollIntoViewIfNeeded();
        assert(await details.evaluate(dialog => {
          const last = dialog.querySelector("#podcast-videos a:last-child").getBoundingClientRect();
          const toolbar = dialog.querySelector(".dialog-toolbar").getBoundingClientRect();
          return dialog.scrollWidth <= dialog.clientWidth && last.top >= toolbar.bottom &&
            last.bottom <= dialog.getBoundingClientRect().bottom;
        }), "episode ten fits below the sticky toolbar after scrolling");
        await page.locator("#close-podcast").click();
        assert(await details.isHidden());
      }
      assert.deepEqual(errors, []);
      console.log(`PASS ${width}px: both shows and their credits, photo layout, all batches, 32 unique postcards, viewer order and wraparound`);
      await page.close();
    }

    // Noon in New York is 18:00 in Lagos on December 23, 2026.
    const dec20 = new Date("2026-12-20T17:00:00Z");
    const cutoff = new Date("2026-12-23T17:00:00Z");
    for (const [timezoneId, width] of [["America/New_York", 1440], ["Africa/Lagos", 320]]) {
      const page = await browser.newPage({ timezoneId, viewport: { width, height: 950 } });
      await page.route("**/*", route => route.request().url().startsWith(origin + "/") ? route.continue() : route.abort());
      await page.clock.install({ time: new Date("2026-12-20T16:59:00Z") });
      await page.clock.pauseAt(dec20);
      const card = page.locator("#project-card");
      const dialog = page.locator("#gallery-dialog");
      async function assertCard(status) {
        assert.equal(await card.locator("#project-status").textContent(), status);
        assert((await card.getAttribute("aria-label")).includes(status));
      }
      async function assertProject(status, date = "December 23, 2026") {
        await assertCard(status);
        assert(await dialog.isVisible());
        assert.equal(await dialog.locator("#gallery-eyebrow").textContent(), status);
        assert.equal(await dialog.locator("#detail-status").textContent(), status);
        assert.equal(await dialog.locator("#detail-release").textContent(), date);
        assert(await page.locator("#show-trailer").isVisible());
        await assertBehindTheScenes(page);
      }
      // Start with the actual homepage widget, before the dialog has ever opened.
      await page.goto(origin + "/#screen");
      assert(await dialog.isHidden());
      assert(await card.locator("#project-status").isVisible());
      await assertCard("Available on Dec 23 2026");
      await card.click();
      await assertProject("Available on Dec 23 2026");
      assert(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth));
      await page.clock.fastForward(cutoff - dec20 - 1);
      await assertProject("Available on Dec 23 2026");
      await page.clock.fastForward(1);
      await assertProject("Out now");
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      await assertCard("Out now");
      await card.click();
      await assertProject("Out now");
      await page.reload();
      await assertProject("Out now");

      // A single schedule change must update both views, even across a UTC date boundary.
      await page.evaluate(() => {
        window.JIAJIE_SITE.project.outNowAt = "2027-07-04T23:30:00-04:00";
        document.dispatchEvent(new Event("visibilitychange"));
      });
      await assertProject("Available on Jul 4 2027", "July 4, 2027");
      await page.close();
      console.log(`PASS ${timezoneId}: homepage and dialog agree before release, at noon, on return, and after a schedule change`);
    }

    const resizePage = await browser.newPage({ viewport: { width: 950, height: 950 } });
    await resizePage.route("**/*", route => route.request().url().startsWith(origin + "/") ? route.continue() : route.abort());
    await resizePage.addInitScript(() => { delete window.IntersectionObserver; });
    await resizePage.goto(origin);
    const cultureLinks = resizePage.locator(".culture-open");
    const postcardLinks = resizePage.locator(".postcard-open");
    const hrefs = links => links.evaluateAll(nodes => nodes.map(link => link.href));
    const desktopCulture = await hrefs(cultureLinks);
    const desktopPostcards = await hrefs(postcardLinks);
    const opener = desktopCulture[0];
    await cultureLinks.first().evaluate(link => link.click());
    await resizePage.setViewportSize({ width: 390, height: 950 });
    await resizePage.waitForFunction(() => !document.querySelector(".culture-card-wide").style.getPropertyValue("--photo-columns"));
    assertTwoColumnRows(await inspect(resizePage, ".culture-card"));
    assertTwoColumnRows(await inspect(resizePage, ".postcard"));
    const resizedPostcards = await hrefs(postcardLinks);
    assert(desktopPostcards.every(href => resizedPostcards.includes(href)), "resize keeps every loaded postcard");
    const mobileCulture = await hrefs(cultureLinks);
    const galleryImage = resizePage.locator("#gallery-image");
    assert.equal(await galleryImage.evaluate(img => img.src), opener);
    await resizePage.keyboard.press("ArrowRight");
    assert.equal(await galleryImage.evaluate(img => img.src), mobileCulture[(mobileCulture.indexOf(opener) + 1) % mobileCulture.length]);
    await resizePage.keyboard.press("Escape");
    await resizePage.waitForFunction(href => document.activeElement.href === href, opener);
    await resizePage.setViewportSize({ width: 950, height: 950 });
    await resizePage.waitForFunction(() => document.querySelector(".culture-card-wide").style.getPropertyValue("--photo-columns") === "4");
    assert.deepEqual(await hrefs(cultureLinks), desktopCulture);
    assertDesktopRows(await inspect(resizePage, ".culture-card"));
    assertDesktopRows(await inspect(resizePage, ".postcard"));
    await resizePage.close();
    console.log("PASS resizing preserves loaded postcards, the open photo, viewer order and focus");

    const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
    await page.goto(origin + "/#postcards");
    for (let attempt = 0; attempt < 20 && await page.locator("#travel-sentinel").isVisible(); attempt++) {
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(100);
      await page.locator("#travel-sentinel").evaluate(node => node.scrollIntoView({ behavior: "instant", block: "end" }));
      await page.waitForTimeout(250);
    }
    assert.equal(await page.locator(".postcard").count(), 32);
    assertDesktopRows(await inspect(page, ".postcard"));
    console.log("PASS automatic scrolling loads all complete rows");
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => server.close());
