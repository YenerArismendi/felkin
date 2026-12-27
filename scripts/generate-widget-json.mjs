import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTENT } from '../src/data/content.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Base pública en GitHub Pages (usada por Scriptable en iOS para rutas absolutas)
const PUBLIC_BASE_URL = 'https://yenerarismendi.github.io/felkin/';

function toAbsoluteUrl(relPath) {
  const cleaned = relPath.replace(/^\.\//, '');
  return `${PUBLIC_BASE_URL}${cleaned}`;
}

const photos = [];

for (const moment of CONTENT.album.moments) {
  if (Array.isArray(moment.gallery) && moment.gallery.length > 0) {
    for (const item of moment.gallery) {
      if (!item?.src) continue;
      photos.push({
        src: toAbsoluteUrl(item.src),
        relativeSrc: item.src,
        caption: item.caption || moment.title,
        date: moment.dateStamp || moment.date,
        momentTitle: moment.title,
      });
    }
  } else if (moment.image) {
    photos.push({
      src: toAbsoluteUrl(moment.image),
      relativeSrc: moment.image,
      caption: moment.title,
      date: moment.dateStamp || moment.date,
      momentTitle: moment.title,
    });
  }
}

const payload = {
  title: CONTENT.meta.signatureWord || 'Aishiteru',
  albumUrl: `${PUBLIC_BASE_URL}#/album`,
  widgetUrl: `${PUBLIC_BASE_URL}#/widget`,
  updatedAt: new Date().toISOString(),
  count: photos.length,
  photos,
};

const outPath = path.join(rootDir, 'public', 'widget.json');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');

console.log(`[widget.json] Generado con ${photos.length} fotos en public/widget.json`);

