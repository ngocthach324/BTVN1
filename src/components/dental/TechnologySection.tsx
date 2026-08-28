"use client";

import React from "react";
import { Sparkles, CheckCircle2 } from "lucide-react";
import { technologies } from "@/data/homepageData";
import { useLanguage } from "@/context/LanguageContext";

export function TechnologySection() {
  const { locale, t } = useLanguage();

  return (
    <section id="technology" className="py-24 bg-[#FAF7F2] border-t border-[#EAE3D9] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            {t.tech.badge}
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232926] tracking-tight">
            {t.tech.title}
          </h2>
          <p className="text-base sm:text-lg text-[#616E65]">
            {t.tech.subtitle}
          </p>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div
                key={index}
                className="p-8 rounded-3xl bg-white border border-[#E5DDD3] hover:border-[#385A48]/30 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-[#EBF2ED] text-[#385A48] flex items-center justify-center">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8A6A3A] bg-[#F7F1E8] px-3 py-1 rounded-full">
                      {tech.origin}
                    </span>
                  </div>

                  <h3 className="font-serif-luxury text-2xl font-bold text-[#232926]">
                    {locale === "en" ? (
                      index === 0 ? t.tech.item1Title :
                      index === 1 ? t.tech.item2Title :
                      index === 2 ? t.tech.item3Title :
                      t.tech.item4Title
                    ) : tech.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5C6861] leading-relaxed">
                    {locale === "en" ? (
                      index === 0 ? t.tech.item1Desc :
                      index === 1 ? t.tech.item2Desc :
                      index === 2 ? t.tech.item3Desc :
                      t.tech.item4Desc
                    ) : tech.desc}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-[#F0EAE1] flex items-center gap-2 text-xs font-semibold text-[#385A48]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{locale === "vi" ? "Được Bộ Y Tế kiểm định và cấp phép lưu hành" : "Certified by International Health Authorities & MoH"}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Environment Relax Banner */}
        <div className="mt-14 p-8 rounded-3xl bg-[#F0E9DF] border border-[#E0D7CB] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h4 className="font-serif-luxury text-xl font-bold text-[#274133]">
              {locale === "vi" ? "Không Gian Thư Giãn Chuẩn Khách Sạn Nghỉ Dưỡng" : "5-Star Boutique Resort Atmosphere"}
            </h4>
            <p className="text-xs sm:text-sm text-[#5A665E] max-w-2xl">
              {locale === "vi"
                ? "Phòng chờ riêng tư với quầy trà thảo mộc hữu cơ, hương tinh dầu bưởi & ngọc lan tây thiên nhiên xua tan hoàn toàn cảm giác căng thẳng khi đi khám răng."
                : "Private VIP suites with organic herbal tea bar, calming aromatherapy, and acoustic therapy eliminating all treatment stress."}
            </p>
          </div>
          <div className="flex-shrink-0 flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-[#385A48] animate-ping" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#385A48]">
              {locale === "vi" ? "Phòng khám chuẩn xanh" : "Eco-Friendly Clinic"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
