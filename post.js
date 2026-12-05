/* Trang bài viết: nếu trang đã được dựng sẵn (SEO) thì giữ nguyên, nếu chưa thì tải bài từ API */
(function () {
  'use strict';
  var MS = window.MS, MD = window.MSMD, $ = function (id) { return document.getElementById(id); };
  MS.fillFooter(null);
  MS.getConfig().then(function (cfg) { if (cfg && cfg.ok) MS.fillFooter(cfg); }).catch(function () {});

  var main = $('post');
  var slug = (main.getAttribute('data-slug') || '').replace(/[^a-z0-9-]/g, '');
  if (!slug) {
    var m = /^\/cam-nang\/([a-z0-9-]+)\/?$/.exec(location.pathname);
    slug = m ? m[1] : (new URLSearchParams(location.search).get('s') || '').replace(/[^a-z0-9-]/g, '');
  }
  var pre = !!document.querySelector('#post-article .post-h');

  function notFound() {
    document.title = 'Không tìm thấy trang – Marina Sunrise Hotel';
    $('post-article').innerHTML = '<div class="post-404"><h1>Không tìm thấy trang</h1><p class="muted">Trang bạn tìm có thể đã được đổi tên hoặc gỡ xuống.</p>' +
      '<p><a class="btn primary" href="/">Về trang đặt phòng</a> <a class="btn ghost" href="/cam-nang/">Xem cẩm nang</a></p></div>';
    document.querySelector('.post-cta').hidden = true;
  }

  function articleHtml(p) {
    var hero = p.cover ? '<figure class="post-cover"><img src="' + MS.esc(p.cover.full) + '" alt="" decoding="async"></figure>' : '';
    if (p.video && p.cover && /ytimg/.test(p.cover.full)) hero = '';
    return '<header class="post-h">' + (p.topic ? '<a class="pc-topic" href="/cam-nang/">' + MS.esc(p.topic) + '</a>' : '') +
      '<h1>' + MS.esc(p.title) + '</h1>' + (p.summary ? '<p class="lede">' + MS.esc(p.summary) + '</p>' : '') +
      '<p class="post-meta">' + MS.esc(MS.fmtDate(p.date)) + (p.readMin ? ' · ' + p.readMin + ' phút đọc' : '') + '</p></header>' +
      hero + (p.video ? MD.videoHtml(p.video, p.title) : '') + '<div class="post-body">' + MD.render(p.content) + '</div>';
  }

  if (!slug) { notFound(); return; }
  if (!pre) {
    MS.getPost(slug).then(function (res) {
      if (!res || !res.ok) return notFound();
      var p = res.post;
      document.title = p.title + ' – Marina Sunrise Hotel';
      $('post-article').innerHTML = articleHtml(p);
    }).catch(notFound);
  }

  MS.getPosts().then(function (res) {
    var others = ((res && res.posts) || []).filter(function (p) { return p.slug !== slug; }).slice(0, 3);
    if (!others.length) return;
    $('related-grid').innerHTML = others.map(function (p) { return MS.postCard(p); }).join('');
    $('related').hidden = false;
  }).catch(function () {});

})();
