import { ServiceDetail } from "@/types";

export const servicesData: Record<string, ServiceDetail> = {
  veneer: {
    id: "veneer",
    slug: "veneer",
    category: "Nha Khoa Thẩm Mỹ",
    title: "Dán Sứ Veneer Thẩm Mỹ Không Mài",
    subtitle: "Bảo tồn 100% răng gốc, nụ cười chuẩn tỷ lệ vàng",
    heroTagline: "Đỉnh Cao Nghệ Thuật Tạo Hình Nụ Cười Bảo Tồn Răng Thật",
    shortDesc:
      "Ứng dụng mặt dán sứ siêu mỏng chỉ 0.2mm từ vật liệu Emax/Lisi cao cấp của Đức và Thụy Sĩ. Thiết kế dáng răng độc bản theo phong cách nhân trắc học khuôn mặt.",
    fullDesc:
      "Dán sứ Veneer không mài tại SERENE Dental Spa là giải pháp thẩm mỹ nụ cười cao cấp bậc nhất hiện nay. Khác với phương pháp bọc răng sứ truyền thống phải mài nhỏ thân răng, kỹ thuật dán sứ Veneer siêu mỏng chỉ xử lý mịn bề mặt men răng từ 0.2mm - 0.5mm, bảo tồn trọn vẹn tủy răng và mô răng thật, loại bỏ hoàn toàn nguy cơ ê buốt hay nhạy cảm.",
    duration: "2 - 3 buổi hẹn (Cách nhau 3 - 5 ngày)",
    warranty: "Bảo hành chính hãng 15 năm",
    heroImage: "/service_veneer.jpg",
    pricingTab: "veneer",
    galleryImages: [
      {
        url: "/service_veneer.jpg",
        title: "Nụ Cười Tự Nhiên Hoàn Mỹ",
        desc: "Dáng răng tự nhiên tiệp màu da và phong thái khuôn mặt của khách hàng.",
      },
      {
        url: "/service_gum.jpg",
        title: "Thiết Kế Nụ Cười Smile Design 3D",
        desc: "Mô phỏng trước kết quả nụ cười chính xác đến từng micromet trước khi chế tác.",
      },
      {
        url: "/service_cleaning.jpg",
        title: "Quy Trình Chuẩn Y Khoa Vô Trùng",
        desc: "Thao tác nhẹ nhàng, êm dịu trong không gian thư giãn tinh dầu thảo mộc.",
      },
    ],
    keyBenefits: [
      {
        title: "Bảo Tồn 100% Răng Thật",
        desc: "Chỉ xử lý vi điểm lớp men ngoài từ 0.2mm, không xâm lấn tủy răng, không gây ê buốt.",
        iconName: "ShieldCheck",
      },
      {
        title: "Độ Thấu Quang Tự Nhiên Như Thật",
        desc: "Sứ thủy tinh Emax Press cao cấp của Đức cho độ bóng, vân mây và độ trong suốt hoàn hảo.",
        iconName: "Sparkles",
      },
      {
        title: "Độ Bền Chịu Lực Trên 500 MPa",
        desc: "Độ cứng gấp 4 lần men răng tự nhiên, ăn nhai thoải mái không lo nứt vỡ hay sứt mẻ.",
        iconName: "Award",
      },
      {
        title: "Không Bám Màu Thực Phẩm",
        desc: "Bề mặt sứ tráng men nano bóng mịn chống bám màu cà phê, trà hay nước ngọt vĩnh viễn.",
        iconName: "CheckCircle2",
      },
    ],
    clinicalSteps: [
      {
        step: 1,
        title: "Thăm Khám & Thiết Kế Nụ Cười 3D",
        desc: "Chụp ảnh nhân trắc học khuôn mặt, quét dấu răng 3D iTero và lập phác đồ thiết kế nụ cười Smile Design cá nhân hóa.",
        time: "Buổi 1 (45 phút)",
      },
      {
        step: 2,
        title: "Thử Dáng Răng Mockup Trực Tiếp",
        desc: "Bệnh nhân được gắn thử dáng răng tạm trên miệng để nhìn thấy trước kết quả thực tế và điều chỉnh theo ý muốn.",
        time: "Buổi 1 (30 phút)",
      },
      {
        step: 3,
        title: "Chế Tác Mặt Sứ Thủ Công Tại Labo",
        desc: "Nghệ nhân đắp từng lớp bột sứ Emax cao cấp, nung ở nhiệt độ chuẩn xác để tạo hiệu ứng vân mây và độ thấu quang tự nhiên.",
        time: "2 - 3 ngày tại Lab",
      },
      {
        step: 4,
        title: "Gắn Cố Định Mặt Dán Sứ Veneer",
        desc: "Sử dụng keo dán sinh học nha khoa chuyên dụng của Đức liên kết vĩnh viễn mặt sứ với thân răng.",
        time: "Buổi 2 (60 phút)",
      },
      {
        step: 5,
        title: "Kiểm Tra Khớp Cắn & Cấp Thẻ Bảo Hành",
        desc: "Tinh chỉnh khớp cắn ăn nhai hoàn hảo, hướng dẫn chăm sóc và cấp thẻ bảo hành điện tử chính hãng 15 năm.",
        time: "Buổi 3 (30 phút)",
      },
    ],
    comparison: [
      { feature: "Mức độ mài răng", serene: "Chỉ 0.2mm hoặc KHÔNG MÀI", traditional: "Mài nhỏ 1.5mm - 2.0mm quanh răng" },
      { feature: "Bảo tồn tủy răng", serene: "100% an toàn, không chạm tủy", traditional: "Nguy cơ cao phải điều trị tủy" },
      { feature: "Cảm giác ê buốt", serene: "Hoàn toàn êm ái, không đau", traditional: "Thường xuyên ê buốt kéo dài" },
      { feature: "Tuổi thọ thẩm mỹ", serene: "15 - 20 năm không đổi màu", traditional: "Dễ bị đen viền nướu sau 5 năm" },
    ],
    doctorInCharge: {
      name: "BS. CKI Nguyễn Tuấn Kiệt",
      role: "Trưởng Khoa Phục Hình Thẩm Mỹ & Veneer",
      exp: "15+ Năm Kinh Nghiệm",
      quote: "Mỗi nụ cười là một tác phẩm độc bản. Chúng tôi không chỉ làm răng đẹp, mà chúng tôi nâng tầm nét duyên tự nhiên của bạn.",
    },
    faqs: [
      {
        q: "Dán sứ Veneer có bị rơi rớt khi ăn nhai không?",
        a: "Không. Mặt sứ được gắn kết vào men răng bằng xi măng dán sinh học chuyên dụng với liên kết hóa học cực kỳ bền vững, độ bền lực uốn trên 500 MPa giúp bạn ăn nhai hoàn toàn bình thường.",
      },
      {
        q: "Dán sứ Veneer có bị hôi miệng hoặc viêm nướu không?",
        a: "Hoàn toàn không. Mặt sứ được thiết kế sát khít chuẩn xác đến từng micromet với đường viền nướu, không tạo kẽ hở cho thức ăn giắt lại, ngăn ngừa vi khuẩn và bảo vệ nướu hồng hào khỏe mạnh.",
      },
      {
        q: "Quy trình làm mất bao lâu?",
        a: "Thông thường chỉ cần 2 buổi hẹn cách nhau 3 - 5 ngày là bạn đã sở hữu nụ cười mới hoàn hảo.",
      },
    ],
  },
  invisalign: {
    id: "invisalign",
    slug: "invisalign",
    category: "Chỉnh Nha Niềng Răng",
    title: "Niềng Răng Khay Trong Suốt Invisalign",
    subtitle: "Vô hình, êm ái, biết trước kết quả nụ cười sau niềng",
    heroTagline: "Chỉnh Nha Đẳng Cấp Thế Giới Với Khay Niềng Vô Hình Hoa Kỳ",
    shortDesc:
      "Công nghệ chỉnh nha hiện đại nhất thế giới từ Hoa Kỳ. Khay niềng SmartTrack ôm sát thân răng, tháo lắp linh hoạt khi ăn uống và vệ sinh răng miệng.",
    fullDesc:
      "Invisalign là công nghệ chỉnh nha bằng chuỗi khay niềng trong suốt độc quyền từ tập đoàn Align Technology (Hoa Kỳ). Nhờ chất liệu SmartTrack đàn hồi sinh học thông minh, khay niềng tạo lực dịch chuyển răng nhẹ nhàng, êm ái, giúp bạn tự tin giao tiếp mọi lúc mọi nơi mà không ai nhận ra bạn đang niềng răng.",
    duration: "12 - 24 tháng (Tùy mức độ răng)",
    warranty: "Cam kết đúng tiến độ phác đồ ClinCheck",
    heroImage: "/service_invisalign.jpg",
    pricingTab: "ortho",
    galleryImages: [
      {
        url: "/service_invisalign.jpg",
        title: "Khay Niềng Vô Hình Tinh Tế",
        desc: "Khay trong suốt ôm sát thân răng, hoàn toàn vô hình trong giao tiếp hàng ngày.",
      },
      {
        url: "/service_cleaning.jpg",
        title: "Chăm Sóc Răng Miệng Dễ Dàng",
        desc: "Tháo lắp khay linh hoạt khi ăn uống và đánh răng sạch sẽ 100%.",
      },
      {
        url: "/service_gum.jpg",
        title: "Nụ Cười Chuẩn Khớp Cắn",
        desc: "Hàm răng đều tăm tắp và cung môi cân đối hài hòa sau khi hoàn thành.",
      },
    ],
    keyBenefits: [
      {
        title: "Hoàn Toàn Vô Hình Trong Suốt",
        desc: "Người đối diện khó nhận ra bạn đang niềng răng ngay cả ở khoảng cách gần.",
        iconName: "Sparkles",
      },
      {
        title: "Biết Trước Kết Quả Bằng Video 3D",
        desc: "Phần mềm ClinCheck mô phỏng chính xác từng giai đoạn dịch chuyển răng đến kết quả cuối cùng.",
        iconName: "Award",
      },
      {
        title: "Tháo Lắp Tự Do Tiện Lợi",
        desc: "Dễ dàng tháo ra khi ăn uống các món yêu thích và vệ sinh răng miệng nhanh chóng.",
        iconName: "CheckCircle2",
      },
      {
        title: "Không Đau, Không Rách Má Nướu",
        desc: "Không có mắc cài kim loại cọ xát gây nhiệt miệng, lực kéo răng sinh học êm dịu.",
        iconName: "ShieldCheck",
      },
    ],
    clinicalSteps: [
      {
        step: 1,
        title: "Quét Dấu Hàm 3D iTero Element 5D",
        desc: "Quét kỹ thuật số toàn bộ hàm răng chỉ trong 60 giây, mô phỏng tức thì nụ cười sau niềng.",
        time: "Buổi 1 (30 phút)",
      },
      {
        step: 2,
        title: "Lập Phác Đồ Điều Trị 3D ClinCheck",
        desc: "Bác sĩ trưởng khoa trực tiếp lên kế hoạch dịch chuyển từng milimet răng cùng chuyên gia Align tại Mỹ.",
        time: "Sau 3 - 5 ngày",
      },
      {
        step: 3,
        title: "Sản Xuất Khay Cá Nhân Hóa Tại Mỹ",
        desc: "Bộ khay niềng SmartTrack được in 3D cá nhân hóa độc bản tại trụ sở Hoa Kỳ và chuyển về phòng khám.",
        time: "Khoảng 2 tuần",
      },
      {
        step: 4,
        title: "Nhận Khay & Bắt Đầu Hành Trình Niềng",
        desc: "Bác sĩ hướng dẫn đeo khay, thay khay định kỳ tại nhà mỗi 7 - 10 ngày.",
        time: "Định kỳ 6 - 8 tuần/lần",
      },
      {
        step: 5,
        title: "Hoàn Thiện & Đeo Hàm Duy Trì Vivera",
        desc: "Khóa nụ cười hoàn mỹ, duy trì hàm răng đều đẹp vững chắc trọn đời.",
        time: "Kết thúc liệu trình",
      },
    ],
    comparison: [
      { feature: "Tính thẩm mỹ", serene: "100% trong suốt vô hình", traditional: "Lộ rõ mắc cài kim loại/dây cung" },
      { feature: "Cảm giác ăn uống", serene: "Tháo khay ăn mọi món ngon", traditional: "Kiêng đồ cứng, dễ giắt thức ăn" },
      { feature: "Tần suất tái khám", serene: "6 - 8 tuần mới cần đến 1 lần", traditional: "Phải đến siết răng 2 - 3 tuần/lần" },
      { feature: "Cảm giác đau đớn", serene: "Ê nhẹ 1-2 ngày đầu đổi khay", traditional: "Đau buốt sau mỗi lần siết cung" },
    ],
    doctorInCharge: {
      name: "ThS. BS Trần Minh Châu",
      role: "Trưởng Khoa Chỉnh Nha Invisalign",
      exp: "12+ Năm Kinh Nghiệm",
      quote: "Invisalign không chỉ nắn chỉnh răng đều, mà còn kiến tạo tỷ lệ góc nghiêng khuôn mặt thanh thoát cho bạn.",
    },
    faqs: [
      {
        q: "Mỗi ngày cần đeo khay niềng bao nhiêu tiếng?",
        a: "Bạn nên đeo khay niềng tối thiểu 20 - 22 tiếng mỗi ngày, chỉ tháo ra khi ăn uống và vệ sinh răng miệng để đảm bảo tiến độ điều trị nhanh nhất.",
      },
      {
        q: "Niềng răng Invisalign có phải nhổ răng không?",
        a: "Nhờ cơ chế nong hàm thông minh và di xa răng cối, hơn 85% các ca Invisalign tại SERENE không cần nhổ răng.",
      },
      {
        q: "Người bận rộn hoặc ở xa có niềng được không?",
        a: "Rất phù hợp. Bác sĩ có thể giao trước 4 - 6 cặp khay và theo dõi tiến độ từ xa qua ứng dụng My Invisalign.",
      },
    ],
  },
  implant: {
    id: "implant",
    slug: "implant",
    category: "Cấy Ghép Implant",
    title: "Cấy Ghép Răng Implant Kỹ Thuật Số",
    subtitle: "Khôi phục chức năng ăn nhai trọn đời không đau",
    heroTagline: "Tái Sinh Chân Răng Nhân Tạo Vững Chắc Như Răng Thật",
    shortDesc:
      "Trụ Implant nhập khẩu chính hãng Straumann (Thụy Sĩ), Dentium (Mỹ). Cấy ghép với sự hỗ trợ của máng định vị 3D Safe Guide không rạch vạt lợi, lành thương nhanh.",
    fullDesc:
      "Cấy ghép Implant kỹ thuật số tại SERENE Dental Spa là phương pháp phục hồi răng đã mất tân tiến nhất y học hiện đại. Bằng việc đặt trụ Titanium sinh học vào xương hàm thay thế chân răng thật, sau đó gắn mão sứ thẩm mỹ lên trên, bạn sẽ lấy lại 99% sức nhai nguyên bản và vẻ đẹp thẩm mỹ trẻ trung.",
    duration: "1 - 3 tháng (Cấy trụ chỉ 15 phút/răng)",
    warranty: "Bảo hành trụ Implant trọn đời",
    heroImage: "/service_implant.jpg",
    pricingTab: "implant",
    galleryImages: [
      {
        url: "/service_implant.jpg",
        title: "Tư Vấn Chuyên Sâu 1:1 Cùng Tiến Sĩ Bác Sĩ",
        desc: "Lập phác đồ cấy ghép định vị 3D chính xác tuyệt đối trên màn hình CT Cone Beam.",
      },
      {
        url: "/service_cleaning.jpg",
        title: "Phòng Phẫu Thuật Vô Trùng Áp Lực Dương",
        desc: "Đạt chuẩn an toàn y tế quốc tế, loại trừ 100% nguy cơ lây nhiễm chéo.",
      },
      {
        url: "/service_veneer.jpg",
        title: "Khôi Phục Khả Năng Ăn Nhai Vững Chắc",
        desc: "Thoải mái thưởng thức các món ăn yêu thích với hàm răng chắc khỏe như răng thật.",
      },
    ],
    keyBenefits: [
      {
        title: "Khôi Phục 99% Sức Nhai",
        desc: "Cố định vững chắc vào xương hàm, nhai đồ cứng, dai thoải mái không lo xê dịch.",
        iconName: "Award",
      },
      {
        title: "Ngăn Ngừa Tiêu Xương Hàm",
        desc: "Kích thích mô xương tự nhiên phát triển, chống hóp má và ngăn lão hóa khuôn mặt.",
        iconName: "ShieldCheck",
      },
      {
        title: "Không Xâm Lấn Răng Bên Cạnh",
        desc: "Đứng độc lập như một chiếc răng thật, không cần mài 2 răng bên cạnh như làm cầu răng sứ.",
        iconName: "CheckCircle2",
      },
      {
        title: "Tuổi Thọ Bền Vững Trọn Đời",
        desc: "Trụ Titanium tương thích sinh học vĩnh viễn với cơ thể người.",
        iconName: "Sparkles",
      },
    ],
    clinicalSteps: [
      {
        step: 1,
        title: "Chụp Phim CT Cone Beam 3D Khảo Sát Xương",
        desc: "Đo đạc chính xác mật độ xương hàm và vị trí dây thần kinh để lên phác đồ Safe Guide.",
        time: "Buổi 1 (30 phút)",
      },
      {
        step: 2,
        title: "Cấy Trụ Implant Vi Phẫu Không Đau",
        desc: "Đặt trụ Implant vào xương hàm chỉ trong 15 phút với công nghệ gây tê vi điểm không sưng đau.",
        time: "Buổi 2 (30 phút)",
      },
      {
        step: 3,
        title: "Gắn Răng Tạm Ăn Nhai Tức Thì",
        desc: "Gắn răng tạm thẩm mỹ để bệnh nhân tự tin giao tiếp và ăn nhai nhẹ trong thời gian tích hợp xương.",
        time: "Cùng ngày cấy trụ",
      },
      {
        step: 4,
        title: "Lấy Dấu Khảo Sát Mão Sứ",
        desc: "Quét dấu kỹ thuật số để chế tác mão răng sứ Zirconia chính xác với khớp cắn đối diện.",
        time: "Sau 3 - 6 tuần",
      },
      {
        step: 5,
        title: "Gắn Răng Sứ Vĩnh Viễn & Cấp Bảo Hành",
        desc: "Cố định mão sứ lên trụ Implant, kiểm tra lực cắn và kích hoạt thẻ bảo hành điện tử trọn đời.",
        time: "Buổi cuối (45 phút)",
      },
    ],
    comparison: [
      { feature: "Bảo tồn răng bên cạnh", serene: "Không mài bất kỳ răng nào", traditional: "Phải mài cụt 2 răng khỏe mạnh" },
      { feature: "Ngăn tiêu xương hàm", serene: "Ngăn ngừa 100% tiêu xương", traditional: "Xương hàm bị tiêu biến dần" },
      { feature: "Độ bền sử dụng", serene: "Trọn đời vĩnh viễn", traditional: "Chỉ từ 5 - 7 năm phải làm lại" },
      { feature: "Cảm giác ăn nhai", serene: "Chắc khỏe 99% như răng thật", traditional: "Chỉ đạt 50-60% lực nhai" },
    ],
    doctorInCharge: {
      name: "TS. BS Hoàng Đức Nam",
      role: "Giám Đốc Chuyên Môn - Chuyên Gia Implant",
      exp: "20+ Năm Kinh Nghiệm",
      quote: "Mỗi trụ Implant được đặt chuẩn xác không chỉ trả lại khả năng ăn ngon miệng mà còn là chìa khóa giữ gìn sự tươi trẻ cho khuôn mặt.",
    },
    faqs: [
      {
        q: "Cấy ghép Implant có đau không?",
        a: "Tại SERENE, chúng tôi áp dụng kỹ thuật cấy ghép vi phẫu qua máng hướng dẫn định vị 3D không cần rạch vạt nướu rộng kết hợp công nghệ gây tê áp lực vi điểm, 98% khách hàng chia sẻ chỉ cảm thấy êm ái như một lần nhổ răng đơn giản.",
      },
      {
        q: "Người cao tuổi hoặc mất răng lâu năm có trồng được không?",
        a: "Hoàn toàn trồng được. Với sự hỗ trợ của kỹ thuật ghép xương sinh học và trụ Straumann SLA Active ưa nước, tỷ lệ thành công đạt trên 99.8%.",
      },
    ],
  },
  whitening: {
    id: "whitening",
    slug: "whitening",
    category: "Nha Khoa Thẩm Mỹ",
    title: "Tẩy Trắng Răng Laser Whitening Công Nghệ Spa",
    subtitle: "Bật 3 - 5 tone chỉ sau 45 phút thư giãn",
    heroTagline: "Nụ Cười Trắng Sáng Bật Tông Trong Không Gian Thư Giãn Tinh Dầu",
    shortDesc:
      "Sử dụng ánh sáng Laser lạnh kết hợp gel tinh chất khoáng hóa từ Hoa Kỳ. Bổ sung dưỡng chất tái khoáng men răng, mang lại hàm răng trắng sáng rạng rỡ mà không ê buốt.",
    fullDesc:
      "Liệu trình tẩy trắng răng Laser Whitening tại SERENE Dental Spa kết hợp giữa công nghệ ánh sáng xanh Laser lạnh chuẩn y khoa Hoa Kỳ và không gian trị liệu thư giãn với âm nhạc êm dịu, hương thơm tinh dầu thảo mộc và massage thư thái. Không chỉ làm trắng răng vượt trội, liệu trình còn bổ sung khoáng chất ACP bù đắp men răng, loại bỏ hoàn toàn cảm giác ê buốt nhạy cảm.",
    duration: "45 - 60 phút (Chỉ 1 buổi duy nhất)",
    warranty: "Duy trì độ trắng sáng 2 - 3 năm",
    heroImage: "/service_whitening.jpg",
    pricingTab: "general",
    galleryImages: [
      {
        url: "/service_whitening.jpg",
        title: "Trải Nghiệm Tẩy Trắng Êm Dịu Như Nghỉ Dưỡng",
        desc: "Thư giãn trên ghế da cao cấp với chăn ấm và kính bảo vệ mắt trong suốt liệu trình.",
      },
      {
        url: "/service_cleaning.jpg",
        title: "Làm Sạch Khoang Miệng Chuyên Sâu",
        desc: "Loại bỏ sạch mảng bám ố vàng trước khi kích hoạt ánh sáng Laser trắng răng.",
      },
      {
        url: "/service_gum.jpg",
        title: "Nụ Cười Trắng Sáng Tự Tin",
        desc: "Bật từ 3 đến 5 tông màu ngay lập tức, tự tin tỏa sáng mọi góc nhìn.",
      },
    ],
    keyBenefits: [
      {
        title: "Bật 3 - 5 Tone Ngay Lập Tức",
        desc: "Hiệu quả trắng sáng thấy rõ ngay sau 45 phút điều trị.",
        iconName: "Sparkles",
      },
      {
        title: "Không Ê Buốt Men Răng",
        desc: "Gel khoáng hóa độc quyền bảo vệ tủy răng và mô mềm an toàn 100%.",
        iconName: "ShieldCheck",
      },
      {
        title: "Duy Trì Độ Trắng Bền Lâu",
        desc: "Men răng được tái khoáng giúp duy trì màu trắng ngọc ngà từ 2 - 3 năm.",
        iconName: "Award",
      },
      {
        title: "Liệu Trình Spa Thư Giãn",
        desc: "Kết hợp ngâm chân thảo mộc và nghe nhạc sóng não thư thái trong suốt liệu trình.",
        iconName: "HeartHandshake",
      },
    ],
    clinicalSteps: [
      {
        step: 1,
        title: "Thăm Khám & Đo Màu Răng Ban Đầu",
        desc: "Bác sĩ kiểm tra men răng và so bảng màu Vita để xác định cấp độ màu men răng hiện tại.",
        time: "10 phút",
      },
      {
        step: 2,
        title: "Vệ Sinh Khoang Miệng & Cách Ly Nướu",
        desc: "Bôi gel bảo vệ viền nướu sinh học an toàn để tinh chất tẩy trắng chỉ tác động lên men răng.",
        time: "10 phút",
      },
      {
        step: 3,
        title: "Thoa Gel & Chiếu Đèn Laser Lạnh",
        desc: "Chiếu ánh sáng Laser kích hoạt các phân tử làm trắng sâu trong cấu trúc men răng.",
        time: "30 phút",
      },
      {
        step: 4,
        title: "Tái Khoáng Men Răng & So Màu Sau Làm",
        desc: "Bổ sung tinh chất khoáng hóa phục hồi men răng và đối chiếu kết quả bật tone trắng sáng.",
        time: "10 phút",
      },
    ],
    comparison: [
      { feature: "Thời gian đạt hiệu quả", serene: "Chỉ 45 phút tại phòng khám", traditional: "Mất 2-3 tuần ngậm máng tại nhà" },
      { feature: "Mức độ ê buốt", serene: "Êm ái nhẹ nhàng, không buốt", traditional: "Dễ bị ê buốt giật nhói răng" },
      { feature: "Bảo vệ nướu", serene: "Cách ly nướu sinh học an toàn", traditional: "Dễ bị bỏng rát mô nướu" },
    ],
    doctorInCharge: {
      name: "BS. CKI Nguyễn Tuấn Kiệt",
      role: "Chuyên Gia Thẩm Mỹ Nụ Cười",
      exp: "15+ Năm Kinh Nghiệm",
      quote: "Một nụ cười trắng sáng tự nhiên sẽ mang lại nguồn năng lượng tự tin tuyệt vời trong công việc và cuộc sống.",
    },
    faqs: [
      {
        q: "Tẩy trắng răng có làm mòn men răng không?",
        a: "Không. Gel tẩy trắng chuẩn FDA chỉ phản ứng oxy hóa bẻ gãy các chuỗi protein gây ố vàng trong men răng mà không hề làm mỏng hay mòn men răng.",
      },
      {
        q: "Sau khi tẩy trắng cần kiêng ăn gì?",
        a: "Trong 48 giờ đầu, bạn nên hạn chế các thực phẩm có màu đậm như cà phê, trà đặc, tương ớt, nước tương để màu răng ổn định tối đa.",
      },
    ],
  },
  "spa-cleaning": {
    id: "spa-cleaning",
    slug: "spa-cleaning",
    category: "Nha Khoa Tổng Quát & Spa",
    title: "Cạo Vôi Răng & Đánh Bóng Siêu Âm Dental Spa",
    subtitle: "Làm sạch mảng bám êm ái bằng sóng siêu âm cao tần",
    heroTagline: "Chăm Sóc Răng Miệng Chuẩn Spa - Hơi Thở Thơm Mát Tự Tin",
    shortDesc:
      "Phương pháp làm sạch mảng bám vôi răng kết hợp liệu trình xông hương tinh dầu thư giãn và massage vùng mặt, mang lại hơi thở thơm mát và cảm giác sảng khoái.",
    fullDesc:
      "Dịch vụ cạo vôi răng Dental Spa tại SERENE là sự nâng cấp hoàn hảo của việc chăm sóc răng miệng định kỳ. Sử dụng đầu rung siêu âm cao tần nhẹ nhàng làm bong mảng bám và vôi răng dưới nướu mà không hề gây đau đớn hay chảy máu. Kết hợp cùng đánh bóng men răng bằng hạt ngọc trai siêu mịn và liệu trình thư giãn xông tinh dầu thảo mộc.",
    duration: "30 - 45 phút",
    warranty: "Khuyên dùng định kỳ 4 - 6 tháng/lần",
    heroImage: "/service_cleaning.jpg",
    pricingTab: "general",
    galleryImages: [
      {
        url: "/service_cleaning.jpg",
        title: "Liệu Trình Chăm Sóc Êm Dịu",
        desc: "Chuyên viên tận tâm thao tác tỉ mỉ trong không gian tĩnh lặng, thư thái.",
      },
      {
        url: "/service_veneer.jpg",
        title: "Hàm Răng Sạch Sáng Khỏe Mạnh",
        desc: "Loại bỏ 100% mảng bám vi khuẩn, bảo vệ nướu hồng săn chắc.",
      },
      {
        url: "/service_whitening.jpg",
        title: "Không Gian Dental Spa Nghỉ Dưỡng",
        desc: "Trải nghiệm chăm sóc răng miệng thư giãn hoàn toàn khác biệt.",
      },
    ],
    keyBenefits: [
      {
        title: "Không Đau, Không Chảy Máu",
        desc: "Sóng siêu âm rung tần số nhẹ nhàng chỉ làm tan rã vôi răng, không làm tổn thương nướu.",
        iconName: "ShieldCheck",
      },
      {
        title: "Đánh Bóng Hạt Ngọc Trai Siêu Mịn",
        desc: "Tạo bề mặt răng nhẵn bóng chống bám dính thức ăn và mảng bám quay trở lại.",
        iconName: "Sparkles",
      },
      {
        title: "Khử Khẩn Ozone Tinh Khiết",
        desc: "Xịt rửa khoang miệng bằng dung dịch nước Ozone diệt khuẩn, mang lại hơi thở thơm mát tức thì.",
        iconName: "CheckCircle2",
      },
      {
        title: "Massage Mặt & Xông Tinh Dầu",
        desc: "Tặng kèm liệu trình massage giải tỏa căng thẳng cơ mặt trong khi làm dịch vụ.",
        iconName: "HeartHandshake",
      },
    ],
    clinicalSteps: [
      {
        step: 1,
        title: "Thăm Khám & Đánh Giá Mức Độ Vôi Răng",
        desc: "Kiểm tra tổng quát sức khỏe nướu và vị trí mảng bám vôi răng tích tụ.",
        time: "5 phút",
      },
      {
        step: 2,
        title: "Làm Sạch Sóng Siêu Âm Cao Tần",
        desc: "Đầu tip rung siêu âm nhẹ nhàng lấy sạch vôi răng trên bề mặt và sâu dưới kẽ nướu.",
        time: "20 phút",
      },
      {
        step: 3,
        title: "Đánh Bóng Bằng Bột Ngọc Trai Air-Flow",
        desc: "Làm mịn bề mặt men răng, xóa mờ các vết ố vàng nhẹ do trà, cà phê.",
        time: "10 phút",
      },
      {
        step: 4,
        title: "Súc Miệng Nước Ozone & Hướng Dẫn Vệ Sinh",
        desc: "Khử khuẩn khoang miệng và tư vấn bộ dụng cụ chỉ nha khoa phù hợp.",
        time: "5 phút",
      },
    ],
    comparison: [
      { feature: "Công nghệ lấy vôi", serene: "Sóng siêu âm cao tần rung nhẹ", traditional: "Dụng cụ móc cạo thủ công dễ xước men" },
      { feature: "Cảm giác điều trị", serene: "Thư giãn, không đau, không chảy máu", traditional: "Ê buốt, dễ chảy máu chân răng" },
      { feature: "Trải nghiệm", serene: "Phòng spa tinh dầu, nghe nhạc êm", traditional: "Phòng khám ồn ào mùi cồn y tế" },
    ],
    doctorInCharge: {
      name: "ThS. BS Trần Minh Châu",
      role: "Bác Sĩ Trưởng Khoa Chăm Sóc Nụ Cười",
      exp: "12+ Năm Kinh Nghiệm",
      quote: "Chăm sóc răng miệng định kỳ không chỉ là điều trị mà là một thói quen yêu thương bản thân mỗi ngày.",
    },
    faqs: [
      {
        q: "Cạo vôi răng có làm mòn răng hay thưa răng không?",
        a: "Hoàn toàn không. Sóng siêu âm chỉ tác động rung làm rã liên kết của mảng vôi bám trên răng mà không hề làm mòn men răng hay gây thưa răng.",
      },
      {
        q: "Bao lâu nên cạo vôi răng một lần?",
        a: "Hiệp hội Nha khoa khuyến nghị nên vệ sinh cạo vôi răng định kỳ từ 4 - 6 tháng một lần để phòng ngừa viêm nha chu và sâu răng.",
      },
    ],
  },
  "gum-contouring": {
    id: "gum-contouring",
    slug: "gum-contouring",
    category: "Nha Khoa Thẩm Mỹ",
    title: "Tạo Hình Thẩm Mỹ Nướu & Cười Hở Lợi",
    subtitle: "Kiến tạo cung cười duyên dáng, tỷ lệ hài hòa",
    heroTagline: "Xóa Bỏ Cười Hở Lợi Bằng Công Nghệ Laser Vi Phẫu Không Đau",
    shortDesc:
      "Điều trị cười hở lợi bằng công nghệ Laser vi phẫu hiện đại. Đường cắt chuẩn xác đến từng micromet, không đau, không để lại sẹo và ăn uống bình thường ngay sau làm.",
    fullDesc:
      "Tạo hình thẩm mỹ nướu tại SERENE Dental Spa là thủ thuật vi phẫu nhẹ nhàng giúp tái cân chỉnh tỷ lệ giữa thân răng và mô nướu. Ứng dụng tia Laser vi phẫu sinh học giúp đường viền nướu đều đặn, cầm máu tức thì, không sưng đau và không để lại sẹo, trả lại cho bạn nụ cười duyên dáng và cân đối tự nhiên.",
    duration: "45 - 60 phút (Thực hiện 1 lần duy nhất)",
    warranty: "Kết quả duy trì vĩnh viễn",
    heroImage: "/service_gum.jpg",
    pricingTab: "general",
    galleryImages: [
      {
        url: "/service_gum.jpg",
        title: "Nụ Cười Tỷ Lệ Vàng Hoàn Hảo",
        desc: "Cung cười hài hòa, viền nướu đều đặn làm nổi bật thần thái rạng rỡ.",
      },
      {
        url: "/service_veneer.jpg",
        title: "Kết Hợp Thẩm Mỹ Toàn Diện",
        desc: "Kết hợp tạo hình nướu và dán sứ Veneer mang lại vẻ đẹp nụ cười đỉnh cao.",
      },
      {
        url: "/service_cleaning.jpg",
        title: "Thao Tác Vi Phẫu Không Đau",
        desc: "Hệ thống Laser vô trùng tuyệt đối, lành thương nhanh chóng sau 48 giờ.",
      },
    ],
    keyBenefits: [
      {
        title: "Thực Hiện 1 Lần - Hiệu Quả Vĩnh Viễn",
        desc: "Nướu không bị bò hay tái phát trở lại sau khi tạo hình bằng Laser.",
        iconName: "Award",
      },
      {
        title: "Không Đau, Lành Thương Sau 48 Giờ",
        desc: "Tia Laser khóa mạch máu tức thì, không chảy máu, ăn uống bình thường ngay sau làm.",
        iconName: "ShieldCheck",
      },
      {
        title: "Chuẩn Nhân Trắc Học Khuôn Mặt",
        desc: "Tỷ lệ thân răng lộ ra cân đối hoàn hảo với cung môi khi cười tươi.",
        iconName: "Sparkles",
      },
      {
        title: "Không Để Lại Sẹo Xấu",
        desc: "Đường cắt vi phẫu siêu mịn liền sẹo sinh học đẹp tự nhiên.",
        iconName: "CheckCircle2",
      },
    ],
    clinicalSteps: [
      {
        step: 1,
        title: "Đo Đạc Nhân Trắc Học Cung Cười",
        desc: "Bác sĩ đo tỷ lệ cười hở lợi và phác họa đường viền nướu mới chuẩn tỷ lệ vàng.",
        time: "15 phút",
      },
      {
        step: 2,
        title: "Gây Tê Áp Lực Vi Điểm Không Đau",
        desc: "Gây tê nhẹ nhàng vùng điều trị, đảm bảo khách hàng cảm thấy êm ái hoàn toàn.",
        time: "5 phút",
      },
      {
        step: 3,
        title: "Tạo Hình Viền Nướu Bằng Tia Laser",
        desc: "Tia Laser vi phẫu điều chỉnh đường viền nướu theo đúng phác thảo, cầm máu tức thì.",
        time: "30 phút",
      },
      {
        step: 4,
        title: "Sát Khuẩn & Hướng Dẫn Chăm Sóc",
        desc: "Vệ sinh vùng điều trị, dặn dò chế độ ăn uống nhẹ nhàng trong 2 ngày đầu.",
        time: "10 phút",
      },
    ],
    comparison: [
      { feature: "Phương pháp thực hiện", serene: "Tia Laser vi phẫu hiện đại", traditional: "Dao phẫu thuật truyền thống" },
      { feature: "Chảy máu & Sưng đau", serene: "Cầm máu tức thì, không sưng đau", traditional: "Chảy máu nhiều, sưng đau 5-7 ngày" },
      { feature: "Thời gian lành thương", serene: "Lành thương nhanh chóng sau 48h", traditional: "Mất 2-3 tuần để cắt chỉ và lành sẹo" },
    ],
    doctorInCharge: {
      name: "BS. CKI Nguyễn Tuấn Kiệt",
      role: "Trưởng Khoa Tạo Hình Thẩm Mỹ Nụ Cười",
      exp: "15+ Năm Kinh Nghiệm",
      quote: "Một nụ cười đẹp không chỉ ở hàm răng trắng mà còn ở tỷ lệ hài hòa giữa răng, nướu và bờ môi.",
    },
    faqs: [
      {
        q: "Tạo hình nướu có đau không?",
        a: "Nhờ công nghệ Laser vi phẫu kết hợp gây tê áp lực vi điểm, bạn sẽ không cảm thấy đau đớn trong suốt quá trình và có thể nói chuyện, sinh hoạt bình thường ngay sau khi hoàn thành.",
      },
      {
        q: "Sau khi làm có cần nghỉ dưỡng không?",
        a: "Không cần nghỉ dưỡng. Bạn chỉ cần kiêng đồ ăn quá cay nóng trong 1-2 ngày đầu là mô nướu sẽ hồi phục hoàn toàn khỏe mạnh.",
      },
    ],
  },
};

servicesData["tay-trang-rang"] = servicesData.whitening;
servicesData["spa-rang-mieng"] = servicesData["spa-cleaning"];
servicesData["dieu-tri-nha-chu"] = servicesData["gum-contouring"];
