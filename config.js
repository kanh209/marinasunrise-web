/* =====================================================================
 * CẤU HÌNH WEB ĐẶT PHÒNG MARINA SUNRISE — chỉ cần sửa file này
 * ===================================================================== */
window.MARINA_CONFIG = {
  // Link web app Apps Script (link /exec của trang quản lý — API dùng chung link này).
  // Để trống "" thì web chạy CHẾ ĐỘ XEM THỬ với dữ liệu mẫu, không ghi gì vào Sheet.
  API_URL: 'https://script.google.com/macros/s/AKfycbwsTtLvTciSxfeeCJZE-c850LVeGBIyY9wJqxvFwrQjh5gNcLrH_Nq_ZFU5apInSEhN/exec',

  // Các thông tin dưới đây chỉ dùng dự phòng khi chưa tải được nội dung từ trang quản trị (mục Website).
  HOTEL_NAME: 'Marina Sunrise Hotel',
  ADDRESS: 'Nguyễn Thái Học, Cát Tiến, Gia Lai (cũ: Cát Tiến, Bình Định)',
  HOTLINES: ['0941 710 046', '0985 744 818'],
  EMAIL: 'marinasunrise.vn@gmail.com',
  MAP_URL: 'https://www.google.com/maps/search/?api=1&query=Marina+Sunrise+Hotel+C%C3%A1t+Ti%E1%BA%BFn',

  // (Không bắt buộc) Ảnh & mô tả dự phòng theo LOẠI PHÒNG. Nên nhập ảnh, mô tả ở mục Website trong trang quản trị;
  // phần dưới chỉ dùng khi trang quản trị chưa có ảnh cho loại phòng đó.
  // Bỏ ảnh vào thư mục assets/rooms/ rồi ghi tên file vào "photo". Loại nào không khai báo vẫn hiện bình thường.
  ROOM_INFO: {
    // 'Phòng đôi': { photo: 'assets/rooms/phong-doi.jpg', vi: 'Giường đôi, cửa sổ lớn.', en: 'Double bed, large window.' },
    // 'Phòng gia đình': { photo: 'assets/rooms/gia-dinh.jpg', vi: '2 giường, phù hợp 4 người.', en: 'Two beds, sleeps four.' }
  }
};
