-- ==============================================================================
-- SERENE DENTAL SPA - DATABASE SCHEMA (CHÍNH THỨC & NÂNG CAO)
-- Hỗ trợ phân quyền Bệnh nhân / Admin / Bác sĩ, Đặt lịch online, Lịch tái khám điều trị, và Hồ sơ bệnh án
-- ==============================================================================

-- 1. TẠO BẢNG HỒ SƠ BỆNH NHÂN & NGƯỜI DÙNG (public.profiles)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  role TEXT DEFAULT 'patient' CHECK (role IN ('patient', 'doctor', 'admin')),
  date_of_birth DATE,
  gender TEXT CHECK (gender IN ('male', 'female', 'other')),
  address TEXT,
  medical_history TEXT, -- Tiền sử bệnh lý (dị ứng thuốc tê, tim mạch, máu khó đông...)
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index tìm kiếm nhanh theo Email, SĐT, Tên
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles (email);
CREATE INDEX IF NOT EXISTS idx_profiles_phone ON public.profiles (phone);
CREATE INDEX IF NOT EXISTS idx_profiles_full_name ON public.profiles (full_name);


-- 2. TẠO TRIGGER TỰ ĐỘNG ĐỒNG BỘ TỪ AUTH.USERS SANG PUBLIC.PROFILES
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, phone, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', SPLIT_PART(NEW.email, '@', 1)),
    NEW.phone,
    'patient'
  )
  ON CONFLICT (id) DO UPDATE SET
    email = EXCLUDED.email,
    full_name = COALESCE(EXCLUDED.full_name, profiles.full_name),
    updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2.1. TRIGGER TỰ ĐỘNG XÓA TÀI KHOẢN TRONG AUTH.USERS KHI XÓA Ở PUBLIC.PROFILES
CREATE OR REPLACE FUNCTION public.handle_delete_profile()
RETURNS TRIGGER AS $$
BEGIN
  DELETE FROM auth.users WHERE id = OLD.id;
  RETURN OLD;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_profile_deleted ON public.profiles;
CREATE TRIGGER on_profile_deleted
  AFTER DELETE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_delete_profile();


-- 3. TẠO BẢNG TIẾP NHẬN ĐẶT LỊCH ONLINE TỪ WEB (public.bookings) - Form 1
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  doctor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  service TEXT NOT NULL,
  branch TEXT NOT NULL,
  preferred_date TEXT,
  preferred_time TEXT,
  notes TEXT,
  doctor_diagnosis TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_bookings_user_id ON public.bookings (user_id);
CREATE INDEX IF NOT EXISTS idx_bookings_phone ON public.bookings (phone);


