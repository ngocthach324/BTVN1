export interface PatientProfileData {
  patientId: string;
  fullName: string;
  email: string;
  phone: string;
  avatarUrl: string;
  membershipTier: "VIP Diamond" | "Platinum" | "Gold" | "Standard";
  dateOfBirth: string;
  gender: "Nam" | "Nữ" | "Khác";
  bloodType: string;
  address: string;
  allergies: string[];
  primaryDoctor: {
    name: string;
    title: string;
    avatarUrl: string;
    specialty: string;
  };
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
}

export interface PatientAppointmentItem {
  id: string;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  serviceName: string;
  purpose: string;
  stageName: string;
  branch: string;
  roomName: string;
  doctor: {
    name: string;
    avatarUrl: string;
    title: string;
  };
  dentistNotes?: string;
  status: "upcoming" | "completed" | "in_progress" | "cancelled";
  statusText: string;
  hasPrescription?: boolean;
}

export interface PendingPaymentItem {
  id: string;
  serviceName: string;
  stageName: string;
  doctorName: string;
  dueDate: string;
  amount: number;
  discountAmount?: number;
  finalAmount: number;
  note?: string;
}

export interface PaymentHistoryItem {
  id: string;
  invoiceCode: string;
  paymentDate: string;
  description: string;
  serviceCategory: string;
  amount: number;
  method: "VietQR (Chuyển khoản)" | "Thẻ Visa/Mastercard" | "Tiền mặt tại quầy" | "Trả góp 0%";
  status: "success" | "processing" | "refunded";
  statusText: string;
  hasVatInvoice: boolean;
}

