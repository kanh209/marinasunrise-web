/* Phần dùng chung cho trang chủ và trang chính sách: gọi API cấu hình, chân trang, chính sách. */
(function () {
  'use strict';
  var C = window.MARINA_CONFIG || {};
  var DEMO = !C.API_URL;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function safeUrl(u) { return /^https:\/\//i.test(String(u || '')) ? String(u) : ''; }

  /* Dữ liệu mẫu khi chưa gắn API (xem thử trên máy) */
  function demoConfig() {
    var sample = '## 1. Bản xem thử\nĐây là nội dung mẫu. Khi gắn API, chính sách thật được lấy từ mục Website trong trang quản trị.\n\n## 2. Liên hệ\n- Email: {{email}}\n- Hotline: {{hotline}}';
    return {
      ok: true, enabled: true, checkinTime: '14:00', checkoutTime: '12:00', maxNights: 30, maxDaysAhead: 365, maxRooms: 3, today: ymd(new Date()),
      content: {
        hero_title_vi: 'Đặt phòng trực tiếp tại Marina Sunrise', hero_title_en: 'Book direct at Marina Sunrise',
        hero_sub_vi: 'Chọn ngày, chọn loại phòng. Phòng được giữ ngay, khách sạn gọi xác nhận và bạn thanh toán khi nhận phòng.',
        hero_sub_en: 'Pick your dates and room type. We hold the room right away, call you to confirm, and you pay at check-in.',
        intro_vi: '', intro_en: '', gallery: [],
        address: C.ADDRESS, hotlines: (C.HOTLINES || []).join(', '), email: C.EMAIL, zalo: '', facebook: '', map_url: C.MAP_URL,
        legal_name: 'HKD MARINA SUNRISE', legal_reg_no: '', legal_reg_date: '', legal_reg_place: '', legal_tax: '', legal_address: '',
        ecom_confirm_url: '', ecom_logo: [], price_tax_note: 'đã bao gồm thuế', cancel_policy_vi: 'Huỷ miễn phí trước ngày nhận phòng.',
        policy_updated: '', policy_privacy_vi: sample, policy_terms_vi: sample
      },
      properties: [
        { id: 'P1', name: 'Marina Hotel', address: 'Nguyễn Thái Học, Cát Tiến', types: [
          { key: 'P1|Phòng đôi', name: 'Phòng đôi', rooms: 8, priceFrom: 450000, priceTo: 450000, desc: 'Giường đôi, cửa sổ lớn.', descEn: 'Double bed, large window.', amenities: ['Wifi', 'Điều hoà', 'TV'], capacity: 2, area: '22 m²', photos: [] },
          { key: 'P1|Phòng gia đình', name: 'Phòng gia đình', rooms: 4, priceFrom: 650000, priceTo: 650000, desc: '', descEn: '', amenities: [], capacity: 4, area: '', photos: [] },
          { key: 'P1|Phòng hướng biển', name: 'Phòng hướng biển', rooms: 2, priceFrom: 800000, priceTo: 800000, desc: '', descEn: '', amenities: [], capacity: 2, area: '', photos: [] }
        ] },
        { id: 'P2', name: 'Marina Home', address: 'Cát Tiến', types: [
          { key: 'P2|Căn hộ', name: 'Căn hộ', rooms: 3, priceFrom: 900000, priceTo: 900000, desc: '', descEn: '', amenities: [], capacity: 4, area: '', photos: [] }
        ] }
      ]
    };
  }

  function getConfig() {
    if (DEMO) return new Promise(function (r) { setTimeout(function () { r(demoConfig()); }, 300); });
    return fetch(C.API_URL + '?api=config', { method: 'GET', redirect: 'follow' }).then(function (r) { return r.json(); });
  }

  /** Thông tin liên hệ: ưu tiên nội dung trong trang quản trị, thiếu thì lấy config.js */
  function contact(cfg) {
    var c = (cfg && cfg.content) || {};
    var hot = String(c.hotlines || '').split(/[,;]+/).map(function (x) { return x.trim(); }).filter(String);
    return {
      address: c.address || C.ADDRESS || '', hotlines: hot.length ? hot : (C.HOTLINES || []), email: c.email || C.EMAIL || '',
      map: safeUrl(c.map_url) || C.MAP_URL || '', zalo: String(c.zalo || '').replace(/\D/g, ''), facebook: safeUrl(c.facebook)
    };
  }

  /** Giá trị cho các mã {{...}} trong chính sách */
  function tokens(cfg) {
    var c = (cfg && cfg.content) || {}, k = contact(cfg);
    var miss = '[chưa cập nhật]';
    var dateplace = (c.legal_reg_date ? ', cấp ngày ' + c.legal_reg_date : '') + (c.legal_reg_place ? ' tại ' + c.legal_reg_place : '');
    return {
      ten_hkd: c.legal_name || miss, chu_ho: c.legal_name || miss, dia_chi_dkkd: c.legal_address || k.address || miss,
      mst: c.legal_tax || miss, so_dkkd: c.legal_reg_no || miss, ngay_noi_cap: dateplace,
      email: k.email || miss, hotline: k.hotlines.join(' – ') || miss, ten_mien: 'marinasunrise.vn',
      ngay_cap_nhat: c.policy_updated || miss, gio_nhan: (cfg && cfg.checkinTime) || '14:00', gio_tra: (cfg && cfg.checkoutTime) || '12:00',
      chu_tai_khoan: c.legal_name || miss, chinh_sach_huy: c.cancel_policy_vi || miss, ghi_chu_thue: c.price_tax_note || miss
    };
  }

  /** Chuyển văn bản chính sách (## tiêu đề, - gạch đầu dòng) thành HTML an toàn */
  function renderPolicy(text, cfg) {
    var tk = tokens(cfg);
    var filled = String(text || '').replace(/\{\{(\w+)\}\}/g, function (m, key) { return tk[key] != null ? tk[key] : m; });
    var html = '', list = false;
    filled.split('\n').forEach(function (raw) {
      var line = raw.trim();
      if (/^- /.test(line)) { if (!list) { html += '<ul>'; list = true; } html += '<li>' + esc(line.slice(2)) + '</li>'; return; }
      if (list) { html += '</ul>'; list = false; }
      if (!line) return;
      if (/^## /.test(line)) html += '<h2>' + esc(line.slice(3)) + '</h2>';
      else html += '<p>' + esc(line) + '</p>';
    });
    if (list) html += '</ul>';
    return html;
  }

  /** Chân trang: liên hệ, mạng xã hội, thông tin pháp lý, logo xác nhận */
  function fillFooter(cfg) {
    var k = contact(cfg), c = (cfg && cfg.content) || {};
    var $ = function (id) { return document.getElementById(id); };
    if ($('f-address')) $('f-address').textContent = k.address;
    if ($('f-map')) $('f-map').href = k.map || '#';
    if ($('f-hotlines')) $('f-hotlines').innerHTML = k.hotlines.map(function (h) { return '<a href="tel:' + esc(h.replace(/\s/g, '')) + '">' + esc(h) + '</a>'; }).join('<br>');
    if ($('f-email')) { $('f-email').textContent = k.email; $('f-email').href = 'mailto:' + k.email; }
    if ($('call-top') && k.hotlines[0]) { $('call-top').href = 'tel:' + k.hotlines[0].replace(/\s/g, ''); var sp = $('call-top').querySelector('span'); if (sp) sp.textContent = k.hotlines[0]; }
    if ($('f-social')) {
      var s = [];
      if (k.zalo) s.push('<a href="https://zalo.me/' + esc(k.zalo) + '" target="_blank" rel="noopener">Zalo</a>');
      if (k.facebook) s.push('<a href="' + esc(k.facebook) + '" target="_blank" rel="noopener">Facebook</a>');
      $('f-social').innerHTML = s.join(' · ');
    }
    if ($('f-legal')) {
      var tk = tokens(cfg), parts = [];
      parts.push('<b>' + esc(c.legal_name || 'Marina Sunrise') + '</b>');
      if (c.legal_reg_no && c.legal_tax && c.legal_reg_no === c.legal_tax) parts.push('Mã số hộ kinh doanh / MST: ' + esc(c.legal_tax));
      else {
        if (c.legal_reg_no) parts.push('Số ĐKKD: ' + esc(c.legal_reg_no));
        if (c.legal_tax) parts.push('MST: ' + esc(c.legal_tax));
      }
      if (c.legal_address) parts.push('Địa điểm kinh doanh: ' + esc(c.legal_address));
      $('f-legal').innerHTML = parts.join('<br>');
    }
    var logo = (c.ecom_logo || [])[0], url = safeUrl(c.ecom_confirm_url);
    if ($('f-ecom') && logo && url) { $('f-ecom').href = url; $('f-ecom').querySelector('img').src = logo.thumb; $('f-ecom').hidden = false; }
  }

  /* ---------- Cẩm nang du lịch (bài viết / vlog) ---------- */
  function demoPosts() {
    var body = '## Bản xem thử\nĐây là bài mẫu. Khi gắn API, bài viết thật được lấy từ mục Website → Cẩm nang trong trang quản trị.\n\n- Gạch đầu dòng\n- **Chữ đậm** và [liên kết](https://marinasunrise.vn)';
    return { ok: true, topics: ['Điểm đến', 'Ẩm thực'], posts: [
      { slug: 'bai-mau-1', title: 'Bài viết mẫu: một ngày ở biển', summary: 'Đoạn tóm tắt ngắn hiện ở danh sách và trên Google.', topic: 'Điểm đến', date: ymd(new Date()), cover: null, video: '', readMin: 3, content: body },
      { slug: 'bai-mau-2', title: 'Bài viết mẫu: món ngon gần khách sạn', summary: 'Tóm tắt bài viết mẫu thứ hai.', topic: 'Ẩm thực', date: ymd(new Date()), cover: null, video: '', readMin: 2, content: body }
    ] };
  }
  function getPosts() {
    if (DEMO) return Promise.resolve(demoPosts());
    return fetch(C.API_URL + '?api=posts', { method: 'GET', redirect: 'follow' }).then(function (r) { return r.json(); });
  }
  function getPost(slug) {
    if (DEMO) { var p = demoPosts().posts.filter(function (x) { return x.slug === slug; })[0]; return Promise.resolve(p ? { ok: true, post: p } : { ok: false, code: 'NOT_FOUND' }); }
    return fetch(C.API_URL + '?api=post&slug=' + encodeURIComponent(slug), { method: 'GET', redirect: 'follow' }).then(function (r) { return r.json(); });
  }
  function fmtDate(ymdStr) { var p = String(ymdStr || '').split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : ''; }
  function postUrl(p) { return '/cam-nang/' + encodeURIComponent(p.slug) + '/'; }
  var COVER_PH = '<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M30 80a30 30 0 0160 0z" fill="#FFDBA5"/><path d="M0 70c20-8 40-8 60 0s40 8 60 0v10H0z" fill="#22355E" opacity=".12"/></svg>';
  /** Thẻ bài viết (dùng ở trang chủ và trang Cẩm nang) */
  function postCard(p, big) {
    var img = p.cover ? '<img src="' + esc(p.cover.thumb) + '" alt="" loading="lazy" decoding="async">' : COVER_PH;
    return '<article class="post-card' + (big ? ' big' : '') + '"><a href="' + postUrl(p) + '">' +
      '<div class="pc-img">' + img + (p.video ? '<span class="pc-play" aria-label="Có video"></span>' : '') + '</div>' +
      '<div class="pc-body">' + (p.topic ? '<span class="pc-topic">' + esc(p.topic) + '</span>' : '') +
      '<h3>' + esc(p.title) + '</h3>' + (p.summary ? '<p>' + esc(p.summary) + '</p>' : '') +
      '<small>' + esc(fmtDate(p.date)) + (p.readMin ? ' · ' + p.readMin + ' phút đọc' : '') + '</small></div></a></article>';
  }

  window.MS = { C: C, DEMO: DEMO, esc: esc, ymd: ymd, safeUrl: safeUrl, getConfig: getConfig, demoConfig: demoConfig, contact: contact, tokens: tokens, renderPolicy: renderPolicy, fillFooter: fillFooter,
    getPosts: getPosts, getPost: getPost, fmtDate: fmtDate, postUrl: postUrl, postCard: postCard };
})();
