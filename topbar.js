/* Thanh menu cố định: thêm nền khi khách lướt xuống */
(function () {
  'use strict';
  var bar = document.querySelector('.top');
  if (!bar) return;
  var ticking = false;
  function update() {
    bar.classList.toggle('scrolled', window.scrollY > 24);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
