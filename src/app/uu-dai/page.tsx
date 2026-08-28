"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Navbar } from "@/components/dental/Navbar";
import { Footer } from "@/components/dental/Footer";
import {
  Sparkles,
  Gift,
  Clock,
  CheckCircle2,
  Send,
  Loader2,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PromotionsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { locale, t } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    package: "veneer",
    branch: "hanoi",
  });
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [generatedCode, setGeneratedCode] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const categories = [
    { id: "all", label: locale === "vi" ? "Tất Cả Ưu Đãi" : "All Privileges" },
    { id: "veneer", label: locale === "vi" ? "Dán Sứ Veneer" : "Porcelain Veneers" },
    { id: "invisalign", label: locale === "vi" ? "Niềng Răng Trong Suốt" : "Invisalign Aligners" },
    { id: "implant", label: locale === "vi" ? "Cấy Ghép Implant" : "Dental Implants" },
    { id: "spa", label: locale === "vi" ? "Combo Dental Spa" : "Dental Spa Combos" },
  ];

  const promos = [
    {
      id: "veneer",
      category: "veneer",
      title: locale === "vi" ? "Gói Phục Hình Dán Sứ Veneer Emax Master" : "Emax Master Non-Prep Veneers Package",
      discount: locale === "vi" ? "GIẢM 20%" : "20% OFF",
      originalPrice: locale === "vi" ? "Từ 8.000.000đ/răng" : "From $320/tooth",
      promoPrice: locale === "vi" ? "Từ 6.400.000đ/răng" : "From $256/tooth",
      slots: locale === "vi" ? "Chỉ còn 5 suất" : "5 slots remaining",
      gifts: locale === "vi" ? [
        "Tặng 01 gói Tẩy Trắng Răng Laser Whitening trị giá 3.500.000đ",
        "Miễn phí Thiết Kế Nụ Cười Kỹ Thuật Số 3D (DSD)",
        "Thẻ bảo hành điện tử chính hãng Emax Thụy Sĩ 15 năm",
      ] : [
        "Complimentary Laser Whitening session ($140 value)",
        "Free 3D Digital Smile Design (DSD) simulation",
        "15-Year genuine Swiss Emax digital warranty card",
      ],
      image: "/service_veneer.jpg",
      badge: locale === "vi" ? "Ưu Đãi Hot Nhất" : "Top Popular",
    },
    {
      id: "invisalign",
      category: "invisalign",
      title: locale === "vi" ? "Niềng Răng Khay Trong Suốt Invisalign Hoa Kỳ" : "USA Invisalign Clear Aligners Subsidy",
      discount: locale === "vi" ? "TÀI TRỢ 10.000.000Đ" : "SAVE $400",
      originalPrice: locale === "vi" ? "Gói từ 60.000.000đ" : "From $2,400",
      promoPrice: locale === "vi" ? "Chỉ từ 50.000.000đ" : "From $2,000",
      slots: locale === "vi" ? "Chỉ còn 8 suất" : "8 slots remaining",
      gifts: locale === "vi" ? [
        "Miễn phí chụp phim & Quét dấu răng 3D iTero Element 5D trị giá 2.500.000đ",
        "Tặng bộ hàm duy trì Vivera chính hãng sau tháo niềng",
        "Hỗ trợ trả góp 0% lãi suất linh hoạt chỉ từ 1.500.000đ/tháng",
      ] : [
        "Free iTero Element 5D 3D digital scan ($100 value)",
        "Complimentary official Vivera retainers set",
        "0% interest monthly installment plan options",
      ],
      image: "/service_invisalign.jpg",
      badge: locale === "vi" ? "Công Nghệ Hoa Kỳ" : "US Patented Tech",
    },
    {
      id: "implant",
      category: "implant",
      title: locale === "vi" ? "Trồng Răng Implant Straumann Thụy Sĩ" : "Swiss Straumann Dental Implant Package",
      discount: locale === "vi" ? "TẶNG RĂNG SỨ CAO CẤP" : "FREE PORCELAIN CROWN",
      originalPrice: locale === "vi" ? "Trụ chính hãng Thụy Sĩ" : "Genuine Swiss Fixture",
      promoPrice: locale === "vi" ? "Tiết kiệm 5.000.000đ/trụ" : "Save $200 per fixture",
      slots: locale === "vi" ? "Chỉ còn 6 suất" : "6 slots remaining",
      gifts: locale === "vi" ? [
        "Miễn phí 100% chụp phim CT Cone Beam 3D khảo sát xương hàm",
        "Tặng mão toàn sứ cao cấp gắn cố định trên trụ Implant",
        "Bảo hành tích hợp xương vĩnh viễn toàn cầu",
      ] : [
        "100% Free 3D Cone Beam CT surgical assessment",
        "Free monolithic porcelain crown on implant abutment",
        "Lifetime global osseointegration warranty",
      ],
      image: "/service_implant.jpg",
      badge: locale === "vi" ? "Bảo Hành Toàn Cầu" : "Global Warranty",
    },
    {
      id: "spa",
      category: "spa",
      title: locale === "vi" ? "Combo Dental Spa Cặp Đôi (2 Người)" : "Couples Dental Spa Sanctuary (2 Persons)",
      discount: locale === "vi" ? "GIẢM 60%" : "60% OFF",
      originalPrice: locale === "vi" ? "1.600.000đ" : "$64",
      promoPrice: locale === "vi" ? "599.000đ (2 người)" : "$24 (2 persons)",
      slots: locale === "vi" ? "Áp dụng trong tuần" : "Weekdays offer",
      gifts: locale === "vi" ? [
        "Lấy cao răng siêu âm không ê buốt + Đánh bóng men răng",
        "Liệu pháp xông tinh dầu thảo mộc hữu cơ thư giãn",
        "Tặng voucher giảm 1.000.000đ cho lần thẩm mỹ tiếp theo",
      ] : [
        "Ultrasonic gentle scaling & fine diamond polish",
        "Organic herbal aromatherapy & head relaxation",
        "Special voucher towards subsequent aesthetic care",
      ],
      image: "/service_cleaning.jpg",
      badge: locale === "vi" ? "Trải Nghiệm Thư Giãn" : "Spa Retreat",
    },
  ];

  const filteredPromos =
    activeCategory === "all"
      ? promos
      : promos.filter((p) => p.category === activeCategory);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg(locale === "vi" ? "Vui lòng nhập họ tên và số điện thoại." : "Please fill in your name and phone number.");
      return;
    }

    setLoading(true);
    const randomCode = `SERENE-VIP${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      const { claimVoucherAction } = await import("@/server/actions/booking.actions");
      const res = await claimVoucherAction({
        fullName: formData.name,
        phone: formData.phone,
        voucherPackage: formData.package,
        branch: formData.branch,
        voucherCode: randomCode,
      });

      if (!res.success) {
        setErrorMsg(res.error || (locale === "vi" ? "Không thể đăng ký ưu đãi lúc này." : "Could not claim voucher right now."));
        return;
      }

      setGeneratedCode(randomCode);
      setIsSubmitted(true);
    } catch {
      setErrorMsg(locale === "vi" ? "Lỗi kết nối khi đăng ký mã ưu đãi." : "Network error registering voucher.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F0] text-[#232926] font-sans antialiased">
      <Navbar />

      <main className="flex-1 pt-10 pb-20">
        {/* Banner Header */}
        <section className="py-16 bg-gradient-to-b from-[#FAF7F2] to-[#F9F6F0] border-b border-[#EAE3D9]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#385A48] text-xs font-bold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
              {t.offers.badge}
            </div>
            <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-bold text-[#232926]">
              {t.offers.title}
            </h1>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#616E65] leading-relaxed">
              {t.offers.subtitle}
            </p>
          </div>
        </section>

        {/* Filter Categories */}
        <section className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-6 py-3 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-[#385A48] text-white shadow-md shadow-[#385A48]/20"
                    : "bg-[#EDE6DC] hover:bg-[#E2D8CB] text-[#4A423B]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        {/* Promo Grid */}
        <section className="py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredPromos.map((item) => (
              <div
                key={item.id}
                className="rounded-3xl bg-white border border-[#E5DDD3] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row group"
              >
                {/* Visual Image */}
                <div className="relative md:w-5/12 aspect-[4/3] md:aspect-auto bg-[#EAE3D9] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#385A48] text-white text-[10px] font-bold uppercase tracking-wider shadow-md">
                      {item.badge}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 md:p-8 md:w-7/12 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-black text-rose-600 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-100">
                        {item.discount}
                      </span>
                      <span className="text-[11px] text-[#70675D] flex items-center gap-1 font-medium">
                        <Clock className="w-3 h-3 text-[#C5A880]" />
                        {item.slots}
                      </span>
                    </div>

                    <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#232926] leading-tight">
                      {item.title}
                    </h3>

                    <div className="flex items-baseline gap-2 pt-1">
                      <span className="text-xl font-extrabold text-[#385A48] font-mono">
                        {item.promoPrice}
                      </span>
                      <span className="text-xs text-[#8A8279] line-through">
                        {item.originalPrice}
                      </span>
                    </div>

                    {/* Gifts checklist */}
                    <div className="space-y-2 pt-2 border-t border-[#F2ECE3]">
                      {item.gifts.map((g, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[#473F38]">
                          <Gift className="w-3.5 h-3.5 text-[#385A48] shrink-0 mt-0.5" />
                          <span className="leading-snug">{g}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <a
                    href="#claim-form"
                    onClick={() => setFormData({ ...formData, package: item.id })}
                    className="w-full py-3 rounded-xl bg-[#FAF7F2] hover:bg-[#385A48] text-[#2D4737] hover:text-white font-bold text-xs uppercase tracking-wider text-center border border-[#E5DDD3] hover:border-[#385A48] transition-all cursor-pointer block"
                  >
                    {t.offers.claimBtn}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Claim Form Section */}
        <section id="claim-form" className="py-12 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white border border-[#E5DDD3] shadow-xl p-8 sm:p-12">
            {isSubmitted ? (
              <div className="text-center py-8 space-y-4 animate-in zoom-in duration-300">
                <div className="w-16 h-16 rounded-full bg-[#EBF2ED] text-[#385A48] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-serif-luxury text-3xl font-bold text-[#232926]">
                  {locale === "vi" ? "Đăng Ký Nhận Ưu Đãi Thành Công!" : "Voucher Code Reserved Successfully!"}
                </h3>
                <p className="text-xs sm:text-sm text-[#70675D] max-w-md mx-auto">
                  {locale === "vi" ? "Mã ưu đãi độc quyền dành cho bạn:" : "Your personalized exclusive voucher code:"}
                </p>
                <div className="p-4 rounded-2xl bg-[#FAF7F2] border-2 border-dashed border-[#385A48] inline-block">
                  <span className="font-mono text-2xl font-black text-[#385A48] tracking-wider">
                    {generatedCode}
                  </span>
                </div>
                <p className="text-xs text-[#70675D]">
                  {locale === "vi" ? "Chúng tôi sẽ gọi xác nhận và giữ mã ưu đãi trong vòng 24 giờ." : "Our team will contact you within 24 hours to hold this voucher."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="text-center space-y-2">
                  <span className="text-[11px] font-bold text-[#385A48] tracking-widest uppercase bg-[#EBF2ED] px-3 py-1 rounded-full">
                    {locale === "vi" ? "ĐĂNG KÝ GIỮ SUẤT ƯU ĐÃI" : "RESERVE YOUR VOUCHER"}
                  </span>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#232926]">
                    {locale === "vi" ? "Nhận Mã Giảm Giá Trực Tuyến" : "Get Your Online Discount Code"}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#4A423B] mb-1.5">
                      {t.booking.fullName}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={locale === "vi" ? "Nguyễn Văn A" : "Full Name"}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E0D7CB] focus:border-[#385A48] text-xs font-medium outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#4A423B] mb-1.5">
                      {t.booking.phone}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0988 250 606"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E0D7CB] focus:border-[#385A48] text-xs font-medium outline-none"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-[#385A48] hover:bg-[#274133] text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#385A48]/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{t.booking.submitting}</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{t.offers.claimBtn}</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
