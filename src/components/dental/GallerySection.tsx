"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { galleryCategories, galleryItems } from "@/data/homepageData";
import { useLanguage } from "@/context/LanguageContext";

export function GallerySection() {
  const [activeTab, setActiveTab] = useState<string>("veneer");
  const { locale } = useLanguage();

  const filteredItems = galleryItems.filter((item) => item.category === activeTab);

  return (
    <section id="gallery" className="py-24 bg-[#F9F6F0] relative overflow-hidden border-t border-[#EAE3D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
            {locale === "vi" ? "Hành Trình Tỏa Sáng" : "Smile Transformations"}
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232926] tracking-tight">
            {locale === "vi" ? "Kết Quả Biến Hóa Nụ Cười Hoàn Mỹ Tại SERENE" : "Remarkable Smile Makeovers at SERENE"}
          </h2>
          <p className="text-base sm:text-lg text-[#616E65]">
            {locale === "vi"
              ? "Chiêm ngưỡng những màn biến hóa nụ cười ngoạn mục và sự hài lòng tuyệt đối của khách hàng sau mỗi liệu trình thẩm mỹ."
              : "Witness breathtaking smile transformations and genuine patient delight after personalized clinical journeys."}
          </p>
        </div>

        {/* Categories Tab */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {galleryCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === cat.id
                  ? "bg-[#385A48] text-white shadow-md shadow-[#385A48]/20"
                  : "bg-[#EDE6DC] hover:bg-[#E2D8CB] text-[#4A423B]"
              }`}
            >
              {locale === "en" ? (
                cat.id === "veneer" ? "Porcelain Veneers" :
                cat.id === "invisalign" ? "Invisalign Aligners" :
                cat.id === "implant" ? "Dental Implants" : "Spa Sanctuary"
              ) : cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-[16/10] rounded-3xl overflow-hidden bg-[#EAE3D9] border border-[#E5DDD3] shadow-sm hover:shadow-2xl transition-all duration-500 cursor-pointer"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
