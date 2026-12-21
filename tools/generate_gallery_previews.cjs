// Optional maintenance tool. The static site ships the generated WebP files.
const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");
const root = path.resolve(__dirname, "../public");
global.window = {};
require("../public/site-config.js");
const { culture, travel } = window.JIAJIE_SITE;

async function generate() {
  for (const photo of [...culture.photos, ...travel.photos]) {
    const source = path.join(root, photo.src);
    const width = photo.wide ? 640 : 320;
    for (const [target, scale] of [[photo.thumbnail, 1], [photo.thumbnail2x, 2]]) {
      if (!/^assets\/(culture|postcards)\/previews\/[\w-]+\.webp$/.test(target)) {
        throw Error(`Check the WebP preview paths for ${photo.src}`);
      }
      const output = path.join(root, target);
      await fs.mkdir(path.dirname(output), { recursive: true });
      // Apply the camera orientation before resizing. Width alone preserves framing.
      const info = await sharp(source).autoOrient()
        .resize({ width: width * scale, withoutEnlargement: true, fastShrinkOnLoad: false })
        .webp({ quality: 83, effort: 5, smartSubsample: true })
        .toFile(output);
      console.log(`${target} ${info.width}x${info.height} ${info.size} bytes`);
    }
  }
}

generate().catch(error => { console.error(error); process.exitCode = 1; });
