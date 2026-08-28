"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, GraduationCap, Calendar, CheckCircle2 } from "lucide-react";
import { doctors } from "@/data/homepageData";
import { useLanguage } from "@/context/LanguageContext";

export function DoctorSection() {
  const { locale, t } = useLanguage();

  return (
    <section id="doctors" className="py-24 bg-[#F9F6F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            {t.doctors.badge}
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232926] tracking-tight">
            {t.doctors.title}
          </h2>
          <p className="text-base sm:text-lg text-[#616E65]">
            {t.doctors.subtitle}
          </p>
        </div>

        {/* Doctor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {doctors.map((doc, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-white border border-[#E5DDD3] hover:border-[#385A48]/40 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group"
            >
              {/* Doctor Photo Header */}
              <div className="relative aspect-[4/3] bg-[#EAE3D9] overflow-hidden">
                <Image
                  src={doc.image}
                  alt={doc.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Doctor Details */}
              <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-serif-luxury text-2xl font-bold text-[#232926]">
                    {locale === "en" ? (
                      idx === 0 ? t.doctors.dr1Name :
                      idx === 1 ? t.doctors.dr2Name :
                      t.doctors.dr3Name
                    ) : doc.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#385A48] mt-1 leading-snug">
                    {locale === "en" ? (
                      idx === 0 ? t.doctors.dr1Title :
                      idx === 1 ? t.doctors.dr2Title :
                      t.doctors.dr3Title
                    ) : doc.role}
                  </p>
                </div>

                <div className="py-3.5 px-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE3DA] space-y-2">
                  <div className="flex items-start gap-2.5 text-xs text-[#4A544E]">
                    <GraduationCap className="w-4 h-4 text-[#385A48] flex-shrink-0 mt-0.5" />
                    <span className="leading-relaxed">
                      {locale === "en" ? (
                        idx === 0 ? t.doctors.dr1Spec :
                        idx === 1 ? t.doctors.dr2Spec :
                        t.doctors.dr3Spec
                      ) : doc.education}
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5 text-xs text-[#4A544E]">
                    <CheckCircle2 className="w-4 h-4 text-[#385A48] flex-shrink-0 mt-0.5" />
                    <span className="leading-relaxed">
                      {locale === "en" ? "Over 15+ years of clinical excellence (3,000+ cases)" : doc.stats}
                    </span>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="#booking"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#FAF7F2] group-hover:bg-[#385A48] text-[#2D4737] group-hover:text-white font-semibold text-xs uppercase tracking-wider border border-[#E5DDD3] group-hover:border-[#385A48] transition-all duration-200"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    {locale === "vi" ? "Đặt Lịch Với Bác Sĩ" : "Consult With Doctor"}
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
