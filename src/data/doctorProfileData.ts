export interface DoctorProfileData {
  doctorId: string;
  fullName: string;
  email: string;
  phone: string;
  avatarUrl: string;
  title: string;
  department: string;
  licenseNumber: string;
  experienceYears: number;
  branch: string;
  room: string;
  education: string;
  stats: {
    todayAppointments: number;
    completedToday: number;
    waitingToday: number;
    monthPatients: number;
    satisfactionRate: number;
    activeTreatmentPlans: number;
  };
  philosophy: string;
}

export interface DoctorAppointmentItem {
  id: string;
  patientName: string;
  patientCode: string;
  patientPhone: string;
  patientGender: "Nam" | "Nữ" | "Khác";
  patientAge: string;
  appointmentDate: string;
  startTime: string;
  endTime: string;
  serviceName: string;
  stageName: string;
  purpose: string;
  branch: string;
  roomName: string;
  status: "scheduled" | "in_progress" | "completed" | "cancelled";
  statusText: string;
  clinicalNotes?: string;
  prescription?: string;
  medicalAlert?: string;
}

export interface DoctorPatientRecord {
  id: string;
  patientCode: string;
  fullName: string;
  phone: string;
  email: string;
  gender: "Nam" | "Nữ";
  dateOfBirth: string;
  service: string;
  stage: string;
  progressPercentage: number;
  currentStep: string;
  totalSteps: string;
  nextAppointment: string;
  oralHealthScore: number;
  status: "active" | "completed" | "paused";
  statusText: string;
  medicalHistory: string;
  diagnosis: string;
}

export interface DoctorTreatmentPlan {
  id: string;
  planCode: string;
  patientName: string;
  patientCode: string;
  serviceType: string;
  createdDate: string;
  targetEndDate: string;
  totalSteps: number;
  currentStep: number;
  status: "active" | "draft" | "completed";
  statusText: string;
  clinCheckUrl?: string;
  treatmentGoals: string[];
  materialsUsed: string;
  specialistNotes: string;
}

export const mockDoctorProfile: DoctorProfileData = {
  doctorId: "SERENE-DR-001",
  fullName: "TS. BS. Nguyễn Minh Đức",
  email: "duc.nguyen@serene.vn",
  phone: "0912 888 666",
  avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400",
  title: "Tiến sĩ - Bác sĩ Chuyên khoa II",
  department: "Khoa Phục Hình Thẩm Mỹ & Chỉnh Nha",
  licenseNumber: "018924/BYT-CCHN",
  experienceYears: 18,
  branch: "SERENE Hoàn Kiếm - 12B Tràng Tiền, Hà Nội",
  room: "Phòng Trị Liệu VIP 01",
  education: "Tiến sĩ Y khoa ĐH Y Dược • Tu nghiệp Chuyên sâu Chỉnh nha & Implant tại Thụy Sĩ (Bern University)",
  stats: {
    todayAppointments: 8,
    completedToday: 3,
    waitingToday: 5,
    monthPatients: 142,
    satisfactionRate: 99.8,
    activeTreatmentPlans: 38,
  },
  philosophy: "Mỗi nụ cười là một kiệt tác độc bản. Y học chính xác và bảo tồn tự nhiên là thước đo cao nhất của người thầy thuốc.",
};

