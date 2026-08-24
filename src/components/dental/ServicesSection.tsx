"use client";

import React, { useState } from "react";
import { Sparkles, Check, ArrowRight } from "lucide-react";

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "Tất Cả Dịch Vụ" },
    { id: "cosmetic", label: "Thẩm Mỹ Nụ Cười" },
    { id: "restoration", label: "Trồng Răng & Phục Hình" },
    { id: "orthodontics", label: "Chỉnh Nha - Niềng Răng" },
    { id: "general", label: "Chăm Sóc & Điều Trị" },
  ];

  const services = [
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

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-[#F9F6F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            Danh Mục Điều Trị & Thẩm Mỹ
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232926] tracking-tight">
            Dịch Vụ Nha Khoa <span className="text-[#385A48] italic font-normal">Chuẩn Y Khoa Quốc Tế</span>
          </h2>
          <p className="text-base sm:text-lg text-[#616E65]">
            Mọi quy trình điều trị tại SERENE đều tuân thủ nghiêm ngặt tiêu chuẩn vô trùng và ứng dụng công nghệ kỹ thuật số tiên tiến nhất.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat.id
                  ? "bg-[#385A48] text-white shadow-md shadow-[#385A48]/20"
                  : "bg-[#EDE6DC] hover:bg-[#E2D8CB] text-[#4A423B]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="rounded-3xl bg-white border border-[#E5DDD3] hover:border-[#385A48]/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-7 group hover:-translate-y-1"
            >
              <div className="space-y-5">
                {/* Badge & Tag */}
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${service.badgeColor}`}>
                    {service.badge}
                  </span>
                  <span className="text-xs font-semibold text-[#8B7C6D]">
                    {service.tag}
                  </span>
                </div>

                {/* Title & Desc */}
                <div className="space-y-2">
                  <h3 className="font-serif-luxury text-2xl font-bold text-[#232926] group-hover:text-[#385A48] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B756E] leading-relaxed">
                    {service.subtitle}
                  </p>
                </div>

                {/* Price Display */}
                <div className="p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#EBE4DA]">
                  <p className="text-[11px] text-[#7A857E] uppercase font-semibold">Chi phí dịch vụ</p>
                  <p className="text-base sm:text-lg font-bold text-[#385A48] font-serif-luxury">
                    {service.price}
                  </p>
                </div>

                {/* Features List */}
                <div className="space-y-2.5 pt-2">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#38423B]">
                      <div className="w-4 h-4 rounded-full bg-[#EBF2ED] text-[#385A48] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span className="leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8 mt-auto">
                <a
                  href="#booking"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#FAF7F2] hover:bg-[#385A48] text-[#2D4737] hover:text-white font-semibold text-xs uppercase tracking-wider border border-[#E5DDD3] hover:border-[#385A48] transition-all duration-200"
                >
                  <span>Đặt Lịch Tư Vấn Chi Tiết</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Special Promotion Callout */}
        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#2D4737] to-[#385A48] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs uppercase font-bold tracking-widest text-[#C5A880] bg-[#223529] px-3 py-1 rounded-full">
              Ưu Đãi Đặc Biệt Tháng Này
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold">
              Giảm Ngay 20% Cho Gói Thẩm Mỹ Răng Sứ & Niềng Răng
            </h3>
            <p className="text-xs sm:text-sm text-[#C6DACB] max-w-xl">
              Áp dụng cho 30 khách hàng đầu tiên đăng ký tư vấn trực tuyến. Bao gồm miễn phí chụp CT Cone Beam 3D trị giá 1.500.000đ.
            </p>
          </div>
          <a
            href="#booking"
            className="flex-shrink-0 px-8 py-4 rounded-full bg-[#FAF7F2] text-[#274133] hover:bg-white font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
          >
            Nhận Mã Ưu Đãi Ngay
          </a>
        </div>
      </div>
    </section>
  );
}
