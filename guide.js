/* Trang chủ: hiện 3 bài Cẩm nang mới nhất (ẩn nếu chưa có bài) */
(function () {
  'use strict';
  if (!window.MS || !window.MS.getPosts) return;
  window.MS.getPosts().then(function (res) {
    var list = ((res && res.posts) || []).slice(0, 3);
    if (!list.length) return;
    document.getElementById('guide-grid').innerHTML = list.map(function (p) { return window.MS.postCard(p); }).join('');
    document.getElementById('guide').hidden = false;
    document.getElementById('nav-guide').hidden = false;
  }).catch(function () {});
})();