export const mockDoctorAppointments: DoctorAppointmentItem[] = [
  {
    id: "APT-DOC-101",
    patientName: "Nguyễn Ngọc Thạch",
    patientCode: "SERENE-BN-2026",
    patientPhone: "0988 250 606",
    patientGender: "Nam",
    patientAge: "26 tuổi",
    appointmentDate: "28/08/2026 (Hôm nay)",
    startTime: "09:30",
    endTime: "10:30",
    serviceName: "Niềng Răng Invisalign Comprehensive",
    stageName: "Tái khám & Giao set khay 18-20",
    purpose: "Kiểm tra độ bám khít răng cối, gắn nút attachment răng 14, 24 và đánh giá tiến độ",
    branch: "SERENE Hoàn Kiếm",
    roomName: "Phòng VIP 01",
    status: "in_progress",
    statusText: "Đang khám",
    clinicalNotes: "Cung răng đáp ứng tịnh tiến rất tốt. Răng nanh hàm trên đã xoay trục 85%. Không có viêm nướu.",
    prescription: "Gel bôi kháng ê buốt GC Tooth Mousse, Nước súc miệng Kin Gingival 250ml",
    medicalAlert: "Không dị ứng thuốc tê, nhạy cảm nhẹ với lạnh",
  },
  {
    id: "APT-DOC-102",
    patientName: "Trần Mai Phương",
    patientCode: "SERENE-BN-1892",
    patientPhone: "0915 234 567",
    patientGender: "Nữ",
    patientAge: "29 tuổi",
    appointmentDate: "28/08/2026 (Hôm nay)",
    startTime: "11:00",
    endTime: "12:00",
    serviceName: "Dán Sứ Veneer Emax Master",
    stageName: "Thử Dáng Răng Mockup 3D Trực Tiếp",
    purpose: "Gắn thử dáng răng tạm theo tỷ lệ vàng nhân trắc học và lấy ý kiến khách hàng",
    branch: "SERENE Hoàn Kiếm",
    roomName: "Phòng VIP 01",
    status: "scheduled",
    statusText: "Chờ khám",
    clinicalNotes: "Chuẩn bị mẫu sáp Wax-up 6 răng cửa hàm trên (13-23). Đã scan 3D iTero ngày 20/08.",
    medicalAlert: "Cơ địa nhạy cảm nhẹ",
  },
  {
    id: "APT-DOC-103",
    patientName: "Lê Hoàng Long",
    patientCode: "SERENE-BN-1450",
    patientPhone: "0978 999 888",
    patientGender: "Nam",
    patientAge: "42 tuổi",
    appointmentDate: "28/08/2026 (Hôm nay)",
    startTime: "14:00",
    endTime: "15:00",
    serviceName: "Cấy Ghép Implant Straumann Thụy Sĩ",
    stageName: "Cắt chỉ & Chụp phim CT kiểm tra tích hợp xương",
    purpose: "Kiểm tra độ lành thương mô mềm vị trí răng 36 và chụp phim khảo sát mật độ xương",
    branch: "SERENE Hoàn Kiếm",
    roomName: "Phòng Phẫu Thuật Vô Trùng 02",
    status: "scheduled",
    statusText: "Chờ khám",
    clinicalNotes: "Cấy trụ ngày 14/08 bằng máng 3D Safe Guide. Vết mổ liền thương tốt, không sưng đau.",
  },
  {
    id: "APT-DOC-104",
    patientName: "Phạm Thu Hương",
    patientCode: "SERENE-BN-2105",
    patientPhone: "0904 123 789",
    patientGender: "Nữ",
    patientAge: "24 tuổi",
    appointmentDate: "28/08/2026 (Hôm nay)",
    startTime: "15:30",
    endTime: "16:30",
    serviceName: "Tạo Hình Nướu Vi Phẫu Laser",
    stageName: "Tái khám sau 14 ngày làm thủ thuật",
    purpose: "Đánh giá độ đều đặn viền nướu cười hở lợi và mức độ ổn định sinh học",
    branch: "SERENE Hoàn Kiếm",
    roomName: "Phòng VIP 01",
    status: "scheduled",
    statusText: "Chờ khám",
    clinicalNotes: "Viền nướu lành sẹo sinh học tuyệt đẹp, cung cười duyên dáng đạt tỷ lệ vàng.",
  },
  {
    id: "APT-DOC-105",
    patientName: "Đỗ Đăng Khoa",
    patientCode: "SERENE-BN-0988",
    patientPhone: "0983 555 666",
    patientGender: "Nam",
    patientAge: "35 tuổi",
    appointmentDate: "28/08/2026 (Hôm nay)",
    startTime: "08:30",
    endTime: "09:15",
    serviceName: "Khám Tổng Quát & Lập Phác Đồ Veneer",
    stageName: "Khám Ban Đầu & Chụp Phim 3D",
    purpose: "Thăm khám tình trạng răng thưa kẽ và tư vấn dán sứ 8 răng hàm trên",
    branch: "SERENE Hoàn Kiếm",
    roomName: "Phòng VIP 01",
    status: "completed",
    statusText: "Đã hoàn thành",
    clinicalNotes: "Đã scan 3D iTero và gửi dữ liệu sang Labo thiết kế Smile Design.",
  },
];

