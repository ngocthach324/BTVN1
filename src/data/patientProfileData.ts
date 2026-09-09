import type { PatientProfileData, PatientAppointmentItem } from "@/types";
import { mockDoctorPatients, mockDoctorProfile } from "@/data/doctorProfileData";

export interface PatientClinicalSummary {
  patientRecord: (typeof mockDoctorPatients)[0];
  activeTreatment: {
    serviceName: string;
    stageName: string;
    progressPercentage: number;
    currentStep: string;
    totalSteps: string;
    startDate: string;
    estimatedEndDate: string;
  };
  oralHealthScore: {
    score: number;
    status: "Rất tốt" | "Tốt" | "Cần lưu ý";
    lastHygieneCheck: string;
  };
  nextAppointment: {
    raw: string;
    daysRemaining: number;
    formattedDate: string;
    branch: string;
    statusText: string;
  };
  primaryDoctor: {
    name: string;
    title: string;
    avatarUrl: string;
    specialty: string;
  };
}

/**
 * Tìm kiếm hồ sơ y khoa điều trị & chỉ số do Bác sĩ quản lý (CRUD)
 * Dựa trên Email hoặc Số điện thoại của bệnh nhân
 */
export function getPatientClinicalData(
  email?: string,
  phone?: string
): PatientClinicalSummary | null {
  const cleanEmail = email?.trim().toLowerCase();
  const cleanPhone = phone?.replace(/\D/g, "");

  if (!cleanEmail && !cleanPhone) return null;

  // Lấy danh sách bệnh nhân từ localStorage (nếu Bác Sĩ vừa thêm/sửa ở /doctor-profile)
  let patientsList = mockDoctorPatients;
  if (typeof window !== "undefined") {
    try {
      const stored = localStorage.getItem("serene_doctor_patients");
      if (stored) {
        patientsList = JSON.parse(stored);
      }
    } catch {
      // Ignore
    }
  }

  const matched = patientsList.find((pat) => {
    const patEmail = pat.email?.trim().toLowerCase();
    const patPhone = pat.phone?.replace(/\D/g, "");

    const matchEmail = Boolean(cleanEmail && patEmail && cleanEmail === patEmail);
    const matchPhone = Boolean(cleanPhone && patPhone && cleanPhone === patPhone);

    return matchEmail || matchPhone;
  });

  if (!matched) return null;

  return {
    patientRecord: matched,
    activeTreatment: {
      serviceName: matched.service,
      stageName: matched.stage,
      progressPercentage: matched.progressPercentage,
      currentStep: matched.currentStep,
      totalSteps: matched.totalSteps,
      startDate: "15/01/2026",
      estimatedEndDate: "20/11/2026",
    },
    oralHealthScore: {
      score: matched.oralHealthScore,
      status:
        matched.oralHealthScore >= 90
          ? "Rất tốt"
          : matched.oralHealthScore >= 75
            ? "Tốt"
            : "Cần lưu ý",
      lastHygieneCheck: "10/08/2026",
    },
    nextAppointment: {
      raw: matched.nextAppointment,
      daysRemaining: 8,
      formattedDate: matched.nextAppointment || "05/09/2026 · 09:30 Sáng",
      branch: "Ghế VIP Hoàn Kiếm",
      statusText: "Đã xác nhận",
    },
    primaryDoctor: {
      name: mockDoctorProfile.fullName,
      title: mockDoctorProfile.title,
      avatarUrl: mockDoctorProfile.avatarUrl,
      specialty: mockDoctorProfile.department,
    },
  };
}

export const mockPatientProfile: PatientProfileData = {
  patientId: "SERENE-BN-2026",
  fullName: "Bệnh nhân SERENE",
  email: "patient.demo@serene.vn",
  phone: "0900 000 000",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
  membershipTier: "Standard",
  dateOfBirth: "25/06/2000",
  gender: "Nam",
  bloodType: "O+",
  address: "Hà Nội",
  allergies: ["Không có tiền sử dị ứng"],
  primaryDoctor: {
    name: "TS. BS. Nguyễn Minh Đức",
    title: "Chuyên gia Chỉnh nha & Khớp cắn",
    avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
    specialty: "Invisalign Diamond Provider",
  },
  activeTreatment: {
    serviceName: "Niềng Răng Trong Suốt Invisalign Comprehensive",
    stageName: "Giai đoạn Tinh chỉnh khớp cắn & Hoàn thiện cung cười",
    progressPercentage: 75,
    currentStep: "Khay số 18",
    totalSteps: "24 Khay",
    startDate: "15/01/2026",
    estimatedEndDate: "20/11/2026",
  },
  oralHealthScore: {
    score: 96,
    status: "Rất tốt",
    lastHygieneCheck: "10/08/2026",
  },
};

