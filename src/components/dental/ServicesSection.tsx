"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sparkles, Check, ArrowRight } from "lucide-react";
import { serviceCategories, serviceItems } from "@/data/homepageData";
import { useLanguage } from "@/context/LanguageContext";

export function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { locale, t } = useLanguage();

  const filteredServices =
    activeCategory === "all"
      ? serviceItems
      : serviceItems.filter((s) => s.category === activeCategory);

  return (
    <section id="services" className="py-24 bg-[#F9F6F0] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            {t.services.badge}
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232926] tracking-tight">
            {t.services.title}
          </h2>
          <p className="text-base sm:text-lg text-[#616E65]">
            {t.services.subtitle}
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {serviceCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-[#385A48] text-white shadow-md shadow-[#385A48]/20"
                  : "bg-[#EDE6DC] hover:bg-[#E2D8CB] text-[#4A423B]"
              }`}
            >
              {locale === "en" ? (
                cat.id === "all" ? "All Services" :
                cat.id === "porcelain" ? "Veneers & Crowns" :
                cat.id === "ortho" ? "Orthodontics" :
                cat.id === "implant" ? "Implants" :
                cat.id === "whitening" ? "Whitening" : "General Dental"
              ) : cat.label}
            </button>
          ))}
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="rounded-3xl bg-white border border-[#E5DDD3] hover:border-[#385A48]/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-7 group hover:-translate-y-1"
            >
              <div className="space-y-5">
                {/* Badge & Tag */}
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${service.badgeColor}`}>
                    {locale === "en" ? "VIP Standard" : service.badge}
                  </span>
                  <span className="text-xs font-semibold text-[#8B7C6D]">
                    {locale === "en" ? "Swiss / German Certified" : service.tag}
                  </span>
                </div>

                {/* Title & Desc */}
                <div className="space-y-2">
                  <h3 className="font-serif-luxury text-2xl font-bold text-[#232926] group-hover:text-[#385A48] transition-colors">
                    {locale === "en" ? (
                      service.id === "veneer" ? t.services.items.veneer.title :
                      service.id === "invisalign" ? t.services.items.invisalign.title :
                      service.id === "implant" ? t.services.items.implant.title :
                      service.id === "whitening" ? t.services.items.whitening.title :
                      service.id === "cleaning" ? t.services.items.cleaning.title :
                      t.services.items.gum.title
                    ) : service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#6B756E] leading-relaxed">
                    {locale === "en" ? (
                      service.id === "veneer" ? t.services.items.veneer.desc :
                      service.id === "invisalign" ? t.services.items.invisalign.desc :
                      service.id === "implant" ? t.services.items.implant.desc :
                      service.id === "whitening" ? t.services.items.whitening.desc :
                      service.id === "cleaning" ? t.services.items.cleaning.desc :
                      t.services.items.gum.desc
                    ) : service.subtitle}
                  </p>
                </div>

                {/* Features List */}
                <div className="space-y-2.5 pt-2">
                  {service.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#38423B]">
                      <div className="w-4 h-4 rounded-full bg-[#EBF2ED] text-[#385A48] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span className="leading-snug">
                        {locale === "en" ? (
                          i === 0 ? "Minimally invasive preservation" :
                          i === 1 ? "Digitally planned with 3D scanning" :
                          "Worldwide authentic warranty"
                        ) : feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8 mt-auto">
                <Link
                  href={`/dich-vu/${service.id}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#FAF7F2] hover:bg-[#385A48] text-[#2D4737] hover:text-white font-semibold text-xs uppercase tracking-wider border border-[#E5DDD3] hover:border-[#385A48] transition-all duration-200"
                >
                  <span>{t.services.learnMore}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Special Promotion Callout */}
        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#2D4737] to-[#385A48] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs uppercase font-bold tracking-widest text-[#C5A880] bg-[#223529] px-3 py-1 rounded-full">
              {locale === "vi" ? "Ưu Đãi Đặc Biệt Tháng Này" : "Monthly Special Privilege"}
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold">
              {locale === "vi" ? (
                <>Giảm Ngay <span className="font-sans font-black tracking-tight">20%</span> Cho Gói Thẩm Mỹ Răng Sứ & Niềng Răng</>
              ) : (
                <>Save <span className="font-sans font-black tracking-tight">20%</span> On Porcelain Veneers & Clear Aligners</>
              )}
            </h3>
            <p className="text-xs sm:text-sm text-[#C6DACB] max-w-xl">
              {locale === "vi"
                ? "Áp dụng cho 30 khách hàng đầu tiên đăng ký tư vấn trực tuyến. Bao gồm miễn phí chụp CT Cone Beam 3D trị giá 1.500.000đ."
                : "Reserved for the first 30 online registrations. Complimentary 3D Cone Beam CT scan included."}
            </p>
          </div>
          <Link
            href="/uu-dai"
            className="flex-shrink-0 px-8 py-4 rounded-full bg-[#FAF7F2] text-[#274133] hover:bg-white font-bold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
          >
            {locale === "vi" ? "Nhận Mã Ưu Đãi Ngay" : "Claim Offer Now"}
          </Link>
        </div>
      </div>
    </section>
  );
}