-- 4. TẠO BẢNG NHẬN MÃ ƯU ĐÃI & GIỮ CHỖ (public.voucher_claims) - Form 2
CREATE TABLE IF NOT EXISTS public.voucher_claims (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  voucher_package TEXT NOT NULL,
  voucher_code TEXT NOT NULL,
  branch TEXT NOT NULL,
  status TEXT DEFAULT 'claimed' CHECK (status IN ('claimed', 'used', 'expired')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_voucher_claims_phone ON public.voucher_claims (phone);
CREATE INDEX IF NOT EXISTS idx_voucher_claims_code ON public.voucher_claims (voucher_code);


-- 5. TẠO BẢNG LỊCH HẸN TÁI KHÁM & ĐIỀU TRỊ CHUYÊN SÂU (public.appointments)
-- Dành cho bệnh nhân đang theo phác đồ điều trị (Niềng răng, Trồng Implant, Làm Sứ...)
CREATE TABLE IF NOT EXISTS public.appointments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL, -- Bệnh nhân
  doctor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,          -- Bác sĩ phụ trách
  branch TEXT NOT NULL,                                                     -- Cơ sở khám
  appointment_date DATE NOT NULL,                                           -- Ngày hẹn tái khám
  start_time TEXT NOT NULL,                                                 -- Giờ hẹn (VD: '09:30')
  end_time TEXT,                                                            -- Giờ dự kiến xong (VD: '10:30')
  appointment_type TEXT DEFAULT 'follow_up' CHECK (
    appointment_type IN ('initial_exam', 'follow_up', 'procedure', 'emergency', 'routine_checkup')
  ),
  purpose TEXT NOT NULL,                                                    -- Mục đích: VD: 'Tái khám niềng răng khay số 8', 'Gắn mão sứ Emax'
  dentist_notes TEXT,                                                       -- Lời dặn của bác sĩ (VD: 'Nhịn ăn sáng', 'Mang theo khay cũ')
  status TEXT DEFAULT 'scheduled' CHECK (
    status IN ('scheduled', 'confirmed', 'in_progress', 'completed', 'cancelled', 'no_show')
  ),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_appointments_patient ON public.appointments (patient_id);
CREATE INDEX IF NOT EXISTS idx_appointments_doctor ON public.appointments (doctor_id);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON public.appointments (appointment_date);


-- 6. TẠO BẢNG HỒ SƠ BỆNH ÁN & HÌNH ẢNH TRƯỚC / SAU ĐIỀU TRỊ (public.treatment_records)
CREATE TABLE IF NOT EXISTS public.treatment_records (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  doctor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  appointment_id UUID REFERENCES public.appointments(id) ON DELETE SET NULL,
  service_type TEXT NOT NULL, -- Niềng răng Invisalign, Dán sứ Veneer, Cấy ghép Implant...
  stage_name TEXT NOT NULL,   -- Giai đoạn: 'Bắt đầu điều trị', 'Khay niềng số 5', 'Hoàn tất nụ cười'...
  before_image_url TEXT,      -- Link ảnh nụ cười TRƯỚC điều trị
  after_image_url TEXT,       -- Link ảnh nụ cười SAU điều trị
  clinical_notes TEXT,        -- Ghi chú phác đồ y khoa của bác sĩ
  treatment_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_treatment_records_patient ON public.treatment_records (patient_id);


-- 7. HÀM KIỂM TRA QUYỀN ADMIN / BÁC SĨ (HELPER FUNCTION)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('admin', 'doctor')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;


-- 8. THIẾT LẬP BẢO MẬT PHÂN QUYỀN CẤP HÀNG (ROW LEVEL SECURITY - RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.voucher_claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.treatment_records ENABLE ROW LEVEL SECURITY;

-- 8.1. Bảng PROFILES:
DROP POLICY IF EXISTS "Users view own profile or Admins view all" ON public.profiles;
CREATE POLICY "Users view own profile or Admins view all"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin());

DROP POLICY IF EXISTS "Users or Admins insert profiles" ON public.profiles;
CREATE POLICY "Users or Admins insert profiles"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id OR public.is_admin());

DROP POLICY IF EXISTS "Users or Admins update profiles" ON public.profiles;
CREATE POLICY "Users or Admins update profiles"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id OR public.is_admin());

-- 8.2. Bảng BOOKINGS:
DROP POLICY IF EXISTS "Anyone insert booking" ON public.bookings;
CREATE POLICY "Anyone insert booking"
  ON public.bookings FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Users view own bookings or Admins view all" ON public.bookings;
CREATE POLICY "Users view own bookings or Admins view all"
  ON public.bookings FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins update bookings" ON public.bookings;
CREATE POLICY "Admins update bookings"
  ON public.bookings FOR UPDATE
  USING (public.is_admin());

-- 8.3. Bảng VOUCHER_CLAIMS:
DROP POLICY IF EXISTS "Anyone insert voucher claim" ON public.voucher_claims;
CREATE POLICY "Anyone insert voucher claim"
  ON public.voucher_claims FOR INSERT
  WITH CHECK (true);

DROP POLICY IF EXISTS "Users view own vouchers or Admins view all" ON public.voucher_claims;
CREATE POLICY "Users view own vouchers or Admins view all"
  ON public.voucher_claims FOR SELECT
  USING (auth.uid() = user_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins update voucher claims" ON public.voucher_claims;
CREATE POLICY "Admins update voucher claims"
  ON public.voucher_claims FOR UPDATE
  USING (public.is_admin());

-- 8.4. Bảng APPOINTMENTS (Lịch Tái Khám):
DROP POLICY IF EXISTS "Patients view own appointments or Admins view all" ON public.appointments;
CREATE POLICY "Patients view own appointments or Admins view all"
  ON public.appointments FOR SELECT
  USING (auth.uid() = patient_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage all appointments" ON public.appointments;
CREATE POLICY "Admins manage all appointments"
  ON public.appointments FOR ALL
  USING (public.is_admin());

-- 8.5. Bảng TREATMENT_RECORDS (Ảnh Trước/Sau & Bệnh án):
DROP POLICY IF EXISTS "Patients view own treatment records or Admins view all" ON public.treatment_records;
CREATE POLICY "Patients view own treatment records or Admins view all"
  ON public.treatment_records FOR SELECT
  USING (auth.uid() = patient_id OR public.is_admin());

DROP POLICY IF EXISTS "Admins manage treatment records" ON public.treatment_records;
CREATE POLICY "Admins manage treatment records"
  ON public.treatment_records FOR ALL
  USING (public.is_admin());
