/**
 * Q VILLA — PHÒNG LAB CHIẾU SÁNG 3D NÂNG CẤP (ZEN DIMMER 24V • THẠCH CAO • SÂN SAU • ĐƯỜNG LUỒNG)
 * Kết hợp hồ sơ chốt 186 đèn OSRAM CRI 97 + OPPLE (140 âm trần + 03 hắt tường cầu thang + 43 ngoài trời · conversation 264c10df) & triết lý @thietkechieusang:
 *  - Đồng bộ 02 Quạt trần Panasonic 5 cánh KHÔNG ĐÈN (Ø1,50m · L6 Khách & L6A Bàn ăn): giữ 12 bóng viền Khách (264–306 lx),
 *    nâng cấp Bàn ăn L5A lên khung 2×2 (1.400×1.725mm, +3 bóng ròng, 307 lx CRI 97, 0% chớp cánh Ø1,50m!) & bổ sung Lộ 7 Thông tầng (T1-03)
 *  - Đổi 15 bóng điểm nhấn sang 3000K (0₫ chênh giá): 03 Đảo Bếp 36° + 12 Mini Φ45 đuôi giường (Master PA1 bỏ 02 Spot rọi tranh trần, dùng LED hốc tranh Đợt 2!)
 *  - Tách lộ Phòng Khách L3a (04 bóng nhấn vách TV/Sofa 3K) + L3b (08 bóng nền 4K) — 0% đèn cây chiếm diện tích!
 *  - Gói Dimmer LED 24V (chạy trên 13 nguồn OSRAM 24V thường) với hiệu ứng Fade-in / Fade-out 1.8s & Bật Tuần Tự
 *  - Bổ sung ĐẦY ĐỦ mô hình 3D Sân Sau Chữ L (8,10×1,86m, 4 công năng + Mái kính + Lam Z + Đáy ban công T2)
 *    và Đường Luồng Bắc (0,90m) + Mặt Tiền Tây (L3A, L4A, L4B, L13a/b)
 *  - Bổ sung Lớp Khung Thạch Cao & Vị Trí Đặt Nguồn / Module Dimmer 24V ngay trong không gian 3D
 */
