import { Scan, Activity, Cpu, ShieldCheck } from "lucide-react";
import type {
  ServiceCategory,
  ServiceItem,
  GalleryCategory,
  GalleryItem,
  DoctorItem,
  TestimonialItem,
  TechnologyItem,
  FaqItem,
} from "@/types";

// ─── Services Section ────────────────────────────────────────────────────────

export const serviceCategories: ServiceCategory[] = [
  { id: "all", label: "Tất Cả Dịch Vụ" },
  { id: "cosmetic", label: "Thẩm Mỹ Nụ Cười" },
  { id: "restoration", label: "Trồng Răng & Phục Hình" },
  { id: "orthodontics", label: "Chỉnh Nha - Niềng Răng" },
  { id: "general", label: "Chăm Sóc & Điều Trị" },
];

export const serviceItems: ServiceItem[] = [
  {
    id: "veneer",
    category: "cosmetic",
    title: "Dán Sứ Veneer Không Mài Nhỏ",
    subtitle: "Bảo tồn 99% răng thật với lớp sứ siêu mỏng 0.2mm",
    badge: "Xu Hướng 2026",
    badgeColor: "bg-[#EBF2ED] text-[#385A48]",
    price: "Từ 5.500.000đ / răng",
    features: [
      "Sứ thủy tinh cao cấp Emax Press & Lisi Press (Đức/Nhật)",
      "Thiết kế form răng cá nhân hóa theo tỷ lệ vàng khuôn mặt",
      "Không mài nhỏ răng, không cần lấy tủy, ăn nhai tự nhiên",
      "Bảo hành chính hãng 15 năm - trọn đời",
    ],
    tag: "Veneer Cao Cấp",
  },
  {
    id: "invisalign",
    category: "orthodontics",
    title: "Niềng Răng Trong Suốt Invisalign",
    subtitle: "Chỉnh nha vô hình thế hệ mới chuẩn Hoa Kỳ",
    badge: "Công Nghệ Mỹ",
    badgeColor: "bg-[#F7F1E8] text-[#8A6A3A]",
    price: "Từ 35.000.000đ / gói",
    features: [
      "Khay niềng SmartTrack trong suốt, tháo lắp linh hoạt",
      "Biết trước kết quả qua mô phỏng 3D ClinCheck",
      "Rút ngắn thời gian niềng 30% so với mắc cài truyền thống",
      "Hỗ trợ trả góp lãi suất 0% chỉ từ 1 triệu/tháng",
    ],
    tag: "Niềng Răng Vô Hình",
  },
  {
    id: "implant",
    category: "restoration",
    title: "Cấy Ghép Implant Kỹ Thuật Số",
    subtitle: "Khôi phục răng mất hoàn hảo trọn đời",
    badge: "Chuẩn Thụy Sĩ",
    badgeColor: "bg-[#EBF2ED] text-[#385A48]",
    price: "Từ 12.000.000đ / trụ",
    features: [
      "Trụ Straumann Thụy Sĩ & Nobel Biocare Hoa Kỳ",
      "Định vị máng hướng dẫn 3D không rạch vạt lợi, không đau",
      "Tích hợp xương nhanh chóng trong 3 - 4 tuần",
      "Bảo hành điện tử toàn cầu trọn đời",
    ],
    tag: "Trồng Răng Không Đau",
  },
  {
    id: "whitening",
    category: "cosmetic",
    title: "Tẩy Trắng Răng Laser Zoom WhiteSpeed",
    subtitle: "Bật 3 - 6 tone trắng sáng tự nhiên chỉ sau 45 phút",
    badge: "Không Ê Buốt",
    badgeColor: "bg-[#F7F1E8] text-[#8A6A3A]",
    price: "Từ 1.800.000đ / liệu trình",
    features: [
      "Công nghệ ánh sáng lạnh LED từ Philips Zoom Hoa Kỳ",
      "Bổ sung ACP tái khoáng men răng, chống ê buốt 100%",
      "Hiệu quả duy trì độ trắng sáng bền lâu từ 2 - 3 năm",
      "Tặng kèm máng ngậm & thuốc duy trì tại nhà",
    ],
    tag: "Trắng Sáng Tức Thì",
  },
  {
    id: "wisdom-tooth",
    category: "general",
    title: "Nhổ Răng Khôn Sóng Siêu Âm Piezotome",
    subtitle: "Nhẹ nhàng, êm ái, lành thương siêu tốc",
    badge: "Không Xâm Lấn",
    badgeColor: "bg-[#EBF2ED] text-[#385A48]",
    price: "Từ 1.200.000đ / răng",
    features: [
      "Sóng siêu âm cao tần bóc tách mô mềm chọn lọc",
      "Thời gian thực hiện nhanh chóng chỉ 10-15 phút",
      "Không sưng đau, không chảy máu, ăn uống bình thường sau 24h",
      "Chụp phim CT 3D chẩn đoán vị trí dây thần kinh chính xác",
    ],
    tag: "Nhổ Răng Siêu Âm",
  },
  {
    id: "general-care",
    category: "general",
    title: "Chăm Sóc & Spa Răng Miệng Toàn Diện",
    subtitle: "Lấy cao răng sóng siêu âm & đánh bóng nano",
    badge: "Gói Trải Nghiệm",
    badgeColor: "bg-[#F7F1E8] text-[#8A6A3A]",
    price: "Từ 350.000đ / buổi",
    features: [
      "Làm sạch sâu mảng bám dưới nướu không gây chảy máu",
      "Đánh bóng bằng bột ngọc trai tinh chất thảo mộc",
      "Khám tổng quát & tư vấn lộ trình chăm sóc cá nhân hóa",
      "Thư giãn với liệu pháp mùi hương & âm nhạc êm dịu",
    ],
    tag: "Dental Spa Care",
  },
];

