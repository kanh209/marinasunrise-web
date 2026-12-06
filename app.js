/* Marina Sunrise — web đặt phòng cho khách. Không dùng thư viện ngoài. */
(function () {
  'use strict';
  var C = window.MS.C;
  var DEMO = window.MS.DEMO;
  var $ = function (id) { return document.getElementById(id); };

  /* ======================= NGÔN NGỮ ======================= */
  var T = {
    vi: {
      skip: 'Tới khung đặt phòng', navRooms: 'Loại phòng', navLookup: 'Tra cứu đơn', navContact: 'Liên hệ',
      heroTitle: 'Đặt phòng trực tiếp tại Marina Sunrise',
      heroSub: 'Chọn ngày, chọn loại phòng. Phòng được giữ ngay, khách sạn gọi xác nhận và bạn thanh toán khi nhận phòng.',
      demo: 'Chế độ xem thử: dữ liệu mẫu, không tạo đơn thật.',
      checkIn: 'Nhận phòng', checkOut: 'Trả phòng', nightsLabel: 'Số đêm', searchBtn: 'Xem phòng trống', searching: 'Đang tìm…',
      from: 'Từ', to: 'trước', name: 'Họ và tên', phone: 'Số điện thoại', email: 'Email', optional: '(không bắt buộc)',
      guests: 'Số khách', roomsQty: 'Số phòng', note: 'Ghi chú cho khách sạn', notePh: 'Giờ đến dự kiến, cần thêm gối, đi cùng trẻ nhỏ…',
      estTotal: 'Tạm tính', payAtHotel: 'Thanh toán tại khách sạn khi nhận phòng', back: 'Chọn lại phòng',
      submitBtn: 'Gửi yêu cầu đặt phòng', sending: 'Đang gửi…',
      consentA: 'Tôi đã đọc và đồng ý với', consentB: 'và', privacyLink: 'Chính sách bảo vệ dữ liệu cá nhân', termsLink: 'Điều khoản đặt phòng',
      maxGuests: function (n) { return 'Tối đa ' + n + ' khách'; }, seePhotos: function (n) { return 'Xem ' + n + ' ảnh'; },
      howTitle: 'Đặt phòng diễn ra thế nào',
      s1t: 'Gửi yêu cầu', s1p: 'Chọn ngày và loại phòng còn trống. Phòng được giữ cho bạn ngay khi gửi.',
      s2t: 'Khách sạn gọi xác nhận', s2p: 'Nhân viên gọi vào số điện thoại bạn để lại để xác nhận đơn và trả lời câu hỏi nếu có.',
      s3t: 'Nhận phòng, thanh toán', s3p: 'Nhận phòng từ 14:00, trả phòng trước 12:00. Mang theo CCCD hoặc hộ chiếu.',
      roomsTitle: 'Loại phòng', roomsSub: 'Giá mỗi đêm. Chọn ngày ở khung phía trên để xem phòng nào còn trống.',
      lookupTitle: 'Tra cứu đơn đặt phòng', lookupSub: 'Nhập mã đặt chỗ (MS-xxxxxx) và số điện thoại đã dùng khi đặt.',
      code: 'Mã đặt chỗ', lookupBtn: 'Tra cứu', address: 'Địa chỉ', openMap: 'Mở bản đồ', hotline: 'Hotline',
      times: 'Giờ nhận / trả phòng', timesText: 'Nhận phòng từ 14:00<br>Trả phòng trước 12:00',
      resultsFor: function (n, a, b) { return 'Phòng trống ' + n + ' đêm, ' + a + ' → ' + b; },
      perNight: '/ đêm', nightsN: function (n) { return n + ' đêm'; }, totalFor: function (n) { return 'cho ' + n + ' đêm'; },
      pick: 'Chọn phòng này', soldOut: 'Hết phòng', left: function (n) { return 'Còn ' + n + ' phòng'; },
      roomsCount: function (n) { return n + ' phòng'; }, fromPrice: 'từ', noRooms: 'Hiện chưa có loại phòng nào mở bán trên web. Vui lòng gọi hotline.',
      allSold: 'Ngày này đã kín phòng. Bạn thử đổi ngày hoặc gọi hotline để được hỗ trợ.',
      guestN: function (n) { return n + ' khách'; },
      summary: function (o) { return '<b>' + o.type + '</b> · ' + o.prop + '<br>' + o.a + ' → ' + o.b + ' · ' + o.n + ' đêm'; },
      doneTitle: 'Đã gửi yêu cầu, phòng đang được giữ cho bạn',
      doneText: function (p) { return 'Khách sạn sẽ gọi số <b>' + p + '</b> trong thời gian sớm nhất để xác nhận. Vui lòng lưu lại mã đặt chỗ để tra cứu.'; },
      doneEmail: 'Thông tin đơn đã được gửi vào email của bạn.',
      roomType: 'Loại phòng', stay: 'Lưu trú', total: 'Tạm tính', newBooking: 'Đặt thêm phòng khác', callNow: 'Gọi khách sạn',
      st: { 'Chờ xác nhận': 'Chờ khách sạn xác nhận', 'Đã đặt': 'Đã xác nhận', 'Đã nhận phòng': 'Đang lưu trú', 'Đã trả phòng': 'Đã trả phòng', 'Đã huỷ': 'Đã huỷ' },
      lkRoom: 'Phòng', lkPaid: 'Đã thanh toán', lkRemain: 'Còn lại', status: 'Trạng thái', guestName: 'Khách',
      navGuide: 'Cẩm nang', guideTitle: 'Cẩm nang du lịch', guideAll: 'Xem tất cả bài viết',
      guestsRoom: 'Khách / phòng', guestLimit: function (n, r) { return 'Tối đa ' + n + ' khách cho ' + r + ' phòng loại này.'; },
      kidPolicy: function () { return 'Bé dưới 12 tuổi ngủ chung giường với bố mẹ không tính vào số khách và miễn phí (mỗi giường 1 bé).'; },
      kidCap: function (b) { return '+ ' + b + ' bé dưới 12 tuổi miễn phí'; },
      kidsN: function (n) { return n + ' trẻ em'; },
      holidayNote: function (h) { return 'Giá đã bao gồm phụ thu ngày lễ (' + h + ').'; },
      avgNight: 'trung bình',
      datesChanged: 'Bạn vừa đổi ngày. Bấm "Xem phòng trống" để xem giá và phòng cho ngày mới.',
      copyCode: 'Sao chép mã', copied: 'Đã sao chép', lookupThis: 'Tra cứu đơn này',
      changeHow: function (tel) { return 'Muốn đổi ngày hoặc huỷ? Gọi <a href="tel:' + tel.replace(/\s/g, '') + '">' + tel + '</a>. Website không thu tiền trước nên huỷ không mất phí.'; },
      photoN: function (i, n) { return 'Xem ảnh ' + i + ' trên ' + n; },
      err: {
        NEED_DATES: 'Vui lòng chọn ngày nhận và trả phòng.', BAD_DATES: 'Ngày trả phòng phải sau ngày nhận phòng.',
        PAST: 'Ngày nhận phòng đã qua, vui lòng chọn lại.', BAD_NAME: 'Vui lòng nhập họ tên.',
        BAD_PHONE: 'Số điện thoại chưa đúng (10 số, vd 0901 234 567). Số nước ngoài ghi kèm mã quốc gia, vd +44 7700 900123.', BAD_EMAIL: 'Email chưa đúng định dạng.',
        TOO_MANY_KIDS: 'Mỗi giường chỉ kèm được 1 bé dưới 12 tuổi. Hãy thêm phòng hoặc gọi hotline.',
        NETWORK: 'Không kết nối được tới khách sạn. Kiểm tra mạng rồi thử lại, hoặc gọi hotline.',
        LOOKUP_NEED: 'Vui lòng nhập mã đặt chỗ và số điện thoại.',
        LOOKUP_FORMAT: 'Mã đặt chỗ gồm MS- và 6 chữ số, ví dụ MS-123456. Vui lòng kiểm tra lại.',
        NOT_FOUND: 'Không tìm thấy đơn khớp mã và số điện thoại này. Vui lòng kiểm tra lại cả hai thông tin (đúng số điện thoại đã dùng khi đặt).',
        TOO_MANY_GUESTS: 'Số khách vượt sức chứa của số phòng đã chọn. Hãy tăng số phòng hoặc giảm số khách.',
        STALE: 'Ngày lưu trú đã thay đổi. Vui lòng tìm lại phòng trống cho ngày mới.',
        CONSENT: 'Vui lòng đánh dấu đồng ý Chính sách bảo vệ dữ liệu cá nhân và Điều khoản đặt phòng.'
      }
    },
    en: {
      skip: 'Skip to booking', navRooms: 'Rooms', navLookup: 'Find my booking', navContact: 'Contact',
      heroTitle: 'Book direct at Marina Sunrise',
      heroSub: 'Pick your dates and room type. We hold the room right away, call you to confirm, and you pay at check-in.',
      demo: 'Preview mode: sample data, no real booking is made.',
      checkIn: 'Check-in', checkOut: 'Check-out', nightsLabel: 'Nights', searchBtn: 'See available rooms', searching: 'Searching…',
      from: 'From', to: 'before', name: 'Full name', phone: 'Phone number', email: 'Email', optional: '(optional)',
      guests: 'Guests', roomsQty: 'Rooms', note: 'Note to the hotel', notePh: 'Arrival time, extra pillows, travelling with children…',
      estTotal: 'Estimated total', payAtHotel: 'Pay at the hotel on arrival', back: 'Choose another room',
      submitBtn: 'Send booking request', sending: 'Sending…',
      consentA: 'I have read and agree to the', consentB: 'and the', privacyLink: 'Personal Data Protection Policy', termsLink: 'Booking Terms',
      maxGuests: function (n) { return 'Up to ' + n + ' guests'; }, seePhotos: function (n) { return 'See ' + n + ' photos'; },
      howTitle: 'How booking works',
      s1t: 'Send a request', s1p: 'Choose your dates and an available room type. The room is held for you as soon as you send it.',
      s2t: 'We call to confirm', s2p: 'Our staff call the number you leave to confirm the booking and answer any questions.',
      s3t: 'Check in and pay', s3p: 'Check-in from 14:00, check-out by 12:00. Please bring your ID card or passport.',
      roomsTitle: 'Room types', roomsSub: 'Prices per night. Choose dates above to see what is available.',
      lookupTitle: 'Find my booking', lookupSub: 'Enter your booking code (MS-xxxxxx) and the phone number you booked with.',
      code: 'Booking code', lookupBtn: 'Find booking', address: 'Address', openMap: 'Open map', hotline: 'Hotline',
      times: 'Check-in / check-out', timesText: 'Check-in from 14:00<br>Check-out by 12:00',
      resultsFor: function (n, a, b) { return 'Available for ' + n + (n > 1 ? ' nights' : ' night') + ', ' + a + ' → ' + b; },
      perNight: '/ night', nightsN: function (n) { return n + (n > 1 ? ' nights' : ' night'); }, totalFor: function (n) { return 'for ' + n + (n > 1 ? ' nights' : ' night'); },
      pick: 'Choose this room', soldOut: 'Sold out', left: function (n) { return n + (n > 1 ? ' rooms left' : ' room left'); },
      roomsCount: function (n) { return n + (n > 1 ? ' rooms' : ' room'); }, fromPrice: 'from', noRooms: 'No rooms are open for online booking yet. Please call us.',
      allSold: 'We are fully booked on these dates. Try other dates or call us.',
      guestN: function (n) { return n + (n > 1 ? ' guests' : ' guest'); },
      summary: function (o) { return '<b>' + o.type + '</b> · ' + o.prop + '<br>' + o.a + ' → ' + o.b + ' · ' + o.n + (o.n > 1 ? ' nights' : ' night'); },
      doneTitle: 'Request sent, your room is on hold',
      doneText: function (p) { return 'The hotel will call <b>' + p + '</b> as soon as possible to confirm. Please keep your booking code.'; },
      doneEmail: 'The booking details have been sent to your email.',
      roomType: 'Room type', stay: 'Stay', total: 'Estimated total', newBooking: 'Book another room', callNow: 'Call the hotel',
      st: { 'Chờ xác nhận': 'Awaiting hotel confirmation', 'Đã đặt': 'Confirmed', 'Đã nhận phòng': 'Checked in', 'Đã trả phòng': 'Checked out', 'Đã huỷ': 'Cancelled' },
      lkRoom: 'Room', lkPaid: 'Paid', lkRemain: 'Balance', status: 'Status', guestName: 'Guest',
      navGuide: 'Travel guide', guideTitle: 'Travel guide (in Vietnamese)', guideAll: 'All articles',
      guestsRoom: 'Guests / rooms', guestLimit: function (n, r) { return 'Up to ' + n + ' guests for ' + r + (r > 1 ? ' rooms' : ' room') + ' of this type.'; },
      kidPolicy: function () { return 'Children under 12 sharing a bed with parents stay free and are not counted (one child per bed).'; },
      kidCap: function (b) { return '+ ' + b + (b > 1 ? ' children' : ' child') + ' under 12 free'; },
      kidsN: function (n) { return n + (n > 1 ? ' children' : ' child'); },
      holidayNote: function (h) { return 'Price includes the holiday surcharge (' + h + ').'; },
      avgNight: 'avg.',
      datesChanged: 'You changed the dates. Tap "See available rooms" to see rooms and prices for the new dates.',
      copyCode: 'Copy code', copied: 'Copied', lookupThis: 'View this booking',
      changeHow: function (tel) { return 'Need to change or cancel? Call <a href="tel:' + tel.replace(/\s/g, '') + '">' + tel + '</a>. Nothing is charged online, so cancelling is free.'; },
      photoN: function (i, n) { return 'View photo ' + i + ' of ' + n; },
      err: {
        NEED_DATES: 'Please choose check-in and check-out dates.', BAD_DATES: 'Check-out must be after check-in.',
        PAST: 'That check-in date has passed.', BAD_NAME: 'Please enter your name.',
        BAD_PHONE: 'Please check your phone number. For non-Vietnamese numbers, include the country code, e.g. +44 7700 900123.', BAD_EMAIL: 'Please check your email address.',
        TOO_MANY_KIDS: 'Only one child under 12 per bed. Please add a room or call us.',
        NETWORK: 'Could not reach the hotel. Check your connection and try again, or call us.',
        LOOKUP_NEED: 'Please enter your booking code and phone number.',
        LOOKUP_FORMAT: 'A booking code looks like MS-123456 (MS- and 6 digits). Please check it.',
        BAD_REQUEST: 'Please check your booking code (MS-123456) and phone number.',
        TOO_MANY_GUESTS: 'Too many guests for the rooms selected. Add a room or reduce the number of guests.',
        STALE: 'Your dates changed. Please search again for the new dates.',
        BAD_DATES: 'Check-out must be after check-in.', PAST: 'That check-in date has passed.',
        CONSENT: 'Please tick the box to agree to the Personal Data Protection Policy and Booking Terms.',
        SOLD_OUT: 'Sorry, this room type has just sold out for your dates.', TOO_LONG: 'Online bookings are limited to 30 nights. Please call us for longer stays.',
        TOO_FAR: 'Bookings open up to 365 days ahead.', LIMIT_PHONE: 'This phone number already has several requests waiting. Please call us.',
        DUPLICATE: 'This request was just sent. We will call you shortly.', BUSY: 'We are receiving many requests. Please try again in a moment.',
        CLOSED: 'Online booking is paused. Please call us.', NOT_FOUND: 'No booking matches that code and phone number. Please check both (use the phone number you booked with).',
        SPAM: 'That was quick! Please check your details and send again.', BAD_TYPE: 'This room type is no longer available online. Please reload the page.'
      }
    }
  };
  var saved = null; try { saved = localStorage.getItem('ms_lang'); } catch (x) {}
  var lang = saved === 'en' ? 'en' : 'vi';   // mặc định tiếng Việt, khách bấm EN để đổi
  var t = function (k) { return T[lang][k]; };
  function errText(code, serverMsg) {
    // Server trả câu tiếng Việt; khi xem tiếng Anh thì dịch theo mã lỗi
    if (lang === 'vi') return (code === 'NOT_FOUND' ? T.vi.err.NOT_FOUND : serverMsg) || T.vi.err[code] || T.vi.err.NETWORK;
    return T.en.err[code] || T.en.err.NETWORK;
  }
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = T[lang][el.getAttribute('data-i18n')];
      if (typeof v === 'string') el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.placeholder = T[lang][el.getAttribute('data-i18n-ph')]; });
    $('lang-btn').textContent = lang === 'vi' ? 'EN' : 'VI';
    applyCms();
    updateNights();
    renderCatalog();
    if (state.avail) renderResults();
    if (state.pick) renderPickSummary();
  }

  /* ======================= TIỆN ÍCH ======================= */
  var money = function (n) { return (Number(n) || 0).toLocaleString('vi-VN') + ' đ'; };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  /* Tên loại phòng, tiện nghi trong dữ liệu là tiếng Việt: dịch nhanh các từ thường gặp khi xem tiếng Anh */
  var EN_WORDS = [[/(\d+)\s*giường đôi/gi, function (m, n) { return n + (n > 1 ? ' double beds' : ' double bed'); }],
    [/(\d+)\s*giường đơn/gi, function (m, n) { return n + (n > 1 ? ' single beds' : ' single bed'); }],
    [/(\d+)\s*giường/gi, function (m, n) { return n + (n > 1 ? ' beds' : ' bed'); }],
    [/có cửa sổ/gi, 'with window'], [/có ban công/gi, 'with balcony'], [/view biển|hướng biển/gi, 'sea view'],
    [/phòng gia đình/gi, 'family room'], [/phòng đôi/gi, 'double room'], [/phòng đơn/gi, 'single room'],
    [/điều hoà|điều hòa|máy lạnh/gi, 'Air conditioning'], [/tủ lạnh/gi, 'Fridge'], [/tắm nước nóng|nước nóng/gi, 'Hot shower'],
    [/bàn làm việc/gi, 'Desk'], [/máy sấy tóc/gi, 'Hair dryer'], [/ấm đun nước/gi, 'Kettle'], [/khăn tắm/gi, 'Towels']];
  function tr(s) {
    s = String(s == null ? '' : s);
    if (lang !== 'en') return s;
    EN_WORDS.forEach(function (w) { s = s.replace(w[0], w[1]); });
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function ymd(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function parseYmd(s) { var p = String(s).split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(s, n) { var d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); }
  function nightsBetween(a, b) { return Math.round((parseYmd(b) - parseYmd(a)) / 86400000); }
  function niceDate(s) {
    var d = parseYmd(s);
    var wd = lang === 'vi' ? ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d.getDay()] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()];
    return wd + ' ' + ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2);
  }
  /* SĐT Việt Nam -> 0xxxxxxxxx; số nước ngoài có mã quốc gia -> +44… (giống máy chủ) */
  function cleanPhone(v) {
    var d = String(v || '').replace(/[^\d+]/g, '');
    if (d.indexOf('0084') === 0) d = '+84' + d.slice(4); else if (d.indexOf('00') === 0) d = '+' + d.slice(2);
    if (d.indexOf('+84') === 0) d = '0' + d.slice(3); else if (d.indexOf('84') === 0 && d.length === 11) d = '0' + d.slice(2);
    if (d.charAt(0) === '+') { var intl = '+' + d.slice(1).replace(/\D/g, ''); return /^\+[1-9]\d{6,14}$/.test(intl) ? intl : ''; }
    d = d.replace(/\D/g, '');
    return /^0\d{9}$/.test(d) ? d : '';
  }
  function prettyPhone(p) { return p.charAt(0) === '+' ? p : p.replace(/^(\d{4})(\d{3})(\d{3})$/, '$1 $2 $3'); }
  function sunMark() {
    return '<svg viewBox="0 0 120 60" aria-hidden="true"><g stroke="#F0B36A" stroke-width="3.5" stroke-linecap="round" opacity=".7">' +
      '<line x1="60" y1="16" x2="60" y2="3"/><line x1="40" y1="22" x2="33" y2="10"/><line x1="80" y1="22" x2="87" y2="10"/>' +
      '<line x1="26" y1="36" x2="14" y2="29"/><line x1="94" y1="36" x2="106" y2="29"/></g><path d="M28 60a32 32 0 0164 0z" fill="#F0B36A"/></svg>';
  }
  /** Mô tả, ảnh, tiện nghi của loại phòng: lấy từ trang quản trị (API), thiếu thì dùng ROOM_INFO trong config.js */
  function typeMeta(key, name) {
    var m = {};
    if (state.cfg) state.cfg.properties.forEach(function (p) { p.types.forEach(function (ty) { if (ty.key === key) m = ty; }); });
    var local = (C.ROOM_INFO || {})[name] || {};
    var photos = (m.photos && m.photos.length) ? m.photos : (local.photo ? [{ full: local.photo, thumb: local.photo }] : []);
    return { photos: photos, desc: (lang === 'en' ? (m.descEn || m.desc) : m.desc) || local[lang] || local.vi || '', amenities: m.amenities || [], capacity: m.capacity || 0, area: m.area || '', beds: m.beds || 1 };
  }
  function cmsText(base) {
    var c = (state.cfg && state.cfg.content) || {};
    return c[base + '_' + lang] || (lang === 'en' ? '' : c[base + '_vi']) || '';
  }
  function applyCms() {
    if (!state.cfg || !state.cfg.content) return;
    document.querySelectorAll('[data-cms]').forEach(function (el) {
      var v = cmsText(el.getAttribute('data-cms'));
      if (v) el.textContent = v;
    });
    var intro = cmsText('intro'), gal = state.cfg.content.gallery || [];
    $('intro').hidden = !intro && !gal.length;
    $('intro-text').textContent = intro;
    $('intro-text').hidden = !intro;
    $('gallery').innerHTML = gal.map(function (g, i) {
      return '<button type="button" class="g-item" data-gal="' + i + '" aria-label="' + esc(t('photoN')(i + 1, gal.length)) + '"><img src="' + esc(g.thumb) + '" alt="" loading="lazy"></button>';
    }).join('');
  }

  /* ---------- Xem ảnh lớn ---------- */
  var viewer = { list: [], i: 0 };
  function openPhotos(list, i) {
    if (!list || !list.length) return;
    viewer.list = list; viewer.i = i || 0; showPhoto();
    var d = $('photo-dialog');
    if (d.showModal) d.showModal(); else d.setAttribute('open', '');
  }
  function showPhoto() {
    var p = viewer.list[viewer.i];
    $('pd-img').src = p.full;
    $('pd-count').textContent = (viewer.i + 1) + ' / ' + viewer.list.length;
    $('pd-prev').hidden = $('pd-next').hidden = viewer.list.length < 2;
  }
  function stepPhoto(d) { viewer.i = (viewer.i + d + viewer.list.length) % viewer.list.length; showPhoto(); }

  /* ======================= GỌI API ======================= */
  function apiGet(params) {
    if (DEMO) return Demo.get(params);
    var q = Object.keys(params).map(function (k) { return k + '=' + encodeURIComponent(params[k]); }).join('&');
    return fetch(C.API_URL + '?' + q, { method: 'GET', redirect: 'follow' }).then(function (r) { return r.json(); });
  }
  function apiPost(body) {
    if (DEMO) return Demo.post(body);
    // Không đặt Content-Type để trình duyệt gửi text/plain -> tránh preflight CORS với Apps Script
    return fetch(C.API_URL, { method: 'POST', redirect: 'follow', body: JSON.stringify(body) }).then(function (r) { return r.json(); });
  }

  /* ======================= DỮ LIỆU MẪU (khi chưa có API_URL) ======================= */
  var Demo = (function () {
    var cfg = window.MS.demoConfig();
    var wait = function (v) { return new Promise(function (res) { setTimeout(function () { res(v); }, 450); }); };
    return {
      get: function (p) {
        if (p.api === 'config') return wait(cfg = window.MS.demoConfig());
        if (p.api === 'availability') {
          var n = nightsBetween(p.checkIn, p.checkOut);
          return wait({ ok: true, enabled: true, checkIn: p.checkIn, checkOut: p.checkOut, nights: n, properties: cfg.properties.map(function (pr, i) {
            return { id: pr.id, name: pr.name, address: pr.address, types: pr.types.map(function (ty, j) {
              var av = [5, 1, 0, 2][(i * 3 + j) % 4];
              return { key: ty.key, name: ty.name, rooms: ty.rooms, available: av, pricePerNight: ty.priceFrom, samePrice: true, amount: ty.priceFrom * n, beds: ty.beds || 1 };
            }) };
          }) });
        }
        if (p.api === 'lookup') return wait({ ok: true, code: String(p.code).toUpperCase(), status: 'Chờ xác nhận', name: 'Nguyễn Văn A', propertyName: 'Marina Hotel', typeName: 'Phòng đôi', room: '', checkIn: ymd(new Date()) + ' 14:00', checkOut: addDays(ymd(new Date()), 2) + ' 12:00', total: 900000, paid: 0, remaining: 900000 });
        return wait({ ok: false, code: 'BAD_REQUEST' });
      },
      post: function (b) {
        return wait({ ok: true, code: 'MS-' + String(Date.now()).slice(-6), codes: ['MS-' + String(Date.now()).slice(-6)], typeName: b.roomType,
          checkIn: b.checkIn, checkOut: b.checkOut, nights: nightsBetween(b.checkIn, b.checkOut), qty: b.rooms, total: state.pick.type.pricePerNight * nightsBetween(b.checkIn, b.checkOut) * b.rooms, emailSent: !!b.email });
      }
    };
  })();

  /* ======================= TRẠNG THÁI ======================= */
  var state = { cfg: null, avail: null, pick: null, formShownAt: 0 };

  function updateNights() {
    var a = $('in-date').value, b = $('out-date').value;
    var n = a && b ? nightsBetween(a, b) : 0;
    $('nights').textContent = n > 0 ? n : '–';
    var ci = (state.cfg && state.cfg.checkinTime) || '14:00', co = (state.cfg && state.cfg.checkoutTime) || '12:00';
    $('in-hint').textContent = a ? t('from') + ' ' + ci + ', ' + niceDate(a) : '';
    $('out-hint').textContent = b ? (lang === 'vi' ? 'Trước ' : 'By ') + co + ', ' + niceDate(b) : '';
  }

  function initDates(today) {
    var inEl = $('in-date'), outEl = $('out-date');
    inEl.min = today;
    inEl.max = addDays(today, (state.cfg && state.cfg.maxDaysAhead) || 365);
    if (!inEl.value || inEl.value < today) inEl.value = today;
    outEl.min = addDays(inEl.value, 1);
    if (!outEl.value || outEl.value <= inEl.value) outEl.value = addDays(inEl.value, 1);
    updateNights();
  }

  /* ---------- Danh mục loại phòng (phần giới thiệu) ---------- */
  function renderCatalog() {
    var box = $('room-catalog');
    if (!state.cfg) { box.innerHTML = '<div class="skeleton"></div>'; return; }
    var items = [];
    state.cfg.properties.forEach(function (p) {
      p.types.forEach(function (ty) { items.push({ p: p, ty: ty }); });
    });
    if (!items.length) { box.innerHTML = '<p class="muted">' + t('noRooms') + '</p>'; return; }
    var multi = state.cfg.properties.length > 1;
    box.innerHTML = items.map(function (it) {
      var m = typeMeta(it.ty.key, it.ty.name);
      var img = m.photos.length ? '<img src="' + esc(m.photos[0].thumb) + '" alt="' + esc(tr(it.ty.name)) + '" loading="lazy">' : sunMark();
      var facts = [];
      if (multi) facts.push(esc(it.p.name));
      if (m.capacity) facts.push(t('maxGuests')(m.capacity) + ' ' + t('kidCap')(m.beds));
      if (m.area) facts.push(esc(m.area));
      return '<article class="cat-item">' +
        (m.photos.length ? '<button type="button" class="img" data-key="' + esc(it.ty.key) + '" aria-label="' + esc(t('seePhotos')(m.photos.length)) + '">' + img +
          (m.photos.length > 1 ? '<span class="pc">' + esc(t('seePhotos')(m.photos.length)) + '</span>' : '') + '</button>' : '<div class="img">' + img + '</div>') +
        '<h3>' + esc(tr(it.ty.name)) + '</h3>' +
        (facts.length ? '<p class="meta">' + facts.join(' · ') + '</p>' : '') +
        (m.desc ? '<p class="desc">' + esc(m.desc) + '</p>' : '') +
        (m.amenities.length ? '<ul class="amen">' + m.amenities.map(function (a) { return '<li>' + esc(tr(a)) + '</li>'; }).join('') + '</ul>' : '') +
        '<p class="from">' + (it.ty.priceFrom !== it.ty.priceTo ? t('fromPrice') + ' ' : '') + money(it.ty.priceFrom) + ' <span class="per">' + t('perNight') + '</span></p></article>';
    }).join('');
  }

  /* ---------- Tìm phòng trống ---------- */
  /* QA-02: kết quả chỉ dùng được cho đúng bộ ngày đã tìm. Đổi ngày là bỏ kết quả cũ, phản hồi về muộn của lần tìm trước bị bỏ qua. */
  var searchSeq = 0;
  function markInvalid(el, on) { if (on) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid'); }
  function invalidateResults(showNote) {
    searchSeq++;
    state.avail = null;
    state.pick = null;
    $('results').innerHTML = showNote ? '<p class="results-note">' + esc(t('datesChanged')) + '</p>' : '';
    $('search-btn').disabled = !!(state.cfg && state.cfg.enabled === false);
    $('search-btn').textContent = t('searchBtn');
  }
  function search(e) {
    if (e) e.preventDefault();
    var a = $('in-date').value, b = $('out-date').value, errEl = $('search-error');
    errEl.textContent = '';
    markInvalid($('in-date'), false); markInvalid($('out-date'), false);
    var today = (state.cfg && state.cfg.today) || ymd(new Date());
    var fail = function (code, el) { invalidateResults(false); errEl.textContent = T[lang].err[code]; if (el) { markInvalid(el, true); el.focus(); } };
    if (!a || !b) return fail('NEED_DATES', !a ? $('in-date') : $('out-date'));
    if (a < today) return fail('PAST', $('in-date'));
    if (nightsBetween(a, b) < 1) return fail('BAD_DATES', $('out-date'));
    hideGuestStep();
    var seq = ++searchSeq;
    state.avail = null;
    var btn = $('search-btn');
    btn.disabled = true; btn.textContent = t('searching');
    $('results').innerHTML = '<div class="skeleton"></div><div class="skeleton"></div>';
    apiGet({ api: 'availability', checkIn: a, checkOut: b }).then(function (res) {
      if (seq !== searchSeq) return;   // ngày đã đổi trong lúc chờ
      if (!res.ok) { $('results').innerHTML = ''; errEl.textContent = errText(res.code, res.message); return; }
      if (res.checkIn !== $('in-date').value || res.checkOut !== $('out-date').value) { $('results').innerHTML = ''; return; }
      state.avail = res;
      saveStay();
      renderResults();
      if (state.resumeKey) {   // QA-05: tải lại trang thì mở lại đúng loại phòng đã chọn nếu còn phòng
        var key = state.resumeKey; state.resumeKey = null;
        res.properties.forEach(function (p, pi) { p.types.forEach(function (ty, ti) { if (ty.key === key && ty.available > 0) choose(pi, ti); }); });
      }
    }).catch(function () {
      if (seq !== searchSeq) return;
      $('results').innerHTML = ''; errEl.textContent = errText('NETWORK');
    }).then(function () { if (seq === searchSeq) { btn.disabled = false; btn.textContent = t('searchBtn'); } });
  }

  /* QA-05: nhớ ngày lưu trú và loại phòng đang chọn trong phiên (không lưu thông tin cá nhân) */
  function saveStay() {
    try {
      sessionStorage.setItem('ms_stay', JSON.stringify({ a: $('in-date').value, b: $('out-date').value, k: state.pick ? state.pick.type.key : '', at: Date.now() }));
    } catch (x) {}
  }
  function readStay(today) {
    try {
      var s = JSON.parse(sessionStorage.getItem('ms_stay') || 'null');
      if (!s || Date.now() - s.at > 2 * 3600 * 1000 || !s.a || !s.b || s.a < today || s.b <= s.a) return null;
      return s;
    } catch (x) { return null; }
  }

  function renderResults() {
    var r = state.avail, box = $('results');
    if (!r) { box.innerHTML = ''; return; }
    var any = false, multi = r.properties.length > 1;
    var html = '<h3>' + esc(t('resultsFor')(r.nights, niceDate(r.checkIn), niceDate(r.checkOut))) + '</h3>';
    r.properties.forEach(function (p, pi) {
      if (multi) html += '<p class="prop-name">' + esc(p.name) + (p.address ? ' · ' + esc(p.address) : '') + '</p>';
      p.types.forEach(function (ty, ti) {
        var info = typeMeta(ty.key, ty.name);
        var sold = ty.available <= 0;
        if (!sold) any = true;
        var thumb = info.photos.length ? '<img class="thumb" src="' + esc(info.photos[0].thumb) + '" alt="" loading="lazy">' : '<div class="thumb ph">' + sunMark() + '</div>';
        var cls = sold ? 'none' : ty.available <= 2 ? 'low' : '';
        var base = ty.pricePerNight * r.nights, avg = Math.round(ty.amount / r.nights / 1000) * 1000;   // v13: giá ngày đặc biệt
        html += '<div class="type-row' + (sold ? ' sold' : '') + '">' + thumb +
          '<div><h4>' + esc(tr(ty.name)) + '</h4>' + (info.capacity ? '<p class="cap">' + esc(t('maxGuests')(info.capacity)) + ' / ' + (lang === 'vi' ? 'phòng' : 'room') + ' ' + esc(t('kidCap')(ty.beds || info.beds)) + '</p>' : '') +
          (info.desc ? '<p class="desc">' + esc(lang === 'en' && info.descEn ? info.descEn : info.desc) + '</p>' : '') +
          '<span class="avail ' + cls + '">' + (sold ? t('soldOut') : t('left')(ty.available)) + '</span></div>' +
          '<div class="price"><div><span class="per">' + (ty.samePrice ? '' : t('fromPrice') + ' ') + (ty.amount !== base ? t('avgNight') + ' ' + money(avg) : money(ty.pricePerNight)) + ' ' + t('perNight') + '</span>' +
          '<span class="amt">' + money(ty.amount) + '</span><span class="per">' + t('totalFor')(r.nights) + '</span>' +
          (ty.holiday && !sold ? '<span class="holiday-note">' + esc(t('holidayNote')(ty.holiday)) + '</span>' : '') + '</div>' +
          (sold ? '' : '<button class="btn primary" type="button" data-p="' + pi + '" data-t="' + ti + '">' + t('pick') + '</button>') +
          '</div></div>';
      });
    });
    if (!any) html += '<p class="form-error">' + t('allSold') + '</p>';
    box.innerHTML = html;
  }

  /* ---------- Bước thông tin khách ---------- */
  function choose(pi, ti) {
    if (!state.avail || state.avail.checkIn !== $('in-date').value || state.avail.checkOut !== $('out-date').value) {
      invalidateResults(false); $('search-error').textContent = T[lang].err.STALE; return;
    }
    var p = state.avail.properties[pi], ty = p.types[ti];
    state.pick = { prop: p, type: ty, cap: typeMeta(ty.key, ty.name).capacity || 0, beds: ty.beds || typeMeta(ty.key, ty.name).beds || 1, checkIn: state.avail.checkIn, checkOut: state.avail.checkOut, nights: state.avail.nights };
    saveStay();
    var maxRooms = Math.min(ty.available, (state.cfg && state.cfg.maxRooms) || 3);
    $('g-rooms').innerHTML = Array.from({ length: maxRooms }, function (_, i) { return '<option value="' + (i + 1) + '">' + (i + 1) + '</option>'; }).join('');
    updateGuestLimit(2);
    renderPickSummary();
    $('results').hidden = true;
    $('search-form').hidden = true;
    $('guest-step').hidden = false;
    $('guest-error').textContent = '';
    state.formShownAt = Date.now();
    $('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { $('g-name').focus({ preventScroll: true }); }, 350);
  }
  function renderPickSummary() {
    var k = state.pick;
    $('pick-summary').innerHTML = t('summary')({ type: esc(tr(k.type.name)), prop: esc(k.prop.name), a: niceDate(k.checkIn), b: niceDate(k.checkOut), n: k.nights });
    updateTotal();
    updateGuestLimit();
  }
  function updateTotal() {
    if (!state.pick) return;
    var qty = Number($('g-rooms').value) || 1;
    $('g-total').textContent = money(state.pick.type.amount * qty);
    var hn = $('g-holiday');
    if (hn) { hn.textContent = state.pick.type.holiday ? t('holidayNote')(state.pick.type.holiday) : ''; hn.hidden = !state.pick.type.holiday; }
  }
  /* QA-03: số khách tối đa = sức chứa mỗi phòng × số phòng */
  function updateGuestLimit(prefer) {
    if (!state.pick) return;
    var qty = Number($('g-rooms').value) || 1, cap = state.pick.cap;
    var max = cap ? cap * qty : 12;
    var cur = prefer || Number($('g-guests').value) || 2;
    var sel = Math.min(cur, max);
    $('g-guests').innerHTML = Array.from({ length: max }, function (_, i) { return '<option value="' + (i + 1) + '"' + (i + 1 === sel ? ' selected' : '') + '>' + (i + 1) + '</option>'; }).join('');
    var hint = $('g-guest-hint');
    if (hint) hint.textContent = (cap ? t('guestLimit')(max, qty) + (cur > max ? ' ' + (lang === 'vi' ? 'Đã giảm số khách cho phù hợp.' : 'Guests reduced to fit.') : '') + ' ' : '') + t('kidPolicy')();
  }
  function hideGuestStep() {
    $('guest-step').hidden = true; $('done-step').hidden = true;
    $('results').hidden = false; $('search-form').hidden = false;
  }

  function submitBooking(e) {
    e.preventDefault();
    var errEl = $('guest-error'); errEl.textContent = '';
    var name = $('g-name').value.trim(), phone = cleanPhone($('g-phone').value), email = $('g-email').value.trim();
    ['g-name', 'g-phone', 'g-email'].forEach(function (id) { $(id).removeAttribute('aria-invalid'); });
    var bad = function (id, code) { $(id).setAttribute('aria-invalid', 'true'); $(id).focus(); errEl.textContent = T[lang].err[code]; };
    if (name.length < 2) return bad('g-name', 'BAD_NAME');
    if (!phone) return bad('g-phone', 'BAD_PHONE');
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return bad('g-email', 'BAD_EMAIL');
    if (!$('g-consent').checked) { $('g-consent').focus(); errEl.textContent = T[lang].err.CONSENT; return; }

    var k = state.pick;
    if (!k || !state.avail || k.checkIn !== state.avail.checkIn || k.checkOut !== state.avail.checkOut) { errEl.textContent = T[lang].err.STALE; return; }
    var qtyN = Number($('g-rooms').value) || 1, guestsN = Number($('g-guests').value) || 1;
    if (k.cap && guestsN > k.cap * qtyN) { $('g-guests').focus(); errEl.textContent = T[lang].err.TOO_MANY_GUESTS; return; }
    var body = {
      action: 'create', propertyId: k.prop.id, roomType: k.type.name, checkIn: k.checkIn, checkOut: k.checkOut,
      rooms: Number($('g-rooms').value) || 1, guests: Number($('g-guests').value) || 1,
      name: name, phone: phone, email: email, note: $('g-note').value.trim(),
      hp: $('g-website').value, t: Date.now() - state.formShownAt, lang: lang, consent: $('g-consent').checked === true
    };
    var btn = $('submit-btn');
    btn.disabled = true; btn.textContent = t('sending');
    apiPost(body).then(function (res) {
      if (!res.ok) {
        errEl.textContent = errText(res.code, res.message);
        if (res.code === 'SOLD_OUT') { state.avail = null; }
        return;
      }
      res.guests = guestsN;
      try { sessionStorage.removeItem('ms_stay'); } catch (x) {}
      showDone(res, phone);
    }).catch(function () { errEl.textContent = errText('NETWORK'); })
      .then(function () { btn.disabled = false; btn.textContent = t('submitBtn'); });
  }

  function showDone(res, phone) {
    var k = state.pick;
    var tel = window.MS.contact(state.cfg).hotlines[0] || '';
    $('guest-step').hidden = true;
    var d = $('done-step');
    d.innerHTML = '<div class="mark">' + sunMark() + '</div><h3>' + t('doneTitle') + '</h3>' +
      '<div class="code-row"><span class="badge pending">' + esc(T[lang].st['Chờ xác nhận']) + '</span><div class="code">' + esc(res.codes.join(' · ')) + '</div>' +
      '<button class="btn ghost sm" type="button" id="copy-code">' + t('copyCode') + '</button></div>' +
      '<p>' + t('doneText')(esc(prettyPhone(phone))) + (res.emailSent ? ' ' + t('doneEmail') : '') + '</p>' +
      '<dl><dt>' + t('roomType') + '</dt><dd>' + esc(tr(k.type.name)) + (res.qty > 1 ? ' × ' + res.qty : '') + ' · ' + esc(k.prop.name) + '</dd>' +
      '<dt>' + t('guestsRoom') + '</dt><dd>' + t('guestN')(res.guests || res.qty) + (res.children ? ' + ' + t('kidsN')(res.children) : '') + ' · ' + t('roomsCount')(res.qty || 1) + '</dd>' +
      '<dt>' + t('stay') + '</dt><dd>' + niceDate(res.checkIn) + ' → ' + niceDate(res.checkOut) + ' (' + t('nightsN')(res.nights) + ')</dd>' +
      '<dt>' + t('total') + '</dt><dd>' + money(res.total) + (res.holiday ? '<small class="holiday-note">' + esc(t('holidayNote')(res.holiday)) + '</small>' : '') + '</dd></dl>' +
      '<p class="change-how">' + t('changeHow')(esc(tel)) + '</p>' +
      '<div class="actions"><button class="btn primary" type="button" id="lookup-this">' + t('lookupThis') + '</button>' +
      '<a class="btn peach" href="tel:' + tel.replace(/\s/g, '') + '">' + t('callNow') + '</a>' +
      '<button class="btn ghost" type="button" id="again-btn">' + t('newBooking') + '</button></div>';
    d.hidden = false;
    d.focus();
    $('copy-code').onclick = function () {
      var b = this, txt = res.codes.join(' ');
      var ok = function () { b.textContent = t('copied'); setTimeout(function () { b.textContent = t('copyCode'); }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, function () {});
      else { var r = document.createRange(); r.selectNodeContents(d.querySelector('.code')); var sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
    };
    $('lookup-this').onclick = function () {
      $('l-code').value = res.codes[0]; $('l-phone').value = phone;
      $('lookup').scrollIntoView({ behavior: 'smooth', block: 'start' });
      lookup();
    };
    $('again-btn').onclick = function () {
      state.pick = null; $('guest-form').reset(); hideGuestStep(); search();
    };
  }

  /* ---------- Tra cứu đơn ---------- */
  function lookup(e) {
    if (e) e.preventDefault();
    var code = $('l-code').value.trim().toUpperCase().replace(/\s/g, ''), phone = cleanPhone($('l-phone').value), box = $('lookup-result');
    markInvalid($('l-code'), false); markInvalid($('l-phone'), false);
    if (!code || !$('l-phone').value.trim()) { box.innerHTML = '<p class="form-error">' + T[lang].err.LOOKUP_NEED + '</p>'; return; }
    if (!/^(MS-?)?\d{6}$/.test(code)) { markInvalid($('l-code'), true); box.innerHTML = '<p class="form-error">' + T[lang].err.LOOKUP_FORMAT + '</p>'; return; }
    if (!phone) { markInvalid($('l-phone'), true); box.innerHTML = '<p class="form-error">' + T[lang].err.BAD_PHONE + '</p>'; return; }
    code = 'MS-' + code.replace(/^MS-?/, '');
    box.innerHTML = '<div class="skeleton"></div>';
    apiGet({ api: 'lookup', code: code, phone: phone }).then(function (r) {
      if (!r.ok) { box.innerHTML = '<p class="form-error">' + esc(errText(r.code, r.message)) + '</p>'; return; }
      var cls = { 'Chờ xác nhận': 'pending', 'Đã đặt': 'booked', 'Đã nhận phòng': 'in', 'Đã trả phòng': 'out', 'Đã huỷ': 'cancel' }[r.status] || 'out';
      var f = function (s) { var p = String(s).split(' '); return niceDate(p[0]) + (p[1] ? ' ' + p[1] : ''); };
      box.innerHTML = '<div class="lk-card"><span class="badge ' + cls + '">' + esc(T[lang].st[r.status] || r.status) + '</span>' +
        '<div>' + t('code') + '<b>' + esc(r.code) + '</b></div>' +
        '<div>' + t('guestName') + '<b>' + esc(r.name) + '</b></div>' +
        '<div>' + t('roomType') + '<b>' + esc(tr(r.typeName || '—')) + (r.room ? ' · ' + t('lkRoom') + ' ' + esc(r.room) : '') + '</b></div>' +
        '<div>' + t('stay') + '<b>' + f(r.checkIn) + ' → ' + f(r.checkOut) + '</b></div>' +
        (r.guests || r.rooms ? '<div>' + t('guestsRoom') + '<b>' + (r.guests ? t('guestN')(r.guests) : '—') + (r.children ? ' + ' + t('kidsN')(r.children) : '') + ' · ' + t('roomsCount')(r.rooms || 1) + '</b></div>' : '') +
        '<div>' + t('total') + '<b>' + money(r.total) + '</b></div>' +
        (r.paid > 0 ? '<div>' + t('lkPaid') + '<b>' + money(r.paid) + '</b></div><div>' + t('lkRemain') + '<b>' + money(r.remaining) + '</b></div>' : '') +
        '</div>' +
        (r.status !== 'Đã huỷ' && r.status !== 'Đã trả phòng' ? '<p class="change-how">' + t('changeHow')(esc(window.MS.contact(state.cfg).hotlines[0] || '')) + '</p>' : '');
    }).catch(function () { box.innerHTML = '<p class="form-error">' + errText('NETWORK') + '</p>'; });
  }

  /* ======================= KHỞI ĐỘNG ======================= */
  function init() {
    window.MS.fillFooter(null);
    if (DEMO) $('demo-note').hidden = false;
    initDates(ymd(new Date()));
    renderCatalog();
    applyLang();

    var onDate = function () {
      $('search-error').textContent = '';
      markInvalid($('in-date'), false); markInvalid($('out-date'), false);
      if (state.avail || searchSeq) invalidateResults(!!$('results').innerHTML || !!state.avail);
      updateNights();
    };
    $('in-date').addEventListener('change', function () {
      var a = this.value;
      if (a) {
        $('out-date').min = addDays(a, 1);
        if (!$('out-date').value || $('out-date').value <= a) $('out-date').value = addDays(a, 1);
      }
      onDate();
    });
    ['input'].forEach(function (ev) { $('in-date').addEventListener(ev, function () { if (state.avail) invalidateResults(true); }); $('out-date').addEventListener(ev, function () { if (state.avail) invalidateResults(true); }); });
    $('out-date').addEventListener('change', onDate);
    $('search-form').addEventListener('submit', search);
    $('results').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-p]');
      if (b) choose(+b.dataset.p, +b.dataset.t);
    });
    $('g-rooms').addEventListener('change', function () { updateTotal(); updateGuestLimit(); });
    $('room-catalog').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-key]');
      if (b) { var k = b.dataset.key; openPhotos(typeMeta(k, '').photos, 0); }
    });
    $('gallery').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-gal]');
      if (b) openPhotos(state.cfg.content.gallery, +b.dataset.gal);
    });
    $('pd-close').addEventListener('click', function () { $('photo-dialog').close(); });
    $('pd-prev').addEventListener('click', function () { stepPhoto(-1); });
    $('pd-next').addEventListener('click', function () { stepPhoto(1); });
    $('photo-dialog').addEventListener('click', function (e) { if (e.target === this) this.close(); });
    document.addEventListener('keydown', function (e) {
      if (!$('photo-dialog').open) return;
      if (e.key === 'ArrowLeft') stepPhoto(-1); else if (e.key === 'ArrowRight') stepPhoto(1);
    });
    $('back-btn').addEventListener('click', function () { hideGuestStep(); if (!state.avail) search(); });
    $('guest-form').addEventListener('submit', submitBooking);
    $('lookup-form').addEventListener('submit', lookup);
    $('lang-btn').addEventListener('click', function () {
      lang = lang === 'vi' ? 'en' : 'vi';
      try { localStorage.setItem('ms_lang', lang); } catch (x) {}
      applyLang();
    });

    (DEMO ? apiGet({ api: 'config' }) : window.MS.getConfig()).then(function (cfg) {
      if (!cfg.ok) throw new Error(cfg.message);
      state.cfg = cfg;
      initDates(cfg.today || ymd(new Date()));
      var stay = cfg.enabled ? readStay(cfg.today || ymd(new Date())) : null;
      if (stay) {
        $('in-date').value = stay.a; $('out-date').min = addDays(stay.a, 1); $('out-date').value = stay.b; updateNights();
        state.resumeKey = stay.k || null;
        setTimeout(search, 0);
      }
      window.MS.fillFooter(cfg);
      applyCms();
      renderCatalog();
      if (!cfg.enabled) {
        var n = $('closed-note');
        n.textContent = lang === 'vi' ? 'Hiện chưa nhận đặt phòng trực tuyến. Để đặt phòng, vui lòng gọi hotline ' + window.MS.contact(cfg).hotlines.join(' – ') + '.' : 'Online booking is not open at the moment. Please call ' + window.MS.contact(cfg).hotlines.join(' – ') + ' to book.';
        n.hidden = false;
        $('search-btn').disabled = true;
      }
    }).catch(function () {
      state.cfg = { properties: [] };
      $('room-catalog').innerHTML = '<p class="form-error">' + errText('NETWORK') + '</p>';
    });
  }
  document.addEventListener('DOMContentLoaded', init);
})();
