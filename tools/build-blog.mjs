// Dựng trang tĩnh cho mục Cẩm nang (giúp Google đọc được bài viết) — chạy trên GitHub Actions.
// Đọc bài đã đăng từ API Apps Script, ghi toàn bộ website vào thư mục _site để GitHub Pages phát hành.
// Chạy thử trên máy: node tools/build-blog.mjs   (cần Node 20+)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, '_site');
const SITE = 'https://marinasunrise.vn';
const MD = require(path.join(ROOT, 'md.js'));
const esc = MD.esc;

const cfgSrc = fs.readFileSync(path.join(ROOT, 'config.js'), 'utf8');
const API = process.env.API_URL || (/API_URL:\s*'([^']+)'/.exec(cfgSrc) || [])[1];
if (!API) { console.error('Không thấy API_URL trong config.js'); process.exit(1); }

async function getJson(q) {
  for (let i = 0; i < 3; i++) {
    try {
      const r = await fetch(API + q, { redirect: 'follow' });
      const j = await r.json();
      if (j && j.ok) return j;
      throw new Error((j && j.message) || 'API trả lỗi');
    } catch (e) {
      if (i === 2) throw e;
      await new Promise((ok) => setTimeout(ok, 3000));
    }
  }
}

// ---------- 1. Chép website sang _site ----------
const SKIP = new Set(['.git', '.github', 'tools', '_site', 'node_modules', 'README.md']);
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT);
for (const name of fs.readdirSync(ROOT)) {
  if (SKIP.has(name)) continue;
  fs.cpSync(path.join(ROOT, name), path.join(OUT, name), { recursive: true });
}

const [postsRes, cfg] = await Promise.all([getJson('?api=posts&full=1'), getJson('?api=config')]);
const posts = postsRes.posts || [];
console.log('Bài đã đăng:', posts.length);

const fmtDate = (d) => { const p = String(d || '').split('-'); return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : ''; };
const url = (p) => `${SITE}/cam-nang/${p.slug}/`;
const put = (html, key, value) => {
  const re = new RegExp(`<!--PRE:${key}-->[\\s\\S]*?<!--/PRE:${key}-->`);
  if (!re.test(html)) throw new Error('Thiếu đánh dấu PRE:' + key);
  return html.replace(re, () => `<!--PRE:${key}-->${value}<!--/PRE:${key}-->`);
};
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
const COVER_PH = '<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M30 80a30 30 0 0160 0z" fill="#FFDBA5"/><path d="M0 70c20-8 40-8 60 0s40 8 60 0v10H0z" fill="#22355E" opacity=".12"/></svg>';

// Giống MS.postCard trong common.js
function card(p, big) {
  const img = p.cover ? `<img src="${esc(p.cover.thumb)}" alt="" loading="lazy" decoding="async">` : COVER_PH;
  return `<article class="post-card${big ? ' big' : ''}"><a href="/cam-nang/${encodeURIComponent(p.slug)}/">` +
    `<div class="pc-img">${img}${p.video ? '<span class="pc-play" aria-label="Có video"></span>' : ''}</div>` +
    `<div class="pc-body">${p.topic ? `<span class="pc-topic">${esc(p.topic)}</span>` : ''}` +
    `<h3>${esc(p.title)}</h3>${p.summary ? `<p>${esc(p.summary)}</p>` : ''}` +
    `<small>${esc(fmtDate(p.date))}${p.readMin ? ` · ${p.readMin} phút đọc` : ''}</small></div></a></article>`;
}

// Giống articleHtml trong post.js
function article(p) {
  let hero = p.cover ? `<figure class="post-cover"><img src="${esc(p.cover.full)}" alt="" decoding="async"></figure>` : '';
  if (p.video && p.cover && /ytimg/.test(p.cover.full)) hero = '';
  return `<header class="post-h">${p.topic ? `<a class="pc-topic" href="/cam-nang/">${esc(p.topic)}</a>` : ''}` +
    `<h1>${esc(p.title)}</h1>${p.summary ? `<p class="lede">${esc(p.summary)}</p>` : ''}` +
    `<p class="post-meta">${esc(fmtDate(p.date))}${p.readMin ? ` · ${p.readMin} phút đọc` : ''}</p></header>` +
    hero + (p.video ? MD.videoHtml(p.video, p.title) : '') + `<div class="post-body">${MD.render(p.content)}</div>`;
}

const org = { '@type': 'Hotel', name: 'Marina Sunrise Hotel', url: SITE + '/', logo: SITE + '/logo-white.png' };

