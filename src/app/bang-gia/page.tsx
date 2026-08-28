"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Navbar } from "@/components/dental/Navbar";
import { Footer } from "@/components/dental/Footer";
import { BookingSection } from "@/components/dental/BookingSection";
import { Sparkles, Check, ArrowRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

type PricingCategory = "veneer" | "ortho" | "implant" | "general";

function PricingContent() {
  const searchParams = useSearchParams();
  const { locale, t } = useLanguage();

  const tabParam = searchParams.get("tab") as PricingCategory | null;
  const initialTab: PricingCategory =
    tabParam && ["veneer", "ortho", "implant", "general"].includes(tabParam)
      ? tabParam
      : "veneer";

  const [selectedTab, setSelectedTab] = useState<PricingCategory | null>(null);
  const activeTab = selectedTab ?? initialTab;

  useEffect(() => {
    if (tabParam) {
      const element = document.getElementById("bang-gia-list");
      if (element) {
        const yOffset = -116;
        const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  }, [tabParam]);

  const pricingData: Record<
    PricingCategory,
    {
      name: string;
      price: string;
      unit: string;
      warranty: string;
      popular: boolean;
      desc: string;
    }[]
  > = {
    veneer: [
      {
        name: locale === "vi" ? "Veneer Emax CAD/CAM (Đức)" : "Emax CAD/CAM Veneer (Germany)",
        price: locale === "vi" ? "6.500.000đ" : "$260",
        unit: locale === "vi" ? "/ răng" : "/ tooth",
        warranty: locale === "vi" ? "10 Năm" : "10 Years",
        popular: false,
        desc: locale === "vi" ? "Sứ thủy tinh cao cấp, màu sắc tự nhiên, phù hợp mọi khuôn miệng." : "High-grade glass ceramic, natural translucent aesthetics.",
      },
      {
        name: locale === "vi" ? "Veneer Emax Press Đắp Lớp Thủ Công" : "Emax Press Hand-Layered Veneer",
        price: locale === "vi" ? "8.500.000đ" : "$340",
        unit: locale === "vi" ? "/ răng" : "/ tooth",
        warranty: locale === "vi" ? "15 Năm" : "15 Years",
        popular: true,
        desc: locale === "vi" ? "Nghệ nhân đắp tay từng lớp sứ, độ bóng và thấu quang như răng thật." : "Artisan multi-layered ceramic mimicking natural enamel optics.",
      },
      {
        name: locale === "vi" ? "Veneer Lisi Press Siêu Mỏng (Nhật Bản)" : "Lisi Press Ultra-Thin Veneer (Japan)",
        price: locale === "vi" ? "10.000.000đ" : "$400",
        unit: locale === "vi" ? "/ răng" : "/ tooth",
        warranty: locale === "vi" ? "20 Năm" : "20 Years",
        popular: false,
        desc: locale === "vi" ? "Độ mỏng 0.2mm không mài răng, chịu lực trên 500 MPa siêu bền bỉ." : "0.2mm non-prep thickness, enduring 500+ MPa strength.",
      },
      {
        name: locale === "vi" ? "Veneer Diamond Sứ Kim Cương Nguyên Khối" : "Diamond Monolithic Crystal Veneer",
        price: locale === "vi" ? "13.500.000đ" : "$540",
        unit: locale === "vi" ? "/ răng" : "/ tooth",
        warranty: locale === "vi" ? "Trọn Đời" : "Lifetime",
        popular: false,
        desc: locale === "vi" ? "Phủ vi tinh thể kim cương cao cấp, chống bám màu ố vàng trọn đời." : "Diamond micro-crystal coating, lifetime stain resistance.",
      },
    ],
    ortho: [
      {
        name: locale === "vi" ? "Niềng Răng Mắc Cài Kim Loại Tự Buộc" : "Self-Ligating Metal Braces",
        price: locale === "vi" ? "32.000.000đ" : "$1,280",
        unit: locale === "vi" ? "/ trọn gói" : "/ full package",
        warranty: locale === "vi" ? "Cam kết tiến độ" : "Guaranteed Results",
        popular: false,
        desc: locale === "vi" ? "Lực kéo sinh học ổn định, rút ngắn thời gian điều trị 4 - 6 tháng." : "Continuous bio-force shortening treatment by 4-6 months.",
      },
      {
        name: locale === "vi" ? "Niềng Răng Mắc Cài Sứ Thẩm Mỹ Sapphire" : "Sapphire Clear Ceramic Braces",
        price: locale === "vi" ? "42.000.000đ" : "$1,680",
        unit: locale === "vi" ? "/ trọn gói" : "/ full package",
        warranty: locale === "vi" ? "Cam kết tiến độ" : "Guaranteed Results",
        popular: false,
        desc: locale === "vi" ? "Hạt mắc cài trong suốt tiệp màu men răng, thẩm mỹ cao khi giao tiếp." : "Crystal-clear brackets blending seamlessly with natural teeth.",
      },
      {
        name: locale === "vi" ? "Invisalign First (Chỉnh nha trẻ em)" : "Invisalign First (Pediatric Ortho)",
        price: locale === "vi" ? "45.000.000đ" : "$1,800",
        unit: locale === "vi" ? "/ liệu trình" : "/ treatment",
        warranty: locale === "vi" ? "Chính hãng Mỹ" : "US Certified",
        popular: false,
        desc: locale === "vi" ? "Định hình xương hàm sớm cho trẻ, hạn chế tối đa nhổ răng khi lớn." : "Early arch expansion preventing future permanent extractions.",
      },
      {
        name: locale === "vi" ? "Invisalign Comprehensive (Toàn diện)" : "Invisalign Comprehensive (Adults)",
        price: locale === "vi" ? "85.000.000đ" : "$3,400",
        unit: locale === "vi" ? "/ trọn gói" : "/ full package",
        warranty: locale === "vi" ? "Bảo hiểm 5 năm" : "5-Yr Warranty",
        popular: true,
        desc: locale === "vi" ? "Khay niềng không giới hạn, giải quyết triệt để các ca hô móm phức tạp." : "Unlimited aligners resolving severe crowding and complex malocclusion.",
      },
    ],
    implant: [
      {
        name: locale === "vi" ? "Trụ Implant Dentium (Hàn Quốc / Mỹ)" : "Dentium Implant Fixture (USA / Korea)",
        price: locale === "vi" ? "14.500.000đ" : "$580",
        unit: locale === "vi" ? "/ trụ" : "/ fixture",
        warranty: locale === "vi" ? "15 Năm" : "15 Years",
        popular: false,
        desc: locale === "vi" ? "Trụ titan nguyên chất tương thích sinh học cao, chi phí hợp lý." : "Pure titanium fixture with proven osseointegration.",
      },
      {
        name: locale === "vi" ? "Trụ Implant Neodent (Thụy Sĩ)" : "Neodent Hydrophilic Implant (Switzerland)",
        price: locale === "vi" ? "18.000.000đ" : "$720",
        unit: locale === "vi" ? "/ trụ" : "/ fixture",
        warranty: locale === "vi" ? "25 Năm" : "25 Years",
        popular: true,
        desc: locale === "vi" ? "Bề mặt ưa nước Acqua, lành thương nhanh chóng sau 6 - 8 tuần." : "Acqua hydrophilic surface enabling rapid 6-8 week bone healing.",
      },
      {
        name: locale === "vi" ? "Trụ Implant Straumann SLA Active (Thụy Sĩ)" : "Straumann SLA Active Premium (Switzerland)",
        price: locale === "vi" ? "32.000.000đ" : "$1,280",
        unit: locale === "vi" ? "/ trụ" : "/ fixture",
        warranty: locale === "vi" ? "Trọn Đời" : "Lifetime",
        popular: false,
        desc: locale === "vi" ? "Dòng trụ số 1 thế giới, tích hợp xương hàm nhanh chỉ sau 3 tuần." : "World-renowned #1 implant system, rapid 3-4 week osseointegration.",
      },
      {
        name: locale === "vi" ? "Trồng Răng Toàn Hàm All-on-4 / All-on-6" : "Full-Arch All-on-4 / All-on-6 Rehab",
        price: locale === "vi" ? "120.000.000đ" : "$4,800",
        unit: locale === "vi" ? "/ hàm" : "/ arch",
        warranty: locale === "vi" ? "Trọn Đời" : "Lifetime",
        popular: false,
        desc: locale === "vi" ? "Phục hồi toàn bộ hàm răng đã mất chỉ với 4 hoặc 6 trụ nâng đỡ vững chắc." : "Complete fixed arch restoration supported on 4 or 6 strategic fixtures.",
      },
    ],
    general: [
      {
        name: locale === "vi" ? "Cạo Vôi Răng & Đánh Bóng Siêu Âm Dental Spa" : "Ultrasonic Dental Spa Scaling & Polish",
        price: locale === "vi" ? "350.000đ" : "$14",
        unit: locale === "vi" ? "/ lượt" : "/ session",
        warranty: locale === "vi" ? "Chăm sóc định kỳ" : "Regular Care",
        popular: true,
        desc: locale === "vi" ? "Làm sạch mảng bám êm ái kết hợp thư giãn tinh dầu thảo mộc." : "Piezotome gentle scaling with organic aromatherapy wellness.",
      },
      {
        name: locale === "vi" ? "Tẩy Trắng Răng Laser Whitening Hoa Kỳ" : "USA Cold Laser Teeth Whitening",
        price: locale === "vi" ? "2.500.000đ" : "$100",
        unit: locale === "vi" ? "/ buổi" : "/ session",
        warranty: locale === "vi" ? "Bật 3 - 5 tone" : "3-5 Shades Brighter",
        popular: false,
        desc: locale === "vi" ? "Ánh sáng laser lạnh kích hoạt gel khoáng, bật 3 - 5 tone không ê buốt." : "Cold laser activating mineral whitening gel without tooth sensitivity.",
      },
      {
        name: locale === "vi" ? "Nhổ Răng Khôn Sóng Siêu Âm Piezotome" : "Piezotome Ultrasonic Wisdom Tooth Removal",
        price: locale === "vi" ? "1.500.000đ" : "$60",
        unit: locale === "vi" ? "/ răng" : "/ tooth",
        warranty: locale === "vi" ? "Theo dõi 24/7" : "24/7 Care",
        popular: false,
        desc: locale === "vi" ? "Cắt tách chân răng nhẹ nhàng bằng sóng siêu âm, lành thương sau 24h." : "Ultrasonic micro-vibrations ensuring painless rapid recovery.",
      },
      {
        name: locale === "vi" ? "Hàn Trám Răng Thẩm Mỹ Composite Laser" : "Laser Composite Aesthetic Filling",
        price: locale === "vi" ? "400.000đ" : "$16",
        unit: locale === "vi" ? "/ răng" : "/ tooth",
        warranty: locale === "vi" ? "3 Năm" : "3 Years",
        popular: false,
        desc: locale === "vi" ? "Tái tạo hình thể và màu sắc tự nhiên, ngăn ngừa sâu răng tái phát." : "Natural tooth morphology restoration preventing recurrent decay.",
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F0] text-[#232926] font-sans antialiased">
      <Navbar />

      <main className="flex-1 pt-10 pb-20">
        {/* Header */}
        <section className="py-16 bg-gradient-to-b from-[#FAF7F2] to-[#F9F6F0] border-b border-[#EAE3D9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
              {t.pricing.badge}
            </div>
            <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-bold text-[#232926]">
              {t.pricing.title}
            </h1>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#616E65] leading-relaxed">
              {t.pricing.subtitle}
            </p>
          </div>
        </section>

        {/* Category Tabs */}
        <section id="bang-gia-list" className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-[116px]">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setSelectedTab("veneer")}
              className={`px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "veneer"
                  ? "bg-[#385A48] text-white shadow-md shadow-[#385A48]/20"
                  : "bg-[#EDE6DC] hover:bg-[#E2D8CB] text-[#4A423B]"
              }`}
            >
              {t.pricing.categoryVeneer}
            </button>
            <button
              onClick={() => setSelectedTab("ortho")}
              className={`px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "ortho"
                  ? "bg-[#385A48] text-white shadow-md shadow-[#385A48]/20"
                  : "bg-[#EDE6DC] hover:bg-[#E2D8CB] text-[#4A423B]"
              }`}
            >
              {t.pricing.categoryInvisalign}
            </button>
            <button
              onClick={() => setSelectedTab("implant")}
              className={`px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "implant"
                  ? "bg-[#385A48] text-white shadow-md shadow-[#385A48]/20"
                  : "bg-[#EDE6DC] hover:bg-[#E2D8CB] text-[#4A423B]"
              }`}
            >
              {t.pricing.categoryImplant}
            </button>
            <button
              onClick={() => setSelectedTab("general")}
              className={`px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeTab === "general"
                  ? "bg-[#385A48] text-white shadow-md shadow-[#385A48]/20"
                  : "bg-[#EDE6DC] hover:bg-[#E2D8CB] text-[#4A423B]"
              }`}
            >
              {t.pricing.categorySpa}
            </button>
          </div>
        </section>

        {/* Pricing Cards Grid */}
        <section className="py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pricingData[activeTab].map((item, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 relative bg-white border ${
                  item.popular
                    ? "border-[#385A48] shadow-xl ring-2 ring-[#385A48]/10"
                    : "border-[#E5DDD3] shadow-sm hover:shadow-md"
                }`}
              >
                {item.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#385A48] text-white text-[10px] font-bold uppercase tracking-wider shadow-sm whitespace-nowrap">
                    {locale === "vi" ? "Đề Xuất Phổ Biến" : "Most Popular Choice"}
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#385A48] bg-[#EBF2ED] px-2.5 py-1 rounded-full">
                      {t.pricing.warrantyTag}: {item.warranty}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif-luxury text-xl font-bold text-[#232926] min-h-[56px] flex items-center leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#70675D] mt-2 leading-relaxed line-clamp-2 min-h-[36px]">
                      {item.desc}
                    </p>
                  </div>

                  <div className="py-4 border-y border-[#F2ECE3]">
                    <span className="text-2xl font-extrabold text-[#385A48] block tracking-tight">
                      {item.price}
                    </span>
                    <span className="text-xs text-[#8A8279]">{item.unit}</span>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[#473F38]">
                      <Check className="w-4 h-4 text-[#385A48] shrink-0" />
                      <span>{locale === "vi" ? "Thăm khám & Chụp CT 3D miễn phí" : "Free Examination & 3D CT Scan"}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-[#473F38]">
                      <Check className="w-4 h-4 text-[#385A48] shrink-0" />
                      <span>{locale === "vi" ? "Hợp đồng bảo hành điện tử chính hãng" : "Authentic Worldwide Digital Warranty"}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6">
                  <a
                    href="#booking"
                    className={`w-full py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                      item.popular
                        ? "bg-[#385A48] text-white hover:bg-[#274133] shadow-md shadow-[#385A48]/20"
                        : "bg-[#EAE3D9] text-[#232926] hover:bg-[#DDD4C7]"
                    }`}
                  >
                    <span>{locale === "vi" ? "Nhận Báo Giá Chi Tiết" : "Get Detailed Estimate"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Booking Form Integration */}
        <section className="mt-8">
          <BookingSection />
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default function PricingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F9F6F0]" />}>
      <PricingContent />
    </Suspense>
  );
}
