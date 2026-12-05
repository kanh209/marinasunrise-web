/* Trang Cẩm nang: danh sách bài viết, lọc theo chủ đề */
(function () {
  'use strict';
  var MS = window.MS, $ = function (id) { return document.getElementById(id); };
  var posts = [], topic = '';
  MS.fillFooter(null);
  MS.getConfig().then(function (cfg) { if (cfg && cfg.ok) MS.fillFooter(cfg); }).catch(function () {});

  function draw() {
    var list = topic ? posts.filter(function (p) { return p.topic === topic; }) : posts;
    $('post-grid').innerHTML = list.map(function (p, i) { return MS.postCard(p, !topic && i === 0 && posts.length > 2); }).join('');
    $('blog-empty').hidden = list.length > 0;
    var topics = [];
    posts.forEach(function (p) { if (p.topic && topics.indexOf(p.topic) === -1) topics.push(p.topic); });
    $('topic-bar').innerHTML = topics.length > 1 ? ['', ].concat(topics).map(function (t) {
      return '<button type="button" class="chip" aria-pressed="' + (t === topic) + '" data-t="' + MS.esc(t) + '">' + MS.esc(t || 'Tất cả') + '</button>';
    }).join('') : '';
  }
  $('topic-bar').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-t]');
    if (!b) return;
    topic = b.getAttribute('data-t');
    draw();
  });

  MS.getPosts().then(function (res) {
    if (!res || !res.ok) throw new Error();
    posts = res.posts || [];
    draw();
  }).catch(function () {
    if (!document.querySelector('#post-grid .post-card')) {
      $('post-grid').innerHTML = '';
      $('blog-empty').hidden = false;
      $('blog-empty').textContent = 'Không tải được bài viết. Vui lòng thử lại sau.';
    }
  });
})();
