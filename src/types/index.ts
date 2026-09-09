export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  success: boolean;
}

/** Kết quả trả về từ AuthService (Đăng nhập / Đăng ký / Xác thực OTP) */
export interface AuthResult {
  success: boolean;
  error?: string;
  message?: string;
  requiresOtp?: boolean;
  user?: {
    id: string;
    email?: string;
    fullName?: string;
    role?: "patient" | "doctor" | "admin";
  };
}

/** Hồ sơ bệnh nhân / Bác sĩ / Admin trong cơ sở dữ liệu */
export interface UserProfile {
  id: string;
  email?: string;
  fullName?: string;
  phone?: string;
  avatarUrl?: string;
  role?: "patient" | "doctor" | "admin";
  dateOfBirth?: string;
  gender?: "male" | "female" | "other";
  address?: string;
  medicalHistory?: string;
  createdAt?: string;
  updatedAt?: string;
}

/** Bản ghi đăng ký khám / tư vấn online từ website (Form 1) */
export interface BookingRecord {
  id?: string;
  userId?: string;
  doctorId?: string;
  fullName: string;
  phone: string;
  email?: string;
  service: string;
  branch: string;
  preferredDate?: string;
  preferredTime?: string;
  notes?: string;
  doctorDiagnosis?: string;
  status?: "pending" | "confirmed" | "completed" | "cancelled";
  createdAt?: string;
  updatedAt?: string;
}

/** Bản ghi nhận mã ưu đãi & giữ chỗ từ website (Form 2) */
export interface VoucherClaimRecord {
  id?: string;
  userId?: string;
  fullName: string;
  phone: string;
  voucherPackage: string;
  voucherCode: string;
  branch: string;
  status?: "claimed" | "used" | "expired";
  createdAt?: string;
  updatedAt?: string;
}

/** Bản ghi lịch hẹn tái khám & điều trị chuyên sâu của bệnh nhân */
export interface AppointmentRecord {
  id: string;
  patientId: string;
  doctorId?: string;
  branch: string;
  appointmentDate: string;
  startTime: string;
  endTime?: string;
  appointmentType?: "initial_exam" | "follow_up" | "procedure" | "emergency" | "routine_checkup";
  purpose: string;
  dentistNotes?: string;
  status?: "scheduled" | "confirmed" | "in_progress" | "completed" | "cancelled" | "no_show";
  createdAt?: string;
  updatedAt?: string;
}

/** Hồ sơ bệnh án & Hình ảnh Trước / Sau điều trị (Veneer, Niềng răng, Implant...) */
export interface TreatmentRecord {
  id: string;
  patientId: string;
  doctorId?: string;
  appointmentId?: string;
  serviceType: string;
  stageName: string;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  clinicalNotes?: string;
  treatmentDate?: string;
  createdAt?: string;
  updatedAt?: string;
}

export * from "./service";
export * from "./homepage";
export * from "./patient";