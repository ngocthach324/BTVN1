"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/dental/Navbar";
import { Footer } from "@/components/dental/Footer";
import { Sparkles, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { locale, t } = useLanguage();

  const categories = [
    { id: "all", label: locale === "vi" ? "Tất Cả Dịch Vụ" : "All Services" },
    { id: "tham-my", label: locale === "vi" ? "Nha Khoa Thẩm Mỹ" : "Aesthetic Dentistry" },
    { id: "chinh-nha", label: locale === "vi" ? "Chỉnh Nha Niềng Răng" : "Orthodontics" },
    { id: "phuc-hinh", label: locale === "vi" ? "Cấy Ghép Implant" : "Implant Restorations" },
    { id: "tong-quat", label: locale === "vi" ? "Nha Khoa Tổng Quát & Spa" : "General & Dental Spa" },
  ];

  const services = [
    {
      id: "veneer",
      category: "tham-my",
      title: locale === "vi" ? "Dán Sứ Veneer Thẩm Mỹ Không Mài" : "Non-Prep Porcelain Veneers",
      titleFormatted: locale === "vi" ? "Dán Sứ Veneer Thẩm Mỹ\nKhông Mài" : "Non-Prep Porcelain\nVeneers",
      subtitle: locale === "vi" ? "Bảo tồn 100% răng gốc, nụ cười chuẩn tỷ lệ vàng" : "100% natural tooth preservation, Golden Ratio aesthetics",
      desc: locale === "vi" 
        ? "Ứng dụng mặt dán sứ siêu mỏng chỉ 0.2mm từ vật liệu Emax/Lisi cao cấp của Đức và Thụy Sĩ. Thiết kế dáng răng độc bản theo phong cách nhân trắc học khuôn mặt."
        : "Ultra-thin 0.2mm high-grade German Emax/Lisi porcelain. Tailored smile contours matching facial aesthetics.",
      duration: locale === "vi" ? "2 - 3 buổi hẹn" : "2 - 3 visits",
      rating: "4.9",
      image: "/service_veneer.jpg",
    },
    {
      id: "invisalign",
      category: "chinh-nha",
      title: locale === "vi" ? "Niềng Răng Khay Trong Suốt Invisalign" : "Invisalign Clear Aligners",
      titleFormatted: locale === "vi" ? "Niềng Răng Khay Trong Suốt\nInvisalign" : "Invisalign Clear\nAligners",
      subtitle: locale === "vi" ? "Vô hình, êm ái, biết trước kết quả nụ cười sau niềng" : "Invisible, comfortable with 3D ClinCheck result prediction",
      desc: locale === "vi"
        ? "Công nghệ chỉnh nha hiện đại nhất thế giới từ Hoa Kỳ. Khay niềng SmartTrack ôm sát thân răng, tháo lắp linh hoạt khi ăn uống và vệ sinh răng miệng."
        : "Advanced US-patented SmartTrack aligners hugging teeth snugly, fully removable for dining and oral hygiene.",
      duration: locale === "vi" ? "12 - 24 tháng" : "12 - 24 months",
      rating: "5.0",
      image: "/service_invisalign.jpg",
    },
    {
      id: "implant",
      category: "phuc-hinh",
      title: locale === "vi" ? "Cấy Ghép Răng Implant Kỹ Thuật Số" : "Digital Dental Implants",
      titleFormatted: locale === "vi" ? "Cấy Ghép Răng Implant\nKỹ Thuật Số" : "Digital Dental\nImplants",
      subtitle: locale === "vi" ? "Khôi phục chức năng ăn nhai trọn đời không đau" : "Lifetime mastication restoration, 100% pain-free",
      desc: locale === "vi"
        ? "Trụ Implant nhập khẩu chính hãng Straumann (Thụy Sĩ), Dentium (Mỹ). Cấy ghép với sự hỗ trợ của máng định vị 3D Safe Guide không rạch vạt lợi, lành thương nhanh."
        : "Official Straumann (Switzerland) and Dentium (USA) fixtures placed via 3D Safe Guide navigation for rapid recovery.",
      duration: locale === "vi" ? "1 - 3 tháng" : "1 - 3 months",
      rating: "5.0",
      image: "/service_implant.jpg",
    },
    {
      id: "tay-trang-rang",
      category: "tham-my",
      title: locale === "vi" ? "Tẩy Trắng Răng Laser Whitening Công Nghệ Spa" : "Laser Whitening Spa Technology",
      titleFormatted: locale === "vi" ? "Tẩy Trắng Răng Laser\nWhitening Spa" : "Laser Whitening\nSpa Technology",
      subtitle: locale === "vi" ? "Bật 3 - 5 tone chỉ sau 45 phút thư giãn" : "3-5 shades brighter in a 45-minute soothing session",
      desc: locale === "vi"
        ? "Sử dụng ánh sáng Laser lạnh kết hợp gel tinh chất khoáng hóa từ Hoa Kỳ. Bổ sung dưỡng chất tái khoáng men răng, mang lại hàm răng trắng sáng rạng rỡ mà không ê buốt."
        : "Cold laser combined with US mineralizing gel brightening teeth gently with zero sensitivity.",
      duration: locale === "vi" ? "45 phút" : "45 minutes",
      rating: "4.8",
      image: "/service_whitening.jpg",
    },
    {
      id: "spa-rang-mieng",
      category: "tong-quat",
      title: locale === "vi" ? "Cạo Vôi Răng & Đánh Bóng Siêu Âm Dental Spa" : "Ultrasonic Dental Spa Cleaning",
      titleFormatted: locale === "vi" ? "Cạo Vôi Răng Siêu Âm\nDental Spa" : "Ultrasonic Dental Spa\nCleaning",
      subtitle: locale === "vi" ? "Làm sạch mảng bám êm ái bằng sóng siêu âm cao tần" : "Gentle high-frequency ultrasonic calculus removal",
      desc: locale === "vi"
        ? "Phương pháp làm sạch mảng bám vôi răng kết hợp liệu trình xông hương tinh dầu thư giãn và massage vùng mặt, mang lại hơi thở thơm mát và cảm giác sảng khoái."
        : "Piezotome gentle cleaning paired with aromatherapy and soothing facial relaxation.",
      duration: locale === "vi" ? "30 phút" : "30 minutes",
      rating: "4.9",
      image: "/service_cleaning.jpg",
    },
    {
      id: "dieu-tri-nha-chu",
      category: "tham-my",
      title: locale === "vi" ? "Tạo Hình Thẩm Mỹ Nướu & Cười Hở Lợi" : "Periodontal Care & Gum Esthetics",
      titleFormatted: locale === "vi" ? "Tạo Hình Thẩm Mỹ Nướu &\nCười Hở Lợi" : "Periodontal Care &\nGum Esthetics",
      subtitle: locale === "vi" ? "Kiến tạo cung cười duyên dáng, tỷ lệ hài hòa" : "Crafting harmonious gum contours and symmetrical smile lines",
      desc: locale === "vi"
        ? "Điều trị cười hở lợi bằng công nghệ Laser vi phẫu hiện đại. Đường cắt chuẩn xác đến từng micromet, không đau, không để lại sẹo và ăn uống bình thường ngay sau làm."
        : "Microsurgical Laser gum contouring with micron-level precision, painless healing, and immediate recovery.",
      duration: locale === "vi" ? "60 phút" : "60 minutes",
      rating: "4.8",
      image: "/service_gum.jpg",
    },
  ];

  const filteredServices =
    selectedCategory === "all"
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F0] text-[#232926] font-sans antialiased">
      <Navbar />

      <main className="flex-1 pt-10 pb-20">
        {/* Banner Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#385A48] font-bold px-3.5 py-1.5 rounded-full bg-[#EBF2ED] inline-flex items-center gap-1.5 border border-[#385A48]/15">
            <Sparkles className="w-3.5 h-3.5" />
            {t.services.badge}
          </span>

          <h1 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#232926]">
            {t.services.title}
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#616E65] leading-relaxed">
            {t.services.subtitle}
          </p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 pt-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat.id
                    ? "bg-[#385A48] text-white shadow-sm"
                    : "bg-[#EDE6DC] hover:bg-[#E2D8CB] text-[#4A423B]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Services List */}
        <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="rounded-3xl overflow-hidden bg-white border border-[#E5DDD3] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#EAE3D9]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#232926] group-hover:text-[#385A48] transition-colors leading-snug whitespace-pre-line min-h-[58px] sm:min-h-[64px]">
                      {service.titleFormatted}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#616E65] leading-relaxed line-clamp-3">
                      {service.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#F2ECE3]">
                    <Link
                      href={`/dich-vu/${service.id}`}
                      className="w-full py-2.5 rounded-full bg-[#EAE3D9] hover:bg-[#385A48] text-[#232926] hover:text-white font-semibold text-xs tracking-wide flex items-center justify-center gap-1.5 transition-all duration-200 group/btn"
                    >
                      <span>{t.services.learnMore}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
