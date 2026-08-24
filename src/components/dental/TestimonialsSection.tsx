"use client";

import React from "react";
import { Star, Quote, Sparkles, CheckCircle } from "lucide-react";

export function TestimonialsSection() {
  const reviews = [
    {
      name: "Chị Minh Thư",
      age: "29 tuổi - Doanh nhân tại Hà Nội",
      service: "Dán Sứ Veneer 16 Răng Emax",
      content: "Trước đây mình rất sợ làm răng vì sợ đau và mài nhỏ răng thật. Nhưng đến SERENE không gian như một spa thư giãn, bác sĩ Thảo làm cực kỳ nhẹ nhàng, không hề đau buốt một chút nào. Form răng tự nhiên, ai cũng khen cười duyên hơn hẳn!",
      rating: 5,
    },
    {
      name: "Anh Hoàng Bách",
      age: "34 tuổi - Giám đốc Marketing TP.HCM",
      service: "Niềng Răng Vô Hình Invisalign",
      content: "Công việc đòi hỏi phải gặp gỡ đối tác liên tục nên niềng trong suốt là lựa chọn hoàn hảo. Bác sĩ lên kế hoạch ClinCheck 3D chuẩn xác, sau 14 tháng hàm răng đều tăm tắp. Dịch vụ chăm sóc sau khám rất chu đáo và tận tâm.",
      rating: 5,
    },
    {
      name: "Cô Thanh Nhàn",
      age: "56 tuổi - Hà Nội",
      service: "Cấy Ghép Implant Toàn Hàm All-on-4",
      content: "Cô bị mất răng lâu năm ăn uống khó khăn. Nhờ bác sĩ Nam cấy trụ Implant Thụy Sĩ công nghệ không đau, giờ cô ăn nhai ngon miệng như răng thật thời trẻ. Cảm ơn đội ngũ y bác sĩ SERENE rất nhiều!",
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#FAF7F2] border-t border-[#EAE3D9] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            Cảm Nhận Khách Hàng
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232926] tracking-tight">
            Hạnh Phúc Sau Mỗi <span className="text-[#385A48] italic font-normal">Nụ Cười Tỏa Sáng</span>
          </h2>
          <p className="text-base sm:text-lg text-[#616E65]">
            Hơn 15.000 khách hàng đã tìm lại sự tự tin trọn vẹn tại SERENE Dental Spa.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div
              key={idx}
              className="p-8 rounded-3xl bg-white border border-[#E5DDD3] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between relative"
            >
              <Quote className="w-10 h-10 text-[#C5A880]/30 absolute top-6 right-6" />

              <div className="space-y-4">
                {/* Rating Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C5A880] text-[#C5A880]" />
                  ))}
                </div>

                {/* Feedback Text */}
                <p className="text-xs sm:text-sm text-[#4E5A52] leading-relaxed italic">
                  &ldquo;{rev.content}&rdquo;
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#F0EAE1] flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-[#232926] text-sm flex items-center gap-1.5">
                    {rev.name}
                    <CheckCircle className="w-3.5 h-3.5 text-[#385A48]" />
                  </h4>
                  <p className="text-[11px] text-[#7E8A82]">{rev.age}</p>
                </div>
                <span className="text-[11px] font-semibold text-[#385A48] bg-[#EBF2ED] px-2.5 py-1 rounded-full">
                  {rev.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
