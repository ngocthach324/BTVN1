"use client";

import React, { useState } from "react";
import { Sparkles, ChevronDown } from "lucide-react";
import { homepageFaqs as faqs } from "@/data/homepageData";
import { useLanguage } from "@/context/LanguageContext";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { locale, t } = useLanguage();

  return (
    <section id="faq" className="py-24 bg-[#FAF7F2] border-t border-[#EAE3D9] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            {t.faq.badge}
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232926] tracking-tight">
            {t.faq.title}
          </h2>
          <p className="text-base text-[#616E65]">
            {t.faq.subtitle}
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
                  className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-[#FAF7F2]/60 transition-colors cursor-pointer"
                >
                  <span className="font-serif-luxury text-lg sm:text-xl font-bold text-[#232926] leading-snug">
                    {locale === "en" ? (
                      idx === 0 ? t.faq.q1 :
                      idx === 1 ? t.faq.q2 :
                      idx === 2 ? t.faq.q3 : faq.q
                    ) : faq.q}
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
                    {locale === "en" ? (
                      idx === 0 ? t.faq.a1 :
                      idx === 1 ? t.faq.a2 :
                      idx === 2 ? t.faq.a3 : faq.a
                    ) : faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm text-[#70675D]">
            {locale === "vi" ? "Bạn vẫn còn thắc mắc cần giải đáp riêng? " : "Have a specific question about your smile? "}
            <a href="tel:19008989" className="font-bold text-[#385A48] underline underline-offset-4 hover:text-[#274133]">
              {locale === "vi" ? "Gọi ngay 1900 8989" : "Call VIP 1900 8989"}
            </a>{" "}
            {locale === "vi" ? "để được bác sĩ tư vấn trực tiếp 24/7." : "for direct 24/7 doctor assistance."}
          </p>
        </div>
      </div>
    </section>
  );
}