(function () {
  'use strict';

  const CCT_HEX = {
    2700: 0xffab40, // Vàng siêu ấm: Trúc Chỉ, LED gầm giường cảm biến đêm, vách W7
    3000: 0xffcf7a, // Vàng ấm nghỉ dưỡng: LED hắt 24V, 15 bóng điểm nhấn (Đảo/Mini45), P.Thờ, Vườn WPC, BBQ
    3500: 0xffe4b8, // Trung tính ấm: Vòm Barrisol, Quạt đèn chế độ ăn tối
    4000: 0xfff8ec, // Trung tính sạch: Đèn nền 65° toàn nhà, Bếp, Lavabo 380mm, Đường luồng & Sân sau công năng
    5000: 0xe3f2ff  // Trắng tập trung: Duy nhất Phòng Làm Việc Đôi T3 ban ngày
  };

  function cctToHex(cct) {
    return CCT_HEX[cct] || 0xfff8ec;
  }

  const ZONE_CONFIGS = {
    T1_FULL: {
      id: 'T1_FULL',
      badge: 'TẦNG 1 FULL • MẶT TIỀN • ĐƯỜNG LUỒNG BẮC • KHÁCH/BẾP • SÂN SAU CHỮ L',
      title: 'Tầng 1 Toàn Cảnh: 02 Quạt Panasonic Ø1,5m Không Đèn • Bàn Ăn Khung 2×2 (307 lx) • Lộ 7 Thông Tầng • Đường Luồng & Sân Sau',
      subtitle: 'Cập nhật 264c10df: 02 Quạt Panasonic Ø1,50m KHÔNG ĐÈN (L6 Khách · L6A Bàn ăn) → Giữ 12 bóng viền Khách (tách L3a 3K / L3b 4K · 0% đèn cây) · Nâng Bàn ăn L5A lên khung 2×2 thoát cánh Ø1,5m (+3 bóng · 307 Lux CRI 97 · 0% chớp) · Thêm Lộ 7 Thông tầng (T1-03 · 3K) · Đảo Bếp 3K · Sân sau & Đường luồng Bắc',
      dims: { w: 15.6, d: 8.8, h: 3.53 },
      defaultTilt: 15,
      defaultBeam: 36,
      defaultDim: 100,
      optionLabel: 'So Sánh Chống Chớp Quạt Ø1,5m & Lệch Màu: Chốt Mới (Khung 2×2 + L3a/Đảo 3K) ↔ Bản Cũ (1 Bóng Sát Cánh 101mm + Đảo 4K)',
      cameras: {
        iso:      { pos: [1.5, 10.2, 12.8], target: [0.5, 0.9, 0.2], name: '🎥 1. Toàn Cảnh T1 + Luồng + Sân Sau' },
        top:      { pos: [0.5, 17.0, 0.01], target: [0.5, 0, 0.1], name: '🗺️ 2. Mặt Bằng Tổng 100% (Top-Down)' },
        living:   { pos: [-2.6, 1.55, 2.35], target: [-2.6, 1.45, -2.15], name: '🛋️ 3. P.Khách (Quạt Ø1,5m + L3a/L3b)' },
        dining:   { pos: [0.8, 2.05, 3.15], target: [1.15, 1.05, -0.75], name: '🍽️ 4. Bàn Ăn Khung 2×2 · Thông Tầng L7 · Đảo 3K' },
        backyard: { pos: [1.6, 5.1, 5.4], target: [6.4, 1.05, 0.25], name: '🌿 5. Sân Sau Chữ L 8,1m (Chính Diện CAD)' },
        alley:    { pos: [-6.4, 2.55, -5.95], target: [1.6, 1.25, -3.55], name: '🚶 6. Đường Luồng Bắc 0,9m & Mặt Tiền' }
      },
      circuits: [
        { id: 'L3A', code: 'Lộ 3A (Mặt Tiền & Luồng Bắc)', name: '02 Đèn hắt tường 2 đầu Mặt tiền Tây (3K IP65) + 02 Đèn tường Đường luồng Bắc 0,9m (4K IP65 +2,2m)', watt: 40, cct: 3000, luxContrib: 45, on: true, dimmable: false, aimable: false },
        { id: 'L4AB', code: 'Lộ 4A + 4B (Hiên & Mái Ô Tô Basi)', name: 'Trần nhôm Basi (0% ống bơ): 02 OPPLE Rc-U-R75-9W-55°-BK 3K (Hiên L4A) + 04 OPPLE Rc-U-R75-9W-55°-BK 4K (Mái sân ô tô L4B)', watt: 54, cct: 3000, luxContrib: 65, on: true, dimmable: false, aimable: false },
        { id: 'L1', code: 'Lộ 1 (Tiền Sảnh Phẳng +3.4m)', name: '03 Downlight OSRAM 65° Đen (10W · 4000K) thẳng tâm dọc — bỏ LED dây Sảnh', watt: 30, cct: 4000, luxContrib: 85, on: true, dimmable: false, aimable: false },
        { id: 'L4', code: 'Lộ 4 (LED Khe Hắt Khách — DIMMER 24V)', name: 'LED COB 24V 3000K Hắt hộp +3.53m & Khe rèm Tây + LED âm vách TV Đợt 2 (Fade-in 1.8s, Dim 10–100%!)', watt: 72, cct: 3000, luxContrib: 65, on: true, dimmable: true, aimable: false },
        { id: 'L3A_ACC', code: 'Lộ 3a (MỚI — 04 Bóng Nhấn Vách TV/Sofa)', name: 'Tách từ nút trống bỏ Ray L5 (T1-01): 04 bóng sát vách TV & Sofa chuyển 3000K — thay thế hoàn toàn đèn cây!', watt: 40, cct: 3000, luxContrib: 115, on: true, dimmable: false, aimable: true, defaultTilt: 15, defaultYaw: 0, beam: 36 },
        { id: 'L3B_BASE', code: 'Lộ 3b (08 Bóng Nền P.Khách 65° 4K)', name: '08 Downlight OSRAM 65° Đen (10W · 4000K) cách mũi cánh quạt Ø1,5m tận 1,20m (0% chớp, đủ 264–306 lx không cần thêm 4 bóng giữa)', watt: 80, cct: 4000, luxContrib: 195, on: true, dimmable: false, aimable: false },
        { id: 'L6', code: 'Lộ 6 (Quạt Panasonic Ø1,5m KHÔNG ĐÈN — Khách)', name: 'Quạt trần 5 cánh Panasonic không đèn (cấy ty M10/M12 · công tắc L6 ngắt nguồn quạt · 0 Lux · 0% chớp cánh!)', watt: 37, cct: 0, luxContrib: 0, on: true, dimmable: false, aimable: false, isFanOnly: true },
        { id: 'L5A', code: 'Lộ 5A (Khung 2×2 Bàn Ăn + Dãy Đông · +3 Bóng!)', name: '04 bóng khung 2×2 (1.400×1.725mm) thoát mũi cánh Panasonic 360–370mm (307 Lux CRI 97 · 0% chớp!) + 04 dãy Đông + 01 hành lang', watt: 90, cct: 4000, luxContrib: 307, on: true, dimmable: false, aimable: false },
        { id: 'L6A', code: 'Lộ 6A (Quạt Panasonic Ø1,5m KHÔNG ĐÈN — Bàn Ăn)', name: 'Quạt trần 5 cánh Panasonic Ø1,50m không đèn chính tâm Bàn ăn — xoay êm giữa khung đèn 2×2, 0% chớp cánh!', watt: 37, cct: 0, luxContrib: 0, on: true, dimmable: false, aimable: false, isFanOnly: true },
        { id: 'L7', code: 'Lộ 7 (MỚI — Thông Tầng T1 · Đế T1-03 · 3000K)', name: 'Mái kính dời sát sàn Tum (~11m): 02 Đèn hắt tường 2 đầu IP65 12W 3000K (+2,2m) hắt giếng trời (134 lx · xóa hố đen sau bàn ăn!)', watt: 24, cct: 3000, luxContrib: 85, on: true, dimmable: false, aimable: false },
        { id: 'L12B', code: 'Lộ 12b (Đảo Bếp 36° — ĐÃ ĐỔI 3000K!)', name: '03 Spotlight OSRAM Đen (8W · 36° · Đổi 3000K hết lệch màu!) bước 200-200mm chuẩn XHOME KT-4.06 — quầy bar mini cực sang', watt: 24, cct: 3000, luxContrib: 155, on: true, dimmable: false, aimable: true, defaultTilt: 0, defaultYaw: 0, beam: 36 },
        { id: 'L12A', code: 'Lộ 12a + L10 (Bếp Chữ L 4K)', name: '04 Downlight OSRAM 65° (10W · 4K) + LED đáy tủ bếp L10 (4K) đạt 550 Lux sơ chế', watt: 65, cct: 4000, luxContrib: 240, on: true, dimmable: false, aimable: false },
        { id: 'L13A', code: 'Lộ 13a (Sân Sau Công Năng 4K IP65)', name: '03 đèn IP65 4000K (T1-07 Nút 1): Giặt/Rửa -3cm + Xà gồ Bếp phụ 4 ô + Cụm Lọc Composite góc Nam', watt: 36, cct: 4000, luxContrib: 110, on: true, dimmable: false, aimable: false },
        { id: 'L13B', code: 'Lộ 13b (Sân Sau Vườn Cây WPC 3000K)', name: '01 đèn tường hắt xuống 3K (T1-07 Nút 2) + Đèn rọi chậu cây 24V 3K ôm trọn cửa sổ S1B Phòng Ông Bà!', watt: 16, cct: 3000, luxContrib: 45, on: true, dimmable: true, aimable: false }
      ],
      scenes: [
        {
          id: 'party_full',
          name: '✨ 1. Bật Hết 100% Đèn Tầng 1 (Toàn Cảnh • 425–550 Lux)',
          desc: 'Mặc định bật đủ toàn bộ 14 lộ Tầng 1: Khung 2×2 Bàn ăn (+3 bóng), Lộ 7 Thông tầng, 02 Quạt Panasonic Ø1,5m, Mặt tiền, Đường luồng & Sân sau',
          activeCircuits: ['L3A', 'L4AB', 'L1', 'L4', 'L3A_ACC', 'L3B_BASE', 'L6', 'L5A', 'L6A', 'L7', 'L12B', 'L12A', 'L13A', 'L13B'],
          dimLevel: 100, presetTilt: 12, targetLux: 520, ugr: '13.6 (0% chớp cánh Ø1,50m)'
        },
        {
          id: 'welcome_zen',
          name: '🌅 2. Về Nhà Nhẹ Nhàng (Fade-in Tuần Tự ZEN • 0% Chói)',
          desc: 'Bật lệch nhịp 3 bước chuẩn "Hành trình ánh sáng": Mặt tiền/Hiên → LED Khách Dim 75% + Thông tầng L7 (3K) + Vườn WPC (3K) → Tiền sảnh + L3a (3K) + Đảo Bếp (3K)!',
          activeCircuits: ['L3A', 'L4AB', 'L1', 'L4', 'L3A_ACC', 'L7', 'L12B', 'L13B', 'L6'],
          staggerGroups: [['L3A', 'L4AB'], ['L4', 'L7', 'L13B'], ['L1', 'L3A_ACC', 'L12B', 'L6']],
          dimLevel: 75, presetTilt: 15, targetLux: 255, ugr: '10.6 (Fade-in 1.8s · 0% chói)'
        },
        {
          id: 'tea_chill',
          name: '☕ 3. Thưởng Trà & Tiếp Bạn Thân Tối (Thuần 3000K · 0% Đèn Cây)',
          desc: 'Không đèn cây & Quạt L6 quay gió không đèn! L4 (Dim 65%) + LED vách TV + L3a (4 bóng 3K) + L7 Thông tầng 3K + Đảo Bếp 3K + Vườn WPC 3K',
          activeCircuits: ['L3A', 'L4', 'L3A_ACC', 'L6', 'L7', 'L12B', 'L13B'],
          staggerGroups: [['L4', 'L7', 'L13B'], ['L3A_ACC', 'L12B', 'L3A', 'L6']],
          dimLevel: 65, presetTilt: 18, targetLux: 225, ugr: '10.2 (Đồng màu 3000K · 0% chớp cánh)'
        },
        {
          id: 'dining_warm',
          name: '🍽️ 4. Bữa Cơm Gia Đình Chuẩn CRI 97 (Khung 2×2 L5A + Quạt Panasonic Ø1,5m)',
          desc: 'Bấm Camera 4! Bỏ đèn quạt CRI 80 — bật khung 2×2 Bàn ăn L5A (307 Lux CRI 97 · 0% chớp cánh Ø1,5m!) + Đảo Bếp 3K + Thông tầng L7 (3K) + LED L4 (55%) + Quạt L6A quay mát',
          activeCircuits: ['L4', 'L5A', 'L6A', 'L7', 'L12B', 'L13B'],
          staggerGroups: [['L4', 'L7', 'L13B'], ['L5A', 'L12B', 'L6A']],
          dimLevel: 55, presetTilt: 0, targetLux: 325, ugr: '11.6 (307 lx CRI 97 · 0% chớp quạt)'
        },
        {
          id: 'cinema',
          name: '🎬 5. Xem Phim Cinema Mode (Dim LED L4 xuống 20% + Quạt Gió L6)',
          desc: 'Tắt 100% đèn trần, hạ Dimmer LED 24V L4 & LED sau vách TV xuống 20%, giữ Quạt Panasonic L6 quay gió êm không đèn!',
          activeCircuits: ['L4', 'L6'],
          dimLevel: 20, presetTilt: 0, targetLux: 32, ugr: '< 9.5 (Rạp phim tại gia)'
        },
        {
          id: 'backyard_work',
          name: '🌿 6. Công Năng Sân Sau (L13a) • Bếp (L12a) & Đường Luồng (L3A)',
          desc: 'Bật 4000K sắc nét tại Bếp L12a + Khung 2×2 L5A + Sân sau L13a (Giặt/Rửa -3cm, Bếp phụ xà gồ, Cụm Lọc) + Đường luồng Bắc L3A + L7/L13b',
          activeCircuits: ['L3A', 'L12A', 'L12B', 'L13A', 'L13B', 'L5A', 'L7'],
          dimLevel: 85, presetTilt: 0, targetLux: 520, ugr: '13.4 (0% bóng lưng bếp phụ)'
        }
      ]
    },

    EXT_BACKYARD: {
      id: 'EXT_BACKYARD',
      badge: 'CHUYÊN SÂU NGOẠI THẤT T1 • SÂN SAU CHỮ L (8,1×1,86M) • ĐƯỜNG LUỒNG BẮC (0,9M) • MẶT TIỀN',
      title: 'Chi Tiết 3D Sân Sau Chữ L (4 Công Năng + Mái Kính) & Đường Luồng Bắc (0,9m) + Mặt Tiền Hiên Basi',
      subtitle: 'Sân sau Đông 8,10×1,86m: (1) Tháp Giặt+Sấy & HG-1 → (2) Ô Sân Rửa âm -3cm → (3) Bàn Bếp Phụ 4 ô 2,0m (đèn xà gồ 13-2) → (4) Vườn Cây + Lam WPC 2,3m view cửa sổ Ông Bà S1B (L13b 3K) → (5) Hộc 2 Bơm + 2 Composite 1054 + Bể lọc • Đường luồng Bắc 0,9m (2 đèn tường L3A +2,2m) • Hiên & Mái ô tô Basi (L4A/L4B)',
      dims: { w: 15.2, d: 10.6, h: 3.72 },
      defaultTilt: 0,
      defaultBeam: 36,
      defaultDim: 100,
      optionLabel: 'So sánh Cốt Mái Sân Sau: Mái Kính +3.15m (Đáy BC T2 cao hơn 57,5cm) ↔ PA Nâng Mái Bằng Đáy Ban Công +3.725m',
      cameras: {
        iso:     { pos: [-2.8, 5.8, 5.8], target: [3.8, 1.0, -0.05], name: '🎥 1. Toàn Cảnh 8,1m Sân Sau (Chính Diện CAD)' },
        top:     { pos: [-0.95, 18.4, 0.01], target: [-0.95, 0, 0.0], name: '🗺️ 2. Mặt Bằng Chuẩn 1:1 (Top-Down)' },
        kitchen: { pos: [0.35, 2.35, -0.85], target: [5.15, 0.95, -1.95], name: '🔥 3. Cận Cảnh Bếp 4 Ô, Ô Rửa -3cm & Giặt/HG-1' },
        garden:  { pos: [1.65, 1.52, 1.35], target: [5.25, 1.15, 1.40], name: '🌿 4. Nhìn Từ Cửa Sổ Ông Bà S1B Ra Vườn WPC!' },
        alley:   { pos: [-6.6, 2.45, -5.85], target: [1.8, 1.15, -3.55], name: '🚶 5. Đường Luồng Bắc 0,9m (Tây → Đông)' },
        facade:  { pos: [-9.2, 3.05, 4.4], target: [-4.6, 1.55, 0.3], name: '🏛️ 6. Mặt Tiền Tây: Hắt 2 Đầu L3A & Hiên/Ô Tô Basi' }
      },
      circuits: [
        { id: 'EXT_13A_WASH', code: 'L13a-1 (Giặt Sấy & Ô Rửa -3cm · 4K)', name: '01 Đèn tường IP65 12W 4000K (+2,2m tường Đông) ngay tim Ô Sân Rửa âm -3cm & Tháp Giặt Sấy (0–2,2m)', watt: 12, cct: 4000, luxContrib: 145, on: true, dimmable: false, aimable: false },
        { id: 'EXT_13A_COOK', code: 'L13a-2 (Xà Gồ Bếp Phụ 4 Ô · 4K)', name: '01 Đèn ống bơ/thanh IP65 12W 4000K kẹp gọn dưới xà gồ mái kính ngay trên Bàn bếp phụ 2,0m (lệch ống khói, 0% bóng lưng!)', watt: 12, cct: 4000, luxContrib: 185, on: true, dimmable: false, aimable: false },
        { id: 'EXT_13A_FILT', code: 'L13a-4 (Cụm 2 Bơm & 2 Composite · 4K)', name: '01 Đèn tường IP65 10W 4000K góc Trục A (6,65–8,10m) soi rõ đồng hồ áp suất, van lọc & bể ngầm', watt: 10, cct: 4000, luxContrib: 110, on: true, dimmable: false, aimable: false },
        { id: 'EXT_13B_WPC', code: 'L13b (Vườn Cây + Lam WPC View S1B · 3K)', name: 'Nút riêng T1-07: 01 Đèn tường hắt xuống 3K + 02 Đèn rọi gốc cây 24V 3K (Dimmer) tạo view nghỉ dưỡng xuyên kính cho P.Ông Bà!', watt: 18, cct: 3000, luxContrib: 95, on: true, dimmable: true, aimable: false },
        { id: 'EXT_ALLEY', code: 'L3A-Bắc (Đường Luồng Bắc 0,9m · 4K)', name: '02 Đèn treo tường IP65 10–12W 4000K gắn cao +2,20m dọc hông Bắc P.Khách & Bếp nối ra cửa Giặt/HG-1', watt: 24, cct: 4000, luxContrib: 120, on: true, dimmable: false, aimable: false },
        { id: 'EXT_FACADE', code: 'L3A-Tây (Mặt Tiền Hắt 2 Đầu · 3K)', name: '02 Đèn hắt tường 2 đầu lên/xuống 10W 3000K IP65 hai bên cửa kính Phòng Khách tạo điểm nhấn biệt thự', watt: 20, cct: 3000, luxContrib: 65, on: true, dimmable: false, aimable: false },
        { id: 'EXT_BASI', code: 'L4A + L4B (Hiên 3K & Mái Ô Tô 4K Basi)', name: 'Trần nhôm Basi khoét âm Φ75 (0% ống bơ): 02 OPPLE Rc-U 9W 55° lòng đen 3K Hiên + 04 OPPLE Rc-U 9W 55° lòng đen 4K Mái sân ô tô', watt: 54, cct: 3000, luxContrib: 165, on: true, dimmable: false, aimable: false }
      ],
      scenes: [
        {
          id: 'ext_all',
          name: '✨ 1. Bật Hết 100% Ngoại Thất T1 (Sân Sau • Đường Luồng • Mặt Tiền)',
          desc: 'Mặc định bật đủ toàn bộ 08 đèn tường/xà gồ IP65 (L13a/b + L3A) + 06 đèn Trần nhôm Basi (L4A/L4B) để soi đủ mọi góc camera!',
          activeCircuits: ['EXT_13A_WASH', 'EXT_13A_COOK', 'EXT_13A_FILT', 'EXT_13B_WPC', 'EXT_ALLEY', 'EXT_FACADE', 'EXT_BASI'],
          dimLevel: 100, presetTilt: 0, targetLux: 390, ugr: '13.2 (Khớp 100% CAD chốt)'
        },
        {
          id: 'ext_view_ongba',
          name: '🌿 2. View Vườn Cây WPC 3000K Từ Cửa Sổ Ông Bà S1B (18h–22h30)',
          desc: 'Bấm Camera 4! Tắt đèn 4K kỹ thuật, chỉ bật L13b (3K) + Đèn hắt mặt tiền 3K → cửa sổ S1B nhìn ra mảng cây & lam WPC ấm như resort',
          activeCircuits: ['EXT_13B_WPC', 'EXT_FACADE'],
          dimLevel: 85, presetTilt: 0, targetLux: 110, ugr: '10.2 (Xuyên kính không bị gương đen)'
        },
        {
          id: 'ext_cook_wash',
          name: '🔥 3. Nấu Bếp Phụ 4 Ô & Giặt Rửa Ô Âm -3cm (4000K Rõ Nét)',
          desc: 'Bấm Camera 3! Bật đủ L13a (Giặt/Rửa + Xà gồ Bếp phụ + Cụm lọc) + Vườn WPC — không bóng lưng khi băm chặt/nấu bếp khè',
          activeCircuits: ['EXT_13A_WASH', 'EXT_13A_COOK', 'EXT_13A_FILT', 'EXT_13B_WPC'],
          dimLevel: 70, presetTilt: 0, targetLux: 365, ugr: '12.8 (IP65 chống hơi nước/mỡ)'
        },
        {
          id: 'ext_alley_welcome',
          name: '🚶 4. Dẫn Lối Đường Luồng Bắc (0,9m) & Đón Xe Sân Trước',
          desc: 'Bấm Camera 5 hoặc 6! Bật Đường luồng Bắc L3A (4K) + Hiên & Mái sân ô tô Basi (L4A/L4B) + Mặt tiền hắt 2 đầu 3K',
          activeCircuits: ['EXT_ALLEY', 'EXT_FACADE', 'EXT_BASI', 'EXT_13A_WASH'],
          dimLevel: 90, presetTilt: 0, targetLux: 245, ugr: '12.4 (An toàn lối đi hông nhà)'
        },
        {
          id: 'ext_night_sec',
          name: '🌙 5. An Ninh Đêm Khuya (22h30 – 05h30 · Siêu Tiết Kiệm)',
          desc: 'Chỉ giữ 02 đèn hắt tường Mặt tiền 3K + Vườn WPC dim dịu 30% (hoặc tắt hẳn sau 23h30) — tổng chỉ ~25W',
          activeCircuits: ['EXT_FACADE', 'EXT_13B_WPC'],
          dimLevel: 30, presetTilt: 0, targetLux: 45, ugr: '< 10 (Sang trọng từ ngoài phố)'
        }
      ]
    },

    T2_MASTER: {
      id: 'T2_MASTER',
      badge: 'TẦNG 2 • MASTER PA 1C-1 GỌN (MINI Φ45 3000K • BỎ RỌI TRANH TRẦN • DIMMER 24V) + PANTRY D7A',
      title: 'Tầng 2 Master PA 1C-1 (PA1 Gọn Sạch): Đồng Màu 3000K Nghỉ Dưỡng (Mini Φ45 3K & LED Hốc Tranh) • Dimmer Hộp +3.08 • LED Gầm Giường',
      subtitle: 'Đã chuẩn hóa 1:1 KT-2.08 & Điều hòa CĐ-16 (04 cửa gió thật SAG/RAG 150×1000 & 150×800): Vách Tủ 1,69m từ mỏ gạch Trục B (600×250mm), hốc Tây 600mm đặt Bàn phấn O2, lối đi Đông 1,15m, Vòm Ø1.2m tâm 1,72m/1,50m • ĐỦ 07 đèn Thay Đồ né 100% cửa gió ĐH • Hộp Ngủ 2,61×2,28m • CT2 né 2 đầu RAG 150×1000 • 02 Mini Φ45 đuôi giường 3000K • LED gầm giường 24V • Bo dầm 20cm phẳng +2.92m',
      dims: { w: 7.4, d: 7.8, h: 3.08 },
      defaultTilt: 18,
      defaultBeam: 24,
      defaultDim: 100,
      optionLabel: 'So sánh Chống Chói & Lệch Màu: Chốt Nâng Cấp (Mini Φ45 3K + LED Hốc Tranh + Gầm Giường) ↔ Lỗi Cũ (Đèn Giữa Giường 4K)',
      cameras: {
        iso:    { pos: [5.6, 6.9, 7.6], target: [0.3, 1.0, -0.1], name: '🎥 1. Tổng Thể Master PA 1C-1 + Pantry' },
        top:    { pos: [0.3, 12.8, 0.01], target: [0.3, 0, 0], name: '🗺️ 2. Mặt Bằng CAD PA 1C-1 (Top-Down)' },
        bed:    { pos: [-0.45, 0.85, -3.05], target: [-0.45, 1.75, -0.55], name: '🛌 3. Nằm Ngửa Test 0% Chói & Vách Tranh LED' },
        dress:  { pos: [1.05, 1.45, -0.35], target: [-0.45, 1.35, 1.05], name: '💎 4. Thay Đồ: Vòm Tâm 1.72m & Bàn Phấn Hốc Tây' },
        pantry: { pos: [3.2, 1.85, 1.45], target: [2.45, 1.25, -1.65], name: '🚰 5. Pantry RO D7A (+3.000m)' }
      },
      circuits: [
        { id: 'M14', code: 'Lộ 14 (LED Hắt +3.08 & Rèm — DIMMER 24V)', name: 'LED COB 24V 3000K hắt 4 cạnh hộp ngủ 2,61×2,28m (ôm trọn 02 cửa gió thật SAG/RAG 150×1000) + khe rèm Logia (Fade-in 1.8s, Dim 10–100%, KHÔNG xẻ LED bụng dầm!)', watt: 85, cct: 3000, luxContrib: 55, on: true, dimmable: true, aimable: false },
        { id: 'M_BED24V', code: 'LED Gầm & Đầu Giường (Chạm Dimmer 24V)', name: 'Đợt 2 chi phí thấp chuẩn Huy: LED 2700K gầm giường + hắt sau vách đầu giường + cảm biến chạm dimmer 24V (tắt đèn báo xanh)', watt: 24, cct: 2700, luxContrib: 35, on: true, dimmable: true, aimable: false },
        { id: 'M_CT1', code: 'CT1 Đầu Giường (24° 4K · Thoát Dầm 400mm)', name: '02 Spotlight OSRAM 8W 24° 4000K dịch cách tường Bắc 400mm (thoát dầm 200mm), bước 1.500mm — đọc sách/sinh hoạt', watt: 16, cct: 4000, luxContrib: 75, on: true, dimmable: false, aimable: true, defaultTilt: 15, defaultYaw: 180, beam: 24 },
        { id: 'M_CT2', code: 'CT2 Tủ #3 (65° 4K · Né 2 Đầu RAG 150×1000)', name: '02 Downlight OSRAM 65° Đen 10W 4000K cách Đông 835mm, bước 1.550mm đặt 2 đầu cửa gió RAG 150×1000 (né 273mm · 0% đè cửa gió!)', watt: 20, cct: 4000, luxContrib: 95, on: true, dimmable: false, aimable: false },
        { id: 'M_CT3', code: 'CT3 Mini Φ45 Đuôi Giường (ĐÃ ĐỔI 3000K!)', name: '02 OSRAM Mini Φ45 (5–6W · 24° · 3000K đồng màu LED hắt!) cách đuôi 200mm, bước 150mm, 0% chói', watt: 12, cct: 3000, luxContrib: 65, on: true, dimmable: false, aimable: false },
        { id: 'M17', code: 'Lộ 17 (Vòm Ø1.2m + 02 Bóng Lối Đông/O1)', name: 'Vòm Mặt Trăng Ø1.200mm (3500K · âm +150mm · tâm 1.720/1.500) + 02 OSRAM 65° Lối Đông-Bắc (hàng Bắc Y=3.590 · đầu RAG né 194mm) & Cửa O1 (ngang tâm Vòm Y=4.340 · Đông RAG 285mm)', watt: 80, cct: 3500, luxContrib: 225, on: true, dimmable: true, aimable: false },
        { id: 'M18', code: 'Lộ 18 (05 Bóng L18 · Lưới Thẳng 3×3)', name: 'Lưới thẳng 3 hàng × 3 trục (dùng chung 100% PA 1C-1 & PA 2): Hàng Bắc 02 Spot 36° (Tây 525 đầu SAG & Giữa 1.720 trục Vòm) + Hàng Giữa 01 DL 65° Bàn Phấn Tây 275mm (ngang tâm Vòm · né SAG 176mm) + Hàng Nam 02 Spot 36° Tủ #1/#2 (thẳng dọc SAG/RAG né 355mm)', watt: 50, cct: 4000, luxContrib: 215, on: true, dimmable: false, aimable: true, defaultTilt: 18, defaultYaw: 0, beam: 36 },
        { id: 'M19', code: 'Lộ 19 (LED Hốc Tranh Vách 1,69m & Tủ Cảm Biến)', name: 'LED Hắt Hốc Tranh Vách Tủ 1,69m 3000K (Đợt 2, bỏ đèn trần) + LED Đảo R80 Tâm Phòng + Tủ #1-#3', watt: 78, cct: 3000, luxContrib: 115, on: true, dimmable: true, aimable: false },
        { id: 'M_LOGIA', code: 'Lộ 26 Logia & Cây Xanh Xuyên Kính (3K)', name: '03 Downlight Basi Logia 3000K + Đèn rọi chậu cây 24V 3K tạo view xanh ấm nhìn từ giường', watt: 33, cct: 3000, luxContrib: 40, on: true, dimmable: true, aimable: false },
        { id: 'M_PANTRY', code: 'Pantry RO D7A (+3.0m) & Hành Lang', name: '01 DL 65° 4000K trần phẳng Pantry D7A + OSRAM 65° hành lang T2', watt: 40, cct: 4000, luxContrib: 120, on: true, dimmable: false, aimable: false },
        { id: 'M20', code: 'WC Master (04 Bóng Chuẩn + Gầm Tủ 3K)', name: 'WC2: 01 Cửa vào 360mm + 01 Lavabo 380mm + 02 Tắm/BC IP44 + LED Gương 4K + LED gầm tủ Lavabo 3000K đi đêm', watt: 74, cct: 4000, luxContrib: 235, on: true, dimmable: false, aimable: false }
      ],
      scenes: [
        {
          id: 'master_full',
          name: '✨ 1. Bật Hết 100% Master PA 1C-1 + Pantry D7A (Đủ 11 Lộ)',
          desc: 'Mặc định bật toàn bộ Master PA 1C-1 (PA1 gọn sạch bỏ rọi tranh trần) + Pantry D7A + WC Master + Logia để soi đủ toàn bộ đèn & bản vẽ khoét lỗ thạch cao',
          activeCircuits: ['M14', 'M_BED24V', 'M_CT1', 'M_CT2', 'M_CT3', 'M17', 'M18', 'M19', 'M_LOGIA', 'M_PANTRY', 'M20'],
          dimLevel: 100, presetTilt: 18, targetLux: 440, ugr: '13.2 (Khớp 100% PA 1C-1)'
        },
        {
          id: 'master_resort',
          name: '🏨 2. Nghỉ Dưỡng Boutique Hotel (Thuần 3000K · Fade-in ZEN)',
          desc: 'Đúng bài LK An Hưng P2: M14 (Dim 60%) + LED hốc tranh vách 3K (M19) + Mini Φ45 3K + Gầm giường 2700K (45%) + Cây xanh Logia 3K xuyên kính — 0% lệch màu!',
          activeCircuits: ['M14', 'M_BED24V', 'M_CT3', 'M_LOGIA', 'M19'],
          staggerGroups: [['M_BED24V', 'M_LOGIA'], ['M14', 'M19'], ['M_CT3']],
          dimLevel: 60, presetTilt: 18, targetLux: 155, ugr: '10.0 (Đồng màu 3000K Resort)'
        },
        {
          id: 'master_dress',
          name: '💎 3. Phối Đồ & Trang Điểm Studio (435 Lux · Tách Hẳn Khu Ngủ)',
          desc: 'Bật riêng Khu Thay Đồ (Vòm chính tâm 1.72m + 05 bóng L18 chuẩn quang học + LED tủ M19) — Khu ngủ tối dịu cho người nằm trên giường',
          activeCircuits: ['M17', 'M18', 'M19', 'M_BED24V'],
          dimLevel: 85, presetTilt: 18, targetLux: 435, ugr: '13.0 (Chuẩn CRI 97 không sập bóng)'
        },
        {
          id: 'master_sleep_prep',
          name: '🌙 4. Chuẩn Bị Ngủ & Dẫn Lối Đêm (Dim 20% — Không Tỉnh Giấc)',
          desc: 'Tắt 100% đèn trần, hạ LED M14 xuống 20% + LED gầm giường 2700K cảm biến chân giường — bước xuống sàn là sàn sáng dịu',
          activeCircuits: ['M14', 'M_BED24V'],
          dimLevel: 20, presetTilt: 18, targetLux: 28, ugr: '< 9.5 (Tiết Melatonin ngủ sâu)'
        },
        {
          id: 'master_pantry_night',
          name: '🚰 5. Ra Lấy Nước Pantry D7A & Đi WC Đêm',
          desc: 'Giữ khu ngủ chỉ có LED gầm giường 15%, bật riêng Pantry RO D7A + WC Master LED gầm tủ 3K',
          activeCircuits: ['M_BED24V', 'M_PANTRY', 'M20'],
          dimLevel: 25, presetTilt: 18, targetLux: 110, ugr: '10.8 (An toàn ban đêm)'
        }
      ]
    },

    T3_ALTAR_WORK: {
      id: 'T3_ALTAR_WORK',
      badge: 'TẦNG 3 • P.THỜ PA1+W7 (3K DIMMER) • P.LÀM VIỆC (5K NGÀY / 3K KHUYA) • ĐỌC SÁCH D7A',
      title: 'Tầng 3: Phòng Thờ Trúc Chỉ (3K Dimmer L15) • Phòng Làm Việc Đôi (5000K Ngày / Kệ 3K Làm Khuya) • Window Seat D7A',
      subtitle: 'P.Thờ PA1+W7 tường Đông (8 bóng 65° 3K + Trúc Chỉ 2700K + Dimmer khe trần L15) • P.Làm việc 5000K ban ngày, bổ sung LED kệ sách 3000K Dimmer + Đèn bàn ấm cho kịch bản Làm việc khuya sau 20h30 không mất ngủ & Họp Online Studio!',
      dims: { w: 7.8, d: 8.2, h: 3.15 },
      defaultTilt: 24,
      defaultBeam: 24,
      defaultDim: 100,
      optionLabel: 'Cửa Lùa 4 Cánh Trục B: Đóng Kính Mờ (Tách 3000K Thờ ↔ 5000K Làm Việc) ↔ Mở Thông Tầng 3',
      cameras: {
        iso:     { pos: [5.2, 7.6, 8.8], target: [0.0, 1.0, 0.1], name: '🎥 1. Toàn Cảnh 3 Tầng Màu Tầng 3' },
        top:     { pos: [0, 13.0, 0.01], target: [0, 0, 0], name: '🗺️ 2. Mặt Bằng CAD Tầng 3 (Top-Down)' },
        altar:   { pos: [-2.65, 1.45, -2.05], target: [1.45, 1.45, -2.05], name: '🪷 3. Ban Gia Tiên PA1 + Trúc Chỉ W7' },
        study:   { pos: [0.85, 1.35, 1.55], target: [-2.85, 1.15, 1.85], name: '💻 4. P.Làm Việc Đôi & Hậu Cảnh Tủ Sách' },
        reading: { pos: [2.65, 1.45, 0.95], target: [2.65, 1.15, -2.15], name: '📖 5. Window Seat Đọc Sách D7A (3K)' }
      },
      circuits: [
        { id: 'W14A', code: 'Lộ 14a P.Thờ (04 Bóng 65° 3K)', name: '04 Downlight OSRAM 65° 10W 3000K hàng Bắc & Tây — chiếu nền dịu', watt: 40, cct: 3000, luxContrib: 120, on: true, dimmable: false, aimable: false },
        { id: 'W14B', code: 'Lộ 14b P.Thờ (04 Bóng 65° 3K)', name: '04 Downlight OSRAM 65° 10W 3000K hàng Nam & Đông — bật lễ Tết', watt: 40, cct: 3000, luxContrib: 120, on: true, dimmable: false, aimable: false },
        { id: 'W16_W7', code: 'Lộ 15+16+W7 (Trúc Chỉ & Dimmer L15)', name: 'Vách W7 LED 2700K + Tranh Trúc Chỉ + Đèn lồng L16 + LED hắt trần L15 (Dimmer 24V Fade-in)', watt: 88, cct: 2700, luxContrib: 125, on: true, dimmable: true, aimable: false },
        { id: 'S1', code: 'Lộ S1 (Bàn LV Đôi — 5000K)', name: '03 Downlight OSRAM 65° 10W 5000K dọc tường Tây 450mm · 3 hàng thẳng bước 1.425-1.425mm (ban ngày / chiều)', watt: 30, cct: 5000, luxContrib: 310, on: true, dimmable: false, aimable: false },
        { id: 'S3', code: 'Lộ S3 (Nền P.LV & Sofa — 5000K)', name: '04 Downlight OSRAM 65° 10W 5000K lưới thẳng 3 hàng (Bắc 1.185-1.185 · Đông 550 bước 1.425) trần phẳng +3.130m', watt: 40, cct: 5000, luxContrib: 215, on: true, dimmable: false, aimable: false },
        { id: 'S2', code: 'Lộ S2 (02 Spot Tủ Sách 24° 5K)', name: '02 Spotlight OSRAM 8W 24° 5000K thẳng hàng Nam 4 bóng bước 790-790-790 (cách tủ sách 350mm · bẻ 24° background Họp Online)', watt: 16, cct: 5000, luxContrib: 115, on: true, dimmable: false, aimable: true, defaultTilt: 24, defaultYaw: 0, beam: 24 },
        { id: 'S2_LED3K', code: 'LED Kệ Sách & Đèn Bàn Khuya (3000K Dim)', name: 'Nâng cấp theo Huy: LED kệ tủ sách 3000K + Đèn bàn làm việc 3000K để làm khuya sau 20h30 không mất ngủ!', watt: 24, cct: 3000, luxContrib: 125, on: true, dimmable: true, aimable: false },
        { id: 'D7A_READ', code: 'Window Seat D7A (3K) & Hành Lang', name: '01 Downlight 65° 3000K trần phẳng D7A + OSRAM 65° hành lang T3', watt: 40, cct: 3000, luxContrib: 155, on: true, dimmable: false, aimable: false }
      ],
      scenes: [
        {
          id: 't3_all',
          name: '✨ 1. Bật Hết 100% Đèn Tầng 3 (Đủ 3 Màu: P.Thờ 3K · P.LV 5K · D7A 3K)',
          desc: 'Mặc định bật đủ 08 bóng Phòng Thờ 3K (L14a+L14b) + W7 + P.Làm Việc 5K + LED kệ 3K + Đọc Sách D7A 3K',
          activeCircuits: ['W14A', 'W14B', 'W16_W7', 'S1', 'S3', 'S2', 'S2_LED3K', 'D7A_READ'],
          dimLevel: 100, presetTilt: 24, targetLux: 530, ugr: '13.8 (Khớp 100% CAD T3)'
        },
        {
          id: 't3_altar_daily',
          name: '🪷 2. Phòng Thờ Thường Nhật — "Tâm Điểm Trúc Chỉ" (Dim 75%)',
          desc: 'Tắt 8 bóng trần (hoặc chỉ giữ L14a), để Trúc Chỉ 2700K + Đèn lồng + Khe hắt Dimmer L15 tạo sự tĩnh tại uy nghi',
          activeCircuits: ['W16_W7', 'W14A'],
          dimLevel: 75, presetTilt: 24, targetLux: 215, ugr: '10.8 (Lấy tối tôn Trúc Chỉ)'
        },
        {
          id: 't3_study_day',
          name: '⚡ 3. Deep Work Ban Ngày / Chiều (5000K · 530 Lux)',
          desc: 'Bật S1 + S3 + S2 (5000K) + LED kệ — ánh sáng tỉnh táo tối đa, kết hợp rèm cuốn E1 tự hạ chống nắng Tây',
          activeCircuits: ['S1', 'S3', 'S2', 'S2_LED3K'],
          dimLevel: 85, presetTilt: 24, targetLux: 530, ugr: '13.8 (Chuẩn 400–600 Lux)'
        },
        {
          id: 't3_zoom_studio',
          name: '🎥 4. Họp Online / Video Call Studio (2 Click Mini Switch T1)',
          desc: 'Bật sáng bàn mặt trước S1 + nổi khối hậu cảnh Tủ sách sau lưng (S2 24° + LED kệ 3000K) như studio chuyên nghiệp',
          activeCircuits: ['S1', 'S2', 'S2_LED3K'],
          dimLevel: 90, presetTilt: 24, targetLux: 410, ugr: '12.6 (Background có chiều sâu)'
        },
        {
          id: 't3_late_work',
          name: '🌃 5. Làm Việc Khuya & Đọc Sách D7A (Tắt 5000K — Chống Mất Ngủ!)',
          desc: 'Tắt hết đèn trần 5000K sau 20h30! Chỉ bật LED kệ 3K + Đèn bàn ấm 3K + Window Seat D7A 3K + giữ Trúc Chỉ ấm',
          activeCircuits: ['S2_LED3K', 'D7A_READ', 'W16_W7'],
          dimLevel: 70, presetTilt: 24, targetLux: 225, ugr: '10.6 (Không ức chế Melatonin)'
        }
      ]
    },

    BED_AB: {
      id: 'BED_AB',
      badge: 'P.NGỦ TRỤC A–B (ÔNG BÀ T1 · PN2 · PN4) • MINI Φ45 ĐỔI 3000K • LED GẦM GIƯỜNG CẢM BIẾN',
      title: 'Phòng Ngủ Trục A–B (Ông Bà T1 • PN2 • PN4): Mini Φ45 Đổi 3000K + LED Gầm Giường Cảm Biến Chống Ngã + View Cây 3K',
      subtitle: 'CT2 Nền giữ 4000K sáng sạch khi dọn phòng; CT3 Mini Φ45 đuôi giường ĐÃ ĐỔI 3000K đồng màu LED hắt trần (hết lệch màu!) • Bổ sung LED gầm giường 2700K cảm biến bước chân ban đêm (đặc biệt an toàn cho Ông Bà T1) + Ánh sáng vườn/ban công 3K nhìn xuyên kính',
      dims: { w: 4.8, d: 4.9, h: 3.13 },
      defaultTilt: 15,
      defaultBeam: 24,
      defaultDim: 100,
      optionLabel: 'So sánh Chống Chói: Nâng Cấp (Mini Φ45 3K Đuôi Giường + Gầm Giường 24V) ↔ Lỗi Cũ (3 Đèn Giữa Giường 4K Chói)',
      cameras: {
        iso:  { pos: [-3.9, 5.2, -5.6], target: [-0.1, 1.0, 0.0], name: '🎥 1. Phối Cảnh P.Ngủ A–B' },
        top:  { pos: [0, 9.6, 0.01], target: [0, 0, 0], name: '🗺️ 2. Mặt Bằng Lỗ Φ75/Φ45 (Top-Down)' },
        bed:  { pos: [-0.25, 0.85, 1.55], target: [-0.25, 1.95, -1.25], name: '🛌 3. Nằm Ngửa Test Mini Φ45 3K' },
        foot: { pos: [-1.55, 1.25, -1.35], target: [-0.25, 0.85, 0.55], name: '🦶 4. Soi LED Gầm Giường Cảm Biến & Mini Φ45' },
        sect: { pos: [-5.5, 1.65, 0.0], target: [0.1, 1.45, 0.0], name: '📐 5. Mặt Cắt Dọc Bắc – Nam' }
      },
      circuits: [
        { id: 'AB_COVE', code: 'LED Hắt 24V (3000K — Dimmer)', name: 'LED COB 24V 3000K hắt 4 cạnh hộp trần & khe rèm Đông D4', watt: 76, cct: 3000, luxContrib: 55, on: true, dimmable: true, aimable: false },
        { id: 'AB_BED24V', code: 'LED Gầm Giường Cảm Biến (2700K 24V)', name: 'Chi phí ~350k/giường: Cảm biến bước chân xuống sàn (Ông Bà T1) + chạm dimmer 24V đầu giường', watt: 18, cct: 2700, luxContrib: 30, on: true, dimmable: true, aimable: false },
        { id: 'AB_CT1', code: 'CT1 Đầu Giường (24° 4K)', name: '02 Spotlight OSRAM 8W 24° 4000K rửa vách đầu giường Nam (bẻ 15°)', watt: 16, cct: 4000, luxContrib: 75, on: true, dimmable: false, aimable: true, defaultTilt: 15, defaultYaw: 0, beam: 24 },
        { id: 'AB_CT2', code: 'CT2 Vòng Nền + Bàn ĐB (65° 4K)', name: '05 Downlight OSRAM 65° 10W 4000K (04 khung chính + 01 bàn phấn/học góc ĐB cách tường Bắc 300mm)', watt: 50, cct: 4000, luxContrib: 215, on: true, dimmable: false, aimable: false },
        { id: 'AB_CT3', code: 'CT3 Mini Φ45 Đuôi Giường (ĐÃ ĐỔI 3000K!)', name: '02 OSRAM Mini Φ45 (5–6W · 24° · 3000K đồng màu LED hắt!) bước 150mm, 0% chói', watt: 12, cct: 3000, luxContrib: 65, on: true, dimmable: false, aimable: false },
        { id: 'AB_BALC', code: 'Ban Công / Vườn Cây S1B (3000K)', name: 'Đèn Ban công Đông 3K (PN2/4) hoặc Vườn cây WPC L13b 3K nhìn xuyên cửa sổ Ông Bà T1!', watt: 20, cct: 3000, luxContrib: 40, on: true, dimmable: true, aimable: false }
      ],
      scenes: [
        {
          id: 'ab_full',
          name: '✨ 1. Bật Hết 100% P.Ngủ A–B (Đủ 3 CT + LED Hắt + Gầm Giường · 360 Lux)',
          desc: 'Mặc định bật đủ CT1 Đầu giường + CT2 Nền 4K + CT3 Mini Φ45 3K + LED hắt + Gầm giường + Ban công/Vườn',
          activeCircuits: ['AB_COVE', 'AB_BED24V', 'AB_CT1', 'AB_CT2', 'AB_CT3', 'AB_BALC'],
          dimLevel: 100, presetTilt: 15, targetLux: 360, ugr: '12.9 (Khớp 100% 3 CT)'
        },
        {
          id: 'ab_resort',
          name: '🛋️ 2. Nghỉ Dưỡng Tối Đồng Màu 3000K (Mini Φ45 3K + LED + Vườn 3K)',
          desc: 'Tắt CT1/CT2 4K — chỉ bật LED hắt (65%) + Mini Φ45 3000K + Gầm giường 2700K + Vườn cây ngoài kính 3000K — 100% đồng màu resort!',
          activeCircuits: ['AB_COVE', 'AB_BED24V', 'AB_CT3', 'AB_BALC'],
          staggerGroups: [['AB_BED24V', 'AB_BALC'], ['AB_COVE', 'AB_CT3']],
          dimLevel: 65, presetTilt: 15, targetLux: 135, ugr: '10.2 (0% lệch màu · 0% chói)'
        },
        {
          id: 'ab_night_elder',
          name: '🦶 3. Đêm Khuya Cho Ông Bà (Bước Chân Xuống Sàn Tự Sáng Gầm Giường)',
          desc: 'Bấm Camera 4! Tắt 100% đèn trần, chỉ LED gầm giường 2700K (Dim 25%) tự bật khi thõng chân xuống sàn đi WC',
          activeCircuits: ['AB_BED24V'],
          dimLevel: 25, presetTilt: 15, targetLux: 22, ugr: '< 9.0 (Chống té ngã tuyệt đối)'
        },
        {
          id: 'ab_read',
          name: '📖 4. Đọc Sách Đầu Giường (CT1 24° + LED Hắt 50%)',
          desc: 'Bật CT1 rửa vách đầu giường + LED hắt 3000K dịu mắt',
          activeCircuits: ['AB_COVE', 'AB_CT1'],
          dimLevel: 50, presetTilt: 15, targetLux: 130, ugr: '11.4 (Sáng trang sách)'
        }
      ]
    },

    BED_BD: {
      id: 'BED_BD',
      badge: 'P.NGỦ TRỤC B–D (PN1 T2 · PN3 T3) • HỌC BÀI 4K • MINI Φ45 3000K • GẦM GIƯỜNG 24V',
      title: 'Phòng Ngủ Trục B–D (PN1 T2 • PN3 T3): Học Bài 4000K Bàn Tây (Bỏ Ray) + Mini Φ45 Đuôi Giường 3000K + Gầm Giường 24V',
      subtitle: 'CT2 05 bóng 65° 4000K phủ sáng bàn học Tây chống cận (bỏ 100% Ray 48V) • CT3 Cặp Mini Φ45 đuôi giường ĐÃ ĐỔI 3000K đồng màu với LED hắt trần & LED gầm giường chạm dimmer 24V',
      dims: { w: 5.8, d: 3.9, h: 3.13 },
      defaultTilt: 15,
      defaultBeam: 24,
      defaultDim: 100,
      optionLabel: 'So sánh: Nâng Cấp (Bỏ Ray · Mini Φ45 3K + Gầm Giường) ↔ Lỗi Cũ (Ray Lộ 12 + Đèn Giữa Giường Chói)',
      cameras: {
        iso:  { pos: [-4.2, 4.9, 5.2], target: [0.0, 1.0, 0.0], name: '🎥 1. Phối Cảnh P.Ngủ B–D' },
        top:  { pos: [0, 9.8, 0.01], target: [0, 0, 0], name: '🗺️ 2. Mặt Bằng Lỗ Φ75/Φ45 (Top-Down)' },
        bed:  { pos: [0.25, 0.85, -1.25], target: [0.25, 1.95, 1.45], name: '🛌 3. Nằm Ngửa Test Mini Φ45 3K' },
        desk: { pos: [-0.25, 1.35, 0.65], target: [-2.25, 1.05, -0.35], name: '📚 4. Soi Bàn Học Tây (4000K CRI 97)' },
        sect: { pos: [-6.0, 1.65, 0.0], target: [0.25, 1.45, 0.0], name: '📐 5. Mặt Cắt Dọc Bắc – Nam' }
      },
      circuits: [
        { id: 'BD_COVE', code: 'LED Hắt 24V (3000K — Dimmer)', name: 'LED COB 24V 3000K hắt 4 cạnh hộp trần & khe rèm Đông D8', watt: 78, cct: 3000, luxContrib: 52, on: true, dimmable: true, aimable: false },
        { id: 'BD_BED24V', code: 'LED Gầm Giường Chạm Dimmer 24V (2700K)', name: 'LED 2700K gầm giường + cảm biến chạm dimmer 24V (tắt đèn báo xanh)', watt: 18, cct: 2700, luxContrib: 28, on: true, dimmable: true, aimable: false },
        { id: 'BD_CT1', code: 'CT1 Đầu Giường Bắc (24° 4K)', name: '02 Spotlight OSRAM 8W 24° 4000K rửa vách đầu giường Bắc', watt: 16, cct: 4000, luxContrib: 75, on: true, dimmable: false, aimable: true, defaultTilt: 15, defaultYaw: 180, beam: 24 },
        { id: 'BD_CT2', code: 'CT2 Vòng Nền & Bàn Học Tây (65° 4K)', name: '05 Downlight OSRAM 65° 10W 4000K phủ đều bàn học Tây (bỏ 100% Ray 48V)', watt: 50, cct: 4000, luxContrib: 245, on: true, dimmable: false, aimable: false },
        { id: 'BD_CT3', code: 'CT3 Mini Φ45 Đuôi Giường (ĐÃ ĐỔI 3000K!)', name: '02 OSRAM Mini Φ45 (5–6W · 24° · 3000K đồng màu LED hắt!) cách đuôi 200mm, 0% chói', watt: 12, cct: 3000, luxContrib: 65, on: true, dimmable: false, aimable: false },
        { id: 'BD_BALC', code: 'Ban Công Đông (3000K)', name: '01 Ống bơ nổi OPPLE US Pro SM 3000K ngoài ban công Đông', watt: 10, cct: 3000, luxContrib: 30, on: true, dimmable: false, aimable: false }
      ],
      scenes: [
        {
          id: 'bd_full',
          name: '✨ 1. Bật Hết 100% P.Ngủ B–D (Đủ 3 CT + LED Trần + Gầm Giường · 395 Lux)',
          desc: 'Mặc định bật đủ cả 3 công tắc (CT1 + CT2 Bàn học Tây 4K + CT3 Mini Φ45 3K) + LED hắt + Gầm giường + Ban công',
          activeCircuits: ['BD_COVE', 'BD_BED24V', 'BD_CT1', 'BD_CT2', 'BD_CT3', 'BD_BALC'],
          dimLevel: 100, presetTilt: 15, targetLux: 395, ugr: '13.0 (Khớp CAD Final)'
        },
        {
          id: 'bd_study',
          name: '📚 2. Học Bài Chống Cận Bàn Tây (CT2 4K + LED Nền 60%)',
          desc: 'Bấm Camera 4! Bật CT2 (05 bóng 4000K CRI 97) + LED hắt nền 3K giảm chênh tương phản bảo vệ mắt trẻ nhỏ',
          activeCircuits: ['BD_COVE', 'BD_CT2'],
          dimLevel: 60, presetTilt: 15, targetLux: 360, ugr: '12.8 (Chuẩn học tập)'
        },
        {
          id: 'bd_chill',
          name: '🛋️ 3. Thư Giãn Trước Giờ Ngủ (Mini Φ45 3K + LED 3K + Gầm Giường)',
          desc: 'Thuần màu ấm 3000K/2700K êm dịu, nằm trên giường 0% chói mắt',
          activeCircuits: ['BD_COVE', 'BD_BED24V', 'BD_CT3', 'BD_BALC'],
          staggerGroups: [['BD_BED24V', 'BD_BALC'], ['BD_COVE', 'BD_CT3']],
          dimLevel: 65, presetTilt: 15, targetLux: 130, ugr: '10.2 (Đồng màu 3000K)'
        },
        {
          id: 'bd_sleep',
          name: '🌙 4. Ngủ Đêm (Chỉ Gầm Giường 2700K Dim 20%)',
          desc: 'Tắt sạch đèn trần, giữ ánh sáng gầm giường siêu dịu cho bé không sợ tối mà vẫn ngủ sâu',
          activeCircuits: ['BD_BED24V'],
          dimLevel: 20, presetTilt: 15, targetLux: 20, ugr: '< 9.0 (Êm tuyệt đối)'
        }
      ]
    },

    TUM_WC: {
      id: 'TUM_WC',
      badge: 'TẦNG TUM (TRẦN NHÔM BASI BBQ 3K) & 4 PHÒNG WC CHUẨN 4 LỚP (GƯƠNG 4K + GẦM TỦ ĐÊM 3K)',
      title: 'Tầng Tum (Trần Basi BBQ 3K + Phơi 4K) & Phòng WC 4 Lớp Chuẩn Huy (Lavabo 380mm • Gương 4K • Gầm Tủ Đêm 3K)',
      subtitle: 'Tầng Tum: 15 Downlight âm Trần nhôm Basi OPPLE (11 bộ 3K BBQ + 04 bộ 4K Giặt phơi) + 07 OPPLE trong nhà • Phòng WC nâng cấp đủ 5 bước @thietkechieusang: Tách riêng LED Gương 4000K CRI≥90 (trang điểm) và LED Gầm Tủ Lavabo + Khe Trần 3000K (Tắm Chill Spa & Đi WC 2h sáng!)',
      dims: { w: 11.2, d: 6.4, h: 3.13 },
      defaultTilt: 0,
      defaultBeam: 36,
      defaultDim: 100,
      optionLabel: 'So sánh Lavabo WC: Chốt Final (Dịch Gương 380mm + Gầm Tủ 3K) ↔ Lỗi Cũ (Đèn Sau Lưng Đổ Bóng Mắt!)',
      cameras: {
        iso:  { pos: [0.4, 7.2, 9.8], target: [0.0, 1.0, 0.0], name: '🎥 1. Tổng Thể Tum Basi & WC 4 Lớp' },
        top:  { pos: [0, 12.6, 0.01], target: [0, 0, 0], name: '🗺️ 2. Mặt Bằng Tum & WC (Top-Down)' },
        basi: { pos: [-5.6, 2.05, 3.85], target: [-1.8, 2.15, -1.05], name: '🪵 3. Sân Thượng BBQ Trần Nhôm Basi' },
        wc:   { pos: [4.25, 1.45, 2.15], target: [2.35, 1.15, -0.35], name: '🪞 4. Soi WC 4 Lớp (Gương 4K + Gầm Tủ 3K!)' },
        kho:  { pos: [-1.65, 1.65, 3.65], target: [-1.65, 1.55, 0.45], name: '🪜 5. Hành Lang Thang & Kho Solar' }
      },
      circuits: [
        { id: 'TUM_IN', code: 'OPPLE Trong Nhà Tum (07 Bóng + LED L2)', name: '07 OPPLE Rc-U 9W 55° 4000K (Hành lang 4 + Kho Solar 3) + LED khe hắt L2 Dimmer 3K', watt: 98, cct: 4000, luxContrib: 165, on: true, dimmable: false, aimable: false },
        { id: 'TUM_BBQ', code: 'Trần Basi BBQ & Sân Trước (11 Bộ 3K)', name: '11 Downlight âm Trần nhôm Basi OPPLE Rc-U-R75-9W-55°-BK 3000K (Φ75 lòng đen, 0% ống bơ) + Rọi chậu cây 3K', watt: 108, cct: 3000, luxContrib: 195, on: true, dimmable: false, aimable: false },
        { id: 'TUM_DRY', code: 'Sân Giặt Phơi Tum Basi (04 Bộ 4K)', name: '04 Downlight âm Trần Basi OPPLE Rc-U-R75-9W-55°-BK 4000K (Φ75 lòng đen) rõ nét màu vải', watt: 36, cct: 4000, luxContrib: 185, on: true, dimmable: false, aimable: false },
        { id: 'WC_LAV', code: 'WC Lớp 1+2: Lavabo 380mm & Sảnh (4K)', name: '03 Downlight OSRAM 65° 10W 4000K (02 bóng dịch gương 380mm chống sập bóng hốc mắt)', watt: 30, cct: 4000, luxContrib: 245, on: true, dimmable: false, aimable: false },
        { id: 'WC_WET', code: 'WC Tắm & Bồn Cầu IP44 (02 Bóng 4K)', name: '02 Spotlight OSRAM 8W 36° 4000K chống ẩm IP44 (Cabin tắm + Buồng bồn cầu)', watt: 16, cct: 4000, luxContrib: 145, on: true, dimmable: false, aimable: false },
        { id: 'WC_MIRROR', code: 'WC Lớp 3: LED 2 Bên/Viền Gương (4K CRI≥90)', name: 'LED IP68 4000K CRI≥90 chiếu thẳng đều khuôn mặt khi trang điểm/cạo râu', watt: 24, cct: 4000, luxContrib: 75, on: true, dimmable: false, aimable: false },
        { id: 'WC_NIGHT3K', code: 'WC Lớp 4+5: LED Gầm Tủ & Hốc Tắm (3000K Dim)', name: 'Nâng cấp chuẩn Huy: Thanh LED 3000K IP65 dưới gầm tủ Lavabo & hốc tường (Tắm Chill Spa & Đi WC 2h sáng!)', watt: 14, cct: 3000, luxContrib: 45, on: true, dimmable: true, aimable: false }
      ],
      scenes: [
        {
          id: 'tum_all',
          name: '✨ 1. Bật Hết 100% Tầng Tum & WC 4 Lớp (Đối Chiếu CAD)',
          desc: 'Mặc định bật đủ toàn bộ 7 lộ: Trong nhà Tum + BBQ Basi 3K + Giặt phơi 4K + WC Lavabo 380mm + Gương 4K + Gầm tủ 3K',
          activeCircuits: ['TUM_IN', 'TUM_BBQ', 'TUM_DRY', 'WC_LAV', 'WC_WET', 'WC_MIRROR', 'WC_NIGHT3K'],
          dimLevel: 100, presetTilt: 0, targetLux: 420, ugr: '13.4 (Khớp 100% Final)'
        },
        {
          id: 'tum_bbq',
          name: '🍖 2. Tiệc Rooftop BBQ 3000K & WC Tắm Chill Spa',
          desc: 'Sân thượng thuần 3000K (L4+L5 Basi + chậu cây); bên WC tắt đèn trần, chỉ bật LED Gầm Tủ & Hốc Tắm 3000K cực thư giãn!',
          activeCircuits: ['TUM_BBQ', 'WC_NIGHT3K'],
          dimLevel: 85, presetTilt: 0, targetLux: 210, ugr: '10.6 (Rooftop & Home Spa)'
        },
        {
          id: 'wc_makeup',
          name: '🪞 3. WC Trang Điểm & Cạo Râu Chuẩn Da (380mm + Gương 4K)',
          desc: 'Bấm Camera 4! Bật Lavabo 380mm + Tắm/BC IP44 + LED Gương 4000K CRI≥90 + Gầm tủ 3K — sáng đều 0% sập bóng',
          activeCircuits: ['WC_LAV', 'WC_WET', 'WC_MIRROR', 'WC_NIGHT3K'],
          dimLevel: 70, presetTilt: 0, targetLux: 410, ugr: '12.8 (Chuẩn 4 lớp @thietkechieusang)'
        },
        {
          id: 'wc_midnight',
          name: '🌌 4. Đi WC Lúc 2h Sáng (FP1E Chỉ Bật LED Gầm Tủ 3000K · 25%)',
          desc: 'Bấm Camera 4! Không đánh thức não bằng ánh trắng 4000K — chỉ dải LED gầm tủ 3000K hắt nhẹ xuống sàn gạch!',
          activeCircuits: ['WC_NIGHT3K'],
          dimLevel: 25, presetTilt: 0, targetLux: 24, ugr: '< 9.0 (1 đèn 2 vai trò)'
        },
        {
          id: 'tum_laundry',
          name: '🧺 5. Giặt Phơi & Kỹ Thuật Solar Buổi Tối (4000K)',
          desc: 'Bật riêng khu Giặt phơi 4K (L6) + Hành lang & Kho Solar (07 OPPLE 4K)',
          activeCircuits: ['TUM_IN', 'TUM_DRY'],
          dimLevel: 80, presetTilt: 0, targetLux: 245, ugr: '13.4 (Tách bạch công năng)'
        }
      ]
    }
  };

  function createStudioInstance(rootEl) {
    if (!rootEl || typeof THREE === 'undefined') return null;

    const canvasWrap = rootEl.querySelector('.opple-3d-canvas-wrap');
    const hudOverlay = rootEl.querySelector('.opple-3d-labels-layer');
    if (!canvasWrap) return null;

    let currentZoneId = 'T1_FULL';
    let currentSceneId = 'party_full';
    let masterTiltDeg = 15;
    let masterYawDeg = 0;
    let masterBeamDeg = 36;
    let masterDimPct = 100;
    let fadeEnabled = true;
    let showCones = true;
    let showHeatmap = false;
    let showLabels = true;
    let showDrywallLayer = true;
    let altOptionActive = false;
    let currentCamKey = 'iso';
    let autoRotate = false;
    let isSimulationRunning = true;
    let rafId = null;
    let staggerTimers = [];

    // Circuit animated brightness levels (0..1) for real-time ZEN Fade-in / Fade-out!
    const circuitAnim = {};

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x050911);

    const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.1, 120);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    canvasWrap.insertBefore(renderer.domElement, canvasWrap.firstChild);

    const orbit = {
      theta: 0.12, phi: 0.94, radius: 14.5,
      target: new THREE.Vector3(0.2, 0.9, 0.2),
      isDragging: false, isPanning: false, prevX: 0, prevY: 0
    };

    function syncOrbitFromPos(posArr, targetArr) {
      orbit.target.set(targetArr[0], targetArr[1], targetArr[2]);
      const dx = posArr[0] - targetArr[0];
      const dy = posArr[1] - targetArr[1];
      const dz = posArr[2] - targetArr[2];
      orbit.radius = Math.max(1.4, Math.sqrt(dx * dx + dy * dy + dz * dz));
      orbit.phi = Math.acos(Math.min(1, Math.max(-1, dy / orbit.radius)));
      orbit.theta = Math.atan2(dx, dz);
      updateCameraTransform();
    }

    function updateCameraTransform() {
      const sinPhi = Math.sin(orbit.phi);
      camera.position.x = orbit.target.x + orbit.radius * sinPhi * Math.sin(orbit.theta);
      camera.position.y = orbit.target.y + orbit.radius * Math.cos(orbit.phi);
      camera.position.z = orbit.target.z + orbit.radius * sinPhi * Math.cos(orbit.theta);
      camera.lookAt(orbit.target);
    }

    const domCanvas = renderer.domElement;
    domCanvas.style.cursor = 'grab';
    domCanvas.addEventListener('pointerdown', (e) => {
      orbit.isDragging = true;
      orbit.isPanning = (e.button === 2 || e.shiftKey);
      orbit.prevX = e.clientX;
      orbit.prevY = e.clientY;
      domCanvas.style.cursor = 'grabbing';
      autoRotate = false;
      updateAutoRotateBtn();
    });
    window.addEventListener('pointermove', (e) => {
      if (!orbit.isDragging) return;
      const dx = e.clientX - orbit.prevX;
      const dy = e.clientY - orbit.prevY;
      orbit.prevX = e.clientX;
      orbit.prevY = e.clientY;
      if (orbit.isPanning) {
        const panSpeed = orbit.radius * 0.0015;
        const right = new THREE.Vector3();
        camera.getWorldDirection(right);
        right.cross(camera.up).normalize();
        orbit.target.addScaledVector(right, -dx * panSpeed);
        orbit.target.y += dy * panSpeed;
      } else {
        orbit.theta -= dx * 0.0065;
        orbit.phi = Math.max(0.08, Math.min(Math.PI * 0.88, orbit.phi - dy * 0.0065));
      }
      updateCameraTransform();
    });
    window.addEventListener('pointerup', () => {
      if (orbit.isDragging) {
        orbit.isDragging = false;
        domCanvas.style.cursor = 'grab';
      }
    });
    domCanvas.addEventListener('contextmenu', (e) => e.preventDefault());
    domCanvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      orbit.radius = Math.max(1.6, Math.min(28, orbit.radius + e.deltaY * 0.008));
      updateCameraTransform();
    }, { passive: false });

    const rootGroup = new THREE.Group();
    const drywallGroup = new THREE.Group();
    scene.add(rootGroup);
    scene.add(drywallGroup);

    scene.add(new THREE.AmbientLight(0x8aa3c4, 0.24));
    scene.add(new THREE.HemisphereLight(0xdbeafe, 0x162032, 0.20));

    let fixtureNodes = [];
    let coveStrips = [];
    let heatmapMeshes = [];
    let labelAnchors = [];
    let fanRotors = [];
    let glareWarningMesh = null;

    // ==================== PRIMITIVES ====================
    function addBox(x, y, z, w, h, d, colorHex, opacity = 1, parent = rootGroup) {
      const mat = new THREE.MeshStandardMaterial({
        color: colorHex, roughness: 0.62, metalness: 0.1,
        transparent: opacity < 1, opacity
      });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y + h / 2, z);
      parent.add(mesh);
      return mesh;
    }

    function addDrywallPSUBox(x, y, z, labelTxt) {
      // Visual 3D marker for OSRAM 24V PSU + Zigbee Dimmer Module tucked in drywall cove/hatch
      const g = new THREE.Group();
      g.position.set(x, y, z);
      const psu = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.07, 0.12),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0x78350f, roughness: 0.35 })
      );
      g.add(psu);
      const dimBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.05, 0.10),
        new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x064e3b, roughness: 0.35 })
      );
      dimBox.position.set(0.23, 0, 0);
      g.add(dimBox);
      drywallGroup.add(g);
      return g;
    }

    function addDrywallFramingSlab(x, y, z, w, d, colorHex = 0x38bdf8) {
      const plane = new THREE.Mesh(
        new THREE.PlaneGeometry(w, d),
        new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.10, side: THREE.DoubleSide, depthWrite: false })
      );
      plane.rotation.x = Math.PI / 2;
      plane.position.set(x, y, z);
      drywallGroup.add(plane);

      const frame = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0.05, d)),
        new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.52 })
      );
      frame.position.set(x, y, z);
      drywallGroup.add(frame);
    }

    function addLinearACSlot(x, y, z, w, d) {
      const g = new THREE.Group();
      g.position.set(x, y - 0.012, z);
      g.add(new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.02, d + 0.04), new THREE.MeshBasicMaterial({ color: 0x94a3b8 })));
      g.add(new THREE.Mesh(new THREE.BoxGeometry(w, 0.026, d), new THREE.MeshBasicMaterial({ color: 0x020617 })));
      rootGroup.add(g);
    }

    function addPlantPot(x, y, z, scale = 1.0, circuitId = null) {
      const pot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18 * scale, 0.14 * scale, 0.34 * scale, 16),
        new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 })
      );
      pot.position.set(x, y + 0.17 * scale, z);
      rootGroup.add(pot);

      const bush = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.32 * scale, 1),
        new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.75 })
      );
      bush.position.set(x, y + 0.56 * scale, z);
      rootGroup.add(bush);

      if (circuitId) {
        // Uplight 3W 3000K inside planter pot!
        createCoveStrip({ x, y: y + 0.36 * scale, z, w: 0.16 * scale, d: 0.16 * scale, circuitId, colorHex: cctToHex(3000), intensity: 0.28 });
      }
    }

    function buildOpenGroundShell(w, d) {
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(w, d),
        new THREE.MeshStandardMaterial({ color: 0x162030, roughness: 0.72, metalness: 0.05 })
      );
      floor.rotation.x = -Math.PI / 2;
      rootGroup.add(floor);

      const grid = new THREE.GridHelper(Math.max(w, d), Math.round(Math.max(w, d) * 2), 0x334155, 0x1a2538);
      grid.position.y = 0.004;
      rootGroup.add(grid);
    }

    // One-way cutaway architectural wall (FrontSide only -> automatically invisible when orbiting from behind!)
    function addOneWayWall(x, y, z, w, h, rotY, colorHex = 0x3b4d63, opacity = 1) {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(w, h),
        new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.72, side: THREE.FrontSide, transparent: opacity < 1, opacity })
      );
      mesh.rotation.y = rotY;
      mesh.position.set(x, y + h / 2, z);
      rootGroup.add(mesh);
      return mesh;
    }

    // Crisp 3D floor signage matching san-sau-tang1.html for instant 1:1 spatial orientation
    function addFloorLabel(x, y, z, w, d, title, sub, bgHex = '#0f172a', borderHex = '#38bdf8') {
      const c = document.createElement('canvas');
      c.width = 512; c.height = 148;
      const g = c.getContext('2d');
      g.fillStyle = bgHex;
      g.fillRect(0, 0, 512, 148);
      g.strokeStyle = borderHex;
      g.lineWidth = 8;
      g.strokeRect(4, 4, 504, 140);
      g.fillStyle = '#ffffff';
      g.font = 'bold 31px -apple-system, BlinkMacSystemFont, sans-serif';
      g.textAlign = 'center';
      g.fillText(title, 256, 62);
      g.fillStyle = '#fde68a';
      g.font = 'bold 23px -apple-system, BlinkMacSystemFont, sans-serif';
      g.fillText(sub || '', 256, 110);
      const tex = new THREE.CanvasTexture(c);
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.92, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, y, z);
      rootGroup.add(mesh);
      return mesh;
    }

    function buildRoomShell(w, d, h) {
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(w, d),
        new THREE.MeshStandardMaterial({ color: 0x1b2638, roughness: 0.68, metalness: 0.06 })
      );
      floor.rotation.x = -Math.PI / 2;
      rootGroup.add(floor);

      const grid = new THREE.GridHelper(Math.max(w, d), Math.round(Math.max(w, d) * 2), 0x334155, 0x1b2638);
      grid.position.y = 0.004;
      rootGroup.add(grid);

      const wallMat = new THREE.MeshStandardMaterial({ color: 0x243347, roughness: 0.82, side: THREE.DoubleSide });
      const backWall = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wallMat);
      backWall.position.set(0, h / 2, -d / 2);
      rootGroup.add(backWall);

      const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(d, h), wallMat);
      leftWall.rotation.y = Math.PI / 2;
      leftWall.position.set(-w / 2, h / 2, 0);
      rootGroup.add(leftWall);

      const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(d, h), wallMat);
      rightWall.rotation.y = -Math.PI / 2;
      rightWall.position.set(w / 2, h / 2, 0);
      rootGroup.add(rightWall);

      const line = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)),
        new THREE.LineBasicMaterial({ color: 0x475569 })
      );
      line.position.y = h / 2;
      rootGroup.add(line);
    }

    function createCoveStrip(opts) {
      const { x, y, z, w, d, circuitId, colorHex = 0xffcf7a, intensity = 0.36, isVertical = false } = opts;
      const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.94 });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, isVertical ? d : 0.032, isVertical ? 0.035 : d), mat);
      mesh.position.set(x, y, z);
      rootGroup.add(mesh);

      const glowMat = new THREE.MeshBasicMaterial({
        color: colorHex, transparent: true, opacity: 0.24,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const glowMesh = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.30, d + 0.30), glowMat);
      if (!isVertical) glowMesh.rotation.x = Math.PI / 2;
      glowMesh.position.set(x, y + (isVertical ? 0 : 0.04), z + (isVertical ? 0.03 : 0));
      rootGroup.add(glowMesh);

      const light = new THREE.PointLight(colorHex, intensity, 5.0, 1.5);
      light.position.set(x, y - 0.08, z);
      rootGroup.add(light);

      const strip = { mesh, mat, glowMesh, glowMat, light, circuitId, colorHex, baseIntensity: intensity, baseGlowOpacity: 0.24 };
      coveStrips.push(strip);
      return strip;
    }

    function addFourSidedCoffer(x, y, z, w, d, circuitId, colorHex = 0xffcf7a) {
      const stepLine = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0.12, d)),
        new THREE.LineBasicMaterial({ color: 0xf59e0b })
      );
      stepLine.position.set(x, y - 0.06, z);
      drywallGroup.add(stepLine);

      createCoveStrip({ x, y: y - 0.10, z: z - d / 2, w, d: 0.07, circuitId, colorHex });
      createCoveStrip({ x, y: y - 0.10, z: z + d / 2, w, d: 0.07, circuitId, colorHex });
      createCoveStrip({ x: x - w / 2, y: y - 0.10, z, w: 0.07, d, circuitId, colorHex });
      createCoveStrip({ x: x + w / 2, y: y - 0.10, z, w: 0.07, d, circuitId, colorHex });
    }

    function createWallSconce(opts) {
      // Exterior IP65 wall lamp (1-way down or 2-way up/down)
      const { x, y, z, circuitId, colorHex = 0xffcf7a, twoWay = false, faceDir = 'south' } = opts;
      const g = new THREE.Group();
      g.position.set(x, y, z);

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.11, 0.22, 0.11),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.5, roughness: 0.35 })
      );
      g.add(body);
      rootGroup.add(g);

      const coneDown = new THREE.Mesh(
        new THREE.ConeGeometry(0.68, Math.max(1.2, y - 0.05), 22, 1, true),
        new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
      );
      coneDown.position.set(x, y / 2, z);
      rootGroup.add(coneDown);

      const light = new THREE.PointLight(colorHex, 0.45, 5.2, 1.5);
      light.position.set(x, y - 0.2, z + (faceDir === 'south' ? 0.15 : (faceDir === 'north' ? -0.15 : 0)));
      rootGroup.add(light);

      const lensMat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.95 });
      const lens = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.03, 0.09), lensMat);
      lens.position.set(x, y - 0.115, z);
      rootGroup.add(lens);

      coveStrips.push({ mesh: lens, mat: lensMat, glowMesh: coneDown, glowMat: coneDown.material, light, circuitId, colorHex, baseIntensity: 0.45, baseGlowOpacity: 0.18 });

      if (twoWay) {
        const coneUp = new THREE.Mesh(
          new THREE.ConeGeometry(0.52, 1.35, 22, 1, true),
          new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
        );
        coneUp.rotation.x = Math.PI;
        coneUp.position.set(x, y + 0.72, z);
        rootGroup.add(coneUp);
        const topLensMat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.95 });
        const topLens = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.03, 0.09), topLensMat);
        topLens.position.set(x, y + 0.115, z);
        rootGroup.add(topLens);
        const lightUp = new THREE.PointLight(colorHex, 0.28, 3.6, 1.5);
        lightUp.position.set(x, y + 0.35, z);
        rootGroup.add(lightUp);
        coveStrips.push({ mesh: topLens, mat: topLensMat, glowMesh: coneUp, glowMat: coneUp.material, light: lightUp, circuitId, colorHex, baseIntensity: 0.28, baseGlowOpacity: 0.16 });
      }
    }

    function addBarrisolMoonDome(x, y, z, radius, circuitId, colorHex = 0xffe4b8) {
      const rim = new THREE.Mesh(
        new THREE.CylinderGeometry(radius + 0.04, radius + 0.04, 0.06, 48, 1, true),
        new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.4, metalness: 0.5, side: THREE.DoubleSide })
      );
      rim.position.set(x, y - 0.04, z);
      rootGroup.add(rim);

      const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.94, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 0.03, 48), mat);
      mesh.position.set(x, y - 0.03, z);
      rootGroup.add(mesh);

      const glowMat = new THREE.MeshBasicMaterial({
        color: colorHex, transparent: true, opacity: 0.22,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const glowMesh = new THREE.Mesh(new THREE.ConeGeometry(radius * 1.45, 2.35, 36, 1, true), glowMat);
      glowMesh.position.set(x, y - 1.20, z);
      rootGroup.add(glowMesh);

      const light = new THREE.PointLight(colorHex, 0.55, 5.4, 1.4);
      light.position.set(x, y - 0.18, z);
      rootGroup.add(light);

      coveStrips.push({ mesh, mat, glowMesh, glowMat, light, circuitId, colorHex, baseIntensity: 0.55, baseGlowOpacity: 0.22 });
    }

    // Panasonic 5-blade Ø1.50m NO-LIGHT Ceiling Fan (F-60TDN / F-60XDN / F-60UFN — R = 750mm!)
    function createPanasonicNoLightFan(opts) {
      const { x, y, z, circuitId } = opts;
      const fanGroup = new THREE.Group();
      fanGroup.position.set(x, y, z);

      const hubMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.3 });
      const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.06, 20), hubMat);
      canopy.position.y = -0.03;
      fanGroup.add(canopy);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.34, 16), hubMat);
      rod.position.y = -0.20;
      fanGroup.add(rod);
      const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.08, 28), hubMat);
      motor.position.y = -0.38;
      fanGroup.add(motor);

      const rotorGroup = new THREE.Group();
      rotorGroup.position.y = -0.38;
      // Exact Ø1.50m span (R = 0.75m: blade len 0.62m starting at r=0.13m -> tip at 0.75m!)
      const bladeGeo = new THREE.BoxGeometry(0.62, 0.014, 0.13);
      bladeGeo.translate(0.44, 0, 0);
      const bladeMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.35, roughness: 0.45 });
      for (let i = 0; i < 5; i++) {
        const blade = new THREE.Mesh(bladeGeo, bladeMat);
        blade.rotation.y = (i * Math.PI * 2) / 5;
        blade.rotation.x = 0.08;
        rotorGroup.add(blade);
      }
      fanGroup.add(rotorGroup);
      fanRotors.push({ rotorGroup, circuitId });

      // Sleek matte bottom cap (NO integrated LED light!)
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.03, 24), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 }));
      cap.position.y = -0.43;
      fanGroup.add(cap);
      rootGroup.add(fanGroup);

      // Subtle Ø1.50m blade sweep clearance ring on drywallGroup to verify 0% strobe flicker!
      const sweepRing = new THREE.Mesh(
        new THREE.RingGeometry(0.735, 0.765, 48),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.38, side: THREE.DoubleSide })
      );
      sweepRing.rotation.x = Math.PI / 2;
      sweepRing.position.set(x, y - 0.38, z);
      drywallGroup.add(sweepRing);
    }

    function createAltarLantern(opts) {
      const { x, y, z, circuitId, colorHex = 0xffab40 } = opts;
      const g = new THREE.Group();
      g.position.set(x, y, z);
      const woodMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.5 });
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.18, 12), woodMat);
      rod.position.y = -0.09;
      g.add(rod);
      const topFrame = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.46), woodMat);
      topFrame.position.y = -0.20;
      g.add(topFrame);
      const bodyMat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.90 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.24, 0.40), bodyMat);
      body.position.y = -0.34;
      g.add(body);
      const botFrame = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.46), woodMat);
      botFrame.position.y = -0.46;
      g.add(botFrame);
      rootGroup.add(g);

      const glowMat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.20, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
      const glowMesh = new THREE.Mesh(new THREE.SphereGeometry(0.48, 20, 16), glowMat);
      glowMesh.position.set(x, y - 0.34, z);
      rootGroup.add(glowMesh);

      const light = new THREE.PointLight(colorHex, 0.48, 4.6, 1.4);
      light.position.set(x, y - 0.40, z);
      rootGroup.add(light);
      coveStrips.push({ mesh: body, mat: bodyMat, glowMesh, glowMat, light, circuitId, colorHex, baseIntensity: 0.48, baseGlowOpacity: 0.20 });
    }

    function createFixtureLight(opts) {
      const {
        x, y, z, circuitId,
        colorHex = 0xfff8ec, watt = 10,
        baseTiltDeg = 0, baseYawDeg = 0, beamDeg = 65,
        cutoutMm = 75, fixtureKind = 'dl65'
      } = opts;

      const holder = new THREE.Group();
      holder.position.set(x, y, z);
      let emitOffsetY = -0.008;

      if (fixtureKind === 'surface') {
        const can = new THREE.Mesh(
          new THREE.CylinderGeometry(0.052, 0.052, 0.11, 22),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.45 })
        );
        can.position.y = -0.055;
        holder.add(can);
        emitOffsetY = -0.112;
      } else if (fixtureKind !== 'fan') {
        const outerR = cutoutMm === 45 ? 0.036 : 0.056;
        const innerR = outerR * 0.66;
        const trimColor = fixtureKind === 'mini45' ? 0xf59e0b : (fixtureKind === 'opple' ? 0x38bdf8 : 0xe2e8f0);
        const trimMesh = new THREE.Mesh(
          new THREE.RingGeometry(innerR, outerR, 24),
          new THREE.MeshBasicMaterial({ color: trimColor, side: THREE.DoubleSide })
        );
        trimMesh.rotation.x = Math.PI / 2;
        trimMesh.position.y = -0.004;
        holder.add(trimMesh);

        const baffle = new THREE.Mesh(
          new THREE.RingGeometry(innerR * 0.56, innerR, 20),
          new THREE.MeshBasicMaterial({ color: 0x05080f, side: THREE.DoubleSide })
        );
        baffle.rotation.x = Math.PI / 2;
        baffle.position.y = -0.006;
        holder.add(baffle);
      }

      const gimbalYaw = new THREE.Group();
      const gimbalTilt = new THREE.Group();
      gimbalYaw.add(gimbalTilt);
      holder.add(gimbalYaw);

      const lensR = cutoutMm === 45 ? 0.016 : 0.024;
      const lensMat = new THREE.MeshBasicMaterial({ color: colorHex, side: THREE.DoubleSide });
      const lensMesh = new THREE.Mesh(new THREE.CircleGeometry(lensR, 18), lensMat);
      lensMesh.rotation.x = Math.PI / 2;
      lensMesh.position.y = emitOffsetY;
      gimbalTilt.add(lensMesh);

      const showArrow = (fixtureKind === 'spot');
      const arrowHelper = new THREE.ArrowHelper(new THREE.Vector3(0, -1, 0), new THREE.Vector3(0, emitOffsetY - 0.01, 0), 0.40, 0x38bdf8, 0.10, 0.055);
      arrowHelper.visible = showArrow;
      gimbalTilt.add(arrowHelper);

      const coneLen = Math.max(1.5, y - 0.08);
      const visualBeam = Math.min(beamDeg, 56);
      const halfAngleRad = THREE.MathUtils.degToRad(visualBeam * 0.5);
      const coneRadius = Math.tan(halfAngleRad) * coneLen;
      const coneGeo = new THREE.ConeGeometry(coneRadius, coneLen, 26, 1, true);
      coneGeo.translate(0, -coneLen / 2, 0);
      const baseConeOpacity = beamDeg >= 55 ? 0.08 : 0.15;
      const coneMat = new THREE.MeshBasicMaterial({
        color: colorHex, transparent: true, opacity: baseConeOpacity,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const coneMesh = new THREE.Mesh(coneGeo, coneMat);
      coneMesh.position.y = emitOffsetY;
      gimbalTilt.add(coneMesh);

      const poolRadius = Math.min(1.60, Math.max(0.36, coneRadius * 0.90));
      const basePoolOpacity = beamDeg >= 55 ? 0.17 : 0.27;
      const poolMat = new THREE.MeshBasicMaterial({
        color: colorHex, transparent: true, opacity: basePoolOpacity,
        depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
      });
      const poolMesh = new THREE.Mesh(new THREE.CircleGeometry(poolRadius, 26), poolMat);
      poolMesh.rotation.x = -Math.PI / 2;
      poolMesh.position.set(x, 0.016, z);
      rootGroup.add(poolMesh);

      const ptIntensity = watt >= 12 ? 0.42 : (watt >= 9 ? 0.33 : 0.26);
      const pointLight = new THREE.PointLight(colorHex, ptIntensity, 4.8, 1.65);
      pointLight.position.set(0, -coneLen * 0.45, 0);
      gimbalTilt.add(pointLight);

      rootGroup.add(holder);

      const node = {
        holder, gimbalYaw, gimbalTilt, lensMat,
        coneMesh, coneMat, baseConeOpacity,
        poolMesh, poolMat, basePoolOpacity,
        pointLight, arrowHelper,
        circuitId, colorHex, watt, baseTiltDeg, baseYawDeg,
        beamDeg, visualBeam, fixtureKind, showArrow, ptIntensity,
        origin: new THREE.Vector3(x, y, z)
      };
      fixtureNodes.push(node);
      return node;
    }

    function createHeatmapPatch(x, y, z, radius, luxLevel, circuitId) {
      let hex = 0x22c55e;
      if (luxLevel >= 450) hex = 0xf97316;
      else if (luxLevel >= 300) hex = 0xeab308;
      else if (luxLevel < 130) hex = 0x38bdf8;
      const mat = new THREE.MeshBasicMaterial({ color: hex, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false });
      const mesh = new THREE.Mesh(new THREE.CircleGeometry(radius, 32), mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, y, z);
      rootGroup.add(mesh);
      heatmapMeshes.push({ mesh, mat, circuitId });
    }

    // ==================== ZONE 1: TẦNG 1 FULL (MẶT TIỀN + ĐƯỜNG LUỒNG BẮC + KHÁCH/BẾP + SÂN SAU) ====================
    function buildZoneT1Full() {
      const { w, d, h } = ZONE_CONFIGS.T1_FULL.dims;
      buildOpenGroundShell(w + 1.2, d + 1.2);
      // Tường rào nhìn xuyên từ bên ngoài (FrontSide) để xoay 360° không bao giờ bị tường chắn đen!
      addOneWayWall(7.35, 0, 0.30, 8.10, 2.50, -Math.PI / 2, 0x3b4b5e); // Tường Đông Sân sau (nhìn xuyên từ Đông!)
      addOneWayWall(0.65, 0, -4.32, 13.4, 2.45, 0, 0x334155);           // Tường Bắc Đường luồng (nhìn xuyên từ Bắc!)

      // Floor zone tinting: Sân trước (x < -4.8), Đường luồng Bắc (z < -2.95), Sân sau Đông (x > +4.8)
      addBox(-6.35, 0.005, 0.65, 2.85, 0.02, 7.1, 0x293548); // Sân trước ô tô & Hiên
      addBox(0.0, 0.005, -3.65, 10.6, 0.02, 1.35, 0x263242); // Đường luồng Bắc 0,90m
      addBox(6.25, 0.005, 0.30, 2.65, 0.02, 7.9, 0x1f2d3d);  // Sân sau chữ L (8,10 × 1,86m)

      // Tường bao Bắc nhà (z = -2.95 — chừa ô cửa lùa kính D2 rộng 1,80m ngay sau Bàn Ăn x = +0.55 thông ra Ô Thông Tầng!)
      addBox(-2.60, 0, -2.95, 4.50, h, 0.16, 0x334155); // Tường Bắc P.Khách
      addBox(0.55, 0, -2.95, 1.80, 2.75, 0.06, 0x38bdf8, 0.30); // Cửa kính lùa D2 sau Bàn Ăn
      addBox(0.55, 2.75, -2.95, 1.80, h - 2.75, 0.22, 0x475569); // Dầm biên trên cửa D2
      addBox(3.15, 0, -2.95, 3.40, h, 0.16, 0x334155); // Tường Bắc Bếp
      // Ô Thông Tầng T1 (1,80 × 1,65m · Mái kính dời sát sàn Tum ~11m · 02 Đèn hắt tường 2 đầu Lộ 7 IP65 3000K +2,2m!)
      addBox(-0.38, 0, -3.65, 0.14, h, 1.45, 0x334155); // Má tường Tây giếng trời
      addBox(1.48, 0, -3.65, 0.14, h, 1.45, 0x334155); // Má tường Đông giếng trời
      addPlantPot(0.55, 0.02, -3.75, 1.05, 'L7');
      createWallSconce({ x: -0.25, y: 2.20, z: -3.65, circuitId: 'L7', colorHex: cctToHex(3000), twoWay: true });
      createWallSconce({ x: 1.35, y: 2.20, z: -3.65, circuitId: 'L7', colorHex: cctToHex(3000), twoWay: true });
      addOneWayWall(4.85, 0, -0.35, 5.20, h, Math.PI / 2, 0x334155); // Tường Đông Bếp 1 chiều (nhìn từ trong ra Sân sau không bị che!)
      addBox(4.85, 0, 2.55, 0.05, 2.25, 1.80, 0x38bdf8, 0.16); // Cửa sổ S1B Phòng Ngủ Ông Bà nhìn ra Vườn WPC!
      addBox(-4.85, 0, -0.85, 0.08, 2.85, 3.20, 0x38bdf8, 0.25); // Cửa kính Mặt tiền Tây Phòng Khách
      addBox(-4.85, 0, 1.75, 0.12, 2.65, 1.65, 0x78350f, 0.85); // Cửa Chính Gỗ Lim D1

      // --- A. MẶT TIỀN TÂY, HIÊN & MÁI SÂN Ô TÔ TRẦN NHÔM BASI (L3A, L4A, L4B) ---
      const basiMat = new THREE.MeshStandardMaterial({ color: 0x7c5c43, roughness: 0.48, metalness: 0.32 });
      for (let zb = -2.6; zb <= 3.6; zb += 0.30) {
        const s = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.03, 0.12), basiMat);
        s.position.set(-6.2, h - 0.05, zb);
        rootGroup.add(s);
      }
      // L4A (02 Hiên Basi 3K) + L4B (04 Mái sân ô tô 4K)
      [1.25, 2.35].forEach((zp) => {
        createFixtureLight({ x: -5.45, y: h - 0.08, z: zp, circuitId: 'L4AB', colorHex: cctToHex(3000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      [[-6.85, -1.65], [-5.65, -1.65], [-6.85, 0.15], [-5.65, 0.15]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.08, z: zp, circuitId: 'L4AB', colorHex: cctToHex(4000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      // L3A-Tây: 02 Đèn hắt tường 2 đầu 3000K IP65 hai bên cửa kính Mặt tiền
      createWallSconce({ x: -4.96, y: 2.15, z: -2.55, circuitId: 'L3A', colorHex: cctToHex(3000), twoWay: true });
      createWallSconce({ x: -4.96, y: 2.15, z: 0.85, circuitId: 'L3A', colorHex: cctToHex(3000), twoWay: true });

      // --- B. ĐƯỜNG LUỒNG BẮC (0,90m · z = -3.65 · 02 Đèn Tường L3A +2,20m) ---
      createWallSconce({ x: -2.15, y: 2.20, z: -3.08, circuitId: 'L3A', colorHex: cctToHex(4000), twoWay: false, faceDir: 'north' });
      createWallSconce({ x: 2.35, y: 2.20, z: -3.08, circuitId: 'L3A', colorHex: cctToHex(4000), twoWay: false, faceDir: 'north' });

      // --- C. TIỀN SẢNH PHẲNG +3.40m (L1 · 3 Bóng Thẳng Tâm) ---
      addBox(-2.85, 0, 3.25, 2.25, 2.85, 0.42, 0x78350f, 0.90);
      addDrywallFramingSlab(-2.85, h - 0.13, 2.15, 2.35, 1.95, 0x38bdf8);
      [1.55, 2.15, 2.75].forEach((zp) => {
        createFixtureLight({ x: -2.85, y: h - 0.13, z: zp, circuitId: 'L1', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });

      // --- D. PHÒNG KHÁCH (TÁCH L3a 3K + L3b 4K + DIMMER L4 + QUẠT L6 • 0% ĐÈN CÂY!) ---
      addDrywallFramingSlab(-2.65, h, -0.75, 4.15, 4.05, 0xf59e0b);
      addDrywallPSUBox(-1.15, h - 0.04, -2.15, 'Nguồn OSRAM 24V + Dimmer L4');
      addFourSidedCoffer(-2.65, h, -0.75, 2.10, 2.65, 'L4', cctToHex(3000));
      createCoveStrip({ x: -4.70, y: h - 0.08, z: -0.75, w: 0.10, d: 3.15, circuitId: 'L4', colorHex: cctToHex(3000) });
      addLinearACSlot(-3.85, h - 0.10, -0.75, 0.15, 1.25);
      addLinearACSlot(-1.45, h - 0.10, -0.75, 0.15, 1.25);

      // Nội thất Khách (0% Đèn cây!) + Kệ TV kèm LED âm vách TV Đợt 2 (nối L4 Dimmer!)
      addBox(-2.65, 0, 0.42, 2.65, 0.44, 0.86, 0x475569);
      addBox(-2.65, 0.44, 0.78, 2.65, 0.42, 0.16, 0x64748b);
      addBox(-3.82, 0, -0.35, 0.82, 0.44, 1.48, 0x475569);
      addBox(-2.65, 0, -0.78, 1.28, 0.38, 0.74, 0xd97706); // Bàn trà
      addBox(-2.65, 0, -2.55, 2.65, 0.46, 0.42, 0x334155); // Kệ TV
      addBox(-2.65, 0.76, -2.74, 1.85, 1.04, 0.06, 0x0f172a); // TV
      // LED hắt sau vách TV (gọn sàn 0cm², tạo chiều sâu Cinema & Thưởng trà!)
      createCoveStrip({ x: -2.65, y: 1.88, z: -2.72, w: 2.25, d: 0.06, circuitId: 'L4', colorHex: cctToHex(3000), intensity: 0.30 });
      createCoveStrip({ x: -2.65, y: 0.50, z: -2.72, w: 2.25, d: 0.06, circuitId: 'L4', colorHex: cctToHex(3000), intensity: 0.24 });

      // L3a (04 bóng nhấn sát vách TV & sau Sofa: nâng cấp 3000K 36°!) vs. altOptionActive (bản cũ 4000K 65°)
      const l3aHex = !altOptionActive ? cctToHex(3000) : cctToHex(4000);
      const l3aBeam = !altOptionActive ? 36 : 65;
      const l3aKind = !altOptionActive ? 'spot' : 'dl65';
      [[-3.25, -2.32, 180], [-2.05, -2.32, 180], [-3.25, 0.82, 0], [-2.05, 0.82, 0]].forEach(([xp, zp, yaw]) => {
        createFixtureLight({
          x: xp, y: h - 0.13, z: zp, circuitId: 'L3A_ACC', colorHex: l3aHex, watt: 10,
          baseTiltDeg: !altOptionActive ? 15 : 0, baseYawDeg: yaw, beamDeg: l3aBeam, fixtureKind: l3aKind
        });
      });
      // L3b (08 bóng nền 65° 4000K còn lại)
      [[-4.35, -2.32], [-0.95, -2.32], [-4.35, 0.82], [-0.95, 0.82], [-4.35, -1.30], [-4.35, -0.20], [-0.95, -1.30], [-0.95, -0.20]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.13, z: zp, circuitId: 'L3B_BASE', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });

      createPanasonicNoLightFan({ x: -2.65, y: h, z: -0.75, circuitId: 'L6' });

      // --- E. PHÒNG ĂN (KHUNG 2×2 L5A THOÁT CÁNH PANASONIC Ø1,50m · QUẠT L6A KHÔNG ĐÈN) & BẾP + ĐẢO 36° 3000K ---
      addBox(0.55, 0, -0.65, 1.95, 0.76, 0.96, 0x92400e); // Bàn ăn 8 ghế
      createPanasonicNoLightFan({ x: 0.55, y: h - 0.13, z: -0.65, circuitId: 'L6A' });

      if (!altOptionActive) {
        // CHỐT MỚI (264c10df): Khung 4 bóng 2×2 đối xứng 1.400×1.725mm quanh tâm quạt L6A (thoát mũi cánh Ø1,5m tới 360–370mm → 0% chớp!)
        [[-0.15, -1.51], [1.25, -1.51], [-0.15, 0.21], [1.25, 0.21]].forEach(([xp, zp]) => {
          createFixtureLight({ x: xp, y: h - 0.13, z: zp, circuitId: 'L5A', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
        });
      } else {
        // SO SÁNH LỖI CŨ: 01 bóng đơn Nam sát mũi cánh Panasonic 101mm → chớp cánh Strobe & thiếu sáng đầu Tây!
        createFixtureLight({ x: 0.55, y: h - 0.13, z: 0.20, circuitId: 'L5A', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
        const strobeWarn = new THREE.Mesh(
          new THREE.RingGeometry(0.18, 0.34, 24),
          new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
        );
        strobeWarn.rotation.x = Math.PI / 2;
        strobeWarn.position.set(0.55, h - 0.42, 0.20);
        rootGroup.add(strobeWarn);
      }
      // Dãy Đông Bàn Ăn + Hành lang WC1/Thang (L5A)
      [-2.10, -1.05, 0.05, 1.15].forEach((zp) => {
        createFixtureLight({ x: 1.72, y: h - 0.13, z: zp, circuitId: 'L5A', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      createFixtureLight({ x: -0.65, y: h - 0.13, z: 1.75, circuitId: 'L5A', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      // Đảo Bếp & Bếp Chữ L
      addBox(2.45, 0, 0.35, 0.78, 0.88, 1.52, 0x64748b);
      addBox(2.45, 0.88, 0.35, 0.82, 0.04, 1.56, 0xe2e8f0);
      addBox(3.55, 0, -2.55, 2.45, 0.86, 0.60, 0x334155);
      addBox(3.55, 1.45, -2.66, 2.45, 0.84, 0.36, 0x475569);
      createCoveStrip({ x: 3.55, y: 1.43, z: -2.48, w: 2.32, d: 0.08, circuitId: 'L12A', colorHex: cctToHex(4000) });

      // L12b Đảo Bếp: ĐÃ ĐỔI 3000K (hết lệch màu!) · bước 200-200mm chuẩn XHOME KT-4.06
      const daoHex = !altOptionActive ? cctToHex(3000) : cctToHex(4000);
      [0.15, 0.35, 0.55].forEach((zp) => {
        createFixtureLight({ x: 2.45, y: h - 0.13, z: zp, circuitId: 'L12B', colorHex: daoHex, watt: 8, beamDeg: 36, fixtureKind: 'spot' });
      });
      // L12a Bếp Chữ L (4 bóng 65° 4K)
      [[2.55, -2.05], [3.55, -2.05], [4.45, -2.05], [3.55, -0.95]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.13, z: zp, circuitId: 'L12A', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });

      // --- F. SÂN SAU CHỮ L ĐÔNG (8,10×1,86m · KHỚP 1:1 BẢN CHỐT SÂN SAU!) ---
      // Mái kính trong suốt + Xà gồ sắt + Dải Lam chớp nhôm chữ Z (+2.50 → +3.15m)
      addBox(6.10, 3.15, 0.30, 2.45, 0.04, 8.10, 0x38bdf8, 0.16);
      [-3.5, -2.0, -0.5, 1.0, 2.5, 3.9].forEach((zp) => {
        addBox(6.10, 3.10, zp, 2.45, 0.06, 0.06, 0x64748b);
      });
      for (let yz = 2.58; yz <= 3.10; yz += 0.12) {
        addBox(7.28, yz, 0.30, 0.08, 0.03, 8.10, 0x64748b);
      }
      // 1) Góc Bắc (0–0,80m): Tháp Giặt+Sấy & Hố ga HG-1 góc miệng đường luồng
      addBox(6.95, 0, -3.35, 0.65, 1.85, 0.80, 0xe2e8f0);
      addBox(5.25, 0.02, -3.50, 0.50, 0.03, 0.50, 0xf59e0b); // HG-1
      // 2) Ô Sân Rửa âm -3cm (0,85–2,20m) + Rãnh Inox sát tường Đông
      addBox(6.62, 0.01, -2.22, 1.20, 0.02, 1.35, 0x0ea5e9, 0.42);
      addBox(7.22, 0.02, -2.22, 0.10, 0.03, 1.35, 0xe2e8f0);
      // 3) Bàn Bếp Phụ Đủ 4 Ô dài 2,00m (2,25–4,25m: Chậu 55 · Bán CN hạ cốt +75 + Hút mùi · Chặt 50 · Từ 40)
      addBox(6.98, 0, -1.22, 0.60, 0.83, 0.55, 0x475569); // Chậu đứng 55
      addBox(6.98, 0, -0.66, 0.60, 0.75, 0.55, 0x334155); // Bán CN hạ cốt +75
      addBox(6.98, 1.65, -0.66, 0.44, 0.32, 0.56, 0x94a3b8); // Chụp hút mùi
      addBox(6.98, 1.97, -0.66, 0.18, 1.05, 0.18, 0x94a3b8); // Ống khói xuyên Lam Z
      addBox(6.98, 0, 0.08, 0.60, 0.83, 0.90, 0x475569);  // Băm chặt 50 + Bếp từ 40
      addBox(6.98, 0.83, -1.22, 0.64, 0.03, 0.56, 0xe2e8f0);
      addBox(6.98, 0.75, -0.66, 0.64, 0.03, 0.56, 0x0f172a);
      addBox(6.98, 0.83, 0.08, 0.64, 0.03, 0.92, 0xe2e8f0);
      // 4) Vườn Cây Xanh 2,30m (4,30–6,60m): Bồn cây mảnh +38cm + Lam WPC 1 chiều (không che khi xoay Đông!) + Vách kính mờ
      addBox(7.06, 0, 1.72, 0.45, 0.38, 2.30, 0x64748b); // Bồn cây mảnh +38cm
      addOneWayWall(7.30, 0.38, 1.72, 2.26, 2.12, -Math.PI / 2, 0x1e293b);
      for (let zw = 0.68; zw <= 2.78; zw += 0.16) {
        addOneWayWall(7.28, 0.38, zw, 0.08, 2.10, -Math.PI / 2, 0xc2610c); // Lam đứng WPC 1 chiều quay Tây!
      }
      addPlantPot(7.04, 0.38, 0.92, 0.95, 'L13B');
      addPlantPot(7.04, 0.38, 1.50, 1.15, 'L13B');
      addPlantPot(7.04, 0.38, 2.08, 1.05, 'L13B');
      addPlantPot(7.04, 0.38, 2.60, 0.90, 'L13B');
      addBox(6.88, 0, 2.92, 0.70, 2.10, 0.05, 0x94a3b8, 0.42); // Vách kính mờ 700×2100 che bơm lọc!
      // 5) Cụm Chồng Tầng 2 Bơm (+58) + 2 Cột Composite 1054 tròn (+2,08) + Bể Lọc 2 Tầng góc Nam (6,65–8,10m)
      addBox(6.96, 0, 3.30, 0.60, 0.58, 0.72, 0x334155);
      [3.12, 3.46].forEach((zc) => {
        const tank = new THREE.Mesh(
          new THREE.CylinderGeometry(0.13, 0.13, 1.44, 20),
          new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.35, metalness: 0.2 })
        );
        tank.position.set(6.96, 0.58 + 0.72, zc);
        rootGroup.add(tank);
      });
      addBox(6.72, 0, 3.98, 1.05, 1.80, 0.68, 0x64748b); // Bể lọc 2 tầng xoay ngang Trục A!

      // L13a (03 đèn IP65 4K) + L13b (01 đèn tường Vườn WPC 3K)
      createWallSconce({ x: 7.22, y: 2.20, z: -2.22, circuitId: 'L13A', colorHex: cctToHex(4000) });
      createFixtureLight({ x: 6.55, y: 3.10, z: -0.55, circuitId: 'L13A', colorHex: cctToHex(4000), watt: 12, beamDeg: 36, fixtureKind: 'surface' });
      createWallSconce({ x: 7.22, y: 2.20, z: 3.35, circuitId: 'L13A', colorHex: cctToHex(4000) });
      createWallSconce({ x: 7.20, y: 2.25, z: 1.72, circuitId: 'L13B', colorHex: cctToHex(3000) });

      // Heatmaps
      createHeatmapPatch(-2.65, 0.40, -0.78, 1.35, 305, 'L3A_ACC');
      createHeatmapPatch(0.55, 0.78, -0.65, 1.15, !altOptionActive ? 310 : 165, 'L5A');
      createHeatmapPatch(0.55, 0.04, -3.65, 0.85, 134, 'L7');
      createHeatmapPatch(2.45, 0.93, 0.35, 0.85, 480, 'L12B');
      createHeatmapPatch(6.55, 0.86, 0.15, 1.05, 380, 'L13A');
      createHeatmapPatch(6.65, 0.03, 2.30, 1.05, 115, 'L13B');

      labelAnchors = [
        { pos: new THREE.Vector3(-6.1, 2.85, -0.8), text: 'Hiên & Sân Ô Tô Basi (L4A/4B)', cls: 'sky' },
        { pos: new THREE.Vector3(-2.65, 2.85, -1.1), text: 'Khách: Quạt Ø1,5m + L3a 3K + Dim L4', cls: 'amber' },
        { pos: new THREE.Vector3(0.55, 2.75, -0.65), text: !altOptionActive ? 'Bàn Ăn: Khung 2×2 (307 lx · 0% Chớp)' : '⚠️ Lỗi Cũ: 1 Bóng Sát Cánh 101mm!', cls: !altOptionActive ? 'emerald' : 'rose' },
        { pos: new THREE.Vector3(0.55, 2.55, -3.65), text: 'Thông Tầng L7 (3K · Mái Lên Tum)', cls: 'purple' },
        { pos: new THREE.Vector3(2.45, 1.85, 0.45), text: !altOptionActive ? 'Đảo Bếp 36° (Đổi 3000K!)' : 'Cũ: Đảo Bếp 4000K', cls: 'rose' },
        { pos: new THREE.Vector3(6.65, 2.35, 1.65), text: 'Sân Sau Mái Kính & Vườn WPC 3K', cls: 'emerald' }
      ];
    }

    // ==================== ZONE 2: CHUYÊN SÂU SÂN SAU CHỮ L (8,10×1,86M CHUẨN 1:1), ĐƯỜNG LUỒNG BẮC & MẶT TIỀN ====================
    function buildZoneExtBackyard() {
      const { w, d, h } = ZONE_CONFIGS.EXT_BACKYARD.dims;
      buildOpenGroundShell(w + 1.4, d + 1.4);

      // Ánh sáng fill kiến trúc cân bằng (Tây-Nam → Đông-Bắc) giúp mặt chính diện 5 phân khu + Đường luồng sắc nét 360°
      const extSun = new THREE.DirectionalLight(0xe0f2fe, 0.52);
      extSun.position.set(-6, 10, 5);
      rootGroup.add(extSun);
      const extBackFill = new THREE.DirectionalLight(0xcbd5e1, 0.24);
      extBackFill.position.set(6, 7, -6);
      rootGroup.add(extBackFill);

      const roofH = !altOptionActive ? 3.15 : 3.70;

      // 1. KHỐI NHÀ CHÍNH TẦNG 1 (CUTAWAY 1 CHIỀU THÔNG MINH: NHÌN TỪ NHÀ RA THẤY CHÍNH DIỆN SÂN SAU & LUỒNG BẮC!)
      // Mặt sàn khối nhà (x = -4.60 .. +3.55, z = -3.15 .. +4.05 -> rộng 8.15m, dài 7.20m)
      addBox(-0.52, 0.02, 0.45, 8.15, 0.04, 7.20, 0x223044);
      // Gợi ý nội thất Bếp chính (Bắc-Đông, ngay cửa lùa D5) & Phòng Ngủ Ông Bà (Nam-Đông, ngay cửa sổ S1B)
      addBox(2.05, 0.06, -1.75, 1.85, 0.84, 0.65, 0x334155); // Bàn đảo / Bếp trong nhà
      addBox(2.05, 0.90, -1.75, 1.90, 0.03, 0.70, 0xe2e8f0);
      addFloorLabel(1.75, 0.075, -0.78, 2.45, 0.72, 'KHỐI BẾP CHÍNH + ĐẢO', 'Cửa kính lùa D5 → Bếp phụ 4 ô', '#0f172a', '#38bdf8');
      addBox(1.85, 0.06, 1.48, 1.80, 0.44, 2.00, 0x475569);  // Giường P.Ngủ Ông Bà nhìn thẳng ra Vườn WPC S1B!
      addBox(1.85, 0.50, 1.48, 1.66, 0.08, 1.86, 0xe2e8f0);
      addBox(1.22, 0.58, 1.48, 0.36, 0.12, 1.10, 0xf8fafc);  // Gối đầu giường quay sang Đông nhìn ra S1B!
      addFloorLabel(1.75, 0.075, 3.08, 2.55, 0.74, 'PHÒNG NGỦ ÔNG BÀ', 'Cửa sổ lớn S1B → Vườn WPC 2,3m', '#451a03', '#f59e0b');

      // Tường bao nhà 1 chiều (FrontSide):
      // - Tường Bắc nhà (z = -3.15): quay mặt sang BẮC (-Z, rotY=PI) → Đứng ở Đường luồng Bắc thấy nguyên tường đặc + 2 đèn L3A; đứng từ Nam-Tây (Cam 1) nhìn XUYÊN thấy trọn Đường luồng 0,9m!
      addOneWayWall(-0.52, 0, -3.15, 8.15, 3.45, Math.PI, 0x384960);
      addBox(-0.52, 0.06, -3.15, 8.15, 0.10, 0.14, 0x475569); // Gờ chân tường Bắc định vị mặt bằng
      // - Tường Nam nhà (z = +4.05): quay mặt vào BẮC (-Z, rotY=PI) → tự ẩn khi nhìn từ Nam!
      addOneWayWall(-0.52, 0, 4.05, 8.15, 3.45, Math.PI, 0x2b394d);
      addBox(-0.52, 0.06, 4.05, 8.15, 0.10, 0.14, 0x475569);

      // - Tường Đông nhà (Trục 4, x = +3.55) 1 chiều quay sang ĐÔNG (+X, rotY=+PI/2):
      //   Đứng từ Nhà/Tây (Cam 1, 3, 4) tự ẩn mảng tường đặc chỉ giữ khung kính mảnh D5 & S1B để nhìn CHÍNH DIỆN toàn bộ 8,1m Sân sau!
      //   Khớp 100% tọa độ CAD so_do_mat_bang_kich_thuoc_san_sau_hoan_chinh.png:
      addOneWayWall(3.55, 0, -2.88, 0.55, 3.45, Math.PI / 2, 0x384960); // Đoạn góc Bắc cạnh HG-1
      addOneWayWall(3.55, 0, -0.27, 1.15, 3.45, Math.PI / 2, 0x384960); // Trụ ngăn Bếp (D5) ↔ P.Ông Bà (S1B)
      addOneWayWall(3.55, 0, 3.30, 1.50, 3.45, Math.PI / 2, 0x384960);  // Tường đặc 750mm cuối PN Ông Bà che khu lọc!
      addOneWayWall(3.55, 0, 1.42, 2.25, 0.80, Math.PI / 2, 0x384960);  // Bệ tường dưới cửa sổ S1B
      // Khung cửa lùa kính D5 (1,45–3,20m → z = -2.60 .. -0.85) & Cửa sổ lớn S1B (4,35–6,60m → z = +0.30 .. +2.55)
      addBox(3.55, 0.06, -2.88, 0.12, 0.10, 0.55, 0x64748b);
      addBox(3.55, 0.06, -1.72, 0.04, 2.40, 1.75, 0x38bdf8, 0.12); // Kính cửa lùa D5 siêu trong
      addBox(3.55, 2.46, -1.72, 0.08, 0.05, 1.78, 0x38bdf8, 0.70); // Thanh khung trên D5
      addBox(3.55, 0.06, -0.27, 0.12, 0.10, 1.15, 0x64748b);
      addBox(3.55, 0.80, 1.42, 0.04, 1.65, 2.25, 0x38bdf8, 0.12);  // Kính cửa sổ lớn S1B siêu trong
      addBox(3.55, 0.80, 1.42, 0.08, 0.05, 2.28, 0x38bdf8, 0.72);  // Bậu khung cửa sổ S1B
      addBox(3.55, 2.45, 1.42, 0.08, 0.05, 2.28, 0x38bdf8, 0.72);  // Thanh khung trên S1B
      addBox(3.55, 0.06, 3.30, 0.12, 0.10, 1.50, 0x64748b);

      // Tường Mặt Tiền Tây (x = -4.60)
      addBox(-4.60, 0, -0.75, 0.08, 2.85, 3.20, 0x38bdf8, 0.28); // Cửa kính Phòng Khách
      addBox(-4.60, 0, 2.15, 0.12, 2.65, 1.65, 0x78350f, 0.90);  // Cửa Chính Gỗ Lim D1
      addBox(-4.60, 0, -2.75, 0.16, 3.45, 0.80, 0x334155);
      addBox(-4.60, 0, 1.05, 0.16, 3.45, 0.55, 0x334155);

      // --- 2. ĐƯỜNG LUỒNG BẮC (0,90m × 8,2m · z = -4.05 .. -3.15 · THÔNG THẲNG D200 RA HỐ GA HG-1!) ---
      addBox(-0.52, 0.01, -3.60, 8.20, 0.03, 0.90, 0x475569); // Nền lát Đường luồng Bắc 0,90m rõ sáng
      addFloorLabel(-0.55, 0.05, -3.60, 3.00, 0.68, 'ĐƯỜNG LUỒNG BẮC 0,90M', 'Ống D200 thẳng tắp → HG-1', '#1e3a8a', '#60a5fa');
      const gkTube = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.28, 16), new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3 }));
      gkTube.position.set(-3.30, 0.15, -3.60);
      rootGroup.add(gkTube);
      // Tường rào Bắc 1 chiều (FrontSide quay vào Nam +Z, rotY=0 → thấy gọn khi nhìn từ nhà, tự ẩn khi Cam 5 đứng ngoài Bắc!)
      addOneWayWall(0.45, 0, -4.08, 10.15, 2.50, 0, 0x4b5c72);
      createWallSconce({ x: -2.45, y: 2.20, z: -3.26, circuitId: 'EXT_ALLEY', colorHex: cctToHex(4000), faceDir: 'north' });
      createWallSconce({ x: 1.45, y: 2.20, z: -3.26, circuitId: 'EXT_ALLEY', colorHex: cctToHex(4000), faceDir: 'north' });

      // --- 3. MẶT TIỀN TÂY, HIÊN & MÁI SÂN Ô TÔ TRẦN NHÔM BASI ---
      addBox(-6.05, 0.01, 0.45, 2.85, 0.03, 7.20, 0x263445);
      const basiMat = new THREE.MeshStandardMaterial({ color: 0x8b6547, roughness: 0.45, metalness: 0.32 });
      for (let zb = -2.8; zb <= 3.6; zb += 0.28) {
        const s = new THREE.Mesh(new THREE.BoxGeometry(2.75, 0.035, 0.11), basiMat);
        s.position.set(-6.0, 3.58, zb);
        rootGroup.add(s);
      }
      addDrywallFramingSlab(-6.0, 3.58, 0.40, 2.75, 6.40, 0xf59e0b);
      [1.45, 2.65].forEach((zp) => {
        createFixtureLight({ x: -5.25, y: 3.54, z: zp, circuitId: 'EXT_BASI', colorHex: cctToHex(3000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      [[-6.75, -1.75], [-5.45, -1.75], [-6.75, 0.05], [-5.45, 0.05]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: 3.54, z: zp, circuitId: 'EXT_BASI', colorHex: cctToHex(4000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      createWallSconce({ x: -4.72, y: 2.15, z: -2.45, circuitId: 'EXT_FACADE', colorHex: cctToHex(3000), twoWay: true });
      createWallSconce({ x: -4.72, y: 2.15, z: 1.05, circuitId: 'EXT_FACADE', colorHex: cctToHex(3000), twoWay: true });

      // --- 4. SÂN SAU CHỮ L ĐÔNG (DÀI ĐÚNG 8,10m: z = -4.05 .. +4.05 × RỘNG THÔNG THỦY 1,86m: x = +3.62 .. +5.48) ---
      addBox(4.55, 0.01, 0.00, 1.90, 0.03, 8.10, 0x56657a); // Sàn gạch R11 sáng rõ dốc 1 chiều Nam → Bắc!
      // Tường rào Đông 1 chiều (FrontSide quay sang Tây -X, rotY=-PI/2 -> Đứng từ Nhà/Cam 1/3/4 thấy nguyên tường ốp sáng làm nền cực đẹp; xoay sang Đông tự ẩn!)
      addOneWayWall(5.52, 0, 0.00, 8.10, 2.50, -Math.PI / 2, 0x6b7c93);
      // Tường rào Nam (1 chiều quay vào Bắc -Z -> tự ẩn khi nhìn từ Nam!)
      addOneWayWall(4.55, 0, 4.06, 1.94, 2.50, Math.PI, 0x4b5c72);

      // Đáy Ban Công Đông Tầng 2 (nhô 1,15m ở cốt +3.725m — hiển thị trên drywallGroup!)
      addBox(4.15, 3.72, 0.45, 1.15, 0.16, 7.20, 0x94a3b8, 0.34, drywallGroup);
      // Mái kính cường lực 10mm (+3.15m) + Xà gồ sắt + Dải Lam chớp nhôm chữ Z (+2.50 → roofH)
      addBox(4.55, roofH, 0.00, 1.96, 0.03, 8.10, 0x38bdf8, 0.14);
      [-3.8, -2.4, -1.0, 0.4, 1.8, 3.2, 4.0].forEach((zp) => {
        addBox(4.55, roofH - 0.05, zp, 1.96, 0.055, 0.055, 0x94a3b8);
      });
      for (let yz = 2.56; yz <= roofH - 0.06; yz += 0.11) {
        addBox(5.50, yz, 0.00, 0.07, 0.028, 8.10, 0x94a3b8, 0.65);
      }

      // === 5 PHÂN KHU CHÍNH XÁC 1:1 TỪ BẮC (-4.05, 0,00m) → NAM (+4.05, 8,10m) ===
      // (1) 0,00 – 0,80m (z = -4.05 .. -3.25): Tháp Giặt + Sấy (650×800×1850) quay mặt Tây & Hố Ga HG-1 (500×500) miệng Đường Luồng!
      addBox(5.16, 0.04, -3.65, 0.65, 1.85, 0.80, 0xf1f5f9); // Tháp Giặt + Sấy trắng sắc nét
      addBox(4.82, 0.50, -3.65, 0.03, 0.44, 0.44, 0x0f172a); // Lồng máy giặt dưới (chính diện Tây!)
      addBox(4.82, 1.32, -3.65, 0.03, 0.44, 0.44, 0x0f172a); // Lồng máy sấy trên (chính diện Tây!)
      addBox(3.90, 0.04, -3.72, 0.50, 0.025, 0.50, 0xf59e0b); // Hố ga HG-1 (500×500) thẳng tắp miệng Đường Luồng D200!

      // (2) 0,85 – 2,20m (z = -3.20 .. -1.85): Ô Sân Rửa Âm -3cm (1,20 × 1,35m, KHÔNG gờ nổi, lối khô 660mm!) + Rãnh Inox sát tường Đông
      addBox(4.86, 0.03, -2.52, 1.20, 0.02, 1.35, 0x0284c7, 0.58); // Lòng sàn rửa âm -3cm
      addBox(5.43, 0.04, -2.52, 0.10, 0.025, 1.35, 0xe2e8f0);      // Rãnh Inox sát tường Đông
      addBox(5.42, 0.40, -2.80, 0.14, 0.06, 0.06, 0xe2e8f0);       // Vòi thấp 1 (+40cm)
      addBox(5.42, 0.40, -2.25, 0.14, 0.06, 0.06, 0xe2e8f0);       // Vòi thấp 2 (+40cm)

      // (3) 2,25 – 4,25m (z = -1.80 .. +0.20): Bàn Bếp Phụ ĐỦ 4 Ô dài 2,00m × sâu 0,60m (lối đi 1,26m) ngay cửa lùa D5!
      addBox(5.18, 0.04, -1.52, 0.60, 0.83, 0.55, 0x475569); // Ô 1: Chậu rửa đứng 55 (+83cm)
      addBox(5.18, 0.87, -1.52, 0.62, 0.03, 0.55, 0xe2e8f0);
      addBox(5.22, 0.90, -1.52, 0.34, 0.02, 0.36, 0x94a3b8); // Lòng chậu Inox
      addBox(5.18, 0.04, -0.97, 0.60, 0.75, 0.55, 0x334155); // Ô 2: Bếp bán CN HẠ CỐT +75cm!
      addBox(5.18, 0.79, -0.97, 0.62, 0.03, 0.55, 0x0f172a);
      addBox(5.18, 0.83, -0.97, 0.28, 0.04, 0.28, 0xf97316); // Họng bếp bán CN
      addBox(5.18, 1.65, -0.97, 0.48, 0.28, 0.56, 0xcbd5e1); // Chụp hút mùi Inox
      addBox(5.26, 1.93, -0.97, 0.18, 1.10, 0.18, 0x94a3b8); // Ống khói xuyên Lam Z
      addBox(5.18, 0.04, -0.44, 0.60, 0.83, 0.50, 0x64748b); // Ô 3: Băm chặt 50 (+83cm)
      addBox(5.18, 0.87, -0.44, 0.62, 0.03, 0.50, 0xe2e8f0);
      addBox(5.16, 0.90, -0.44, 0.38, 0.04, 0.34, 0xd97706); // Thớt gỗ băm chặt
      addBox(5.18, 0.04, 0.01, 0.60, 0.83, 0.40, 0x475569);  // Ô 4: Bếp từ đơn 40 (+83cm, cách mép S1B 10cm!)
      addBox(5.18, 0.87, 0.01, 0.62, 0.03, 0.40, 0x0f172a);

      // (4) 4,30 – 6,60m (z = +0.25 .. +2.55): VƯỜN CÂY XANH + LAM ĐỨNG WPC (2,30m) ÔM TRỌN 100% CỬA SỔ S1B!
      addBox(5.26, 0.04, 1.40, 0.45, 0.38, 2.30, 0x64748b); // Bồn cây mảnh +38cm × sâu 45cm (lối đi rộng 1,41m!)
      // Hệ Lam đứng gỗ nhựa WPC 1 chiều (FrontSide quay Tây -X) ốp sát Tường Đông — nền gỗ ấm áp phía sau cây, tự ẩn khi xoay ra Đông!
      addOneWayWall(5.50, 0.42, 1.40, 2.28, 2.08, -Math.PI / 2, 0x1e293b);
      for (let zw = 0.34; zw <= 2.48; zw += 0.15) {
        addOneWayWall(5.48, 0.42, zw, 0.075, 2.06, -Math.PI / 2, 0xc2610c);
      }
      addPlantPot(5.18, 0.42, 0.58, 0.95, 'EXT_13B_WPC');
      addPlantPot(5.18, 0.42, 1.12, 1.22, 'EXT_13B_WPC');
      addPlantPot(5.18, 0.42, 1.68, 1.12, 'EXT_13B_WPC');
      addPlantPot(5.18, 0.42, 2.22, 0.95, 'EXT_13B_WPC');
      addFloorLabel(4.24, 0.05, -0.80, 1.14, 0.36, 'LỐI ĐI BẾP', '1.260mm · 4 Ô', '#064e3b', '#10b981');
      addFloorLabel(4.26, 0.05, 1.40, 1.24, 0.38, 'VƯỜN WPC 2,3M', 'Lối đi 1,41m', '#064e3b', '#10b981');
      // Vách kính mờ 700×2100 ngăn gọn phía Nam Vườn cây che cụm bơm lọc khỏi tầm nhìn Ông Bà!
      addBox(5.12, 0.04, 2.58, 0.72, 2.10, 0.045, 0xcbd5e1, 0.46);

      // (5) 6,65 – 8,10m (z = +2.60 .. +4.05): Hộc 2 Bơm (+58) chồng 2 Cột Composite 1054 tròn (+2,08) + Bể Lọc 2 Tầng + Bậc 280!
      addBox(5.18, 0.04, 2.98, 0.60, 0.58, 0.72, 0x334155); // Hộc 2 bơm (+58cm)
      [2.80, 3.16].forEach((zc) => {
        const tank = new THREE.Mesh(
          new THREE.CylinderGeometry(0.13, 0.13, 1.46, 22),
          new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.30, metalness: 0.18 })
        );
        tank.position.set(5.18, 0.62 + 0.73, zc);
        rootGroup.add(tank);
        const valve = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.07, 0.12, 14),
          new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
        );
        valve.position.set(5.18, 0.62 + 1.48, zc);
        rootGroup.add(valve);
      });
      // Bể Lọc 2 Tầng xoay ngang (1,05×0,68×1,80m) ép góc Đông-Nam Trục A với bậc thăm 280 quay Tây!
      addBox(4.95, 0.04, 3.70, 1.05, 0.84, 0.68, 0x475569); // Tầng 1 chứa nước sạch (+88cm)
      addBox(4.56, 0.88, 3.70, 0.28, 0.03, 0.68, 0x0f172a); // Nắp bậc thăm 280
      addBox(5.10, 0.88, 3.70, 0.77, 0.92, 0.68, 0x64748b); // Tầng 2 lọc 4 lớp (+1,80m)
      addBox(5.10, 1.80, 3.70, 0.79, 0.03, 0.70, 0xdbeafe); // Nắp Inox 304 mở lật

      // 04 Đèn Sân Sau (L13a 3 đèn 4K + L13b 1 đèn tường 3K)
      createWallSconce({ x: 5.42, y: 2.20, z: -2.52, circuitId: 'EXT_13A_WASH', colorHex: cctToHex(4000) });
      createFixtureLight({ x: 4.82, y: roofH - 0.06, z: -0.80, circuitId: 'EXT_13A_COOK', colorHex: cctToHex(4000), watt: 12, beamDeg: 36, fixtureKind: 'surface' });
      createWallSconce({ x: 5.42, y: 2.20, z: 3.15, circuitId: 'EXT_13A_FILT', colorHex: cctToHex(4000) });
      createWallSconce({ x: 5.38, y: 2.25, z: 1.40, circuitId: 'EXT_13B_WPC', colorHex: cctToHex(3000) });

      createHeatmapPatch(4.80, 0.06, -2.52, 1.05, 290, 'EXT_13A_WASH');
      createHeatmapPatch(4.90, 0.90, -0.80, 1.05, 420, 'EXT_13A_COOK');
      createHeatmapPatch(4.70, 0.06, 1.40, 1.15, 115, 'EXT_13B_WPC');
      createHeatmapPatch(-0.5, 0.06, -3.60, 1.65, 195, 'EXT_ALLEY');

      labelAnchors = [
        { pos: new THREE.Vector3(-1.10, 2.55, -3.60), text: 'Đường Luồng Bắc 0,9m (L3A)', cls: 'sky', cams: ['iso', 'top', 'alley', 'facade'] },
        { pos: new THREE.Vector3(-5.85, 3.25, 0.45), text: 'Mặt Tiền & Hiên Basi (L4A/4B)', cls: 'amber', cams: ['top', 'facade'] },
        { pos: new THREE.Vector3(4.95, 2.45, -3.15), text: 'Giặt/HG-1 & Ô Rửa -3cm (L13a-1)', cls: 'sky', cams: ['iso', 'top', 'kitchen', 'alley'] },
        { pos: new THREE.Vector3(4.82, roofH + 0.05, -0.95), text: !altOptionActive ? 'Bếp Phụ 4 Ô · Xà Gồ +3.15m (L13a-2)' : 'PA Nâng Mái +3.72m Đáy BC', cls: 'rose', cams: ['iso', 'top', 'kitchen'] },
        { pos: new THREE.Vector3(4.85, 2.25, 1.40), text: 'Vườn WPC 2,3m View S1B (L13b 3K)', cls: 'emerald', cams: ['iso', 'top', 'garden'] },
        { pos: new THREE.Vector3(4.95, 2.35, 3.55), text: '2 Composite 1054 & Bể Lọc (L13a-4)', cls: 'purple', cams: ['iso', 'top'] }
      ];
    }

    // ==================== ZONE 3: TẦNG 2 MASTER PA 1C-1 (NÂNG CẤP 3000K + DIMMER + GẦM GIƯỜNG) ====================
    function buildZoneT2Master() {
      const { w, d, h } = ZONE_CONFIGS.T2_MASTER.dims;
      buildRoomShell(w, d, h);
      const mx = -0.45;

      // Tường Tây & Logia + Cây xanh rọi 3000K xuyên kính!
      addBox(mx - 1.72, 0, -3.45, 0.14, h, 0.40, 0x334155);
      addBox(mx - 1.72, 0, -0.74, 0.14, h, 0.35, 0x334155);
      addBox(mx - 1.72, 0, -2.10, 0.06, 2.55, 2.40, 0x38bdf8, 0.24);
      addBox(mx - 2.32, 0.01, -2.15, 1.18, 0.04, 3.00, 0x334155);
      addBox(mx - 2.90, 0, -2.15, 0.06, 1.10, 3.00, 0x38bdf8, 0.30);
      addPlantPot(mx - 2.45, 0.05, -2.85, 0.95, 'M_LOGIA');
      addPlantPot(mx - 2.45, 0.05, -1.35, 0.95, 'M_LOGIA');
      [-3.05, -2.10, -1.15].forEach((zp) => {
        createFixtureLight({ x: mx - 2.32, y: h - 0.12, z: zp, circuitId: 'M_LOGIA', colorHex: cctToHex(3000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });

      // Tường Đông Master
      addBox(mx + 1.72, 0, -3.18, 0.06, 2.60, 0.75, 0x38bdf8, 0.28);
      addBox(mx + 1.72, 0, -0.05, 0.08, 2.35, 0.88, 0x78350f, 0.55);
      addBox(mx + 1.72, 0, 1.25, 0.14, h, 1.65, 0x334155);

      // Khu Ngủ Bắc + Vành bo dầm D3.8 +2.92m
      addBox(mx, 0, -3.56, 3.36, 2.85, 0.10, 0x78350f);
      addBox(mx, 0.12, -2.42, 2.00, 0.32, 2.15, 0x475569); // Giường gầm thoáng 12cm
      addBox(mx, 0.44, -2.40, 1.86, 0.12, 2.02, 0xe2e8f0);
      addBox(mx - 0.48, 0.56, -3.16, 0.68, 0.14, 0.42, 0xf8fafc);
      addBox(mx + 0.48, 0.56, -3.16, 0.68, 0.14, 0.42, 0xf8fafc);
      addBox(mx, 0.57, -1.66, 1.88, 0.04, 0.48, 0xea580c);
      addBox(mx - 1.32, 0.32, -3.32, 0.54, 0.24, 0.42, 0x451a03);
      addBox(mx + 1.32, 0.32, -3.32, 0.54, 0.24, 0.42, 0x451a03);

      // M_BED24V: LED Gầm Giường 3 Cạnh + Hắt Sau Vách Đầu Giường (2700K Chạm Dimmer 24V!)
      createCoveStrip({ x: mx, y: 0.08, z: -1.36, w: 1.92, d: 0.06, circuitId: 'M_BED24V', colorHex: cctToHex(2700), intensity: 0.26 });
      createCoveStrip({ x: mx - 0.98, y: 0.08, z: -2.40, w: 0.06, d: 2.02, circuitId: 'M_BED24V', colorHex: cctToHex(2700), intensity: 0.22 });
      createCoveStrip({ x: mx + 0.98, y: 0.08, z: -2.40, w: 0.06, d: 2.02, circuitId: 'M_BED24V', colorHex: cctToHex(2700), intensity: 0.22 });
      createCoveStrip({ x: mx, y: 1.28, z: -3.48, w: 3.10, d: 0.05, circuitId: 'M_BED24V', colorHex: cctToHex(2700), intensity: 0.26 });

      // Tủ #3
      addBox(mx + 1.98, 0, -1.75, 0.58, 2.95, 2.00, 0x78350f, 0.86);
      createCoveStrip({ x: mx + 1.68, y: 2.35, z: -1.75, w: 0.05, d: 1.82, circuitId: 'M19', colorHex: cctToHex(3000) });

      // Lớp Thạch Cao Bo Dầm Bắc 550mm + Hộp Nguồn/Dimmer 24V (Hộp Ngủ 2,55×2,20m + 02 Cửa gió thật SAG/RAG 150×1000)
      addBox(mx, h - 0.16, -3.35, 3.44, 0.16, 0.55, 0x475569, 0.52, drywallGroup);
      addDrywallFramingSlab(mx, h - 0.16, 0.55, 3.44, 3.15, 0x38bdf8);
      addDrywallPSUBox(mx + 1.12, h - 0.10, -0.35, 'Lỗ thăm ĐH: Nguồn + Dimmer M14');
      addFourSidedCoffer(mx + 0.10, h, -2.08, 2.55, 2.20, 'M14', cctToHex(3000));
      createCoveStrip({ x: mx - 1.58, y: h - 0.14, z: -2.20, w: 0.10, d: 2.35, circuitId: 'M14', colorHex: cctToHex(3000) });
      addLinearACSlot(mx - 0.98, h, -2.05, 0.15, 1.00); // BED_SAG_W 150×1000 (CĐ-16 thật)
      addLinearACSlot(mx + 1.48, h, -2.05, 0.15, 1.00); // BED_RAG_E 150×1000 (CĐ-16 thật)

      // CT1 + CT2 (né 2 đầu RAG 150×1000!)
      [mx - 0.75, mx + 0.75].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.16, z: -3.16, circuitId: 'M_CT1', colorHex: cctToHex(4000), watt: 8, baseTiltDeg: 15, baseYawDeg: 180, beamDeg: 24, fixtureKind: 'spot' });
      });
      [-2.82, -1.28].forEach((zp) => {
        createFixtureLight({ x: mx + 1.48, y: h - 0.10, z: zp, circuitId: 'M_CT2', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });

      const glareMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.0, depthWrite: false });
      glareWarningMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 0.12, 28), glareMat);
      glareWarningMesh.position.set(mx, 0.68, -2.75);
      rootGroup.add(glareWarningMesh);

      // CT3 Mini Φ45 Đuôi Giường: ĐÃ ĐỔI 3000K!
      if (!altOptionActive) {
        [mx - 0.075, mx + 0.075].forEach((xp) => {
          createFixtureLight({ x: xp, y: h, z: -1.16, circuitId: 'M_CT3', colorHex: cctToHex(3000), watt: 6, beamDeg: 24, cutoutMm: 45, fixtureKind: 'mini45' });
        });
      } else {
        [mx - 0.12, mx + 0.12].forEach((xp) => {
          createFixtureLight({ x: xp, y: h, z: -2.45, circuitId: 'M_CT3', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, cutoutMm: 75, fixtureKind: 'dl65' });
        });
      }

      // PA 1C-1 CHUẨN 1:1 KT-2.08: Mỏ tường gạch Trục B (600×250mm) + Vách Tủ 1,69m×0,55m từ đầu mỏ tường + Lối đi Đông 1,15m!
      addBox(mx - 1.42, 0, -0.73, 0.60, h, 0.25, 0x475569); // Mỏ tường gạch 600×250mm Trục B
      const xCab = mx - 0.275; // từ mx-1.12 đến mx+0.57 (1.69m) -> chừa lối Đông 1.15m!
      addBox(xCab, 0, -0.58, 1.69, 2.92, 0.55, 0x334155);
      addBox(xCab, 1.05, -0.87, 1.18, 1.15, 0.04, 0xd97706);
      createCoveStrip({ x: xCab, y: 1.66, z: -0.88, w: 1.22, d: 0.05, circuitId: 'M19', colorHex: cctToHex(3000) });
      createCoveStrip({ x: xCab, y: 2.35, z: -0.29, w: 1.54, d: 0.05, circuitId: 'M19', colorHex: cctToHex(3000) });

      // Khu Thay Đồ PA 1C-1 KT-2.08 + CĐ-16: Vòm Ø1.2m CHÍNH TÂM + 02 Cửa gió thật SAG/RAG 150×800 + ĐỦ 07 BÓNG NÉ ĐH!
      const xDome = mx;
      addBox(xDome, 0, 0.72, 1.05, 0.74, 0.50, 0x0f172a);
      addBox(xDome, 0.74, 0.72, 1.05, 0.10, 0.50, 0x38bdf8, 0.42);
      createCoveStrip({ x: xDome, y: 0.76, z: 0.72, w: 0.88, d: 0.34, circuitId: 'M19', colorHex: cctToHex(3000) });
      addBarrisolMoonDome(xDome, h - 0.01, 0.72, 0.60, 'M17', cctToHex(3500));
      addLinearACSlot(mx - 1.18, h - 0.16, 0.68, 0.15, 0.80); // WIC_SAG_W 150×800 (CĐ-16 thật)
      addLinearACSlot(mx + 1.08, h - 0.16, 0.68, 0.15, 0.80); // WIC_RAG_E 150×800 (CĐ-16 thật)
      // L17 (02 bóng OSRAM 65°): Lối Đông-Bắc (hàng Bắc Y=3590 · đầu RAG né 194mm) + Cửa O1 (ngang tâm Vòm Y=4340 · Đông RAG 285mm)
      createFixtureLight({ x: mx + 1.08, y: h - 0.16, z: 0.02, circuitId: 'M17', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createFixtureLight({ x: mx + 1.44, y: h - 0.16, z: 0.72, circuitId: 'M17', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      addBox(mx - 1.12, 0, 1.78, 1.16, 2.90, 0.58, 0x78350f, 0.88);
      addBox(mx + 1.12, 0, 1.78, 1.16, 2.90, 0.58, 0x78350f, 0.88);
      addBox(mx - 1.47, 0.68, 0.48, 0.50, 0.10, 1.95, 0x451a03); // Bàn phấn Hốc Tây 600mm dọc Cửa sổ O2
      createCoveStrip({ x: mx - 1.12, y: 2.35, z: 1.48, w: 1.00, d: 0.05, circuitId: 'M19', colorHex: cctToHex(3000) });
      createCoveStrip({ x: mx + 1.12, y: 2.35, z: 1.48, w: 1.00, d: 0.05, circuitId: 'M19', colorHex: cctToHex(3000) });

      // L18 (05 bóng — Lưới thẳng 3 hàng × 3 trục: Hàng Bắc Tây 525 & Giữa 1720 + Hàng Nam Tủ #1/#2 thẳng SAG/RAG + Bàn phấn Tây ngang tâm Vòm -> ĐỦ 07 BÓNG THAY ĐỒ!)
      [mx - 1.18, mx].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.16, z: 0.02, circuitId: 'M18', colorHex: cctToHex(4000), watt: 10, baseTiltDeg: 18, baseYawDeg: 180, beamDeg: 36, fixtureKind: 'spot' });
      });
      [mx - 1.18, mx + 1.08].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.12, z: 1.32, circuitId: 'M18', colorHex: cctToHex(4000), watt: 10, baseTiltDeg: 18, baseYawDeg: 0, beamDeg: 36, fixtureKind: 'spot' });
      });
      createFixtureLight({ x: mx - 1.44, y: h - 0.12, z: 0.72, circuitId: 'M18', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      // WC Master + LED Gầm tủ 3K
      const wcH = 2.40;
      addBox(mx, 0, 3.28, 1.28, 0.82, 0.52, 0x475569);
      createCoveStrip({ x: mx, y: 1.55, z: 3.53, w: 1.20, d: 0.05, circuitId: 'M20', colorHex: cctToHex(4000) });
      createCoveStrip({ x: mx, y: 0.25, z: 3.04, w: 1.18, d: 0.06, circuitId: 'M_BED24V', colorHex: cctToHex(3000), intensity: 0.24 });
      createFixtureLight({ x: mx, y: wcH, z: 2.66, circuitId: 'M20', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' }); // Bóng thứ 4 cửa vào WC Master (360mm)
      createFixtureLight({ x: mx, y: wcH, z: 3.17, circuitId: 'M20', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createFixtureLight({ x: mx - 1.18, y: wcH, z: 3.05, circuitId: 'M20', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });
      createFixtureLight({ x: mx + 1.15, y: wcH, z: 3.18, circuitId: 'M20', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });

      // Pantry D7A (+3.00m)
      const px = 2.55, pz = -2.25;
      addBox(px, 0, pz - 0.84, 1.80, 2.65, 0.06, 0x38bdf8, 0.32);
      addBox(px - 0.62, 0, pz + 0.05, 0.55, 0.88, 1.45, 0x78350f);
      addDrywallFramingSlab(px, 3.00, pz, 1.85, 1.70, 0x10b981);
      createFixtureLight({ x: px, y: 3.00, z: pz, circuitId: 'M_PANTRY', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      [0.05, 1.25].forEach((zp) => {
        createFixtureLight({ x: 2.35, y: h - 0.13, z: zp, circuitId: 'M_PANTRY', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });

      createHeatmapPatch(mx, 0.48, -1.16, 0.78, 130, 'M_CT3');
      createHeatmapPatch(xDome, 0.85, 0.72, 1.00, 440, 'M17');
      createHeatmapPatch(px, 0.90, pz, 0.80, 380, 'M_PANTRY');

      labelAnchors = [
        { pos: new THREE.Vector3(mx, 0.35, -1.55), text: 'LED Gầm & Đầu Giường 2700K (Chạm Dimmer 24V)', cls: 'amber' },
        { pos: new THREE.Vector3(mx, 2.85, -1.16), text: !altOptionActive ? 'CT3 Mini Φ45 Đuôi Giường (ĐÃ ĐỔI 3000K!)' : '⚠️ Lỗi Cũ: Đèn Giữa Giường 4K', cls: !altOptionActive ? 'emerald' : 'rose' },
        { pos: new THREE.Vector3(xCab, 1.95, -0.86), text: 'Vách Tủ 1,69m (KT-2.08): LED Hốc Tranh 3K · Lối 1,15m', cls: 'amber' },
        { pos: new THREE.Vector3(mx - 2.35, 1.25, -2.10), text: 'Logia: Rọi Cây 3000K Xuyên Kính', cls: 'emerald' },
        { pos: new THREE.Vector3(mx + 1.12, 2.75, -0.35), text: 'Lỗ Thăm ĐH: Đặt Nguồn + Dimmer M14', cls: 'sky' }
      ];
    }

    // ==================== ZONE 4: TẦNG 3 (P.THỜ + P.LÀM VIỆC 5K/3K + D7A) ====================
    function buildZoneT3() {
      const { w, d, h } = ZONE_CONFIGS.T3_ALTAR_WORK.dims;
      buildRoomShell(w, d, h);

      addBox(1.55, 0, -2.15, 0.16, h, 3.70, 0x334155);
      addBox(1.55, 0, 2.25, 0.16, h, 3.20, 0x334155);
      addBox(-0.95, h - 0.05, -0.25, 4.95, 0.06, 0.06, 0xef4444, 1, drywallGroup);
      if (!altOptionActive) addBox(-0.95, 0, -0.25, 3.20, 2.55, 0.07, 0x38bdf8, 0.30);
      else {
        addBox(-2.85, 0, -0.25, 0.80, 2.55, 0.07, 0x38bdf8, 0.34);
        addBox(0.95, 0, -0.25, 0.80, 2.55, 0.07, 0x38bdf8, 0.34);
      }

      // Phòng Thờ PA1 + Vách W7 Trúc Chỉ
      addBox(1.42, 0, -2.15, 0.08, 2.95, 2.85, 0xd6cfc2);
      createCoveStrip({ x: 1.37, y: 2.92, z: -2.15, w: 0.05, d: 2.78, circuitId: 'W16_W7', colorHex: cctToHex(2700), intensity: 0.32 });
      const tcMat = new THREE.MeshBasicMaterial({ color: 0xffb84d, transparent: true, opacity: 0.95 });
      const tcPanel = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.44, 1.12), tcMat);
      tcPanel.position.set(1.36, 1.98, -2.15);
      rootGroup.add(tcPanel);
      const tcGlowMat = new THREE.MeshBasicMaterial({ color: 0xffa726, transparent: true, opacity: 0.30, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
      const tcGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.68), tcGlowMat);
      tcGlow.rotation.y = -Math.PI / 2;
      tcGlow.position.set(1.32, 1.98, -2.15);
      rootGroup.add(tcGlow);
      const tcLight = new THREE.PointLight(0xffab40, 0.55, 3.8, 1.5);
      tcLight.position.set(1.15, 1.95, -2.15);
      rootGroup.add(tcLight);
      coveStrips.push({ mesh: tcPanel, mat: tcMat, glowMesh: tcGlow, glowMat: tcGlowMat, light: tcLight, circuitId: 'W16_W7', colorHex: 0xffab40, baseIntensity: 0.55, baseGlowOpacity: 0.30 });

      addBox(0.95, 0, -2.15, 0.82, 1.27, 1.77, 0x5c2e14);
      addFourSidedCoffer(-0.95, h, -2.15, 2.26, 1.80, 'W16_W7', cctToHex(3000));
      addDrywallPSUBox(-2.10, h - 0.04, -2.15, 'Nguồn + Dimmer L15');
      createAltarLantern({ x: -0.95, y: h, z: -2.15, circuitId: 'W16_W7', colorHex: cctToHex(2700) });

      [-2.37, -0.95, 0.47].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.15, z: -3.45, circuitId: 'W14A', colorHex: cctToHex(3000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
        createFixtureLight({ x: xp, y: h - 0.15, z: -0.85, circuitId: 'W14B', colorHex: cctToHex(3000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      createFixtureLight({ x: -2.37, y: h - 0.15, z: -2.15, circuitId: 'W14A', colorHex: cctToHex(3000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createFixtureLight({ x: 0.47, y: h - 0.15, z: -2.15, circuitId: 'W14B', colorHex: cctToHex(3000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      // Phòng Làm Việc Đôi
      addDrywallFramingSlab(-1.20, h - 0.02, 1.85, 5.20, 3.85, 0x38bdf8);
      addBox(-3.35, 0, 0.72, 0.65, 0.75, 1.48, 0x92400e);
      addBox(-3.35, 0, 2.58, 0.65, 0.75, 1.48, 0x92400e);
      addBox(-1.20, 0, 3.60, 2.44, 2.95, 0.50, 0x78350f); // Tủ sách
      addBox(1.05, 0, 1.75, 0.68, 0.45, 1.62, 0x475569);
      // S2_LED3K: LED Kệ tủ sách 3 tầng (3000K Dimmer) + Đèn bàn làm khuya 3000K!
      [1.25, 1.85, 2.45].forEach((yk) => {
        createCoveStrip({ x: -1.20, y: yk, z: 3.33, w: 2.25, d: 0.05, circuitId: 'S2_LED3K', colorHex: cctToHex(3000), intensity: 0.24 });
      });
      createCoveStrip({ x: -3.45, y: 1.20, z: 0.72, w: 0.14, d: 0.55, circuitId: 'S2_LED3K', colorHex: cctToHex(3000), intensity: 0.30 });
      createCoveStrip({ x: -3.45, y: 1.20, z: 2.58, w: 0.14, d: 0.55, circuitId: 'S2_LED3K', colorHex: cctToHex(3000), intensity: 0.30 });

      // PA T3-A 100% STRAIGHT 3-ROW EQUAL-STEP GRID (3 rows z=0.25 / 1.625 / 3.00; North 3 equal; South 4 equal!)
      [0.25, 1.625, 3.00].forEach((zp) => {
        createFixtureLight({ x: -3.15, y: h - 0.02, z: zp, circuitId: 'S1', colorHex: cctToHex(5000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      [[-1.20, 0.25], [0.75, 0.25], [0.75, 1.625], [0.75, 3.00]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.02, z: zp, circuitId: 'S3', colorHex: cctToHex(5000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      [-1.85, -0.55].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.02, z: 3.00, circuitId: 'S2', colorHex: cctToHex(5000), watt: 8, baseTiltDeg: 24, baseYawDeg: 0, beamDeg: 24, fixtureKind: 'spot' });
      });

      // Window Seat D7A
      const rx = 2.75, rz = -2.25;
      addBox(rx, 0, rz - 0.86, 1.80, 2.65, 0.06, 0x38bdf8, 0.30);
      addBox(rx, 0, rz - 0.45, 1.75, 0.46, 0.65, 0x92400e);
      addDrywallFramingSlab(rx, 3.00, rz, 1.85, 1.75, 0xa855f7);
      createFixtureLight({ x: rx, y: 3.00, z: rz, circuitId: 'D7A_READ', colorHex: cctToHex(3000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      [0.35, 1.85].forEach((zp) => {
        createFixtureLight({ x: 2.65, y: h - 0.12, z: zp, circuitId: 'D7A_READ', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });

      createHeatmapPatch(0.75, 1.29, -2.15, 0.95, 310, 'W16_W7');
      createHeatmapPatch(-3.20, 0.77, 1.65, 1.25, 530, 'S1');
      createHeatmapPatch(rx, 0.58, rz - 0.35, 0.78, 240, 'D7A_READ');

      labelAnchors = [
        { pos: new THREE.Vector3(0.45, 2.55, -2.45), text: 'P.Thờ PA1+W7: 8 Bóng 3K + Dimmer L15', cls: 'amber' },
        { pos: new THREE.Vector3(-3.05, 1.45, 1.65), text: 'P.LV: 5000K Ngày / Đèn Bàn 3K Làm Khuya', cls: 'sky' },
        { pos: new THREE.Vector3(-1.15, 2.15, 3.45), text: 'Tủ Sách: 2 Spot 24° + LED Kệ 3K (Zoom Studio)', cls: 'emerald' },
        { pos: new THREE.Vector3(rx, 2.55, rz), text: 'Window Seat D7A (+3.0m · 3000K)', cls: 'purple' }
      ];
    }

    // ==================== ZONE 5: P.NGỦ A-B (ÔNG BÀ / PN2 / PN4) ====================
    function buildZoneBedAB() {
      const { w, d, h } = ZONE_CONFIGS.BED_AB.dims;
      buildRoomShell(w, d, h);

      addBox(1.20, 0, 0.10, 0.06, 2.55, 2.92, 0x38bdf8, 0.24);
      addBox(1.78, 0.01, 0.10, 1.15, 0.04, 3.60, 0x334155);
      addPlantPot(1.92, 0.05, -0.75, 0.95, 'AB_BALC');
      addPlantPot(1.92, 0.05, 0.95, 1.05, 'AB_BALC');

      addBox(-0.08, 0, -1.96, 1.50, 2.90, 0.58, 0x78350f, 0.88);
      addBox(-0.25, 0, 2.24, 2.75, 2.65, 0.10, 0x78350f);
      addBox(-0.25, 0.12, 1.20, 1.80, 0.32, 2.00, 0x475569);
      addBox(-0.25, 0.44, 1.17, 1.68, 0.12, 1.88, 0xe2e8f0);
      addBox(-0.65, 0.56, 1.86, 0.58, 0.14, 0.38, 0xf8fafc);
      addBox(0.15, 0.56, 1.86, 0.58, 0.14, 0.38, 0xf8fafc);
      addBox(-0.25, 0.57, 0.52, 1.70, 0.04, 0.46, 0xd97706);

      // LED Gầm giường cảm biến 2700K (an toàn Ông Bà đi đêm!)
      createCoveStrip({ x: -0.25, y: 0.08, z: 0.22, w: 1.74, d: 0.06, circuitId: 'AB_BED24V', colorHex: cctToHex(2700), intensity: 0.28 });
      createCoveStrip({ x: -1.14, y: 0.08, z: 1.20, w: 0.06, d: 1.92, circuitId: 'AB_BED24V', colorHex: cctToHex(2700), intensity: 0.24 });
      createCoveStrip({ x: 0.64, y: 0.08, z: 1.20, w: 0.06, d: 1.92, circuitId: 'AB_BED24V', colorHex: cctToHex(2700), intensity: 0.24 });

      const glareMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.0, depthWrite: false });
      glareWarningMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.82, 0.12, 28), glareMat);
      glareWarningMesh.position.set(-0.25, 0.68, 1.55);
      rootGroup.add(glareWarningMesh);

      addFourSidedCoffer(-0.25, h, 0.25, 2.04, 3.14, 'AB_COVE', cctToHex(3000));
      addDrywallPSUBox(-1.20, h - 0.04, 0.25, 'Nguồn + Dimmer 24V');
      createCoveStrip({ x: 1.05, y: h - 0.08, z: 0.10, w: 0.10, d: 2.95, circuitId: 'AB_COVE', colorHex: cctToHex(3000) });

      [-1.12, 0.62].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.10, z: 1.92, circuitId: 'AB_CT1', colorHex: cctToHex(4000), watt: 8, baseTiltDeg: 15, baseYawDeg: 0, beamDeg: 24, fixtureKind: 'spot' });
      });
      [[-1.12, -1.10], [0.62, -1.10], [-1.12, 0.25], [0.62, 0.25], [0.88, -1.92]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.10, z: zp, circuitId: 'AB_CT2', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });

      if (!altOptionActive) {
        [-0.325, -0.175].forEach((xp) => {
          createFixtureLight({ x: xp, y: h, z: 0.00, circuitId: 'AB_CT3', colorHex: cctToHex(3000), watt: 6, beamDeg: 24, cutoutMm: 45, fixtureKind: 'mini45' });
        });
      } else {
        [-0.50, -0.25, 0.00].forEach((xp) => {
          createFixtureLight({ x: xp, y: h, z: 1.15, circuitId: 'AB_CT3', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, cutoutMm: 75, fixtureKind: 'dl65' });
        });
      }
      [-0.85, 0.95].forEach((zp) => {
        createFixtureLight({ x: 1.78, y: h - 0.12, z: zp, circuitId: 'AB_BALC', colorHex: cctToHex(3000), watt: 10, beamDeg: 36, fixtureKind: 'surface' });
      });

      createHeatmapPatch(-0.25, 0.02, 0.00, 0.72, 130, 'AB_CT3');
      createHeatmapPatch(-0.15, 0.02, -1.15, 0.95, 340, 'AB_CT2');

      labelAnchors = [
        { pos: new THREE.Vector3(-0.25, 0.35, 0.22), text: 'LED Gầm Giường 2700K Cảm Biến (An Toàn Ông Bà!)', cls: 'amber' },
        { pos: new THREE.Vector3(-0.25, 2.85, -0.05), text: !altOptionActive ? 'CT3 Mini Φ45 Đuôi Giường (ĐÃ ĐỔI 3000K!)' : '⚠️ Lỗi Cũ: Đèn Giữa Giường 4K', cls: !altOptionActive ? 'emerald' : 'rose' },
        { pos: new THREE.Vector3(1.85, 1.35, 0.20), text: 'Cây Ban Công / Vườn L13b (3K Xuyên Kính)', cls: 'sky' }
      ];
    }

    // ==================== ZONE 6: P.NGỦ B-D (PN1 / PN3) ====================
    function buildZoneBedBD() {
      const { w, d, h } = ZONE_CONFIGS.BED_BD.dims;
      buildRoomShell(w, d, h);

      addBox(1.65, 0, -0.02, 0.06, 2.55, 2.04, 0x38bdf8, 0.24);
      addBox(2.24, 0.01, -0.02, 1.15, 0.04, 2.65, 0x334155);
      addPlantPot(2.35, 0.05, -0.65, 0.85, 'BD_BALC');

      addBox(0.25, 0, -1.72, 2.75, 2.65, 0.10, 0x78350f);
      addBox(0.25, 0.12, -0.68, 1.80, 0.32, 2.00, 0x475569);
      addBox(0.25, 0.44, -0.65, 1.68, 0.12, 1.88, 0xe2e8f0);
      addBox(0.05, 0, 1.42, 3.15, 2.90, 0.56, 0x78350f, 0.88);
      addBox(-2.25, 0, -0.35, 0.58, 0.75, 1.95, 0x92400e); // Bàn học Tây

      createCoveStrip({ x: 0.25, y: 0.08, z: 0.30, w: 1.74, d: 0.06, circuitId: 'BD_BED24V', colorHex: cctToHex(2700), intensity: 0.26 });
      createCoveStrip({ x: -0.64, y: 0.08, z: -0.68, w: 0.06, d: 1.92, circuitId: 'BD_BED24V', colorHex: cctToHex(2700), intensity: 0.22 });
      createCoveStrip({ x: 1.14, y: 0.08, z: -0.68, w: 0.06, d: 1.92, circuitId: 'BD_BED24V', colorHex: cctToHex(2700), intensity: 0.22 });

      const glareMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.0, depthWrite: false });
      glareWarningMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.82, 0.12, 28), glareMat);
      glareWarningMesh.position.set(0.25, 0.68, -1.05);
      rootGroup.add(glareWarningMesh);

      addFourSidedCoffer(0.18, h, -0.32, 2.99, 2.05, 'BD_COVE', cctToHex(3000));
      addDrywallPSUBox(-1.25, h - 0.04, -0.32, 'Nguồn + Dimmer 24V');
      createCoveStrip({ x: 1.50, y: h - 0.08, z: -0.02, w: 0.10, d: 2.15, circuitId: 'BD_COVE', colorHex: cctToHex(3000) });

      [-0.95, 1.35].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.10, z: -1.38, circuitId: 'BD_CT1', colorHex: cctToHex(4000), watt: 8, baseTiltDeg: 15, baseYawDeg: 180, beamDeg: 24, fixtureKind: 'spot' });
      });
      [[-1.15, 0.82], [0.18, 0.82], [1.42, 0.82], [-1.95, -0.82], [-1.95, 0.18]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.10, z: zp, circuitId: 'BD_CT2', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });

      if (!altOptionActive) {
        [0.175, 0.325].forEach((xp) => {
          createFixtureLight({ x: xp, y: h, z: 0.52, circuitId: 'BD_CT3', colorHex: cctToHex(3000), watt: 6, beamDeg: 24, cutoutMm: 45, fixtureKind: 'mini45' });
        });
      } else {
        addBox(-2.05, h - 0.09, -0.32, 0.06, 0.03, 2.05, 0x020617);
        [0.12, 0.38].forEach((xp) => {
          createFixtureLight({ x: xp, y: h, z: -0.65, circuitId: 'BD_CT3', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, cutoutMm: 75, fixtureKind: 'dl65' });
        });
      }
      createFixtureLight({ x: 2.24, y: h - 0.12, z: -0.02, circuitId: 'BD_BALC', colorHex: cctToHex(3000), watt: 10, beamDeg: 36, fixtureKind: 'surface' });

      createHeatmapPatch(0.25, 0.02, 0.52, 0.72, 128, 'BD_CT3');
      createHeatmapPatch(-2.10, 0.76, -0.35, 0.88, 390, 'BD_CT2');

      labelAnchors = [
        { pos: new THREE.Vector3(0.25, 2.85, 0.55), text: !altOptionActive ? 'CT3 Mini Φ45 Đuôi Giường (ĐÃ ĐỔI 3000K!)' : '⚠️ Lỗi Cũ: Ray + Đèn Giữa Giường', cls: !altOptionActive ? 'emerald' : 'rose' },
        { pos: new THREE.Vector3(0.25, 0.35, 0.32), text: 'LED Gầm Giường 2700K Chạm Dimmer 24V', cls: 'amber' },
        { pos: new THREE.Vector3(-2.10, 1.55, -0.35), text: 'Bàn Học Tây: 65° 4000K Chống Cận', cls: 'sky' }
      ];
    }

    // ==================== ZONE 7: TẦNG TUM BASI & 4 WC CHUẨN 4 LỚP ====================
    function buildZoneTumWC() {
      const { w, d, h } = ZONE_CONFIGS.TUM_WC.dims;
      buildRoomShell(w, d, h);

      addBox(1.40, 0, 0, 0.18, h, d - 0.2, 0x475569);

      // A. TẦNG TUM
      addBox(-1.70, 0, 0.10, 3.05, h, 0.14, 0x334155);
      addBox(-3.20, 0, 1.50, 0.14, h, 2.80, 0x334155);
      addBox(-0.20, 0, 1.50, 0.14, h, 2.80, 0x334155);
      addFourSidedCoffer(-1.70, h, 0.65, 2.45, 0.72, 'TUM_IN', cctToHex(3000));
      [-2.65, -2.02, -1.38, -0.75].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.12, z: 0.65, circuitId: 'TUM_IN', colorHex: cctToHex(4000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      addBox(-0.75, 0, 2.35, 0.65, 1.85, 0.45, 0x1e293b);
      [[-2.45, 1.65], [-1.35, 1.65], [-2.45, 2.45]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.12, z: zp, circuitId: 'TUM_IN', colorHex: cctToHex(4000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });

      const basiMat = new THREE.MeshStandardMaterial({ color: 0x7c5c43, roughness: 0.45, metalness: 0.35 });
      for (let zb = -2.95; zb <= -0.15; zb += 0.24) {
        const s = new THREE.Mesh(new THREE.BoxGeometry(6.35, 0.035, 0.11), basiMat);
        s.position.set(-2.05, h - 0.04, zb);
        rootGroup.add(s);
      }
      addBox(-2.10, 0, -1.65, 1.85, 0.76, 0.90, 0x78350f);
      addPlantPot(-4.35, 0.05, 0.45, 1.15, 'TUM_BBQ');
      addPlantPot(-4.35, 0.05, -2.15, 1.1, 'TUM_BBQ');
      addBox(0.65, 0, 1.55, 0.75, 1.10, 1.65, 0x64748b);

      [-0.85, 0.75, 2.35].forEach((zp) => {
        createFixtureLight({ x: -4.25, y: h - 0.06, z: zp, circuitId: 'TUM_BBQ', colorHex: cctToHex(3000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      [-3.75, -2.55, -1.35, -0.15, 0.90].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.06, z: -0.95, circuitId: 'TUM_BBQ', colorHex: cctToHex(3000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      [-1.35, -0.15, 0.90].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.06, z: -2.45, circuitId: 'TUM_BBQ', colorHex: cctToHex(3000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      [[0.25, 0.55], [0.95, 0.55], [0.25, 2.35], [0.95, 2.35]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.06, z: zp, circuitId: 'TUM_DRY', colorHex: cctToHex(4000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });

      // B. WC 4 LỚP CHUẨN @thietkechieusang
      const wcH = 2.40;
      addDrywallFramingSlab(3.45, wcH, 0.0, 3.60, 4.40, 0x0ea5e9);
      addBox(1.98, 0.26, -0.65, 0.58, 0.58, 1.95, 0x475569); // Tủ Lavabo treo hở gầm 26cm!
      addBox(1.70, 1.05, -0.65, 0.05, 1.05, 1.85, 0x38bdf8, 0.45); // Gương soi
      // Lớp 3: Đèn tuyến tính 2 bên & viền gương 4000K CRI>=90
      createCoveStrip({ x: 1.74, y: 1.58, z: -1.55, w: 0.04, d: 1.00, circuitId: 'WC_MIRROR', colorHex: cctToHex(4000), intensity: 0.30, isVertical: true });
      createCoveStrip({ x: 1.74, y: 1.58, z: 0.25, w: 0.04, d: 1.00, circuitId: 'WC_MIRROR', colorHex: cctToHex(4000), intensity: 0.30, isVertical: true });
      // Lớp 4+5: LED Gầm Tủ Lavabo 3000K + Hốc Tắm 3000K (Tắm Chill Spa & Đi WC 2h sáng!)
      createCoveStrip({ x: 2.02, y: 0.24, z: -0.65, w: 0.45, d: 1.88, circuitId: 'WC_NIGHT3K', colorHex: cctToHex(3000), intensity: 0.34 });
      createCoveStrip({ x: 4.95, y: 1.35, z: -1.65, w: 0.06, d: 0.85, circuitId: 'WC_NIGHT3K', colorHex: cctToHex(3000), intensity: 0.24 });

      addBox(4.35, 0, -0.95, 1.45, 2.15, 0.04, 0x38bdf8, 0.28);
      addBox(4.45, 0, -1.75, 0.95, 0.08, 1.15, 0x334155);
      addBox(3.45, 0, 1.45, 0.55, 0.44, 0.65, 0xf8fafc);

      const lavX = !altOptionActive ? 2.06 : 2.85;
      [-1.08, -0.22].forEach((zp) => {
        createFixtureLight({ x: lavX, y: wcH, z: zp, circuitId: 'WC_LAV', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      createFixtureLight({ x: 3.15, y: wcH, z: -0.35, circuitId: 'WC_LAV', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createFixtureLight({ x: 4.45, y: wcH, z: -1.65, circuitId: 'WC_WET', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });
      createFixtureLight({ x: 3.45, y: wcH, z: 1.45, circuitId: 'WC_WET', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });

      createHeatmapPatch(-2.10, 0.78, -1.65, 1.35, 220, 'TUM_BBQ');
      createHeatmapPatch(lavX, 0.86, -0.65, 0.82, !altOptionActive ? 390 : 195, 'WC_LAV');

      labelAnchors = [
        { pos: new THREE.Vector3(-2.15, 2.95, -1.65), text: 'Trần Basi Tum: 11 Downlight 3K BBQ + Rọi Cây', cls: 'amber' },
        { pos: new THREE.Vector3(lavX, 2.25, -0.75), text: !altOptionActive ? 'WC Lớp 2+3: Lavabo 380mm + Gương 4K' : '⚠️ Lỗi Cũ: Đổ Bóng Mắt', cls: !altOptionActive ? 'sky' : 'rose' },
        { pos: new THREE.Vector3(2.15, 0.35, -0.65), text: 'WC Lớp 4+5: LED Gầm Tủ 3000K (Đi Đêm & Spa!)', cls: 'emerald' },
        { pos: new THREE.Vector3(3.45, 1.95, 1.45), text: 'Buồng Bồn Cầu IP44 + FP1E', cls: 'purple' }
      ];
    }

    // ==================== LIFECYCLE, FADE-IN & STAGGERED SEQUENCER ====================
    function clearStaggerTimers() {
      staggerTimers.forEach(t => clearTimeout(t));
      staggerTimers = [];
    }

    function loadZone(zoneId, initialSceneId = null) {
      clearStaggerTimers();
      currentZoneId = zoneId;
      const cfg = ZONE_CONFIGS[zoneId];

      while (rootGroup.children.length > 0) rootGroup.remove(rootGroup.children.pop());
      while (drywallGroup.children.length > 0) drywallGroup.remove(drywallGroup.children.pop());
      fixtureNodes = [];
      coveStrips = [];
      heatmapMeshes = [];
      labelAnchors = [];
      fanRotors = [];
      glareWarningMesh = null;

      masterTiltDeg = cfg.defaultTilt || 0;
      masterYawDeg = 0;
      masterBeamDeg = cfg.defaultBeam || 24;
      masterDimPct = cfg.defaultDim || 75;

      const tiltSlider = rootEl.querySelector('.opple-slider-tilt');
      const yawSlider = rootEl.querySelector('.opple-slider-yaw');
      const dimSlider = rootEl.querySelector('.zen-slider-dim');
      if (tiltSlider) tiltSlider.value = String(masterTiltDeg);
      if (yawSlider) yawSlider.value = '0';
      if (dimSlider) dimSlider.value = String(masterDimPct);
      rootEl.querySelectorAll('[data-beam-deg]').forEach(b => {
        b.classList.toggle('active', parseInt(b.getAttribute('data-beam-deg'), 10) === masterBeamDeg);
      });

      cfg.circuits.forEach(c => {
        c.on = false;
        circuitAnim[c.id] = 0;
      });

      if (zoneId === 'T1_FULL') buildZoneT1Full();
      else if (zoneId === 'EXT_BACKYARD') buildZoneExtBackyard();
      else if (zoneId === 'T2_MASTER') buildZoneT2Master();
      else if (zoneId === 'T3_ALTAR_WORK') buildZoneT3();
      else if (zoneId === 'BED_AB') buildZoneBedAB();
      else if (zoneId === 'BED_BD') buildZoneBedBD();
      else buildZoneTumWC();

      drywallGroup.visible = showDrywallLayer;

      const targetScene = (initialSceneId && cfg.scenes.find(s => s.id === initialSceneId))
        ? initialSceneId
        : cfg.scenes[0].id;
      applyScenePreset(targetScene, true, false);
      // Immediately illuminate default all-ON scene on tab switch without waiting for slow ramp
      if (!initialSceneId) {
        cfg.circuits.forEach(c => {
          circuitAnim[c.id] = c.on ? (c.dimmable ? masterDimPct / 100 : 1) : 0;
        });
        updateVisualMaterialsFromAnim();
      }
      setCameraPreset('iso');
    }

    function setCameraPreset(presetKey) {
      const cfg = ZONE_CONFIGS[currentZoneId];
      const camPreset = cfg.cameras[presetKey] || cfg.cameras.iso;
      currentCamKey = cfg.cameras[presetKey] ? presetKey : 'iso';
      syncOrbitFromPos(camPreset.pos, camPreset.target);
      rootEl.querySelectorAll('[data-cam-preset]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-cam-preset') === currentCamKey);
      });
    }

    function applyScenePreset(sceneId, shouldRenderUI = true, useStagger = true) {
      clearStaggerTimers();
      const cfg = ZONE_CONFIGS[currentZoneId];
      const sc = cfg.scenes.find(s => s.id === sceneId) || cfg.scenes[0];
      currentSceneId = sc.id;

      if (typeof sc.dimLevel === 'number') {
        masterDimPct = sc.dimLevel;
        const dimSlider = rootEl.querySelector('.zen-slider-dim');
        if (dimSlider) dimSlider.value = String(masterDimPct);
      }
      if (typeof sc.presetTilt === 'number') {
        masterTiltDeg = sc.presetTilt;
        const tiltSlider = rootEl.querySelector('.opple-slider-tilt');
        if (tiltSlider) tiltSlider.value = String(masterTiltDeg);
      }

      if (useStagger && fadeEnabled && Array.isArray(sc.staggerGroups) && sc.staggerGroups.length > 1) {
        // Real ZEN Staggered Welcome Sequence!
        cfg.circuits.forEach(c => {
          c.on = false;
          circuitAnim[c.id] = 0;
        });
        if (shouldRenderUI) renderControlPanels();
        updateHUDAndTargets();

        sc.staggerGroups.forEach((grp, idx) => {
          const timer = setTimeout(() => {
            grp.forEach(cid => {
              const cir = cfg.circuits.find(item => item.id === cid);
              if (cir) cir.on = true;
            });
            renderControlPanels();
            updateHUDAndTargets();
          }, idx * 650);
          staggerTimers.push(timer);
        });
      } else {
        cfg.circuits.forEach(c => {
          c.on = sc.activeCircuits.includes(c.id);
          if (!fadeEnabled) circuitAnim[c.id] = c.on ? (c.dimmable ? masterDimPct / 100 : 1) : 0;
        });
        if (shouldRenderUI) renderControlPanels();
        updateHUDAndTargets();
      }
    }

    function toggleCircuit(circuitId) {
      clearStaggerTimers();
      const cfg = ZONE_CONFIGS[currentZoneId];
      const c = cfg.circuits.find(item => item.id === circuitId);
      if (!c) return;
      c.on = !c.on;
      if (!fadeEnabled) circuitAnim[c.id] = c.on ? (c.dimmable ? masterDimPct / 100 : 1) : 0;
      renderControlPanels();
      updateHUDAndTargets();
    }

    function updateVisualMaterialsFromAnim() {
      const cfg = ZONE_CONFIGS[currentZoneId];
      const circuitMap = {};
      cfg.circuits.forEach(c => { circuitMap[c.id] = c; });

      const userHalfBeamRad = THREE.MathUtils.degToRad(masterBeamDeg * 0.5);

      fixtureNodes.forEach(node => {
        const cir = circuitMap[node.circuitId];
        const lvl = circuitAnim[node.circuitId] ?? (cir && cir.on ? 1 : 0);
        const isVisible = lvl > 0.015;
        const isAimable = Boolean(cir && cir.aimable && node.fixtureKind === 'spot');

        const effectiveTiltDeg = isAimable ? masterTiltDeg : node.baseTiltDeg;
        const effectiveYawDeg = isAimable ? (node.baseYawDeg + masterYawDeg) : node.baseYawDeg;
        const tiltRad = THREE.MathUtils.degToRad(effectiveTiltDeg);
        const yawRad = THREE.MathUtils.degToRad(effectiveYawDeg);

        node.gimbalYaw.rotation.y = yawRad;
        node.gimbalTilt.rotation.x = -tiltRad;

        let beamScale = 1;
        if (isAimable) {
          const baseHalfRad = THREE.MathUtils.degToRad(node.visualBeam * 0.5);
          beamScale = Math.tan(userHalfBeamRad) / Math.max(0.05, Math.tan(baseHalfRad));
        }
        node.coneMesh.scale.set(beamScale, 1, beamScale);
        node.coneMesh.visible = isVisible && showCones;
        node.coneMat.opacity = node.baseConeOpacity * lvl;
        node.arrowHelper.visible = isVisible && showCones && node.showArrow;
        node.pointLight.intensity = node.ptIntensity * lvl;
        node.lensMat.color.setHex(isVisible ? node.colorHex : 0x1e293b);

        const hDrop = node.origin.y - 0.02;
        const offsetDist = Math.tan(tiltRad) * hDrop * 0.72;
        const px = node.origin.x + Math.sin(yawRad) * offsetDist;
        const pz = node.origin.z + Math.cos(yawRad) * offsetDist;
        node.poolMesh.position.set(px, 0.016, pz);
        node.poolMesh.scale.setScalar(beamScale * (1 + Math.abs(effectiveTiltDeg) * 0.014));
        node.poolMesh.visible = isVisible;
        node.poolMat.opacity = node.basePoolOpacity * lvl;
      });

      coveStrips.forEach(strip => {
        const lvl = circuitAnim[strip.circuitId] ?? 0;
        const isVisible = lvl > 0.015;
        strip.mesh.visible = isVisible;
        strip.mat.opacity = Math.min(0.96, 0.15 + 0.81 * lvl);
        strip.glowMesh.visible = isVisible;
        strip.glowMat.opacity = strip.baseGlowOpacity * lvl;
        strip.light.intensity = strip.baseIntensity * lvl;
      });

      heatmapMeshes.forEach(hm => {
        const lvl = circuitAnim[hm.circuitId] ?? 0;
        hm.mesh.visible = lvl > 0.05 && showHeatmap;
        hm.mat.opacity = 0.28 * lvl;
      });

      if (glareWarningMesh) {
        const ct3 = circuitMap['M_CT3'] || circuitMap['AB_CT3'] || circuitMap['BD_CT3'];
        const isOldGlare = altOptionActive && ct3 && ct3.on;
        glareWarningMesh.material.opacity = isOldGlare ? 0.52 : 0.0;
      }
    }

    function updateHUDAndTargets() {
      const cfg = ZONE_CONFIGS[currentZoneId];
      let totalLux = 0;
      let totalWatt = 0;
      let activeCount = 0;
      cfg.circuits.forEach(c => {
        if (c.on) {
          const factor = c.dimmable ? (masterDimPct / 100) : 1;
          totalLux += c.luxContrib * factor;
          totalWatt += Math.round(c.watt * factor);
          activeCount++;
        }
      });

      const elLux = rootEl.querySelector('.hud-val-lux');
      const elWatt = rootEl.querySelector('.hud-val-watt');
      const elDim = rootEl.querySelector('.hud-val-dim');
      const elUgr = rootEl.querySelector('.hud-val-ugr');
      const elSliderTiltVal = rootEl.querySelector('.slider-tilt-label');
      const elSliderYawVal = rootEl.querySelector('.slider-yaw-label');
      const elSliderDimVals = rootEl.querySelectorAll('.slider-dim-label');

      const sc = cfg.scenes.find(s => s.id === currentSceneId);
      const exactSceneMatch = sc && cfg.circuits.every(c => c.on === sc.activeCircuits.includes(c.id));
      let displayLux = exactSceneMatch
        ? Math.round(sc.targetLux * (0.65 + 0.35 * (masterDimPct / Math.max(20, sc.dimLevel || 75))))
        : Math.min(560, Math.round(totalLux * 0.72));
      if (activeCount === 0) displayLux = 0;

      let ugrText = sc ? sc.ugr : 'UGR < 13 (Chóa đen + Dimmer 24V)';
      let ugrAlert = false;
      if (altOptionActive && (currentZoneId === 'T2_MASTER' || currentZoneId === 'BED_AB' || currentZoneId === 'BED_BD')) {
        ugrText = '⚠️ SO SÁNH LỖI CŨ (CHÓI & LỆCH MÀU!)';
        ugrAlert = true;
      } else if (altOptionActive && currentZoneId === 'TUM_WC') {
        ugrText = '⚠️ LỖI CŨ: ĐỔ BÓNG MẮT KHI SOI GƯƠNG!';
        ugrAlert = true;
      } else if (displayLux === 0) {
        ugrText = 'Tắt hết đèn (0 Lux)';
      }

      if (elLux) elLux.textContent = `${displayLux} Lux`;
      if (elWatt) elWatt.textContent = `${totalWatt} W (${activeCount}/${cfg.circuits.length} lộ)`;
      if (elDim) elDim.textContent = `LED 24V: ${masterDimPct}% • ${fadeEnabled ? 'Fade 1.8s' : 'Tức thì'}`;
      if (elUgr) {
        elUgr.textContent = ugrText;
        elUgr.style.color = ugrAlert ? '#fb7185' : '#34d399';
      }
      if (elSliderTiltVal) elSliderTiltVal.textContent = `${masterTiltDeg}°`;
      if (elSliderYawVal) elSliderYawVal.textContent = `${masterYawDeg}°`;
      elSliderDimVals.forEach(el => { el.textContent = `${masterDimPct}%`; });
    }

    function renderControlPanels() {
      const cfg = ZONE_CONFIGS[currentZoneId];
      const titleEl = rootEl.querySelector('.studio-zone-title');
      const subEl = rootEl.querySelector('.studio-zone-sub');
      const optBtn = rootEl.querySelector('.btn-toggle-alt-option');
      if (titleEl) titleEl.textContent = cfg.title;
      if (subEl) subEl.textContent = cfg.subtitle;
      if (optBtn) {
        optBtn.textContent = `🔄 ${cfg.optionLabel}`;
        optBtn.classList.toggle('active', altOptionActive);
      }

      rootEl.querySelectorAll('[data-zone-tab]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-zone-tab') === currentZoneId);
      });

      const camContainer = rootEl.querySelector('.studio-cam-buttons');
      if (camContainer) {
        camContainer.innerHTML = Object.keys(cfg.cameras).map(k => {
          const c = cfg.cameras[k];
          return `<button type="button" class="studio-chip" data-cam-preset="${k}">${c.name}</button>`;
        }).join('');
        camContainer.querySelectorAll('[data-cam-preset]').forEach(btn => {
          btn.addEventListener('click', () => setCameraPreset(btn.getAttribute('data-cam-preset')));
        });
      }

      const sceneContainer = rootEl.querySelector('.studio-scene-list');
      if (sceneContainer) {
        sceneContainer.innerHTML = cfg.scenes.map(sc => {
          const isAct = sc.id === currentSceneId;
          const dimTag = typeof sc.dimLevel === 'number' ? `Dim ${sc.dimLevel}%` : '';
          return `
            <button type="button" class="scene-card-btn ${isAct ? 'active' : ''}" data-scene-id="${sc.id}">
              <div class="scene-card-top">
                <strong>${sc.name}</strong>
                <span class="scene-lux-pill">${dimTag ? `${dimTag} · ` : ''}${sc.targetLux} Lux</span>
              </div>
              <div class="scene-card-desc">${sc.desc}</div>
            </button>
          `;
        }).join('');
        sceneContainer.querySelectorAll('[data-scene-id]').forEach(btn => {
          btn.addEventListener('click', () => applyScenePreset(btn.getAttribute('data-scene-id'), true, true));
        });
      }

      const circuitContainer = rootEl.querySelector('.studio-circuit-list');
      if (circuitContainer) {
        circuitContainer.innerHTML = cfg.circuits.map(c => {
          const cctTag = c.isFanOnly ? '🌀 Quạt Panasonic Ø1,5m (Không đèn)' : (c.cct === 5000 ? '5000K ❄️' : (c.cct <= 3000 ? `${c.cct}K 🟠` : `${c.cct}K ⚪`));
          const dimBadge = c.dimmable ? `<span style="color:#fbbf24;font-weight:800;"> • ✨ Dim ${masterDimPct}%</span>` : '';
          return `
            <button type="button" class="circuit-switch-btn ${c.on ? 'on' : 'off'}" data-circuit-id="${c.id}">
              <span class="circuit-dot"></span>
              <div style="text-align:left;flex:1;">
                <div style="font-weight:700;font-size:0.8rem;color:#fff;">${c.code}</div>
                <div style="font-size:0.72rem;color:#cbd5e1;line-height:1.3;margin:1px 0;">${c.name}</div>
                <div style="font-size:0.7rem;color:#94a3b8;">${c.watt}W • ${cctTag}${dimBadge}</div>
              </div>
              <span class="circuit-state-tag">${c.on ? 'BẬT' : 'TẮT'}</span>
            </button>
          `;
        }).join('');
        circuitContainer.querySelectorAll('[data-circuit-id]').forEach(btn => {
          btn.addEventListener('click', () => toggleCircuit(btn.getAttribute('data-circuit-id')));
        });
      }
    }

    function update3DLabels() {
      if (!hudOverlay) return;
      if (!showLabels) { hudOverlay.innerHTML = ''; return; }
      const rect = domCanvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const hudBar = canvasWrap.querySelector('.studio-hud-bar');
      const minY = (hudBar ? hudBar.offsetHeight + 28 : 96);
      const maxY = rect.height - 26;

      const placed = [];
      const htmlParts = [];
      const tempV = new THREE.Vector3();
      labelAnchors.forEach(item => {
        if (Array.isArray(item.cams) && !item.cams.includes(currentCamKey)) return;
        tempV.copy(item.pos).project(camera);
        if (tempV.z > 1) return;
        let x = (tempV.x * 0.5 + 0.5) * rect.width;
        let y = (-tempV.y * 0.5 + 0.5) * rect.height;
        if (x < 6 || x > rect.width - 6 || y < 6 || y > rect.height - 6) return;
        const estHalfW = Math.min(138, Math.max(76, item.text.length * 3.7 + 14));
        x = Math.max(estHalfW + 8, Math.min(rect.width - estHalfW - 8, x));
        y = Math.max(minY, Math.min(maxY, y));
        for (let iter = 0; iter < 8; iter++) {
          let collided = false;
          for (let j = 0; j < placed.length; j++) {
            const minDistX = estHalfW + placed[j].halfW + 10;
            if (Math.abs(x - placed[j].x) < minDistX && Math.abs(y - placed[j].y) < 32) {
              y = (y + 34 <= maxY) ? y + 34 : Math.max(minY, y - 34);
              collided = true;
            }
          }
          if (!collided) break;
        }
        placed.push({ x, y, halfW: estHalfW });
        htmlParts.push(`<div class="label-3d-pin ${item.cls || ''}" style="transform:translate(-50%,-50%);left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;">${item.text}</div>`);
      });
      hudOverlay.innerHTML = htmlParts.join('');
    }

    function resizeRenderer() {
      const w = canvasWrap.clientWidth || 800;
      const h = canvasWrap.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }

    function updateAutoRotateBtn() {
      const btn = rootEl.querySelector('.btn-toggle-autorotate');
      if (btn) btn.classList.toggle('active', autoRotate);
    }

    // Bind Controls
    rootEl.querySelectorAll('[data-zone-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        altOptionActive = false;
        loadZone(btn.getAttribute('data-zone-tab'));
      });
    });

    const dimSlider = rootEl.querySelector('.zen-slider-dim');
    if (dimSlider) {
      dimSlider.addEventListener('input', (e) => {
        masterDimPct = parseInt(e.target.value, 10) || 0;
        renderControlPanels();
        updateHUDAndTargets();
      });
    }

    rootEl.querySelectorAll('[data-dim-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        masterDimPct = parseInt(btn.getAttribute('data-dim-preset'), 10);
        if (dimSlider) dimSlider.value = String(masterDimPct);
        renderControlPanels();
        updateHUDAndTargets();
      });
    });

    const btnReplayFade = rootEl.querySelector('.btn-replay-fade');
    if (btnReplayFade) {
      btnReplayFade.addEventListener('click', () => {
        fadeEnabled = true;
        const btnFade = rootEl.querySelector('.btn-toggle-fade');
        if (btnFade) btnFade.classList.add('active');
        const cfg = ZONE_CONFIGS[currentZoneId];
        cfg.circuits.forEach(c => { circuitAnim[c.id] = 0; });
        applyScenePreset(currentSceneId, true, true);
      });
    }

    const btnToggleFade = rootEl.querySelector('.btn-toggle-fade');
    if (btnToggleFade) {
      btnToggleFade.addEventListener('click', () => {
        fadeEnabled = !fadeEnabled;
        btnToggleFade.classList.toggle('active', fadeEnabled);
        updateHUDAndTargets();
      });
    }

    const btnToggleDrywall = rootEl.querySelector('.btn-toggle-drywall');
    if (btnToggleDrywall) {
      btnToggleDrywall.addEventListener('click', () => {
        showDrywallLayer = !showDrywallLayer;
        drywallGroup.visible = showDrywallLayer;
        btnToggleDrywall.classList.toggle('active', showDrywallLayer);
      });
    }

    const tiltSlider = rootEl.querySelector('.opple-slider-tilt');
    if (tiltSlider) tiltSlider.addEventListener('input', (e) => { masterTiltDeg = parseInt(e.target.value, 10) || 0; updateHUDAndTargets(); });
    const yawSlider = rootEl.querySelector('.opple-slider-yaw');
    if (yawSlider) yawSlider.addEventListener('input', (e) => { masterYawDeg = parseInt(e.target.value, 10) || 0; updateHUDAndTargets(); });

    rootEl.querySelectorAll('[data-beam-deg]').forEach(btn => {
      btn.addEventListener('click', () => {
        masterBeamDeg = parseInt(btn.getAttribute('data-beam-deg'), 10) || 24;
        rootEl.querySelectorAll('[data-beam-deg]').forEach(b => b.classList.toggle('active', b === btn));
        updateHUDAndTargets();
      });
    });

    const btnToggleCones = rootEl.querySelector('.btn-toggle-cones');
    if (btnToggleCones) btnToggleCones.addEventListener('click', () => { showCones = !showCones; btnToggleCones.classList.toggle('active', showCones); });
    const btnToggleHeatmap = rootEl.querySelector('.btn-toggle-heatmap');
    if (btnToggleHeatmap) btnToggleHeatmap.addEventListener('click', () => { showHeatmap = !showHeatmap; btnToggleHeatmap.classList.toggle('active', showHeatmap); });
    const btnToggleLabels = rootEl.querySelector('.btn-toggle-labels');
    if (btnToggleLabels) btnToggleLabels.addEventListener('click', () => { showLabels = !showLabels; btnToggleLabels.classList.toggle('active', showLabels); update3DLabels(); });
    const btnToggleAlt = rootEl.querySelector('.btn-toggle-alt-option');
    if (btnToggleAlt) btnToggleAlt.addEventListener('click', () => { altOptionActive = !altOptionActive; loadZone(currentZoneId, currentSceneId); });
    const btnAutoRotate = rootEl.querySelector('.btn-toggle-autorotate');
    if (btnAutoRotate) btnAutoRotate.addEventListener('click', () => { autoRotate = !autoRotate; updateAutoRotateBtn(); });

    // External jump links ("Xem trong 3D" from the 28-scenario table!)
    document.querySelectorAll('[data-jump-zone]').forEach(btn => {
      btn.addEventListener('click', () => {
        const z = btn.getAttribute('data-jump-zone');
        const sc = btn.getAttribute('data-jump-scene');
        const cam = btn.getAttribute('data-jump-cam');
        if (z && ZONE_CONFIGS[z]) {
          altOptionActive = false;
          loadZone(z, sc);
          if (cam) setCameraPreset(cam);
          if (sc) applyScenePreset(sc, true, true);
          rootEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    window.addEventListener('resize', resizeRenderer);

    function animate() {
      if (!isSimulationRunning) return;
      rafId = requestAnimationFrame(animate);

      const cfg = ZONE_CONFIGS[currentZoneId];
      // Smooth ZEN Fade-in / Fade-out interpolation per frame!
      const dimScale = masterDimPct / 100;
      cfg.circuits.forEach(c => {
        const target = c.on ? (c.dimmable ? dimScale : 1) : 0;
        const curr = circuitAnim[c.id] ?? 0;
        if (!fadeEnabled) {
          circuitAnim[c.id] = target;
        } else {
          // Dimmable 24V LEDs fade gently (~1.6–1.8s), ON/OFF spots ramp smoothly (~0.35s)
          const speed = c.dimmable ? 0.045 : 0.14;
          const diff = target - curr;
          circuitAnim[c.id] = Math.abs(diff) < 0.004 ? target : curr + diff * speed;
        }
      });

      updateVisualMaterialsFromAnim();

      if (autoRotate && !orbit.isDragging) {
        orbit.theta += 0.0028;
        updateCameraTransform();
      }
      if (fanRotors.length > 0) {
        fanRotors.forEach(fr => {
          const cir = cfg.circuits.find(c => c.id === fr.circuitId);
          if (!cir || cir.on) fr.rotorGroup.rotation.y += 0.068;
        });
      }
      renderer.render(scene, camera);
      update3DLabels();
    }

    resizeRenderer();
    const urlZone = new URLSearchParams(window.location.search).get('zone');
    const initialZone = (urlZone && ZONE_CONFIGS[urlZone]) ? urlZone : 'T1_FULL';
    loadZone(initialZone);
    animate();

    return { loadZone, setCameraPreset, applyScenePreset };
  }

  window.initQVillaZen3DLighting = function () {
    document.querySelectorAll('.js-qvilla-3d-zen').forEach(el => {
      if (!el.dataset.studioInitialized) {
        el.dataset.studioInitialized = 'true';
        createStudioInstance(el);
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.initQVillaZen3DLighting);
  } else {
    window.initQVillaZen3DLighting();
  }
})();