export const mockPatientAppointments: PatientAppointmentItem[] = [
  {
    id: "APT-2026-0901",
    appointmentDate: "05/09/2026",
    startTime: "09:30",
    endTime: "10:30",
    serviceName: "Niềng Răng Invisalign",
    stageName: "Tái Khám & Nhận Set Khay 19 - 22",
    purpose: "Kiểm tra độ khít sát răng cối và gắn thêm nút attachment răng 14, 24",
    branch: "SERENE Hoàn Kiếm - Hà Nội",
    roomName: "Phòng VIP 01 - Ghế Nha Khoa Kavo",
    doctor: {
      name: "TS. BS. Nguyễn Minh Đức",
      avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
      title: "Chuyên gia Chỉnh nha & Khớp cắn",
    },
    dentistNotes: "Bệnh nhân vui lòng mang theo trọn bộ khay niềng cũ số 17-18 để bác sĩ đối chiếu mức độ dịch chuyển cung răng.",
    status: "upcoming",
    statusText: "Sắp diễn ra",
    hasPrescription: false,
  },
  {
    id: "APT-2026-0925",
    appointmentDate: "25/09/2026",
    startTime: "14:00",
    endTime: "15:00",
    serviceName: "Spa Răng & Vệ Sinh Nha Chu",
    stageName: "Vệ Sinh Răng Định Kỳ Công Nghệ Sóng Siêu Âm",
    purpose: "Làm sạch mảng bám vi kẽ, đánh bóng men răng và phun khoáng Flour bảo vệ",
    branch: "SERENE Hoàn Kiếm - Hà Nội",
    roomName: "Phòng Trị Liệu Spa 03",
    doctor: {
      name: "ThS. BS. Lê Hoàng Yến",
      avatarUrl: "https://images.unsplash.com/photo-1594824813689-8d132b4f9104?auto=format&fit=crop&q=80&w=400",
      title: "Chuyên gia Nha chu & Thẩm mỹ",
    },
    dentistNotes: "Quy trình chăm sóc nhẹ nhàng êm dịu, không cần chuẩn bị trước.",
    status: "upcoming",
    statusText: "Đã lên lịch",
    hasPrescription: false,
  },
  {
    id: "APT-2026-0810",
    appointmentDate: "10/08/2026",
    startTime: "10:00",
    endTime: "11:15",
    serviceName: "Niềng Răng Invisalign",
    stageName: "Tái Khám Định Kỳ Khay Số 15-18",
    purpose: "Quét 3D iTero Lumina kiểm tra tiến trình xoay trục răng nanh hàm trên",
    branch: "SERENE Hoàn Kiếm - Hà Nội",
    roomName: "Phòng VIP 01 - Ghế Nha Khoa Kavo",
    doctor: {
      name: "TS. BS. Nguyễn Minh Đức",
      avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
      title: "Chuyên gia Chỉnh nha & Khớp cắn",
    },
    dentistNotes: "Răng đáp ứng dịch chuyển rất tốt theo đúng ClinCheck 3D. Tiếp tục đeo đủ 22h/ngày.",
    status: "completed",
    statusText: "Đã hoàn thành",
    hasPrescription: true,
  },
  {
    id: "APT-2026-0705",
    appointmentDate: "05/07/2026",
    startTime: "09:00",
    endTime: "10:00",
    serviceName: "Niềng Răng Invisalign",
    stageName: "Tái Khám Định Kỳ Khay Số 11-14",
    purpose: "Gắn nút button kéo liên hàm và mài kẽ IPR vi điểm 0.2mm tạo khoảng",
    branch: "SERENE Hoàn Kiếm - Hà Nội",
    roomName: "Phòng VIP 01 - Ghế Nha Khoa Kavo",
    doctor: {
      name: "TS. BS. Nguyễn Minh Đức",
      avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
      title: "Chuyên gia Chỉnh nha & Khớp cắn",
    },
    dentistNotes: "Đã hoàn tất mài kẽ vi điểm không ê buốt. Bệnh nhân hợp tác xuất sắc.",
    status: "completed",
    statusText: "Đã hoàn thành",
    hasPrescription: true,
  },
  {
    id: "APT-2026-0520",
    appointmentDate: "20/05/2026",
    startTime: "15:30",
    endTime: "16:45",
    serviceName: "Tẩy Trắng Răng Laser Whitening",
    stageName: "Trị Liệu Tẩy Trắng Công Nghệ Laser Light",
    purpose: "Nâng 3 tone trắng sáng tự nhiên theo bảng màu Vita 3D Master",
    branch: "SERENE Hoàn Kiếm - Hà Nội",
    roomName: "Phòng Thẩm Mỹ Nụ Cười",
    doctor: {
      name: "ThS. BS. Lê Hoàng Yến",
      avatarUrl: "https://images.unsplash.com/photo-1594824813689-8d132b4f9104?auto=format&fit=crop&q=80&w=400",
      title: "Chuyên gia Nha chu & Thẩm mỹ",
    },
    dentistNotes: "Men răng đạt độ trắng bóng tự nhiên B1. Kiêng đồ ăn có màu đậm trong 48 giờ.",
    status: "completed",
    statusText: "Đã hoàn thành",
    hasPrescription: false,
  },
];