export const mockDoctorPatients: DoctorPatientRecord[] = [
  {
    id: "PAT-01",
    patientCode: "SERENE-BN-2026",
    fullName: "Nguyễn Ngọc Thạch",
    phone: "0988 250 606",
    email: "boicoc25062006@gmail.com",
    gender: "Nam",
    dateOfBirth: "25/06/2000",
    service: "Niềng Răng Invisalign Comprehensive",
    stage: "Tinh chỉnh khớp cắn & Hoàn thiện cung cười",
    progressPercentage: 75,
    currentStep: "Khay số 18",
    totalSteps: "24 Khay",
    nextAppointment: "05/09/2026 (09:30)",
    oralHealthScore: 96,
    status: "active",
    statusText: "Đang điều trị",
    medicalHistory: "Không có tiền sử dị ứng thuốc tê, nhạy cảm nhẹ với lạnh",
    diagnosis: "Khớp cắn loại I, chen chúc nhẹ hàm dưới, răng nanh hàm trên hơi xoay trục.",
  },
  {
    id: "PAT-02",
    patientCode: "SERENE-BN-1892",
    fullName: "Trần Mai Phương",
    phone: "0915 234 567",
    email: "maiphuong.tran@gmail.com",
    gender: "Nữ",
    dateOfBirth: "12/03/1997",
    service: "Dán Sứ Veneer Emax Master",
    stage: "Thử Mockup 3D & Lấy dấu sau cùng",
    progressPercentage: 50,
    currentStep: "Buổi 2",
    totalSteps: "3 Buổi",
    nextAppointment: "28/08/2026 (11:00)",
    oralHealthScore: 92,
    status: "active",
    statusText: "Đang điều trị",
    medicalHistory: "Không dị ứng thuốc, men răng nhiễm Tetracycline độ 2",
    diagnosis: "Răng sẫm màu không đều, khe thưa 1.5mm giữa hai răng cửa chính.",
  },
  {
    id: "PAT-03",
    patientCode: "SERENE-BN-1450",
    fullName: "Lê Hoàng Long",
    phone: "0978 999 888",
    email: "long.le@vinafinance.vn",
    gender: "Nam",
    dateOfBirth: "18/11/1984",
    service: "Cấy Ghép Implant Straumann Thụy Sĩ",
    stage: "Chờ tích hợp xương hàm (Tuần thứ 2)",
    progressPercentage: 40,
    currentStep: "Giai đoạn 1",
    totalSteps: "3 Giai đoạn",
    nextAppointment: "28/08/2026 (14:00)",
    oralHealthScore: 88,
    status: "active",
    statusText: "Đang điều trị",
    medicalHistory: "Huyết áp ổn định, không hút thuốc lá",
    diagnosis: "Mất răng cối 36 lâu năm, tiêu xương nhẹ, đã cấy trụ Straumann SLA Active.",
  },
  {
    id: "PAT-04",
    patientCode: "SERENE-BN-2105",
    fullName: "Phạm Thu Hương",
    phone: "0904 123 789",
    email: "thuhuong.pham@gmail.com",
    gender: "Nữ",
    dateOfBirth: "05/09/2002",
    service: "Tạo Hình Nướu Vi Phẫu Laser",
    stage: "Theo dõi ổn định mô mềm sau thủ thuật",
    progressPercentage: 90,
    currentStep: "Hoàn tất",
    totalSteps: "Hoàn tất",
    nextAppointment: "28/08/2026 (15:30)",
    oralHealthScore: 98,
    status: "active",
    statusText: "Gần hoàn tất",
    medicalHistory: "Sức khỏe toàn thân tốt",
    diagnosis: "Cười hở lợi do thân răng ngắn giải phẫu, đã tạo hình vi phẫu Laser 2mm.",
  },
];

