"use client";

import React from "react";
import { Sparkles, GraduationCap, Award, Calendar, CheckCircle2 } from "lucide-react";

export function DoctorSection() {
  const doctors = [
    {
      name: "ThS. BS. Nguyễn Hoàng Nam",
      role: "Giám Đốc Chuyên Môn - Chuyên Gia Implant & Phục Hình Sứ",
      experience: "16+ năm kinh nghiệm",
      education: "Thạc sĩ Răng Hàm Mặt ĐH Y Hà Nội - Tu nghiệp Chuyên sâu Đại học Bern (Thụy Sĩ)",
      stats: "Đã thực hiện hơn 6.000 ca cấy ghép Implant thành công",
      initials: "BS. NAM",
      color: "bg-[#385A48] text-white",
    },
    {
      name: "BS. CKI. Lê Phương Thảo",
      role: "Chuyên Gia Thiết Kế Nụ Cười & Dán Sứ Veneer",
      experience: "12+ năm kinh nghiệm",
      education: "Bác sĩ CKI ĐH Y Dược TP.HCM - Chứng chỉ Digital Smile Design (DSD) Quốc tế",
      stats: "Kiến tạo nụ cười hoàn mỹ cho hơn 4.500 nghệ sĩ & doanh nhân",
      initials: "BS. THẢO",
      color: "bg-[#7A614A] text-white",
    },
    {
      name: "ThS. BS. Trần Minh Quân",
      role: "Chuyên Gia Chỉnh Nha & Khay Niềng Trong Suốt Invisalign",
      experience: "14+ năm kinh nghiệm",
      education: "Bác sĩ Hạng Kim Cương Invisalign (Diamond Apex Provider) - Tu nghiệp tại Hoa Kỳ",
      stats: "Hoàn tất thành công hơn 3.200 ca niềng răng phức tạp",
      initials: "BS. QUÂN",
      color: "bg-[#2D4737] text-white",
    },
  ];

  return (
    <section id="doctors" className="py-24 bg-[#F9F6F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            Hội Đồng Y Khoa
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232926] tracking-tight">
            Đội Ngũ Bác Sĩ <span className="text-[#385A48] italic font-normal">Tận Tâm & Chuyên Môn Cao</span>
          </h2>
          <p className="text-base sm:text-lg text-[#616E65]">
            Mỗi ca điều trị đều được hội chẩn trực tiếp bởi các bác sĩ chuyên khoa đầu ngành để đưa ra phác đồ tối ưu, an toàn và thẩm mỹ nhất.
          </p>
        </div>

        {/* Doctor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {doctors.map((doc, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white border border-[#E5DDD3] hover:border-[#385A48]/40 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
            >
              {/* Doctor Avatar Header */}
              <div className="p-8 bg-[#FAF7F2] border-b border-[#EAE3DA] flex flex-col items-center text-center">
                <div className={`w-24 h-24 rounded-full ${doc.color} flex items-center justify-center font-serif-luxury font-bold text-xl shadow-lg mb-4 group-hover:scale-105 transition-transform duration-200`}>
                  {doc.initials}
                </div>
                <h3 className="font-serif-luxury text-2xl font-bold text-[#232926]">
                  {doc.name}
                </h3>
                <p className="text-xs font-semibold text-[#385A48] mt-1">
                  {doc.role}
                </p>
                <div className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full bg-[#EBF2ED] text-[11px] font-bold text-[#274133]">
                  <Award className="w-3.5 h-3.5 text-[#C5A880]" />
                  {doc.experience}
                </div>
              </div>

              {/* Doctor Details */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4A544E]">
                    <GraduationCap className="w-4 h-4 text-[#385A48] flex-shrink-0 mt-0.5" />
                    <span>{doc.education}</span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4A544E]">
                    <CheckCircle2 className="w-4 h-4 text-[#385A48] flex-shrink-0 mt-0.5" />
                    <span>{doc.stats}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#F0EAE1]">
                  <a
                    href="#booking"
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#FAF7F2] group-hover:bg-[#385A48] text-[#2D4737] group-hover:text-white font-semibold text-xs uppercase tracking-wider transition-colors duration-200"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Đặt Lịch Với Bác Sĩ
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