// ---------- 2. Từng bài viết ----------
const tpl = fs.readFileSync(path.join(ROOT, 'cam-nang', 'bai-viet.html'), 'utf8');
for (const p of posts) {
  if (!/^[a-z0-9-]{1,80}$/.test(p.slug)) continue;
  const desc = p.summary || MD.plain(p.content, 160) || p.title;
  const image = p.cover ? p.cover.full : SITE + '/logo-white.png';
  const meta = [
    `<meta name="description" content="${esc(desc)}">`,
    `<link rel="canonical" href="${url(p)}">`,
    `<meta property="og:type" content="article">`,
    `<meta property="og:title" content="${esc(p.title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    `<meta property="og:url" content="${url(p)}">`,
    `<meta property="og:image" content="${esc(image)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    ld({
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: desc, image: [image],
      datePublished: p.date, dateModified: p.updated || p.date, inLanguage: 'vi', mainEntityOfPage: url(p),
      author: { '@type': 'Organization', name: 'Marina Sunrise Hotel', url: SITE + '/' }, publisher: org,
      ...(p.video ? { video: { '@type': 'VideoObject', name: p.title, description: desc, uploadDate: p.date,
        thumbnailUrl: `https://i.ytimg.com/vi/${p.video}/hqdefault.jpg`, embedUrl: `https://www.youtube-nocookie.com/embed/${p.video}` } } : {})
    }),
    ld({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: SITE + '/' },
      { '@type': 'ListItem', position: 2, name: 'Cẩm nang', item: SITE + '/cam-nang/' },
      { '@type': 'ListItem', position: 3, name: p.title, item: url(p) }] })
  ].join('\n');
  let html = put(tpl, 'TITLE', esc(p.title));
  html = put(html, 'META', meta);
  html = put(html, 'ARTICLE', article(p));
  html = html.replace('data-slug=""', `data-slug="${p.slug}"`);
  const dir = path.join(OUT, 'cam-nang', p.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

// ---------- 3. Trang danh sách ----------
let list = fs.readFileSync(path.join(ROOT, 'cam-nang', 'index.html'), 'utf8');
list = put(list, 'LIST', posts.map((p, i) => card(p, i === 0 && posts.length > 2)).join('') ||
  '<p class="muted">Chưa có bài viết nào. Hẹn bạn quay lại sau nhé.</p>');
list = put(list, 'JSONLD', ld({ '@context': 'https://schema.org', '@type': 'ItemList',
  itemListElement: posts.slice(0, 50).map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: url(p), name: p.title })) }));
fs.writeFileSync(path.join(OUT, 'cam-nang', 'index.html'), list);

// ---------- 4. Trang chủ: thông tin khách sạn cho Google ----------
const c = cfg.content || {};
const hot = String(c.hotlines || '').split(/[,;]+/).map((s) => s.trim()).filter(Boolean);
const prices = (cfg.properties || []).flatMap((pr) => pr.types.flatMap((t) => [t.priceFrom, t.priceTo])).filter((n) => n > 0);
const hotel = {
  '@context': 'https://schema.org', '@type': 'Hotel', name: 'Marina Sunrise Hotel', alternateName: 'Khách sạn Marina',
  url: SITE + '/', logo: SITE + '/logo-white.png', image: ((c.gallery || [])[0] || {}).full || SITE + '/logo-white.png',
  telephone: hot[0] || undefined, email: c.email || undefined,
  address: c.address ? { '@type': 'PostalAddress', streetAddress: c.address, addressCountry: 'VN' } : undefined,
  checkinTime: cfg.checkinTime, checkoutTime: cfg.checkoutTime,
  priceRange: prices.length ? `${Math.min(...prices).toLocaleString('vi-VN')}đ – ${Math.max(...prices).toLocaleString('vi-VN')}đ` : undefined,
  hasMap: c.map_url || undefined, sameAs: c.facebook ? [c.facebook] : undefined
};
let home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
home = put(home, 'JSONLD', ld(hotel));
fs.writeFileSync(path.join(OUT, 'index.html'), home);

// ---------- 5. sitemap.xml + robots.txt ----------
const today = new Date().toISOString().slice(0, 10);
const urls = [
  { loc: SITE + '/', lastmod: today, pr: '1.0' },
  { loc: SITE + '/cam-nang/', lastmod: posts[0] ? (posts[0].updated || posts[0].date).slice(0, 10) : today, pr: '0.8' },
  ...posts.map((p) => ({ loc: url(p), lastmod: (p.updated || p.date).slice(0, 10), pr: '0.7' })),
  { loc: SITE + '/policy.html?p=privacy', pr: '0.2' },
  { loc: SITE + '/policy.html?p=terms', pr: '0.2' }
];
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${esc(u.loc)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}<priority>${u.pr}</priority></url>`).join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /cam-nang/bai-viet.html\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log('Xong: _site');
