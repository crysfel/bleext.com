import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

await mkdir('public/art', { recursive: true });
for (const [name, width] of Object.entries({
  landscape: 2022, 'landscape-compact': 1340, hymnal: 900, adventclubs: 900, solfege: 900, about: 1160,
})) {
  const source = sharp(`artwork/${name}.png`);
  await source.resize({ width, withoutEnlargement: true })
    .webp({ quality: name === 'landscape' ? 91 : 86, effort: 5 })
    .toFile(`public/art/${name}.webp`);
}

// Use the unaltered full wordmark on the site and its symbol as the favicon.
await sharp('public/logo.png').extract({ left: 0, top: 0, width: 330, height: 532 })
  .resize(128, 128, {fit: 'contain', background: '#00000000'})
  .toFile('public/favicon.png');
