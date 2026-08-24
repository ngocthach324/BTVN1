"use client";

import React, { useState } from "react";
import { Sparkles, ChevronDown } from "lucide-react";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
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

  return (
    <section id="faq" className="py-24 bg-[#FAF7F2] border-t border-[#EAE3D9] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            Giải Đáp Thắc Mắc
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232926] tracking-tight">
            Câu Hỏi <span className="text-[#385A48] italic font-normal">Thường Gặp</span>
          </h2>
          <p className="text-base text-[#616E65]">
            Những thắc mắc phổ biến của khách hàng trước khi trải nghiệm dịch vụ tại SERENE.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-[#E5DDD3] overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-[#FAF7F2]/60 transition-colors"
                >
                  <span className="font-serif-luxury text-lg sm:text-xl font-bold text-[#232926] leading-snug">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-[#FAF7F2] text-[#385A48] flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-[#385A48] text-white" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-xs sm:text-sm text-[#55635B] leading-relaxed border-t border-[#F2ECE4] pt-4 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm text-[#70675D]">
            Bạn vẫn còn thắc mắc cần giải đáp riêng?{" "}
            <a href="tel:19008888" className="font-bold text-[#385A48] underline underline-offset-4 hover:text-[#274133]">
              Gọi ngay 1900 8888
            </a>{" "}
            để được bác sĩ tư vấn trực tiếp 24/7.
          </p>
        </div>
      </div>
    </section>
  );
}
