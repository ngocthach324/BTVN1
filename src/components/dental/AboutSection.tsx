"use client";

import React from "react";
import Image from "next/image";
import { Leaf, Award, ShieldCheck, Sparkles } from "lucide-react";

export function AboutSection() {
  const pillars = [
    {
      icon: Leaf,
      title: "Không Gian Dental Spa Xanh Mát",
      desc: "Phòng khám được thiết kế theo phong cách Biophilic & Wabi-sabi Nhật Bản, tràn ngập ánh sáng tự nhiên, cây xanh và âm nhạc trị liệu giúp xóa tan nỗi sợ nha khoa.",
    },
    {
      icon: Award,
      title: "Bác Sĩ Chuyên Khoa Tu Nghiệp Châu Âu",
      desc: "100% bác sĩ có học vị Thạc sĩ, Chuyên khoa I tốt nghiệp ĐH Y Dược và tu nghiệp chuyên sâu tại Thụy Sĩ, Đức, Hoa Kỳ với hơn 15 năm kinh nghiệm thực chiến.",
    },
    {
      icon: Sparkles,
      title: "Triết Lý Nha Khoa Bảo Tồn Tối Đa",
      desc: "Ưu tiên giữ lại tối đa mô răng thật tự nhiên. Áp dụng công nghệ xâm lấn tối thiểu (Minimally Invasive Dentistry) chuẩn quốc tế.",
    },
    {
      icon: ShieldCheck,
      title: "Vô Trùng Khép Kín 1:1 An Toàn Tuyệt Đối",
      desc: "Mỗi khách hàng được phục vụ trong một phòng điều trị riêng biệt với bộ dụng cụ vô khuẩn dùng 1 lần được mã hóa và tiệt trùng bằng tia cực tím Autoclave Class B.",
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
            Về Nha Khoa SERENE
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232926] tracking-tight">
            Nơi Nụ Cười Được Chăm Sóc Bằng Cả <span className="text-[#385A48] italic font-normal">Tâm Huyết & Khoa Học</span>
          </h2>
          <p className="text-base sm:text-lg text-[#616E65] leading-relaxed">
            Tại SERENE, chúng tôi định nghĩa lại trải nghiệm nha khoa truyền thống bằng mô hình <strong>Dental Spa</strong>: kết hợp hài hòa giữa chuyên môn nha khoa kỹ thuật cao và không gian chữa lành an yên.
          </p>
        </div>

        {/* Two Column Story & Features */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Visual Showcase Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#E0D7CB] shadow-xl aspect-[4/5] bg-[#EAE3D9]">
              <Image
                src="/Gemini_Generated_Image_52vs6152vs6152vs.png"
                alt="Không gian tư vấn chuyên nghiệp tại SERENE"
                fill
                className="object-cover object-left"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#274133]/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white p-5 rounded-2xl bg-black/30 backdrop-blur-md border border-white/20">
                <p className="text-xs uppercase tracking-widest text-[#C5A880] font-bold mb-1">
                  Triết Lý Của Chúng Tôi
                </p>
                <p className="font-serif-luxury text-lg italic text-white/95 leading-snug">
                  &ldquo;Mỗi nụ cười là một tác phẩm nghệ thuật độc bản, xứng đáng được nâng niu bằng sự tỉ mỉ và tình yêu thương.&rdquo;
                </p>
              </div>
            </div>
            {/* Experience Floating Badge */}
            <div className="absolute -bottom-6 -right-6 bg-white p-5 rounded-2xl border border-[#E0D7CB] shadow-xl flex items-center gap-4 hidden sm:flex">
              <div className="w-12 h-12 rounded-xl bg-[#385A48] text-white flex items-center justify-center font-serif-luxury font-bold text-2xl">
                15+
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#7A857E] font-semibold">Kinh Nghiệm</p>
                <p className="font-bold text-[#232926] text-sm">Phụng sự nụ cười Việt</p>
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
            <p className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#FAF7F2]">15,000+</p>
            <p className="text-xs sm:text-sm text-[#C6DACB] font-medium">Ca Phục Hình Thẩm Mỹ</p>
          </div>
          <div className="space-y-1 border-l border-[#4E735F]/60">
            <p className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#FAF7F2]">100%</p>
            <p className="text-xs sm:text-sm text-[#C6DACB] font-medium">Vô Trùng Chuẩn Quốc Tế</p>
          </div>
          <div className="space-y-1 border-l border-[#4E735F]/60">
            <p className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#FAF7F2]">99.8%</p>
            <p className="text-xs sm:text-sm text-[#C6DACB] font-medium">Khách Hàng Hài Lòng</p>
          </div>
          <div className="space-y-1 border-l border-[#4E735F]/60">
            <p className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#FAF7F2]">Trọn Đời</p>
            <p className="text-xs sm:text-sm text-[#C6DACB] font-medium">Chính Sách Bảo Hành Điện Tử</p>
          </div>
        </div>
      </div>
    </section>
  );
}