export const mockPendingPayments = [
  {
    id: "PAY-PENDING-01",
    serviceName: "Niềng Răng Trong Suốt Invisalign Comprehensive",
    stageName: "Thanh toán Đợt 3: Nhận Set Khay 19 - 22 & Tinh chỉnh cung cười",
    doctorName: "TS. BS. Nguyễn Minh Đức",
    dueDate: "05/09/2026",
    amount: 15000000,
    discountAmount: 1500000,
    finalAmount: 13500000,
    note: "Đã áp dụng ưu đãi VIP Diamond giảm 10% cho thanh toán đúng hạn.",
  },
  {
    id: "PAY-PENDING-02",
    serviceName: "Liệu Trình Spa Răng Sóng Siêu Âm & Phủ Khoáng Enamel",
    stageName: "Gói chăm sóc định kỳ chuyên sâu tháng 9/2026",
    doctorName: "ThS. BS. Lê Hoàng Yến",
    dueDate: "25/09/2026",
    amount: 1200000,
    discountAmount: 1200000,
    finalAmount: 0,
    note: "Suất tặng miễn phí 100% dành cho Hội viên VIP Diamond điều trị niềng răng.",
  },
];

export const mockPaymentHistory = [
  {
    id: "INV-2026-0810",
    invoiceCode: "SERENE-VAT-8842",
    paymentDate: "10/08/2026",
    description: "Thanh toán Đợt 2: Nhận Set Khay Invisalign số 11 - 18",
    serviceCategory: "Chỉnh nha Invisalign",
    amount: 35000000,
    method: "VietQR (Chuyển khoản)",
    status: "success",
    statusText: "Đã thanh toán",
    hasVatInvoice: true,
  },
  {
    id: "INV-2026-0520",
    invoiceCode: "SERENE-VAT-6712",
    paymentDate: "20/05/2026",
    description: "Gói Tẩy Trắng Răng Laser Whitening Luxury",
    serviceCategory: "Thẩm mỹ nụ cười",
    amount: 4500000,
    method: "Thẻ Visa/Mastercard",
    status: "success",
    statusText: "Đã thanh toán",
    hasVatInvoice: true,
  },
  {
    id: "INV-2026-0115",
    invoiceCode: "SERENE-VAT-1093",
    paymentDate: "15/01/2026",
    description: "Thanh toán Đợt 1: Đặt cọc phác đồ ClinCheck 3D & Sản xuất khay tại Mỹ",
    serviceCategory: "Chỉnh nha Invisalign",
    amount: 30000000,
    method: "VietQR (Chuyển khoản)",
    status: "success",
    statusText: "Đã thanh toán",
    hasVatInvoice: true,
  },
];

