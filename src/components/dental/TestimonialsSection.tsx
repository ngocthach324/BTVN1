"use client";

import React from "react";
import { Star, Quote, Sparkles, CheckCircle } from "lucide-react";
import { testimonials as reviews } from "@/data/homepageData";
import { useLanguage } from "@/context/LanguageContext";

export function TestimonialsSection() {
  const { locale, t } = useLanguage();

  return (
    <section id="testimonials" className="py-24 bg-[#FAF7F2] border-t border-[#EAE3D9] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            {t.testimonials.badge}
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232926] tracking-tight">
            {t.testimonials.title}
          </h2>
          <p className="text-base sm:text-lg text-[#616E65]">
            {t.testimonials.subtitle}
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
                  &ldquo;{locale === "en" ? (
                    idx === 0 ? t.testimonials.review1Text :
                    idx === 1 ? t.testimonials.review2Text :
                    t.testimonials.review3Text
                  ) : rev.content}&rdquo;
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-[#F0EAE1] flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-[#232926] text-sm flex items-center gap-1.5">
                    {locale === "en" ? (
                      idx === 0 ? t.testimonials.review1Author :
                      idx === 1 ? t.testimonials.review2Author :
                      t.testimonials.review3Author
                    ) : rev.name}
                    <CheckCircle className="w-3.5 h-3.5 text-[#385A48]" />
                  </h4>
                  <p className="text-[11px] text-[#7E8A82]">{locale === "en" ? "Verified Patient" : rev.age}</p>
                </div>
                <span className="text-[11px] font-semibold text-[#385A48] bg-[#EBF2ED] px-2.5 py-1 rounded-full">
                  {locale === "en" ? (
                    idx === 0 ? "Porcelain Veneers" :
                    idx === 1 ? "Invisalign" : "Swiss Implant"
                  ) : rev.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
