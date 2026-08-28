"use client";

import React from "react";
import Image from "next/image";
import { Leaf, Award, ShieldCheck, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function AboutSection() {
  const { locale, t } = useLanguage();

  const pillars = [
    {
      icon: Leaf,
      title: locale === "vi" ? "Không Gian Dental Spa Xanh Mát" : "Biophilic Dental Spa Sanctuary",
      desc: locale === "vi" 
        ? "Phòng khám được thiết kế theo phong cách Biophilic & Wabi-sabi Nhật Bản, tràn ngập ánh sáng tự nhiên, cây xanh và âm nhạc trị liệu giúp xóa tan nỗi sợ nha khoa."
        : "Designed with Biophilic aesthetics, soothing aromatherapy, and sound therapy to completely eliminate dental anxiety.",
    },
    {
      icon: Award,
      title: locale === "vi" ? "Bác Sĩ Chuyên Khoa Tu Nghiệp Châu Âu" : "European-Trained Specialists",
      desc: locale === "vi"
        ? "100% bác sĩ có học vị Thạc sĩ, Chuyên khoa I tốt nghiệp ĐH Y Dược và tu nghiệp chuyên sâu tại Thụy Sĩ, Đức, Hoa Kỳ với hơn 15 năm kinh nghiệm thực chiến."
        : "100% Ph.D. and Master doctors trained in Switzerland, Germany, and the USA with over 15 years of clinical excellence.",
    },
    {
      icon: Sparkles,
      title: locale === "vi" ? "Triết Lý Nha Khoa Bảo Tồn Tối Đa" : "Maximum Natural Tooth Preservation",
      desc: locale === "vi"
        ? "Ưu tiên giữ lại tối đa mô răng thật tự nhiên. Áp dụng công nghệ xâm lấn tối thiểu (Minimally Invasive Dentistry) chuẩn quốc tế."
        : "Prioritizing biological tooth integrity through cutting-edge minimally invasive dentistry standards.",
    },
    {
      icon: ShieldCheck,
      title: locale === "vi" ? "Vô Trùng Khép Kín 1:1 An Toàn Tuyệt Đối" : "1:1 Strict Autoclave Sterilization",
      desc: locale === "vi"
        ? "Mỗi khách hàng được phục vụ trong một phòng điều trị riêng biệt với bộ dụng cụ vô khuẩn dùng 1 lần được mã hóa và tiệt trùng bằng tia cực tím Autoclave Class B."
        : "Private 1-on-1 treatment suites with individualized single-use sterile kits certified under German Melag Class B standards.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-[#FAF7F2] border-t border-b border-[#EAE3D9] relative overflow-hidden">
      {/* Subtle organic background glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8F0EA] rounded-full blur-3xl opacity-60 -z-0 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F4EDE4] rounded-full blur-3xl opacity-60 -z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            {t.about.badge}
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232926] tracking-tight">
            {t.about.title}
          </h2>
          <p className="text-base sm:text-lg text-[#616E65] leading-relaxed max-w-3xl mx-auto text-balance">
            {t.about.subtitle}
          </p>
        </div>

        {/* Two Column Story & Features */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Visual Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#E0D7CB] shadow-xl aspect-[4/5] bg-[#EAE3D9]">
              <Image
                src="/about_team.jpg"
                alt="Đội ngũ bác sĩ và chuyên gia tận tâm tại SERENE Dental Spa"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#274133]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 sm:bottom-5 left-4 sm:left-5 right-4 sm:right-5 text-white p-4 sm:p-5 rounded-2xl bg-black/40 backdrop-blur-md border border-white/20">
                <p className="text-[11px] sm:text-xs uppercase tracking-widest text-[#C5A880] font-bold mb-1">
                  {locale === "vi" ? "Triết Lý Của Chúng Tôi" : "Our Core Philosophy"}
                </p>
                <p className="font-serif-luxury text-[15px] sm:text-[16px] lg:text-[17px] italic text-white/95 leading-snug">
                  {locale === "vi"
                    ? "“Mỗi nụ cười là một tác phẩm nghệ thuật độc bản, xứng đáng được nâng niu bằng sự tỉ mỉ và tình yêu thương.”"
                    : "“Every smile is a bespoke masterpiece, deserving mindful craftsmanship and heartfelt dedication.”"}
                </p>
              </div>
            </div>
          </div>

          {/* Pillars List */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white/80 hover:bg-white border border-[#E5DDD3] hover:border-[#385A48]/30 shadow-sm hover:shadow-md transition-all duration-300 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#EBF2ED] group-hover:bg-[#385A48] text-[#385A48] group-hover:text-white flex items-center justify-center transition-colors duration-200 mb-4">
                    <Icon className="w-6 h-6 transition-transform duration-200 group-hover:scale-110" />
                  </div>
                  <h3 className="font-bold text-[#232926] text-base mb-2 group-hover:text-[#385A48] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#616E65] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Clinic Stats Counter Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-3xl bg-[#385A48] text-white shadow-xl shadow-[#385A48]/15 text-center">
          <div className="space-y-1">
            <p className="font-sans text-3xl sm:text-4xl font-extrabold text-[#FAF7F2] tracking-tight">15,000+</p>
            <p className="text-xs sm:text-sm text-[#C6DACB] font-medium">{locale === "vi" ? "Ca Phục Hình Thẩm Mỹ" : "Aesthetic Cases Done"}</p>
          </div>
          <div className="space-y-1 border-l border-[#4E735F]/60">
            <p className="font-sans text-3xl sm:text-4xl font-extrabold text-[#FAF7F2] tracking-tight">100%</p>
            <p className="text-xs sm:text-sm text-[#C6DACB] font-medium">{locale === "vi" ? "Vô Trùng Chuẩn Quốc Tế" : "Sterile International Lab"}</p>
          </div>
          <div className="space-y-1 border-l border-[#4E735F]/60">
            <p className="font-sans text-3xl sm:text-4xl font-extrabold text-[#FAF7F2] tracking-tight">99.8%</p>
            <p className="text-xs sm:text-sm text-[#C6DACB] font-medium">{locale === "vi" ? "Khách Hàng Hài Lòng" : "Patient Satisfaction"}</p>
          </div>
          <div className="space-y-1 border-l border-[#4E735F]/60">
            <p className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#FAF7F2]">{locale === "vi" ? "Trọn Đời" : "Lifetime"}</p>
            <p className="text-xs sm:text-sm text-[#C6DACB] font-medium">{locale === "vi" ? "Chính Sách Bảo Hành Điện Tử" : "Digital Genuine Warranty"}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
