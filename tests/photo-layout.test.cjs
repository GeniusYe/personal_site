const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { shuffledPhotoRows, orderedPhotoRows, twoColumnPhotoRows, photoRowPlacements, photoRowEnds, photoBatchEnd } = require("../public/photo-layout.js");

function photos(wide, single) {
  return Array.from({ length: wide + single }, (_, id) => ({ id, wide: id < wide }));
}

function seededRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };
}

const spaces = row => row.reduce((total, photo) => total + (photo.wide ? 2 : 1), 0);

function assertRowPlacements(rows) {
  const placements = photoRowPlacements(rows);
  assert.equal(placements.length, rows.flat().length);
  let offset = 0;
  for (const row of rows) {
    const width = spaces(row);
    assert(width > 0 && width <= 4);
    let start = 1 + (4 - width);
    for (const photo of row) {
      const span = photo.wide ? 4 : 2;
      assert.deepEqual(placements[offset++], { start, span });
      start += span;
    }
  }
}

test("two landscapes, a landscape and two portraits, or four portraits fill a row", () => {
  for (const input of [photos(2, 0), photos(1, 2), photos(0, 4)]) {
    const rows = shuffledPhotoRows(input, seededRandom(1));
    assert.deepEqual(rows.map(spaces), [4]);
    assertRowPlacements(rows);
  }
});

test("five, six and seven portraits finish with balanced rows at normal card widths", () => {
  for (const [count, expected] of [[5, [3, 2]], [6, [3, 3]], [7, [4, 3]], [9, [4, 3, 2]]]) {
    const rows = shuffledPhotoRows(photos(0, count), seededRandom(2));
    assert.deepEqual(rows.map(row => row.length), expected);
    assertRowPlacements(rows);
  }
});

test("mixed tails avoid leaving a single landscape when a pair is possible", () => {
  for (const wide of [1, 2, 3]) {
    const rows = shuffledPhotoRows(photos(wide, 9 - 2 * wide), seededRandom(3));
    assert.deepEqual(rows.map(spaces), [4, 3, 2]);
    assert.equal(rows.at(-1).length, 2);
    assertRowPlacements(rows);
  }
});

test("full rows group photos with similar displayed heights without cropping", () => {
  const input = photos(0, 8).map(photo => ({ ...photo, width: 600, height: photo.id % 2 ? 900 : 600 }));
  for (let seed = 0; seed < 10; seed++) {
    const rows = shuffledPhotoRows(input, seededRandom(seed));
    assert.equal(rows.length, 2);
    for (const row of rows) assert(row.every(photo => photo.height === row[0].height));
  }
});

test("session rows balance the ending without reordering a shoot", () => {
  for (const [pattern, expected] of [["11111", [3, 2]], ["111111", [3, 3]], ["11122", [3, 4]],
    ["11222", [4, 4]], ["1211", [3, 2]], ["2", [2]], ["", []]]) {
    const input = Array.from(pattern, (size, id) => ({ id, wide: size === "2" }));
    const rows = orderedPhotoRows(input);
    assert.deepEqual(rows.flat().map(photo => photo.id), input.map(photo => photo.id));
    assert.deepEqual(rows.map(spaces), expected);
    assertRowPlacements(rows);
  }
});


test("two columns pair narrow photos across wide rows and leave any extra narrow photo at the end", () => {
  const [wide1, wide2, wide3, narrow1, narrow2, narrow3] = photos(3, 3);
  assert.deepEqual(twoColumnPhotoRows([narrow1, wide1, narrow2, wide2, narrow3, wide3]), [
    [narrow1, narrow2], [wide1], [wide2], [wide3], [narrow3]
  ]);
});

test("4,200 seeded layouts use the minimum rows, avoid orphans and preserve every photo", () => {
  for (let wide = 0; wide < 12; wide++) for (let single = 0; single < 35; single++) for (let seed = 0; seed < 10; seed++) {
    const input = photos(wide, single);
    const original = JSON.stringify(input);
    const rows = shuffledPhotoRows(input, seededRandom(seed));
    assert.equal(JSON.stringify(input), original);
    assert.deepEqual(rows.flat().map(photo => photo.id).sort((a, b) => a - b), input.map(photo => photo.id));
    assertRowPlacements(rows);
    assert.equal(rows.length, Math.ceil((2 * wide + single) / 4));
    assert(rows.slice(0, -2).every(row => spaces(row) === 4));
    assert(rows.slice(0, -1).every(row => row.length >= 2));
    if (input.length >= 2 * rows.length) assert(rows.every(row => row.length >= 2));
    if (rows.length >= 2 && single > 0) assert(spaces(rows.at(-2)) - spaces(rows.at(-1)) <= 1);
  }
});

test("the real Style and Postcards collections fill four and eleven rows across shuffles", () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../public/site-config.js"), "utf8"), context);
  const { culture, travel } = context.window.JIAJIE_SITE;
  for (const [collection, count] of [[culture, 4], [travel, 11]]) {
    const orders = new Set();
    for (let seed = 0; seed < 50; seed++) {
      const rows = shuffledPhotoRows(collection.photos, seededRandom(seed));
      const ids = rows.flat().map(photo => photo.id);
      orders.add(ids.join(","));
      assertRowPlacements(rows);
      assert.equal(new Set(ids).size, collection.photos.length);
      assert.equal(rows.length, count);
      assert(rows.every(row => spaces(row) === 4));
    }
    assert(orders.size > 1);
  }
});


test("each initial or subsequent batch ends at a complete row", () => {
  for (let seed = 0; seed < 20; seed++) {
    const rows = shuffledPhotoRows(photos(6, 26), seededRandom(seed));
    const ends = photoRowEnds(rows);
    for (const size of [1, 2, 3, 5, 100, 200, 0, -1, undefined, "3"]) {
      let rendered = 0;
      while (rendered < 32) {
        const end = photoBatchEnd(ends, rendered, size);
        assert(ends.includes(end));
        assert(end > rendered && end <= 32);
        rendered = end;
      }
      assert.equal(rendered, 32);
      assert.equal(photoBatchEnd(ends, rendered, size), 32);
    }
  }
  assert.equal(photoBatchEnd([], 0, 5), 0);
});
