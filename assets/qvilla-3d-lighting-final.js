/**
 * Q VILLA — MÔ PHỎNG CHIẾU SÁNG 3D CHỐT THI CÔNG (FINAL CONSTRUCTION EDITION)
 * Hệ đèn chốt: Mix OSRAM Lòng Đen CRI 97 (IMG_2943/44 & IMG_2938) + OPPLE Rc-U 9W + Ống bơ IP54
 * Tổng khối lượng: 123 lỗ Φ75mm + 12 lỗ Mini Φ45mm + 32 Ống bơ nổi IP54 = 167 bộ đèn
 * Quy chuẩn chốt:
 *  - Bỏ 100% Ray nam châm 48V, bỏ 3 đèn mini Khách, bỏ LED dây Tiền Sảnh (đóng phẳng +3.400m, 3 bóng thẳng tâm)
 *  - 02 Quạt trần đèn Tầng 1 (Lộ 6 Khách & Lộ 6A Bàn Ăn) · Đảo Bếp 03 bóng 36° êm rộng (bước 250-250mm)
 *  - 06 Phòng Ngủ đồng bộ 4000K tách 3 công tắc độc lập (CT1 Đầu giường 24° · CT2 Nền 65° · CT3 Cặp Mini Φ45 đuôi giường 150mm, 0% chói)
 *  - Master PA2 (Vách Tủ Đảo 1.74×0.45m, 02 Tranh 24° bẻ 18°, Vòm Ø1.2m, 04 Tủ 36° bẻ 18°, 02 Bàn phấn 380mm) + Pantry RO D7A (+3.000m)
 *  - Tầng 3: P.Thờ PA1 + Vách W7 tường Đông (08 bóng 65° 3000K êm dịu + Tranh Trúc Chỉ + LED 2700K + Đèn lồng L16, 0% rọi gắt)
 *            P.Làm Việc Đôi trần phẳng +3.130m duy nhất 5000K (07 nền 65° + 02 Tủ sách 24°) + Góc Đọc Sách Window Seat D7A (3000K)
 *  - Tầng Tum: 07 OPPLE Rc-U trong nhà + Trần nhôm Basi ngoài trời lắp 15 Ống bơ nổi OPPLE IP54
 *  - 04 WC: Dịch toàn bộ đèn Lavabo cách gương 380mm + bổ sung lỗ Buồng Bồn cầu (WC-01/T2/T3)
 */
