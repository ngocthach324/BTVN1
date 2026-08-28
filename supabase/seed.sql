-- ==============================================================================
-- SERENE DENTAL SPA - SEED DATA MẪU
-- ==============================================================================

-- Thêm một số lịch hẹn khám mẫu để test giao diện
INSERT INTO public.bookings (full_name, phone, service, branch, preferred_date, preferred_time, notes, status)
VALUES
  (
    'Trần Thu Hà',
    '0912345678',
    'Dán Sứ Veneer Không Mài',
    'SERENE Flagship Hoàn Kiếm, Hà Nội',
    '2026-09-05',
    '09:30',
    'Tư vấn dán sứ 16 răng hàm trên',
    'confirmed'
  ),
  (
    'Lê Hoàng Long',
    '0987654321',
    'Niềng Răng Trong Suốt Invisalign',
    'SERENE Premium Quận 1, TP.HCM',
    '2026-09-08',
    '14:00',
    'Khám tổng quát và quét 3D iTero',
    'pending'
  ),
  (
    'Nguyễn Văn Nam',
    '0901234567',
    'Tẩy Trắng Răng Laser Zoom WhiteSpeed',
    'SERENE Garden Villa Thảo Điền, TP.HCM',
    '2026-09-10',
    '16:30',
    'Tẩy trắng răng trước đám cưới',
    'completed'
  );