export const mockDoctorTreatmentPlans: DoctorTreatmentPlan[] = [
  {
    id: "PLAN-01",
    planCode: "PLAN-2026-INV-088",
    patientName: "Nguyễn Ngọc Thạch",
    patientCode: "SERENE-BN-2026",
    serviceType: "Niềng Răng Invisalign Comprehensive",
    createdDate: "15/01/2026",
    targetEndDate: "20/11/2026",
    totalSteps: 24,
    currentStep: 18,
    status: "active",
    statusText: "Đang thực hiện (75%)",
    clinCheckUrl: "https://clincheck.invisalign.com/view/SERENE-2026-088",
    treatmentGoals: [
      "Giải quyết xoay trục răng nanh 13, 23",
      "Đóng kín hoàn toàn khe thưa hàm trên",
      "Tái lập tương quan khớp cắn lồng múi tối ưu loại I",
      "Đạt độ cắn chìa 2mm và cắn phủ 2mm hoàn hảo",
    ],
    materialsUsed: "Khay niềng SmartTrack cao cấp của Align Technology (Mỹ) + Nút attachment vi điểm",
    specialistNotes: "Bệnh nhân tuân thủ đeo khay 22h/ngày rất tốt. Dự kiến hoàn thành đúng hạn hoặc sớm hơn 2 tuần.",
  },
  {
    id: "PLAN-02",
    planCode: "PLAN-2026-VEN-042",
    patientName: "Trần Mai Phương",
    patientCode: "SERENE-BN-1892",
    serviceType: "Dán Sứ Veneer Emax Master",
    createdDate: "20/08/2026",
    targetEndDate: "05/09/2026",
    totalSteps: 3,
    currentStep: 2,
    status: "active",
    statusText: "Đang chế tác Labo (50%)",
    treatmentGoals: [
      "Dán sứ 6 răng cửa trên (13-23) che màu men nhiễm Tetracycline",
      "Thiết kế form răng Oval tự nhiên mềm mại, nữ tính",
      "Độ dày mặt sứ 0.3mm bảo tồn 100% tủy răng",
    ],
    materialsUsed: "Sứ thủy tinh Emax Press (Ivoclar Vivadent - Đức) tông màu OM2 siêu trong",
    specialistNotes: "Đã duyệt mẫu Mockup với bệnh nhân. Labo đang tiến hành đắp lớp sứ thủ công tinh xảo.",
  },
  {
    id: "PLAN-03",
    planCode: "PLAN-2026-IMP-019",
    patientName: "Lê Hoàng Long",
    patientCode: "SERENE-BN-1450",
    serviceType: "Cấy Ghép Implant Straumann",
    createdDate: "10/08/2026",
    targetEndDate: "15/10/2026",
    totalSteps: 3,
    currentStep: 1,
    status: "active",
    statusText: "Chờ lành thương xương (40%)",
    treatmentGoals: [
      "Đặt trụ Implant Straumann SLA Active 4.1x10mm vị trí 36",
      "Tái tạo lực nhai sinh học 100% không làm xô lệch các răng kế cận",
      "Phục hình mão toàn sứ Zirconia nguyên khối trên trụ Abutment",
    ],
    materialsUsed: "Trụ Implant Straumann SLA Active (Thụy Sĩ) + Mão sứ Zirconia Cercon HT",
    specialistNotes: "Đã cấy trụ thành công bằng máng dẫn 3D Safe Guide. ISQ đạt 78 tại thời điểm đặt.",
  },
];