(function () {
  'use strict';

  // Authentic Kelvin -> RGB Hex mapping so 2700K / 3000K / 4000K / 5000K read visually distinct in 3D
  const CCT_HEX = {
    2700: 0xffb24c, // Vàng đậm Trúc Chỉ & LED viền Vách W7
    3000: 0xffd082, // Vàng ấm Phòng Thờ, Đọc sách D7A, LED khe hắt 24V, BBQ
    3500: 0xffe4b8, // Trung tính ấm (Vòm Barrisol, Quạt đèn)
    4000: 0xfff7e8, // Trung tính chuẩn toàn bộ nhà ở & 6 Phòng Ngủ
    5000: 0xe6f2ff  // Trắng sáng tập trung (Duy nhất Phòng Làm Việc Đôi T3)
  };

  function cctToHex(cct) {
    return CCT_HEX[cct] || 0xfff7e8;
  }

  const ZONE_CONFIGS = {
    T1: {
      id: 'T1',
      badge: 'TẦNG 1 • 42 Φ75 (ĂN 2×2) + 02 MINI Φ45 + 02 QUẠT PANASONIC + L7 THÔNG TẦNG',
      title: 'Tầng 1 (Chốt Thi Công): Tiền Sảnh Phẳng 3 Bóng • Bàn Ăn 2×2 & 02 Quạt Panasonic (Không Đèn) • Thông Tầng L7 • Đảo 36°',
      subtitle: 'Tiền Sảnh phẳng +3.400m (3 lỗ thẳng tâm, bỏ LED) • P.Khách 12 bóng 65° (264–306 lx, không cần đèn quạt) + Quạt Panasonic L6 (Ø1.5m) • Bàn Ăn khung 2×2 (1400×1725, 307 lx CRI 97, 0% chớp cánh Ø1.5m) + Quạt Panasonic L6A • Thông tầng L7 (mái lên Tum): 02 Đèn tường IP65 3K +2.2m • Đảo Bếp 36°',
      dims: { w: 11.4, d: 6.4, h: 3.53 },
      defaultTilt: 0,
      defaultBeam: 36,
      targetLuxLabel: '264–307 Lux (Khách/Ăn 4K Không Đèn Quạt) | 550 Lux (Bếp) | 134 Lux (Thông Tầng L7 3K)',
      optionLabel: 'So sánh Đảo Bếp & Sảnh: Chốt Final (Sảnh Phẳng 3 Bóng + Đảo 36° Êm) ↔ Thiết Kế Cũ (Sảnh 4 Góc + Đảo 24° Hẹp)',
      cameras: {
        iso:    { pos: [0.5, 7.6, 10.6], target: [0, 1.0, -0.1], name: '🎥 1. Phối Cảnh Tổng Thể Tầng 1' },
        top:    { pos: [0, 12.8, 0.01], target: [0, 0, 0], name: '🗺️ 2. Mặt Bằng CAD Chốt (Top-Down)' },
        sanh:   { pos: [-2.85, 1.55, 4.65], target: [-2.85, 1.85, 1.65], name: '🚪 3. Soi Tiền Sảnh Phẳng 3 Bóng Thẳng Tâm' },
        island: { pos: [1.35, 1.75, 2.55], target: [3.10, 1.05, -0.55], name: '🍳 4. Soi Cụm 03 Bóng Đảo Bếp 36° & Bếp' },
        living: { pos: [-3.15, 1.20, 0.85], target: [-3.15, 1.65, -2.65], name: '🛋️ 5. Ngồi Sofa Nhìn Quạt Panasonic L6 & Kệ TV' }
      },
      circuits: [
        { id: 'L1', code: 'Lộ 1 (Tiền Sảnh Phẳng)', name: '03 Downlight OSRAM 65° Đen (IMG_2943 · 10W · 4000K) Thẳng Tâm Dọc — Đã Bỏ Hộp & Bỏ LED Dây Sảnh', watt: 30, cct: 4000, luxContrib: 95, on: true, aimable: false, beamFixed: 65 },
        { id: 'L4', code: 'Lộ 4 (LED Khe Hắt Khách)', name: 'LED Dây COB 24V 3000K Hắt Hộp Trần P.Khách (+3.53m) & Khe Rèm Tây — Đã Bỏ 100% Ray Nam Châm L5', watt: 72, cct: 3000, luxContrib: 55, on: true, aimable: false },
        { id: 'L3', code: 'Lộ 3 (Viền P.Khách)', name: '12 Downlight OSRAM 65° Đen (IMG_2943 · 10W · 4000K) — Đủ Sáng 264–306 lx, Thoát Cánh Panasonic 1,2m', watt: 120, cct: 4000, luxContrib: 265, on: true, aimable: false, beamFixed: 65 },
        { id: 'L6', code: 'Lộ 6 (Quạt Panasonic Khách)', name: 'Quạt Trần Panasonic 5 Cánh DC Không Đèn (Ø1,50m · Remote · Công Tắc L6 Ngắt Nguồn Tổng)', watt: 37, cct: 4000, luxContrib: 0, on: true, aimable: false },
        { id: 'L5A', code: 'Lộ 5A (Bàn Ăn 2×2 & HL)', name: '09 Downlight OSRAM 65° Đen (10W · 4000K): Khung 2×2 (1400×1725, 307 lx, 0% Chớp Ø1.5m) + 03 Đông + 02 HL', watt: 90, cct: 4000, luxContrib: 307, on: true, aimable: false, beamFixed: 65 },
        { id: 'L6A', code: 'Lộ 6A (Quạt Panasonic Ăn)', name: 'Quạt Trần Panasonic 5 Cánh DC Không Đèn (Ø1,50m · Remote · Chính Tâm Bàn Ăn 8 Ghế)', watt: 37, cct: 4000, luxContrib: 0, on: true, aimable: false },
        { id: 'L7', code: 'Lộ 7 (Thông Tầng T1 · T1-03)', name: '02 Đèn Hắt Tường 2 Đầu IP65 12W 3000K Đối Xứng Đông–Tây (+2,2m · 134 lx · Mái Kính Đẩy Lên Tum)', watt: 24, cct: 3000, luxContrib: 134, on: true, aimable: false, beamFixed: 65 },
        { id: 'L12_DAO', code: 'Lộ 12 [4d] (Đảo Bếp 36°)', name: '03 Spotlight OSRAM Lòng Đen (IMG_2938 · 8W · 4000K · Góc 36° Rộng Êm · Bước 250-250mm)', watt: 24, cct: 4000, luxContrib: 165, on: true, aimable: true, defaultTilt: 0, defaultYaw: 0, beam: 36 },
        { id: 'L12_BEP', code: 'Lộ 12+10 (Bếp Chữ L)', name: '04 Downlight OSRAM 65° Đen (10W · 4000K) + LED Dây 24V Đáy Tủ Bếp L10 (4000K)', watt: 65, cct: 4000, luxContrib: 260, on: true, aimable: false, beamFixed: 65 },
        { id: 'L4A', code: 'Lộ 4A+13 (Hiên & Sân Sau)', name: '02 Downlight Basi Hiên (3K) + 04 Sân Sau IP65 (03 Công Năng 4K + 01 Vườn WPC 3K)', watt: 64, cct: 3000, luxContrib: 45, on: true, aimable: false, beamFixed: 36 }
      ],
      scenes: [
        { id: 'guest', name: '✨ 1. Đón Khách Toàn Tầng 1 (4000K CRI 97 · 02 Quạt Panasonic Không Đèn)', desc: 'Bật Sảnh 3 bóng tâm (L1) + Viền Khách 12 bóng (L3) + LED hắt (L4) + Bàn Ăn 2×2 (L5A) + Thông tầng L7 (3K) + Đảo Bếp 36°', activeCircuits: ['L1', 'L4', 'L3', 'L6', 'L5A', 'L6A', 'L7', 'L12_DAO', 'L4A'], presetTilt: 0, targetLux: 425, ugr: '13.4 (0% chớp cánh Ø1.5m)' },
        { id: 'cook', name: '🍳 2. Nấu Ăn & Bàn Ăn 2×2 CRI 97 (307–550 Lux)', desc: 'Chỉ cần bật L5A (khung 2×2) đã đạt 307 Lux CRI 97 không cần đèn quạt + Cụm Đảo Bếp 36° + Bếp chữ L + Thông tầng L7', activeCircuits: ['L5A', 'L6A', 'L7', 'L12_DAO', 'L12_BEP'], presetTilt: 0, targetLux: 480, ugr: '13.8 (Đồ ăn chuẩn màu)' },
        { id: 'breeze', name: '🍃 3. Buổi Tối Thư Giãn (LED L4 + Thông Tầng L7 3K + Gió Quạt Panasonic)', desc: 'Tắt đèn trần chính, chỉ bật LED khe hắt 3000K (L4) + 02 đèn hắt vách Thông tầng L7 (3K) + Quạt Panasonic quay gió êm', activeCircuits: ['L4', 'L6', 'L6A', 'L7'], presetTilt: 0, targetLux: 115, ugr: '< 10.5 (Cực ấm & êm mắt)' },
        { id: 'movie', name: '🎬 4. Xem Phim / Chill Phòng Khách (55 Lux)', desc: 'Tắt toàn bộ đèn âm trần, chỉ giữ LED dây 24V khe hắt 3000K (L4) — Quạt Panasonic L6 quay gió êm không có đèn gây chói', activeCircuits: ['L4', 'L6'], presetTilt: 0, targetLux: 55, ugr: '< 10 (Tuyệt đối không lóa TV)' },
        { id: 'cad_all', name: '📐 5. Bật 100% Đèn Tầng 1 (Đối Chiếu Bản Vẽ KT-ĐV-01 — 42 Φ75)', desc: 'Bật toàn bộ 42 bóng Φ75 (gồm Bàn Ăn 2×2) + 02 đèn Thông tầng L7 + Hiên/Sân sau — Bấm Camera 2 (Top-Down) để soi khớp CAD', activeCircuits: ['L1', 'L4', 'L3', 'L6', 'L5A', 'L6A', 'L7', 'L12_DAO', 'L12_BEP', 'L4A'], presetTilt: 0, targetLux: 520, ugr: '14.0 (Khớp 100% CAD Final)' }
      ]
    },

    T2: {
      id: 'T2',
      badge: 'TẦNG 2 • MASTER PA 1C-1 (BO DẦM +2.92M) + PANTRY RO D7A',
      title: 'Tầng 2 (Chốt PA 1C-1): Master Tủ Áp Tây 2,24m (1 Lối 1,2m) • Bo Dầm 20cm Phẳng +2.92m • Vòm Tây 1.45m • Pantry D7A',
      subtitle: 'Khu Ngủ 3 CT độc lập 4000K: Bo trơn dầm Bắc 20cm phẳng +2.92m (không xẻ LED bụng dầm), CT1 cách Bắc 400mm thoát dầm, CT3 Mini Φ45 đuôi giường 0% chói • Vách Tủ Áp Tây 2,24m (02 Spot Tranh/Frame TV 18° · 02 Spot 36° Tây 750/1650mm) • Vòm Ø1.2m dịch Tây 1.45m đồng tâm Đảo R80 • Pantry D7A +3.00m',
      dims: { w: 7.4, d: 7.8, h: 3.08 },
      defaultTilt: 18,
      defaultBeam: 24,
      targetLuxLabel: '55–180 Lux (Ngủ 4000K / LED 3000K) | 430 Lux (Vòm Ø1.2m Tây 1.45m) | 380 Lux (Pantry D7A)',
      optionLabel: 'Kiểm chứng chống chói: Chốt Final (Mini Φ45 Đuôi Giường 0° — 0% Chói) ↔ Lỗi Lắp Đèn Giữa Giường 0° (Chói Mắt!)',
      cameras: {
        iso:    { pos: [5.6, 6.9, 7.6], target: [0.3, 1.0, -0.1], name: '🎥 1. Tổng Thể Master PA 1C-1 + Pantry D7A' },
        top:    { pos: [0.3, 12.8, 0.01], target: [0.3, 0, 0], name: '🗺️ 2. Mặt Bằng CAD PA 1C-1 & D7A (Top-Down)' },
        bed:    { pos: [-0.45, 0.85, -3.05], target: [-0.45, 1.85, -0.55], name: '🛌 3. Nằm Ngửa Giường Master (Test 0% Chói & Bo Dầm 20cm)' },
        dress:  { pos: [1.05, 1.45, -0.35], target: [-0.70, 1.35, 1.05], name: '💎 4. Khu Thay Đồ PA 1C-1: Vòm Tây 1.45m • Tủ 2,24m • Gương 380' },
        pantry: { pos: [3.2, 1.85, 1.45], target: [2.45, 1.25, -1.65], name: '🚰 5. Góc Pantry RO & Cửa Lùa D7A (+3.000m)' }
      },
      circuits: [
        { id: 'M14', code: 'Lộ 14 (LED Hắt Hộp +3.08)', name: 'LED Dây COB 24V 3000K Hắt Hộp Ngủ +3.080m (Vành bo dầm Bắc 500mm phẳng +2.920m, KHÔNG xẻ LED bụng dầm!) + Khe Rèm', watt: 85, cct: 3000, luxContrib: 48, on: true, aimable: false },
        { id: 'M_CT1', code: 'CT1 Đầu Giường (Thoát Dầm)', name: '02 Spotlight OSRAM Đen (IMG_2938 · 8W · 4000K · 24°) Lùi Cách Tường Bắc 400mm (Thoát Hoàn Toàn Dầm 200mm)', watt: 16, cct: 4000, luxContrib: 75, on: true, aimable: true, defaultTilt: 15, defaultYaw: 180, beam: 24 },
        { id: 'M_CT2', code: 'CT2 Tủ #3 & Nền (65° 4K)', name: '02 Downlight OSRAM 65° Đen (IMG_2943 · 10W · 4000K) Trước Tủ Áo Âm Tường #3 (Cách Đông 780mm)', watt: 20, cct: 4000, luxContrib: 95, on: true, aimable: false, beamFixed: 65 },
        { id: 'M_CT3', code: 'CT3 Mini Φ45 Đuôi Giường', name: '02 OSRAM Mini Φ45 Đen (6W · 4000K · 24°) Cách Đuôi Giường 200mm, Bước 150mm, Chiếu Thẳng 0° (0% Chói!)', watt: 12, cct: 4000, luxContrib: 65, on: true, aimable: false, beamFixed: 24 },
        { id: 'M_TRANH', code: 'Rọi Tranh / Frame TV (18°)', name: '02 Spotlight OSRAM Đen (IMG_2938 · 8W · 4000K · 24°) Cách Vách PA 1C-1 (2,24m) 300mm — Bẻ 18° Rọi Tranh/Frame Nhám', watt: 16, cct: 4000, luxContrib: 90, on: true, aimable: true, defaultTilt: 18, defaultYaw: 0, beam: 24 },
        { id: 'M17', code: 'Lộ 17 (Vòm Tây 1.45m)', name: 'Vòm Tròn Barrisol Ø1.200mm (60W · Sâu +150mm → +3.07m · Dịch Tây 1.450mm Đồng Tâm Đảo R80) + 01 OPPLE Cửa O1', watt: 69, cct: 3500, luxContrib: 210, on: true, aimable: false },
        { id: 'M18', code: 'Lộ 18 (06 Bóng PA 1C-1)', name: '02 Spot 36° Tủ Áp Tây 2,24m (Tây 750/1650mm) + 02 Spot Tủ #1/#2 (bẻ 18°) + 02 DL 65° Bàn Phấn Cách Gương 380mm', watt: 60, cct: 4000, luxContrib: 215, on: true, aimable: true, defaultTilt: 18, defaultYaw: 0, beam: 36 },
        { id: 'M19', code: 'Lộ 19 (LED Nội Thất & Tủ)', name: 'LED Bàn Đảo Kính R80 + 05 Khoang Tủ Áp Tây 2,24m + Tủ #1-#3 + Gương Toàn Thân (Trần Thay Đồ phẳng +2.92m)', watt: 78, cct: 3000, luxContrib: 115, on: true, aimable: false },
        { id: 'M_PANTRY', code: 'Pantry RO D7A (+3.000m)', name: '01 Downlight OSRAM 65° Đen (10W · 4000K) Trần Phẳng D7A (Không Hộc Rèm, Giấu Ống T3) + 03 OPPLE HL', watt: 37, cct: 4000, luxContrib: 120, on: true, aimable: false, beamFixed: 65 },
        { id: 'M20', code: 'WC Master (380mm) & Logia', name: 'WC2: 01 Lavabo 65° Dịch Gương 380mm + 02 Tắm/BC 36° IP44 + LED Gương IP68 + 03 Downlight Basi Logia 3000K', watt: 64, cct: 4000, luxContrib: 210, on: true, aimable: false, beamFixed: 65 }
      ],
      scenes: [
        { id: 'master_full', name: '✨ 1. Toàn Cảnh Master PA 1C-1 + Pantry D7A (Chuẩn Chốt 4000K)', desc: 'Bật đủ 3 CT Khu Ngủ 4000K (CT1 thoát dầm 400mm · Mini Φ45 đuôi giường) + Rọi Tranh/Frame TV 18° + Vòm Tây 1.45m + 06 bóng PA 1C-1 + Pantry D7A', activeCircuits: ['M14', 'M_CT1', 'M_CT2', 'M_CT3', 'M_TRANH', 'M17', 'M18', 'M19', 'M_PANTRY', 'M20'], presetTilt: 18, targetLux: 430, ugr: '13.2 (0% chói nằm giường)' },
        { id: 'master_chill', name: '🌙 2. Thư Giãn Đi Ngủ (Chỉ LED Khe Hắt +3.08 & Mini Φ45 Đuôi Giường)', desc: 'Tắt hết đèn nền & đầu giường, chỉ bật LED hắt hộp +3.08 3000K (không LED bụng dầm!) + Cặp Mini Φ45 đuôi giường — Đi lại rõ mà không chói người nằm', activeCircuits: ['M14', 'M_CT3', 'M19'], presetTilt: 18, targetLux: 85, ugr: '< 10.5 (Cực êm mắt)' },
        { id: 'master_dress', name: '💎 3. Phối Đồ & Trang Điểm (440 Lux · Vòm Tây 1.45m · Gương 380mm)', desc: 'Bật Vòm Mặt Trăng Ø1.2m đồng tâm Đảo R80 (M17) + 04 Spot 36° Bẻ 18° vào Tủ Áp Tây 2,24m & Tủ #1/#2 + 02 Bàn Phấn cách gương 380mm (M18)', activeCircuits: ['M_CT2', 'M17', 'M18', 'M19', 'M20'], presetTilt: 18, targetLux: 440, ugr: '13.4 (Không sập bóng mặt)' },
        { id: 'master_gallery', name: '🖼️ 4. Điểm Nhấn Tranh / Frame TV Vách 2,24m & Pantry RO D7A', desc: 'Tôn bức Tranh / Frame TV nhám trên vách PA 1C-1 (02 Spot 24° bẻ 18° cách vách 300mm) + LED hắt + Pantry RO D7A (4000K)', activeCircuits: ['M14', 'M_TRANH', 'M_PANTRY'], presetTilt: 18, targetLux: 220, ugr: '12.4 (Boutique Hotel)' },
        { id: 'master_night_wc', name: '🚽 5. Đi WC Master Ban Đêm (Lavabo Dịch 380mm + LED IP68)', desc: 'Chỉ bật WC-02 & LED nội thất dịu nhẹ, giữ Khu Ngủ tối hoàn toàn cho người bên cạnh', activeCircuits: ['M19', 'M20'], presetTilt: 18, targetLux: 95, ugr: '11.2 (Không chói đêm)' }
      ]
    },

    T3: {
      id: 'T3',
      badge: 'TẦNG 3 • P.THỜ PA1+W7 (65° 3K) • P.LV PHẲNG (5000K) • ĐỌC SÁCH D7A (3K)',
      title: 'Tầng 3 (Phân Tầng 3 Màu Chuẩn): Phòng Thờ Tường Đông PA1+W7 (08 Bóng 65° 3000K) • P.Làm Việc Đôi Phẳng (5000K) • Window Seat D7A (3000K)',
      subtitle: 'P.Thờ: Ban Gia Tiên 1.77m tựa TƯỜNG ĐÔNG + Vách W7 Trúc Chỉ LED 2700K + 08 bóng 65° 3000K êm dịu (0% Spot rọi gắt!) + Đèn lồng L16 • P.Làm Việc: Trần phẳng +3.130m duy nhất 5000K (bỏ Ray 48V, 07 nền 65° + 02 Tủ sách 24°) • Đọc sách D7A phẳng +3.000m (01 bóng 65° 3000K)',
      dims: { w: 7.8, d: 8.2, h: 3.15 },
      defaultTilt: 24,
      defaultBeam: 24,
      targetLuxLabel: '240–320 Lux (P.Thờ 3000K Êm + Trúc Chỉ) | 530 Lux (P.LV 5000K) | 220 Lux (Đọc Sách D7A 3000K)',
      optionLabel: 'Chế độ Cửa Lùa 4 Cánh Trục B: Đóng Kính Mờ (Tách 3000K Thờ ↔ 5000K Làm Việc) ↔ Mở Thông Toàn Tầng 3',
      cameras: {
        iso:     { pos: [5.2, 7.6, 8.8], target: [0.0, 1.0, 0.1], name: '🎥 1. Toàn Cảnh 3 Màu Tầng 3 (3K · 4K · 5K)' },
        top:     { pos: [0, 13.0, 0.01], target: [0, 0, 0], name: '🗺️ 2. Mặt Bằng CAD Tầng 3 Chốt (Top-Down)' },
        altar:   { pos: [-2.65, 1.45, -2.05], target: [1.45, 1.45, -2.05], name: '🪷 3. Đứng Trước Ban Gia Tiên PA1 + Vách W7 Trúc Chỉ (Tường Đông)' },
        study:   { pos: [0.85, 1.35, 1.55], target: [-2.85, 1.15, 1.85], name: '💻 4. Phòng Làm Việc Đôi 5000K & Tủ Sách 24°' },
        reading: { pos: [2.65, 1.45, 0.95], target: [2.65, 1.15, -2.15], name: '📖 5. Góc Đọc Sách Window Seat D7A (3000K)' }
      },
      circuits: [
        { id: 'W14A', code: 'Lộ 14a P.Thờ (04 Bóng 65° 3K)', name: '04 Downlight OSRAM 65° Đen (IMG_2943 · 10W · 3000K) Hàng Bắc & Trung Gian Tây — Chiếu Nền Dịu 0°', watt: 40, cct: 3000, luxContrib: 120, on: true, aimable: false, beamFixed: 65 },
        { id: 'W14B', code: 'Lộ 14b P.Thờ (04 Bóng 65° 3K)', name: '04 Downlight OSRAM 65° Đen (IMG_2943 · 10W · 3000K) Hàng Nam & Trung Gian Đông — Không Rọi Gắt!', watt: 40, cct: 3000, luxContrib: 120, on: true, aimable: false, beamFixed: 65 },
        { id: 'W16_W7', code: 'Lộ 15+16+W7 (Trúc Chỉ & Đèn Lồng)', name: 'Vách W7 Đá Kem + LED Viền 2700K + Tranh Trúc Chỉ 110×42cm + Đèn Lồng L16 + Khe Hắt Trần L15 (3000K)', watt: 88, cct: 2700, luxContrib: 115, on: true, aimable: false },
        { id: 'S1', code: 'Lộ S1 (Bàn LV Đôi — 5000K)', name: '03 Downlight OSRAM 65° Đen (IMG_2943 · 10W · 5000K) Cách Tường Tây 450mm, Bước 1280mm (Bỏ Ray 48V)', watt: 30, cct: 5000, luxContrib: 310, on: true, aimable: false, beamFixed: 65 },
        { id: 'S3', code: 'Lộ S3 (Nền P.LV & Sofa — 5000K)', name: '04 Downlight OSRAM 65° Đen (IMG_2943 · 10W · 5000K) Trần Phẳng +3.130m (Cách Bắc/Đông 550mm)', watt: 40, cct: 5000, luxContrib: 215, on: true, aimable: false, beamFixed: 65 },
        { id: 'S2', code: 'Lộ S2 (Tủ Sách Nam — 5000K 24°)', name: '02 Spotlight OSRAM Đen (IMG_2938 · 8W · 5000K · 24°) Cách Tủ 350mm, Bước 1000mm — Bẻ 24° + LED Kệ 3K', watt: 28, cct: 5000, luxContrib: 145, on: true, aimable: true, defaultTilt: 24, defaultYaw: 0, beam: 24 },
        { id: 'D7A_READ', code: 'Góc Đọc Sách D7A (3000K)', name: '01 Downlight OSRAM 65° Đen (10W · 3000K) Trần Phẳng Window Seat +3.000m + 03 OPPLE HL 4000K', watt: 37, cct: 3000, luxContrib: 155, on: true, aimable: false, beamFixed: 65 }
      ],
      scenes: [
        { id: 't3_all_3cct', name: '🌈 1. So Sánh Trực Quan 3 Tầng Màu Tầng 3 (3000K • 4000K • 5000K)', desc: 'P.Thờ 3000K + Trúc Chỉ 2700K (Bắc) • Hành Lang OPPLE 4000K & Window Seat D7A 3000K (Đông) • P.Làm Việc Đôi 5000K (Nam)', activeCircuits: ['W14A', 'W14B', 'W16_W7', 'S1', 'S3', 'S2', 'D7A_READ'], presetTilt: 24, targetLux: 530, ugr: '13.8 (Chuẩn 3 tầng màu)' },
        { id: 't3_altar_daily', name: '🪷 2. Phòng Thờ Ngày Thường (Tôn Vách W7 Trúc Chỉ & Đèn Lồng L16)', desc: 'Tắt bớt 8 bóng trần hoặc chỉ giữ 1 lộ, để Vách W7 LED 2700K + Tranh Trúc Chỉ + Đèn lồng L16 làm tâm điểm ấm cúng trang nghiêm', activeCircuits: ['W16_W7', 'W14A'], presetTilt: 24, targetLux: 215, ugr: '11.2 (Tôn Trúc Chỉ)' },
        { id: 't3_altar_fest', name: '🙏 3. Cúng Giỗ / Lễ Tết Trang Nghiêm (Đủ 08 Bóng 65° 3000K Êm Dịu)', desc: 'Bật đủ L14a + L14b (08 bóng 65° 3000K phủ đều không gắt) + Vách W7 Trúc Chỉ + Đèn lồng L16', activeCircuits: ['W14A', 'W14B', 'W16_W7'], presetTilt: 24, targetLux: 345, ugr: '12.6 (Êm dịu không loá)' },
        { id: 't3_study_focus', name: '💻 4. Làm Việc Đôi Tập Trung Cao Độ (Duy Nhất 5000K · 530 Lux)', desc: 'Bật S1 (Bàn đôi Tây) + S3 (Nền phẳng +3.13m) + S2 (Tủ sách 24° bẻ góc 24°) — Ánh sáng 5000K sắc nét tỉnh táo', activeCircuits: ['S1', 'S3', 'S2'], presetTilt: 24, targetLux: 530, ugr: '14.0 (Chóa đen UGR < 16)' },
        { id: 't3_reading_chill', name: '📖 5. Đọc Sách Khuya Tại Window Seat D7A & Sofa (3000K + S2)', desc: 'Bật Góc Đọc Sách D7A 3000K + Tủ sách S2 phản xạ gián tiếp + Trúc Chỉ P.Thờ giữ hơi ấm', activeCircuits: ['D7A_READ', 'S2', 'W16_W7'], presetTilt: 24, targetLux: 220, ugr: '11.5 (Rất dễ chịu mắt)' }
      ]
    },

    BED_AB: {
      id: 'BED_AB',
      badge: 'P.NGỦ TRỤC A–B (4000K) • 3 CÔNG TẮC ĐỘC LẬP + MINI Φ45',
      title: 'Phòng Ngủ Trục A–B (Chốt 4000K): P.Ngủ Ông Bà (T1) • P.Ngủ 2 (T2) • P.Ngủ 4 (T3)',
      subtitle: 'Đồng bộ 4000K cả 3 lộ công tắc Aqara H1: CT1 Đầu giường Nam (02 Spot 24°) • CT2 Vòng nền (04 DL 65°) • CT3 Cặp Mini Φ45 đuôi giường (cách mép đuôi 200mm, bước 150mm, 0% chói mắt!) • Bỏ 100% nẹp U10/Ray • Tối chill bật LED dây 3000K',
      dims: { w: 4.8, d: 4.9, h: 3.13 },
      defaultTilt: 15,
      defaultBeam: 24,
      targetLuxLabel: '50 Lux (Chill LED 3000K) | 125 Lux (Mini Φ45 + LED) | 340 Lux (Full 3 CT 4000K)',
      optionLabel: 'So sánh Chống Chói: Chốt Final (Mini Φ45 Đuôi Giường 150mm — 0% Chói) ↔ Lỗi Cũ (3 Đèn Giữa Giường 0° Chói Mắt!)',
      cameras: {
        iso:   { pos: [-3.9, 5.2, -5.6], target: [-0.1, 1.0, 0.0], name: '🎥 1. Phối Cảnh P.Ngủ Trục A–B' },
        top:   { pos: [0, 9.6, 0.01], target: [0, 0, 0], name: '🗺️ 2. Mặt Bằng Khoét Lỗ Φ75 + Φ45 (Top-Down)' },
        bed:   { pos: [-0.25, 0.85, 1.55], target: [-0.25, 2.05, -1.25], name: '🛌 3. Nằm Ngửa Trên Giường Nhìn Lên Trần (Test Mini Φ45!)' },
        foot:  { pos: [-1.45, 1.45, -1.15], target: [-0.25, 1.95, 0.35], name: '🔍 4. Soi Cận Cảnh Cặp Mini Φ45 (150mm) & Nguồn Khe Trần' },
        sect:  { pos: [-5.5, 1.65, 0.0], target: [0.1, 1.45, 0.0], name: '📐 5. Mặt Cắt Dọc Bắc – Nam (Đuôi Giường 200mm)' }
      },
      circuits: [
        { id: 'AB_COVE', code: 'LED Hắt 24V (3000K)', name: 'LED Dây COB 24V 3000K Hắt 4 Cạnh Hộp Trần & Khe Rèm Đông D4 (Bật Chill Buổi Tối)', watt: 76, cct: 3000, luxContrib: 50, on: true, aimable: false },
        { id: 'AB_CT1', code: 'CT1 Đầu Giường (24° 4K)', name: '02 Spotlight OSRAM Đen (IMG_2938 · 8W · 4000K · 24°) Rửa Vách Đầu Giường Nam (Bẻ 15°)', watt: 16, cct: 4000, luxContrib: 75, on: true, aimable: true, defaultTilt: 15, defaultYaw: 0, beam: 24 },
        { id: 'AB_CT2', code: 'CT2 Vòng Nền (65° 4K)', name: '04 Downlight OSRAM 65° Đen (IMG_2943 · 10W · 4000K) Khung 1740×1345mm Sáng Đều Phòng', watt: 40, cct: 4000, luxContrib: 195, on: true, aimable: false, beamFixed: 65 },
        { id: 'AB_CT3', code: 'CT3 Mini Φ45 Đuôi Giường (4K)', name: '02 OSRAM Mini Φ45 Đen (6W · 4000K · 24°) Cách Mép Đuôi 200mm, Bước 150mm (0% Chói · Nguồn Giấu Khe Trần)', watt: 12, cct: 4000, luxContrib: 70, on: true, aimable: false, beamFixed: 24 },
        { id: 'AB_BALC', code: 'Ban Công / Sân Đông (IP54)', name: '02 Ống Bơ Nổi OPPLE IP54 3000K Ngoài Ban Công Đông (PN2/4) Hoặc Sân Sau (Ông Bà T1)', watt: 20, cct: 3000, luxContrib: 35, on: true, aimable: false, beamFixed: 36 }
      ],
      scenes: [
        { id: 'ab_full', name: '✅ 1. Bật Đủ 3 Công Tắc 4000K (Sinh Hoạt / Dọn Phòng — 350 Lux)', desc: 'CT1 Đầu giường 24° + CT2 Vòng nền 65° + CT3 Cặp Mini Φ45 đuôi giường 150mm (4000K đồng bộ) + LED 3000K', activeCircuits: ['AB_COVE', 'AB_CT1', 'AB_CT2', 'AB_CT3', 'AB_BALC'], presetTilt: 15, targetLux: 350, ugr: '12.9 (0% chói mắt trên giường)' },
        { id: 'ab_evening', name: '🛋️ 2. Sinh Hoạt Tối Nhẹ Nhàng (Chỉ CT3 Mini Φ45 + LED Hắt 3000K)', desc: 'Tắt CT1 & CT2, bật riêng cặp Mini Φ45 đuôi giường (4000K chiếu lối đi cuối giường) + LED hắt 3000K cực sang!', activeCircuits: ['AB_COVE', 'AB_CT3'], presetTilt: 15, targetLux: 120, ugr: '10.8 (Chống chói tuyệt đối)' },
        { id: 'ab_read', name: '📖 3. Đọc Sách Đầu Giường (CT1 Đầu Giường 24° + LED 3000K)', desc: 'Bật riêng CT1 02 đèn đầu giường rửa vách + LED hắt trần', activeCircuits: ['AB_COVE', 'AB_CT1'], presetTilt: 15, targetLux: 125, ugr: '11.4 (Êm mắt đọc sách)' },
        { id: 'ab_sleep', name: '🌙 4. Chuẩn Bị Đi Ngủ (50 Lux — Chỉ LED Dây 24V 3000K)', desc: 'Tắt cả 3 lộ đèn trần 4000K, chỉ giữ khe hắt LED dây 24V 3000K dịu ấm trước khi ngủ', activeCircuits: ['AB_COVE'], presetTilt: 15, targetLux: 50, ugr: '< 10 (Ngủ sâu)' }
      ]
    },

    BED_BD: {
      id: 'BED_BD',
      badge: 'P.NGỦ TRỤC B–D (4000K) • BỎ RAY LỘ 12 • 3 CT + MINI Φ45',
      title: 'Phòng Ngủ Trục B–D (Chốt 4000K): P.Ngủ 1 (T2) • P.Ngủ 3 (T3) — Đã Bỏ 100% Ray Nam Châm Bàn Học',
      subtitle: 'Đồng bộ 4000K cả 3 công tắc: CT1 Đầu giường Bắc (02 Spot 24°) • CT2 Vòng nền & Bàn học Tây (05 DL 65° thay thế Ray Lộ 12) • CT3 Cặp Mini Φ45 đuôi giường Nam (bước 150mm, cách mép đuôi 200mm, 0% chói!) • Chill tối bật LED dây 3000K',
      dims: { w: 5.8, d: 3.9, h: 3.13 },
      defaultTilt: 15,
      defaultBeam: 24,
      targetLuxLabel: '48 Lux (Chill LED 3000K) | 380 Lux (Học Bài 4000K Bàn Tây) | 0% Chói Đuôi Giường',
      optionLabel: 'So sánh: Chốt Final (Bỏ Ray · 05 DL 65° + Mini Φ45 Đuôi Giường) ↔ Lỗi Cũ (Ray Lộ 12 + Đèn Giữa Giường Chói Mắt)',
      cameras: {
        iso:   { pos: [-4.2, 4.9, 5.2], target: [0.0, 1.0, 0.0], name: '🎥 1. Phối Cảnh P.Ngủ Trục B–D' },
        top:   { pos: [0, 9.8, 0.01], target: [0, 0, 0], name: '🗺️ 2. Mặt Bằng Khoét Lỗ Φ75 + Φ45 (Top-Down)' },
        bed:   { pos: [0.25, 0.85, -1.25], target: [0.25, 1.95, 1.45], name: '🛌 3. Nằm Ngửa Giường Bắc Nhìn Lên Trần (Test Mini Φ45!)' },
        desk:  { pos: [-0.25, 1.35, 0.65], target: [-2.25, 1.05, -0.35], name: '📚 4. Soi Bàn Học Tường Tây (Đã Thay Ray Bằng 65° 4000K)' },
        sect:  { pos: [-6.0, 1.65, 0.0], target: [0.25, 1.45, 0.0], name: '📐 5. Mặt Cắt Dọc Bắc – Nam' }
      },
      circuits: [
        { id: 'BD_COVE', code: 'LED Hắt 24V (3000K)', name: 'LED Dây COB 24V 3000K Hắt 4 Cạnh Ô Trần 2990×2050mm & Khe Rèm Đông D8', watt: 78, cct: 3000, luxContrib: 48, on: true, aimable: false },
        { id: 'BD_CT1', code: 'CT1 Đầu Giường Bắc (24° 4K)', name: '02 Spotlight OSRAM Đen (IMG_2938 · 8W · 4000K · 24°) Rửa Vách Đầu Giường Bắc (Bẻ 15°)', watt: 16, cct: 4000, luxContrib: 75, on: true, aimable: true, defaultTilt: 15, defaultYaw: 180, beam: 24 },
        { id: 'BD_CT2', code: 'CT2 Vòng Nền & Bàn Học (65° 4K)', name: '05 Downlight OSRAM 65° Đen (IMG_2943 · 10W · 4000K): Phủ Đều Phòng & Bàn Học Tây (Bỏ 100% Ray Lộ 12)', watt: 50, cct: 4000, luxContrib: 245, on: true, aimable: false, beamFixed: 65 },
        { id: 'BD_CT3', code: 'CT3 Mini Φ45 Đuôi Giường (4K)', name: '02 OSRAM Mini Φ45 Đen (6W · 4000K · 24°) Cách Mép Đuôi Nam 200mm, Bước 150mm (0% Chói!)', watt: 12, cct: 4000, luxContrib: 70, on: true, aimable: false, beamFixed: 24 },
        { id: 'BD_BALC', code: 'Ban Công Đông (IP54)', name: '01 Ống Bơ Nổi OPPLE IP54 3000K Ngoài Ban Công Đông Cửa Lùa D8', watt: 10, cct: 3000, luxContrib: 30, on: true, aimable: false, beamFixed: 36 }
      ],
      scenes: [
        { id: 'bd_full', name: '✅ 1. Bật Đủ 3 Công Tắc 4000K (Học Bài & Sinh Hoạt — 390 Lux)', desc: 'CT1 Đầu giường 24° + CT2 05 bóng 65° phủ sáng cả Bàn học Tây (không cần Ray 48V!) + CT3 Mini Φ45 đuôi giường', activeCircuits: ['BD_COVE', 'BD_CT1', 'BD_CT2', 'BD_CT3', 'BD_BALC'], presetTilt: 15, targetLux: 390, ugr: '13.0 (Chóa đen UGR < 16)' },
        { id: 'bd_study', name: '📚 2. Học Bài Tường Tây Chống Cận (CT2 65° 4000K + LED)', desc: 'Bật CT2 (05 bóng OSRAM 65° 4000K CRI 97 sáng rõ bàn học Tây không bóng lưng) + LED hắt 3000K', activeCircuits: ['BD_COVE', 'BD_CT2'], presetTilt: 15, targetLux: 340, ugr: '13.2 (Chuẩn học tập)' },
        { id: 'bd_chill', name: '🛋️ 3. Thư Giãn Tối (Chỉ CT3 Mini Φ45 Đuôi Giường + LED 3000K)', desc: 'Ánh sáng cuối giường gọn gàng, nằm ngửa 0% chói mắt', activeCircuits: ['BD_COVE', 'BD_CT3'], presetTilt: 15, targetLux: 118, ugr: '10.6 (Không chói mắt)' },
        { id: 'bd_sleep', name: '🌙 4. Đi Ngủ (48 Lux — Chỉ LED Hắt 24V 3000K)', desc: 'Tắt hết đèn âm trần 4000K, chỉ giữ khe hắt trần vàng dịu 3000K', activeCircuits: ['BD_COVE'], presetTilt: 15, targetLux: 48, ugr: '< 10 (Ngủ sâu)' }
      ]
    },

    TUM_WC: {
      id: 'TUM_WC',
      badge: 'TẦNG TUM (TRẦN NHÔM BASI + OPPLE) & CHUẨN WC (GƯƠNG 380MM)',
      title: 'Tầng Tum (07 OPPLE Trong Nhà + Trần Nhôm Basi Lắp 15 Ống Bơ IP54) & Mô Phỏng WC Chuẩn (Dịch Đèn Gương 380mm + Bồn Cầu)',
      subtitle: 'Bên Trái: Tầng Tum (Hành lang & Kho Solar khoét 07 lỗ OPPLE Rc-U 9W 55° · Ngoài trời Sân Trước/BBQ/Giặt Phơi dùng Trần Nhôm Basi lắp nổi 15 Ống bơ OPPLE IP54) • Bên Phải: WC Chuẩn 05 lỗ Φ75 (02 Lavabo dịch gương 380mm + Sảnh + Tắm IP44 + Bồn cầu IP44)',
      dims: { w: 11.2, d: 6.4, h: 3.13 },
      defaultTilt: 0,
      defaultBeam: 36,
      targetLuxLabel: '180–260 Lux (Sân BBQ & Giặt Phơi Tum) | 380 Lux (Soi Gương WC 380mm Không Sập Bóng)',
      optionLabel: 'So sánh Lavabo WC: Chốt Final (Dịch Gương 380mm Sáng Rõ Mặt) ↔ Lỗi Cũ (Đèn Sát Lưng Đổ Bóng Hốc Mắt!)',
      cameras: {
        iso:   { pos: [0.4, 7.2, 9.8], target: [0.0, 1.0, 0.0], name: '🎥 1. Tổng Thể Tầng Tum Basi & WC Chuẩn' },
        top:   { pos: [0, 12.6, 0.01], target: [0, 0, 0], name: '🗺️ 2. Mặt Bằng Tum & WC (Top-Down)' },
        basi:  { pos: [-5.6, 2.05, 3.85], target: [-1.8, 2.35, -1.05], name: '🪵 3. Soi Trần Nhôm Basi & Ống Bơ Nổi IP54 Tum' },
        wc:    { pos: [4.25, 1.55, 2.15], target: [2.65, 1.35, -0.35], name: '🪞 4. Đứng Soi Gương WC (Test Khoảng Cách 380mm!)' },
        kho:   { pos: [-1.65, 1.65, 3.65], target: [-1.65, 1.55, 0.45], name: '🪜 5. Hành Lang Thang & Kho Solar (07 OPPLE 9W)' }
      },
      circuits: [
        { id: 'TUM_IN', code: 'OPPLE Rc-U Trong Nhà (07 Bóng)', name: '07 Downlight OPPLE Rc-U 9W 55° Lòng Đen 4000K (04 Hành Lang Thang + 03 Kho Solar) + LED Khe Hắt L2', watt: 98, cct: 4000, luxContrib: 165, on: true, aimable: false, beamFixed: 55 },
        { id: 'TUM_BBQ', code: 'Trần Basi BBQ & Sân Trước (11 Bộ)', name: '11 Ống Bơ Nổi OPPLE IP54 12W 3000K Lắp Nổi Dưới Trần Nhôm Basi (03 Sân Trước + 08 Lam BBQ/Yoga)', watt: 132, cct: 3000, luxContrib: 195, on: true, aimable: false, beamFixed: 36 },
        { id: 'TUM_DRY', code: 'Sân Giặt Phơi Tum (04 Bộ 4K)', name: '04 Ống Bơ Nổi OPPLE IP54 10–12W 4000K (Ánh Sáng Trung Tính Rõ Nét Cho Khu Giặt Phơi)', watt: 44, cct: 4000, luxContrib: 185, on: true, aimable: false, beamFixed: 36 },
        { id: 'WC_LAV', code: 'WC Lavabo 380mm & Sảnh (03 Bóng)', name: '03 Downlight OSRAM 65° Đen 10W 4000K: 02 Bóng Lavabo Dịch Cách Tường Gương Đúng 380mm + 01 Giữa Sảnh', watt: 30, cct: 4000, luxContrib: 245, on: true, aimable: false, beamFixed: 65 },
        { id: 'WC_WET', code: 'WC Tắm & Bồn Cầu IP44 (02 Bóng)', name: '02 Spotlight OSRAM 8W 36° 4000K Chống Ẩm IP44 (01 Vách Tắm Kính + 01 Bổ Sung Buồng Bồn Cầu)', watt: 16, cct: 4000, luxContrib: 145, on: true, aimable: false, beamFixed: 36 },
        { id: 'WC_LED', code: 'WC LED Gương & Trần IP68', name: 'Dải LED Đúc Đặc 24V IP68 4000K Hắt Gương Lavabo & Khe Hắt WC (Nguồn Riêng 200W IP67)', watt: 32, cct: 4000, luxContrib: 65, on: true, aimable: false }
      ],
      scenes: [
        { id: 'tum_all', name: '✨ 1. Toàn Cảnh Tầng Tum (Trần Nhôm Basi) & Chuẩn WC 380mm', desc: 'Bật đủ 07 OPPLE trong nhà + 15 Ống bơ nổi IP54 Trần nhôm Basi (3000K BBQ + 4000K Giặt phơi) + WC 05 bóng', activeCircuits: ['TUM_IN', 'TUM_BBQ', 'TUM_DRY', 'WC_LAV', 'WC_WET', 'WC_LED'], presetTilt: 0, targetLux: 380, ugr: '13.4 (IP54 chống mưa 100%)' },
        { id: 'tum_bbq', name: '🍖 2. Tiệc BBQ Sân Thượng Buổi Tối (Trần Nhôm Basi 3000K)', desc: 'Chỉ bật 11 Ống bơ nổi IP54 3000K dưới Trần nhôm Basi + Hành lang thang OPPLE — Ấm cúng như rooftop lounge', activeCircuits: ['TUM_IN', 'TUM_BBQ'], presetTilt: 0, targetLux: 210, ugr: '12.2 (Ấm cúng ngoài trời)' },
        { id: 'tum_laundry', name: '🧺 3. Giặt Phơi Buổi Tối Rõ Nét (4000K Sân Phơi + Kho Solar)', desc: 'Bật 04 Ống bơ nổi IP54 4000K khu Sân phơi + 07 OPPLE trong nhà', activeCircuits: ['TUM_IN', 'TUM_DRY'], presetTilt: 0, targetLux: 245, ugr: '13.6 (Sáng rõ màu vải)' },
        { id: 'wc_day', name: '🪞 4. Soi Gương & Tắm Chuẩn WC (Lavabo 380mm + Bồn Cầu IP44)', desc: 'Bật đủ 05 bóng WC + LED Gương IP68 — Bấm Camera 4 để kiểm tra vị trí 380mm không đổ bóng mắt', activeCircuits: ['WC_LAV', 'WC_WET', 'WC_LED'], presetTilt: 0, targetLux: 390, ugr: '13.0 (Soi gương sắc nét)' },
        { id: 'wc_night', name: '🌙 5. Đi WC Sau 22h Đêm (Chỉ Bật LED Gương 24V IP68 — 65 Lux)', desc: 'Cảm biến hiện diện tự bật riêng LED Gương dịu mắt, không làm tỉnh giấc', activeCircuits: ['WC_LED'], presetTilt: 0, targetLux: 65, ugr: '< 10 (Dịu mắt đêm)' }
      ]
    }
  };

  function createStudioInstance(rootEl) {
    if (!rootEl || typeof THREE === 'undefined') return null;

    const canvasWrap = rootEl.querySelector('.opple-3d-canvas-wrap');
    const hudOverlay = rootEl.querySelector('.opple-3d-labels-layer');
    if (!canvasWrap) return null;

    let currentZoneId = 'T1';
    let currentSceneId = 'guest';
    let masterTiltDeg = 0;
    let masterYawDeg = 0;
    let masterBeamDeg = 36;
    let showCones = true;
    let showHeatmap = true;
    let showLabels = true;
    let altOptionActive = false;
    let autoRotate = false;
    let isSimulationRunning = true;
    let rafId = null;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060b13);

    const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.1, 100);
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    canvasWrap.insertBefore(renderer.domElement, canvasWrap.firstChild);

    const orbit = {
      theta: 0.06,
      phi: 0.96,
      radius: 11.5,
      target: new THREE.Vector3(0, 1.0, -0.1),
      isDragging: false,
      isPanning: false,
      prevX: 0,
      prevY: 0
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
      orbit.radius = Math.max(1.6, Math.min(22, orbit.radius + e.deltaY * 0.006));
      updateCameraTransform();
    }, { passive: false });

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    scene.add(new THREE.AmbientLight(0x8fa8c8, 0.27));
    scene.add(new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.24));

    let fixtureNodes = [];
    let coveStrips = [];
    let heatmapMeshes = [];
    let labelAnchors = [];
    let fanRotors = [];
    let glareWarningMesh = null;

    // ==================== 3D ARCHITECTURAL & FIXTURE PRIMITIVES ====================
    function addBox(x, y, z, w, h, d, colorHex, opacity = 1) {
      const mat = new THREE.MeshStandardMaterial({
        color: colorHex,
        roughness: 0.62,
        metalness: 0.1,
        transparent: opacity < 1,
        opacity
      });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      mesh.position.set(x, y + h / 2, z);
      rootGroup.add(mesh);
      return mesh;
    }

    function addLinearACSlot(x, y, z, w, d) {
      const g = new THREE.Group();
      g.position.set(x, y - 0.012, z);
      g.add(new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.02, d + 0.04), new THREE.MeshBasicMaterial({ color: 0x94a3b8 })));
      g.add(new THREE.Mesh(new THREE.BoxGeometry(w, 0.026, d), new THREE.MeshBasicMaterial({ color: 0x020617 })));
      rootGroup.add(g);
    }

    function buildRoomShell(w, d, h) {
      const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(w, d),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.68, metalness: 0.06 })
      );
      floor.rotation.x = -Math.PI / 2;
      rootGroup.add(floor);

      const grid = new THREE.GridHelper(Math.max(w, d), Math.round(Math.max(w, d) * 2), 0x334155, 0x1e293b);
      grid.position.y = 0.004;
      rootGroup.add(grid);

      const wallMat = new THREE.MeshStandardMaterial({ color: 0x263548, roughness: 0.82, side: THREE.DoubleSide });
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

      const ceil = new THREE.Mesh(
        new THREE.PlaneGeometry(w, d),
        new THREE.MeshStandardMaterial({ color: 0x334155, transparent: true, opacity: 0.30, side: THREE.DoubleSide, depthWrite: false })
      );
      ceil.rotation.x = Math.PI / 2;
      ceil.position.y = h;
      rootGroup.add(ceil);

      const line = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(w, h, d)),
        new THREE.LineBasicMaterial({ color: 0x475569 })
      );
      line.position.y = h / 2;
      rootGroup.add(line);
    }

    function createCoveStrip(opts) {
      const { x, y, z, w, d, circuitId, colorHex = 0xffd082, intensity = 0.36 } = opts;
      const mat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.94 });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, 0.035, d), mat);
      mesh.position.set(x, y, z);
      rootGroup.add(mesh);

      const glowMat = new THREE.MeshBasicMaterial({
        color: colorHex, transparent: true, opacity: 0.22,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const glowMesh = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.32, d + 0.32), glowMat);
      glowMesh.rotation.x = Math.PI / 2;
      glowMesh.position.set(x, y + 0.04, z);
      rootGroup.add(glowMesh);

      const light = new THREE.PointLight(colorHex, intensity, 4.8, 1.5);
      light.position.set(x, y - 0.1, z);
      rootGroup.add(light);

      const strip = { mesh, mat, glowMesh, glowMat, light, circuitId, colorHex, intensity };
      coveStrips.push(strip);
      return strip;
    }

    function addFourSidedCoffer(x, y, z, w, d, circuitId, colorHex = 0xffd082) {
      const stepLine = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0.12, d)),
        new THREE.LineBasicMaterial({ color: 0xf59e0b })
      );
      stepLine.position.set(x, y - 0.06, z);
      rootGroup.add(stepLine);

      createCoveStrip({ x, y: y - 0.10, z: z - d / 2, w, d: 0.07, circuitId, colorHex });
      createCoveStrip({ x, y: y - 0.10, z: z + d / 2, w, d: 0.07, circuitId, colorHex });
      createCoveStrip({ x: x - w / 2, y: y - 0.10, z, w: 0.07, d, circuitId, colorHex });
      createCoveStrip({ x: x + w / 2, y: y - 0.10, z, w: 0.07, d, circuitId, colorHex });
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

      const strip = { mesh, mat, glowMesh, glowMat, light, circuitId, colorHex, intensity: 0.55 };
      coveStrips.push(strip);
      return strip;
    }

    // Ceiling Fan (supports Panasonic Ø1.50m no-light mode when hasLight: false!)
    function createCeilingFanWithLight(opts) {
      const { x, y, z, circuitId, colorHex = 0xffe4b8, hasLight = true } = opts;
      const fanGroup = new THREE.Group();
      fanGroup.position.set(x, y, z);

      const metalMat = new THREE.MeshStandardMaterial({ color: hasLight ? 0xd97706 : 0x334155, metalness: 0.55, roughness: 0.35 });
      const canopy = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.06, 20), metalMat);
      canopy.position.y = -0.03;
      fanGroup.add(canopy);

      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.30, 16), metalMat);
      rod.position.y = -0.18;
      fanGroup.add(rod);

      const motor = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.16, 0.09, 28),
        new THREE.MeshStandardMaterial({ color: hasLight ? 0x334155 : 0x1e293b, metalness: 0.45, roughness: 0.35 })
      );
      motor.position.y = -0.34;
      fanGroup.add(motor);

      const rotorGroup = new THREE.Group();
      rotorGroup.position.y = -0.34;
      const bladeLen = hasLight ? 0.54 : 0.62; // Panasonic Ø1.50m (R=0.75m)
      const bladeGeo = new THREE.BoxGeometry(bladeLen, 0.014, 0.125);
      bladeGeo.translate(bladeLen * 0.5 + 0.12, 0, 0);
      const bladeMat = new THREE.MeshStandardMaterial({ color: hasLight ? 0x92400e : 0x475569, roughness: 0.45 });
      for (let i = 0; i < 5; i++) {
        const blade = new THREE.Mesh(bladeGeo, bladeMat);
        blade.rotation.y = (i * Math.PI * 2) / 5;
        blade.rotation.x = 0.08;
        rotorGroup.add(blade);
      }
      fanGroup.add(rotorGroup);
      fanRotors.push({ rotorGroup, circuitId });

      if (hasLight) {
        const dome = new THREE.Mesh(
          new THREE.CylinderGeometry(0.15, 0.12, 0.06, 24),
          new THREE.MeshBasicMaterial({ color: colorHex })
        );
        dome.position.y = -0.40;
        fanGroup.add(dome);
        rootGroup.add(fanGroup);
        return createFixtureLight({
          x, y: y - 0.42, z, circuitId, colorHex, watt: 24,
          baseTiltDeg: 0, baseYawDeg: 0, beamDeg: 65,
          fixtureKind: 'fan', cutoutMm: 75
        });
      }

      // Panasonic no-light matte bottom cap
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.11, 0.04, 24),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.4, roughness: 0.4 })
      );
      cap.position.y = -0.39;
      fanGroup.add(cap);
      rootGroup.add(fanGroup);
      return null;
    }

    // Altar Room Warm Lantern Pendant (Đèn lồng thả trần sát trần L16 ~45cm)
    function createAltarLantern(opts) {
      const { x, y, z, circuitId, colorHex = 0xffb24c } = opts;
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

      const glowMat = new THREE.MeshBasicMaterial({
        color: colorHex, transparent: true, opacity: 0.20,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const glowMesh = new THREE.Mesh(new THREE.SphereGeometry(0.48, 20, 16), glowMat);
      glowMesh.position.set(x, y - 0.34, z);
      rootGroup.add(glowMesh);

      const light = new THREE.PointLight(colorHex, 0.48, 4.6, 1.4);
      light.position.set(x, y - 0.40, z);
      rootGroup.add(light);

      coveStrips.push({ mesh: body, mat: bodyMat, glowMesh, glowMat, light, circuitId, colorHex, intensity: 0.48 });
    }

    // Unified Realistic Fixture Builder:
    // fixtureKind: 'dl65' (Φ75 black baffle), 'spot' (Φ75 IMG_2938 aimable), 'mini45' (Φ45 pink-tagged micro), 'opple' (Φ75 55°), 'surface' (OPPLE IP54 cylinder)
    function createFixtureLight(opts) {
      const {
        x, y, z,
        circuitId,
        colorHex = 0xfff7e8,
        watt = 10,
        baseTiltDeg = 0,
        baseYawDeg = 0,
        beamDeg = 65,
        cutoutMm = 75,
        fixtureKind = 'dl65'
      } = opts;

      const holder = new THREE.Group();
      holder.position.set(x, y, z);

      let emitOffsetY = -0.008;

      if (fixtureKind === 'surface') {
        // 3D Surface-Mounted Cylinder (Ống bơ nổi OPPLE IP54 — protruding 11cm down!)
        const can = new THREE.Mesh(
          new THREE.CylinderGeometry(0.052, 0.052, 0.11, 22),
          new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.45 })
        );
        can.position.y = -0.055;
        holder.add(can);
        emitOffsetY = -0.112;
      } else if (fixtureKind !== 'fan') {
        // Recessed Trim Ring + Matte Black Anti-Glare Baffle (Φ75mm vs Mini Φ45mm)
        const outerR = cutoutMm === 45 ? 0.036 : 0.056;
        const innerR = outerR * 0.66;
        const trimColor = fixtureKind === 'mini45' ? 0xf472b6 : (fixtureKind === 'opple' ? 0x38bdf8 : 0xe2e8f0);
        const trimMesh = new THREE.Mesh(
          new THREE.RingGeometry(innerR, outerR, 24),
          new THREE.MeshBasicMaterial({ color: trimColor, side: THREE.DoubleSide })
        );
        trimMesh.rotation.x = Math.PI / 2;
        trimMesh.position.y = -0.004;
        holder.add(trimMesh);

        // Deep matte black anti-glare inner baffle (Lòng đen chống chói!)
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

      // Aiming arrow only for aimable spotlights (clean look for 65° flood downlights!)
      const showArrow = (fixtureKind === 'spot');
      const arrowHelper = new THREE.ArrowHelper(
        new THREE.Vector3(0, -1, 0),
        new THREE.Vector3(0, emitOffsetY - 0.01, 0),
        0.42, 0x38bdf8, 0.11, 0.06
      );
      arrowHelper.visible = showArrow;
      gimbalTilt.add(arrowHelper);

      // Volumetric Light Cone
      const coneLen = Math.max(1.6, y - 0.08);
      const visualBeam = Math.min(beamDeg, 58); // Cap visual cone angle slightly so 65° rooms stay crisp and readable
      const halfAngleRad = THREE.MathUtils.degToRad(visualBeam * 0.5);
      const coneRadius = Math.tan(halfAngleRad) * coneLen;
      const coneGeo = new THREE.ConeGeometry(coneRadius, coneLen, 26, 1, true);
      coneGeo.translate(0, -coneLen / 2, 0);
      const coneMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: beamDeg >= 55 ? 0.085 : 0.15,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      const coneMesh = new THREE.Mesh(coneGeo, coneMat);
      coneMesh.position.y = emitOffsetY;
      gimbalTilt.add(coneMesh);

      // Floor Light Pool
      const poolRadius = Math.min(1.65, Math.max(0.36, coneRadius * 0.92));
      const poolMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: beamDeg >= 55 ? 0.18 : 0.27,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide
      });
      const poolMesh = new THREE.Mesh(new THREE.CircleGeometry(poolRadius, 26), poolMat);
      poolMesh.rotation.x = -Math.PI / 2;
      poolMesh.position.set(x, 0.016, z);
      rootGroup.add(poolMesh);

      // Balanced Three.js PointLight (keeps GPU fast & lighting accurate)
      const ptIntensity = watt >= 12 ? 0.44 : (watt >= 9 ? 0.34 : 0.28);
      const pointLight = new THREE.PointLight(colorHex, ptIntensity, 4.8, 1.65);
      pointLight.position.set(0, -coneLen * 0.45, 0);
      gimbalTilt.add(pointLight);

      rootGroup.add(holder);

      const node = {
        holder, gimbalYaw, gimbalTilt, lensMat,
        coneMesh, coneMat, poolMesh, poolMat, pointLight, arrowHelper,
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

      const mat = new THREE.MeshBasicMaterial({
        color: hex, transparent: true, opacity: 0.30,
        side: THREE.DoubleSide, depthWrite: false
      });
      const mesh = new THREE.Mesh(new THREE.CircleGeometry(radius, 32), mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set(x, y, z);
      rootGroup.add(mesh);
      heatmapMeshes.push({ mesh, mat, circuitId });
    }

    // ==================== ZONE 1: TẦNG 1 FINAL ====================
    function buildZoneT1() {
      const { w, d, h } = ZONE_CONFIGS.T1.dims;
      buildRoomShell(w, d, h);

      // Vách ngăn & Cột kết cấu Trục 2 & Trục B
      addBox(-1.10, 0, -2.55, 0.22, h, 0.95, 0x475569);
      addBox(-1.10, 0, 1.15, 0.22, h, 0.65, 0x475569);
      addBox(-4.35, 0, 1.15, 1.65, h, 0.18, 0x334155);

      // --- 1. TIỀN SẢNH (Tây Nam) ---
      // Tủ giày kịch trần sâu 400mm sát tường Nam (z = +2.92)
      addBox(-2.85, 0, 2.92, 2.15, 2.90, 0.40, 0x78350f, 0.90);

      if (!altOptionActive) {
        // CHỐT FINAL: TRẦN PHẲNG +3.400m — KHÔNG GIẬT CẤP, KHÔNG LED DÂY SẢNH!
        // 03 lỗ Φ75 thẳng tâm dọc (cách tường Tây/Đông 1065mm, bước 562-562mm, lỗ Nam cách tường sau tủ giày 845mm)
        [1.48, 2.04, 2.60].forEach((zp) => {
          createFixtureLight({
            x: -2.85, y: h - 0.13, z: zp,
            circuitId: 'L1', colorHex: cctToHex(4000), watt: 10,
            beamDeg: 65, cutoutMm: 75, fixtureKind: 'dl65'
          });
        });
      } else {
        // SO SÁNH BẢN CŨ: Ô giật cấp + LED dây + 4 góc sát mép tường
        addFourSidedCoffer(-2.85, h, 2.05, 2.05, 1.12, 'L4', cctToHex(3000));
        [[-3.85, 1.50], [-1.85, 1.50], [-3.85, 2.60], [-1.85, 2.60]].forEach(([xp, zp]) => {
          createFixtureLight({
            x: xp, y: h - 0.13, z: zp,
            circuitId: 'L1', colorHex: cctToHex(4000), watt: 10,
            beamDeg: 65, cutoutMm: 75, fixtureKind: 'dl65'
          });
        });
      }

      // Hiên trước (02 Ống bơ nổi OPPLE IP54 3000K)
      [-4.95].forEach((xp) => {
        [1.70, 2.55].forEach((zp) => {
          createFixtureLight({
            x: xp, y: h - 0.13, z: zp,
            circuitId: 'L4A', colorHex: cctToHex(3000), watt: 10,
            beamDeg: 36, fixtureKind: 'surface'
          });
        });
      });

      // --- 2. PHÒNG KHÁCH (Tây Bắc — BỎ 100% RAY NAM CHÂM & 3 MINI CŨ) ---
      addFourSidedCoffer(-3.15, h, -0.80, 2.15, 2.75, 'L4', cctToHex(3000));
      createCoveStrip({ x: -5.35, y: h - 0.08, z: -0.80, w: 0.10, d: 3.40, circuitId: 'L4', colorHex: cctToHex(3000) });
      addLinearACSlot(-4.35, h - 0.10, -0.80, 0.16, 1.25);
      addLinearACSlot(-1.95, h - 0.10, -0.80, 0.16, 1.25);

      // Nội thất Phòng Khách
      addBox(-3.15, 0, 0.45, 2.75, 0.44, 0.88, 0x475569);
      addBox(-3.15, 0.44, 0.82, 2.75, 0.42, 0.16, 0x64748b);
      addBox(-4.35, 0, -0.35, 0.85, 0.44, 1.55, 0x475569);
      addBox(-3.15, 0, -0.80, 1.30, 0.38, 0.75, 0xd97706);
      addBox(-3.15, 0, -2.70, 2.65, 0.46, 0.42, 0x334155);
      addBox(-3.15, 0.72, -2.86, 1.85, 1.05, 0.06, 0x0f172a);

      // L3: 12 bóng OSRAM 65° Đen (IMG_2943) xếp 4×4 ngoài 2 khe gió
      [-4.95, -3.75, -2.55, -1.35].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.13, z: -2.48, circuitId: 'L3', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
        createFixtureLight({ x: xp, y: h - 0.13, z: 0.85, circuitId: 'L3', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      [-1.35, -0.25].forEach((zp) => {
        createFixtureLight({ x: -4.95, y: h - 0.13, z: zp, circuitId: 'L3', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
        createFixtureLight({ x: -1.35, y: h - 0.13, z: zp, circuitId: 'L3', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });

      // L6: Quạt Trần Panasonic 5 Cánh DC Không Đèn Tâm Phòng Khách (Ø1,50m)
      createCeilingFanWithLight({ x: -3.15, y: h, z: -0.80, circuitId: 'L6', hasLight: false });

      // --- 3. PHÒNG ĂN (KHUNG 2×2 THOÁT QUẠT PANASONIC Ø1,50M) & THÔNG TẦNG L7 ---
      addBox(0.45, 0, -0.65, 2.05, 0.76, 0.98, 0x92400e);
      addLinearACSlot(1.42, h - 0.13, -0.65, 0.16, 1.25);
      createCeilingFanWithLight({ x: 0.45, y: h - 0.13, z: -0.65, circuitId: 'L6A', hasLight: false });

      // L5A: Khung 2×2 quanh Quạt Panasonic L6A (1400×1725mm -> 0% chớp cánh Ø1.5m!) + 03 cột Đông + 02 HL Nam = 09 bóng!
      [[-0.25, -1.52], [1.15, -1.52], [-0.25, 0.20], [1.15, 0.20]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.13, z: zp, circuitId: 'L5A', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      [-2.15, -1.05, 0.05, 1.15].forEach((zp) => {
        createFixtureLight({ x: 1.72, y: h - 0.13, z: zp, circuitId: 'L5A', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      createFixtureLight({ x: 0.45, y: h - 0.13, z: 1.45, circuitId: 'L5A', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      // L7 Thông tầng T1 (Cửa kính lùa D2 + Mái kính đẩy lên Tum -> 02 Đèn hắt tường 2 đầu IP65 12W 3000K tại +2.2m!)
      addBox(0.45, 0, -1.85, 1.80, 2.70, 0.05, 0x38bdf8, 0.24); // Cửa kính D2 ngăn Thông tầng
      [-0.35, 1.25].forEach((xp) => {
        createFixtureLight({ x: xp, y: 2.20, z: -2.45, circuitId: 'L7', colorHex: cctToHex(3000), watt: 12, beamDeg: 65, fixtureKind: 'surface' });
      });

      // --- 4. BẾP CHỮ L & ĐẢO BẾP (36° CHỐT FINAL) ---
      addBox(2.45, 0, 0.35, 0.78, 0.88, 1.55, 0x64748b); // Đảo bếp đá sáng
      addBox(2.45, 0.88, 0.35, 0.82, 0.04, 1.58, 0xe2e8f0);
      addBox(3.75, 0, -2.60, 3.05, 0.86, 0.62, 0x334155);
      addBox(3.75, 1.45, -2.72, 3.05, 0.85, 0.38, 0x475569);
      addBox(5.05, 0, -1.05, 0.62, 2.25, 2.40, 0x334155);
      addLinearACSlot(3.05, h - 0.13, -1.05, 0.16, 1.20);
      addLinearACSlot(4.35, h - 0.13, -1.05, 0.16, 1.20);

      // LED thanh đáy tủ bếp L10 (4000K)
      createCoveStrip({ x: 3.75, y: 1.43, z: -2.52, w: 2.92, d: 0.08, circuitId: 'L12_BEP', colorHex: cctToHex(4000) });

      // L12 [4d]: Cụm 03 bóng OSRAM Spot Đảo Bếp bước 250-250mm — GÓC 36° RỘNG ÊM!
      const islandBeam = altOptionActive ? 24 : 36;
      [0.10, 0.35, 0.60].forEach((zp) => {
        createFixtureLight({
          x: 2.45, y: h - 0.13, z: zp,
          circuitId: 'L12_DAO', colorHex: cctToHex(4000), watt: 8,
          baseTiltDeg: 0, baseYawDeg: 0, beamDeg: islandBeam, cutoutMm: 75, fixtureKind: 'spot'
        });
      });

      // L12 Bếp: 04 bóng 65° Đen (3 ngang Bắc cách tường 1000mm + 1 nhánh Đông)
      [2.50, 3.65, 4.80].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.13, z: -2.10, circuitId: 'L12_BEP', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      createFixtureLight({ x: 3.75, y: h - 0.13, z: -0.95, circuitId: 'L12_BEP', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      // Sân sau giặt phơi (03 Ống bơ nổi OPPLE IP54 4000K)
      [-1.85, 0.25, 2.25].forEach((zp) => {
        createFixtureLight({ x: 5.45, y: h - 0.13, z: zp, circuitId: 'L4A', colorHex: cctToHex(4000), watt: 12, beamDeg: 36, fixtureKind: 'surface' });
      });

      // Heatmap
      createHeatmapPatch(-2.85, 0.03, 2.04, 0.90, 320, 'L1');
      createHeatmapPatch(-3.15, 0.40, -0.80, 1.30, 306, 'L3');
      createHeatmapPatch(0.45, 0.78, -0.65, 1.10, 307, 'L5A');
      createHeatmapPatch(0.45, 0.03, -2.45, 0.85, 134, 'L7');
      createHeatmapPatch(2.45, 0.93, 0.35, 0.85, 480, 'L12_DAO');
      createHeatmapPatch(3.75, 0.88, -2.05, 1.15, 550, 'L12_BEP');

      labelAnchors = [
        { pos: new THREE.Vector3(-2.85, 2.75, 2.15), text: !altOptionActive ? 'Sảnh Phẳng +3.4m (Bỏ LED): 3 Bóng Φ75' : 'Cũ: Sảnh 4 Góc Sát Tường', cls: 'sky' },
        { pos: new THREE.Vector3(-3.35, 2.85, -1.05), text: 'P.Khách: 12 Bóng 65° (306 lx) + Quạt Panasonic L6', cls: 'amber' },
        { pos: new THREE.Vector3(0.45, 2.65, -0.85), text: 'Bàn Ăn 2×2 (307 lx · 0% Chớp) + Quạt Panasonic L6A', cls: 'emerald' },
        { pos: new THREE.Vector3(0.45, 2.35, -2.45), text: 'Thông Tầng L7: 02 Đèn Tường IP65 3K (+2.2m)', cls: 'amber' },
        { pos: new THREE.Vector3(2.45, 1.85, 0.55), text: !altOptionActive ? 'Đảo Bếp [4d]: 3 Spot 36° (250mm)' : 'Cũ: Đảo 24° Hẹp', cls: 'rose' },
        { pos: new THREE.Vector3(3.85, 2.75, -2.05), text: 'Bếp L: 4 Bóng 65° + LED Tủ (550 Lux)', cls: 'purple' }
      ];
    }

    // ==================== ZONE 2: TẦNG 2 MASTER PA2 + PANTRY RO D7A ====================
    function buildZoneT2() {
      const { w, d, h } = ZONE_CONFIGS.T2.dims;
      buildRoomShell(w, d, h);

      // Dịch tâm Master hơi sang trái (mx = -0.45) để bên Đông (x = +2.25) dựng luôn ô Pantry RO D7A (1.80×1.65m)!
      const mx = -0.45;

      // 1) Tường Tây & Logia 01
      addBox(mx - 1.72, 0, -3.45, 0.14, h, 0.40, 0x334155);
      addBox(mx - 1.72, 0, -0.74, 0.14, h, 0.35, 0x334155);
      addBox(mx - 1.72, 0, -2.10, 0.06, 2.55, 2.40, 0x38bdf8, 0.24);
      addBox(mx - 2.32, 0.01, -2.15, 1.18, 0.04, 3.00, 0x334155);
      addBox(mx - 2.90, 0, -2.15, 0.06, 1.10, 3.00, 0x38bdf8, 0.30);

      // 3 Ống bơ nổi OPPLE IP54 Logia 01 (3000K)
      [-3.05, -2.10, -1.15].forEach((zp) => {
        createFixtureLight({ x: mx - 2.32, y: h - 0.12, z: zp, circuitId: 'M20', colorHex: cctToHex(3000), watt: 10, beamDeg: 36, fixtureKind: 'surface' });
      });

      // 2) Tường Đông Master & Hốc Tủ #3 + Cửa O1
      addBox(mx + 1.72, 0, -3.18, 0.06, 2.60, 0.75, 0x38bdf8, 0.28);
      addBox(mx + 1.72, 0, -0.05, 0.08, 2.35, 0.88, 0x78350f, 0.55); // Cửa O1
      addBox(mx + 1.72, 0, 1.25, 0.14, h, 1.65, 0x334155);

      // --- KHU NGỦ BẮC (HỘP TRẦN PA2 2.60×2.15m) ---
      addBox(mx, 0, -3.56, 3.36, 2.85, 0.10, 0x78350f); // Vách đầu giường gỗ xương cá
      addBox(mx, 0, -2.42, 2.00, 0.44, 2.15, 0x475569); // Giường King
      addBox(mx, 0.44, -2.40, 1.86, 0.12, 2.02, 0xe2e8f0);
      addBox(mx - 0.48, 0.56, -3.16, 0.68, 0.14, 0.42, 0xf8fafc);
      addBox(mx + 0.48, 0.56, -3.16, 0.68, 0.14, 0.42, 0xf8fafc);
      addBox(mx, 0.57, -1.66, 1.88, 0.04, 0.48, 0xea580c);
      addBox(mx - 1.32, 0.32, -3.32, 0.54, 0.24, 0.42, 0x451a03);
      addBox(mx + 1.32, 0.32, -3.32, 0.54, 0.24, 0.42, 0x451a03);

      // Tủ Áo Âm Tường #3 (Đông Khu Ngủ)
      addBox(mx + 1.98, 0, -1.75, 0.58, 2.95, 2.00, 0x78350f, 0.86);
      createCoveStrip({ x: mx + 1.68, y: 2.35, z: -1.75, w: 0.05, d: 1.82, circuitId: 'M19', colorHex: cctToHex(3000) });

      // Hộp trần Khu Ngủ (+3.080m) + Vành bo trơn dầm Bắc D3.8 500mm (+2.920m, KHÔNG xẻ LED bụng dầm!) + Khe rèm Logia
      addBox(mx, h - 0.16, -3.35, 3.44, 0.16, 0.50, 0x475569, 0.52); // Vành bo phẳng dầm 200mm + khoang rỗng 300mm (+2.920m)
      addFourSidedCoffer(mx, h, -2.18, 2.20, 1.74, 'M14', cctToHex(3000));
      createCoveStrip({ x: mx - 1.58, y: h - 0.14, z: -2.20, w: 0.10, d: 2.35, circuitId: 'M14', colorHex: cctToHex(3000) });
      addLinearACSlot(mx - 1.42, h - 0.16, -2.25, 0.15, 0.98);
      addLinearACSlot(mx + 1.42, h - 0.16, -2.25, 0.15, 0.98);

      // CT1: 02 Spotlight Đầu Giường 8W 4000K 24° — DỊCH CÁCH TƯỜNG BẮC 400mm (thoát hoàn toàn bụng dầm 200mm!), cách nhau 1.500mm
      [mx - 0.75, mx + 0.75].forEach((xp) => {
        createFixtureLight({
          x: xp, y: h - 0.16, z: -3.16,
          circuitId: 'M_CT1', colorHex: cctToHex(4000), watt: 8,
          baseTiltDeg: 15, baseYawDeg: 180, beamDeg: 24, cutoutMm: 75, fixtureKind: 'spot'
        });
      });

      // CT2: 02 Downlight 65° 10W 4000K trước Tủ #3 (cách tường Đông 780mm)
      [-2.30, -1.30].forEach((zp) => {
        createFixtureLight({
          x: mx + 1.25, y: h - 0.10, z: zp,
          circuitId: 'M_CT2', colorHex: cctToHex(4000), watt: 10,
          beamDeg: 65, cutoutMm: 75, fixtureKind: 'dl65'
        });
      });

      // Vùng cảnh báo đỏ trên gối nếu bật chế độ so sánh lỗi lắp giữa giường
      const glareMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.0, depthWrite: false });
      glareWarningMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 0.12, 28), glareMat);
      glareWarningMesh.position.set(mx, 0.68, -2.75);
      rootGroup.add(glareWarningMesh);

      // CT3: Cặp 02 Mini Φ45 Đuôi Giường (cách nhau 150mm, cách mép đuôi giường 200mm -> z = -1.16!)
      if (!altOptionActive) {
        [mx - 0.075, mx + 0.075].forEach((xp) => {
          createFixtureLight({
            x: xp, y: h, z: -1.16,
            circuitId: 'M_CT3', colorHex: cctToHex(4000), watt: 6,
            baseTiltDeg: 0, baseYawDeg: 0, beamDeg: 24, cutoutMm: 45, fixtureKind: 'mini45'
          });
        });
      } else {
        // So sánh lỗi cũ: Đèn đặt thẳng trên gối ngủ z = -2.45 gây chói mắt!
        [mx - 0.12, mx + 0.12].forEach((xp) => {
          createFixtureLight({
            x: xp, y: h, z: -2.45,
            circuitId: 'M_CT3', colorHex: cctToHex(4000), watt: 8,
            baseTiltDeg: 0, baseYawDeg: 0, beamDeg: 36, cutoutMm: 75, fixtureKind: 'dl65'
          });
        });
      }

      // --- VÁCH TỦ ÁP TÂY PA 1C-1 TẠI TRỤC B (2.240 × 550mm ÁP SÁT TƯỜNG TÂY · 1 LỐI ĐI ĐÔNG RỘNG 1.200mm!) ---
      const xCab = mx - 0.60; // Tây (mx - 1.72) .. Đông (mx + 0.52) = 2.24m -> Lối đi Đông 1.20m!
      addBox(xCab, 0, -0.58, 2.24, 2.92, 0.55, 0x334155);
      // Tranh Nghệ Thuật / Frame TV nhám mặt Bắc (không lắp TV kính!) + 2 khe LED dọc
      addBox(xCab + 0.05, 1.05, -0.87, 1.22, 1.18, 0.04, 0xd97706);
      createCoveStrip({ x: xCab - 0.95, y: 1.50, z: -0.86, w: 0.04, d: 0.05, circuitId: 'M14', colorHex: cctToHex(3000) });
      createCoveStrip({ x: xCab + 1.04, y: 1.50, z: -0.86, w: 0.04, d: 0.05, circuitId: 'M14', colorHex: cctToHex(3000) });
      // LED 5 khoang Tủ Áp Tây 2,24m mặt Nam (phía Khu Thay Đồ)
      createCoveStrip({ x: xCab, y: 2.35, z: -0.29, w: 2.08, d: 0.05, circuitId: 'M19', colorHex: cctToHex(3000) });

      // 02 Đèn rọi Tranh / Frame TV PA 1C-1 (cách mặt vách 300mm -> z = -1.15, bước 750mm, bẻ 18° hướng Nam!)
      [xCab - 0.32, xCab + 0.43].forEach((xp) => {
        createFixtureLight({
          x: xp, y: h - 0.16, z: -1.15,
          circuitId: 'M_TRANH', colorHex: cctToHex(4000), watt: 8,
          baseTiltDeg: 18, baseYawDeg: 0, beamDeg: 24, cutoutMm: 75, fixtureKind: 'spot'
        });
      });

      // Lỗ thăm ĐH 450×450mm đặt giữa Lối đi Đông rộng 1.200mm
      const hatchLine = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(0.45, 0.02, 0.45)),
        new THREE.LineBasicMaterial({ color: 0x38bdf8 })
      );
      hatchLine.position.set(mx + 1.12, h - 0.16, -0.35);
      rootGroup.add(hatchLine);

      // --- KHU THAY ĐỒ GIỮA PA 1C-1 (TRẦN ĐỒNG PHẲNG +2.92m · ĐẢO KÍNH R80 & VÒM Ø1.2m DỊCH TÂY 250mm -> TÂY 1.450mm!) ---
      const xDome = mx - 0.27; // Cách tường Tây (mx - 1.72) đúng 1.45m!
      addBox(xDome, 0.008, 0.72, 2.00, 0.015, 1.50, 0x334155);
      addBox(xDome, 0, 0.72, 1.05, 0.74, 0.50, 0x0f172a);
      addBox(xDome, 0.74, 0.72, 1.05, 0.10, 0.50, 0x38bdf8, 0.42);
      createCoveStrip({ x: xDome, y: 0.76, z: 0.72, w: 0.88, d: 0.34, circuitId: 'M19', colorHex: cctToHex(3000) });

      // Vòm Tròn Barrisol Ø1.200mm (Lộ 17 — Dịch Tây 1.450mm, âm lên +150mm → +3.07m) + 1 bóng cửa O1 (OPPLE)
      addBarrisolMoonDome(xDome, h - 0.01, 0.72, 0.60, 'M17', cctToHex(3500));
      createFixtureLight({ x: mx + 1.38, y: h - 0.16, z: 0.12, circuitId: 'M17', colorHex: cctToHex(4000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });

      // Tủ Áo #1 & #2 phía Nam + Cửa kính WC-02
      addBox(mx - 1.12, 0, 1.78, 1.16, 2.90, 0.58, 0x78350f, 0.88);
      addBox(mx + 1.12, 0, 1.78, 1.16, 2.90, 0.58, 0x78350f, 0.88);
      addBox(mx, 0, 2.02, 1.06, 2.40, 0.05, 0x0ea5e9, 0.28);
      createCoveStrip({ x: mx - 1.12, y: 2.35, z: 1.48, w: 1.00, d: 0.05, circuitId: 'M19', colorHex: cctToHex(3000) });
      createCoveStrip({ x: mx + 1.12, y: 2.35, z: 1.48, w: 1.00, d: 0.05, circuitId: 'M19', colorHex: cctToHex(3000) });

      // Bàn Phấn cửa sổ O2 tường Tây
      addBox(mx - 1.70, 0.90, 0.35, 0.06, 1.55, 1.25, 0x38bdf8, 0.28);
      addBox(mx - 1.44, 0.68, 0.35, 0.50, 0.10, 1.32, 0x451a03);
      addBox(mx - 1.35, 0, 0.35, 0.36, 0.42, 0.36, 0xea580c);

      // LỘ 18 (06 Bóng 4000K PA 1C-1):
      // 1) 02 Spot 10W 36° rọi Tủ Áp Tây 2,24m (cách Tây 750 & 1650mm, cách cánh 300mm -> z = 0.00, bẻ 18° hướng Bắc!)
      [mx - 0.97, mx - 0.07].forEach((xp) => {
        createFixtureLight({
          x: xp, y: h - 0.16, z: 0.00,
          circuitId: 'M18', colorHex: cctToHex(4000), watt: 10,
          baseTiltDeg: 18, baseYawDeg: 180, beamDeg: 36, cutoutMm: 75, fixtureKind: 'spot'
        });
      });
      // 2) 02 Spot 10W 36° rọi Tủ #1 & #2 (bẻ 18° hướng Nam!)
      [mx - 1.08, mx + 1.08].forEach((xp) => {
        createFixtureLight({
          x: xp, y: h - 0.12, z: 1.24,
          circuitId: 'M18', colorHex: cctToHex(4000), watt: 10,
          baseTiltDeg: 18, baseYawDeg: 0, beamDeg: 36, cutoutMm: 75, fixtureKind: 'spot'
        });
      });
      // 3) 02 Downlight 65° 10W trên Bàn Phấn O2 — DỊCH CÁCH TƯỜNG GƯƠNG TÂY ĐÚNG 380mm (x = mx - 1.70 + 0.38 = mx - 1.32)!
      [0.02, 0.68].forEach((zp) => {
        createFixtureLight({
          x: mx - 1.32, y: h - 0.12, z: zp,
          circuitId: 'M18', colorHex: cctToHex(4000), watt: 10,
          beamDeg: 65, cutoutMm: 75, fixtureKind: 'dl65'
        });
      });

      // --- WC-02 MASTER (+2.40m) ---
      const wcH = 2.40;
      const wcCeil = new THREE.Mesh(
        new THREE.PlaneGeometry(3.40, 1.50),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
      );
      wcCeil.rotation.x = Math.PI / 2;
      wcCeil.position.set(mx, wcH, 2.82);
      rootGroup.add(wcCeil);
      addBox(mx - 1.22, 0, 2.82, 0.78, 0.56, 1.40, 0xe2e8f0); // Bồn tắm nằm
      addBox(mx, 0, 3.28, 1.28, 0.82, 0.52, 0x475569);        // Lavabo đôi
      createCoveStrip({ x: mx, y: 1.55, z: 3.53, w: 1.20, d: 0.05, circuitId: 'M20', colorHex: cctToHex(4000) });
      addBox(mx + 1.15, 0, 2.90, 0.92, 2.10, 0.04, 0x38bdf8, 0.28);

      // Lavabo WC2 dịch cách gương Nam 380mm (z = 3.55 - 0.38 = 3.17!)
      createFixtureLight({ x: mx, y: wcH, z: 3.17, circuitId: 'M20', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createFixtureLight({ x: mx - 1.18, y: wcH, z: 3.05, circuitId: 'M20', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });
      createFixtureLight({ x: mx + 1.15, y: wcH, z: 3.18, circuitId: 'M20', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });

      // --- KHU PANTRY RO & ROBOT HÚT BỤI (BAN CÔNG 03 CŨ — CỬA LÙA D7A, TRẦN PHẲNG +3.000m!) ---
      const px = 2.55;
      const pz = -2.25;
      addBox(px, 0.01, pz, 1.85, 0.04, 1.70, 0x334155);
      // Cửa lùa nhôm kính D7A mặt Bắc
      addBox(px, 0, pz - 0.84, 1.80, 2.65, 0.06, 0x38bdf8, 0.32);
      // Hệ tủ Pantry RO + máy lọc nước + hốc Robot hút bụi sát vách Tây
      addBox(px - 0.62, 0, pz + 0.05, 0.55, 0.88, 1.45, 0x78350f);
      addBox(px - 0.62, 0.88, pz + 0.05, 0.58, 0.04, 1.48, 0xe2e8f0);
      addBox(px - 0.62, 0.92, pz - 0.25, 0.32, 0.42, 0.34, 0x0f172a); // Máy pha cafe/RO
      // Trần phẳng C1 +3.000m (KHÔNG hộc rèm để khoang 380mm giấu ống thoát T3!)
      const pantryCeil = new THREE.Mesh(
        new THREE.PlaneGeometry(1.85, 1.70),
        new THREE.MeshStandardMaterial({ color: 0x10b981, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false })
      );
      pantryCeil.rotation.x = Math.PI / 2;
      pantryCeil.position.set(px, 3.00, pz);
      rootGroup.add(pantryCeil);
      // 01 bóng OSRAM 65° 10W 4000K tại tâm Pantry D7A
      createFixtureLight({ x: px, y: 3.00, z: pz, circuitId: 'M_PANTRY', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      // 03 OPPLE Rc-U 9W Hành lang T2 (bên Đông Khu Thay Đồ)
      [0.05, 1.25].forEach((zp) => {
        createFixtureLight({ x: 2.35, y: h - 0.13, z: zp, circuitId: 'M_PANTRY', colorHex: cctToHex(4000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });

      // Heatmap
      createHeatmapPatch(mx, 0.48, -1.16, 0.78, 130, 'M_CT3');
      createHeatmapPatch(xDome, 0.85, 0.72, 1.00, 440, 'M17');
      createHeatmapPatch(mx - 1.32, 0.76, 0.35, 0.68, 405, 'M18');
      createHeatmapPatch(px, 0.90, pz, 0.80, 380, 'M_PANTRY');
      createHeatmapPatch(mx, 0.85, 3.17, 0.72, 390, 'M20');

      labelAnchors = [
        { pos: new THREE.Vector3(mx, 2.85, -3.25), text: 'Bo Dầm D3.8 +2.92m (Không LED) · CT1 400mm', cls: 'sky' },
        { pos: new THREE.Vector3(mx, 2.85, -1.25), text: !altOptionActive ? 'CT3 Mini Φ45 Đuôi Giường (150mm · 0% Chói)' : '⚠️ Lỗi Cũ: Đèn Giữa Giường Chói Mắt', cls: !altOptionActive ? 'rose' : 'amber' },
        { pos: new THREE.Vector3(xCab, 1.85, -0.86), text: 'PA 1C-1: Tủ Áp Tây 2,24m + 2 Spot Tranh 18°', cls: 'amber' },
        { pos: new THREE.Vector3(xDome, 2.72, 0.85), text: 'Vòm Tây 1.45m (Đảo R80) + 1 Lối Đông 1,2m', cls: 'sky' },
        { pos: new THREE.Vector3(px, 2.65, pz), text: 'Pantry RO D7A (+3.0m · 65° 4K)', cls: 'emerald' },
        { pos: new THREE.Vector3(mx, 1.85, 3.17), text: 'WC Master: Lavabo 380mm + 2 IP44', cls: 'purple' }
      ];
    }

    // ==================== ZONE 3: TẦNG 3 (P.THỜ PA1+W7 ĐÔNG • P.LV PHẲNG 5000K • ĐỌC SÁCH D7A) ====================
    function buildZoneT3() {
      const { w, d, h } = ZONE_CONFIGS.T3.dims;
      buildRoomShell(w, d, h);

      // Tường ngăn trục Đông tách P.Thờ + P.Làm Việc với Hành Lang & Góc Đọc Sách D7A
      addBox(1.55, 0, -2.15, 0.16, h, 3.70, 0x334155); // Tường ĐÔNG Phòng Thờ (Tựa Ban Gia Tiên PA1 + Vách W7!)
      addBox(1.55, 0, 2.25, 0.16, h, 3.20, 0x334155);

      // Ranh giới Trục B (z = -0.25): Thanh thép hộp 50×50 treo ty sàn Tum + Cửa lùa 4 cánh kính mờ
      addBox(-0.95, h - 0.05, -0.25, 4.95, 0.06, 0.06, 0xef4444); // Dầm thép hộp 50×50 gia cố!
      if (!altOptionActive) {
        addBox(-0.95, 0, -0.25, 3.20, 2.55, 0.07, 0x38bdf8, 0.30); // Cửa lùa 4 cánh đóng
      } else {
        addBox(-2.85, 0, -0.25, 0.80, 2.55, 0.07, 0x38bdf8, 0.34); // Cửa lùa mở gọn sang 2 bên
        addBox(0.95, 0, -0.25, 0.80, 2.55, 0.07, 0x38bdf8, 0.34);
      }

      // --- 1. PHÒNG THỜ GIA TIÊN (PA 1 + VÁCH W7 TRÚC CHỈ — TỰA TƯỜNG ĐÔNG x = +1.45!) ---
      // Vách Hậu W7 Đá Kem Mờ KES/Karma tựa TƯỜNG ĐÔNG (3.210mm)
      addBox(1.42, 0, -2.15, 0.08, 2.95, 2.85, 0xd6cfc2);
      // LED viền 4 cạnh Vách W7 (24V 2700K)
      createCoveStrip({ x: 1.37, y: 2.92, z: -2.15, w: 0.05, d: 2.78, circuitId: 'W16_W7', colorHex: cctToHex(2700), intensity: 0.30 });
      createCoveStrip({ x: 1.37, y: 1.50, z: -3.55, w: 0.05, d: 0.06, circuitId: 'W16_W7', colorHex: cctToHex(2700), intensity: 0.24 });
      createCoveStrip({ x: 1.37, y: 1.50, z: -0.75, w: 0.05, d: 0.06, circuitId: 'W16_W7', colorHex: cctToHex(2700), intensity: 0.24 });

      // Tranh Trúc Chỉ ngang phát sáng 110×42cm (2700K) trên Vách W7!
      const tcMat = new THREE.MeshBasicMaterial({ color: 0xffb84d });
      const tcPanel = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.44, 1.12), tcMat);
      tcPanel.position.set(1.36, 1.98, -2.15);
      rootGroup.add(tcPanel);
      const tcGlowMat = new THREE.MeshBasicMaterial({
        color: 0xffa726, transparent: true, opacity: 0.28,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      });
      const tcGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.68), tcGlowMat);
      tcGlow.rotation.y = -Math.PI / 2;
      tcGlow.position.set(1.32, 1.98, -2.15);
      rootGroup.add(tcGlow);
      const tcLight = new THREE.PointLight(0xffb24c, 0.55, 3.8, 1.5);
      tcLight.position.set(1.15, 1.95, -2.15);
      rootGroup.add(tcLight);
      coveStrips.push({ mesh: tcPanel, mat: tcMat, glowMesh: tcGlow, glowMat: tcGlowMat, light: tcLight, circuitId: 'W16_W7', colorHex: 0xffb24c, intensity: 0.55 });

      // Ban Gia Tiên PA 1 (1,77m × 1,27m Gỗ Gụ Lào Dạ D6) tựa giữa tường Đông
      addBox(0.95, 0, -2.15, 0.82, 1.27, 1.77, 0x5c2e14);
      // Bàn cơm gọn gầm ban
      addBox(0.85, 0, -2.15, 0.58, 0.62, 1.08, 0x4a2410);
      // Đôi đèn thờ hoa sen 2 bên Ban
      createCoveStrip({ x: 1.05, y: 1.46, z: -2.85, w: 0.14, d: 0.14, circuitId: 'W16_W7', colorHex: cctToHex(2700), intensity: 0.22 });
      createCoveStrip({ x: 1.05, y: 1.46, z: -1.45, w: 0.14, d: 0.14, circuitId: 'W16_W7', colorHex: cctToHex(2700), intensity: 0.22 });

      // Hộp trần Phòng Thờ +3.150m & Khe hắt LED L15 (3000K)
      addFourSidedCoffer(-0.95, h, -2.15, 2.26, 1.80, 'W16_W7', cctToHex(3000));
      // Đèn lồng thả trần sát trần L16 (~45cm, 0% quạt trần!)
      createAltarLantern({ x: -0.95, y: h, z: -2.15, circuitId: 'W16_W7', colorHex: cctToHex(2700) });

      // TOÀN BỘ 08 BÓNG TRẦN PHÒNG THỜ LÀ 65° 10W 3000K ÊM DỊU (0% SPOTLIGHT RỌI GẮT!)
      // Lộ 14a: 03 bóng hàng Bắc (bước 1.42m) + 01 bóng giữa Tây
      [-2.37, -0.95, 0.47].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.15, z: -3.45, circuitId: 'W14A', colorHex: cctToHex(3000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      createFixtureLight({ x: -2.37, y: h - 0.15, z: -2.15, circuitId: 'W14A', colorHex: cctToHex(3000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      // Lộ 14b: 03 bóng hàng Nam (bước 1.42m) + 01 bóng giữa Đông
      [-2.37, -0.95, 0.47].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.15, z: -0.85, circuitId: 'W14B', colorHex: cctToHex(3000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      createFixtureLight({ x: 0.47, y: h - 0.15, z: -2.15, circuitId: 'W14B', colorHex: cctToHex(3000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      // --- 2. PHÒNG LÀM VIỆC ĐÔI PA T3-A (TRẦN PHẲNG +3.130m • DUY NHẤT 5000K • BỎ 100% RAY 48V!) ---
      addLinearACSlot(-0.95, h - 0.02, 0.15, 1.25, 0.16);
      // 02 Bàn làm việc đôi + Tủ máy in tường Tây
      addBox(-3.35, 0, 0.72, 0.65, 0.75, 1.48, 0x92400e);
      addBox(-3.40, 0, 1.65, 0.55, 0.82, 0.34, 0x475569);
      addBox(-3.35, 0, 2.58, 0.65, 0.75, 1.48, 0x92400e);
      addBox(-3.58, 0.75, 0.72, 0.05, 0.38, 0.64, 0x0f172a);
      addBox(-3.58, 0.75, 2.58, 0.05, 0.38, 0.64, 0x0f172a);
      // Tủ sách kịch trần 2.44m tường Nam + Hộp kỹ thuật Đông Nam
      addBox(-1.20, 0, 3.60, 2.44, 2.95, 0.50, 0x78350f);
      createCoveStrip({ x: -1.20, y: 1.85, z: 3.33, w: 2.25, d: 0.05, circuitId: 'S2', colorHex: cctToHex(3000), intensity: 0.25 });
      addBox(0.82, 0, 3.60, 0.98, 2.95, 0.50, 0x334155);
      // Sofa đọc sách tường Đông
      addBox(1.05, 0, 1.75, 0.68, 0.45, 1.62, 0x475569);

      // Lộ S1 (03 bóng 65° 10W 5000K dọc tường Tây cách 450mm, bước 1280mm)
      [0.45, 1.73, 3.01].forEach((zp) => {
        createFixtureLight({ x: -3.15, y: h - 0.02, z: zp, circuitId: 'S1', colorHex: cctToHex(5000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      // Lộ S3 (04 bóng 65° 10W 5000K trần phẳng khu Sofa & Bắc)
      [[-1.85, 0.45], [-0.45, 0.45], [0.75, 1.45], [0.75, 2.75]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.02, z: zp, circuitId: 'S3', colorHex: cctToHex(5000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      // Lộ S2 (02 Spotlight 8W 5000K 24° trước Tủ sách Nam cách tủ 350mm, cách nhau 1000mm — bẻ 24° hướng Nam!)
      [-1.70, -0.70].forEach((xp) => {
        createFixtureLight({
          x: xp, y: h - 0.02, z: 2.98,
          circuitId: 'S2', colorHex: cctToHex(5000), watt: 8,
          baseTiltDeg: 24, baseYawDeg: 0, beamDeg: 24, cutoutMm: 75, fixtureKind: 'spot'
        });
      });

      // --- 3. GÓC ĐỌC SÁCH WINDOW SEAT D7A (TRẦN PHẲNG +3.000m • 01 BÓNG 65° 3000K!) & HÀNH LANG OPPLE 4K ---
      const rx = 2.75;
      const rz = -2.25;
      addBox(rx, 0, rz - 0.86, 1.80, 2.65, 0.06, 0x38bdf8, 0.30); // Cửa lùa D7A
      addBox(rx, 0, rz - 0.45, 1.75, 0.46, 0.65, 0x92400e);       // Bục ngồi Window Seat
      addBox(rx, 0.46, rz - 0.45, 1.70, 0.10, 0.60, 0xe2e8f0);    // Đệm đọc sách
      const readCeil = new THREE.Mesh(
        new THREE.PlaneGeometry(1.85, 1.75),
        new THREE.MeshStandardMaterial({ color: 0xa855f7, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
      );
      readCeil.rotation.x = Math.PI / 2;
      readCeil.position.set(rx, 3.00, rz);
      rootGroup.add(readCeil);
      createFixtureLight({ x: rx, y: 3.00, z: rz, circuitId: 'D7A_READ', colorHex: cctToHex(3000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      // 03 OPPLE Rc-U 9W 4000K Hành Lang T3
      [0.35, 1.85].forEach((zp) => {
        createFixtureLight({ x: 2.65, y: h - 0.12, z: zp, circuitId: 'D7A_READ', colorHex: cctToHex(4000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });

      // Heatmap
      createHeatmapPatch(0.75, 1.29, -2.15, 0.95, 310, 'W16_W7');
      createHeatmapPatch(-3.20, 0.77, 0.72, 0.85, 530, 'S1');
      createHeatmapPatch(-3.20, 0.77, 2.58, 0.85, 530, 'S1');
      createHeatmapPatch(-1.20, 0.02, 3.15, 0.92, 390, 'S2');
      createHeatmapPatch(rx, 0.58, rz - 0.35, 0.78, 240, 'D7A_READ');

      labelAnchors = [
        { pos: new THREE.Vector3(0.45, 2.55, -2.55), text: 'P.Thờ PA1+W7 (Đông): 8 Bóng 65° 3K + Trúc Chỉ', cls: 'amber' },
        { pos: new THREE.Vector3(-1.35, 2.95, -0.25), text: 'Trục B: Thép 50×50 + Cửa Lùa 4 Cánh', cls: 'rose' },
        { pos: new THREE.Vector3(-3.05, 1.45, 1.55), text: 'P.LV Đôi (Duy Nhất 5000K · Phẳng +3.13m)', cls: 'sky' },
        { pos: new THREE.Vector3(-1.10, 2.05, 3.45), text: 'Tủ Sách (S2): 2 Spot 24° 5K Bẻ 24°', cls: 'emerald' },
        { pos: new THREE.Vector3(rx, 2.55, rz), text: 'Đọc Sách D7A (+3.0m · 65° 3K)', cls: 'purple' }
      ];
    }

    // ==================== ZONE 4: PHÒNG NGỦ TRỤC A–B (3 CT 4000K + MINI Φ45) ====================
    function buildZoneBedAB() {
      const { w, d, h } = ZONE_CONFIGS.BED_AB.dims;
      buildRoomShell(w, d, h);

      // Tường Đông & Ban Công Đông
      addBox(1.20, 0, -1.85, 0.14, h, 0.75, 0x334155);
      addBox(1.20, 0, 1.95, 0.14, h, 0.55, 0x334155);
      addBox(1.20, 0, 0.10, 0.06, 2.55, 2.92, 0x38bdf8, 0.24);
      addBox(1.78, 0.01, 0.10, 1.15, 0.04, 3.60, 0x334155);
      addBox(2.35, 0, 0.10, 0.06, 1.10, 3.60, 0x38bdf8, 0.28);

      // Tường Bắc: Cửa D3 + Tủ Áo kịch trần + Bàn học góc Đông Bắc
      addBox(-1.35, 0, -2.25, 0.88, 2.35, 0.08, 0x78350f, 0.55);
      addBox(-0.08, 0, -1.96, 1.50, 2.90, 0.58, 0x78350f, 0.88);
      addBox(0.88, 0.68, -1.88, 0.55, 0.08, 0.62, 0x451a03);
      addBox(0.88, 0, -1.42, 0.36, 0.42, 0.36, 0xea580c);

      // Tường Nam (Trục A): Vách đầu giường + Giường 1.80×2.00m nhìn lên Bắc
      addBox(-0.25, 0, 2.24, 2.75, 2.65, 0.10, 0x78350f);
      addBox(-0.25, 0, 1.20, 1.80, 0.44, 2.00, 0x475569);
      addBox(-0.25, 0.44, 1.17, 1.68, 0.12, 1.88, 0xe2e8f0);
      addBox(-0.65, 0.56, 1.86, 0.58, 0.14, 0.38, 0xf8fafc);
      addBox(0.15, 0.56, 1.86, 0.58, 0.14, 0.38, 0xf8fafc);
      addBox(-0.25, 0.57, 0.52, 1.70, 0.04, 0.46, 0xd97706);
      addBox(-1.38, 0, 1.98, 0.44, 0.46, 0.42, 0x334155);
      addBox(0.88, 0, 1.98, 0.44, 0.46, 0.42, 0x334155);

      // Vùng cảnh báo đỏ trên gối khi bật chế độ so sánh lỗi cũ
      const glareMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.0, depthWrite: false });
      glareWarningMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.82, 0.12, 28), glareMat);
      glareWarningMesh.position.set(-0.25, 0.68, 1.55);
      rootGroup.add(glareWarningMesh);

      // Hộp trần giật cấp + LED dây 24V 3000K + Khe gió ĐH ngang (KHÔNG nẹp U10 / Ray!)
      addFourSidedCoffer(-0.25, h, 0.25, 2.04, 3.14, 'AB_COVE', cctToHex(3000));
      createCoveStrip({ x: 1.05, y: h - 0.08, z: 0.10, w: 0.10, d: 2.95, circuitId: 'AB_COVE', colorHex: cctToHex(3000) });
      addLinearACSlot(-0.15, h - 0.10, -1.48, 1.10, 0.16);

      // CT1: 02 Spot Đầu giường Nam (8W 4000K 24°, bẻ 15° hướng Nam)
      [-1.12, 0.62].forEach((xp) => {
        createFixtureLight({
          x: xp, y: h - 0.10, z: 1.92,
          circuitId: 'AB_CT1', colorHex: cctToHex(4000), watt: 8,
          baseTiltDeg: 15, baseYawDeg: 0, beamDeg: 24, cutoutMm: 75, fixtureKind: 'spot'
        });
      });

      // CT2: 04 Downlight 65° 10W 4000K (khung 1740×1345mm)
      [[-1.12, -1.10], [0.62, -1.10], [-1.12, 0.25], [0.62, 0.25]].forEach(([xp, zp]) => {
        createFixtureLight({
          x: xp, y: h - 0.10, z: zp,
          circuitId: 'AB_CT2', colorHex: cctToHex(4000), watt: 10,
          beamDeg: 65, cutoutMm: 75, fixtureKind: 'dl65'
        });
      });

      // CT3: Cặp 02 Mini Φ45 Đuôi Giường (cách mép đuôi giường z=+0.20 ra phía Bắc 200mm -> z = 0.00, bước 150mm!)
      if (!altOptionActive) {
        [-0.325, -0.175].forEach((xp) => {
          createFixtureLight({
            x: xp, y: h, z: 0.00,
            circuitId: 'AB_CT3', colorHex: cctToHex(4000), watt: 6,
            baseTiltDeg: 0, baseYawDeg: 0, beamDeg: 24, cutoutMm: 45, fixtureKind: 'mini45'
          });
        });
      } else {
        // So sánh lỗi cũ: 3 bóng lớn thẳng ngay trên bụng/mặt người nằm!
        [-0.50, -0.25, 0.00].forEach((xp) => {
          createFixtureLight({
            x: xp, y: h, z: 1.15,
            circuitId: 'AB_CT3', colorHex: cctToHex(4000), watt: 8,
            baseTiltDeg: 0, baseYawDeg: 0, beamDeg: 36, cutoutMm: 75, fixtureKind: 'dl65'
          });
        });
      }

      // 02 Ống bơ nổi OPPLE IP54 Ban công Đông (3000K)
      [-0.85, 0.95].forEach((zp) => {
        createFixtureLight({ x: 1.78, y: h - 0.12, z: zp, circuitId: 'AB_BALC', colorHex: cctToHex(3000), watt: 10, beamDeg: 36, fixtureKind: 'surface' });
      });

      createHeatmapPatch(-0.25, 0.02, 0.00, 0.72, 130, 'AB_CT3');
      createHeatmapPatch(-0.15, 0.02, -1.15, 0.95, 340, 'AB_CT2');

      labelAnchors = [
        { pos: new THREE.Vector3(-0.25, 1.10, 2.05), text: 'CT1 Đầu Giường: 2 Spot 24° (4K)', cls: 'sky' },
        { pos: new THREE.Vector3(-0.25, 2.85, -0.05), text: !altOptionActive ? 'CT3 Mini Φ45 Đuôi Giường (150mm · 0% Chói)' : '⚠️ Cũ: 3 Đèn Giữa Giường Chói Mắt', cls: !altOptionActive ? 'rose' : 'amber' },
        { pos: new THREE.Vector3(-0.25, 2.35, -1.25), text: 'CT2 Vòng Nền: 4 DL 65° (4K)', cls: 'emerald' },
        { pos: new THREE.Vector3(-1.25, 3.05, 0.45), text: 'LED Hắt 24V (3K) — Giấu Nguồn Mini Φ45', cls: 'amber' }
      ];
    }

    // ==================== ZONE 5: PHÒNG NGỦ TRỤC B–D (3 CT 4000K + MINI Φ45 · BỎ RAY LỘ 12) ====================
    function buildZoneBedBD() {
      const { w, d, h } = ZONE_CONFIGS.BED_BD.dims;
      buildRoomShell(w, d, h);

      // Tường Đông & Ban Công Đông
      addBox(1.65, 0, -1.40, 0.14, h, 0.68, 0x334155);
      addBox(1.65, 0, 1.35, 0.14, h, 0.65, 0x334155);
      addBox(1.65, 0, -0.02, 0.06, 2.55, 2.04, 0x38bdf8, 0.24);
      addBox(2.24, 0.01, -0.02, 1.15, 0.04, 2.65, 0x334155);
      addBox(2.80, 0, -0.02, 0.06, 1.10, 2.65, 0x38bdf8, 0.28);

      // Đầu giường tựa Tường Bắc (Trục D)
      addBox(0.25, 0, -1.72, 2.75, 2.65, 0.10, 0x78350f);
      addBox(0.25, 0, -0.68, 1.80, 0.44, 2.00, 0x475569);
      addBox(0.25, 0.44, -0.65, 1.68, 0.12, 1.88, 0xe2e8f0);
      addBox(-0.15, 0.56, -1.34, 0.58, 0.14, 0.38, 0xf8fafc);
      addBox(0.65, 0.56, -1.34, 0.58, 0.14, 0.38, 0xf8fafc);
      addBox(0.25, 0.57, 0.00, 1.70, 0.04, 0.46, 0xea580c);
      addBox(-0.88, 0, -1.48, 0.44, 0.46, 0.42, 0x334155);
      addBox(1.35, 0, -1.48, 0.44, 0.46, 0.42, 0x334155);

      const glareMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.0, depthWrite: false });
      glareWarningMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.82, 0.12, 28), glareMat);
      glareWarningMesh.position.set(0.25, 0.68, -1.05);
      rootGroup.add(glareWarningMesh);

      // Tường Nam: Cửa D3 + Hệ Tủ Áo kịch trần 3.15m
      addBox(-2.12, 0, 1.70, 0.88, 2.35, 0.08, 0x78350f, 0.55);
      addBox(0.05, 0, 1.42, 3.15, 2.90, 0.56, 0x78350f, 0.88);

      // Tường Tây: Cửa sổ S3 + Bàn Học dài (KHÔNG CÒN RAY NAM CHÂM!)
      addBox(-2.58, 0.85, -0.75, 0.06, 1.75, 1.10, 0x38bdf8, 0.30);
      addBox(-2.25, 0, -0.35, 0.58, 0.75, 1.95, 0x92400e);
      addBox(-1.78, 0, -0.55, 0.42, 0.45, 0.42, 0xea580c);

      // Hộp trần + LED 24V 3000K + Khe gió dọc
      addFourSidedCoffer(0.18, h, -0.32, 2.99, 2.05, 'BD_COVE', cctToHex(3000));
      createCoveStrip({ x: 1.50, y: h - 0.08, z: -0.02, w: 0.10, d: 2.15, circuitId: 'BD_COVE', colorHex: cctToHex(3000) });
      addLinearACSlot(-1.52, h - 0.10, -0.32, 0.16, 1.10);

      // CT1: 02 Spot Đầu giường Bắc (8W 4000K 24°)
      [-0.95, 1.35].forEach((xp) => {
        createFixtureLight({
          x: xp, y: h - 0.10, z: -1.38,
          circuitId: 'BD_CT1', colorHex: cctToHex(4000), watt: 8,
          baseTiltDeg: 15, baseYawDeg: 180, beamDeg: 24, cutoutMm: 75, fixtureKind: 'spot'
        });
      });

      // CT2: 05 Downlight 65° 10W 4000K (03 hàng Nam + 02 cột Tây trên Bàn học — THAY THẾ RAY NAM CHÂM!)
      [[-1.15, 0.82], [0.18, 0.82], [1.42, 0.82], [-1.95, -0.82], [-1.95, 0.18]].forEach(([xp, zp]) => {
        createFixtureLight({
          x: xp, y: h - 0.10, z: zp,
          circuitId: 'BD_CT2', colorHex: cctToHex(4000), watt: 10,
          beamDeg: 65, cutoutMm: 75, fixtureKind: 'dl65'
        });
      });

      // CT3: Cặp 02 Mini Φ45 Đuôi Giường (cách mép đuôi z=+0.32 ra hướng Nam 200mm -> z = +0.52, bước 150mm!)
      if (!altOptionActive) {
        [0.175, 0.325].forEach((xp) => {
          createFixtureLight({
            x: xp, y: h, z: 0.52,
            circuitId: 'BD_CT3', colorHex: cctToHex(4000), watt: 6,
            baseTiltDeg: 0, baseYawDeg: 0, beamDeg: 24, cutoutMm: 45, fixtureKind: 'mini45'
          });
        });
      } else {
        // So sánh lỗi cũ: Thanh ray đen + 2 bóng giữa giường thẳng mặt người nằm!
        addBox(-2.05, h - 0.09, -0.32, 0.06, 0.03, 2.05, 0x020617);
        [0.12, 0.38].forEach((xp) => {
          createFixtureLight({
            x: xp, y: h, z: -0.65,
            circuitId: 'BD_CT3', colorHex: cctToHex(4000), watt: 8,
            baseTiltDeg: 0, baseYawDeg: 0, beamDeg: 36, cutoutMm: 75, fixtureKind: 'dl65'
          });
        });
      }

      // Ban công Đông: 01 Ống bơ nổi IP54 3000K
      createFixtureLight({ x: 2.24, y: h - 0.12, z: -0.02, circuitId: 'BD_BALC', colorHex: cctToHex(3000), watt: 10, beamDeg: 36, fixtureKind: 'surface' });

      createHeatmapPatch(0.25, 0.02, 0.52, 0.72, 128, 'BD_CT3');
      createHeatmapPatch(-2.10, 0.76, -0.35, 0.88, 390, 'BD_CT2');

      labelAnchors = [
        { pos: new THREE.Vector3(0.25, 1.10, -1.55), text: 'CT1 Đầu Giường: 2 Spot 24° (4K)', cls: 'sky' },
        { pos: new THREE.Vector3(0.25, 2.85, 0.55), text: !altOptionActive ? 'CT3 Mini Φ45 Đuôi Giường (150mm · 0% Chói)' : '⚠️ Cũ: Ray + Đèn Giữa Giường Chói', cls: !altOptionActive ? 'rose' : 'amber' },
        { pos: new THREE.Vector3(-2.10, 1.65, -0.35), text: 'Bàn Học Tây: Bỏ Ray → 65° 4000K', cls: 'emerald' },
        { pos: new THREE.Vector3(0.18, 2.20, 1.35), text: 'CT2 Vòng Nền: 5 DL 65° (4K)', cls: 'purple' }
      ];
    }

    // ==================== ZONE 6: TẦNG TUM (TRẦN NHÔM BASI + OPPLE) & WC CHUẨN (GƯƠNG 380MM) ====================
    function buildZoneTumWC() {
      const { w, d, h } = ZONE_CONFIGS.TUM_WC.dims;
      buildRoomShell(w, d, h);

      // Vách chia đôi màn hình 3D: Bên Trái (x từ -5.4 đến +1.2) là TẦNG TUM • Bên Phải (x từ +1.6 đến +5.4) là MÔ HÌNH PHÓNG TO WC CHUẨN!
      addBox(1.40, 0, 0, 0.18, h, d - 0.2, 0x475569);

      // --- A. NỬA TRÁI: TẦNG TUM (TRONG NHÀ 07 OPPLE + NGOÀI TRỜI TRẦN NHÔM BASI 15 ỐNG BƠ IP54) ---
      // 1) Khối Trong Nhà (Hành lang thang + Phòng Kho Solar) tại góc Trung tâm-Nam (x từ -3.2 đến -0.2, z từ +0.1 đến +2.9)
      addBox(-1.70, 0, 0.10, 3.05, h, 0.14, 0x334155); // Tường kính/xây phân tách trong-ngoài
      addBox(-3.20, 0, 1.50, 0.14, h, 2.80, 0x334155);
      addBox(-0.20, 0, 1.50, 0.14, h, 2.80, 0x334155);
      // Hộp giật cấp Hành lang thang + LED 24V (L2)
      addFourSidedCoffer(-1.70, h, 0.65, 2.45, 0.72, 'TUM_IN', cctToHex(3000));
      // 04 OPPLE Rc-U 9W Hành lang thang
      [-2.65, -2.02, -1.38, -0.75].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.12, z: 0.65, circuitId: 'TUM_IN', colorHex: cctToHex(4000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      // 03 OPPLE Rc-U 9W Phòng Kho Solar (tủ biến tần/pin lưu trữ)
      addBox(-0.75, 0, 2.35, 0.65, 1.85, 0.45, 0x1e293b); // Tủ Solar Inverter
      [[-2.45, 1.65], [-1.35, 1.65], [-2.45, 2.45]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.12, z: zp, circuitId: 'TUM_IN', colorHex: cctToHex(4000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });

      // 2) NGOÀI TRỜI: TRẦN NHÔM BASI (HỆ NAN NHÔM VÂN GỖ/XÁM SONG SONG NỔI RÕ 3D!)
      // Chạy phủ Sân Trước (Tây), Lam BBQ/Yoga (Bắc), và Sân Giặt Phơi (Đông)
      const basiMat = new THREE.MeshStandardMaterial({ color: 0x7c5c43, roughness: 0.45, metalness: 0.35 });
      for (let zb = -2.95; zb <= -0.15; zb += 0.24) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(6.35, 0.035, 0.11), basiMat);
        slat.position.set(-2.05, h - 0.04, zb);
        rootGroup.add(slat);
      }
      for (let xb = -5.15; xb <= -3.45; xb += 0.24) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.035, 2.90), basiMat);
        slat.position.set(xb, h - 0.04, 1.45);
        rootGroup.add(slat);
      }
      for (let xb = 0.05; xb <= 1.15; xb += 0.24) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.035, 2.90), basiMat);
        slat.position.set(xb, h - 0.04, 1.45);
        rootGroup.add(slat);
      }

      // Nội thất Sân Thượng BBQ & Sân Giặt Phơi
      addBox(-2.10, 0, -1.65, 1.85, 0.76, 0.90, 0x78350f); // Bàn tiệc BBQ ngoài trời
      addBox(-4.35, 0.05, 0.45, 0.55, 0.75, 0.55, 0x15803d); // Chậu cây xanh sân trước
      addBox(0.65, 0, 1.55, 0.75, 1.10, 1.65, 0x64748b);     // Khu bồn nước / máy giặt phơi Tum

      // 03 Ống bơ nổi IP54 3000K Sân Thượng Trước (dãy Tây)
      [-0.85, 0.75, 2.35].forEach((zp) => {
        createFixtureLight({ x: -4.25, y: h - 0.06, z: zp, circuitId: 'TUM_BBQ', colorHex: cctToHex(3000), watt: 12, beamDeg: 36, fixtureKind: 'surface' });
      });
      // 08 Ống bơ nổi IP54 3000K Lam BBQ / Yoga (5 hàng Nam + 3 hàng Bắc)
      [-3.75, -2.55, -1.35, -0.15, 0.90].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.06, z: -0.95, circuitId: 'TUM_BBQ', colorHex: cctToHex(3000), watt: 12, beamDeg: 36, fixtureKind: 'surface' });
      });
      [-1.35, -0.15, 0.90].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.06, z: -2.45, circuitId: 'TUM_BBQ', colorHex: cctToHex(3000), watt: 12, beamDeg: 36, fixtureKind: 'surface' });
      });
      // 04 Ống bơ nổi IP54 4000K Sân Giặt Phơi Đông Nam
      [[0.25, 0.55], [0.95, 0.55], [0.25, 2.35], [0.95, 2.35]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.06, z: zp, circuitId: 'TUM_DRY', colorHex: cctToHex(4000), watt: 12, beamDeg: 36, fixtureKind: 'surface' });
      });

      // --- B. NỬA PHẢI: MÔ PHỎNG PHÓNG TO PHÒNG WC CHUẨN (WC-01 / T2 / T3 · TRẦN CHỊU ẨM +2.40m · 05 LỖ Φ75) ---
      const wx = 3.45;
      const wcH = 2.40;
      const wcCeil = new THREE.Mesh(
        new THREE.PlaneGeometry(3.60, 4.40),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false })
      );
      wcCeil.rotation.x = Math.PI / 2;
      wcCeil.position.set(wx, wcH, 0.0);
      rootGroup.add(wcCeil);

      // Tường Gương Tây (x = 1.65) + Bàn đá Lavabo Đôi + Gương soi LED IP68
      addBox(1.98, 0, -0.65, 0.58, 0.84, 1.95, 0x475569); // Bàn Lavabo đôi
      addBox(1.70, 1.05, -0.65, 0.05, 1.05, 1.85, 0x38bdf8, 0.45); // Gương soi tường Tây
      createCoveStrip({ x: 1.74, y: 1.58, z: -0.65, w: 0.04, d: 1.80, circuitId: 'WC_LED', colorHex: cctToHex(4000) });

      // Vách kính Buồng tắm đứng (Đông Bắc) & Buồng Bồn cầu riêng (Nam)
      addBox(4.35, 0, -0.95, 1.45, 2.15, 0.04, 0x38bdf8, 0.28);
      addBox(4.45, 0, -1.75, 0.95, 0.08, 1.15, 0x334155); // Sàn tắm kính
      addBox(3.45, 0, 1.45, 0.55, 0.44, 0.65, 0xf8fafc);  // Bồn cầu riêng phía Nam
      addBox(2.45, 0, 1.05, 1.45, 2.15, 0.05, 0x38bdf8, 0.24); // Vách ngăn buồng bồn cầu

      // 02 Bóng Lavabo 65° 10W 4000K:
      // Chốt Final (!altOptionActive): Dịch cách tường gương Tây đúng 380mm (x = 1.68 + 0.38 = 2.06!) -> Soi thẳng sáng mặt!
      // Lỗi cũ (altOptionActive): Đèn lắp quá xa ra sau lưng (x = 2.85) -> Đổ bóng hốc mắt!
      const lavX = !altOptionActive ? 2.06 : 2.85;
      [-1.08, -0.22].forEach((zp) => {
        createFixtureLight({ x: lavX, y: wcH, z: zp, circuitId: 'WC_LAV', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      // Thanh đo đỏ minh họa khoảng cách 380mm từ tường gương Tây
      addBox(1.87, wcH - 0.02, -0.65, !altOptionActive ? 0.38 : 1.15, 0.02, 0.04, !altOptionActive ? 0x10b981 : 0xf43f5e);

      // 01 Bóng giữa sảnh WC (65° 4000K)
      createFixtureLight({ x: 3.15, y: wcH, z: -0.35, circuitId: 'WC_LAV', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      // 01 Bóng Buồng Tắm Đứng (Spot 36° 4000K IP44)
      createFixtureLight({ x: 4.45, y: wcH, z: -1.65, circuitId: 'WC_WET', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });
      // 01 Bóng Buồng Bồn Cầu (Spot 36° 4000K IP44 — Mới bổ sung!)
      createFixtureLight({ x: 3.45, y: wcH, z: 1.45, circuitId: 'WC_WET', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });

      // Heatmap
      createHeatmapPatch(-2.10, 0.78, -1.65, 1.35, 220, 'TUM_BBQ');
      createHeatmapPatch(0.60, 0.03, 1.45, 0.95, 240, 'TUM_DRY');
      createHeatmapPatch(lavX, 0.86, -0.65, 0.82, !altOptionActive ? 390 : 195, 'WC_LAV');
      createHeatmapPatch(3.45, 0.46, 1.45, 0.65, 280, 'WC_WET');

      labelAnchors = [
        { pos: new THREE.Vector3(-2.15, 2.98, -1.75), text: 'Trần Nhôm Basi Tum: 11 Ống Bơ IP54 (3K BBQ)', cls: 'amber' },
        { pos: new THREE.Vector3(-1.75, 2.55, 0.95), text: 'Trong Nhà Tum: 7 OPPLE 9W (HL + Kho)', cls: 'sky' },
        { pos: new THREE.Vector3(0.60, 2.55, 1.65), text: 'Sân Phơi (Basi): 4 Ống Bơ IP54 (4K)', cls: 'emerald' },
        { pos: new THREE.Vector3(lavX, 2.28, -0.75), text: !altOptionActive ? 'WC Chuẩn: Lavabo Dịch Gương 380mm' : '⚠️ Cũ: Đèn Lavabo Đổ Bóng Hốc Mắt', cls: !altOptionActive ? 'emerald' : 'rose' },
        { pos: new THREE.Vector3(3.45, 1.95, 1.55), text: 'Mới Bổ Sung: 1 Bóng Bồn Cầu IP44', cls: 'purple' }
      ];
    }

    // ==================== LIFECYCLE & LIVE SIMULATION ====================
    function loadZone(zoneId) {
      currentZoneId = zoneId;
      const cfg = ZONE_CONFIGS[zoneId];

      while (rootGroup.children.length > 0) {
        rootGroup.remove(rootGroup.children.pop());
      }
      fixtureNodes = [];
      coveStrips = [];
      heatmapMeshes = [];
      labelAnchors = [];
      fanRotors = [];
      glareWarningMesh = null;

      masterTiltDeg = cfg.defaultTilt || 0;
      masterYawDeg = 0;
      masterBeamDeg = cfg.defaultBeam || 24;

      const tiltSlider = rootEl.querySelector('.opple-slider-tilt');
      const yawSlider = rootEl.querySelector('.opple-slider-yaw');
      if (tiltSlider) tiltSlider.value = String(masterTiltDeg);
      if (yawSlider) yawSlider.value = '0';
      rootEl.querySelectorAll('[data-beam-deg]').forEach(b => {
        b.classList.toggle('active', parseInt(b.getAttribute('data-beam-deg'), 10) === masterBeamDeg);
      });

      cfg.circuits.forEach(c => { c.on = true; });
      currentSceneId = cfg.scenes[0].id;

      if (zoneId === 'T1') buildZoneT1();
      else if (zoneId === 'T2') buildZoneT2();
      else if (zoneId === 'T3') buildZoneT3();
      else if (zoneId === 'BED_AB') buildZoneBedAB();
      else if (zoneId === 'BED_BD') buildZoneBedBD();
      else buildZoneTumWC();

      applyScenePreset(cfg.scenes[0].id, false);
      setCameraPreset('iso');
      renderControlPanels();
      updateSimulationState();
    }

    function setCameraPreset(presetKey) {
      const cfg = ZONE_CONFIGS[currentZoneId];
      const camPreset = cfg.cameras[presetKey] || cfg.cameras.iso;
      syncOrbitFromPos(camPreset.pos, camPreset.target);
      rootEl.querySelectorAll('[data-cam-preset]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-cam-preset') === presetKey);
      });
    }

    function applyScenePreset(sceneId, shouldRenderUI = true) {
      const cfg = ZONE_CONFIGS[currentZoneId];
      const sc = cfg.scenes.find(s => s.id === sceneId) || cfg.scenes[0];
      currentSceneId = sc.id;
      cfg.circuits.forEach(c => { c.on = sc.activeCircuits.includes(c.id); });
      if (typeof sc.presetTilt === 'number') {
        masterTiltDeg = sc.presetTilt;
        const tiltSlider = rootEl.querySelector('.opple-slider-tilt');
        if (tiltSlider) tiltSlider.value = String(masterTiltDeg);
      }
      if (shouldRenderUI) renderControlPanels();
      updateSimulationState();
    }

    function toggleCircuit(circuitId) {
      const cfg = ZONE_CONFIGS[currentZoneId];
      const c = cfg.circuits.find(item => item.id === circuitId);
      if (!c) return;
      c.on = !c.on;
      renderControlPanels();
      updateSimulationState();
    }

    function updateSimulationState() {
      const cfg = ZONE_CONFIGS[currentZoneId];
      const circuitMap = {};
      cfg.circuits.forEach(c => { circuitMap[c.id] = c; });

      const userHalfBeamRad = THREE.MathUtils.degToRad(masterBeamDeg * 0.5);

      fixtureNodes.forEach(node => {
        const cir = circuitMap[node.circuitId];
        const isOn = cir ? cir.on : true;
        const isAimable = Boolean(cir && cir.aimable && node.fixtureKind === 'spot');

        const effectiveTiltDeg = isAimable ? masterTiltDeg : node.baseTiltDeg;
        const effectiveYawDeg = isAimable ? (node.baseYawDeg + masterYawDeg) : node.baseYawDeg;

        const tiltRad = THREE.MathUtils.degToRad(effectiveTiltDeg);
        const yawRad = THREE.MathUtils.degToRad(effectiveYawDeg);

        node.gimbalYaw.rotation.y = yawRad;
        node.gimbalTilt.rotation.x = -tiltRad;

        // Only scale beam angle dynamically for aimable spotlights; keep 65°/55°/Mini45 optical fidelity intact!
        let beamScale = 1;
        if (isAimable) {
          const baseHalfRad = THREE.MathUtils.degToRad(node.visualBeam * 0.5);
          beamScale = Math.tan(userHalfBeamRad) / Math.max(0.05, Math.tan(baseHalfRad));
        }
        node.coneMesh.scale.set(beamScale, 1, beamScale);

        node.coneMesh.visible = isOn && showCones;
        node.arrowHelper.visible = isOn && showCones && node.showArrow;
        node.pointLight.intensity = isOn ? node.ptIntensity : 0;
        node.lensMat.color.setHex(isOn ? node.colorHex : 0x1e293b);

        const hDrop = node.origin.y - 0.02;
        const offsetDist = Math.tan(tiltRad) * hDrop * 0.72;
        const px = node.origin.x + Math.sin(yawRad) * offsetDist;
        const pz = node.origin.z + Math.cos(yawRad) * offsetDist;
        node.poolMesh.position.set(px, 0.016, pz);
        node.poolMesh.scale.setScalar(beamScale * (1 + Math.abs(effectiveTiltDeg) * 0.014));
        node.poolMesh.visible = isOn;
      });

      coveStrips.forEach(strip => {
        const cir = circuitMap[strip.circuitId];
        const isOn = cir ? cir.on : true;
        strip.mesh.visible = isOn;
        strip.glowMesh.visible = isOn;
        strip.light.intensity = isOn ? strip.intensity : 0;
      });

      heatmapMeshes.forEach(hm => {
        const cir = circuitMap[hm.circuitId];
        const isOn = cir ? cir.on : true;
        hm.mesh.visible = isOn && showHeatmap;
      });

      // Show red glare overlay ONLY when user explicitly activates the "Lỗi cũ lắp đèn giữa giường" comparison!
      if (glareWarningMesh) {
        const ct3 = circuitMap['M_CT3'] || circuitMap['AB_CT3'] || circuitMap['BD_CT3'];
        const isOldGlare = altOptionActive && ct3 && ct3.on;
        glareWarningMesh.material.opacity = isOldGlare ? 0.52 : 0.0;
      }

      let totalLux = 0;
      let totalWatt = 0;
      let activeCount = 0;
      cfg.circuits.forEach(c => {
        if (c.on) {
          totalLux += c.luxContrib;
          totalWatt += c.watt;
          activeCount++;
        }
      });

      const elLux = rootEl.querySelector('.hud-val-lux');
      const elWatt = rootEl.querySelector('.hud-val-watt');
      const elTilt = rootEl.querySelector('.hud-val-tilt');
      const elUgr = rootEl.querySelector('.hud-val-ugr');
      const elSliderTiltVal = rootEl.querySelector('.slider-tilt-label');
      const elSliderYawVal = rootEl.querySelector('.slider-yaw-label');

      const sc = cfg.scenes.find(s => s.id === currentSceneId);
      const exactSceneMatch = sc && cfg.circuits.every(c => c.on === sc.activeCircuits.includes(c.id));
      let displayLux = exactSceneMatch ? sc.targetLux : Math.min(560, Math.round(totalLux * 0.72));
      if (activeCount === 0) displayLux = 0;

      let ugrText = sc ? sc.ugr : 'UGR < 15 (Chóa đen chống chói)';
      let ugrAlert = false;
      if (altOptionActive && (currentZoneId === 'T2' || currentZoneId === 'BED_AB' || currentZoneId === 'BED_BD')) {
        ugrText = '⚠️ CHẾ ĐỘ SO SÁNH LỖI CŨ (CHÓI MẮT!)';
        ugrAlert = true;
      } else if (altOptionActive && currentZoneId === 'TUM_WC') {
        ugrText = '⚠️ LỖI CŨ: ĐỔ BÓNG MẮT KHI SOI GƯƠNG!';
        ugrAlert = true;
      } else if (displayLux === 0) {
        ugrText = 'Tắt hết đèn (0 Lux)';
      }

      if (elLux) elLux.textContent = `${displayLux} Lux`;
      if (elWatt) elWatt.textContent = `${totalWatt} W (${activeCount}/${cfg.circuits.length} lộ)`;
      if (elTilt) elTilt.textContent = `Spot bẻ ${masterTiltDeg}° • Xoay ${masterYawDeg}° • Góc Spot ${masterBeamDeg}°`;
      if (elUgr) {
        elUgr.textContent = ugrText;
        elUgr.style.color = ugrAlert ? '#fb7185' : '#34d399';
      }
      if (elSliderTiltVal) elSliderTiltVal.textContent = `${masterTiltDeg}°`;
      if (elSliderYawVal) elSliderYawVal.textContent = `${masterYawDeg}°`;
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
          return `
            <button type="button" class="scene-card-btn ${isAct ? 'active' : ''}" data-scene-id="${sc.id}">
              <div class="scene-card-top">
                <strong>${sc.name}</strong>
                <span class="scene-lux-pill">${sc.targetLux} Lux</span>
              </div>
              <div class="scene-card-desc">${sc.desc}</div>
            </button>
          `;
        }).join('');
        sceneContainer.querySelectorAll('[data-scene-id]').forEach(btn => {
          btn.addEventListener('click', () => applyScenePreset(btn.getAttribute('data-scene-id'), true));
        });
      }

      const circuitContainer = rootEl.querySelector('.studio-circuit-list');
      if (circuitContainer) {
        circuitContainer.innerHTML = cfg.circuits.map(c => {
          const cctTag = c.cct === 5000 ? '5000K ❄️' : (c.cct <= 3000 ? `${c.cct}K 🟠` : `${c.cct}K ⚪`);
          return `
            <button type="button" class="circuit-switch-btn ${c.on ? 'on' : 'off'}" data-circuit-id="${c.id}">
              <span class="circuit-dot"></span>
              <div style="text-align:left;flex:1;">
                <div style="font-weight:700;font-size:0.8rem;color:#fff;">${c.code}</div>
                <div style="font-size:0.72rem;color:#cbd5e1;line-height:1.3;margin:1px 0;">${c.name}</div>
                <div style="font-size:0.7rem;color:#94a3b8;">${c.watt}W • ${cctTag} • +${c.luxContrib} Lux ${c.aimable ? '• 🎯 Chỉnh góc chóa' : ''}</div>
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
      if (!showLabels) {
        hudOverlay.innerHTML = '';
        return;
      }
      const rect = domCanvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const placed = [];
      const htmlParts = [];
      const tempV = new THREE.Vector3();
      labelAnchors.forEach(item => {
        tempV.copy(item.pos);
        tempV.project(camera);
        if (tempV.z > 1) return;
        let x = (tempV.x * 0.5 + 0.5) * rect.width;
        let y = (-tempV.y * 0.5 + 0.5) * rect.height;
        if (x < 10 || x > rect.width - 10 || y < 10 || y > rect.height - 10) return;
        // Clamp inside viewport & gently nudge vertically if overlapping a previously placed label
        x = Math.max(125, Math.min(rect.width - 125, x));
        y = Math.max(72, Math.min(rect.height - 24, y));
        for (let iter = 0; iter < 5; iter++) {
          let collided = false;
          for (let j = 0; j < placed.length; j++) {
            if (Math.abs(x - placed[j].x) < 195 && Math.abs(y - placed[j].y) < 28) {
              y = (y + 30 <= rect.height - 24) ? y + 30 : Math.max(72, y - 30);
              collided = true;
            }
          }
          if (!collided) break;
        }
        placed.push({ x, y });
        htmlParts.push(
          `<div class="label-3d-pin ${item.cls || ''}" style="transform:translate(-50%,-50%);left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;">${item.text}</div>`
        );
      });
      hudOverlay.innerHTML = htmlParts.join('');
    }

    function resizeRenderer() {
      const w = canvasWrap.clientWidth || 800;
      const h = canvasWrap.clientHeight || 540;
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

    const tiltSlider = rootEl.querySelector('.opple-slider-tilt');
    if (tiltSlider) {
      tiltSlider.addEventListener('input', (e) => {
        masterTiltDeg = parseInt(e.target.value, 10) || 0;
        updateSimulationState();
      });
    }

    const yawSlider = rootEl.querySelector('.opple-slider-yaw');
    if (yawSlider) {
      yawSlider.addEventListener('input', (e) => {
        masterYawDeg = parseInt(e.target.value, 10) || 0;
        updateSimulationState();
      });
    }

    rootEl.querySelectorAll('[data-beam-deg]').forEach(btn => {
      btn.addEventListener('click', () => {
        masterBeamDeg = parseInt(btn.getAttribute('data-beam-deg'), 10) || 24;
        rootEl.querySelectorAll('[data-beam-deg]').forEach(b => b.classList.toggle('active', b === btn));
        updateSimulationState();
      });
    });

    const btnAimZero = rootEl.querySelector('.btn-aim-zero');
    if (btnAimZero) {
      btnAimZero.addEventListener('click', () => {
        masterTiltDeg = 0;
        masterYawDeg = 0;
        if (tiltSlider) tiltSlider.value = '0';
        if (yawSlider) yawSlider.value = '0';
        updateSimulationState();
      });
    }

    const btnAimOptimal = rootEl.querySelector('.btn-aim-optimal');
    if (btnAimOptimal) {
      btnAimOptimal.addEventListener('click', () => {
        const cfg = ZONE_CONFIGS[currentZoneId];
        masterTiltDeg = cfg.defaultTilt || 0;
        masterYawDeg = 0;
        masterBeamDeg = cfg.defaultBeam || 24;
        if (tiltSlider) tiltSlider.value = String(masterTiltDeg);
        if (yawSlider) yawSlider.value = '0';
        rootEl.querySelectorAll('[data-beam-deg]').forEach(b => {
          b.classList.toggle('active', parseInt(b.getAttribute('data-beam-deg'), 10) === masterBeamDeg);
        });
        updateSimulationState();
      });
    }

    const btnToggleCones = rootEl.querySelector('.btn-toggle-cones');
    if (btnToggleCones) {
      btnToggleCones.addEventListener('click', () => {
        showCones = !showCones;
        btnToggleCones.classList.toggle('active', showCones);
        updateSimulationState();
      });
    }

    const btnToggleHeatmap = rootEl.querySelector('.btn-toggle-heatmap');
    if (btnToggleHeatmap) {
      btnToggleHeatmap.addEventListener('click', () => {
        showHeatmap = !showHeatmap;
        btnToggleHeatmap.classList.toggle('active', showHeatmap);
        updateSimulationState();
      });
    }

    const btnToggleLabels = rootEl.querySelector('.btn-toggle-labels');
    if (btnToggleLabels) {
      btnToggleLabels.addEventListener('click', () => {
        showLabels = !showLabels;
        btnToggleLabels.classList.toggle('active', showLabels);
        update3DLabels();
      });
    }

    const btnToggleAlt = rootEl.querySelector('.btn-toggle-alt-option');
    if (btnToggleAlt) {
      btnToggleAlt.addEventListener('click', () => {
        altOptionActive = !altOptionActive;
        loadZone(currentZoneId);
      });
    }

    const btnAutoRotate = rootEl.querySelector('.btn-toggle-autorotate');
    if (btnAutoRotate) {
      btnAutoRotate.addEventListener('click', () => {
        autoRotate = !autoRotate;
        updateAutoRotateBtn();
      });
    }

    window.addEventListener('resize', resizeRenderer);

    function animate() {
      if (!isSimulationRunning) return;
      rafId = requestAnimationFrame(animate);
      if (autoRotate && !orbit.isDragging) {
        orbit.theta += 0.0032;
        updateCameraTransform();
      }
      if (fanRotors.length > 0) {
        const cfg = ZONE_CONFIGS[currentZoneId];
        fanRotors.forEach(fr => {
          const cir = cfg.circuits.find(c => c.id === fr.circuitId);
          if (!cir || cir.on) fr.rotorGroup.rotation.y += 0.072;
        });
      }
      renderer.render(scene, camera);
      update3DLabels();
    }

    function startSimulation() {
      if (!isSimulationRunning) {
        isSimulationRunning = true;
        resizeRenderer();
        animate();
      }
    }

    function stopSimulation() {
      isSimulationRunning = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    rootEl.addEventListener('contentvisibilityautostatechange', (event) => {
      if (event.skipped) stopSimulation();
      else startSimulation();
    });

    resizeRenderer();
    const urlZone = new URLSearchParams(window.location.search).get('zone');
    const initialZone = (urlZone && ZONE_CONFIGS[urlZone]) ? urlZone : 'T1';
    loadZone(initialZone);
    animate();

    return { loadZone, setCameraPreset, applyScenePreset, startSimulation, stopSimulation };
  }

  window.initQVillaFinal3DLighting = function () {
    document.querySelectorAll('.js-qvilla-3d-final').forEach(el => {
      if (!el.dataset.studioInitialized) {
        el.dataset.studioInitialized = 'true';
        createStudioInstance(el);
      }
    });

    document.querySelectorAll('dialog[closedby="any"]').forEach(dialog => {
      if (!('closedBy' in HTMLDialogElement.prototype) && !dialog.dataset.fallbackBound) {
        dialog.dataset.fallbackBound = 'true';
        dialog.addEventListener('click', (event) => {
          if (event.target !== dialog) return;
          const rect = dialog.getBoundingClientRect();
          const inside = (
            rect.top <= event.clientY && event.clientY <= rect.top + rect.height &&
            rect.left <= event.clientX && event.clientX <= rect.left + rect.width
          );
          if (!inside) dialog.close();
        });
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', window.initQVillaFinal3DLighting);
  } else {
    window.initQVillaFinal3DLighting();
  }
})();
