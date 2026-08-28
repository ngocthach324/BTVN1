"use client";

import React, { useState } from "react";
import { Sparkles, ChevronDown, PhoneCall } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface ServiceFaqAccordionProps {
  faqs: { q: string; a: string }[];
  serviceTitle: string;
}

export function ServiceFaqAccordion({ faqs, serviceTitle }: ServiceFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { locale } = useLanguage();

  return (
    <section className="py-16 bg-[#FAF7F2] rounded-3xl border border-[#E5DDD3] my-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase border border-[#385A48]/15">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            {locale === "vi" ? "Giải Đáp Y Khoa Chuyên Sâu" : "Specialist Medical Q&A"}
          </div>
          <h2 className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl font-bold text-[#232926] tracking-tight text-balance">
            {locale === "vi" ? `Câu Hỏi Thường Gặp Về ${serviceTitle}` : `Frequently Asked Questions About ${serviceTitle}`}
          </h2>
          <p className="text-xs sm:text-sm text-[#616E65] text-balance">
            {locale === "vi"
              ? "Những thắc mắc phổ biến nhất của bệnh nhân trước và sau khi thực hiện liệu trình."
              : "Common questions and clinical considerations before and after your treatment."}
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-[#E5DDD3] overflow-hidden transition-all duration-200 shadow-2xs hover:border-[#385A48]/40"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-[#FAF7F2]/60 transition-colors cursor-pointer"
                >
                  <span className="font-serif-luxury text-base sm:text-lg lg:text-xl font-bold text-[#232926] leading-snug">
                    {faq.q}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full bg-[#FAF7F2] text-[#385A48] flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-[#385A48] text-white" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-[#55635B] leading-relaxed border-t border-[#F2ECE4] pt-4 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer Support Info */}
        <div className="mt-10 text-center">
          <p className="text-xs sm:text-sm text-[#70675D] flex items-center justify-center gap-1.5 flex-wrap">
            <span>{locale === "vi" ? "Bạn vẫn còn câu hỏi khác về dịch vụ này?" : "Have further questions regarding this treatment?"}</span>
            <a
              href="tel:19008989"
              className="font-bold text-[#385A48] underline underline-offset-4 hover:text-[#274133] inline-flex items-center gap-1"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>{locale === "vi" ? "Gọi ngay 1900 8989" : "Call 1900 8989"}</span>
            </a>
            <span>{locale === "vi" ? "để được bác sĩ chuyên khoa tư vấn trực tiếp 24/7." : "for direct 24/7 doctor assistance."}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
