/* Marina Sunrise — chuyển nội dung bài viết (cú pháp đơn giản) thành HTML an toàn.
 * Dùng chung cho trình duyệt (window.MSMD) và bộ dựng trang tĩnh (Node: require('./md.js')).
 *
 * Cú pháp hỗ trợ:
 *   ## Tiêu đề mục        ### Tiêu đề nhỏ
 *   - gạch đầu dòng       1. danh sách đánh số
 *   > trích dẫn / ghi chú
 *   **chữ đậm**  *chữ nghiêng*  [chữ liên kết](https://...)
 *   ![chú thích ảnh](https://lh3.googleusercontent.com/...)   (ảnh tải lên từ trang quản trị)
 *   Một dòng chỉ chứa link YouTube  → nhúng video
 *   Dòng trống để xuống đoạn mới.
 */
(function (root) {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function slug(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
      .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60);
  }

  var YT = /^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:\S*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})\S*$/;
  var IMG = /^!\[([^\]]*)\]\((https:\/\/(?:lh3\.googleusercontent\.com|i\.ytimg\.com)\/[^\s)]+)\)$/;

  function ytId(v) {
    v = String(v || '').trim();
    if (/^[\w-]{11}$/.test(v)) return v;
    var m = YT.exec(v);
    return m ? m[1] : '';
  }

  function videoHtml(id, title) {
    return '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(id) +
      '" title="' + esc(title || 'Video') + '" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>';
  }

  /** Định dạng trong dòng; nhận chuỗi THÔ, trả về HTML đã escape */
  function inline(raw) {
    var s = esc(raw);
    s = s.replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^\s)]+)\)/g, function (m, text, url) {
      var ext = /^https?:\/\//.test(url) && !/^https?:\/\/(www\.)?marinasunrise\.vn/i.test(url.replace(/&amp;/g, '&'));
      return '<a href="' + url + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + text + '</a>';
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
    return s;
  }

  function render(src) {
    var lines = String(src || '').replace(/\r\n/g, '\n').split('\n');
    var html = '', para = [], list = null, quote = [];
    function flushPara() { if (para.length) { html += '<p>' + para.map(inline).join(' ') + '</p>'; para = []; } }
    function flushList() { if (list) { html += '</' + list + '>'; list = null; } }
    function flushQuote() { if (quote.length) { html += '<blockquote><p>' + quote.map(inline).join('<br>') + '</p></blockquote>'; quote = []; } }
    function flushAll() { flushPara(); flushList(); flushQuote(); }

    lines.forEach(function (rawLine) {
      var line = rawLine.trim();
      if (!line) { flushAll(); return; }
      var m;
      if ((m = /^(#{2,3})\s+(.+)$/.exec(line))) {
        flushAll();
        var tag = m[1].length === 2 ? 'h2' : 'h3';
        html += '<' + tag + ' id="' + slug(m[2]) + '">' + inline(m[2]) + '</' + tag + '>';
        return;
      }
      if ((m = YT.exec(line))) { flushAll(); html += videoHtml(m[1]); return; }
      if ((m = IMG.exec(line))) {
        flushAll();
        html += '<figure><img src="' + esc(m[2]) + '" alt="' + esc(m[1]) + '" loading="lazy" decoding="async">' +
          (m[1] ? '<figcaption>' + inline(m[1]) + '</figcaption>' : '') + '</figure>';
        return;
      }
      if ((m = /^>\s?(.*)$/.exec(line))) { flushPara(); flushList(); quote.push(m[1]); return; }
      if ((m = /^[-*]\s+(.+)$/.exec(line)) || (m = /^\d+[.)]\s+(.+)$/.exec(line))) {
        flushPara(); flushQuote();
        var want = /^\d/.test(line) ? 'ol' : 'ul';
        if (list !== want) { flushList(); html += '<' + want + '>'; list = want; }
        html += '<li>' + inline(m[1]) + '</li>';
        return;
      }
      flushList(); flushQuote();
      para.push(line);
    });
    flushAll();
    return html;
  }

  /** Văn bản thuần (bỏ cú pháp) — dùng cho mô tả SEO khi chưa nhập tóm tắt */
  function plain(src, max) {
    var t = String(src || '').split('\n').filter(function (l) { return !IMG.test(l.trim()) && !YT.test(l.trim()); }).join(' ')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[#>*_`]+/g, '').replace(/^\s*[-\d.)]+\s+/gm, '').replace(/\s+/g, ' ').trim();
    if (max && t.length > max) t = t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…';
    return t;
  }

  var api = { render: render, plain: plain, esc: esc, ytId: ytId, videoHtml: videoHtml, slug: slug };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MSMD = api;
})(typeof window !== 'undefined' ? window : this);