// ─── Gallery Section ─────────────────────────────────────────────────────────

export const galleryCategories: GalleryCategory[] = [
  { id: "veneer", label: "Dán Sứ Veneer" },
  { id: "invisalign", label: "Niềng Răng Trong Suốt" },
  { id: "implant", label: "Cấy Ghép Implant" },
  { id: "space", label: "Không Gian Dental Spa" },
];

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    category: "veneer",
    title: "Phục Hình 16 Răng Sứ Veneer Emax Master",
    image: "/service_veneer.jpg",
  },
  {
    id: 2,
    category: "veneer",
    title: "Thiết Kế Nụ Cười Nữ Doanh Nhân - Dáng Tự Nhiên",
    image: "/Gemini_Generated_Image_52vs6152vs6152vs.png",
  },
  {
    id: 3,
    category: "invisalign",
    title: "Hành Trình Chỉnh Nha Khay Vô Hình 14 Tháng",
    image: "/service_invisalign.jpg",
  },
  {
    id: 4,
    category: "invisalign",
    title: "Niềng Răng Khay Trong Suốt SmartTrack",
    image: "/service_invisalign.jpg",
  },
  {
    id: 5,
    category: "implant",
    title: "Cấy Ghép Implant All-on-4 Không Đau",
    image: "/service_implant.jpg",
  },
  {
    id: 6,
    category: "implant",
    title: "Trồng Răng Đơn Lẻ Kỹ Thuật Số Định Vị 3D",
    image: "/service_implant.jpg",
  },
  {
    id: 7,
    category: "space",
    title: "Không Gian Tiếp Đón & Thư Giãn Chuẩn 5 Sao",
    image: "/login_bg.jpg",
  },
  {
    id: 8,
    category: "space",
    title: "Phòng Trị Liệu Riêng Tư VIP Dental Spa",
    image: "/service_cleaning.jpg",
  },
];

// ─── Doctor Section ───────────────────────────────────────────────────────────

export const doctors: DoctorItem[] = [
  {
    name: "ThS. BS. Nguyễn Hoàng Nam",
    role: "Giám Đốc Chuyên Môn - Chuyên Gia Implant & Phục Hình Sứ",
    education: "Thạc sĩ Răng Hàm Mặt ĐH Y Hà Nội - Tu nghiệp Chuyên sâu Bern (Thụy Sĩ)",
    stats: "Đã thực hiện hơn 6.000 ca cấy ghép Implant thành công",
    image: "/doctor_nam.jpg",
  },
  {
    name: "BS. CKI. Lê Phương Thảo",
    role: "Trưởng Khoa Thẩm Mỹ Nụ Cười & Dán Sứ Veneer",
    education: "Bác sĩ CKI ĐH Y Dược TP.HCM - Chứng chỉ Digital Smile Design (DSD) Quốc Tế",
    stats: "Kiến tạo nụ cười hoàn mỹ cho hơn 4.500 nghệ sĩ & doanh nhân",
    image: "/doctor_thao.jpg",
  },
  {
    name: "ThS. BS. Trần Minh Quân",
    role: "Trưởng Khoa Chỉnh Nha & Khay Niềng Trong Suốt",
    education: "Bác sĩ Hạng Kim Cương Invisalign (Diamond Apex) - Tu nghiệp tại Hoa Kỳ",
    stats: "Hoàn tất thành công hơn 3.200 ca niềng răng trong suốt phức tạp",
    image: "/doctor_quan.jpg",
  },
];

// ─── Testimonials Section ─────────────────────────────────────────────────────

