"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Navbar } from "@/components/dental/Navbar";
import { Footer } from "@/components/dental/Footer";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface GalleryItem {
  id: number;
  category: string;
  title: string;
  image: string;
}

function GalleryCard({ item, index }: { item: GalleryItem; index: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -15px 0px",
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  const delayMs = (index % 3) * 180;

  return (
    <div
      ref={cardRef}
      style={{
        transitionDelay: isVisible ? `${delayMs}ms` : "0ms",
      }}
      className={`group relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#EAE3D9] border border-[#E5DDD3] shadow-sm hover:shadow-2xl transition-all duration-1000 ease-out cursor-pointer transform ${
        isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-12 scale-[0.97] pointer-events-none"
      }`}
    >
      <Image
        src={item.image}
        alt={item.title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
      />
    </div>
  );
}

export default function GalleryPage() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const { locale, t } = useLanguage();

  const categories = [
    { id: "all", label: locale === "vi" ? "Tất Cả Hình Ảnh" : "All Photos" },
    { id: "veneer", label: locale === "vi" ? "Dán Sứ Veneer" : "Porcelain Veneers" },
    { id: "invisalign", label: locale === "vi" ? "Niềng Răng Invisalign" : "Invisalign Aligners" },
    { id: "implant", label: locale === "vi" ? "Cấy Ghép Implant" : "Dental Implants" },
    { id: "space", label: locale === "vi" ? "Không Gian Dental Spa" : "Clinic Sanctuary" },
  ];

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      category: "space",
      title: "Sảnh Tiếp Đón Dental Spa",
      image: "/login_bg.jpg",
    },
    {
      id: 2,
      category: "veneer",
      title: "Dán Sứ Veneer Emax Master",
      image: "/service_veneer.jpg",
    },
    {
      id: 3,
      category: "invisalign",
      title: "Chỉnh Nha Khay Trong Suốt Invisalign",
      image: "/service_invisalign.jpg",
    },
    {
      id: 4,
      category: "implant",
      title: "Cấy Ghép Implant Kỹ Thuật Số",
      image: "/service_implant.jpg",
    },
    {
      id: 5,
      category: "space",
      title: "Phòng Trị Liệu Thư Giãn Thảo Mộc",
      image: "/service_cleaning.jpg",
    },
    {
      id: 6,
      category: "veneer",
      title: "Tạo Hình Nụ Cười Thẩm Mỹ",
      image: "/service_gum.jpg",
    },
    {
      id: 7,
      category: "space",
      title: "Tẩy Trắng Răng Laser Whitening Spa",
      image: "/service_whitening.jpg",
    },
    {
      id: 8,
      category: "veneer",
      title: "Nụ Cười Tự Nhiên Chuẩn Tỷ Lệ Vàng",
      image: "/Gemini_Generated_Image_52vs6152vs6152vs.png",
    },
    {
      id: 9,
      category: "invisalign",
      title: "Khay Niềng Vô Hình SmartTrack Hoa Kỳ",
      image: "/service_invisalign.jpg",
    },
    {
      id: 10,
      category: "implant",
      title: "Trụ Implant Thụy Sĩ Tương Thích Sinh Học",
      image: "/service_implant.jpg",
    },
    {
      id: 11,
      category: "space",
      title: "Không Gian Nghỉ Dưỡng Y Khoa",
      image: "/service_cleaning.jpg",
    },
    {
      id: 12,
      category: "invisalign",
      title: "Nụ Cười Rạng Rỡ Sau Liệu Trình",
      image: "/service_invisalign.jpg",
    },
  ];

  const filteredItems =
    selectedFilter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedFilter);

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F0] text-[#232926] font-sans antialiased">
      <Navbar />

      <main className="flex-1 pt-10 pb-24">
        {/* Banner Header */}
        <section className="py-10 sm:py-14 bg-gradient-to-b from-[#FAF7F2] to-[#F9F6F0] border-b border-[#EAE3D9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
              {t.gallery.badge}
            </div>
            <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-bold text-[#232926]">
              {t.gallery.title}
            </h1>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#616E65] leading-relaxed">
              {t.gallery.subtitle}
            </p>
          </div>
        </section>

        {/* Filter Buttons */}
        <section className="py-5 sm:py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedFilter(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  selectedFilter === cat.id
                    ? "bg-[#385A48] text-white shadow-md shadow-[#385A48]/20"
                    : "bg-[#EDE6DC] hover:bg-[#E2D8CB] text-[#4A423B]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="pt-2 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item, idx) => (
              <GalleryCard
                key={`${selectedFilter}-${item.id}`}
                item={item}
                index={idx}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
