import { existsSync, globSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { strict as assert } from 'node:assert';

const site = 'https://bleext.com';
const pages = globSync('**/*.html', { cwd: 'dist' });
const errors = new Set();
let checked = 0;
const files = new Map(pages.map(page => [page, readFileSync(join('dist', page), 'utf8')]));

for (const [page, html] of files) {
  // The RSS redirect does not represent a page view.
  const trackers = html.match(/<script\b[^>]*\bsrc="https:\/\/analytics\.bleext\.com\/tracker\.js"[^>]*>/g) ?? [];
  assert.equal(trackers.length, page === 'feed/rss/index.html' ? 0 : 1, `Unexpected tracker count on ${page}`);
  if (trackers.length) {
    assert.match(trackers[0], /\bdefer\b/, `Tracker must be deferred on ${page}`);
    assert.ok(trackers[0].includes('data-project="pk_8b7RICZGMUV2icvqsqEv-Nhz"'), `Wrong analytics project on ${page}`);
  }
  const base = new URL(page, site);
  for (const [, value] of html.matchAll(/\s(?:href|src|srcset)="([^"]+)"/g)) {
    const url = new URL(value, base);
    if (url.origin !== site) continue;
    let file = join('dist', decodeURIComponent(url.pathname));
    if (statSync(file, { throwIfNoEntry: false })?.isDirectory()) file = join(file, 'index.html');
    checked++;
    if (!existsSync(file)) errors.add(`${page} links to missing ${value}`);
    if (url.hash && file.endsWith('.html')) {
      const target = files.get(file.slice('dist/'.length));
      if (!target?.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`)) {
        errors.add(`${page} links to missing anchor ${value}`);
      }
    }
  }
}
assert.equal(errors.size, 0, [...errors].join('\n'));
const posts = pages.filter(page => page.startsWith('post/'));
const blog = files.get('blog/index.html');
const rss = readFileSync('dist/feed/rss.xml', 'utf8');
assert.ok(posts.length > 0, 'Missing posts');
for (const page of posts) {
  const path = '/' + page.replace('index.html', '');
  assert.ok(blog.includes(`href="${path}"`), `${path} missing from blog`);
  assert.ok(rss.includes(site + path), `${path} missing from RSS`);
}
assert.equal(readFileSync('dist/CNAME', 'utf8').trim(), new URL(site).host);
console.log(`Verified ${checked} local references across ${files.size} HTML files and ${posts.length} articles in the blog and RSS feed.`);