export const testimonials: TestimonialItem[] = [
  {
    name: "Chị Minh Thư",
    age: "29 tuổi - Doanh nhân tại Hà Nội",
    service: "Dán Sứ Veneer 16 Răng Emax",
    content:
      "Trước đây mình rất sợ làm răng vì sợ đau và mài nhỏ răng thật. Nhưng đến SERENE không gian như một spa thư giãn, bác sĩ Thảo làm cực kỳ nhẹ nhàng, không hề đau buốt một chút nào. Form răng tự nhiên, ai cũng khen cười duyên hơn hẳn!",
    rating: 5,
  },
  {
    name: "Anh Hoàng Bách",
    age: "34 tuổi - Giám đốc Marketing TP.HCM",
    service: "Niềng Răng Vô Hình Invisalign",
    content:
      "Công việc đòi hỏi phải gặp gỡ đối tác liên tục nên niềng trong suốt là lựa chọn hoàn hảo. Bác sĩ lên kế hoạch ClinCheck 3D chuẩn xác, sau 14 tháng hàm răng đều tăm tắp. Dịch vụ chăm sóc sau khám rất chu đáo và tận tâm.",
    rating: 5,
  },
  {
    name: "Cô Thanh Nhàn",
    age: "56 tuổi - Hà Nội",
    service: "Cấy Ghép Implant Toàn Hàm All-on-4",
    content:
      "Cô bị mất răng lâu năm ăn uống khó khăn. Nhờ bác sĩ Nam cấy trụ Implant Thụy Sĩ công nghệ không đau, giờ cô ăn nhai ngon miệng như răng thật thời trẻ. Cảm ơn đội ngũ y bác sĩ SERENE rất nhiều!",
    rating: 5,
  },
];

// ─── Technology Section ───────────────────────────────────────────────────────

export const technologies: TechnologyItem[] = [
  {
    icon: Scan,
    title: "Máy Quét Kỹ Thuật Số iTero 5D Plus",
    origin: "Align Technology - Hoa Kỳ",
    desc: "Lấy dấu toàn hàm 3D sắc nét chỉ trong 60 giây. Tích hợp công nghệ NIRI phát hiện sâu kẽ răng sớm mà không cần tia X.",
  },
  {
    icon: Activity,
    title: "Chụp Phim 3D CT Cone Beam OP 3D Pro",
    origin: "KaVo Dental - Đức",
    desc: "Độ phân giải siêu cao liều tia X cực thấp, khảo sát chính xác mật độ xương hàm, vị trí xoang và đường đi của dây thần kinh.",
  },
  {
    icon: Cpu,
    title: "Phần Mềm Digital Smile Design (DSD)",
    origin: "Bản quyền Châu Âu",
    desc: "Mô phỏng nụ cười theo tỷ lệ vàng khuôn mặt, nhân tướng học và đường cười tự nhiên. Khách hàng trực tiếp duyệt mẫu răng trước khi làm.",
  },
  {
    icon: ShieldCheck,
    title: "Hệ Thống Vô Trùng Autoclave Class B",
    origin: "Melag - Đức",
    desc: "Quy trình hấp sấy tiệt trùng chân không khép kín 6 bước, tiêu diệt 100% vi khuẩn, virus và mầm bệnh theo tiêu chuẩn Châu Âu EN 13060.",
  },
];

// ─── FAQ Section ──────────────────────────────────────────────────────────────

export const homepageFaqs: FaqItem[] = [
  {
    q: "Dán sứ Veneer tại SERENE có phải mài nhỏ răng không? Có đau không?",
    a: "Tại SERENE, kỹ thuật dán sứ Veneer bảo tồn tối đa răng thật với độ mài siêu vi thể chỉ 0.2 - 0.5mm (hoặc không mài tùy cung răng). Toàn bộ quá trình hoàn toàn không đau, không lấy tủy, giữ nguyên vẹn cảm giác ăn nhai tự nhiên của bạn.",
  },
  {
    q: "Niềng răng trong suốt Invisalign mất bao lâu để có kết quả đẹp?",
    a: "Thời gian điều trị trung bình từ 9 đến 18 tháng tùy mức độ sai lệch khớp cắn. Điểm đặc biệt của Invisalign là bạn có thể xem trước tiến trình dịch chuyển răng và kết quả nụ cười tương lai qua phần mềm mô phỏng 3D ClinCheck ngay trong buổi khám đầu tiên.",
  },
  {
    q: "Trồng răng Implant có an toàn cho người lớn tuổi hoặc có bệnh lý nền không?",
    a: "Hoàn toàn an toàn. SERENE sử dụng trụ Straumann Thụy Sĩ có tỷ lệ tích hợp xương lên tới 99.8%. Trước khi cấy ghép, khách hàng sẽ được chụp phim CT 3D và xét nghiệm tổng quát, phẫu thuật bằng máng định vị kỹ thuật số không rạch vạt lớn, giảm thiểu tối đa chảy máu và sưng nề.",
  },
  {
    q: "Nha khoa có chính sách trả góp 0% lãi suất và bảo hiểm không?",
    a: "Có. SERENE liên kết với hơn 25 ngân hàng uy tín hỗ trợ trả góp 0% lãi suất linh hoạt trong 6 - 24 tháng cho tất cả các dịch vụ (Veneer, Niềng răng, Implant). Đồng thời hỗ trợ xuất hóa đơn VAT và bảo lãnh viện phí từ các đơn vị bảo hiểm sức khỏe.",
  },
  {
    q: "Chế độ bảo hành dịch vụ tại SERENE như thế nào?",
    a: "Mọi khách hàng làm răng sứ, Implant hoặc chỉnh nha đều được cấp thẻ bảo hành điện tử chính hãng có mã QR định danh toàn cầu. Thời gian bảo hành từ 10 năm đến trọn đời tùy theo dòng vật liệu.",
  },
];
