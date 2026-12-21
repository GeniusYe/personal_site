/* Shared by the browser and Node tests; no dependencies. */
((root, factory) => {
  const layout = factory();
  if (typeof module === "object" && module.exports) module.exports = layout;
  else root.JIAJIE_PHOTO_LAYOUT = layout;
})(globalThis, () => {
  "use strict";

  function shuffled(items, random) {
    const result = [...items];
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  const columns = photo => photo.wide ? 2 : 1;
  const rowWidth = row => row.reduce((sum, photo) => sum + columns(photo), 0);

  // Estimate image heights in quarter-column increments. Near matches keep
  // their shuffled order, while very different aspect ratios drift apart.
  function heightBand(photo) {
    return photo.width && photo.height ? Math.round(4 * columns(photo) * photo.height / photo.width) : 0;
  }

  function shuffledPhotoRows(photos, random = Math.random) {
    const wide = photos.filter(photo => photo.wide);
    const single = shuffled(photos.filter(photo => !photo.wide), random);
    const total = 2 * wide.length + single.length;
    if (photos.length < 2) return photos.map(photo => [photo]);

    // Reserve one portrait per three-column row. Six spaces fit as 3 + 3
    // unless every photo is wide. Five spaces always fit as 3 + 2.
    const threeColumnRows = total > 4 && total % 4 === 2 && single.length >= 2 ? 2 : total % 2;
    const extra = single.splice(0, threeColumnRows);
    // Each half-row holds either one landscape or two portraits.
    const halves = shuffled(wide, random).map(photo => [photo]);
    single.sort((a, b) => heightBand(a) - heightBand(b));
    while (single.length) halves.push([single.pop(), single.pop()]);

    const tail = [];
    // Prefer a portrait pair over a lone landscape for a two-column ending.
    if ((halves.length - threeColumnRows) % 2) tail.push(halves.pop());
    const remaining = shuffled(halves, random);
    for (const photo of extra) tail.unshift(shuffled([...remaining.pop(), photo], random));

    const rows = [];
    const height = half => Math.max(...half.map(heightBand));
    remaining.sort((a, b) => height(a) - height(b));
    while (remaining.length) rows.push(shuffled([...remaining.pop(), ...remaining.pop()], random));
    return shuffled(rows, random).concat(tail);
  }

  // Session galleries have a fixed sequence. Keep adjacent photos together
  // and move a boundary left when that balances the last two rows.
  function orderedPhotoRows(photos) {
    const rows = [];
    for (const photo of photos) {
      if (!rows.length || rowWidth(rows.at(-1)) + columns(photo) > 4) rows.push([]);
      rows.at(-1).push(photo);
    }
    if (rows.length > 1) {
      const previous = rows.at(-2), last = rows.at(-1);
      if (rowWidth(previous) - rowWidth(last) > columns(previous.at(-1))) {
        last.unshift(previous.pop());
      }
    }
    return rows;
  }

  function twoColumnPhotoRows(photos) {
    const rows = [];
    let pendingPair;
    for (const photo of photos) {
      if (photo.wide) {
        rows.push([photo]);
      } else if (pendingPair) {
        pendingPair.push(photo);
        pendingPair = undefined;
      } else {
        pendingPair = [photo];
        rows.push(pendingPair);
      }
    }
    // Keep an unpaired narrow photo at the end when the narrow count is odd.
    if (pendingPair) {
      rows.splice(rows.indexOf(pendingPair), 1);
      rows.push(pendingPair);
    }
    return rows;
  }

  function photoRowPlacements(rows) {
    return rows.flatMap(row => {
      // Two tracks per column allow half-column margins on both sides.
      let start = 1 + 4 - rowWidth(row);
      return row.map(photo => {
        const span = 2 * columns(photo);
        const placement = { start, span };
        start += span;
        return placement;
      });
    });
  }

  function photoRowEnds(rows) {
    let end = 0;
    return rows.map(row => (end += row.length));
  }

  function photoBatchEnd(rowEnds, rendered, size) {
    const count = Math.max(1, Math.min(Number(size) || 3, 100));
    const total = rowEnds[rowEnds.length - 1] || 0;
    const requestedEnd = Math.min(total, rendered + count);
    return rowEnds.find(rowEnd => rowEnd >= requestedEnd) ?? total;
  }

  return { shuffledPhotoRows, orderedPhotoRows, twoColumnPhotoRows, photoRowPlacements, photoRowEnds, photoBatchEnd };
});
