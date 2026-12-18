/**
 * Q VILLA — MÔ PHỎNG CHIẾU SÁNG 3D CHỐT THI CÔNG (FINAL CONSTRUCTION EDITION · 4 TẦNG FULL + 4 SOI CẬN = 8 ZONES)
 * Hệ đèn chốt: Mix OSRAM Lòng Đen CRI 97 (IMG_2943/44 & IMG_2938) + OPPLE Rc-U 9W + Basi / Ống bơ / Tường IP65
 * Tổng khối lượng: 189 bộ đèn (143 âm trần thạch cao + 03 hắt tường chiếu nghỉ cầu thang + 43 ngoài trời: 24 Basi + 09 Ống bơ bê tông + 10 IP65)
 * Quy chuẩn chốt:
 *  - Tầng 1 Full (100% mặt bằng): Mặt tiền & Hiên Basi · Đường luồng 0,9m · Tiền Sảnh phẳng 3 bóng · Khách 12 bóng + Quạt Panasonic L6
 *    Bàn Ăn 2×2 + Quạt L6A · Thông tầng L7 · Bếp & Đảo 36° · Cầu Thang T1 · WC-01 (5 bóng 380mm) & Giếng Trời · P.Ngủ Ông Bà 3 CT (+ bàn phấn ĐB) · Sân Sau 1:1
 *  - Tầng 2 Full (100% mặt bằng): Logia Basi · Master PA 1C-1 chuẩn KT-2.08 (Vách 1,69m từ mỏ tường Trục B, lối 1,15m, Bo dầm +2.92m, Vòm chính tâm 1.72m, WC Master 04 bóng chuẩn) · Pantry D7A · Hành Lang & Cầu Thang T1 (+1.9m) · WC Chung T2 · P.Ngủ 1 (B-D) & P.Ngủ 2 (A-B + L9 góc ĐB) + BC Đông
 *  - Tầng 3 Full (100% mặt bằng): Logia 02 · P.Thờ PA1+W7 (08 bóng 65° 4K đồng bộ + Trúc Chỉ 2700K & LED khe 3K) · P.Làm Việc Đôi (5000K) · Đọc sách D7A (4K) · Hành Lang & Cầu Thang T2 (+1.9m) · WC Chung T3 · P.Ngủ 3 & P.Ngủ 4 (+ L9 bàn phấn ĐB) + BC Đông
 *  - Tầng Tum Full (100% mặt bằng): Sân Trước Basi 3K · Cầu Thang T3 (+1.9m · Đỉnh mái Polycarbonate) · Hành Lang (04 OPPLE) & Kho Solar (03 OPPLE) · Sân BBQ/Yoga Basi 3K + Mái Kính Thông Tầng · Sân Phơi Basi 4K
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
      badge: 'TẦNG 1 FULL 100% • 61 ĐÈN + CẦU THANG + WC-01 + P.NGỦ ÔNG BÀ (+ BÀN PHẤN ĐB) + 02 QUẠT PANASONIC + L7 + SÂN SAU',
      title: 'Tầng 1 Full 100% (Toàn Mặt Bằng): Khách/Ăn 2×2 • Cầu Thang • WC-01 (380mm) • P.Ngủ Ông Bà • L7 • Luồng & Sân Sau 1:1',
      subtitle: 'Đủ 100% không gian Tầng 1 theo CAD 1:1: Mặt tiền & Hiên Basi · Đường luồng 0,9m · Tiền Sảnh phẳng 3 bóng · Khách 12 bóng + Quạt Ø1,5m · Bàn Ăn 2×2 + Quạt Ø1,5m · Thông tầng L7 · Bếp & Đảo 36° · Cầu Thang T1 · WC-01 (5 bóng 380mm) & Giếng Trời · P.Ngủ Ông Bà 3 CT (Mini Φ45) view Vườn WPC S1B · Sân sau 8,1m',
      dims: { w: 16.4, d: 9.8, h: 3.53 },
      defaultTilt: 0,
      defaultBeam: 36,
      targetLuxLabel: '264–307 Lux (Khách/Ăn) | 550 Lux (Bếp) | 380 Lux (WC-01) | 350 Lux (Ông Bà) | 134 Lux (L7)',
      optionLabel: 'So sánh Chống Chớp Quạt Ø1,5m & Sảnh: Chốt Final (Ăn 2×2 + Sảnh 3 Bóng + Đảo 36°) ↔ Bản Cũ (1 Bóng Sát Cánh 101mm + Đảo 24°)',
      cameras: {
        iso:      { pos: [-1.2, 11.4, 14.2], target: [0.0, 0.9, 0.2], name: '🎥 1. Toàn Cảnh 100% Tầng 1' },
        top:      { pos: [0.0, 19.6, 0.01], target: [0.0, 0, -0.1], name: '🗺️ 2. Mặt Bằng CAD 1:1 (Top-Down)' },
        living:   { pos: [-3.9, 1.75, 3.65], target: [-4.1, 1.45, -2.15], name: '🛋️ 3. P.Khách & Tiền Sảnh' },
        dining:   { pos: [-0.2, 2.15, 2.25], target: [0.85, 1.05, -2.05], name: '🍽️ 4. Bàn Ăn 2×2 • L7 • Đảo Bếp 36°' },
        stair_wc: { pos: [-0.8, 3.85, 7.65], target: [0.25, 1.25, 2.25], name: '🪜 5. Cầu Thang T1 & WC-01 (5 Bóng 380mm)' },
        ongba:    { pos: [1.85, 2.65, 6.25], target: [4.65, 1.15, 2.15], name: '🛏️ 6. P.Ngủ Ông Bà (Mini Φ45) & View S1B' },
        backyard: { pos: [2.4, 5.2, 5.9], target: [7.0, 1.05, 0.15], name: '🌿 7. Sân Sau Chữ L 8,1m' },
        alley:    { pos: [-7.8, 2.75, -6.85], target: [1.2, 1.25, -4.45], name: '🚶 8. Đường Luồng Bắc 0,9m & Mặt Tiền' }
      },
      circuits: [
        { id: 'L3A', code: 'Lộ 3A (Mặt Tiền & Luồng Bắc)', name: '02 Đèn hắt tường 2 đầu Mặt tiền Tây (3K IP65) + 02 Đèn tường Đường luồng Bắc 0,9m (4K IP65 +2,2m)', watt: 40, cct: 3000, luxContrib: 45, on: true, aimable: false },
        { id: 'L4AB', code: 'Lộ 4A + 4B (Hiên & Mái Ô Tô Basi)', name: 'Trần nhôm Basi (0% ống bơ): 02 OPPLE Rc-U-R75-9W-55°-BK 3K (Hiên L4A) + 04 OPPLE Rc-U-R75-9W-55°-BK 4K (Mái sân ô tô L4B)', watt: 54, cct: 3000, luxContrib: 65, on: true, aimable: false, beamFixed: 55 },
        { id: 'L1', code: 'Lộ 1 (Tiền Sảnh Phẳng)', name: '03 Downlight OSRAM 65° Đen (10W · 4000K) Thẳng Tâm Dọc — Đã Bỏ Hộp & Bỏ LED Dây Sảnh', watt: 30, cct: 4000, luxContrib: 95, on: true, aimable: false, beamFixed: 65 },
        { id: 'L4', code: 'Lộ 4 (LED Khe Hắt Khách)', name: 'LED Dây COB 24V 3000K Hắt Hộp Trần P.Khách (+3.53m) & Khe Rèm Tây — Bỏ 100% Ray L5', watt: 72, cct: 3000, luxContrib: 55, on: true, aimable: false },
        { id: 'L3', code: 'Lộ 3 (Viền P.Khách · 12 Bóng 4K)', name: '12 Downlight OSRAM 65° Đen (10W · 4000K) — 264–306 lx, Thoát Cánh Panasonic 1,2m', watt: 120, cct: 4000, luxContrib: 265, on: true, aimable: false, beamFixed: 65 },
        { id: 'L6', code: 'Lộ 6 (Quạt Panasonic Khách Ø1,5m)', name: 'Quạt Trần Panasonic 5 Cánh DC Không Đèn (Ø1,50m · Remote · Công Tắc L6 Ngắt Nguồn)', watt: 37, cct: 4000, luxContrib: 0, on: true, aimable: false },
        { id: 'L5A', code: 'Lộ 5A (Bàn Ăn 2×2 & HL · 09 Bóng)', name: '09 Downlight OSRAM 65° Đen (10W · 4000K): Khung 2×2 (1400×1725, 307 lx, 0% Chớp) + Dãy Đông + HL', watt: 90, cct: 4000, luxContrib: 307, on: true, aimable: false, beamFixed: 65 },
        { id: 'L6A', code: 'Lộ 6A (Quạt Panasonic Ăn Ø1,5m)', name: 'Quạt Trần Panasonic 5 Cánh DC Không Đèn (Ø1,50m · Remote · Chính Tâm Bàn Ăn 8 Ghế)', watt: 37, cct: 4000, luxContrib: 0, on: true, aimable: false },
        { id: 'L7', code: 'Lộ 7 (Thông Tầng T1 · T1-03)', name: '02 Đèn Hắt Tường 2 Đầu IP65 12W 3000K Đối Xứng Đông–Tây (+2,2m · 134 lx · Mái Kính Lên Tum)', watt: 24, cct: 3000, luxContrib: 134, on: true, aimable: false },
        { id: 'L12_DAO', code: 'Lộ 12 [4d] (Đảo Bếp 36° 4K)', name: '03 Spotlight OSRAM Lòng Đen (8W · 4000K · Góc 36° Rộng Êm · Bước 200-200mm Chuẩn XHOME KT-4.06)', watt: 24, cct: 4000, luxContrib: 165, on: true, aimable: true, defaultTilt: 0, defaultYaw: 0, beam: 36 },
        { id: 'L12_BEP', code: 'Lộ 12+10 (Bếp Chữ L 4K)', name: '04 Downlight OSRAM 65° Đen (10W · 4000K) + LED Dây 24V Đáy Tủ Bếp L10 (4000K)', watt: 65, cct: 4000, luxContrib: 260, on: true, aimable: false, beamFixed: 65 },
        { id: 'STAIR_T1', code: 'Cầu Thang T1→T2 (T1-02 ⇄ T2-01 · 3000K)', name: '01 Đèn Hắt Tường 2 Đầu Chiếu Nghỉ 3000K (+1,9m · 8–12W) + Đầu Chờ Cảm Biến Hiện Diện CB', watt: 12, cct: 3000, luxContrib: 110, on: true, aimable: false },
        { id: 'WC1', code: 'WC-01 Tầng 1 (T1-05 · 05 Bóng + LED)', name: '02 Lavabo 65° Dịch Gương 380mm + 01 Sảnh + 01 Tắm 36° IP44 + 01 Bồn Cầu 36° IP44 + LED Gương IP68', watt: 68, cct: 4000, luxContrib: 380, on: true, aimable: false, beamFixed: 65 },
        { id: 'OB_BED', code: 'P.Ngủ Ông Bà (T1-08/09 · 3 CT + Bàn Phấn ĐB)', name: 'Đồng Bộ 4000K: CT1 (02 Đầu Giường 24°) + CT2 (05 Nền 65° gồm 01 Bàn Phấn ĐB) + CT3 (02 Mini Φ45 Đuôi Giường) + LED L15 3K', watt: 128, cct: 4000, luxContrib: 365, on: true, aimable: true, defaultTilt: 15, defaultYaw: 0, beam: 24 },
        { id: 'L13A', code: 'Lộ 13a (Sân Sau Công Năng 4K IP65)', name: '03 Đèn IP65 4000K (T1-07 Nút 1): Giặt/Ô Rửa -3cm + Xà Gồ Bếp Phụ 4 Ô + Cụm Lọc Composite Góc Nam', watt: 36, cct: 4000, luxContrib: 110, on: true, aimable: false, beamFixed: 36 },
        { id: 'L13B', code: 'Lộ 13b (Sân Sau Vườn WPC 3K)', name: '01 Đèn Tường IP65 Hắt Xuống 3000K (T1-07 Nút 2) Rọi Vườn Cây & Lam WPC 2,3m View S1B Ông Bà', watt: 12, cct: 3000, luxContrib: 45, on: true, aimable: false }
      ],
      scenes: [
        { id: 'cad_all', name: '✨ 1. Bật 100% Đèn Toàn Tầng 1 (61 Đèn + Cầu Thang • Khớp 100% CAD)', desc: 'Mặc định bật đủ toàn bộ 16 lộ Tầng 1: Mặt tiền, Luồng, Khách/Ăn 2×2, Quạt Panasonic, L7, Bếp, Cầu Thang T1, WC-01, P.Ngủ Ông Bà (+ bàn phấn ĐB) & Sân sau', activeCircuits: ['L3A', 'L4AB', 'L1', 'L4', 'L3', 'L6', 'L5A', 'L6A', 'L7', 'L12_DAO', 'L12_BEP', 'STAIR_T1', 'WC1', 'OB_BED', 'L13A', 'L13B'], presetTilt: 0, targetLux: 520, ugr: '13.6 (0% chớp cánh Ø1,50m)' },
        { id: 'guest', name: '🛋️ 2. Đón Khách Buổi Tối (Khách · Ăn 2×2 · Cầu Thang · Thông Tầng L7)', desc: 'Bật Mặt tiền/Hiên + Sảnh + Khách 12 bóng + Bàn Ăn 2×2 + Thông tầng L7 + Đảo Bếp 36° + Cầu Thang T1 + Vườn WPC (tắt PN Ông Bà để nghỉ)', activeCircuits: ['L3A', 'L4AB', 'L1', 'L4', 'L3', 'L6', 'L5A', 'L6A', 'L7', 'L12_DAO', 'STAIR_T1', 'L13B'], presetTilt: 0, targetLux: 425, ugr: '13.4 (Sang trọng & ấm áp)' },
        { id: 'stair_wc_check', name: '🪜 3. Soi Chiếu Sáng Cầu Thang T1 • WC-01 (380mm) & P.Ngủ Ông Bà', desc: 'Bấm Camera 5 hoặc 6! Tập trung kiểm tra ánh sáng Cầu Thang 3000K, WC-01 5 bóng 380mm, P.Ngủ Ông Bà 3 CT & View Vườn WPC qua cửa sổ S1B', activeCircuits: ['STAIR_T1', 'WC1', 'OB_BED', 'L13B', 'L5A'], presetTilt: 15, targetLux: 380, ugr: '12.9 (0% chói trên giường)' },
        { id: 'cook', name: '🍳 4. Nấu Ăn & Bữa Cơm Gia Đình (307–550 Lux CRI 97)', desc: 'Bấm Camera 4! Bật Bàn Ăn khung 2×2 (307 lx CRI 97) + Quạt L6A + Đảo Bếp 36° + Bếp chữ L + Thông tầng L7 + Cầu Thang dẫn lối', activeCircuits: ['L5A', 'L6A', 'L7', 'L12_DAO', 'L12_BEP', 'STAIR_T1', 'L13B'], presetTilt: 0, targetLux: 480, ugr: '13.8 (Đồ ăn chuẩn màu)' },
        { id: 'night_quiet', name: '🌙 5. Đi Đêm An Toàn (LED L4 + Cầu Thang 3K + L7 + Vườn WPC)', desc: 'Tắt hết đèn trần chính, chỉ giữ LED khe hắt L4 + Cầu Thang 3K + Thông tầng L7 + Vườn WPC 3K + Mặt tiền an ninh', activeCircuits: ['L3A', 'L4', 'L6', 'L7', 'STAIR_T1', 'L13B'], presetTilt: 0, targetLux: 110, ugr: '< 10.5 (Êm mắt ban đêm)' }
      ]
    },

    EXT_BACKYARD: {
      id: 'EXT_BACKYARD',
      badge: 'CHUYÊN SÂU NGOẠI THẤT T1 • SÂN SAU CHỮ L (8,1×1,86M) • ĐƯỜNG LUỒNG BẮC (0,9M) • MẶT TIỀN',
      title: 'Chi Tiết 3D Sân Sau Chữ L (5 Phân Khu 1:1 + Mái Kính) & Đường Luồng Bắc (0,9m) + Mặt Tiền Hiên Basi',
      subtitle: 'Tường Cutaway 1 chiều (FrontSide) không chắn góc nhìn 360° • Sân sau Đông 8,10×1,86m: (1) Tháp Giặt+Sấy & HG-1 → (2) Ô Sân Rửa âm -3cm → (3) Bàn Bếp Phụ 4 ô 2,0m (đèn xà gồ L13a-2) → (4) Vườn Cây + Lam WPC 2,3m view cửa sổ Ông Bà S1B (L13b 3K) → (5) Hộc 2 Bơm + 2 Composite 1054 + Bể lọc • Đường luồng Bắc 0,9m (L3A +2,2m) • Hiên & Mái ô tô Basi (L4A/4B)',
      dims: { w: 15.2, d: 10.6, h: 3.72 },
      defaultTilt: 0,
      defaultBeam: 36,
      targetLuxLabel: '365–420 Lux (Bếp Phụ 4 Ô & Giặt Rửa 4K) | 115 Lux (Vườn WPC View S1B 3K) | 195 Lux (Đường Luồng 4K)',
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
        { id: 'EXT_13A_WASH', code: 'L13a-1 (Giặt Sấy & Ô Rửa -3cm · 4K)', name: '01 Đèn tường IP65 12W 4000K (+2,2m tường Đông) ngay tim Ô Sân Rửa âm -3cm & Tháp Giặt Sấy (0–2,2m)', watt: 12, cct: 4000, luxContrib: 145, on: true, aimable: false },
        { id: 'EXT_13A_COOK', code: 'L13a-2 (Xà Gồ Bếp Phụ 4 Ô · 4K)', name: '01 Đèn ống bơ/thanh IP65 12W 4000K kẹp gọn dưới xà gồ mái kính trên Bàn bếp phụ 2,0m (lệch ống khói, 0% bóng lưng!)', watt: 12, cct: 4000, luxContrib: 185, on: true, aimable: false, beamFixed: 36 },
        { id: 'EXT_13A_FILT', code: 'L13a-4 (Cụm 2 Bơm & 2 Composite · 4K)', name: '01 Đèn tường IP65 10W 4000K góc Trục A (6,65–8,10m) soi rõ đồng hồ áp suất, van lọc & bể lọc 2 tầng', watt: 10, cct: 4000, luxContrib: 110, on: true, aimable: false },
        { id: 'EXT_13B_WPC', code: 'L13b (Vườn Cây + Lam WPC View S1B · 3K)', name: 'Nút riêng T1-07: 01 Đèn tường hắt xuống IP65 12W 3000K tạo mảng xanh ấm áp xuyên kính cho P.Ông Bà!', watt: 12, cct: 3000, luxContrib: 95, on: true, aimable: false },
        { id: 'EXT_ALLEY', code: 'L3A-Bắc (Đường Luồng Bắc 0,9m · 4K)', name: '02 Đèn treo tường IP65 12W 4000K gắn cao +2,20m dọc hông Bắc P.Khách & Bếp nối ra cửa Giặt/HG-1', watt: 24, cct: 4000, luxContrib: 120, on: true, aimable: false },
        { id: 'EXT_FACADE', code: 'L3A-Tây (Mặt Tiền Hắt 2 Đầu · 3K)', name: '02 Đèn hắt tường 2 đầu lên/xuống 10W 3000K IP65 hai bên cửa kính Phòng Khách tạo điểm nhấn biệt thự', watt: 20, cct: 3000, luxContrib: 65, on: true, aimable: false },
        { id: 'EXT_BASI', code: 'L4A + L4B (Hiên 3K & Mái Ô Tô 4K Basi)', name: 'Trần nhôm Basi khoét âm Φ75 (0% ống bơ): 02 OPPLE Rc-U 9W 55° lòng đen 3K Hiên + 04 OPPLE Rc-U 9W 55° lòng đen 4K Mái sân ô tô', watt: 54, cct: 3000, luxContrib: 165, on: true, aimable: false, beamFixed: 55 }
      ],
      scenes: [
        { id: 'ext_all', name: '✨ 1. Bật Hết 100% Ngoại Thất T1 (Sân Sau • Đường Luồng • Mặt Tiền)', desc: 'Mặc định bật đủ toàn bộ 08 đèn tường/xà gồ IP65 (L13a/b + L3A) + 06 đèn Trần nhôm Basi (L4A/L4B) để soi đủ mọi góc camera!', activeCircuits: ['EXT_13A_WASH', 'EXT_13A_COOK', 'EXT_13A_FILT', 'EXT_13B_WPC', 'EXT_ALLEY', 'EXT_FACADE', 'EXT_BASI'], presetTilt: 0, targetLux: 390, ugr: '13.2 (Khớp 100% CAD chốt)' },
        { id: 'ext_view_ongba', name: '🌿 2. View Vườn Cây WPC 3000K Từ Cửa Sổ Ông Bà S1B (18h–22h30)', desc: 'Bấm Camera 4! Tắt đèn 4K kỹ thuật, chỉ bật L13b (3K) + Đèn hắt mặt tiền 3K → cửa sổ S1B nhìn ra mảng cây & lam WPC ấm như resort', activeCircuits: ['EXT_13B_WPC', 'EXT_FACADE'], presetTilt: 0, targetLux: 110, ugr: '10.2 (Xuyên kính không bị gương đen)' },
        { id: 'ext_cook_wash', name: '🔥 3. Nấu Bếp Phụ 4 Ô & Giặt Rửa Ô Âm -3cm (4000K Rõ Nét)', desc: 'Bấm Camera 3! Bật đủ L13a (Giặt/Rửa + Xà gồ Bếp phụ + Cụm lọc) + Vườn WPC — không bóng lưng khi băm chặt/nấu bếp khè', activeCircuits: ['EXT_13A_WASH', 'EXT_13A_COOK', 'EXT_13A_FILT', 'EXT_13B_WPC'], presetTilt: 0, targetLux: 365, ugr: '12.8 (IP65 chống hơi nước/mỡ)' },
        { id: 'ext_alley_welcome', name: '🚶 4. Dẫn Lối Đường Luồng Bắc (0,9m) & Đón Xe Sân Trước', desc: 'Bấm Camera 5 hoặc 6! Bật Đường luồng Bắc L3A (4K) + Hiên & Mái sân ô tô Basi (L4A/L4B) + Mặt tiền hắt 2 đầu 3K', activeCircuits: ['EXT_ALLEY', 'EXT_FACADE', 'EXT_BASI', 'EXT_13A_WASH'], presetTilt: 0, targetLux: 245, ugr: '12.4 (An toàn lối đi hông nhà)' },
        { id: 'ext_night_sec', name: '🌙 5. An Ninh Đêm Khuya (22h30 – 05h30 · Siêu Tiết Kiệm)', desc: 'Chỉ giữ 02 đèn hắt tường Mặt tiền 3K + Vườn WPC 3K (hẹn giờ Aqara tắt sau 23h30) — tổng chỉ ~32W', activeCircuits: ['EXT_FACADE', 'EXT_13B_WPC'], presetTilt: 0, targetLux: 55, ugr: '< 10 (Sang trọng từ ngoài phố)' }
      ]
    },

    T2: {
      id: 'T2',
      badge: 'TẦNG 2 FULL 100% • 51 ĐÈN • MASTER PA 1C-1 (ĐỦ 7 ĐÈN THAY ĐỒ · NÉ 4 CỬA GIÓ CĐ-16) • THANG T1 • WC • PN1 & PN2',
      title: 'Tầng 2 Full 100% (Toàn Mặt Bằng): Master PA 1C-1 & Logia • Pantry D7A • Cầu Thang • Hành Lang • WC-T2 • P.Ngủ 1 & 2',
      subtitle: 'Đủ 100% mặt bằng Tầng 2 chuẩn 1:1 KT-2.08 & Điều hòa CĐ-16 (04 cửa gió thật): Master PA 1C-1 (Vách Tủ 1,69m từ mỏ gạch Trục B 600×250 · Lối đi Đông 1,15m · Bo dầm +2.92m · Vòm Ø1.2m tâm 1,72m · ĐỦ 07 bóng Thay đồ né 100% SAG/RAG 150×800 & CT2 né RAG 150×1000) • Pantry RO D7A (+3.0m) • Hành lang 03 OSRAM 65° + LED L2 & Cầu Thang T1 • WC Chung T2 (5 bóng 380mm) • P.Ngủ 1 & P.Ngủ 2 + 03 Ống bơ Ban công Đông',
      dims: { w: 14.8, d: 8.6, h: 3.08 },
      defaultTilt: 18,
      defaultBeam: 24,
      targetLuxLabel: '430 Lux (Master Vòm Tâm 1.72m) | 380 Lux (WC-T2 & Pantry) | 350–390 Lux (PN1 & PN2 4K)',
      optionLabel: 'Kiểm chứng chống chói Master: Chốt Final (Mini Φ45 Đuôi Giường 0° — 0% Chói) ↔ Lỗi Lắp Đèn Giữa Giường (Chói Mắt!)',
      cameras: {
        iso:      { pos: [-1.0, 10.6, 13.4], target: [0.0, 0.9, 0.1], name: '🎥 1. Toàn Cảnh 100% Tầng 2' },
        top:      { pos: [0.0, 17.8, 0.01], target: [0.0, 0, 0.0], name: '🗺️ 2. Mặt Bằng CAD Tầng 2 (Top-Down)' },
        master:   { pos: [-3.9, 2.55, 4.95], target: [-4.2, 1.35, -1.25], name: '💎 3. Master PA 1C-1 (Vách 1,69m · Vòm Tâm 1,72m)' },
        stair_wc: { pos: [-0.8, 3.65, 7.25], target: [0.25, 1.25, 1.85], name: '🪜 4. Cầu Thang T2 • Hành Lang • WC-T2 (380mm)' },
        pantry:   { pos: [-0.4, 2.35, 1.85], target: [-0.4, 1.25, -2.15], name: '🚰 5. Pantry RO D7A & Sảnh Hành Lang' },
        pn1:      { pos: [1.65, 2.65, -5.85], target: [3.65, 1.15, -2.15], name: '🛌 6. P.Ngủ 1 (B–D · Bỏ Ray · BC Đông)' },
        pn2:      { pos: [1.85, 2.55, 6.25], target: [4.45, 1.15, 2.15], name: '🛏️ 7. P.Ngủ 2 (A–B · Mini Φ45 · BC Đông)' }
      },
      circuits: [
        { id: 'M14', code: 'Master — LED Hắt Hộp +3.08 (L14)', name: 'LED Dây COB 24V 3000K Hắt Hộp Ngủ +3.08m chuẩn KT-4.02 2,61×2,28m (ôm trọn 02 cửa gió thật SAG/RAG 150×1000 · Bo dầm Bắc phẳng +2.92m, KHÔNG LED bụng dầm) + Rèm', watt: 85, cct: 3000, luxContrib: 48, on: true, aimable: false },
        { id: 'M_SLEEP', code: 'Master — Khu Ngủ 09 Bóng 3 CT (4K · Đúng KT-4.07)', name: 'CT1 (02 Đầu Giường 24° cách Bắc 400mm thẳng trục SAG/RAG) + CT2 (05 DL 65° chữ U chuẩn KT-4.07 né 273mm SAG/RAG 150×1000!) + CT3 (02 Mini Φ45 Đuôi Giường 0% Chói)', watt: 78, cct: 4000, luxContrib: 245, on: true, aimable: true, defaultTilt: 15, defaultYaw: 180, beam: 24 },
        { id: 'M17', code: 'Master — Vòm Ø1.2m & 02 Bóng Lối Đông/O1 (L17)', name: 'Vòm Tròn Barrisol Ø1.200mm (60W · 3500K · Tâm Tây 1.720 · Nam 1.500) + 02 OSRAM 65° 10W Lối Đông-Bắc (hàng Bắc Y=3.590 · đầu RAG né 194mm) & Cửa O1 (ngang tâm Vòm Y=4.340 · phía Đông RAG 285mm)', watt: 80, cct: 3500, luxContrib: 225, on: true, aimable: false },
        { id: 'M18', code: 'Master — 05 Bóng L18 (Lưới Thẳng 3×3 · Đủ 07 Đèn)', name: 'Lưới thẳng 3 hàng × 3 trục (dùng chung 100% giữa PA 1C-1 & PA 2!): Hàng Bắc 02 Spot 36° (Tây 525 đầu SAG & Giữa 1.720 trục Vòm) + Hàng Giữa 01 DL 65° Bàn Phấn Tây 275mm (ngang tâm Vòm · né SAG 176mm) + Hàng Nam 02 Spot 36° Tủ #1/#2 (thẳng dọc SAG/RAG né 355mm)', watt: 50, cct: 4000, luxContrib: 215, on: true, aimable: true, defaultTilt: 18, defaultYaw: 0, beam: 36 },
        { id: 'M19', code: 'Master — LED Nội Thất, Hốc Tranh & Tủ (L19)', name: 'LED Hắt Hốc Tranh Vách Tủ 1,69m (Đợt 2, bỏ đèn trần) + LED Bàn Đảo Kính R80 Tâm Phòng + Tủ #1-#3', watt: 78, cct: 3000, luxContrib: 115, on: true, aimable: false },
        { id: 'M_WC_LOGIA', code: 'Master — WC Master (04 Bóng) & Logia Basi', name: 'WC Master (04 bóng chuẩn): 01 Cửa vào 360mm + 01 Lavabo 380mm + 02 Tắm/BC 36° IP44 + LED Gương • Logia Basi: 03 OPPLE Rc-U 9W 3K', watt: 74, cct: 4000, luxContrib: 245, on: true, aimable: false, beamFixed: 65 },
        { id: 'M_PANTRY', code: 'Pantry RO D7A (T2-02 · +3.00m)', name: '01 Downlight OSRAM 65° Đen (10W · 4000K) Trần Phẳng Pantry RO & Robot (Tận Dụng Đế L27 Cũ)', watt: 10, cct: 4000, luxContrib: 140, on: true, aimable: false, beamFixed: 65 },
        { id: 'HL_STAIR_T2', code: 'Hành Lang T2 (HL) & Hắt Tường Thang T1 (+1.9m)', name: '03 OSRAM Downlight 65° 10W Lòng Đen 4000K Hành Lang (HL) + LED Khe Hắt HL (1+2 · 3K) + 01 Đèn Hắt Tường Chiếu Nghỉ T1 (+1.9m · CB)', watt: 78, cct: 4000, luxContrib: 195, on: true, aimable: false, beamFixed: 65 },
        { id: 'WC2_CHUNG', code: 'WC Chung T2 (T2-03 · 05 Bóng 380mm)', name: '02 Lavabo 65° Dịch Gương 380mm + 01 Sảnh + 01 Tắm 36° IP44 + 01 Bồn Cầu 36° IP44 + LED Gương 3 IP68', watt: 68, cct: 4000, luxContrib: 380, on: true, aimable: false, beamFixed: 65 },
        { id: 'PN1_ALL', code: 'Phòng Ngủ 1 — Trục B–D (T2-08 ⇄ T2-09)', name: '3 CT Đồng Bộ 4000K (Bỏ Ray): CT2 (05 Nền) + LED L12 3K đảo chiều đầu giường · CT1 (02 Đầu Giường) + CT3 (02 Mini Φ45)', watt: 128, cct: 4000, luxContrib: 390, on: true, aimable: false, beamFixed: 65 },
        { id: 'PN2_ALL', code: 'Phòng Ngủ 2 — Trục A–B (+ L9 Góc ĐB · T2-11..13)', name: '3 CT + L9 4000K: CT1 (02 Đầu Giường) + CT2 (04 Vòng Nền) + L9 (01 Bàn Phấn/Học ĐB T2-13) + CT3 (02 Mini Φ45) + LED L6 3K', watt: 128, cct: 4000, luxContrib: 365, on: true, aimable: false, beamFixed: 65 },
        { id: 'BC_DONG_T2', code: 'Ban Công Đông T2 (03 Ống Bơ 3K)', name: '03 Ống Bơ Nổi OPPLE US Pro SM 9W 3000K Lắp Trần Bê Tông: 01 Ban Công PN1 + 02 Ban Công PN2', watt: 27, cct: 3000, luxContrib: 45, on: true, aimable: false, beamFixed: 36 }
      ],
      scenes: [
        { id: 'master_full', name: '✨ 1. Bật 100% Đèn Toàn Tầng 2 (54 Đèn gồm đủ 09 Ngủ + 07 Thay Đồ XHOME & Thang T1)', desc: 'Mặc định bật đủ toàn bộ 12 lộ Tầng 2: Master PA 1C-1 (đủ 09 bóng Khu Ngủ chữ U + 07 bóng Thay Đồ né 100% 04 cửa gió thật CĐ-16 + WC Master 04 bóng), Pantry D7A, Hành lang, Hắt tường Thang T1 (+1.9m), WC Chung T2, PN1, PN2 (+ L9 góc ĐB) & Ban công Đông', activeCircuits: ['M14', 'M_SLEEP', 'M17', 'M18', 'M19', 'M_WC_LOGIA', 'M_PANTRY', 'HL_STAIR_T2', 'WC2_CHUNG', 'PN1_ALL', 'PN2_ALL', 'BC_DONG_T2'], presetTilt: 18, targetLux: 440, ugr: '13.2 (0% chói · 0% đè cửa gió ĐH)' },
        { id: 't2_stair_wc', name: '🪜 2. Soi Cầu Thang T2 • Hành Lang • WC Chung T2 & Pantry D7A', desc: 'Bấm Camera 4 hoặc 5! Kiểm tra sáng đều Hành lang 03 OSRAM 65° + LED L2, Cầu Thang T2 3000K, WC Chung 5 bóng (380mm) & Pantry RO D7A', activeCircuits: ['HL_STAIR_T2', 'WC2_CHUNG', 'M_PANTRY'], presetTilt: 18, targetLux: 380, ugr: '13.0 (An toàn giao thông T2)' },
        { id: 'master_dress', name: '💎 3. Riêng Phòng Master PA 1C-1 (Đủ 07 Đèn Thay Đồ · 04 Cửa Gió CĐ-16)', desc: 'Bấm Camera 3! Bật trọn bộ Master chuẩn KT-2.08 + CĐ-16 (Vòm Ø1.2m chính tâm, đủ 07 bóng Thay đồ né 100% SAG/RAG 150×800, Bàn phấn hốc Tây 600mm, LED hốc tranh vách, WC Master & Logia) — tắt PN1/PN2', activeCircuits: ['M14', 'M_SLEEP', 'M17', 'M18', 'M19', 'M_WC_LOGIA'], presetTilt: 18, targetLux: 445, ugr: '13.2 (Boutique Hotel · 0% chạm ĐH)' },
        { id: 't2_kids_study', name: '📚 4. Phòng Ngủ 1 & Phòng Ngủ 2 Học Bài / Sinh Hoạt (4000K CRI 97)', desc: 'Bấm Camera 6 hoặc 7! Bật PN1 (05 DL 65° bỏ Ray) + PN2 (3 CT + Mini Φ45) + Hành lang/Thang + WC Chung T2 + Ban công Đông', activeCircuits: ['HL_STAIR_T2', 'WC2_CHUNG', 'PN1_ALL', 'PN2_ALL', 'BC_DONG_T2'], presetTilt: 18, targetLux: 390, ugr: '13.0 (Chống cận chuẩn 4K)' },
        { id: 't2_night', name: '🌙 5. Đi Đêm Tầng 2 (Chỉ LED Hắt Master + Hành Lang/Cầu Thang + Pantry)', desc: 'Tắt hết đèn ngủ chính, chỉ giữ LED hắt 3000K Master + Hành Lang/Cầu Thang + Pantry RO lấy nước đêm êm mắt', activeCircuits: ['M14', 'M19', 'M_PANTRY', 'HL_STAIR_T2'], presetTilt: 18, targetLux: 95, ugr: '< 10.8 (Không chói đêm)' }
      ]
    },

    T3: {
      id: 'T3',
      badge: 'TẦNG 3 FULL 100% • 51 ĐÈN • P.THỜ 4K+W7 • P.LV 5K • THANG T2 • WC-T3 • PN3 & PN4 (+ L9 BÀN PHẤN ĐB)',
      title: 'Tầng 3 Full 100%: P.Thờ PA1+W7 (4K Đồng Bộ) • P.LV 5000K • Đọc Sách D7A • Cầu Thang • WC-T3 • P.Ngủ 3 & 4',
      subtitle: 'Đủ 100% mặt bằng Tầng 3 theo CAD 1:1: Logia 02 Tây (03 Ống bơ 3K) • P.Thờ PA1+W7 tường Đông (08 bóng 65° 4K đồng bộ + Trúc Chỉ 2700K + Đèn lồng & LED khe 3K) • P.Làm Việc Đôi duy nhất 5000K • Góc Đọc Sách D7A (4K) • Hành lang 03 OSRAM 65° & Cầu Thang T3 lên Tum • WC Chung T3 (5 bóng 380mm) & Giếng Trời • P.Ngủ 3 & P.Ngủ 4 (4K) + BC Đông',
      dims: { w: 14.8, d: 8.6, h: 3.15 },
      defaultTilt: 24,
      defaultBeam: 24,
      targetLuxLabel: '320 Lux (P.Thờ 4K + W7 2700K) | 530 Lux (P.LV 5K) | 380 Lux (WC-T3) | 350–390 Lux (PN3 & PN4 4K)',
      optionLabel: 'Chế độ Cửa Lùa 4 Cánh Trục B: Đóng Kính Mờ (Tách Không Gian P.Thờ ↔ P.Làm Việc 5000K) ↔ Mở Thông Toàn Tầng 3',
      cameras: {
        iso:      { pos: [-1.0, 10.6, 13.4], target: [0.0, 0.9, 0.1], name: '🎥 1. Toàn Cảnh 100% Tầng 3 (3K·4K·5K)' },
        top:      { pos: [0.0, 17.8, 0.01], target: [0.0, 0, 0.0], name: '🗺️ 2. Mặt Bằng CAD Tầng 3 (Top-Down)' },
        altar:    { pos: [-5.5, 1.85, -2.25], target: [-2.4, 1.55, -2.25], name: '🪷 3. Ban Gia Tiên PA1 + W7 Trúc Chỉ & Logia' },
        study:    { pos: [-2.4, 1.95, 5.15], target: [-4.5, 1.15, 1.95], name: '💻 4. P.Làm Việc Đôi 5000K & Tủ Sách 24°' },
        stair_wc: { pos: [-0.8, 3.65, 7.25], target: [0.25, 1.25, 1.65], name: '🪜 5. Cầu Thang T3 • HL • WC-T3 & D7A' },
        pn3:      { pos: [1.65, 2.65, -5.85], target: [3.65, 1.15, -2.15], name: '🛌 6. P.Ngủ 3 (B–D · BC Đông)' },
        pn4:      { pos: [1.85, 2.55, 6.25], target: [4.45, 1.15, 2.15], name: '🛏️ 7. P.Ngủ 4 (A–B · BC Đông)' }
      },
      circuits: [
        { id: 'W14A', code: 'P.Thờ — Lộ 14a (04 Bóng 65° 4K)', name: '04 Downlight OSRAM 65° Đen (10W · 4000K đồng bộ) Hàng Bắc & Tây — Chiếu Nền Êm Dịu 0°', watt: 40, cct: 4000, luxContrib: 120, on: true, aimable: false, beamFixed: 65 },
        { id: 'W14B', code: 'P.Thờ — Lộ 14b (04 Bóng 65° 4K)', name: '04 Downlight OSRAM 65° Đen (10W · 4000K đồng bộ) Hàng Nam & Đông — 0% Rọi Gắt!', watt: 40, cct: 4000, luxContrib: 120, on: true, aimable: false, beamFixed: 65 },
        { id: 'W16_W7', code: 'P.Thờ — Trúc Chỉ W7 & Đèn Lồng', name: 'Vách W7 Đá Kem + LED Viền 2700K + Tranh Trúc Chỉ + Đèn Lồng L16 + Khe Hắt L15 (3000K)', watt: 88, cct: 2700, luxContrib: 115, on: true, aimable: false },
        { id: 'LOGIA_T3', code: 'Logia 02 Tây P.Thờ (L26 · 3 Bóng)', name: '03 Ống Bơ Nổi OPPLE US Pro SM 9W 3000K Lắp Trần Bê Tông Logia 02', watt: 27, cct: 3000, luxContrib: 45, on: true, aimable: false, beamFixed: 36 },
        { id: 'S1', code: 'P.LV Đôi — Bàn Tây S1 (5000K)', name: '03 Downlight OSRAM 65° Đen (10W · 5000K) Cách Tường Tây 450mm, 3 Hàng Thẳng Đều Bước 1.425-1.425mm (Bỏ Ray 48V)', watt: 30, cct: 5000, luxContrib: 310, on: true, aimable: false, beamFixed: 65 },
        { id: 'S3', code: 'P.LV Đôi — Nền & Sofa S3 (5000K)', name: '04 Downlight OSRAM 65° Đen (10W · 5000K) Lưới Thẳng 3 Hàng (Hàng Bắc 1.185-1.185 · Cột Đông 550 · Bước 1.425-1.425) Trần Phẳng +3.130m', watt: 40, cct: 5000, luxContrib: 215, on: true, aimable: false, beamFixed: 65 },
        { id: 'S2', code: 'P.LV Đôi — Tủ Sách S2 (5000K 24°)', name: '02 Spotlight OSRAM Đen (8W · 5000K · 24°) Thẳng Hàng Nam 4 Bóng Bước Đều 790-790-790 (Cách Tủ Sách 350mm · Bẻ 24° + LED Kệ 3K)', watt: 28, cct: 5000, luxContrib: 145, on: true, aimable: true, defaultTilt: 24, defaultYaw: 0, beam: 24 },
        { id: 'D7A_READ', code: 'Góc Đọc Sách D7A (T3-02 · 4000K)', name: '01 Downlight OSRAM 65° Đen (10W · 4000K đồng bộ) Trần Phẳng Window Seat +3.000m', watt: 10, cct: 4000, luxContrib: 155, on: true, aimable: false, beamFixed: 65 },
        { id: 'HL_STAIR_T3', code: 'Hành Lang T3 (HL) & Hắt Tường Thang T2 (+1.9m)', name: '03 OSRAM Downlight 65° 10W Lòng Đen 4000K Hành Lang (HL) + LED Khe Hắt HL (1+2 · 3K) + 01 Đèn Hắt Tường Chiếu Nghỉ T2 (+1.9m · CB)', watt: 78, cct: 4000, luxContrib: 195, on: true, aimable: false, beamFixed: 65 },
        { id: 'WC3_CHUNG', code: 'WC Chung T3 (T3-03 · 05 Bóng 380mm)', name: '02 Lavabo 65° Dịch Gương 380mm + 01 Sảnh + 01 Tắm 36° IP44 + 01 Bồn Cầu 36° IP44 + LED Gương IP68', watt: 68, cct: 4000, luxContrib: 380, on: true, aimable: false, beamFixed: 65 },
        { id: 'PN3_ALL', code: 'Phòng Ngủ 3 — Trục B–D (4000K)', name: '3 CT Đồng Bộ 4000K: CT1 (02 Đầu Giường) + CT2 (05 Nền/Bàn Học) + CT3 (02 Mini Φ45) + LED 3K', watt: 128, cct: 4000, luxContrib: 390, on: true, aimable: false, beamFixed: 65 },
        { id: 'PN4_ALL', code: 'Phòng Ngủ 4 — Trục A–B (+ L9 Bàn Phấn ĐB)', name: '3 CT + L9 4000K: CT1 (02 Đầu Giường) + CT2 (04 Vòng Nền) + L9 (01 Bàn Phấn ĐB T3-12) + CT3 (02 Mini Φ45) + LED L6 3K', watt: 128, cct: 4000, luxContrib: 365, on: true, aimable: false, beamFixed: 65 },
        { id: 'BC_DONG_T3', code: 'Ban Công Đông T3 (03 Ống Bơ 3K)', name: '03 Ống Bơ Nổi OPPLE US Pro SM 9W 3000K Trần Bê Tông: 01 Ban Công PN3 + 02 Ban Công PN4', watt: 27, cct: 3000, luxContrib: 45, on: true, aimable: false, beamFixed: 36 }
      ],
      scenes: [
        { id: 't3_all_3cct', name: '🌈 1. Bật 100% Đèn Toàn Tầng 3 (51 Đèn gồm Thang T2 & PN4 L9 • 4K Đồng Bộ + P.LV 5K)', desc: 'Mặc định bật đủ toàn bộ 13 lộ Tầng 3: P.Thờ 4K + Trúc Chỉ W7 2700K & LED khe 3K, P.Làm Việc 5K, Đọc Sách D7A 4K, Hành lang & Hắt tường Thang T2 (+1.9m), WC-T3, PN3 & PN4 (+ bàn phấn ĐB L9)', activeCircuits: ['W14A', 'W14B', 'W16_W7', 'LOGIA_T3', 'S1', 'S3', 'S2', 'D7A_READ', 'HL_STAIR_T3', 'WC3_CHUNG', 'PN3_ALL', 'PN4_ALL', 'BC_DONG_T3'], presetTilt: 24, targetLux: 530, ugr: '13.8 (Đồng bộ 4K toàn nhà)' },
        { id: 't3_altar_fest', name: '🙏 2. Phòng Thờ Cúng Giỗ Trang Nghiêm (08 Bóng 65° 4K + Trúc Chỉ W7 2700K)', desc: 'Bấm Camera 3! Bật đủ L14a + L14b (4K) + Vách W7 Trúc Chỉ 2700K + Đèn lồng L16 + Khe LED 3K + Logia 02 + Hành lang/Thang', activeCircuits: ['W14A', 'W14B', 'W16_W7', 'LOGIA_T3', 'HL_STAIR_T3'], presetTilt: 24, targetLux: 345, ugr: '12.6 (Sáng rõ · Không loá)' },
        { id: 't3_study_focus', name: '💻 3. Làm Việc Đôi Tập Trung Cao Độ (Duy Nhất 5000K · 530 Lux)', desc: 'Bấm Camera 4! Bật S1 + S3 + S2 (5000K sắc nét) + Hành lang/Thang + WC-T3', activeCircuits: ['S1', 'S3', 'S2', 'HL_STAIR_T3', 'WC3_CHUNG'], presetTilt: 24, targetLux: 530, ugr: '14.0 (Chóa đen UGR < 16)' },
        { id: 't3_stair_wc', name: '🪜 4. Soi Cầu Thang T3 • Hành Lang • WC-T3 (380mm) & Đọc Sách D7A', desc: 'Bấm Camera 5! Kiểm tra sáng Cầu Thang T3 lên Tum, Hành Lang OSRAM 65°, WC-T3 5 bóng (380mm) & Góc Đọc Sách D7A (4K)', activeCircuits: ['HL_STAIR_T3', 'WC3_CHUNG', 'D7A_READ', 'W16_W7'], presetTilt: 24, targetLux: 380, ugr: '12.8 (Êm dịu giao thông T3)' },
        { id: 't3_bedrooms', name: '🛏️ 5. Khu Ngủ Đông (PN3 & PN4 — 4000K) + Ban Công Đông', desc: 'Bấm Camera 6 hoặc 7! Bật P.Ngủ 3 (B–D) + P.Ngủ 4 (A–B) + Ban Công Đông + Hành lang/Thang + WC-T3', activeCircuits: ['PN3_ALL', 'PN4_ALL', 'BC_DONG_T3', 'HL_STAIR_T3', 'WC3_CHUNG'], presetTilt: 24, targetLux: 390, ugr: '13.0 (Chuẩn 6 P.Ngủ 4K)' }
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
        { id: 'AB_CT2', code: 'CT2 Vòng Nền + Bàn Phấn ĐB (65° 4K)', name: '05 Downlight OSRAM 65° Đen (IMG_2943 · 10W · 4000K): Khung 1740×1345mm (04) + 01 Bàn Phấn/Học góc ĐB cách tường Bắc 300mm (L9/L14)', watt: 50, cct: 4000, luxContrib: 215, on: true, aimable: false, beamFixed: 65 },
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

    TUM: {
      id: 'TUM',
      badge: 'TẦNG TUM FULL 100% • 23 ĐÈN • HẮT TƯỜNG THANG T3 (MÁI POLYCARBONATE) • 07 OPPLE + 15 BASI',
      title: 'Tầng Tum Full 100% (Toàn Mặt Bằng): Sân Trước Basi 3K • Cầu Thang • Hành Lang & Kho Solar (07 OPPLE) • BBQ 3K • Sân Phơi 4K',
      subtitle: 'Đủ 100% mặt bằng Tầng Tum theo CAD 1:1: Sân Thượng Trước (03 Basi 3K) • Cầu Thang đi lên từ T3 & Hành lang (04 OPPLE 4K + LED L2) • Kho & Kỹ thuật Solar + Giếng Trời (03 OPPLE 4K) • Sân BBQ/Yoga (08 Basi 3K + Mái kính Thông tầng đẩy lên Tum!) • Sân Giặt Phơi Đông-Nam (04 Basi 4K + 2 bồn nước)',
      dims: { w: 12.6, d: 8.6, h: 3.05 },
      defaultTilt: 0,
      defaultBeam: 55,
      targetLuxLabel: '210 Lux (Sân BBQ & Sân Trước 3K) | 245 Lux (Sân Phơi 4K) | 180 Lux (Hành Lang & Kho OPPLE)',
      optionLabel: 'Chế độ Trần Nhôm Basi Tum: Đầy Đủ Nan Nhôm Basi & Mái Kính Thông Tầng ↔ Xuyên Thấu Soi Khung Đèn 100%',
      cameras: {
        iso:        { pos: [-1.2, 9.6, 12.4], target: [0.0, 0.9, 0.1], name: '🎥 1. Toàn Cảnh 100% Tầng Tum' },
        top:        { pos: [0.0, 16.4, 0.01], target: [0.0, 0, 0.0], name: '🗺️ 2. Mặt Bằng CAD Tầng Tum (Top-Down)' },
        stair_hall: { pos: [-1.2, 3.35, 6.95], target: [0.15, 1.25, 1.45], name: '🪜 3. Cầu Thang Lên Tum • HL & Kho Solar (07 OPPLE)' },
        bbq:        { pos: [-4.6, 2.35, -5.95], target: [1.25, 1.45, -1.85], name: '🪵 4. Sân BBQ/Yoga Basi 3K & Mái Thông Tầng' },
        dry:        { pos: [5.2, 2.45, 5.95], target: [3.65, 1.25, 0.95], name: '🧺 5. Sân Giặt Phơi 4K & Sân Thượng Trước 3K' }
      },
      circuits: [
        { id: 'TUM_STAIR', code: 'Cầu Thang T3→Tum (+1.9m · Mái Poly)', name: '01 Đèn Hắt Tường 2 Đầu Chiếu Nghỉ T3 3000K (+1.9m · CB · 2C ⇄ T3-01B) • Đỉnh ô thang dùng Mái Polycarbonate lấy sáng', watt: 12, cct: 3000, luxContrib: 105, on: true, aimable: false },
        { id: 'TUM_HL', code: 'Hành Lang Tum (L1+L2 · 04 OPPLE)', name: '04 Downlight OPPLE Rc-U 9W 55° Lòng Đen 4000K Hành Lang Thang + LED Khe Hắt L2 (3000K)', watt: 66, cct: 4000, luxContrib: 165, on: true, aimable: false, beamFixed: 55 },
        { id: 'TUM_KHO', code: 'Kho & Kỹ Thuật Solar (L3 · 03 OPPLE)', name: '03 Downlight OPPLE Rc-U 9W 55° 4000K Trong Phòng Kho & Biến Tần Solar (Cạnh Giếng Trời · TUM-03)', watt: 27, cct: 4000, luxContrib: 185, on: true, aimable: false, beamFixed: 55 },
        { id: 'TUM_BBQ', code: 'Trần Basi Sân Trước & BBQ (11 Bộ 3K)', name: '11 Downlight Âm Trần Nhôm Basi OPPLE Rc-U-R75-9W-55°-BK 3000K (Φ75 lòng đen, 0% ống bơ): 03 Sân Trước (L4) + 08 BBQ (L5)', watt: 99, cct: 3000, luxContrib: 210, on: true, aimable: false, beamFixed: 55 },
        { id: 'TUM_DRY', code: 'Trần Basi Sân Giặt Phơi (04 Bộ 4K)', name: '04 Downlight Âm Trần Nhôm Basi OPPLE Rc-U-R75-9W-55°-BK 4000K (Φ75 lòng đen) Lưới 2×2 Sân Giặt Phơi Đông-Nam (L6)', watt: 36, cct: 4000, luxContrib: 235, on: true, aimable: false, beamFixed: 55 }
      ],
      scenes: [
        { id: 'tum_all', name: '✨ 1. Bật 100% Đèn Toàn Tầng Tum (23 Đèn gồm Thang T3 • Mái Polycarbonate)', desc: 'Mặc định bật đủ toàn bộ 05 lộ Tầng Tum: 01 Hắt tường Cầu thang T3 (+1.9m · Mái Polycarbonate), Hành lang 04 OPPLE, Kho Solar 03 OPPLE, Trần Basi Sân trước/BBQ (11 bóng 3K) & Giặt phơi (04 bóng 4K)', activeCircuits: ['TUM_STAIR', 'TUM_HL', 'TUM_KHO', 'TUM_BBQ', 'TUM_DRY'], presetTilt: 0, targetLux: 260, ugr: '13.2 (Đồng bộ 22 OPPLE Rc-U Φ75 + T3)' },
        { id: 'tum_bbq', name: '🍖 2. Tiệc BBQ / Yoga Sân Thượng Buổi Tối (Trần Basi 3000K)', desc: 'Bấm Camera 4! Bật 11 bóng Basi 3000K (Sân trước + Lam BBQ/Yoga) + Hành lang & Cầu thang lên Tum — Ấm cúng như rooftop lounge', activeCircuits: ['TUM_STAIR', 'TUM_HL', 'TUM_BBQ'], presetTilt: 0, targetLux: 210, ugr: '12.2 (Ấm cúng ngoài trời)' },
        { id: 'tum_laundry', name: '🧺 3. Giặt Phơi & Kiểm Tra Kho Solar (4000K Sắc Nét)', desc: 'Bấm Camera 3 hoặc 5! Bật 04 bóng Basi 4000K Sân Phơi + 03 OPPLE Kho Solar + Hành lang & Cầu thang', activeCircuits: ['TUM_STAIR', 'TUM_HL', 'TUM_KHO', 'TUM_DRY'], presetTilt: 0, targetLux: 245, ugr: '13.6 (Sáng rõ màu vải & đồng hồ)' },
        { id: 'tum_night', name: '🌙 4. An Ninh & Dẫn Lối Cầu Thang Đêm (Cầu Thang + Hành Lang)', desc: 'Chỉ giữ Cầu thang lên Tum + Hành lang thang OPPLE/LED L2 để lên kiểm tra sân thượng ban đêm', activeCircuits: ['TUM_STAIR', 'TUM_HL'], presetTilt: 0, targetLux: 110, ugr: '11.4 (Gọn & tiết kiệm)' }
      ]
    },

    WC_DETAIL: {
      id: 'WC_DETAIL',
      badge: 'SOI CẬN WC CHUẨN (WC-01 / T2 / T3) • DỊCH ĐÈN GƯƠNG 380MM + BỔ SUNG BỒN CẦU IP44',
      title: 'Soi Cận Cảnh WC Chuẩn 05 Bóng Φ75 (Trần Chịu Ẩm +2.40m): Test Dịch Đèn Gương 380mm ↔ Lỗi Đổ Bóng Hốc Mắt',
      subtitle: 'Mô hình phóng to 1:1 chuẩn WC-01 (T1), WC-T2 & WC-T3: 02 Lavabo 65° dịch cách tường gương đúng 380mm + 01 Sảnh 65° + 01 Vách Tắm 36° IP44 + 01 Buồng Bồn Cầu 36° IP44 (mới bổ sung!) + Dải LED Gương đúc đặc IP68 24V',
      dims: { w: 4.4, d: 4.8, h: 2.40 },
      defaultTilt: 0,
      defaultBeam: 36,
      targetLuxLabel: '390 Lux (Soi Gương 380mm Không Sập Bóng) | 280 Lux (Buồng Tắm & Bồn Cầu IP44) | 65 Lux (Đêm IP68)',
      optionLabel: 'So sánh Lavabo WC: Chốt Final (Dịch Gương 380mm Sáng Rõ Mặt) ↔ Lỗi Cũ (Đèn Sát Lưng Đổ Bóng Hốc Mắt!)',
      cameras: {
        iso:    { pos: [3.2, 3.6, 4.4], target: [0.0, 0.9, 0.0], name: '🎥 1. Phối Cảnh Phóng To WC Chuẩn' },
        top:    { pos: [0.0, 7.6, 0.01], target: [0.0, 0, 0.0], name: '🗺️ 2. Mặt Bằng 05 Lỗ Φ75 WC (Top-Down)' },
        mirror: { pos: [1.25, 1.52, 1.45], target: [-1.45, 1.32, -0.55], name: '🪞 3. Đứng Soi Gương (Test 380mm!)' },
        toilet: { pos: [-1.15, 1.65, -0.45], target: [0.35, 0.95, 1.45], name: '🚽 4. Soi Buồng Bồn Cầu & Tắm IP44' }
      },
      circuits: [
        { id: 'WC_LAV', code: 'WC Lavabo 380mm & Sảnh (03 Bóng)', name: '03 Downlight OSRAM 65° Đen 10W 4000K: 02 Bóng Lavabo Dịch Cách Tường Gương Đúng 380mm + 01 Giữa Sảnh', watt: 30, cct: 4000, luxContrib: 245, on: true, aimable: false, beamFixed: 65 },
        { id: 'WC_WET', code: 'WC Tắm & Bồn Cầu IP44 (02 Bóng)', name: '02 Spotlight OSRAM 8W 36° 4000K Chống Ẩm IP44 (01 Vách Tắm Kính + 01 Bổ Sung Buồng Bồn Cầu)', watt: 16, cct: 4000, luxContrib: 145, on: true, aimable: false, beamFixed: 36 },
        { id: 'WC_LED', code: 'WC LED Gương & Trần IP68', name: 'Dải LED Đúc Đặc 24V IP68 4000K Hắt Gương Lavabo & Khe Hắt WC (Nguồn Riêng 200W IP67)', watt: 32, cct: 4000, luxContrib: 65, on: true, aimable: false }
      ],
      scenes: [
        { id: 'wc_day', name: '🪞 1. Bật 100% Đèn WC Chuẩn (Lavabo 380mm + Bồn Cầu IP44 + LED IP68)', desc: 'Bấm Camera 3 để kiểm tra khoảng cách 380mm từ tường gương giúp soi gương rõ nét không đổ bóng hốc mắt', activeCircuits: ['WC_LAV', 'WC_WET', 'WC_LED'], presetTilt: 0, targetLux: 390, ugr: '13.0 (Soi gương sắc nét)' },
        { id: 'wc_lav_only', name: '🧼 2. Rửa Mặt / Trang Điểm (Lavabo 380mm + LED Gương IP68)', desc: 'Bật riêng cụm Lavabo 380mm + LED Gương', activeCircuits: ['WC_LAV', 'WC_LED'], presetTilt: 0, targetLux: 320, ugr: '12.6 (0% sập bóng mặt)' },
        { id: 'wc_night', name: '🌙 3. Đi WC Sau 22h Đêm (Chỉ Bật LED Gương 24V IP68 — 65 Lux)', desc: 'Chỉ bật dải LED Gương IP68 dịu mắt, không làm tỉnh giấc khi đi vệ sinh ban đêm', activeCircuits: ['WC_LED'], presetTilt: 0, targetLux: 65, ugr: '< 10 (Dịu mắt đêm)' }
      ]
    },

    MASTER_CENTER: {
      id: 'MASTER_CENTER',
      badge: 'PHƯƠNG ÁN RIÊNG MASTER T2 • PA 2: VÁCH GIỮA 1,34M & 2 LỐI 750MM • ĐỦ 07 ĐÈN THAY ĐỒ (NÉ 04 CỬA GIÓ CĐ-16)',
      title: 'Phương Án Riêng Master T2 — Vách Giữa 1,34m × 450mm & 2 Lối Đi 750mm (Đủ 07 Đèn Thay Đồ · Né 04 Cửa Gió Thật)',
      subtitle: 'Chuẩn 1:1 tường xây KT-2.08, KT-4.07 & Điều hòa CĐ-16 (04 cửa gió thật): Vách giữa 1.340×450mm mở 2 lối 750mm • Đủ 09 đèn Khu Ngủ chữ U + 07 đèn Thay Đồ (tổng 23 bộ đèn Master — 0 ₫ chênh lệch & TOÀN BỘ 20/20 lỗ khoét thạch cao GIỐNG HỆT 100% PA 1C-1!) • Bấm nút 🔄 So Sánh để đổi live giữa PA 2 ↔ PA 1C-1 ngay tại cùng góc camera!',
      dims: { w: 5.6, d: 8.2, h: 3.08 },
      defaultTilt: 18,
      defaultBeam: 36,
      targetLuxLabel: '435 Lux (Thay Đồ Vòm Ø1.2m) | 305 Lux (Lối Đi Tây 750mm) | 380 Lux (WC Master 4 Bóng)',
      optionLabel: 'Đang xem PA 2 (Vách Giữa 1,34m · 2 Lối 750mm) ↔ Bấm đổi live sang PA 1C-1 (Vách 1,69m · 1 Lối 1,15m)',
      cameras: {
        iso:     { pos: [4.6, 5.2, 6.2], target: [0.1, 1.0, 0.45], name: '🎥 1. Toàn Cảnh Master PA Vách Giữa' },
        top:     { pos: [0.15, 11.4, 0.55], target: [0.15, 0.0, 0.54], name: '🗺️ 2. Mặt Bằng CAD Master (Lưới Thẳng · 20/20 Lỗ Chung)' },
        bed_s:   { pos: [0.63, 1.48, -2.55], target: [0.22, 1.28, 1.35], name: '🛌 3. Từ Đầu Giường Nhìn Nam (Vách Giữa 1,34m & 2 Lối)' },
        wic_n:   { pos: [0.05, 1.58, 2.38], target: [0.22, 1.35, -0.55], name: '💎 4. Từ Thay Đồ Nhìn Bắc (Vòm Ø1.2m · Lưới Thẳng 3 Hàng)' },
        door_o1: { pos: [1.55, 1.55, 1.10], target: [-0.95, 1.25, 0.35], name: '🚪 5. Từ Cửa O1 Nhìn Lối Đông 750mm & Đảo Kính' },
        west_o2: { pos: [-0.88, 1.52, 2.15], target: [-0.92, 1.18, -0.65], name: '🪞 6. Soi Hốc Tây 600mm (Bàn Phấn O2 + Lối Tây 750mm)' }
      },
      circuits: [
        { id: 'MC_L14', code: 'L14 — LED Hắt Hộp Ngủ +3.08 & Rèm (3K)', name: 'LED Dây COB 24V 3000K Hắt 4 Cạnh Hộp Trần 2,61×2,28m (ôm trọn 02 cửa gió thật SAG/RAG 150×1000 · Bo dầm Bắc phẳng +2.92m, KHÔNG LED bụng dầm) + Khe rèm Logia Tây', watt: 85, cct: 3000, luxContrib: 48, on: true, aimable: false },
        { id: 'MC_SLEEP', code: 'CT1/2/3 — Khu Ngủ Bắc 09 Bóng (Đúng KT-4.07)', name: 'ĐỦ 100% XHOME: CT1 (02 Đầu giường 24° cách Bắc 400mm thẳng trục SAG/RAG) + CT2 (05 bóng chữ U chuẩn KT-4.07 né 273mm SAG/RAG!) + CT3 (02 Mini Φ45 đuôi giường 0% chói)', watt: 78, cct: 4000, luxContrib: 245, on: true, aimable: true, defaultTilt: 15, defaultYaw: 180, beam: 24 },
        { id: 'MC_L17', code: 'L17 — Vòm Ø1.2m Tâm 1.72m & 02 Bóng Đông/O1', name: 'Vòm Barrisol Ø1.200mm (60W · 3500K · Chính tâm Đảo R80 & WC-02) + 02 OSRAM 65° 10W Lối Đông-Bắc (hàng Bắc Y=3.590 · đầu RAG né 194mm) & Cửa O1 (ngang tâm Vòm Y=4.340 · Đông RAG 285mm) — GIỐNG HỆT 100% PA 1C-1!', watt: 80, cct: 3500, luxContrib: 225, on: true, aimable: false },
        { id: 'MC_L18', code: 'L18 — 05 Bóng Thay Đồ Thẳng Hàng (Đủ 07 Đèn)', name: 'Lưới thẳng 3 hàng × 3 trục GIỐNG HỆT 100% PA 1C-1: Hàng Bắc 02 Spot 36° (Tây 525 đầu SAG & Giữa 1.720 trục Vòm) + Hàng Giữa 01 DL 65° Bàn Phấn Tây 275mm (ngang tâm Vòm · né SAG 176mm) + Hàng Nam 02 Spot 36° Tủ #1–#2 (thẳng dọc SAG/RAG né 355mm)', watt: 50, cct: 4000, luxContrib: 215, on: true, aimable: true, defaultTilt: 18, defaultYaw: 0, beam: 36 },
        { id: 'MC_L19', code: 'L19 — LED Hốc Tranh Bắc, Kệ Túi Nam & Đảo R80', name: 'LED 24V 3000K Hắt Tranh Mặt Bắc Vách Giữa (Không TV) + LED Hốc Kệ Túi Mặt Nam + Đảo Kính R80 + Tủ #1–#3 (Cấp từ nguồn 300W tại lỗ thăm lối Đông)', watt: 78, cct: 3000, luxContrib: 115, on: true, aimable: false },
        { id: 'MC_WC_LOGIA', code: 'WC Master (04 Bóng Chuẩn) & Logia Basi (03)', name: 'GIỮ NGUYÊN 100%: WC-02 Master 04 bóng (Cửa 360 + Lavabo 380 + Tắm + Bồn cầu IP44 + LED IP68) & Logia Tây 03 đèn âm Basi OPPLE 9W 3K', watt: 74, cct: 4000, luxContrib: 245, on: true, aimable: false, beamFixed: 65 }
      ],
      scenes: [
        { id: 'mc_full', name: '✨ 1. Bật 100% Đèn Master PA Vách Giữa (23 Bóng · Đủ 09 Ngủ + 07 Thay Đồ XHOME)', desc: 'Bấm nút 🔄 So Sánh phía trên để đổi qua lại PA 2 (Vách giữa 1,34m · 2 lối 750mm) ↔ PA 1C-1 (Vách 1,69m · 1 lối 1,15m) — cả 2 PA đều đủ 09 bóng Ngủ + 07 bóng Thay Đồ & né 100% 04 cửa gió thật CĐ-16!', activeCircuits: ['MC_L14', 'MC_SLEEP', 'MC_L17', 'MC_L18', 'MC_L19', 'MC_WC_LOGIA'], presetTilt: 18, targetLux: 445, ugr: '13.1 (Đều sáng 2 lối · 0% đè cửa gió)' },
        { id: 'mc_wic_focus', name: '💎 2. Thử Đồ & Trang Điểm (Tắt Đèn Khu Ngủ · Bật Vòm + L18 + L19)', desc: 'Bấm Camera 4 hoặc 6! Test trực quan độ sáng 305 Lux ngay Lối Tây 750mm + Bàn phấn O2 và xem khe sáng từ Thay Đồ lọt sang Khu Ngủ', activeCircuits: ['MC_L17', 'MC_L18', 'MC_L19', 'MC_L14'], presetTilt: 18, targetLux: 425, ugr: '13.0 (Boutique Dressing Room)' },
        { id: 'mc_bed_chill', name: '🌙 3. Đi Ngủ Chill & Lối Đi Đêm 2 Bên (Chỉ LED L14 + L19)', desc: 'Bấm Camera 3! Tắt hết đèn trần, chỉ giữ LED hắt hộp ngủ + hốc tranh vách giữa + kệ túi giúp đi vệ sinh đêm cả 2 bên giường không vấp!', activeCircuits: ['MC_L14', 'MC_L19'], presetTilt: 18, targetLux: 85, ugr: '< 10.5 (Êm mắt ban đêm)' },
        { id: 'mc_sleep_3ct', name: '🛏️ 4. Bật Đủ 3 Công Tắc Khu Ngủ (CT1 Đầu Giường · CT2 05 Bóng Chữ U · CT3 Φ45)', desc: 'Kiểm tra đủ 09 bóng khu Ngủ đúng 100% XHOME KT-4.07 (20/20 lỗ chung với PA 1C-1), hoàn toàn không thay đổi mũi khoét phía Bắc Trục B', activeCircuits: ['MC_L14', 'MC_SLEEP', 'MC_L19'], presetTilt: 15, targetLux: 295, ugr: '12.4 (0% chói mắt trên giường)' },
        { id: 'mc_wc_logia', name: '🛁 5. Soi Riêng WC-02 Master (04 Bóng Chuẩn) & Logia Tây Basi 3K', desc: 'Xác nhận WC Master đủ 04 bóng chuẩn kỹ thuật & Logia Tây 03 đèn âm Basi giữ nguyên 100% không thay đổi', activeCircuits: ['MC_WC_LOGIA', 'MC_L17'], presetTilt: 18, targetLux: 380, ugr: '12.9 (Chuẩn KT-5.03)' }
      ]
    },

    MASTER_COFFER: {
      id: 'MASTER_COFFER',
      badge: 'PHƯƠNG ÁN RIÊNG MASTER T2 • PA 3: TRẦN GIẬT CẤP XHOME (BỎ VÒM · ĐỦ 09 NGỦ + 07 THAY ĐỒ XHOME)',
      title: 'Phương Án Riêng Master T2 — PA 3: Trần Giật Cấp XHOME (Bỏ Vòm · Đủ 09 Ngủ + 07 Thay Đồ 6×L18 + 1×L19)',
      subtitle: 'Khớp 100% hộp giật cấp XHOME KT-4.02 (2.570×1.340mm · +3.080m) + khe LED 4 cạnh L17 (3K), ĐỦ 09 đèn Khu Ngủ chữ U & 07 đèn Thay Đồ (06 bóng L18 lưới 2×3 giữ lối WC + 01 bóng L19 Bàn phấn Tây 275mm khớp CĐ-12!) • Tiết kiệm ~8–12 Tr làm Vòm (23 đèn giữ nguyên = 189 toàn nhà) • Bấm 🔄 So Sánh để bật thử Vòm thu gọn Ø800mm lọt lòng hộp!',
      dims: { w: 5.6, d: 8.2, h: 3.08 },
      defaultTilt: 15,
      defaultBeam: 65,
      targetLuxLabel: '415 Lux (Giật Cấp 7 Bóng 65° + LED L17) | 380 Lux (Bàn Phấn L19 + Gương LED) | 380 Lux (WC Master)',
      optionLabel: 'Đang xem PA 3 (Giật Cấp XHOME · BỎ Vòm Barrisol) ↔ Bấm bật thử PA B (Giật Cấp XHOME + Vòm Thu Gọn Ø800 Lọt Lòng!)',
      cameras: {
        iso:     { pos: [4.6, 5.2, 6.2], target: [0.1, 1.0, 0.45], name: '🎥 1. Toàn Cảnh Master PA 3 (Giật Cấp XHOME)' },
        top:     { pos: [0.15, 11.4, 0.55], target: [0.15, 0.0, 0.54], name: '🗺️ 2. Mặt Bằng CAD (Hộp 2570×1340 · Đủ 07 Thay Đồ)' },
        wic_n:   { pos: [-0.06, 1.55, 2.55], target: [-0.06, 1.75, 0.65], name: '✨ 3. Nhìn Lên Trần Giật Cấp XHOME (0 Vòm ↔ Vòm Ø800)' },
        wc_axis: { pos: [-0.06, 1.52, -0.05], target: [-0.06, 1.35, 2.95], name: '🚪 4. Dọc Trục Lối Vào WC-02 (Giữ Đủ Bóng Nam-Giữa!)' },
        west_o2: { pos: [0.65, 1.48, 1.35], target: [-1.62, 1.22, 1.30], name: '🪞 5. Bàn Phấn Hốc Tây (Bóng L19 275mm + Gương LED 4K)' },
        bed_s:   { pos: [0.63, 1.48, -2.55], target: [0.05, 1.35, 1.25], name: '🛌 6. Từ Giường Nhìn Sang Hộp Giật Cấp Thay Đồ' }
      },
      circuits: [
        { id: 'COF_L14', code: 'L14 — LED Hắt Hộp Ngủ +3.08 & Rèm (3K)', name: 'LED Dây COB 24V 3000K Hắt 4 Cạnh Hộp Ngủ 2,61×2,28m (ôm 02 cửa gió thật SAG/RAG 150×1000 · Bo dầm Bắc phẳng +2.92m) + Rèm Tây', watt: 85, cct: 3000, luxContrib: 48, on: true, aimable: false },
        { id: 'COF_SLEEP', code: 'CT1/2/3 — Khu Ngủ Bắc 09 Bóng (Đúng KT-4.07)', name: 'ĐỦ 100% XHOME: CT1 (02 Đầu giường 24° 400mm thẳng SAG/RAG) + CT2 (05 bóng chữ U chuẩn KT-4.07 né 273mm!) + CT3 (02 Mini Φ45 đuôi giường 0% chói)', watt: 78, cct: 4000, luxContrib: 245, on: true, aimable: true, defaultTilt: 15, defaultYaw: 180, beam: 24 },
        { id: 'COF_L17', code: 'L17 — LED Hắt 4 Cạnh Hộp XHOME 2570×1340 (3K)', name: 'LED Dây COB 24V 3000K (~8,0m · 80W) hắt ẩn 4 cạnh khe hộp giật cấp +3.080m nguyên bản XHOME (thay Vòm Barrisol · tiết kiệm ~8–12 Tr!)', watt: 80, cct: 3000, luxContrib: 95, on: true, aimable: false },
        { id: 'COF_L18', code: 'L18 — 06 Bóng 65° Lưới 2×3 XHOME (Giữ Lối WC!)', name: '06 Downlight OSRAM 65° 10W 4000K lòng đen đặt 0mm chuẩn dấu cộng XHOME KT-4.07 (1.135×1.040mm · gồm đủ bóng dọc lối WC · không chạm Vòm Ø800!)', watt: 60, cct: 4000, luxContrib: 280, on: true, aimable: false, beamFixed: 65 },
        { id: 'COF_L19', code: 'L19 — 01 Bóng Bàn Phấn Tây + Gương LED 4K & Tủ', name: '01 Downlight OSRAM 65° 10W 4000K Bàn phấn Tây (275mm từ tường Tây · đúng tâm hộp & CĐ-12 -> ĐỦ 07 BÓNG THAY ĐỒ!) + Gương LED 4K + Hốc Tranh + Đảo R80 + Tủ #1–#3', watt: 92, cct: 4000, luxContrib: 165, on: true, aimable: false },
        { id: 'COF_WC_LOGIA', code: 'WC Master (04 Bóng Chuẩn) & Logia Basi (03)', name: 'GIỮ NGUYÊN 100%: WC-02 Master 04 bóng chuẩn (Cửa 360 + Lavabo 380 + Tắm + BC) & Logia Tây 03 đèn âm Basi OPPLE 9W 3K', watt: 74, cct: 4000, luxContrib: 245, on: true, aimable: false, beamFixed: 65 }
      ],
      scenes: [
        { id: 'cof_full', name: '✨ 1. Bật 100% Đèn Master PA 3 (23 Bóng · Đủ 09 Ngủ + 07 Thay Đồ XHOME)', desc: 'Bấm Camera 3 & nút 🔄 So Sánh để xem trực quan sự khác biệt giữa PA 3 (Giật cấp XHOME bỏ Vòm) ↔ PA B (Giật cấp + Vòm thu gọn Ø800mm lọt lòng không chạm cả 07 đèn)!', activeCircuits: ['COF_L14', 'COF_SLEEP', 'COF_L17', 'COF_L18', 'COF_L19', 'COF_WC_LOGIA'], presetTilt: 15, targetLux: 425, ugr: '12.8 (Chuẩn XHOME 100% · Đủ 16 đèn Master)' },
        { id: 'cof_dress', name: '💎 2. Thử Đồ & Trang Điểm (Hộp L17 + 06 Bóng L18 + 01 L19 Bàn Phấn)', desc: 'Bấm Camera 4 hoặc 5! Ánh sáng phủ mịn 415 Lux khắp Đảo kính R80, lối vào WC-02 & mặt Bàn phấn Tây (bóng L19 + Gương LED 4K)', activeCircuits: ['COF_L17', 'COF_L18', 'COF_L19'], presetTilt: 15, targetLux: 415, ugr: '12.6 (Đều sáng tuyệt đối · CRI 97)' },
        { id: 'cof_chill', name: '🌙 3. Chill Buổi Tối (Chỉ Khe Hắt Hộp Ngủ L14 + Hộp Thay Đồ L17 3000K)', desc: 'Lợi thế cực hay của trần giật cấp XHOME: tắt hết 6 bóng L18, chỉ bật 2 khe hắt 3000K L14 + L17 cực kỳ sang & êm mắt!', activeCircuits: ['COF_L14', 'COF_L17', 'COF_L19'], presetTilt: 15, targetLux: 105, ugr: '< 10.5 (Resort 3000K đồng bộ 2 hộp)' },
        { id: 'cof_wc_logia', name: '🛁 4. Soi Riêng Lối Vào WC-02 & Logia Tây Basi 3K', desc: 'Kiểm chứng bóng Nam-Giữa (1790, 4706) nối tiếp mượt mà với 04 bóng bên trong WC Master', activeCircuits: ['COF_L17', 'COF_L18', 'COF_WC_LOGIA'], presetTilt: 15, targetLux: 375, ugr: '12.9 (Chuẩn KT-4.07 & KT-5.03)' }
      ]
    },

    MASTER_COFFER_CENTER: {
      id: 'MASTER_COFFER_CENTER',
      badge: 'PHƯƠNG ÁN RIÊNG MASTER T2 • PA 4: GIẬT CẤP XHOME BỎ VÒM + VÁCH GIỮA 1,34M & 2 LỐI 750MM',
      title: 'Phương Án Riêng Master T2 — PA 4: Giật Cấp XHOME (Bỏ Vòm · Đủ 09 Ngủ + 07 Thay Đồ) + Vách Giữa 1,34m',
      subtitle: 'Kết hợp 100% ưu điểm của PA 2 (Vách giữa 1.340×450mm mở 2 lối 750mm · HỞ HỘP GIẬT CẤP TẬN 176MM, thoát luôn rãnh LED 130mm!) & PA 3 (Hộp giật cấp XHOME + ĐỦ 09 đèn Khu Ngủ + 07 Thay Đồ 6×L18 + 1×L19 Bàn phấn · Tiết kiệm ~8–12 Tr làm Vòm!) • Bấm 🔄 So Sánh để đổi live PA 4 ↔ PA 3 trên cùng bộ 20/20 lỗ đèn giống hệt!',
      dims: { w: 5.6, d: 8.2, h: 3.08 },
      defaultTilt: 15,
      defaultBeam: 65,
      targetLuxLabel: '415 Lux (Giật Cấp 7 Bóng 65° + LED L17) | 380 Lux (Bàn Phấn L19 + Gương LED) | 380 Lux (WC Master)',
      optionLabel: 'Đang xem PA 4 (Vách Giữa 1,34m · 2 Lối 750mm · Bỏ Vòm) ↔ Bấm đổi live sang PA 3 (Vách Tây 1,69m · 1 Lối 1,15m · Bỏ Vòm)',
      cameras: {
        iso:     { pos: [4.6, 5.2, 6.2], target: [0.1, 1.0, 0.45], name: '🎥 1. Toàn Cảnh Master PA 4 (Giật Cấp + Vách Giữa)' },
        top:     { pos: [0.15, 11.4, 0.55], target: [0.15, 0.0, 0.54], name: '🗺️ 2. Mặt Bằng CAD (2 Lối 750 · Hở Hộp 176mm)' },
        bed_s:   { pos: [0.63, 1.48, -2.55], target: [0.22, 1.28, 1.35], name: '🛌 3. Từ Đầu Giường Nhìn Nam (Vách Giữa 1,34m & 2 Lối)' },
        wic_n:   { pos: [-0.06, 1.55, 2.55], target: [0.12, 1.65, 0.45], name: '✨ 4. Nhìn Trần Giật Cấp XHOME & Kệ Túi Vách Giữa' },
        wc_axis: { pos: [-0.06, 1.52, -0.05], target: [-0.06, 1.35, 2.95], name: '🚪 5. Dọc Trục Lối Vào WC-02 (Giữ Đủ Bóng Nam-Giữa!)' },
        west_o2: { pos: [-0.88, 1.52, 2.15], target: [-0.92, 1.18, -0.65], name: '🪞 6. Soi Lối Tây 750mm + Bóng L19 Bàn Phấn' }
      },
      circuits: [
        { id: 'COF_L14', code: 'L14 — LED Hắt Hộp Ngủ +3.08 & Rèm (3K)', name: 'LED Dây COB 24V 3000K Hắt 4 Cạnh Hộp Ngủ 2,61×2,28m (ôm 02 cửa gió thật SAG/RAG 150×1000 · Bo dầm Bắc +2.92m) + Rèm Tây', watt: 85, cct: 3000, luxContrib: 48, on: true, aimable: false },
        { id: 'COF_SLEEP', code: 'CT1/2/3 — Khu Ngủ Bắc 09 Bóng (Đúng KT-4.07)', name: 'ĐỦ 100% XHOME: CT1 (02 Đầu giường 24° 400mm thẳng SAG/RAG) + CT2 (05 bóng chữ U chuẩn KT-4.07 né 273mm!) + CT3 (02 Mini Φ45 đuôi giường 0% chói)', watt: 78, cct: 4000, luxContrib: 245, on: true, aimable: true, defaultTilt: 15, defaultYaw: 180, beam: 24 },
        { id: 'COF_L17', code: 'L17 — LED Hắt 4 Cạnh Hộp XHOME 2570×1340 (3K)', name: 'LED Dây COB 24V 3000K (~8,0m · 80W) hắt ẩn 4 cạnh khe hộp +3.080m (thoát hẳn Vách Giữa 176mm · đi đêm 2 lối cực êm!)', watt: 80, cct: 3000, luxContrib: 95, on: true, aimable: false },
        { id: 'COF_L18', code: 'L18 — 06 Bóng 65° Lưới 2×3 XHOME (Giữ Lối WC!)', name: '06 Downlight OSRAM 65° 10W 4000K lưới 2×3 chuẩn 0mm XHOME KT-4.07 — 20/20 lỗ Master GIỐNG HỆT PA 3!', watt: 60, cct: 4000, luxContrib: 280, on: true, aimable: false, beamFixed: 65 },
        { id: 'COF_L19', code: 'L19 — 01 Bóng Bàn Phấn Tây + Gương LED 4K & Vách', name: '01 Downlight OSRAM 65° 10W 4000K Bàn phấn Tây (275mm · đủ 07 bóng Thay Đồ chuẩn CĐ-12!) + Gương LED 4K + Hốc Tranh Bắc & Kệ Túi Nam + Đảo R80 + Tủ #1–#3', watt: 92, cct: 4000, luxContrib: 165, on: true, aimable: false },
        { id: 'COF_WC_LOGIA', code: 'WC Master (04 Bóng Chuẩn) & Logia Basi (03)', name: 'GIỮ NGUYÊN 100%: WC-02 Master 04 bóng chuẩn (Cửa 360 + Lavabo 380 + Tắm + BC) & Logia Tây 03 đèn âm Basi OPPLE 9W 3K', watt: 74, cct: 4000, luxContrib: 245, on: true, aimable: false, beamFixed: 65 }
      ],
      scenes: [
        { id: 'cof4_full', name: '✨ 1. Bật 100% Đèn Master PA 4 (23 Bóng · Đủ 09 Ngủ + 07 Thay Đồ + Vách Giữa)', desc: 'Bấm nút 🔄 So Sánh để đổi live ngay giữa PA 4 (Vách giữa 1,34m · 2 lối 750mm) ↔ PA 3 (Vách Tây 1,69m · 1 lối 1,15m) trên cùng bộ 20/20 lỗ giống hệt!', activeCircuits: ['COF_L14', 'COF_SLEEP', 'COF_L17', 'COF_L18', 'COF_L19', 'COF_WC_LOGIA'], presetTilt: 15, targetLux: 425, ugr: '12.8 (Thoáng 2 lối · Tiết kiệm 8–12 Tr)' },
        { id: 'cof4_dress', name: '💎 2. Thử Đồ & Trang Điểm (Hộp L17 + 06 Bóng L18 + 01 L19 Bàn Phấn)', desc: 'Bấm Camera 4 hoặc 6! Kiểm tra độ sáng 415 Lux xuyên suốt 2 lối 750mm, Đảo kính R80, lối vào WC-02 & Bàn phấn Tây (bóng L19 + Gương LED 4K)', activeCircuits: ['COF_L17', 'COF_L18', 'COF_L19'], presetTilt: 15, targetLux: 415, ugr: '12.6 (Chuẩn XHOME · Đủ 16 đèn Master)' },
        { id: 'cof4_chill', name: '🌙 3. Đi Đêm 2 Lối 750mm (Chỉ Khe Hắt Hộp Ngủ L14 + Hộp Thay Đồ L17 3K)', desc: 'Bấm Camera 3! Bỏ Vòm sáng gắt đổi sang 2 khe hắt 3000K cực dịu giúp đi vệ sinh đêm cả 2 bên giường không chói mắt!', activeCircuits: ['COF_L14', 'COF_L17', 'COF_L19'], presetTilt: 15, targetLux: 95, ugr: '< 10.4 (Êm mắt tuyệt đối ban đêm)' },
        { id: 'cof4_wc_logia', name: '🛁 4. Soi Riêng Lối Vào WC-02 & Logia Tây Basi 3K', desc: 'Xác nhận bóng Nam-Giữa (1790, 4706) nối tiếp mượt mà vào WC-02 Master 04 bóng chuẩn', activeCircuits: ['COF_L17', 'COF_L18', 'COF_WC_LOGIA'], presetTilt: 15, targetLux: 375, ugr: '12.9 (Chuẩn KT-4.07 & KT-5.03)' }
      ]
    }
  };

  function createStudioInstance(rootEl) {
    if (!rootEl || typeof THREE === 'undefined') return null;

    const canvasWrap = rootEl.querySelector('.opple-3d-canvas-wrap');
    const hudOverlay = rootEl.querySelector('.opple-3d-labels-layer');
    if (!canvasWrap) return null;

    let currentZoneId = 'T1';
    let currentSceneId = 'cad_all';
    let currentCamKey = 'iso';
    let masterTiltDeg = 0;
    let masterYawDeg = 0;
    let masterBeamDeg = 36;
    let showCones = true;
    let showHeatmap = true;
    let showLabels = false;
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
      orbit.radius = Math.max(1.6, Math.min(30, orbit.radius + e.deltaY * 0.006));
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
    let activePointLightCount = 0;
    let circuitPointLightMap = {};
    const MAX_POINT_LIGHTS = 22;

    // Smart WebGL PointLight budgeter: keeps total real lights <= 24 across full 60-fixture floors
    // and guarantees 1 dedicated real PointLight per circuit on big full floors (T1/T2/T3) so Stairs, WC & Bedrooms all shine!
    function maybeCreatePointLight(circuitId, colorHex, intensity, distance = 5.4, decay = 1.5, maxPerCircuit = 2) {
      const cfg = ZONE_CONFIGS[currentZoneId];
      const isLargeFloor = cfg && cfg.circuits.length > 8;
      const cap = isLargeFloor ? 1 : maxPerCircuit;
      const used = circuitPointLightMap[circuitId] || 0;
      if (activePointLightCount >= MAX_POINT_LIGHTS || used >= cap) return null;
      circuitPointLightMap[circuitId] = used + 1;
      activePointLightCount++;
      const boost = isLargeFloor ? 1.32 : 1.0;
      return new THREE.PointLight(colorHex, intensity * boost, isLargeFloor ? Math.max(distance, 6.4) : distance, decay);
    }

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

    // Crisp 3D floor signage matching 1:1 CAD spatial orientation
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

    // Exterior IP65 wall lamp (1-way down or 2-way up/down) synced with coveStrips visibility/light loop
    function createWallSconce(opts) {
      const { x, y, z, circuitId, colorHex = 0xffd082, twoWay = false, faceDir = 'south' } = opts;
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

      const light = maybeCreatePointLight(circuitId, colorHex, 0.45, 5.2, 1.5, 2);
      if (light) {
        light.position.set(x, y - 0.2, z + (faceDir === 'south' ? 0.15 : (faceDir === 'north' ? -0.15 : 0)));
        rootGroup.add(light);
      }

      const lensMat = new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.95 });
      const lens = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.03, 0.09), lensMat);
      lens.position.set(x, y - 0.115, z);
      rootGroup.add(lens);

      coveStrips.push({ mesh: lens, mat: lensMat, glowMesh: coneDown, glowMat: coneDown.material, light, circuitId, colorHex, intensity: 0.45 });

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
        const lightUp = maybeCreatePointLight(circuitId, colorHex, 0.28, 3.6, 1.5, 2);
        if (lightUp) {
          lightUp.position.set(x, y + 0.35, z);
          rootGroup.add(lightUp);
        }
        coveStrips.push({ mesh: topLens, mat: topLensMat, glowMesh: coneUp, glowMat: coneUp.material, light: lightUp, circuitId, colorHex, intensity: 0.28 });
      }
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

      const light = maybeCreatePointLight(circuitId, colorHex, intensity, 4.8, 1.5, 1);
      if (light) {
        light.position.set(x, y - 0.1, z);
        rootGroup.add(light);
      }

      const strip = { mesh, mat, glowMesh, glowMat, light, circuitId, colorHex, intensity: light ? light.intensity : intensity };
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

      const light = maybeCreatePointLight(circuitId, colorHex, 0.55, 5.4, 1.4, 2);
      if (light) {
        light.position.set(x, y - 0.18, z);
        rootGroup.add(light);
      }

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

      // Panasonic no-light matte bottom cap + subtle Ø1.50m (R=0.75m) blade sweep clearance ring
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.11, 0.04, 24),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.4, roughness: 0.4 })
      );
      cap.position.y = -0.39;
      fanGroup.add(cap);
      rootGroup.add(fanGroup);

      const sweepRing = new THREE.Mesh(
        new THREE.RingGeometry(0.735, 0.765, 48),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.36, side: THREE.DoubleSide })
      );
      sweepRing.rotation.x = Math.PI / 2;
      sweepRing.position.set(x, y - 0.34, z);
      rootGroup.add(sweepRing);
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

      const light = maybeCreatePointLight(circuitId, colorHex, 0.48, 4.6, 1.4, 2);
      if (light) {
        light.position.set(x, y - 0.40, z);
        rootGroup.add(light);
      }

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

      // Balanced Three.js PointLight (budgeted per-circuit so full 60-fixture floors stay 60fps & WebGL-safe)
      const ptIntensity = watt >= 12 ? 0.46 : (watt >= 9 ? 0.38 : 0.30);
      const pointLight = maybeCreatePointLight(circuitId, colorHex, ptIntensity, 5.4, 1.55, 2);
      if (pointLight) {
        pointLight.position.set(0, -coneLen * 0.45, 0);
        gimbalTilt.add(pointLight);
      }

      rootGroup.add(holder);

      const node = {
        holder, gimbalYaw, gimbalTilt, lensMat,
        coneMesh, coneMat, poolMesh, poolMat, pointLight, arrowHelper,
        circuitId, colorHex, watt, baseTiltDeg, baseYawDeg,
        beamDeg, visualBeam, fixtureKind, showArrow, ptIntensity: pointLight ? pointLight.intensity : ptIntensity,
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

    // ==================== REUSABLE FULL-FLOOR ARCHITECTURAL MODULES (1:1 CAD GRID) ====================
    // 1. U-Shaped 2-Flight Staircase Module (Grid 2 -> WC West wall: x = -2.42 .. -0.02, z = +0.85 .. +4.10)
    function buildStaircaseModule(opts) {
      const { xWest = -2.42, xEast = -0.02, zNorth = 0.85, zSouth = 4.10, h = 3.20, circuitId, mode = 'flight', title = 'CẦU THANG' } = opts;
      const cx = (xWest + xEast) / 2;
      const wTotal = xEast - xWest;
      const dTotal = zSouth - zNorth;

      // Sàn ô thang + khung tường bao 1 chiều
      addBox(cx, 0.01, (zNorth + zSouth) / 2, wTotal, 0.03, dTotal, 0x1e293b);
      addOneWayWall(xWest, 0, (zNorth + zSouth) / 2, dTotal, h, Math.PI / 2, 0x334155);
      addOneWayWall(xEast, 0, (zNorth + zSouth) / 2, dTotal, h, -Math.PI / 2, 0x334155);
      addOneWayWall(cx, 0, zSouth, wTotal, h, Math.PI, 0x334155);

      const flightW = (wTotal - 0.24) / 2;
      const xF1 = xWest + flightW / 2 + 0.03;
      const xF2 = xEast - flightW / 2 - 0.03;
      const landingD = 0.86;
      const zLanding = zSouth - landingD / 2;
      const midH = h * 0.48;
      const stepCount = 9;
      const runLen = dTotal - landingD - 0.14;
      const stepD = runLen / stepCount;

      if (mode === 'top') {
        // Tầng Tum: Thang từ T3 đi lên chạm mặt sàn Tum + Lan can kính an toàn bao giếng thang
        addBox(cx, 0.01, zLanding, wTotal - 0.12, 0.05, landingD, 0x475569);
        for (let i = 0; i < stepCount; i++) {
          const sy = -0.08 - (i * 0.14);
          const sz = zNorth + 0.16 + i * stepD;
          addBox(xF1, Math.max(-0.55, sy), sz, flightW, 0.08, stepD * 0.94, 0x92400e);
          addBox(xF2, Math.max(-0.55, -0.04 - (stepCount - 1 - i) * 0.06), sz, flightW, 0.08, stepD * 0.94, 0x78350f);
        }
        // Lan can kính cường lực + tay vịn gỗ bao quanh giếng thang tầng Tum
        addBox(xEast - 0.06, 0.04, (zNorth + zSouth) / 2, 0.04, 0.95, dTotal - 0.1, 0x38bdf8, 0.34);
        addBox(cx, 0.04, zSouth - 0.06, wTotal - 0.1, 0.95, 0.04, 0x38bdf8, 0.34);
        addBox(xWest + 0.06, 0.04, (zNorth + zSouth) / 2, 0.04, 0.95, dTotal - 0.1, 0x38bdf8, 0.34);
        addBox(cx, 0.99, zSouth - 0.06, wTotal - 0.08, 0.05, 0.07, 0x92400e);
        // Mái Polycarbonate lấy sáng trên đỉnh giếng thang Tum (không lắp đèn trần) + Đèn hắt tường chiếu nghỉ T3 (+1.9m)
        addBox(cx, h - 0.02, (zNorth + zSouth) / 2, wTotal, 0.05, dTotal, 0xbae6fd, 0.28);
        createWallSconce({ x: cx, y: 2.05, z: zSouth - 0.12, circuitId, colorHex: cctToHex(3000), twoWay: true, faceDir: 'north' });
        createHeatmapPatch(cx, 0.08, (zNorth + zSouth) / 2, 1.15, 135, circuitId);
        addFloorLabel(cx, 0.09, zNorth + 0.45, 2.05, 0.50, title, 'Mái Polycarbonate · T3 3K', '#451a03', '#f59e0b');
        return;
      }

      // Flight 1 (Vế lên Tây: đi từ Bắc zNorth -> Nam zLanding)
      for (let i = 0; i < stepCount; i++) {
        const yTop = ((i + 1) / stepCount) * midH;
        const sz = zNorth + 0.10 + (i + 0.5) * stepD;
        addBox(xF1, yTop - 0.07, sz, flightW, 0.07, stepD * 0.96, 0x92400e); // Mặt bậc gỗ Lim
        addBox(xF1, 0.02, sz, flightW - 0.04, Math.max(0.05, yTop - 0.07), stepD * 0.88, 0x334155); // Bản bê tông đỡ
      }
      // Chiếu nghỉ giữa tầng (Nam)
      addBox(cx, midH - 0.12, zLanding, wTotal - 0.10, 0.12, landingD, 0x475569);
      addBox(cx, midH, zLanding, wTotal - 0.12, 0.04, landingD - 0.04, 0x92400e);

      // Flight 2 (Vế lên Đông: đi từ Chiếu nghỉ Nam -> lên sàn tầng trên tại Bắc)
      for (let i = 0; i < stepCount; i++) {
        const yTop = midH + ((i + 1) / stepCount) * (h - midH);
        const sz = zSouth - landingD - 0.06 - (i + 0.5) * stepD;
        addBox(xF2, yTop - 0.07, sz, flightW, 0.07, stepD * 0.96, 0xb45309); // Mặt bậc gỗ vế 2
      }
      // Lan can kính giữa khe giếng thang (0.18m)
      addBox(cx - 0.08, 0.35, zNorth + runLen / 2, 0.03, 1.10, runLen, 0x38bdf8, 0.25);
      addBox(cx + 0.08, midH + 0.35, zNorth + runLen / 2, 0.03, 1.10, runLen, 0x38bdf8, 0.25);

      // Chiếu sáng cầu thang: 01 Đèn hắt tường 2 đầu 3000K tại chiếu nghỉ + Dải LED dẫn bậc/tay vịn 3000K
      createWallSconce({ x: cx, y: midH + 1.15, z: zSouth - 0.12, circuitId, colorHex: cctToHex(3000), twoWay: true, faceDir: 'north' });
      createCoveStrip({ x: xWest + 0.08, y: midH * 0.58, z: zNorth + runLen * 0.52, w: 0.04, d: runLen * 0.88, circuitId, colorHex: cctToHex(3000), intensity: 0.28 });
      createCoveStrip({ x: xEast - 0.08, y: midH + (h - midH) * 0.52, z: zNorth + runLen * 0.52, w: 0.04, d: runLen * 0.88, circuitId, colorHex: cctToHex(3000), intensity: 0.26 });
      createHeatmapPatch(cx, midH + 0.06, zLanding, 1.05, 140, circuitId);
      addFloorLabel(xF1, 0.06, zNorth - 0.22, 1.65, 0.44, title, 'Đèn chiếu nghỉ & LED 3K', '#451a03', '#f59e0b');
    }

    // 2. Standard WC (05 bóng Φ75: Lavabo 380mm + Sảnh + Tắm IP44 + Bồn cầu IP44 + LED IP68) & Giếng Trời SE
    function buildStandardWCModule(opts) {
      const { xWest = -0.02, xEast = 2.80, zNorth = 0.85, zSouth = 4.10, wcH = 2.40, circuitId, floorLabel = 'WC (5 BÓNG 380MM)' } = opts;
      const cx = (xWest + xEast) / 2;
      const cz = (zNorth + zSouth) / 2;
      const wTot = xEast - xWest;
      const dTot = zSouth - zNorth;

      // Sàn gạch WC + Giếng trời góc Đông-Nam
      addBox(cx, 0.01, cz, wTot, 0.03, dTot, 0x263548);
      addBox(xEast - 0.54, 0.02, zSouth - 0.68, 1.04, 0.03, 1.32, 0x162538); // Đáy Giếng Trời
      // Khung viền Giếng Trời thông tầng
      const gtLine = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02, 3.05, 1.30)),
        new THREE.LineBasicMaterial({ color: 0x38bdf8 })
      );
      gtLine.position.set(xEast - 0.54, 1.54, zSouth - 0.68);
      rootGroup.add(gtLine);
      addFloorLabel(xEast - 0.54, 0.06, zSouth - 0.68, 0.96, 0.40, 'GIẾNG TRỜI', 'Thông gió WC', '#0c4a6e', '#38bdf8');

      // Trần chịu ẩm +2.40m bán trong suốt
      const wcCeil = new THREE.Mesh(
        new THREE.PlaneGeometry(wTot - 0.1, dTot - 0.1),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })
      );
      wcCeil.rotation.x = Math.PI / 2;
      wcCeil.position.set(cx, wcH, cz);
      rootGroup.add(wcCeil);

      // Tường bao WC 1 chiều
      addOneWayWall(xWest, 0, cz, dTot, wcH, Math.PI / 2, 0x334155);
      addOneWayWall(xEast, 0, cz, dTot, wcH, -Math.PI / 2, 0x334155);
      addOneWayWall(cx, 0, zSouth, wTot, wcH, Math.PI, 0x334155);

      // Bàn Lavabo Đôi tường Tây (xWest + 0.30) + Gương + LED IP68 4000K
      addBox(xWest + 0.30, 0.04, zNorth + 0.98, 0.54, 0.82, 1.55, 0x475569);
      addBox(xWest + 0.04, 1.05, zNorth + 0.98, 0.04, 1.00, 1.48, 0x38bdf8, 0.45);
      createCoveStrip({ x: xWest + 0.08, y: 1.56, z: zNorth + 0.98, w: 0.04, d: 1.44, circuitId, colorHex: cctToHex(4000), intensity: 0.25 });

      // Vách kính Buồng Tắm Đứng (Đông-Bắc WC) & Buồng Bồn Cầu (Tây-Nam WC)
      addBox(xEast - 0.68, 0.04, zNorth + 0.68, 1.24, 0.06, 1.18, 0x334155);
      addBox(xEast - 1.26, 0.04, zNorth + 0.68, 0.04, 2.05, 1.18, 0x38bdf8, 0.26);
      addBox(xWest + 0.72, 0.04, zSouth - 0.68, 0.48, 0.44, 0.64, 0xf8fafc); // Bồn cầu
      addBox(xWest + 0.72, 0.04, zSouth - 1.24, 1.32, 2.00, 0.04, 0x38bdf8, 0.22);

      // 05 Bóng Φ75 Chuẩn: 02 Lavabo cách tường gương Tây ĐÚNG 380mm (xWest + 0.38!) + 01 Sảnh + 01 Tắm IP44 + 01 Bồn cầu IP44
      [zNorth + 0.60, zNorth + 1.36].forEach((zp) => {
        createFixtureLight({ x: xWest + 0.38, y: wcH, z: zp, circuitId, colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      createFixtureLight({ x: xWest + 1.05, y: wcH, z: zNorth + 1.10, circuitId, colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createFixtureLight({ x: xEast - 0.65, y: wcH, z: zNorth + 0.72, circuitId, colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });
      createFixtureLight({ x: xWest + 0.72, y: wcH, z: zSouth - 0.65, circuitId, colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });

      createHeatmapPatch(xWest + 0.42, 0.88, zNorth + 0.98, 0.72, 385, circuitId);
      createHeatmapPatch(xWest + 0.72, 0.50, zSouth - 0.65, 0.58, 280, circuitId);
      addFloorLabel(xWest + 0.88, 0.06, zNorth + 1.52, 1.22, 0.38, floorLabel, 'Lavabo 380 · Bồn cầu', '#064e3b', '#10b981');
    }

    // 3. Bedroom A-B Module (Grid 3->4, South-East: x = +2.80..+6.01, z = +0.35..+4.10 — Ông Bà T1 / PN2 T2 / PN4 T3)
    function buildBedroomABModule(opts) {
      const { xWest = 2.80, xEast = 6.01, zNorth = 0.35, zSouth = 4.10, h = 3.13, circuitId, balcCircuitId = null, hasBalcony = false, title = 'PHÒNG NGỦ A–B' } = opts;
      const cx = (xWest + xEast) / 2;
      const cz = (zNorth + zSouth) / 2;
      const wTot = xEast - xWest;
      const dTot = zSouth - zNorth;

      // Sàn gỗ + Tường bao 1 chiều
      addBox(cx, 0.01, cz, wTot, 0.03, dTot, 0x243044);
      addOneWayWall(xWest, 0, cz, dTot, h, Math.PI / 2, 0x334155);
      addOneWayWall(cx, 0, zSouth, wTot, h, Math.PI, 0x334155);
      addOneWayWall(cx, 0, zNorth, wTot, h, 0, 0x334155);

      // Nội thất: Đầu giường tựa tường Nam (Trục A), Giường 1.8×2.0m, Tủ áo tường Bắc, Cửa kính Đông (S1B / D4)
      addBox(cx - 0.08, 0.04, zSouth - 0.14, 2.55, 2.55, 0.10, 0x78350f);
      addBox(cx - 0.08, 0.04, zSouth - 1.15, 1.80, 0.42, 1.98, 0x475569);
      addBox(cx - 0.08, 0.46, zSouth - 1.18, 1.66, 0.12, 1.86, 0xe2e8f0);
      addBox(cx - 0.48, 0.58, zSouth - 0.50, 0.56, 0.13, 0.36, 0xf8fafc);
      addBox(cx + 0.32, 0.58, zSouth - 0.50, 0.56, 0.13, 0.36, 0xf8fafc);
      addBox(cx - 0.08, 0.59, zSouth - 1.82, 1.68, 0.04, 0.44, 0xd97706);
      addBox(xWest + 0.95, 0.04, zNorth + 0.34, 1.55, 2.80, 0.56, 0x78350f, 0.88); // Tủ áo Bắc
      addBox(xEast - 0.52, 0.68, zNorth + 0.28, 0.72, 0.08, 0.50, 0x451a03);      // Bàn phấn / học góc ĐB
      addBox(xEast - 0.02, 0.65, cz, 0.05, 1.95, 2.20, 0x38bdf8, 0.18); // Cửa sổ S1B / Cửa lùa D4 Đông

      // Hộp trần + LED 24V 3000K + 3 CT đồng bộ 4000K (CT1 2×24° + CT2 4×65° + 01 Bàn phấn ĐB 65° + CT3 2×Mini Φ45 đuôi giường 150mm!)
      addFourSidedCoffer(cx - 0.05, h, cz + 0.10, 1.95, 2.55, circuitId, cctToHex(3000));
      [cx - 0.85, cx + 0.72].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.10, z: zSouth - 0.42, circuitId, colorHex: cctToHex(4000), watt: 8, baseTiltDeg: 15, baseYawDeg: 0, beamDeg: 24, fixtureKind: 'spot' });
      });
      [[cx - 0.85, zNorth + 0.95], [cx + 0.72, zNorth + 0.95], [cx - 0.85, cz + 0.15], [cx + 0.72, cz + 0.15], [xEast - 0.50, zNorth + 0.30]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.10, z: zp, circuitId, colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      [cx - 0.155, cx - 0.005].forEach((xp) => {
        createFixtureLight({ x: xp, y: h, z: zSouth - 2.34, circuitId, colorHex: cctToHex(4000), watt: 6, beamDeg: 24, cutoutMm: 45, fixtureKind: 'mini45' });
      });

      if (hasBalcony && balcCircuitId) {
        addBox(xEast + 0.60, 0.01, cz, 1.20, 0.04, dTot - 0.2, 0x334155);
        addBox(xEast + 1.18, 0.04, cz, 0.05, 1.10, dTot - 0.2, 0x38bdf8, 0.28);
        addPlantPot(xEast + 0.75, 0.05, zNorth + 0.65, 0.85);
        addPlantPot(xEast + 0.75, 0.05, zSouth - 0.65, 0.90);
        [zNorth + 0.95, zSouth - 0.95].forEach((zp) => {
          createFixtureLight({ x: xEast + 0.60, y: h - 0.10, z: zp, circuitId: balcCircuitId, colorHex: cctToHex(3000), watt: 9, beamDeg: 36, fixtureKind: 'surface' });
        });
      }

      createHeatmapPatch(cx - 0.08, 0.06, zSouth - 2.34, 0.68, 130, circuitId);
      createHeatmapPatch(cx, 0.06, zNorth + 1.05, 0.95, 345, circuitId);
      addFloorLabel(cx, 0.06, zNorth + 1.02, 1.80, 0.44, title, '3 CT 4K · Mini Φ45', '#064e3b', '#10b981');
    }

    // 4. Bedroom B-D Module (Grid 3'->4, North-East: x = +1.06..+6.01, z = -4.10..-0.39 — PN1 T2 / PN3 T3)
    function buildBedroomBDModule(opts) {
      const { xWest = 1.06, xEast = 6.01, zNorth = -4.10, zSouth = -0.39, h = 3.13, circuitId, balcCircuitId, title = 'PHÒNG NGỦ B–D' } = opts;
      const cx = (xWest + xEast) / 2;
      const cz = (zNorth + zSouth) / 2;
      const wTot = xEast - xWest;
      const dTot = zSouth - zNorth;

      // Sàn gỗ + Tường bao 1 chiều
      addBox(cx, 0.01, cz, wTot, 0.03, dTot, 0x243044);
      addOneWayWall(xWest, 0, cz, dTot, h, Math.PI / 2, 0x334155);
      addOneWayWall(cx, 0, zNorth, wTot, h, 0, 0x334155);
      addOneWayWall(cx, 0, zSouth, wTot, h, Math.PI, 0x334155);

      // Nội thất: Đầu giường Bắc, Giường 1.8×2.0m, Tủ áo Nam, Bàn học Tây (KHÔNG Ray!), Cửa lùa Đông D8
      const bx = cx + 0.35;
      addBox(bx, 0.04, zNorth + 0.14, 2.55, 2.55, 0.10, 0x78350f);
      addBox(bx, 0.04, zNorth + 1.15, 1.80, 0.42, 1.98, 0x475569);
      addBox(bx, 0.46, zNorth + 1.18, 1.66, 0.12, 1.86, 0xe2e8f0);
      addBox(bx - 0.40, 0.58, zNorth + 0.50, 0.56, 0.13, 0.36, 0xf8fafc);
      addBox(bx + 0.40, 0.58, zNorth + 0.50, 0.56, 0.13, 0.36, 0xf8fafc);
      addBox(bx, 0.59, zNorth + 1.82, 1.68, 0.04, 0.44, 0xea580c);
      addBox(cx + 0.25, 0.04, zSouth - 0.32, 2.85, 2.80, 0.56, 0x78350f, 0.88); // Tủ áo Nam
      addBox(xWest + 0.45, 0.04, cz - 0.15, 0.58, 0.75, 1.85, 0x92400e); // Bàn học Tây (Bỏ Ray!)
      addBox(xEast - 0.02, 0.04, cz, 0.05, 2.50, 2.00, 0x38bdf8, 0.20);  // Cửa lùa Đông D8

      // Hộp trần + LED 24V 3000K + 3 CT đồng bộ 4000K (CT1 2×24° + CT2 5×65° bỏ Ray + CT3 2×Mini Φ45 đuôi giường!)
      addFourSidedCoffer(cx + 0.15, h, cz - 0.15, 2.85, 2.05, circuitId, cctToHex(3000));
      [bx - 1.05, bx + 1.05].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.10, z: zNorth + 0.45, circuitId, colorHex: cctToHex(4000), watt: 8, baseTiltDeg: 15, baseYawDeg: 180, beamDeg: 24, fixtureKind: 'spot' });
      });
      [[xWest + 0.72, cz - 0.65], [xWest + 0.72, cz + 0.45], [cx - 0.45, zSouth - 0.95], [cx + 0.75, zSouth - 0.95], [xEast - 0.75, zSouth - 0.95]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.10, z: zp, circuitId, colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      [bx - 0.075, bx + 0.075].forEach((xp) => {
        createFixtureLight({ x: xp, y: h, z: zNorth + 2.34, circuitId, colorHex: cctToHex(4000), watt: 6, beamDeg: 24, cutoutMm: 45, fixtureKind: 'mini45' });
      });

      // Ban công Đông PN1/PN3 (01 Ống bơ nổi OPPLE US Pro SM 3000K)
      addBox(xEast + 0.60, 0.01, cz, 1.20, 0.04, dTot - 0.4, 0x334155);
      addBox(xEast + 1.18, 0.04, cz, 0.05, 1.10, dTot - 0.4, 0x38bdf8, 0.28);
      addPlantPot(xEast + 0.75, 0.05, zNorth + 0.75, 0.85);
      createFixtureLight({ x: xEast + 0.60, y: h - 0.10, z: cz, circuitId: balcCircuitId, colorHex: cctToHex(3000), watt: 9, beamDeg: 36, fixtureKind: 'surface' });

      createHeatmapPatch(xWest + 0.55, 0.78, cz - 0.15, 0.88, 390, circuitId);
      createHeatmapPatch(bx, 0.06, zNorth + 2.34, 0.68, 128, circuitId);
      addFloorLabel(xWest + 1.15, 0.06, zSouth - 1.10, 1.95, 0.44, title, 'Bỏ Ray · 5×65° + Mini Φ45', '#1e3a8a', '#38bdf8');
    }

    // ==================== ZONE 1: TẦNG 1 FULL 100% (1:1 CAD GRID: KHÁCH/ĂN 2×2 · THANG · WC-01 · ÔNG BÀ · L7 · LUỒNG · SÂN SAU) ====================
    function buildZoneT1() {
      const { w, d, h } = ZONE_CONFIGS.T1.dims;
      buildOpenGroundShell(w + 1.4, d + 1.4);

      const fillDir = new THREE.DirectionalLight(0xe0f2fe, 0.24);
      fillDir.position.set(-6, 12, 8);
      rootGroup.add(fillDir);

      // Tường rào bao ngoài 1 chiều (FrontSide) -> xoay 360° không bao giờ bị tường chắn đen!
      addOneWayWall(7.96, 0, 0.00, 8.20, 2.50, -Math.PI / 2, 0x3b4b5e);  // Tường rào Đông Sân sau
      addOneWayWall(0.95, 0, -5.02, 14.1, 2.45, 0, 0x334155);            // Tường rào Bắc Đường luồng
      addOneWayWall(0.00, 0, 4.10, 12.02, h, Math.PI, 0x2b3a4f);         // Tường Nam nhà (ẩn khi nhìn từ Nam!)

      // Nền phân khu rõ ràng: Sân trước (-8..-6), Đường luồng Bắc (-5.0..-4.1), Nhà chính (-6..+6), Sân sau (+6..+7.95)
      addBox(-7.00, 0.005, 0.00, 2.00, 0.02, 8.20, 0x263445); // Hiên & Mái sân ô tô
      addBox(0.00, 0.005, -4.55, 12.02, 0.02, 0.90, 0x263242); // Đường luồng Bắc 0,90m
      addBox(0.00, 0.008, 0.00, 12.02, 0.025, 8.20, 0x1e293b); // Nền tầng 1 trong nhà
      addBox(6.98, 0.005, 0.00, 1.94, 0.02, 8.20, 0x223040);   // Sân sau chữ L (8,10×1,86m)

      // Tường bao Bắc nhà (z = -4.10, 1 chiều quay sang Bắc -> nhìn xuyên từ trong nhà/Nam không bị chắn!)
      addOneWayWall(-3.80, 0, -4.10, 4.45, h, Math.PI, 0x334155); // Tường Bắc P.Khách
      addOneWayWall(3.15, 0, -4.10, 5.75, h, Math.PI, 0x334155);  // Tường Bắc Bếp
      // Tường Mặt Tiền Tây (x = -6.00) + Cửa kính Khách & Cửa Chính D1
      addBox(-6.00, 0, -1.65, 0.08, 2.85, 3.60, 0x38bdf8, 0.24);
      addBox(-5.10, 0, 2.40, 0.12, 2.65, 1.65, 0x78350f, 0.85); // Cửa Chính Gỗ Lim D1
      addOneWayWall(-6.00, 0, 0.00, 8.20, h, Math.PI / 2, 0x2f3e52, 0.65);
      // Tường Đông nhà (Trục 4, x = +6.01) 1 chiều quay sang Đông (+X)
      addOneWayWall(6.01, 0, -1.90, 4.40, h, Math.PI / 2, 0x334155);
      addBox(6.01, 0.04, -1.65, 0.04, 2.45, 1.65, 0x38bdf8, 0.16); // Cửa lùa D5 Bếp -> Bếp phụ

      // --- A. MẶT TIỀN TÂY, HIÊN & MÁI SÂN Ô TÔ TRẦN NHÔM BASI (L3A, L4AB) ---
      const basiMat = new THREE.MeshStandardMaterial({ color: 0x7c5c43, roughness: 0.48, metalness: 0.32 });
      for (let zb = -3.8; zb <= 3.8; zb += 0.32) {
        const s = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.03, 0.12), basiMat);
        s.position.set(-7.00, h - 0.05, zb);
        rootGroup.add(s);
      }
      // L4A (02 Hiên Basi 3K) + L4B (04 Mái sân ô tô 4K)
      [1.70, 3.10].forEach((zp) => {
        createFixtureLight({ x: -6.45, y: h - 0.08, z: zp, circuitId: 'L4AB', colorHex: cctToHex(3000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      [[-7.55, -2.75], [-6.45, -2.75], [-7.55, -0.55], [-6.45, -0.55]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.08, z: zp, circuitId: 'L4AB', colorHex: cctToHex(4000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      // L3A-Tây: 02 Đèn hắt tường 2 đầu 3000K IP65 hai bên cửa kính Mặt tiền
      createWallSconce({ x: -6.10, y: 2.15, z: -3.55, circuitId: 'L3A', colorHex: cctToHex(3000), twoWay: true });
      createWallSconce({ x: -6.10, y: 2.15, z: 0.75, circuitId: 'L3A', colorHex: cctToHex(3000), twoWay: true });

      // --- B. ĐƯỜNG LUỒNG BẮC (0,90m · z = -4.55 · 02 Đèn Tường L3A +2,20m 4K) ---
      createWallSconce({ x: -3.10, y: 2.20, z: -4.22, circuitId: 'L3A', colorHex: cctToHex(4000), twoWay: false, faceDir: 'north' });
      createWallSconce({ x: 2.65, y: 2.20, z: -4.22, circuitId: 'L3A', colorHex: cctToHex(4000), twoWay: false, faceDir: 'north' });

      // --- C. TIỀN SẢNH PHẲNG +3.40m (L1 · Grid 1'–2, South: x = -5.10 .. -2.42, z = +1.00 .. +4.10) ---
      addBox(-3.76, 0.04, 3.84, 2.25, 2.85, 0.42, 0x78350f, 0.90); // Tủ giày Nam
      if (!altOptionActive) {
        [1.65, 2.35, 3.05].forEach((zp) => {
          createFixtureLight({ x: -3.76, y: h - 0.13, z: zp, circuitId: 'L1', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
        });
      } else {
        addFourSidedCoffer(-3.76, h, 2.35, 2.05, 1.18, 'L4', cctToHex(3000));
        [[-4.65, 1.65], [-2.85, 1.65], [-4.65, 3.05], [-2.85, 3.05]].forEach(([xp, zp]) => {
          createFixtureLight({ x: xp, y: h - 0.13, z: zp, circuitId: 'L1', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
        });
      }

      // --- D. PHÒNG KHÁCH (Grid 1–2, North: x = -6.00 .. -2.42, z = -4.10 .. +0.95) ---
      addFourSidedCoffer(-4.21, h, -1.60, 2.15, 2.75, 'L4', cctToHex(3000));
      createCoveStrip({ x: -5.85, y: h - 0.08, z: -1.60, w: 0.10, d: 3.40, circuitId: 'L4', colorHex: cctToHex(3000) });
      addLinearACSlot(-5.30, h - 0.10, -1.60, 0.15, 1.25);
      addLinearACSlot(-3.10, h - 0.10, -1.60, 0.15, 1.25);
      // Nội thất Phòng Khách
      addBox(-4.21, 0.04, -0.25, 2.65, 0.44, 0.86, 0x475569);
      addBox(-4.21, 0.48, 0.12, 2.65, 0.42, 0.16, 0x64748b);
      addBox(-5.32, 0.04, -1.15, 0.82, 0.44, 1.48, 0x475569);
      addBox(-4.21, 0.04, -1.60, 1.28, 0.38, 0.74, 0xd97706); // Bàn trà
      addBox(-4.21, 0.04, -3.72, 2.65, 0.46, 0.42, 0x334155); // Kệ TV Bắc
      addBox(-4.21, 0.78, -3.92, 1.85, 1.04, 0.06, 0x0f172a); // TV
      // L3: 12 bóng OSRAM 65° Đen 4000K viền 4×4
      [-5.62, -4.68, -3.74, -2.80].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.13, z: -3.45, circuitId: 'L3', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
        createFixtureLight({ x: xp, y: h - 0.13, z: 0.45, circuitId: 'L3', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      [-2.18, -0.92].forEach((zp) => {
        createFixtureLight({ x: -5.62, y: h - 0.13, z: zp, circuitId: 'L3', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
        createFixtureLight({ x: -2.80, y: h - 0.13, z: zp, circuitId: 'L3', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      createCeilingFanWithLight({ x: -4.21, y: h, z: -1.60, circuitId: 'L6', hasLight: false });

      // --- E. Ô THÔNG TẦNG L7 (Mái kính đẩy lên Tum) & PHÒNG ĂN KHUNG 2×2 (Grid 2–3, North) ---
      addBox(-0.65, 0.04, -2.65, 1.80, 2.75, 0.05, 0x38bdf8, 0.26); // Cửa kính lùa D2 sau Bàn Ăn
      addBox(-1.55, 0.04, -3.38, 0.14, h, 1.45, 0x334155);          // Má tường Tây giếng trời
      addBox(0.25, 0.04, -3.38, 0.14, h, 1.45, 0x334155);           // Má tường Đông giếng trời
      addPlantPot(-0.65, 0.04, -3.55, 1.05, 'L7');
      createWallSconce({ x: -1.42, y: 2.20, z: -3.38, circuitId: 'L7', colorHex: cctToHex(3000), twoWay: true });
      createWallSconce({ x: 0.12, y: 2.20, z: -3.38, circuitId: 'L7', colorHex: cctToHex(3000), twoWay: true });

      // Bàn Ăn 8 ghế + Quạt Panasonic Ø1.50m L6A + Khung 2×2 L5A (09 bóng!)
      addBox(-0.65, 0.04, -1.10, 1.95, 0.76, 0.96, 0x92400e);
      addLinearACSlot(0.58, h - 0.13, -1.10, 0.15, 1.20);
      createCeilingFanWithLight({ x: -0.65, y: h - 0.13, z: -1.10, circuitId: 'L6A', hasLight: false });

      if (!altOptionActive) {
        [[-1.35, -1.96], [0.05, -1.96], [-1.35, -0.24], [0.05, -0.24]].forEach(([xp, zp]) => {
          createFixtureLight({ x: xp, y: h - 0.13, z: zp, circuitId: 'L5A', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
        });
      } else {
        createFixtureLight({ x: -0.65, y: h - 0.13, z: -0.24, circuitId: 'L5A', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
        const strobeWarn = new THREE.Mesh(
          new THREE.RingGeometry(0.18, 0.34, 24),
          new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
        );
        strobeWarn.rotation.x = Math.PI / 2;
        strobeWarn.position.set(-0.65, h - 0.42, -0.24);
        rootGroup.add(strobeWarn);
      }
      [[0.98, -2.35], [0.98, -1.15], [0.98, 0.05], [-1.35, 0.52], [0.30, 0.52]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.13, z: zp, circuitId: 'L5A', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });

      // --- F. BẾP CHỮ L & ĐẢO BẾP 36° 4000K (Grid 3–4, North: x = +1.55 .. +6.01, z = -4.10 .. +0.35) ---
      addBox(2.45, 0.04, -0.80, 0.78, 0.88, 1.52, 0x64748b);
      addBox(2.45, 0.92, -0.80, 0.82, 0.04, 1.56, 0xe2e8f0);
      addBox(3.85, 0.04, -3.72, 3.25, 0.86, 0.62, 0x334155);
      addBox(3.85, 1.48, -3.84, 3.25, 0.84, 0.36, 0x475569);
      createCoveStrip({ x: 3.85, y: 1.45, z: -3.66, w: 3.10, d: 0.08, circuitId: 'L12_BEP', colorHex: cctToHex(4000) });

      const islandBeam = altOptionActive ? 24 : 36;
      [-1.00, -0.80, -0.60].forEach((zp) => {
        createFixtureLight({
          x: 2.45, y: h - 0.13, z: zp,
          circuitId: 'L12_DAO', colorHex: cctToHex(4000), watt: 8,
          baseTiltDeg: 0, baseYawDeg: 0, beamDeg: islandBeam, cutoutMm: 75, fixtureKind: 'spot'
        });
      });
      [[2.75, -3.15], [3.95, -3.15], [5.15, -3.15], [4.15, -1.85]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.13, z: zp, circuitId: 'L12_BEP', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });

      // --- G. BỔ SUNG ĐẦY ĐỦ NỬA NAM TẦNG 1: CẦU THANG T1 + WC-01 (5 BÓNG 380MM) + P.NGỦ ÔNG BÀ (3 CT + MINI Φ45) ---
      buildStaircaseModule({ xWest: -2.42, xEast: -0.02, zNorth: 0.85, zSouth: 4.10, h, circuitId: 'STAIR_T1', title: 'CẦU THANG T1' });
      buildStandardWCModule({ xWest: -0.02, xEast: 2.80, zNorth: 0.85, zSouth: 4.10, wcH: 2.40, circuitId: 'WC1', floorLabel: 'WC-01 (5 BÓNG)' });
      buildBedroomABModule({ xWest: 2.80, xEast: 6.01, zNorth: 0.35, zSouth: 4.10, h: 3.13, circuitId: 'OB_BED', hasBalcony: false, title: 'P.NGỦ ÔNG BÀ' });

      // --- H. SÂN SAU CHỮ L ĐÔNG (8,10×1,86m · x = +6.01 .. +7.95, z = -4.10 .. +4.10 · KHỚP 1:1!) ---
      addBox(6.98, 3.15, 0.00, 1.96, 0.03, 8.20, 0x38bdf8, 0.14);
      [-3.8, -2.4, -1.0, 0.4, 1.8, 3.2, 4.0].forEach((zp) => {
        addBox(6.98, 3.10, zp, 1.96, 0.055, 0.055, 0x64748b);
      });
      for (let yz = 2.56; yz <= 3.08; yz += 0.12) {
        addBox(7.92, yz, 0.00, 0.07, 0.028, 8.20, 0x64748b, 0.65);
      }
      // (1) Tháp Giặt+Sấy & Hố ga HG-1
      addBox(7.60, 0.04, -3.65, 0.65, 1.85, 0.80, 0xf1f5f9);
      addBox(6.35, 0.04, -3.72, 0.50, 0.025, 0.50, 0xf59e0b);
      // (2) Ô Sân Rửa âm -3cm + Rãnh Inox
      addBox(7.30, 0.03, -2.52, 1.20, 0.02, 1.35, 0x0ea5e9, 0.48);
      addBox(7.86, 0.04, -2.52, 0.10, 0.025, 1.35, 0xe2e8f0);
      // (3) Bàn Bếp Phụ 4 Ô (2,00m: Chậu 55 · Bán CN +75 + Hút mùi · Băm chặt 50 · Từ 40)
      addBox(7.62, 0.04, -1.52, 0.60, 0.83, 0.55, 0x475569);
      addBox(7.62, 0.04, -0.97, 0.60, 0.75, 0.55, 0x334155);
      addBox(7.62, 1.65, -0.97, 0.44, 0.28, 0.56, 0x94a3b8);
      addBox(7.68, 1.93, -0.97, 0.18, 1.05, 0.18, 0x94a3b8);
      addBox(7.62, 0.04, -0.22, 0.60, 0.83, 0.90, 0x475569);
      // (4) Vườn Cây Xanh + Lam đứng WPC 1 chiều (2,30m) nhìn thẳng từ cửa sổ Ông Bà S1B!
      addBox(7.70, 0.04, 1.65, 0.45, 0.38, 2.30, 0x64748b);
      addOneWayWall(7.94, 0.42, 1.65, 2.28, 2.08, -Math.PI / 2, 0x1e293b);
      for (let zw = 0.60; zw <= 2.72; zw += 0.16) {
        addOneWayWall(7.92, 0.42, zw, 0.075, 2.06, -Math.PI / 2, 0xc2610c);
      }
      addPlantPot(7.62, 0.42, 0.82, 0.95, 'L13B');
      addPlantPot(7.62, 0.42, 1.38, 1.15, 'L13B');
      addPlantPot(7.62, 0.42, 1.95, 1.05, 'L13B');
      addPlantPot(7.62, 0.42, 2.48, 0.90, 'L13B');
      addBox(7.55, 0.04, 2.86, 0.72, 2.10, 0.045, 0xcbd5e1, 0.44);
      // (5) Hộc 2 Bơm + 2 Cột Composite 1054 tròn + Bể Lọc 2 Tầng góc Nam
      addBox(7.62, 0.04, 3.22, 0.60, 0.58, 0.70, 0x334155);
      [3.04, 3.38].forEach((zc) => {
        const tank = new THREE.Mesh(
          new THREE.CylinderGeometry(0.13, 0.13, 1.44, 20),
          new THREE.MeshStandardMaterial({ color: 0x0ea5e9, roughness: 0.32, metalness: 0.2 })
        );
        tank.position.set(7.62, 0.62 + 0.72, zc);
        rootGroup.add(tank);
      });
      addBox(7.38, 0.04, 3.80, 1.05, 1.75, 0.62, 0x64748b);

      // Đèn Sân Sau (L13a 3 đèn 4K + L13b 1 đèn tường 3K)
      createWallSconce({ x: 7.86, y: 2.20, z: -2.52, circuitId: 'L13A', colorHex: cctToHex(4000) });
      createFixtureLight({ x: 7.22, y: 3.08, z: -0.80, circuitId: 'L13A', colorHex: cctToHex(4000), watt: 12, beamDeg: 36, fixtureKind: 'surface' });
      createWallSconce({ x: 7.86, y: 2.20, z: 3.32, circuitId: 'L13A', colorHex: cctToHex(4000) });
      createWallSconce({ x: 7.84, y: 2.25, z: 1.65, circuitId: 'L13B', colorHex: cctToHex(3000) });

      // Heatmaps
      createHeatmapPatch(-3.76, 0.04, 2.35, 0.90, 320, 'L1');
      createHeatmapPatch(-4.21, 0.44, -1.60, 1.35, 306, 'L3');
      createHeatmapPatch(-0.65, 0.82, -1.10, 1.15, !altOptionActive ? 307 : 165, 'L5A');
      createHeatmapPatch(-0.65, 0.05, -3.38, 0.85, 134, 'L7');
      createHeatmapPatch(2.45, 0.98, -0.80, 0.85, 480, 'L12_DAO');
      createHeatmapPatch(3.85, 0.92, -3.15, 1.15, 550, 'L12_BEP');
      createHeatmapPatch(7.20, 0.88, -0.80, 1.00, 380, 'L13A');
      createHeatmapPatch(7.25, 0.05, 1.65, 1.05, 115, 'L13B');

      labelAnchors = [
        { pos: new THREE.Vector3(-7.0, 2.85, -1.2), text: 'Hiên & Sân Ô Tô Basi (L4A/4B)', cls: 'sky', cams: ['iso', 'top', 'alley'] },
        { pos: new THREE.Vector3(-3.76, 2.75, 2.45), text: !altOptionActive ? 'Sảnh Phẳng +3.4m (3 Bóng Φ75)' : 'Cũ: Sảnh 4 Góc + LED', cls: 'sky', cams: ['iso', 'top', 'living'] },
        { pos: new THREE.Vector3(-4.21, 2.85, -1.75), text: 'Khách: 12 Bóng 65° + Quạt Ø1,5m', cls: 'amber', cams: ['iso', 'top', 'living'] },
        { pos: new THREE.Vector3(-0.65, 2.75, -1.10), text: !altOptionActive ? 'Bàn Ăn 2×2 (307 lx · 0% Chớp) + Quạt L6A' : '⚠️ Lỗi Cũ: 1 Bóng Sát Cánh 101mm!', cls: !altOptionActive ? 'emerald' : 'rose', cams: ['iso', 'top', 'dining'] },
        { pos: new THREE.Vector3(-0.65, 2.55, -3.38), text: 'Thông Tầng L7: 2 Đèn 2 Đầu 3K (+2.2m)', cls: 'purple', cams: ['iso', 'top', 'dining', 'alley'] },
        { pos: new THREE.Vector3(2.45, 1.85, -0.75), text: !altOptionActive ? 'Đảo Bếp [4d]: 3 Spot 36° (4K)' : 'Cũ: Đảo 24° Hẹp', cls: 'rose', cams: ['iso', 'top', 'dining'] },
        { pos: new THREE.Vector3(-1.22, 2.65, 2.95), text: 'Cầu Thang T1 (Đèn Chiếu Nghỉ & LED 3K)', cls: 'amber', cams: ['iso', 'top', 'stair_wc'] },
        { pos: new THREE.Vector3(1.15, 2.35, 2.15), text: 'WC-01: 05 Bóng (Lavabo 380mm + Bồn Cầu)', cls: 'sky', cams: ['iso', 'top', 'stair_wc'] },
        { pos: new THREE.Vector3(4.40, 2.75, 2.05), text: 'P.Ngủ Ông Bà: 3 CT 4K + Mini Φ45', cls: 'emerald', cams: ['iso', 'top', 'ongba'] },
        { pos: new THREE.Vector3(7.35, 2.35, 1.65), text: 'Sân Sau 1:1 & Vườn WPC 3K (View S1B)', cls: 'emerald', cams: ['iso', 'top', 'ongba', 'backyard'] }
      ];
    }

    // ==================== ZONE 2: CHUYÊN SÂU SÂN SAU CHỮ L (8,10×1,86M CHUẨN 1:1), ĐƯỜNG LUỒNG BẮC & MẶT TIỀN ====================
    function buildZoneExtBackyard() {
      const { w, d } = ZONE_CONFIGS.EXT_BACKYARD.dims;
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
      addBox(-0.52, 0.02, 0.45, 8.15, 0.04, 7.20, 0x223044);
      // Gợi ý nội thất Bếp chính (ngay cửa lùa D5) & Phòng Ngủ Ông Bà (ngay cửa sổ S1B)
      addBox(2.05, 0.06, -1.75, 1.85, 0.84, 0.65, 0x334155);
      addBox(2.05, 0.90, -1.75, 1.90, 0.03, 0.70, 0xe2e8f0);
      addFloorLabel(1.75, 0.075, -0.78, 2.45, 0.72, 'KHỐI BẾP CHÍNH + ĐẢO', 'Cửa kính lùa D5 → Bếp phụ 4 ô', '#0f172a', '#38bdf8');
      addBox(1.85, 0.06, 1.48, 1.80, 0.44, 2.00, 0x475569);
      addBox(1.85, 0.50, 1.48, 1.66, 0.08, 1.86, 0xe2e8f0);
      addBox(1.22, 0.58, 1.48, 0.36, 0.12, 1.10, 0xf8fafc);
      addFloorLabel(1.75, 0.075, 3.08, 2.55, 0.74, 'PHÒNG NGỦ ÔNG BÀ', 'Cửa sổ lớn S1B → Vườn WPC 2,3m', '#451a03', '#f59e0b');

      // Tường bao nhà 1 chiều (FrontSide):
      addOneWayWall(-0.52, 0, -3.15, 8.15, 3.45, Math.PI, 0x384960);
      addBox(-0.52, 0.06, -3.15, 8.15, 0.10, 0.14, 0x475569);
      addOneWayWall(-0.52, 0, 4.05, 8.15, 3.45, Math.PI, 0x2b394d);
      addBox(-0.52, 0.06, 4.05, 8.15, 0.10, 0.14, 0x475569);

      // Tường Đông nhà (Trục 4, x = +3.55) 1 chiều quay sang ĐÔNG (+X, rotY=+PI/2):
      addOneWayWall(3.55, 0, -2.88, 0.55, 3.45, Math.PI / 2, 0x384960);
      addOneWayWall(3.55, 0, -0.27, 1.15, 3.45, Math.PI / 2, 0x384960);
      addOneWayWall(3.55, 0, 3.30, 1.50, 3.45, Math.PI / 2, 0x384960);
      addOneWayWall(3.55, 0, 1.42, 2.25, 0.80, Math.PI / 2, 0x384960);
      // Khung cửa lùa kính D5 & Cửa sổ lớn S1B siêu trong
      addBox(3.55, 0.06, -2.88, 0.12, 0.10, 0.55, 0x64748b);
      addBox(3.55, 0.06, -1.72, 0.04, 2.40, 1.75, 0x38bdf8, 0.12);
      addBox(3.55, 2.46, -1.72, 0.08, 0.05, 1.78, 0x38bdf8, 0.70);
      addBox(3.55, 0.06, -0.27, 0.12, 0.10, 1.15, 0x64748b);
      addBox(3.55, 0.80, 1.42, 0.04, 1.65, 2.25, 0x38bdf8, 0.12);
      addBox(3.55, 0.80, 1.42, 0.08, 0.05, 2.28, 0x38bdf8, 0.72);
      addBox(3.55, 2.45, 1.42, 0.08, 0.05, 2.28, 0x38bdf8, 0.72);
      addBox(3.55, 0.06, 3.30, 0.12, 0.10, 1.50, 0x64748b);

      // Tường Mặt Tiền Tây (x = -4.60)
      addBox(-4.60, 0, -0.75, 0.08, 2.85, 3.20, 0x38bdf8, 0.28);
      addBox(-4.60, 0, 2.15, 0.12, 2.65, 1.65, 0x78350f, 0.90);
      addBox(-4.60, 0, -2.75, 0.16, 3.45, 0.80, 0x334155);
      addBox(-4.60, 0, 1.05, 0.16, 3.45, 0.55, 0x334155);

      // --- 2. ĐƯỜNG LUỒNG BẮC (0,90m × 8,2m · z = -4.05 .. -3.15 · ỐNG D200 THẲNG RA HỐ GA HG-1!) ---
      addBox(-0.52, 0.01, -3.60, 8.20, 0.03, 0.90, 0x475569);
      addFloorLabel(-0.55, 0.05, -3.60, 3.00, 0.68, 'ĐƯỜNG LUỒNG BẮC 0,90M', 'Ống D200 thẳng tắp → HG-1', '#1e3a8a', '#60a5fa');
      const gkTube = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.28, 16), new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.3 }));
      gkTube.position.set(-3.30, 0.15, -3.60);
      rootGroup.add(gkTube);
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
      [1.45, 2.65].forEach((zp) => {
        createFixtureLight({ x: -5.25, y: 3.54, z: zp, circuitId: 'EXT_BASI', colorHex: cctToHex(3000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      [[-6.75, -1.75], [-5.45, -1.75], [-6.75, 0.05], [-5.45, 0.05]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: 3.54, z: zp, circuitId: 'EXT_BASI', colorHex: cctToHex(4000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      createWallSconce({ x: -4.72, y: 2.15, z: -2.45, circuitId: 'EXT_FACADE', colorHex: cctToHex(3000), twoWay: true });
      createWallSconce({ x: -4.72, y: 2.15, z: 1.05, circuitId: 'EXT_FACADE', colorHex: cctToHex(3000), twoWay: true });

      // --- 4. SÂN SAU CHỮ L ĐÔNG (DÀI 8,10m: z = -4.05 .. +4.05 × RỘNG 1,86m: x = +3.62 .. +5.48) ---
      addBox(4.55, 0.01, 0.00, 1.90, 0.03, 8.10, 0x56657a);
      addOneWayWall(5.52, 0, 0.00, 8.10, 2.50, -Math.PI / 2, 0x6b7c93);
      addOneWayWall(4.55, 0, 4.06, 1.94, 2.50, Math.PI, 0x4b5c72);

      // Đáy Ban Công Đông Tầng 2 (nhô 1,15m ở cốt +3.725m)
      addBox(4.15, 3.72, 0.45, 1.15, 0.16, 7.20, 0x94a3b8, 0.28);
      // Mái kính cường lực 10mm (+3.15m hoặc +3.70m) + Xà gồ sắt + Dải Lam chớp nhôm chữ Z
      addBox(4.55, roofH, 0.00, 1.96, 0.03, 8.10, 0x38bdf8, 0.14);
      [-3.8, -2.4, -1.0, 0.4, 1.8, 3.2, 4.0].forEach((zp) => {
        addBox(4.55, roofH - 0.05, zp, 1.96, 0.055, 0.055, 0x94a3b8);
      });
      for (let yz = 2.56; yz <= roofH - 0.06; yz += 0.11) {
        addBox(5.50, yz, 0.00, 0.07, 0.028, 8.10, 0x94a3b8, 0.65);
      }

      // === 5 PHÂN KHU CHÍNH XÁC 1:1 TỪ BẮC (-4.05, 0,00m) → NAM (+4.05, 8,10m) ===
      // (1) 0,00 – 0,80m: Tháp Giặt + Sấy quay mặt Tây & Hố Ga HG-1 (500×500)
      addBox(5.16, 0.04, -3.65, 0.65, 1.85, 0.80, 0xf1f5f9);
      addBox(4.82, 0.50, -3.65, 0.03, 0.44, 0.44, 0x0f172a);
      addBox(4.82, 1.32, -3.65, 0.03, 0.44, 0.44, 0x0f172a);
      addBox(3.90, 0.04, -3.72, 0.50, 0.025, 0.50, 0xf59e0b);

      // (2) 0,85 – 2,20m: Ô Sân Rửa Âm -3cm (1,20 × 1,35m) + Rãnh Inox + 2 vòi thấp (+40cm)
      addBox(4.86, 0.03, -2.52, 1.20, 0.02, 1.35, 0x0284c7, 0.58);
      addBox(5.43, 0.04, -2.52, 0.10, 0.025, 1.35, 0xe2e8f0);
      addBox(5.42, 0.40, -2.80, 0.14, 0.06, 0.06, 0xe2e8f0);
      addBox(5.42, 0.40, -2.25, 0.14, 0.06, 0.06, 0xe2e8f0);

      // (3) 2,25 – 4,25m: Bàn Bếp Phụ 4 Ô dài 2,00m (Chậu 55 · Bán CN hạ cốt +75 + Hút mùi · Băm chặt 50 · Bếp từ 40)
      addBox(5.18, 0.04, -1.52, 0.60, 0.83, 0.55, 0x475569);
      addBox(5.18, 0.87, -1.52, 0.62, 0.03, 0.55, 0xe2e8f0);
      addBox(5.22, 0.90, -1.52, 0.34, 0.02, 0.36, 0x94a3b8);
      addBox(5.18, 0.04, -0.97, 0.60, 0.75, 0.55, 0x334155);
      addBox(5.18, 0.79, -0.97, 0.62, 0.03, 0.55, 0x0f172a);
      addBox(5.18, 0.83, -0.97, 0.28, 0.04, 0.28, 0xf97316);
      addBox(5.18, 1.65, -0.97, 0.48, 0.28, 0.56, 0xcbd5e1);
      addBox(5.26, 1.93, -0.97, 0.18, 1.10, 0.18, 0x94a3b8);
      addBox(5.18, 0.04, -0.44, 0.60, 0.83, 0.50, 0x64748b);
      addBox(5.18, 0.87, -0.44, 0.62, 0.03, 0.50, 0xe2e8f0);
      addBox(5.16, 0.90, -0.44, 0.38, 0.04, 0.34, 0xd97706);
      addBox(5.18, 0.04, 0.01, 0.60, 0.83, 0.40, 0x475569);
      addBox(5.18, 0.87, 0.01, 0.62, 0.03, 0.40, 0x0f172a);

      // (4) 4,30 – 6,60m: VƯỜN CÂY XANH + LAM ĐỨNG WPC 1 CHIỀU (2,30m) ÔM TRỌN CỬA SỔ S1B!
      addBox(5.26, 0.04, 1.40, 0.45, 0.38, 2.30, 0x64748b);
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
      addBox(5.12, 0.04, 2.58, 0.72, 2.10, 0.045, 0xcbd5e1, 0.46); // Vách kính mờ 700×2100

      // (5) 6,65 – 8,10m: Hộc 2 Bơm (+58) chồng 2 Cột Composite 1054 tròn (+2,08) + Bể Lọc 2 Tầng + Bậc thăm 280
      addBox(5.18, 0.04, 2.98, 0.60, 0.58, 0.72, 0x334155);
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
      addBox(4.95, 0.04, 3.70, 1.05, 0.84, 0.68, 0x475569);
      addBox(4.56, 0.88, 3.70, 0.28, 0.03, 0.68, 0x0f172a);
      addBox(5.10, 0.88, 3.70, 0.77, 0.92, 0.68, 0x64748b);
      addBox(5.10, 1.80, 3.70, 0.79, 0.03, 0.70, 0xdbeafe);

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

    // ==================== ZONE 3: TẦNG 2 FULL 100% (MASTER PA 1C-1 · PANTRY D7A · HÀNH LANG · CẦU THANG · WC-T2 · PN1 & PN2) ====================
    function buildZoneT2() {
      const { w, d, h } = ZONE_CONFIGS.T2.dims;
      buildOpenGroundShell(w + 1.4, d + 1.4);

      const fillDir = new THREE.DirectionalLight(0xe0f2fe, 0.24);
      fillDir.position.set(-6, 12, 8);
      rootGroup.add(fillDir);

      // Sàn toàn Tầng 2 (12.01 × 8.20m) + Tường bao 1 chiều (FrontSide)
      addBox(0.00, 0.008, 0.00, 12.02, 0.025, 8.20, 0x1e293b);
      addOneWayWall(0.00, 0, -4.10, 12.02, h, 0, 0x2b3a4f);
      addOneWayWall(0.00, 0, 4.10, 12.02, h, Math.PI, 0x2b3a4f);
      addOneWayWall(-6.00, 0, 0.00, 8.20, h, Math.PI / 2, 0x2f3e52, 0.65);

      // --- A. NỬA TÂY (Grid 1–2: x = -6.00 .. -2.42, tâm mx = -4.21): MASTER PA 1C-1 + LOGIA BASI + WC MASTER ---
      const mx = -4.21;
      // Logia 01 Tây (x = -7.20 .. -6.00, z = -4.10 .. -0.39): Trần nhôm Basi 03 Downlight 3000K + Cây xanh
      addBox(-6.60, 0.01, -2.25, 1.20, 0.04, 3.60, 0x334155);
      addBox(-7.18, 0.04, -2.25, 0.05, 1.10, 3.60, 0x38bdf8, 0.30);
      addBox(-6.00, 0.04, -2.25, 0.06, 2.55, 2.60, 0x38bdf8, 0.24);
      addPlantPot(-6.75, 0.05, -3.20, 0.90);
      addPlantPot(-6.75, 0.05, -1.25, 0.90);
      [-3.30, -2.25, -1.20].forEach((zp) => {
        createFixtureLight({ x: -6.60, y: h - 0.12, z: zp, circuitId: 'M_WC_LOGIA', colorHex: cctToHex(3000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });

      // Vách ngăn Đông Master (x = -2.42)
      addOneWayWall(-2.42, 0, 0.00, 8.20, h, -Math.PI / 2, 0x334155);
      addBox(-2.42, 0.04, -0.05, 0.08, 2.35, 0.88, 0x78350f, 0.55); // Cửa O1

      // Khu Ngủ Bắc Master (z = -4.10 .. -0.65)
      addBox(mx, 0.04, -3.96, 3.36, 2.85, 0.10, 0x78350f); // Vách đầu giường Bắc
      addBox(mx, 0.04, -2.82, 2.00, 0.44, 2.15, 0x475569); // Giường King
      addBox(mx, 0.48, -2.80, 1.86, 0.12, 2.02, 0xe2e8f0);
      addBox(mx - 0.48, 0.60, -3.56, 0.68, 0.14, 0.42, 0xf8fafc);
      addBox(mx + 0.48, 0.60, -3.56, 0.68, 0.14, 0.42, 0xf8fafc);
      addBox(mx, 0.61, -2.06, 1.88, 0.04, 0.48, 0xea580c);
      addBox(mx - 1.32, 0.34, -3.72, 0.54, 0.24, 0.42, 0x451a03);
      addBox(mx + 1.32, 0.34, -3.72, 0.54, 0.24, 0.42, 0x451a03);
      // Tủ #3 Đông Khu Ngủ
      addBox(-2.72, 0.04, -2.20, 0.56, 2.90, 1.95, 0x78350f, 0.86);
      createCoveStrip({ x: -3.02, y: 2.35, z: -2.20, w: 0.05, d: 1.80, circuitId: 'M19', colorHex: cctToHex(3000) });

      // Vành bo trơn dầm Bắc 20cm phẳng +2.920m + Hộp trần Ngủ 2,55×2,20m (+3.080m) + 02 Cửa gió thật CĐ-16 (SAG/RAG 150×1000)
      addBox(mx, h - 0.16, -3.78, 3.44, 0.16, 0.55, 0x475569, 0.48);
      addFourSidedCoffer(mx + 0.12, h, -2.48, 2.55, 2.20, 'M14', cctToHex(3000));
      createCoveStrip({ x: -5.84, y: h - 0.14, z: -2.58, w: 0.10, d: 2.35, circuitId: 'M14', colorHex: cctToHex(3000) });
      addLinearACSlot(mx - 0.98, h, -2.45, 0.15, 1.00); // BED_SAG_W 150×1000 (CĐ-16 thật)
      addLinearACSlot(-3.22, h, -2.45, 0.15, 1.00);     // BED_RAG_E 150×1000 (CĐ-16 thật)

      // CT1 (02 Đầu giường thẳng trục SAG/RAG), CT2 (ĐỦ 05 Bóng chữ U chuẩn KT-4.07 né SAG/RAG 273mm!), CT3 (02 Mini Φ45) -> M_SLEEP (09 Bóng!)
      [mx - 0.98, -3.22].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.16, z: -3.56, circuitId: 'M_SLEEP', colorHex: cctToHex(4000), watt: 8, baseTiltDeg: 15, baseYawDeg: 180, beamDeg: 24, fixtureKind: 'spot' });
      });
      [[mx - 0.98, -3.18], [mx - 0.98, -1.68], [mx, -1.68], [-3.22, -3.18], [-3.22, -1.68]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.10, z: zp, circuitId: 'M_SLEEP', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      const glareMat = new THREE.MeshBasicMaterial({ color: 0xf43f5e, transparent: true, opacity: 0.0, depthWrite: false });
      glareWarningMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 0.12, 28), glareMat);
      glareWarningMesh.position.set(mx, 0.72, -3.15);
      rootGroup.add(glareWarningMesh);

      if (!altOptionActive) {
        [mx - 0.075, mx + 0.075].forEach((xp) => {
          createFixtureLight({ x: xp, y: h, z: -1.56, circuitId: 'M_SLEEP', colorHex: cctToHex(4000), watt: 6, beamDeg: 24, cutoutMm: 45, fixtureKind: 'mini45' });
        });
      } else {
        [mx - 0.12, mx + 0.12].forEach((xp) => {
          createFixtureLight({ x: xp, y: h, z: -2.85, circuitId: 'M_SLEEP', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, cutoutMm: 75, fixtureKind: 'dl65' });
        });
      }

      // PA 1C-1 CHUẨN 1:1 KT-2.08: Mỏ tường gạch Trục B (600×250mm) + Vách Tủ 1,69m×0,55m từ đầu mỏ tường + Lối đi Đông 1,15m!
      addBox(-5.63, 0.04, -0.97, 0.60, h, 0.25, 0x475569); // Mỏ tường gạch 600×250mm Trục B
      const xCab = -4.485; // x = -5.33 .. -3.64 (1.69m), chừa lối Đông -3.64 .. -2.49 = 1.15m!
      addBox(xCab, 0.04, -0.82, 1.69, 2.90, 0.55, 0x334155);
      addBox(xCab, 1.05, -1.11, 1.18, 1.15, 0.04, 0xd97706);
      createCoveStrip({ x: xCab, y: 1.66, z: -1.12, w: 1.22, d: 0.05, circuitId: 'M19', colorHex: cctToHex(3000) });
      createCoveStrip({ x: xCab, y: 2.35, z: -0.53, w: 1.54, d: 0.05, circuitId: 'M19', colorHex: cctToHex(3000) });

      // Khu Thay Đồ PA 1C-1 KT-2.08 + CĐ-16: Vòm Ø1.2m CHÍNH TÂM + 02 Cửa gió thật SAG/RAG 150×800 + ĐỦ 07 BÓNG NÉ ĐH!
      const xDome = mx;
      addBox(xDome, 0.04, 0.58, 1.05, 0.74, 0.50, 0x0f172a);
      addBox(xDome, 0.78, 0.58, 1.05, 0.10, 0.50, 0x38bdf8, 0.42);
      createCoveStrip({ x: xDome, y: 0.80, z: 0.58, w: 0.88, d: 0.34, circuitId: 'M19', colorHex: cctToHex(3000) });
      addBarrisolMoonDome(xDome, h - 0.01, 0.58, 0.60, 'M17', cctToHex(3500));
      addLinearACSlot(mx - 1.18, h - 0.16, 0.58, 0.15, 0.80); // WIC_SAG_W 150×800 (CĐ-16 thật)
      addLinearACSlot(mx + 1.08, h - 0.16, 0.58, 0.15, 0.80); // WIC_RAG_E 150×800 (CĐ-16 thật)
      // L17 (02 bóng OSRAM 65°): Lối Đông-Bắc (đầu RAG né 194mm) + Cửa O1 (phía Đông RAG 285mm)
      createFixtureLight({ x: mx + 1.08, y: h - 0.16, z: -0.15, circuitId: 'M17', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createFixtureLight({ x: -2.72, y: h - 0.16, z: 0.58, circuitId: 'M17', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      addBox(mx - 1.12, 0.04, 1.76, 1.16, 2.86, 0.56, 0x78350f, 0.88);
      addBox(mx + 1.12, 0.04, 1.76, 1.16, 2.86, 0.56, 0x78350f, 0.88);
      addBox(-5.68, 0.68, 0.36, 0.50, 0.10, 1.95, 0x451a03); // Bàn phấn Hốc Tây 600mm dọc Cửa sổ O2 (500×1950)
      createCoveStrip({ x: mx - 1.12, y: 2.35, z: 1.46, w: 1.00, d: 0.05, circuitId: 'M19', colorHex: cctToHex(3000) });
      createCoveStrip({ x: mx + 1.12, y: 2.35, z: 1.46, w: 1.00, d: 0.05, circuitId: 'M19', colorHex: cctToHex(3000) });

      // L18 (05 bóng — Lưới thẳng 3 hàng × 3 trục: Hàng Bắc 2 bóng thẳng đầu SAG & tâm Vòm + Hàng Nam 2 bóng thẳng đuôi SAG/RAG + Bàn phấn Tây ngang tâm Vòm -> ĐỦ 07 BÓNG THAY ĐỒ!)
      [mx - 1.18, mx].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.16, z: -0.15, circuitId: 'M18', colorHex: cctToHex(4000), watt: 10, baseTiltDeg: 18, baseYawDeg: 180, beamDeg: 36, fixtureKind: 'spot' });
      });
      [mx - 1.18, mx + 1.08].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.12, z: 1.25, circuitId: 'M18', colorHex: cctToHex(4000), watt: 10, baseTiltDeg: 18, baseYawDeg: 0, beamDeg: 36, fixtureKind: 'spot' });
      });
      createFixtureLight({ x: -5.66, y: h - 0.12, z: 0.58, circuitId: 'M18', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      // WC Master Nam (z = +2.45 .. +4.10, wcH = 2.40m)
      const wcH = 2.40;
      const wcMCeil = new THREE.Mesh(
        new THREE.PlaneGeometry(3.45, 1.55),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })
      );
      wcMCeil.rotation.x = Math.PI / 2;
      wcMCeil.position.set(mx, wcH, 3.25);
      rootGroup.add(wcMCeil);
      addBox(mx - 1.18, 0.04, 3.25, 0.78, 0.56, 1.38, 0xe2e8f0); // Bồn tắm nằm
      addBox(mx, 0.04, 3.72, 1.28, 0.82, 0.50, 0x475569);        // Lavabo đôi
      createCoveStrip({ x: mx, y: 1.55, z: 3.96, w: 1.20, d: 0.05, circuitId: 'M_WC_LOGIA', colorHex: cctToHex(4000) });
      createFixtureLight({ x: mx, y: wcH, z: 3.05, circuitId: 'M_WC_LOGIA', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' }); // Bóng thứ 4 cửa vào WC Master (360mm)
      createFixtureLight({ x: mx, y: wcH, z: 3.58, circuitId: 'M_WC_LOGIA', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createFixtureLight({ x: mx - 1.15, y: wcH, z: 3.30, circuitId: 'M_WC_LOGIA', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });
      createFixtureLight({ x: mx + 1.15, y: wcH, z: 3.45, circuitId: 'M_WC_LOGIA', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });

      // --- B. GIỮA NHÀ (Grid 2–3): PANTRY RO D7A + HÀNH LANG T2 + CẦU THANG T2 + WC CHUNG T2 (5 BÓNG 380MM) ---
      const px = -0.55, pz = -2.35;
      addBox(px, 0.02, pz, 1.85, 0.04, 1.75, 0x263548);
      addBox(px, 0.04, pz - 0.86, 1.80, 2.60, 0.06, 0x38bdf8, 0.28); // Cửa lùa D7A Bắc
      addBox(px - 0.62, 0.04, pz + 0.05, 0.55, 0.88, 1.45, 0x78350f); // Tủ Pantry RO & Robot
      addBox(px - 0.62, 0.92, pz + 0.05, 0.58, 0.04, 1.48, 0xe2e8f0);
      const pantryCeil = new THREE.Mesh(
        new THREE.PlaneGeometry(1.85, 1.75),
        new THREE.MeshStandardMaterial({ color: 0x10b981, transparent: true, opacity: 0.20, side: THREE.DoubleSide, depthWrite: false })
      );
      pantryCeil.rotation.x = Math.PI / 2;
      pantryCeil.position.set(px, 3.00, pz);
      rootGroup.add(pantryCeil);
      createFixtureLight({ x: px, y: 3.00, z: pz, circuitId: 'M_PANTRY', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      addFloorLabel(px + 0.15, 0.07, pz + 0.35, 1.35, 0.38, 'PANTRY D7A', '+3.0m · 1×65° 4K', '#064e3b', '#10b981');

      // Hành Lang Giữa Tầng 2 (x = -2.42 .. +2.80, z = -0.39 .. +0.85): 03 OSRAM 65° 10W 4K + Khe hắt LED L2 3K
      addBox(0.18, 0.015, 0.23, 5.20, 0.025, 1.24, 0x263548);
      createCoveStrip({ x: 0.18, y: h - 0.08, z: -0.25, w: 4.50, d: 0.07, circuitId: 'HL_STAIR_T2', colorHex: cctToHex(3000), intensity: 0.32 });
      [-1.65, -0.05, 1.55].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.12, z: 0.22, circuitId: 'HL_STAIR_T2', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      addFloorLabel(0.18, 0.05, 0.22, 2.20, 0.42, 'HÀNH LANG T2', '03 OSRAM 65° + LED L2', '#1e3a8a', '#38bdf8');

      // Cầu Thang T2 + WC Chung T2 (5 bóng 380mm) & Giếng Trời!
      buildStaircaseModule({ xWest: -2.42, xEast: -0.02, zNorth: 0.85, zSouth: 4.10, h, circuitId: 'HL_STAIR_T2', title: 'CẦU THANG T2' });
      buildStandardWCModule({ xWest: -0.02, xEast: 2.80, zNorth: 0.85, zSouth: 4.10, wcH: 2.40, circuitId: 'WC2_CHUNG', floorLabel: 'WC CHUNG T2' });

      // --- C. NỬA ĐÔNG (Grid 3–4): PHÒNG NGỦ 1 (B-D) & PHÒNG NGỦ 2 (A-B) + BAN CÔNG ĐÔNG (03 ỐNG BƠ 3K) ---
      buildBedroomBDModule({ xWest: 1.06, xEast: 6.01, zNorth: -4.10, zSouth: -0.39, h: 3.13, circuitId: 'PN1_ALL', balcCircuitId: 'BC_DONG_T2', title: 'PHÒNG NGỦ 1 (T2)' });
      buildBedroomABModule({ xWest: 2.80, xEast: 6.01, zNorth: 0.35, zSouth: 4.10, h: 3.13, circuitId: 'PN2_ALL', balcCircuitId: 'BC_DONG_T2', hasBalcony: true, title: 'PHÒNG NGỦ 2 (T2)' });

      // Heatmaps Master & Pantry
      createHeatmapPatch(mx, 0.52, -1.56, 0.78, 130, 'M_SLEEP');
      createHeatmapPatch(xDome, 0.90, 0.58, 1.00, 440, 'M17');
      createHeatmapPatch(px, 0.94, pz, 0.80, 380, 'M_PANTRY');
      createHeatmapPatch(mx, 0.88, 3.58, 0.72, 390, 'M_WC_LOGIA');

      labelAnchors = [
        { pos: new THREE.Vector3(mx, 2.85, -3.55), text: 'Master: Bo Dầm +2.92m · CT1 400mm · Mini Φ45', cls: 'sky', cams: ['iso', 'top', 'master'] },
        { pos: new THREE.Vector3(xDome, 2.75, 0.58), text: 'Vòm Tâm 1.72m (Đảo R80) · Vách 1,69m · Lối 1,15m', cls: 'amber', cams: ['iso', 'top', 'master'] },
        { pos: new THREE.Vector3(px, 2.65, pz), text: 'Pantry RO D7A (+3.0m · 65° 4K)', cls: 'emerald', cams: ['iso', 'top', 'pantry', 'stair_wc'] },
        { pos: new THREE.Vector3(-1.22, 2.65, 2.85), text: 'Cầu Thang T2 & Hành Lang (03 OSRAM 65° + LED L2)', cls: 'amber', cams: ['iso', 'top', 'stair_wc'] },
        { pos: new THREE.Vector3(1.15, 2.35, 2.15), text: 'WC Chung T2: 05 Bóng (Lavabo 380mm + Bồn Cầu)', cls: 'sky', cams: ['iso', 'top', 'stair_wc'] },
        { pos: new THREE.Vector3(3.55, 2.75, -2.25), text: 'P.Ngủ 1 (B–D): Bỏ Ray · 5×65° + Mini Φ45', cls: 'sky', cams: ['iso', 'top', 'pn1'] },
        { pos: new THREE.Vector3(4.40, 2.75, 2.15), text: 'P.Ngủ 2 (A–B): 3 CT 4K + Mini Φ45 + BC Đông', cls: 'emerald', cams: ['iso', 'top', 'pn2'] }
      ];
    }

    // ==================== ZONE 4: TẦNG 3 FULL 100% (P.THỜ 3K · P.LV 5K · D7A · HÀNH LANG · CẦU THANG · WC-T3 · PN3 & PN4) ====================
    function buildZoneT3() {
      const { w, d, h } = ZONE_CONFIGS.T3.dims;
      buildOpenGroundShell(w + 1.4, d + 1.4);

      const fillDir = new THREE.DirectionalLight(0xe0f2fe, 0.24);
      fillDir.position.set(-6, 12, 8);
      rootGroup.add(fillDir);

      // Sàn toàn Tầng 3 (12.01 × 8.20m) + Tường bao 1 chiều
      addBox(0.00, 0.008, 0.00, 12.02, 0.025, 8.20, 0x1e293b);
      addOneWayWall(0.00, 0, -4.10, 12.02, h, 0, 0x2b3a4f);
      addOneWayWall(0.00, 0, 4.10, 12.02, h, Math.PI, 0x2b3a4f);
      addOneWayWall(-6.00, 0, 0.00, 8.20, h, Math.PI / 2, 0x2f3e52, 0.65);

      // --- A. LOGIA 02 TÂY P.THỜ (x = -7.20 .. -6.00, z = -4.10 .. -0.39 · 03 Ống Bơ Nổi 3K) ---
      addBox(-6.60, 0.01, -2.25, 1.20, 0.04, 3.60, 0x334155);
      addBox(-7.18, 0.04, -2.25, 0.05, 1.10, 3.60, 0x38bdf8, 0.30);
      addBox(-6.00, 0.04, -2.25, 0.06, 2.55, 2.40, 0x38bdf8, 0.24);
      addPlantPot(-6.75, 0.05, -3.20, 0.90);
      addPlantPot(-6.75, 0.05, -1.25, 0.90);
      [-3.30, -2.25, -1.20].forEach((zp) => {
        createFixtureLight({ x: -6.60, y: h - 0.12, z: zp, circuitId: 'LOGIA_T3', colorHex: cctToHex(3000), watt: 9, beamDeg: 36, fixtureKind: 'surface' });
      });

      // Tường ngăn Đông tách P.Thờ + P.LV với Hành Lang (x = -2.42)
      addOneWayWall(-2.42, 0, -2.25, 3.70, h, -Math.PI / 2, 0x334155);
      addOneWayWall(-2.42, 0, 1.85, 4.45, h, -Math.PI / 2, 0x334155);

      // Ranh giới Trục B (z = -0.39): Thanh thép hộp 50×50 + Cửa lùa 4 cánh kính mờ
      addBox(-4.21, h - 0.05, -0.39, 3.55, 0.06, 0.06, 0xef4444);
      if (!altOptionActive) {
        addBox(-4.21, 0.04, -0.39, 3.10, 2.55, 0.07, 0x38bdf8, 0.28);
      } else {
        addBox(-5.45, 0.04, -0.39, 0.72, 2.55, 0.07, 0x38bdf8, 0.34);
        addBox(-2.95, 0.04, -0.39, 0.72, 2.55, 0.07, 0x38bdf8, 0.34);
      }

      // --- B. PHÒNG THỜ GIA TIÊN PA1 + VÁCH W7 TRÚC CHỈ (NW, Grid 1–2: x = -6.00 .. -2.42, z = -4.10 .. -0.39) ---
      addBox(-2.52, 0.04, -2.25, 0.08, 2.95, 2.85, 0xd6cfc2); // Vách Hậu W7 Đá Kem tựa tường Đông
      createCoveStrip({ x: -2.57, y: 2.92, z: -2.25, w: 0.05, d: 2.78, circuitId: 'W16_W7', colorHex: cctToHex(2700), intensity: 0.30 });
      const tcMat = new THREE.MeshBasicMaterial({ color: 0xffb84d });
      const tcPanel = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.44, 1.12), tcMat);
      tcPanel.position.set(-2.58, 1.98, -2.25);
      rootGroup.add(tcPanel);
      const tcGlowMat = new THREE.MeshBasicMaterial({ color: 0xffa726, transparent: true, opacity: 0.28, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
      const tcGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.68), tcGlowMat);
      tcGlow.rotation.y = -Math.PI / 2;
      tcGlow.position.set(-2.62, 1.98, -2.25);
      rootGroup.add(tcGlow);
      const tcLight = maybeCreatePointLight('W16_W7', 0xffb24c, 0.55, 4.2, 1.5, 2);
      if (tcLight) {
        tcLight.position.set(-2.85, 1.95, -2.25);
        rootGroup.add(tcLight);
      }
      coveStrips.push({ mesh: tcPanel, mat: tcMat, glowMesh: tcGlow, glowMat: tcGlowMat, light: tcLight, circuitId: 'W16_W7', colorHex: 0xffb24c, intensity: 0.55 });

      addBox(-2.98, 0.04, -2.25, 0.82, 1.27, 1.77, 0x5c2e14); // Ban Gia Tiên PA1
      addBox(-3.08, 0.04, -2.25, 0.58, 0.62, 1.08, 0x4a2410);
      addFourSidedCoffer(-4.21, h, -2.25, 2.05, 1.80, 'W16_W7', cctToHex(3000));
      createAltarLantern({ x: -4.21, y: h, z: -2.25, circuitId: 'W16_W7', colorHex: cctToHex(2700) });

      // 08 bóng 65° 4000K đồng bộ cả nhà (L14a: 4 bóng, L14b: 4 bóng; ấm cúng nhờ Trúc Chỉ 2700K & LED khe/Đèn lồng 3K!)
      [-5.45, -4.21, -2.98].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.15, z: -3.55, circuitId: 'W14A', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
        createFixtureLight({ x: xp, y: h - 0.15, z: -0.95, circuitId: 'W14B', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      createFixtureLight({ x: -5.45, y: h - 0.15, z: -2.25, circuitId: 'W14A', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createFixtureLight({ x: -2.98, y: h - 0.15, z: -2.25, circuitId: 'W14B', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      // --- C. PHÒNG LÀM VIỆC ĐÔI DUY NHẤT 5000K (SW, Grid 1–2: x = -6.00 .. -2.42, z = -0.39 .. +4.10) ---
      addLinearACSlot(-4.21, h - 0.02, 0.05, 1.25, 0.16);
      addBox(-5.58, 0.04, 0.72, 0.65, 0.75, 1.48, 0x92400e); // Bàn đôi 1
      addBox(-5.58, 0.04, 2.58, 0.65, 0.75, 1.48, 0x92400e); // Bàn đôi 2
      addBox(-4.35, 0.04, 3.72, 2.40, 2.90, 0.50, 0x78350f); // Tủ sách Nam
      createCoveStrip({ x: -4.35, y: 1.85, z: 3.45, w: 2.22, d: 0.05, circuitId: 'S2', colorHex: cctToHex(3000), intensity: 0.25 });
      addBox(-2.85, 0.04, 1.65, 0.65, 0.45, 1.60, 0x475569); // Sofa đọc sách

      // PA T3-A 100% STRAIGHT 3-ROW EQUAL-STEP GRID (Y=0.16 / 1.585 / 3.01 -> 1425-1425mm; North 1185-1185; South 790-790-790!)
      [0.16, 1.585, 3.01].forEach((zp) => {
        createFixtureLight({ x: -5.42, y: h - 0.02, z: zp, circuitId: 'S1', colorHex: cctToHex(5000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      [[-4.235, 0.16], [-3.05, 0.16], [-3.05, 1.585], [-3.05, 3.01]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.02, z: zp, circuitId: 'S3', colorHex: cctToHex(5000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      [-4.63, -3.84].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.02, z: 3.01, circuitId: 'S2', colorHex: cctToHex(5000), watt: 8, baseTiltDeg: 24, baseYawDeg: 0, beamDeg: 24, fixtureKind: 'spot' });
      });

      // --- D. GIỮA NHÀ (Grid 2–3): GÓC ĐỌC SÁCH D7A (3K) + HÀNH LANG T3 + CẦU THANG T3 + WC-T3 (5 BÓNG 380MM) ---
      const rx = -0.55, rz = -2.35;
      addBox(rx, 0.02, rz, 1.85, 0.04, 1.75, 0x263548);
      addBox(rx, 0.04, rz - 0.86, 1.80, 2.60, 0.06, 0x38bdf8, 0.28);
      addBox(rx, 0.04, rz - 0.45, 1.72, 0.46, 0.65, 0x92400e);
      addBox(rx, 0.50, rz - 0.45, 1.66, 0.10, 0.60, 0xe2e8f0);
      const readCeil = new THREE.Mesh(
        new THREE.PlaneGeometry(1.85, 1.75),
        new THREE.MeshStandardMaterial({ color: 0xa855f7, transparent: true, opacity: 0.20, side: THREE.DoubleSide, depthWrite: false })
      );
      readCeil.rotation.x = Math.PI / 2;
      readCeil.position.set(rx, 3.00, rz);
      rootGroup.add(readCeil);
      createFixtureLight({ x: rx, y: 3.00, z: rz, circuitId: 'D7A_READ', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      addFloorLabel(rx, 0.07, rz + 0.35, 1.40, 0.38, 'ĐỌC SÁCH D7A', '+3.0m · 1×65° 4K', '#3b0764', '#a855f7');

      // Hành Lang Giữa Tầng 3 + Cầu Thang T3 Lên Tum + WC Chung T3 (5 bóng 380mm)
      addBox(0.18, 0.015, 0.23, 5.20, 0.025, 1.24, 0x263548);
      createCoveStrip({ x: 0.18, y: h - 0.08, z: -0.25, w: 4.50, d: 0.07, circuitId: 'HL_STAIR_T3', colorHex: cctToHex(3000), intensity: 0.32 });
      [-1.65, -0.05, 1.55].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.12, z: 0.22, circuitId: 'HL_STAIR_T3', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      addFloorLabel(0.18, 0.05, 0.22, 2.20, 0.42, 'HÀNH LANG T3', '03 OSRAM 65° + LED L2', '#1e3a8a', '#38bdf8');

      buildStaircaseModule({ xWest: -2.42, xEast: -0.02, zNorth: 0.85, zSouth: 4.10, h, circuitId: 'HL_STAIR_T3', title: 'CẦU THANG T3' });
      buildStandardWCModule({ xWest: -0.02, xEast: 2.80, zNorth: 0.85, zSouth: 4.10, wcH: 2.40, circuitId: 'WC3_CHUNG', floorLabel: 'WC CHUNG T3' });

      // --- E. NỬA ĐÔNG (Grid 3–4): PHÒNG NGỦ 3 (B-D) & PHÒNG NGỦ 4 (A-B) + BAN CÔNG ĐÔNG ---
      buildBedroomBDModule({ xWest: 1.06, xEast: 6.01, zNorth: -4.10, zSouth: -0.39, h: 3.13, circuitId: 'PN3_ALL', balcCircuitId: 'BC_DONG_T3', title: 'PHÒNG NGỦ 3 (T3)' });
      buildBedroomABModule({ xWest: 2.80, xEast: 6.01, zNorth: 0.35, zSouth: 4.10, h: 3.13, circuitId: 'PN4_ALL', balcCircuitId: 'BC_DONG_T3', hasBalcony: true, title: 'PHÒNG NGỦ 4 (T3)' });

      // Heatmaps
      createHeatmapPatch(-3.15, 1.32, -2.25, 0.95, 310, 'W16_W7');
      createHeatmapPatch(-5.42, 0.80, 1.65, 1.25, 530, 'S1');
      createHeatmapPatch(-4.35, 0.05, 3.15, 0.92, 390, 'S2');
      createHeatmapPatch(rx, 0.62, rz - 0.35, 0.78, 240, 'D7A_READ');

      labelAnchors = [
        { pos: new THREE.Vector3(-3.85, 2.65, -2.55), text: 'P.Thờ PA1+W7: 8 Bóng 65° 4K + Trúc Chỉ 2700K', cls: 'amber', cams: ['iso', 'top', 'altar'] },
        { pos: new THREE.Vector3(-4.55, 1.65, 1.65), text: 'P.LV Đôi (Duy Nhất 5000K · Phẳng +3.13m)', cls: 'sky', cams: ['iso', 'top', 'study'] },
        { pos: new THREE.Vector3(rx, 2.55, rz), text: 'Đọc Sách D7A (+3.0m · 65° 4K)', cls: 'purple', cams: ['iso', 'top', 'stair_wc'] },
        { pos: new THREE.Vector3(-1.22, 2.65, 2.85), text: 'Cầu Thang T3 & Hành Lang (03 OSRAM 65° + LED L2)', cls: 'amber', cams: ['iso', 'top', 'stair_wc'] },
        { pos: new THREE.Vector3(1.15, 2.35, 2.15), text: 'WC Chung T3: 05 Bóng (Lavabo 380mm + Bồn Cầu)', cls: 'sky', cams: ['iso', 'top', 'stair_wc'] },
        { pos: new THREE.Vector3(3.55, 2.75, -2.25), text: 'P.Ngủ 3 (B–D): 3 CT 4K + Mini Φ45', cls: 'sky', cams: ['iso', 'top', 'pn3'] },
        { pos: new THREE.Vector3(4.40, 2.75, 2.15), text: 'P.Ngủ 4 (A–B): 3 CT 4K + Mini Φ45 + BC Đông', cls: 'emerald', cams: ['iso', 'top', 'pn4'] }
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
      addPlantPot(1.92, 0.05, -0.75, 0.95);
      addPlantPot(1.92, 0.05, 0.95, 1.05);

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

      // CT2: 05 Downlight 65° 10W 4000K (khung 1740×1345mm + 01 bàn phấn/học góc ĐB cách tường Bắc 300mm!)
      [[-1.12, -1.10], [0.62, -1.10], [-1.12, 0.25], [0.62, 0.25], [0.88, -1.92]].forEach(([xp, zp]) => {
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
        { pos: new THREE.Vector3(-0.25, 2.35, -1.25), text: 'CT2 Vòng Nền + Bàn ĐB: 5 DL 65° (4K)', cls: 'emerald' },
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
      addPlantPot(2.35, 0.05, -0.65, 0.85);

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

    // ==================== ZONE 7: TẦNG TUM FULL 100% (SÂN TRƯỚC BASI · CẦU THANG · HL & KHO SOLAR · BBQ 3K · SÂN PHƠI 4K) ====================
    function buildZoneTum() {
      const { w, d, h } = ZONE_CONFIGS.TUM.dims;
      buildOpenGroundShell(w + 1.4, d + 1.4);

      const fillDir = new THREE.DirectionalLight(0xe0f2fe, 0.28);
      fillDir.position.set(-6, 12, 8);
      rootGroup.add(fillDir);

      // Sàn Tầng Tum (12.01 × 8.20m) + Lan can tường thấp sân thượng 1 chiều
      addBox(0.00, 0.008, 0.00, 12.02, 0.025, 8.20, 0x243144);
      addOneWayWall(0.00, 0, -4.10, 12.02, 1.15, 0, 0x3b4d63);
      addOneWayWall(0.00, 0, 4.10, 12.02, 1.15, Math.PI, 0x3b4d63);
      addOneWayWall(-6.00, 0, 0.00, 8.20, 1.15, Math.PI / 2, 0x3b4d63);
      addOneWayWall(6.01, 0, 0.00, 8.20, 1.15, -Math.PI / 2, 0x3b4d63);

      // --- A. KHỐI TRONG NHÀ TẦNG TUM (Grid 2–3, South: x = -2.42 .. +2.80, z = -0.39 .. +4.10) ---
      addBox(0.18, 0.015, 1.85, 5.24, 0.03, 4.49, 0x1e293b);
      addOneWayWall(0.18, 0, -0.39, 5.24, h, 0, 0x334155); // Tường kính/xây Bắc khối trong nhà
      addOneWayWall(-2.42, 0, 1.85, 4.49, h, Math.PI / 2, 0x334155);
      addOneWayWall(2.80, 0, 1.85, 4.49, h, -Math.PI / 2, 0x334155);
      addBox(-0.65, 0.04, -0.39, 1.65, 2.35, 0.06, 0x38bdf8, 0.28); // Cửa kính ra Sân BBQ Bắc
      addBox(-2.42, 0.04, 0.25, 0.06, 2.35, 1.10, 0x38bdf8, 0.28);  // Cửa ra Sân Trước Tây
      addBox(2.80, 0.04, 0.25, 0.06, 2.35, 1.10, 0x38bdf8, 0.28);   // Cửa ra Sân Giặt Phơi Đông

      // 1) Hành Lang Thang Tum (z = -0.39 .. +0.85): Hộp giật cấp LED L2 + 04 OPPLE 9W 4K (L1)
      addFourSidedCoffer(0.18, h, 0.22, 4.45, 0.78, 'TUM_HL', cctToHex(3000));
      [-1.80, -0.50, 0.80, 2.10].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.12, z: 0.22, circuitId: 'TUM_HL', colorHex: cctToHex(4000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      addFloorLabel(0.18, 0.055, 0.22, 2.45, 0.44, 'HÀNH LANG TUM', '04 OPPLE 9W + LED L2', '#1e3a8a', '#38bdf8');

      // 2) Cầu Thang Lên Tum (x = -2.42 .. -0.02, z = +0.85 .. +4.10)
      buildStaircaseModule({ xWest: -2.42, xEast: -0.02, zNorth: 0.85, zSouth: 4.10, h, circuitId: 'TUM_STAIR', mode: 'top', title: 'CẦU THANG LÊN TUM' });

      // 3) Kho & Kỹ Thuật Solar + Giếng Trời (x = -0.02 .. +2.80, z = +0.85 .. +4.10): 03 OPPLE 9W 4K (L3)
      addBox(0.55, 0.04, 3.65, 0.85, 1.85, 0.48, 0x0f172a); // Tủ Solar Inverter & Pin lưu trữ
      addBox(0.55, 1.15, 3.38, 0.50, 0.35, 0.04, 0x10b981); // Màn hình Inverter
      // Khung Giếng Trời SE
      const gtTum = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(1.04, 2.95, 1.32)),
        new THREE.LineBasicMaterial({ color: 0x38bdf8 })
      );
      gtTum.position.set(2.26, 1.48, 3.42);
      rootGroup.add(gtTum);
      addFloorLabel(2.26, 0.06, 3.42, 0.96, 0.40, 'GIẾNG TRỜI', 'Mái lấy sáng', '#0c4a6e', '#38bdf8');
      [[0.65, 1.55], [2.05, 1.55], [0.65, 2.95]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.12, z: zp, circuitId: 'TUM_KHO', colorHex: cctToHex(4000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      addFloorLabel(0.95, 0.06, 2.25, 1.55, 0.42, 'KHO SOLAR', '03 OPPLE 9W (L3)', '#064e3b', '#10b981');

      // --- B. NGOÀI TRỜI: TRẦN NHÔM BASI (15 BÓNG ÂM TRẦN NHÔM BASI: 11 BÓNG 3K + 04 BÓNG 4K!) ---
      // Mái Kính Ô Thông Tầng đẩy lên sát sàn Tum (ngay trên giếng trời T1–T3, x = -1.55..+0.25, z = -4.10..-2.65!)
      addBox(-0.65, 0.14, -3.38, 1.85, 0.06, 1.48, 0x38bdf8, 0.32);
      const skyLine = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(1.88, 0.18, 1.50)),
        new THREE.LineBasicMaterial({ color: 0x38bdf8 })
      );
      skyLine.position.set(-0.65, 0.12, -3.38);
      rootGroup.add(skyLine);
      addFloorLabel(-0.65, 0.22, -3.38, 1.75, 0.42, 'MÁI KÍNH THÔNG TẦNG', 'Dời sát sàn Tum', '#0c4a6e', '#38bdf8');

      if (!altOptionActive) {
        const basiMat = new THREE.MeshStandardMaterial({ color: 0x7c5c43, roughness: 0.45, metalness: 0.35 });
        for (let zb = -3.95; zb <= -0.55; zb += 0.28) {
          const slat = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.035, 0.12), basiMat);
          slat.position.set(0.0, h - 0.04, zb);
          rootGroup.add(slat);
        }
        for (let xb = -5.85; xb <= -2.65; xb += 0.28) {
          const slat = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.035, 4.35), basiMat);
          slat.position.set(xb, h - 0.04, 1.85);
          rootGroup.add(slat);
        }
        for (let xb = 3.00; xb <= 5.85; xb += 0.28) {
          const slat = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.035, 4.35), basiMat);
          slat.position.set(xb, h - 0.04, 1.85);
          rootGroup.add(slat);
        }
      }

      // Nội thất Sân Trước, BBQ/Yoga & Sân Giặt Phơi (2 bồn nước Inox tròn!)
      addPlantPot(-5.35, 0.04, -2.55, 1.15);
      addPlantPot(-5.35, 0.04, 0.45, 1.10);
      addPlantPot(-5.35, 0.04, 3.15, 1.05);
      addBox(2.45, 0.04, -2.15, 2.25, 0.76, 1.05, 0x78350f); // Bàn tiệc BBQ ngoài trời
      addFloorLabel(-4.20, 0.05, 1.65, 2.20, 0.46, 'SÂN THƯỢNG TRƯỚC', '03 Basi 3K (L4)', '#451a03', '#f59e0b');
      addFloorLabel(2.45, 0.05, -0.95, 2.40, 0.46, 'SÂN BBQ / YOGA', '08 Basi 3K (L5)', '#451a03', '#f59e0b');
      addFloorLabel(4.40, 0.05, 0.35, 2.20, 0.46, 'SÂN GIẶT PHƠI TUM', '04 Basi 4K (L6)', '#064e3b', '#10b981');

      // 02 Bồn nước Inox 304 tròn tại Sân Giặt Phơi Đông-Nam
      [1.75, 3.10].forEach((zt) => {
        const wt = new THREE.Mesh(
          new THREE.CylinderGeometry(0.52, 0.52, 1.45, 24),
          new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.28, metalness: 0.65 })
        );
        wt.position.set(4.85, 0.76, zt);
        rootGroup.add(wt);
      });

      // 03 Downlight Basi 3000K Sân Thượng Trước (L4)
      [-1.55, 0.95, 3.25].forEach((zp) => {
        createFixtureLight({ x: -4.45, y: h - 0.07, z: zp, circuitId: 'TUM_BBQ', colorHex: cctToHex(3000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      // 08 Downlight Basi 3000K Lam BBQ / Yoga (L5: 5 hàng Nam + 3 hàng Bắc)
      [-2.15, -0.35, 1.45, 3.35, 5.15].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.07, z: -1.45, circuitId: 'TUM_BBQ', colorHex: cctToHex(3000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      [1.45, 3.35, 5.15].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.07, z: -3.45, circuitId: 'TUM_BBQ', colorHex: cctToHex(3000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      // 04 Downlight Basi 4000K Sân Giặt Phơi Đông-Nam (L6: lưới 2×2)
      [[3.55, 0.35], [5.25, 0.35], [3.55, 3.35], [5.25, 3.35]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.07, z: zp, circuitId: 'TUM_DRY', colorHex: cctToHex(4000), watt: 11, beamDeg: 55, fixtureKind: 'opple' });
      });

      createHeatmapPatch(2.45, 0.82, -2.15, 1.45, 220, 'TUM_BBQ');
      createHeatmapPatch(4.40, 0.06, 1.85, 1.25, 245, 'TUM_DRY');
      createHeatmapPatch(0.18, 0.06, 0.22, 1.45, 180, 'TUM_HL');
      createHeatmapPatch(1.15, 0.06, 2.25, 1.05, 195, 'TUM_KHO');

      labelAnchors = [
        { pos: new THREE.Vector3(-4.45, 2.85, 0.95), text: 'Sân Trước Basi: 03 Đèn 3K (L4)', cls: 'amber', cams: ['iso', 'top', 'dry'] },
        { pos: new THREE.Vector3(-0.65, 0.95, -3.38), text: 'Mái Kính Thông Tầng (Đẩy Sát Sàn Tum)', cls: 'sky', cams: ['iso', 'top', 'bbq'] },
        { pos: new THREE.Vector3(2.45, 2.85, -2.05), text: 'Lam BBQ/Yoga Basi: 08 Đèn 3K (L5)', cls: 'amber', cams: ['iso', 'top', 'bbq'] },
        { pos: new THREE.Vector3(-1.22, 2.45, 2.45), text: 'Cầu Thang Lên Tum (T3) & HL 04 OPPLE', cls: 'sky', cams: ['iso', 'top', 'stair_hall'] },
        { pos: new THREE.Vector3(1.15, 2.45, 2.25), text: 'Kho Solar: 03 OPPLE 9W (L3) + Giếng Trời', cls: 'purple', cams: ['iso', 'top', 'stair_hall'] },
        { pos: new THREE.Vector3(4.40, 2.85, 1.85), text: 'Sân Giặt Phơi Basi: 04 Đèn 4K (L6)', cls: 'emerald', cams: ['iso', 'top', 'dry'] }
      ];
    }

    // ==================== ZONE 8: SOI CẬN WC CHUẨN (TEST DỊCH ĐÈN GƯƠNG 380MM & BỒN CẦU IP44) ====================
    function buildZoneWCDetail() {
      const { w, d, h } = ZONE_CONFIGS.WC_DETAIL.dims;
      buildRoomShell(w, d, h);

      // Tường Gương Tây (x = -2.18) + Bàn đá Lavabo Đôi + Gương soi LED IP68
      addBox(-1.84, 0, -0.65, 0.58, 0.84, 2.05, 0x475569);
      addBox(-2.14, 1.05, -0.65, 0.05, 1.05, 1.95, 0x38bdf8, 0.45);
      createCoveStrip({ x: -2.08, y: 1.58, z: -0.65, w: 0.04, d: 1.88, circuitId: 'WC_LED', colorHex: cctToHex(4000) });

      // Vách kính Buồng tắm đứng (Đông-Bắc) & Buồng Bồn cầu riêng (Nam)
      addBox(0.85, 0, -0.95, 1.55, 2.15, 0.04, 0x38bdf8, 0.28);
      addBox(1.15, 0, -1.75, 1.25, 0.08, 1.25, 0x334155);
      addBox(0.15, 0, 1.45, 0.55, 0.44, 0.65, 0xf8fafc);
      addBox(-0.65, 0, 1.05, 1.65, 2.15, 0.05, 0x38bdf8, 0.24);

      // 02 Bóng Lavabo 65° 10W 4000K: Chốt Final cách tường gương Tây đúng 380mm (-2.16 + 0.38 = -1.78!) vs Lỗi cũ (-0.95)
      const lavX = !altOptionActive ? -1.78 : -0.95;
      [-1.12, -0.18].forEach((zp) => {
        createFixtureLight({ x: lavX, y: h, z: zp, circuitId: 'WC_LAV', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      addBox(-1.97 + (!altOptionActive ? 0 : 0.41), h - 0.02, -0.65, !altOptionActive ? 0.38 : 1.20, 0.02, 0.04, !altOptionActive ? 0x10b981 : 0xf43f5e);

      createFixtureLight({ x: -0.35, y: h, z: -0.35, circuitId: 'WC_LAV', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createFixtureLight({ x: 1.15, y: h, z: -1.65, circuitId: 'WC_WET', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });
      createFixtureLight({ x: 0.15, y: h, z: 1.45, circuitId: 'WC_WET', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });

      createHeatmapPatch(lavX, 0.86, -0.65, 0.85, !altOptionActive ? 390 : 195, 'WC_LAV');
      createHeatmapPatch(0.15, 0.46, 1.45, 0.68, 280, 'WC_WET');

      labelAnchors = [
        { pos: new THREE.Vector3(lavX, 2.22, -0.65), text: !altOptionActive ? 'Chuẩn: Lavabo Dịch Gương 380mm (0% Bóng Mắt)' : '⚠️ Lỗi Cũ: Đèn Sau Lưng Đổ Bóng Hốc Mắt!', cls: !altOptionActive ? 'emerald' : 'rose' },
        { pos: new THREE.Vector3(1.15, 2.05, -1.65), text: 'Buồng Tắm Kính: 01 Spot 36° IP44', cls: 'sky' },
        { pos: new THREE.Vector3(0.15, 1.95, 1.45), text: 'Mới Bổ Sung: 01 Bóng Bồn Cầu IP44', cls: 'purple' }
      ];
    }

    // ==================== ZONE 9: MASTER T2 DEDICATED ALTERNATIVE — PA 2 VÁCH GIỮA 1,34M + 2 LỐI ĐI 750MM (LIVE TOGGLE ↔ PA 1C-1) ====================
    function buildZoneMasterCenter() {
      const { w, d, h } = ZONE_CONFIGS.MASTER_CENTER.dims;
      buildOpenGroundShell(w + 2.8, d + 2.4);

      const fillDir = new THREE.DirectionalLight(0xe0f2fe, 0.28);
      fillDir.position.set(4.5, 10, 6.5);
      rootGroup.add(fillDir);

      // Origin (0, 0) = (CAD X=1850 WIC center, CAD Y=2890 Axis B North face); 1 unit = 1 m
      // Floor slabs: Bedroom + East Alcove (x=-1.12..+2.79, z=-3.215..0.00), WIC (x=-1.72..+1.72, z=0.00..+2.95), WC-02 (x=-1.72..+1.72, z=+2.95..+4.50)
      addBox(0.835, 0.008, -1.61, 3.91, 0.025, 3.22, 0x263445);  // Sàn Khu Ngủ + Hốc Tủ #3
      addBox(0.00, 0.008, 1.475, 3.44, 0.025, 2.95, 0x1e293b);   // Sàn Khu Thay Đồ
      addBox(0.00, 0.006, 3.725, 3.44, 0.025, 1.55, 0x243447);   // Sàn WC-02 Master

      // One-way perimeter walls (1:1 KT-2.08!)
      addOneWayWall(0.835, 0, -3.215, 3.91, h, 0, 0x2b3a4f);                // Tường Bắc Master
      addOneWayWall(2.79, 0, -1.61, 3.22, h, -Math.PI / 2, 0x334155);       // Tường Đông Hốc Tủ #3
      addOneWayWall(2.255, 0, 0.00, 1.07, h, Math.PI, 0x334155);            // Tường Nam Hốc Tủ #3
      addOneWayWall(1.72, 0, 2.25, 4.50, h, -Math.PI / 2, 0x334155);        // Tường Đông Thay Đồ + WC
      addOneWayWall(-1.72, 0, 2.25, 4.50, h, Math.PI / 2, 0x2f3e52, 0.65);  // Tường Tây Thay Đồ + WC (có cửa sổ O2)
      addOneWayWall(0.00, 0, 4.50, 3.44, h, Math.PI, 0x2b3a4f);             // Tường Nam WC-02
      addBox(1.72, 0.04, 1.06, 0.08, 2.38, 0.90, 0x78350f, 0.62);           // Cửa Chính Master O1
      addBox(-1.72, 0.85, 1.32, 0.05, 1.65, 1.45, 0x38bdf8, 0.25);          // Cửa sổ O2 Tây Bàn Phấn

      // REAL KT-2.08 Exterior Step-in: Logia 01 West (x=-2.32..-1.12, z=-3.215..0.00) + Grid B Brick Stub 600×250mm!
      addBox(-1.72, 0.01, -1.61, 1.20, 0.03, 3.22, 0x334155);
      addBox(-2.30, 0.04, -1.61, 0.05, 1.08, 3.22, 0x38bdf8, 0.30);
      addBox(-1.12, 0.04, -1.61, 0.06, 2.65, 2.56, 0x38bdf8, 0.22); // Cửa lùa kính D6 thụt vào 600mm!
      addPlantPot(-1.95, 0.05, -2.55, 0.92);
      addPlantPot(-1.95, 0.05, -0.68, 0.92);
      [-2.62, -1.61, -0.60].forEach((zp) => {
        createFixtureLight({ x: -1.72, y: h - 0.14, z: zp, circuitId: 'MC_WC_LOGIA', colorHex: cctToHex(3000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      // Mỏ tường gạch thật 600×250mm tại góc Tây–Bắc Trục B (x=-1.72..-1.12, z=0.00..0.25)
      addBox(-1.42, 0.04, 0.125, 0.60, h, 0.25, 0x64748b);

      // --- KHU NGỦ BẮC (GIỮ NGUYÊN 100% GIỮA 2 PHƯƠNG ÁN!) ---
      const bedX = 0.63; // CAD X=2480
      addBox(bedX, 0.04, -3.14, 3.20, 2.86, 0.10, 0x78350f);
      addBox(bedX, 0.04, -2.02, 2.00, 0.44, 2.15, 0x475569);
      addBox(bedX, 0.48, -2.00, 1.86, 0.12, 2.02, 0xe2e8f0);
      addBox(bedX - 0.48, 0.60, -2.76, 0.68, 0.14, 0.42, 0xf8fafc);
      addBox(bedX + 0.48, 0.60, -2.76, 0.68, 0.14, 0.42, 0xf8fafc);
      addBox(bedX, 0.61, -1.26, 1.88, 0.04, 0.48, 0xea580c);
      addBox(bedX - 1.32, 0.34, -2.92, 0.54, 0.24, 0.42, 0x451a03);
      addBox(bedX + 1.32, 0.34, -2.92, 0.54, 0.24, 0.42, 0x451a03);
      // Tủ #3 Đông trong hốc 1,07m
      addBox(2.49, 0.04, -1.01, 0.58, 2.90, 2.00, 0x78350f, 0.88);
      createCoveStrip({ x: 2.18, y: 2.38, z: -1.01, w: 0.05, d: 1.85, circuitId: 'MC_L19', colorHex: cctToHex(3000) });

      // Vành bo trơn dầm Bắc D3.8 (200mm +2.92m) + Hộp trần Ngủ 2,61×2,285m (+3.08m chuẩn KT-4.02) + 02 Cửa gió thật CĐ-16 (SAG/RAG 150×1000)
      addBox(bedX, h - 0.16, -2.94, 3.45, 0.16, 0.55, 0x475569, 0.48);
      addFourSidedCoffer(0.805, h, -1.522, 2.61, 2.285, 'MC_L14', cctToHex(3000));
      createCoveStrip({ x: -1.02, y: h - 0.14, z: -1.61, w: 0.09, d: 2.45, circuitId: 'MC_L14', colorHex: cctToHex(3000) });
      addLinearACSlot(-0.344, h, -1.310, 0.15, 1.00); // BED_SAG_W 150×1000 (CĐ-16 thật)
      addLinearACSlot(1.954, h, -1.310, 0.15, 1.00);  // BED_RAG_E 150×1000 (CĐ-16 thật)

      // ĐỦ 09 Bóng Khu Ngủ chuẩn KT-4.07 (02 CT1 thẳng SAG/RAG + 05 CT2 chữ U né 273mm + 02 CT3 Mini Φ45 — GIỐNG HỆT 100% GIỮA 4 PA!)
      [-0.344, 1.954].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.16, z: -2.815, circuitId: 'MC_SLEEP', colorHex: cctToHex(4000), watt: 8, baseTiltDeg: 15, baseYawDeg: 180, beamDeg: 24, fixtureKind: 'spot' });
      });
      [[-0.344, -2.084], [-0.344, -0.534], [0.805, -0.534], [1.954, -2.084], [1.954, -0.534]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.10, z: zp, circuitId: 'MC_SLEEP', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      [bedX - 0.075, bedX + 0.075].forEach((xp) => {
        createFixtureLight({ x: xp, y: h, z: -1.215, circuitId: 'MC_SLEEP', colorHex: cctToHex(4000), watt: 6, beamDeg: 24, cutoutMm: 45, fixtureKind: 'mini45' });
      });

      // --- TRỤC B: LIVE TOGGLE GIỮA PA 2 (VÁCH GIỮA 1,34M + 2 LỐI 750MM) ↔ PA 1C-1 (VÁCH 1,69M + 1 LỐI 1,15M) ---
      const isPA2 = !altOptionActive;
      if (isPA2) {
        // PA 2: Vách Giữa 1.340 × 450mm (x=-0.37..+0.97, tâm +0.30; z=0.00..+0.45) + 2 Lối đi 750mm!
        const vx = 0.30, vz = 0.225;
        addBox(vx, 0.04, vz, 1.34, 2.90, 0.45, 0x334155);
        // Mặt Bắc: Đá Travertine ấm + Khung tranh nghệ thuật đồng champagne + LED hắt (KHÔNG TV!)
        addBox(vx, 0.04, -0.01, 1.24, 2.88, 0.03, 0xd6d3d1, 0.85);
        addBox(vx, 1.05, -0.03, 0.96, 1.08, 0.04, 0xd97706);
        createCoveStrip({ x: vx, y: 1.62, z: -0.04, w: 1.00, d: 0.05, circuitId: 'MC_L19', colorHex: cctToHex(3000) });
        // Mặt Nam: Hốc kệ trưng bày túi xách & LED kệ (z=+0.45)
        addBox(vx, 0.88, 0.44, 1.14, 1.68, 0.14, 0x78350f, 0.90);
        [1.15, 1.58, 2.02].forEach((sy) => {
          addBox(vx, sy, 0.45, 1.12, 0.03, 0.18, 0xf1f5f9);
        });
        createCoveStrip({ x: vx, y: 2.38, z: 0.46, w: 1.08, d: 0.05, circuitId: 'MC_L19', colorHex: cctToHex(3000) });

        // Nhãn sàn 2 lối đi đối xứng 750mm
        addFloorLabel(-0.745, 0.04, 0.22, 0.68, 0.56, 'LỐI TÂY', '750mm', '#065f46', '#10b981');
        addFloorLabel(1.345, 0.04, 0.22, 0.68, 0.56, 'LỐI ĐÔNG', '750mm', '#065f46', '#10b981');

        createHeatmapPatch(-1.00, 0.05, 0.55, 0.78, 330, 'MC_L18');
        createHeatmapPatch(1.345, 0.05, 1.05, 0.78, 350, 'MC_L17');
      } else {
        // PA 1C-1 (Chốt): Vách Tủ 1.690 × 550mm từ mỏ tường gạch (x=-1.12..+0.57, tâm -0.275; z=0.00..+0.55) + 1 Lối Đông 1.150mm!
        const vx = -0.275, vz = 0.275;
        addBox(vx, 0.04, vz, 1.69, 2.90, 0.55, 0x334155);
        addBox(vx, 1.05, -0.02, 1.18, 1.15, 0.04, 0xd97706);
        createCoveStrip({ x: vx, y: 1.66, z: -0.03, w: 1.22, d: 0.05, circuitId: 'MC_L19', colorHex: cctToHex(3000) });
        createCoveStrip({ x: vx, y: 2.38, z: 0.56, w: 1.54, d: 0.05, circuitId: 'MC_L19', colorHex: cctToHex(3000) });

        addFloorLabel(1.145, 0.04, 0.28, 1.02, 0.56, 'LỐI ĐÔNG', '1.150mm', '#0c4a6e', '#38bdf8');

        createHeatmapPatch(1.13, 0.05, 0.75, 0.90, 360, 'MC_L17');
      }

      // --- KHU THAY ĐỒ: LƯỚI THẲNG 3 HÀNG × 3 TRỤC — TOÀN BỘ 17/17 LỖ ĐÈN THẠCH CAO GIỐNG HỆT 100% GIỮA PA 1C-1 & PA 2! ---
      addBox(0.00, 0.04, 1.45, 1.05, 0.74, 0.50, 0x0f172a);
      addBox(0.00, 0.78, 1.45, 1.05, 0.10, 0.50, 0x38bdf8, 0.42);
      createCoveStrip({ x: 0.00, y: 0.80, z: 1.45, w: 0.88, d: 0.34, circuitId: 'MC_L19', colorHex: cctToHex(3000) });
      addBarrisolMoonDome(0.00, h - 0.01, 1.45, 0.60, 'MC_L17', cctToHex(3500));
      addLinearACSlot(-1.195, h - 0.16, 1.295, 0.15, 0.80); // WIC_SAG_W 150×800 (CĐ-16 thật)
      addLinearACSlot(1.076, h - 0.16, 1.295, 0.15, 0.80);  // WIC_RAG_E 150×800 (CĐ-16 thật)
      createHeatmapPatch(0.00, 0.88, 1.45, 1.15, 440, 'MC_L17');

      // Hàng Bắc Y=3590 (z=+0.70 — THẲNG HÀNG NGANG & THẲNG DỌC 3 TRỤC SAG / VÒM / RAG — GIỐNG HỆT 100% PA 1C-1 & PA 2!)
      [-1.195, 0.00].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.16, z: 0.70, circuitId: 'MC_L18', colorHex: cctToHex(4000), watt: 10, baseTiltDeg: 18, baseYawDeg: 180, beamDeg: 36, fixtureKind: 'spot' });
      });
      createFixtureLight({ x: 1.076, y: h - 0.16, z: 0.70, circuitId: 'MC_L17', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      // Hàng Giữa Y=4340 (z=+1.45 — THẲNG NGANG CHÍNH TÂM VÒM Ø1200!): Bàn Phấn Tây 275mm (né SAG 176mm) ↔ Cửa O1 Đông 285mm (né RAG 285mm)
      createFixtureLight({ x: 1.435, y: h - 0.16, z: 1.45, circuitId: 'MC_L17', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      // Bàn phấn Hốc Tây 600mm (500×1950mm dọc O2) + Đèn Bàn phấn 65° Tây 275mm ngang tâm Vòm (CAD 405, 4340 -> x=-1.445, z=+1.45)
      addBox(-1.46, 0.68, 1.325, 0.50, 0.10, 1.95, 0x451a03);
      addBox(-1.69, 0.82, 1.45, 0.03, 0.92, 0.74, 0xbae6fd, 0.42);
      createFixtureLight({ x: -1.445, y: h - 0.12, z: 1.45, circuitId: 'MC_L18', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createHeatmapPatch(-1.32, 0.78, 1.45, 0.82, 370, 'MC_L18');

      // Tủ áo Nam #1 & #2 (1.180×600mm) + Cửa kính khói WC-02 kịch trần + 02 Spot 36° Tủ Nam thẳng đuôi SAG/RAG (CAD 655 & 2926, Y=4940 -> x=-1.195 & +1.076, z=+2.05)
      addBox(-1.13, 0.04, 2.64, 1.16, 2.86, 0.58, 0x78350f, 0.88);
      addBox(1.13, 0.04, 2.64, 1.16, 2.86, 0.58, 0x78350f, 0.88);
      addBox(0.00, 0.04, 2.93, 1.08, 2.86, 0.04, 0x94a3b8, 0.28); // Cửa kính khói WC-02 kịch trần
      createCoveStrip({ x: -1.13, y: 2.38, z: 2.33, w: 1.00, d: 0.05, circuitId: 'MC_L19', colorHex: cctToHex(3000) });
      createCoveStrip({ x: 1.13, y: 2.38, z: 2.33, w: 1.00, d: 0.05, circuitId: 'MC_L19', colorHex: cctToHex(3000) });
      [-1.195, 1.076].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.12, z: 2.05, circuitId: 'MC_L18', colorHex: cctToHex(4000), watt: 10, baseTiltDeg: 18, baseYawDeg: 0, beamDeg: 36, fixtureKind: 'spot' });
      });

      // --- WC-02 MASTER (04 BÓNG CHUẨN — GIỮ NGUYÊN 100%!) ---
      const wcH = 2.40;
      const wcCeil = new THREE.Mesh(
        new THREE.PlaneGeometry(3.44, 1.55),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.15, side: THREE.DoubleSide, depthWrite: false })
      );
      wcCeil.rotation.x = Math.PI / 2;
      wcCeil.position.set(0.00, wcH, 3.725);
      rootGroup.add(wcCeil);
      addBox(-1.18, 0.04, 3.75, 0.78, 0.56, 1.38, 0xe2e8f0);
      addBox(0.00, 0.04, 4.18, 1.28, 0.82, 0.50, 0x475569);
      createCoveStrip({ x: 0.00, y: 1.55, z: 4.44, w: 1.20, d: 0.05, circuitId: 'MC_WC_LOGIA', colorHex: cctToHex(4000) });
      createFixtureLight({ x: 0.00, y: wcH, z: 3.46, circuitId: 'MC_WC_LOGIA', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createFixtureLight({ x: 0.00, y: wcH, z: 3.97, circuitId: 'MC_WC_LOGIA', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createFixtureLight({ x: -1.132, y: wcH, z: 3.895, circuitId: 'MC_WC_LOGIA', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });
      createFixtureLight({ x: 1.215, y: wcH, z: 3.456, circuitId: 'MC_WC_LOGIA', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });

      createHeatmapPatch(bedX, 0.68, -2.00, 1.25, 240, 'MC_SLEEP');
      createHeatmapPatch(0.00, 0.86, 4.02, 0.85, 380, 'MC_WC_LOGIA');

      labelAnchors = [
        { pos: new THREE.Vector3(-1.42, 2.20, 0.125), text: 'Mỏ Gạch Thật 600×250mm (KT-2.08)', cls: 'amber', cams: ['iso', 'top', 'west_o2', 'bed_s'] },
        { pos: new THREE.Vector3(isPA2 ? 0.30 : -0.275, 2.55, 0.22), text: isPA2 ? 'PA 2: Vách Giữa 1,34m × 450mm (2 Lối 750mm)' : 'PA 1C-1 (Chốt): Vách 1,69m × 550mm (1 Lối 1,15m)', cls: isPA2 ? 'emerald' : 'sky' },
        { pos: new THREE.Vector3(0.00, 2.86, 0.70), text: '17/17 Lỗ Đèn Dùng Chung 100% (Lưới Thẳng 3×3: 525 · 1720 · 2796)', cls: 'emerald', cams: ['iso', 'top', 'wic_n'] },
        { pos: new THREE.Vector3(1.435, 2.86, 1.45), text: 'Đèn Cửa O1 Ngang Tâm Vòm (Đông RAG 285mm · 0% Chạm ĐH)', cls: 'sky', cams: ['iso', 'top', 'door_o1'] },
        { pos: new THREE.Vector3(0.00, 2.95, 1.45), text: 'Vòm Ø1.2m & Đảo R80 Chính Tâm (Tây 1.720)', cls: 'purple', cams: ['iso', 'top', 'wic_n', 'door_o1'] },
        { pos: new THREE.Vector3(-1.445, 1.95, 1.45), text: 'Bàn Phấn Hốc Tây 275mm Ngang Tâm Vòm · Né SAG 176mm', cls: 'emerald', cams: ['iso', 'top', 'west_o2'] }
      ];
    }

    // ==================== ZONE 10 & 11: MASTER T2 PA 3 (VÁCH TÂY) & PA 4 (VÁCH GIỮA) — XHOME COFFERED CEILING (NO DOME) ====================
    function buildZoneMasterCoffer(isPA4CenterMode = false) {
      const cfg = isPA4CenterMode ? ZONE_CONFIGS.MASTER_COFFER_CENTER : ZONE_CONFIGS.MASTER_COFFER;
      const { w, d, h } = cfg.dims;
      buildOpenGroundShell(w + 2.8, d + 2.4);

      const fillDir = new THREE.DirectionalLight(0xe0f2fe, 0.28);
      fillDir.position.set(4.5, 10, 6.5);
      rootGroup.add(fillDir);

      // Origin (0, 0) = (CAD X=1850, CAD Y=2890 Axis B North face); 1 unit = 1 m
      addBox(0.835, 0.008, -1.61, 3.91, 0.025, 3.22, 0x263445);
      addBox(0.00, 0.008, 1.475, 3.44, 0.025, 2.95, 0x1e293b);
      addBox(0.00, 0.006, 3.725, 3.44, 0.025, 1.55, 0x243447);

      // Perimeter walls 1:1 KT-2.08
      addOneWayWall(0.835, 0, -3.215, 3.91, h, 0, 0x2b3a4f);
      addOneWayWall(2.79, 0, -1.61, 3.22, h, -Math.PI / 2, 0x334155);
      addOneWayWall(2.255, 0, 0.00, 1.07, h, Math.PI, 0x334155);
      addOneWayWall(1.72, 0, 2.25, 4.50, h, -Math.PI / 2, 0x334155);
      addOneWayWall(-1.72, 0, 2.25, 4.50, h, Math.PI / 2, 0x2f3e52, 0.65);
      addOneWayWall(0.00, 0, 4.50, 3.44, h, Math.PI, 0x2b3a4f);
      addBox(1.72, 0.04, 1.06, 0.08, 2.38, 0.90, 0x78350f, 0.62);
      addBox(-1.72, 0.85, 1.32, 0.05, 1.65, 1.45, 0x38bdf8, 0.25);

      // Logia 01 West + Grid B brick stub 600x250mm
      addBox(-1.72, 0.01, -1.61, 1.20, 0.03, 3.22, 0x334155);
      addBox(-2.30, 0.04, -1.61, 0.05, 1.08, 3.22, 0x38bdf8, 0.30);
      addBox(-1.12, 0.04, -1.61, 0.06, 2.65, 2.56, 0x38bdf8, 0.22);
      addPlantPot(-1.95, 0.05, -2.55, 0.92);
      addPlantPot(-1.95, 0.05, -0.68, 0.92);
      [-2.62, -1.61, -0.60].forEach((zp) => {
        createFixtureLight({ x: -1.72, y: h - 0.14, z: zp, circuitId: 'COF_WC_LOGIA', colorHex: cctToHex(3000), watt: 9, beamDeg: 55, fixtureKind: 'opple' });
      });
      addBox(-1.42, 0.04, 0.125, 0.60, h, 0.25, 0x64748b);

      // Bedroom North (100% identical)
      const bedX = 0.63;
      addBox(bedX, 0.04, -3.14, 3.20, 2.86, 0.10, 0x78350f);
      addBox(bedX, 0.04, -2.02, 2.00, 0.44, 2.15, 0x475569);
      addBox(bedX, 0.48, -2.00, 1.86, 0.12, 2.02, 0xe2e8f0);
      addBox(bedX - 0.48, 0.60, -2.76, 0.68, 0.14, 0.42, 0xf8fafc);
      addBox(bedX + 0.48, 0.60, -2.76, 0.68, 0.14, 0.42, 0xf8fafc);
      addBox(bedX, 0.61, -1.26, 1.88, 0.04, 0.48, 0xea580c);
      addBox(bedX - 1.32, 0.34, -2.92, 0.54, 0.24, 0.42, 0x451a03);
      addBox(bedX + 1.32, 0.34, -2.92, 0.54, 0.24, 0.42, 0x451a03);
      addBox(2.49, 0.04, -1.01, 0.58, 2.90, 2.00, 0x78350f, 0.88);
      createCoveStrip({ x: 2.18, y: 2.38, z: -1.01, w: 0.05, d: 1.85, circuitId: 'COF_L19', colorHex: cctToHex(3000) });

      addBox(bedX, h - 0.16, -2.94, 3.45, 0.16, 0.55, 0x475569, 0.48);
      addFourSidedCoffer(0.805, h, -1.522, 2.61, 2.285, 'COF_L14', cctToHex(3000));
      createCoveStrip({ x: -1.02, y: h - 0.14, z: -1.61, w: 0.09, d: 2.45, circuitId: 'COF_L14', colorHex: cctToHex(3000) });
      addLinearACSlot(-0.344, h, -1.310, 0.15, 1.00);
      addLinearACSlot(1.954, h, -1.310, 0.15, 1.00);

      // ĐỦ 09 Bóng Khu Ngủ chuẩn KT-4.07 (02 CT1 thẳng SAG/RAG + 05 CT2 chữ U né 273mm + 02 CT3 Mini Φ45)
      [-0.344, 1.954].forEach((xp) => {
        createFixtureLight({ x: xp, y: h - 0.16, z: -2.815, circuitId: 'COF_SLEEP', colorHex: cctToHex(4000), watt: 8, baseTiltDeg: 15, baseYawDeg: 180, beamDeg: 24, fixtureKind: 'spot' });
      });
      [[-0.344, -2.084], [-0.344, -0.534], [0.805, -0.534], [1.954, -2.084], [1.954, -0.534]].forEach(([xp, zp]) => {
        createFixtureLight({ x: xp, y: h - 0.10, z: zp, circuitId: 'COF_SLEEP', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      });
      [bedX - 0.075, bedX + 0.075].forEach((xp) => {
        createFixtureLight({ x: xp, y: h, z: -1.215, circuitId: 'COF_SLEEP', colorHex: cctToHex(4000), watt: 6, beamDeg: 24, cutoutMm: 45, fixtureKind: 'mini45' });
      });

      // Axis B Partition:
      // - In Tab 11 (PA 4): default = Centered 1.34m (2x750mm), toggle = West 1.69m (PA 3)!
      // - In Tab 10 (PA 3): always West 1.69m, toggle = No Dome vs Compact Ø800mm Dome!
      const useCenterPartition = isPA4CenterMode ? !altOptionActive : false;
      if (useCenterPartition) {
        const vx = 0.30, vz = 0.225;
        addBox(vx, 0.04, vz, 1.34, 2.90, 0.45, 0x334155);
        addBox(vx, 0.04, -0.01, 1.24, 2.88, 0.03, 0xd6d3d1, 0.85);
        addBox(vx, 1.05, -0.03, 0.96, 1.08, 0.04, 0xd97706);
        createCoveStrip({ x: vx, y: 1.62, z: -0.04, w: 1.00, d: 0.05, circuitId: 'COF_L19', colorHex: cctToHex(3000) });
        addBox(vx, 0.88, 0.44, 1.14, 1.68, 0.14, 0x78350f, 0.90);
        [1.15, 1.58, 2.02].forEach((sy) => {
          addBox(vx, sy, 0.45, 1.12, 0.03, 0.18, 0xf1f5f9);
        });
        createCoveStrip({ x: vx, y: 2.38, z: 0.46, w: 1.08, d: 0.05, circuitId: 'COF_L19', colorHex: cctToHex(3000) });
        addFloorLabel(-0.745, 0.04, 0.22, 0.68, 0.56, 'LỐI TÂY', '750mm', '#065f46', '#10b981');
        addFloorLabel(1.345, 0.04, 0.22, 0.68, 0.56, 'LỐI ĐÔNG', '750mm', '#065f46', '#10b981');
      } else {
        const vx = -0.275, vz = 0.275;
        addBox(vx, 0.04, vz, 1.69, 2.90, 0.55, 0x334155);
        addBox(vx, 1.05, -0.02, 1.18, 1.15, 0.04, 0xd97706);
        createCoveStrip({ x: vx, y: 1.66, z: -0.03, w: 1.22, d: 0.05, circuitId: 'COF_L19', colorHex: cctToHex(3000) });
        createCoveStrip({ x: vx, y: 2.38, z: 0.56, w: 1.54, d: 0.05, circuitId: 'COF_L19', colorHex: cctToHex(3000) });
        addFloorLabel(1.145, 0.04, 0.28, 1.02, 0.56, 'LỐI ĐÔNG', '1.150mm', '#065f46', '#10b981');
      }

      // --- KHU THAY ĐỒ PA 3 & PA 4: HỘP TRẦN GIẬT CẤP NGUYÊN BẢN XHOME KT-4.02 (2.570×1.340m · +3.080m) + 06 BÓNG LƯỚI 2×3! ---
      const cxCoffer = -0.06;
      const czCoffer = 1.296;
      addBox(cxCoffer, 0.04, czCoffer, 1.05, 0.74, 0.50, 0x0f172a);
      addBox(cxCoffer, 0.78, czCoffer, 1.05, 0.10, 0.50, 0x38bdf8, 0.42);
      createCoveStrip({ x: cxCoffer, y: 0.80, z: czCoffer, w: 0.88, d: 0.34, circuitId: 'COF_L19', colorHex: cctToHex(3000) });

      addFourSidedCoffer(cxCoffer, h, czCoffer, 2.57, 1.34, 'COF_L17', cctToHex(3000));
      addLinearACSlot(-1.195, h, 1.295, 0.15, 0.80);
      addLinearACSlot(1.076, h, 1.295, 0.15, 0.80);

      const showCompactDome = !isPA4CenterMode && altOptionActive;
      if (showCompactDome) {
        addBarrisolMoonDome(cxCoffer, h - 0.01, czCoffer, 0.40, 'COF_L17', cctToHex(3500));
      }

      // EXACT XHOME 6-LIGHT 2×3 STRAIGHT GRID INSIDE COFFER (L18: 06 OSRAM 65° 10W 4K — INCLUDES WC-AXIS LIGHT!)
      [-1.195, -0.060, 1.076].forEach((xp) => {
        [0.776, 1.816].forEach((zp) => {
          createFixtureLight({ x: xp, y: h, z: zp, circuitId: 'COF_L18', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
        });
      });

      // West Vanity Desk + Glowing 4000K LED Mirror + 7th Walk-in Downlight L19 (CAD 405, 4186 -> x=-1.445, z=1.296, matching XHOME CĐ-12!)
      addBox(-1.46, 0.68, 1.325, 0.50, 0.10, 1.95, 0x451a03);
      addBox(-1.69, 0.82, 1.30, 0.03, 0.92, 0.78, 0xbae6fd, 0.46);
      createCoveStrip({ x: -1.66, y: 1.28, z: 1.30, w: 0.04, d: 0.76, circuitId: 'COF_L19', colorHex: cctToHex(4000), intensity: 0.42 });
      createFixtureLight({ x: -1.445, y: h - 0.12, z: czCoffer, circuitId: 'COF_L19', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });

      // South Wardrobes #1 & #2 + WC Glass Door
      addBox(-1.13, 0.04, 2.64, 1.16, 2.86, 0.58, 0x78350f, 0.88);
      addBox(1.13, 0.04, 2.64, 1.16, 2.86, 0.58, 0x78350f, 0.88);
      addBox(0.00, 0.04, 2.93, 1.08, 2.86, 0.04, 0x94a3b8, 0.28);
      createCoveStrip({ x: -1.13, y: 2.38, z: 2.33, w: 1.00, d: 0.05, circuitId: 'COF_L19', colorHex: cctToHex(3000) });
      createCoveStrip({ x: 1.13, y: 2.38, z: 2.33, w: 1.00, d: 0.05, circuitId: 'COF_L19', colorHex: cctToHex(3000) });

      // WC-02 Master (04 lights — 100% identical)
      const wcH = 2.40;
      const wcCeil = new THREE.Mesh(
        new THREE.PlaneGeometry(3.44, 1.55),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.15, side: THREE.DoubleSide, depthWrite: false })
      );
      wcCeil.rotation.x = Math.PI / 2;
      wcCeil.position.set(0.00, wcH, 3.725);
      rootGroup.add(wcCeil);
      addBox(-1.18, 0.04, 3.75, 0.78, 0.56, 1.38, 0xe2e8f0);
      addBox(0.00, 0.04, 4.18, 1.28, 0.82, 0.50, 0x475569);
      createCoveStrip({ x: 0.00, y: 1.55, z: 4.44, w: 1.20, d: 0.05, circuitId: 'COF_WC_LOGIA', colorHex: cctToHex(4000) });
      createFixtureLight({ x: 0.00, y: wcH, z: 3.46, circuitId: 'COF_WC_LOGIA', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createFixtureLight({ x: 0.00, y: wcH, z: 3.97, circuitId: 'COF_WC_LOGIA', colorHex: cctToHex(4000), watt: 10, beamDeg: 65, fixtureKind: 'dl65' });
      createFixtureLight({ x: -1.132, y: wcH, z: 3.895, circuitId: 'COF_WC_LOGIA', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });
      createFixtureLight({ x: 1.215, y: wcH, z: 3.456, circuitId: 'COF_WC_LOGIA', colorHex: cctToHex(4000), watt: 8, beamDeg: 36, fixtureKind: 'spot' });

      createHeatmapPatch(cxCoffer, 0.88, czCoffer, 1.15, showCompactDome ? 415 : 385, 'COF_L18');
      createHeatmapPatch(-1.35, 0.78, 1.30, 0.75, 340, 'COF_L19');
      createHeatmapPatch(0.00, 0.86, 4.02, 0.85, 380, 'COF_WC_LOGIA');

      labelAnchors = [
        { pos: new THREE.Vector3(cxCoffer, 2.98, czCoffer), text: showCompactDome ? 'PA B: Hộp XHOME + Vòm Thu Gọn Ø800 (Hở Đèn 78mm · Đủ 07 Đèn!)' : (useCenterPartition ? 'PA 4: Hộp XHOME 2570×1340 + LED L17 (0 Vòm · 20/20 Lỗ Chung PA 3!)' : 'PA 3: Hộp Giật Cấp XHOME 2570×1340 + LED L17 (Đủ 07 Thay Đồ · Tiết Kiệm 8–12 Tr!)'), cls: showCompactDome ? 'purple' : 'emerald' },
        { pos: new THREE.Vector3(useCenterPartition ? 0.30 : -0.275, 2.55, 0.22), text: useCenterPartition ? 'PA 4: Vách Giữa 1,34m × 450mm (2 Lối 750 · Hở Hộp 176mm!)' : 'PA 3: Vách Tủ 1,69m × 550mm (1 Lối 1,15m · Hở Hộp 76mm)', cls: useCenterPartition ? 'sky' : 'amber' },
        { pos: new THREE.Vector3(-0.06, 2.86, 1.816), text: 'Giữ Đủ Bóng Nam-Giữa Dọc Lối Vào WC-02 (0mm XHOME!)', cls: 'sky', cams: ['iso', 'top', 'wc_axis', 'wic_n'] },
        { pos: new THREE.Vector3(-1.58, 1.75, 1.30), text: 'Gương LED 4000K (L19) · Bỏ Bóng Trần Đỉnh Đầu!', cls: 'amber', cams: ['iso', 'top', 'west_o2'] }
      ];
    }

    // ==================== LIFECYCLE & LIVE SIMULATION ====================
    function loadZone(zoneId) {
      if (zoneId === 'TUM_WC') zoneId = 'TUM';
      if (!ZONE_CONFIGS[zoneId]) zoneId = 'T1';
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
      activePointLightCount = 0;
      circuitPointLightMap = {};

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
      else if (zoneId === 'EXT_BACKYARD') buildZoneExtBackyard();
      else if (zoneId === 'T2') buildZoneT2();
      else if (zoneId === 'T3') buildZoneT3();
      else if (zoneId === 'TUM') buildZoneTum();
      else if (zoneId === 'BED_AB') buildZoneBedAB();
      else if (zoneId === 'BED_BD') buildZoneBedBD();
      else if (zoneId === 'MASTER_CENTER') buildZoneMasterCenter();
      else if (zoneId === 'MASTER_COFFER') buildZoneMasterCoffer(false);
      else if (zoneId === 'MASTER_COFFER_CENTER') buildZoneMasterCoffer(true);
      else buildZoneWCDetail();

      applyScenePreset(cfg.scenes[0].id, false);
      renderControlPanels();
      setCameraPreset('iso');
      updateSimulationState();
    }

    function setCameraPreset(presetKey) {
      currentCamKey = presetKey || 'iso';
      const cfg = ZONE_CONFIGS[currentZoneId];
      const camPreset = cfg.cameras[currentCamKey] || cfg.cameras.iso;
      syncOrbitFromPos(camPreset.pos, camPreset.target);
      rootEl.querySelectorAll('[data-cam-preset]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-cam-preset') === currentCamKey);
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
        if (node.pointLight) node.pointLight.intensity = isOn ? node.ptIntensity : 0;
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
        if (strip.light) strip.light.intensity = isOn ? strip.intensity : 0;
      });

      heatmapMeshes.forEach(hm => {
        const cir = circuitMap[hm.circuitId];
        const isOn = cir ? cir.on : true;
        hm.mesh.visible = isOn && showHeatmap;
      });

      // Show red glare overlay ONLY when user explicitly activates the "Lỗi cũ lắp đèn giữa giường" comparison!
      if (glareWarningMesh) {
        const ct3 = circuitMap['M_SLEEP'] || circuitMap['AB_CT3'] || circuitMap['BD_CT3'];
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
      if (altOptionActive && currentZoneId === 'T1') {
        ugrText = '⚠️ LỖI CŨ: 1 BÓNG SÁT CÁNH QUẠT 101MM GÂY CHỚP!';
        ugrAlert = true;
      } else if (altOptionActive && currentZoneId === 'EXT_BACKYARD') {
        ugrText = 'PA Nâng Mái +3.72m Bằng Đáy Ban Công T2';
      } else if (altOptionActive && (currentZoneId === 'T2' || currentZoneId === 'BED_AB' || currentZoneId === 'BED_BD')) {
        ugrText = '⚠️ CHẾ ĐỘ SO SÁNH LỖI CŨ (CHÓI MẮT!)';
        ugrAlert = true;
      } else if (currentZoneId === 'MASTER_CENTER') {
        ugrText = !altOptionActive
          ? 'PA 2: Vách Giữa 1,34m · 2 Lối 750mm (Đều sáng 305 Lux lối Tây)'
          : 'PA 1C-1 (Chốt): Vách 1,69m · 1 Lối 1,15m (Che kín Tây)';
      } else if (altOptionActive && currentZoneId === 'WC_DETAIL') {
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
        if (Array.isArray(item.cams) && !item.cams.includes(currentCamKey)) return;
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
      btnToggleLabels.classList.toggle('active', showLabels);
      btnToggleLabels.addEventListener('click', () => {
        showLabels = !showLabels;
        btnToggleLabels.classList.toggle('active', showLabels);
        update3DLabels();
      });
    }

    const btnToggleAlt = rootEl.querySelector('.btn-toggle-alt-option');
    if (btnToggleAlt) {
      btnToggleAlt.addEventListener('click', () => {
        const keepCam = currentCamKey;
        altOptionActive = !altOptionActive;
        loadZone(currentZoneId);
        if (keepCam && keepCam !== 'iso') setCameraPreset(keepCam);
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
