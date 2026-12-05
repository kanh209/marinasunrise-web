/* Trang chính sách: lấy nội dung từ mục Website trong trang quản trị */
(function () {
  'use strict';
  var p = new URLSearchParams(location.search).get('p') === 'terms' ? 'terms' : 'privacy';
  var titles = { privacy: 'Chính sách bảo vệ dữ liệu cá nhân', terms: 'Điều khoản đặt phòng' };
  var $ = function (id) { return document.getElementById(id); };
  document.title = titles[p] + ' – Marina Sunrise Hotel';
  $('p-title').textContent = titles[p];
  $('nav-' + p).setAttribute('aria-current', 'page');
  var saved = null; try { saved = localStorage.getItem('ms_lang'); } catch (x) {}
  $('p-en').hidden = saved !== 'en';
  window.MS.fillFooter(null);
  window.MS.getConfig().then(function (cfg) {
    if (!cfg.ok) throw new Error();
    var c = cfg.content || {};
    $('p-body').innerHTML = window.MS.renderPolicy(c[p === 'terms' ? 'policy_terms_vi' : 'policy_privacy_vi'], cfg);
    $('p-updated').textContent = c.policy_updated ? 'Có hiệu lực từ ngày ' + c.policy_updated : '';
    window.MS.fillFooter(cfg);
  }).catch(function () {
    $('p-body').innerHTML = '<p class="form-error">Không tải được nội dung. Vui lòng thử lại hoặc liên hệ khách sạn.</p>';
  });
})();
