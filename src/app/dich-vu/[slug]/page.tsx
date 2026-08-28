"use client";

import React, { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/dental/Navbar";
import { Footer } from "@/components/dental/Footer";
import { BookingSection } from "@/components/dental/BookingSection";
import { ServiceFaqAccordion } from "@/components/dental/ServiceFaqAccordion";
import { servicesData } from "@/data/servicesData";
import { servicesDataEn } from "@/data/servicesDataEn";
import { useLanguage } from "@/context/LanguageContext";
import {
  ArrowLeft,
  Calendar,
  Clock,
  ShieldCheck,
  Sparkles,
  Award,
  CheckCircle2,
  HeartHandshake,
  Stethoscope,
  ChevronRight,
  Receipt,
} from "lucide-react";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const iconMap: Record<string, React.ElementType> = {
  ShieldCheck,
  Sparkles,
  Award,
  CheckCircle2,
  HeartHandshake,
};

export default function ServiceDetailPage({ params }: PageProps) {
  const resolvedParams = use(params);
  const { locale, t } = useLanguage();

  const dataSource = locale === "en" ? servicesDataEn : servicesData;
  const service = dataSource[resolvedParams.slug] || servicesData[resolvedParams.slug];

  if (!service) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F6F0] text-[#232926] font-sans antialiased">
      <Navbar />

      <main className="flex-1 pb-20">
        {/* Navigation Breadcrumb & Back button */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
          <div className="flex items-center justify-between">
            <Link
              href="/dich-vu"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#385A48] hover:text-[#274133] transition-colors py-2 px-3.5 rounded-full bg-white border border-[#E5DDD3] shadow-xs cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{locale === "vi" ? "Quay lại Danh Sách Dịch Vụ" : "Back to All Services"}</span>
            </Link>

            <div className="hidden sm:flex items-center gap-2 text-xs text-[#80776D]">
              <Link href="/" className="hover:text-[#385A48] transition-colors">
                {t.nav.home}
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <Link href="/dich-vu" className="hover:text-[#385A48] transition-colors">
                {t.nav.services}
              </Link>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-[#385A48] font-semibold">{service.title}</span>
            </div>
          </div>
        </section>

        {/* HERO BANNER SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#E5DDD3] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#EBF2ED] text-[#385A48] border border-[#385A48]/15">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
                  {service.category}
                </span>

                <h1 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#232926] leading-[1.2] text-balance">
                  {service.title}
                </h1>

                <p className="text-base sm:text-lg font-serif-luxury italic text-[#385A48]">
                  &ldquo;{service.subtitle}&rdquo;
                </p>
              </div>

              <p className="text-sm sm:text-base text-[#616E65] leading-relaxed">
                {service.fullDesc}
              </p>

              {/* Quick Specs */}
              <div className="grid grid-cols-2 gap-4 py-3 border-y border-[#F2ECE3]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#EBF2ED] text-[#385A48] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#80776D] font-medium">
                      {locale === "vi" ? "Thời gian thực hiện" : "Treatment Duration"}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#232926]">{service.duration}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF1E3] text-[#C5A880] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] text-[#80776D] font-medium">
                      {locale === "vi" ? "Chính sách bảo hành" : "Warranty Policy"}
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#232926]">{service.warranty}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#booking"
                  className="px-6 py-3 rounded-full bg-[#385A48] hover:bg-[#274133] text-white font-semibold text-sm transition-all flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#C5A880]" />
                  <span>{locale === "vi" ? "Đặt Lịch Thăm Khám Ngay" : "Book Clinical Consultation"}</span>
                </a>
                <Link
                  href={`/bang-gia?tab=${service.pricingTab}#bang-gia-list`}
                  className="px-6 py-3 rounded-full bg-[#FAF7F2] hover:bg-[#EDE6DC] text-[#232926] border border-[#E5DDD3] font-semibold text-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <Receipt className="w-4 h-4 text-[#385A48]" />
                  <span>{locale === "vi" ? "Xem Bảng Giá" : "View Pricing"}</span>
                </Link>
              </div>
            </div>

            {/* Right: Featured Hero Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md border border-[#E5DDD3]">
                <Image
                  src={service.heroImage}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* THƯ VIỆN ẢNH THỰC TẾ LIÊN QUAN */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#385A48] font-bold">
              {locale === "vi" ? "Thư Viện Thực Tế" : "Clinical Gallery"}
            </span>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#232926]">
              {locale === "vi" ? "Hình Ảnh Không Gian & Kết Quả Điều Trị" : "Sanctuary Ambience & Clinical Results"}
            </h2>
            <p className="text-xs sm:text-sm text-[#616E65]">
              {locale === "vi"
                ? "Mọi quy trình được thực hiện trực tiếp bởi đội ngũ chuyên gia trong không gian chuẩn Dental Spa vô trùng tuyệt đối."
                : "All procedures are performed directly by lead specialists in our 100% sterile luxury Dental Spa suites."}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.galleryImages.map((img, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl overflow-hidden border border-[#E5DDD3] shadow-xs group hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE3D9]">
                  <Image
                    src={img.url}
                    alt={img.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-1">
                  <h3 className="font-serif-luxury text-base sm:text-lg font-bold text-[#232926]">
                    {img.title}
                  </h3>
                  <p className="text-xs text-[#616E65] leading-relaxed">
                    {img.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* KEY BENEFITS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="bg-[#FAF7F2] rounded-3xl p-8 sm:p-12 border border-[#E5DDD3]">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#385A48] font-bold">
                {locale === "vi" ? "Ưu Thế Y Khoa" : "Clinical Excellence"}
              </span>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#232926]">
                {locale === "vi" ? "Tại Sao Khách Hàng Lựa Chọn SERENE?" : "Why Discerning Patients Choose SERENE"}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {service.keyBenefits.map((b, idx) => {
                const IconComponent = iconMap[b.iconName] || ShieldCheck;
                return (
                  <div
                    key={idx}
                    className="bg-white rounded-2xl p-6 border border-[#E5DDD3] shadow-xs space-y-3 flex flex-col justify-between"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#EBF2ED] text-[#385A48] flex items-center justify-center">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <h4 className="font-serif-luxury text-base font-bold text-[#232926]">
                        {b.title}
                      </h4>
                      <p className="text-xs text-[#616E65] leading-relaxed">
                        {b.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5-STEP CLINICAL WORKFLOW */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs uppercase tracking-widest text-[#385A48] font-bold">
              {locale === "vi" ? "Chuẩn Y Khoa Quốc Tế" : "Clinical Protocol"}
            </span>
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#232926]">
              {locale === "vi" ? "Quy Trình Thực Hiện Chuyên Sâu" : "5-Step Treatment Workflow"}
            </h2>
            <p className="text-xs sm:text-sm text-[#616E65]">
              {locale === "vi"
                ? "Mỗi bước điều trị đều được kiểm soát nghiêm ngặt theo tiêu chuẩn an toàn của Bộ Y Tế."
                : "Every phase is executed under strict international sterilization and clinical safety standards."}
            </p>
          </div>

          <div className="space-y-4">
            {service.clinicalSteps.map((step) => (
              <div
                key={step.step}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5DDD3] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group hover:border-[#385A48] transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#385A48] text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
                    0{step.step}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-serif-luxury text-lg font-bold text-[#232926] group-hover:text-[#385A48] transition-colors">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#616E65] leading-relaxed max-w-3xl">
                      {step.desc}
                    </p>
                  </div>
                </div>

                <span className="text-xs font-semibold text-[#70675D] bg-[#F2ECE3] px-3 py-1.5 rounded-full shrink-0">
                  {step.time}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* COMPARISON TABLE */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E5DDD3] shadow-sm">
            <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#385A48] font-bold">
                {locale === "vi" ? "So Sánh Công Nghệ" : "Comparative Analysis"}
              </span>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#232926]">
                {locale === "vi" ? "SERENE Dental Spa Khác Biệt Thế Nào?" : "How SERENE Differs from Traditional Care"}
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#E5DDD3]">
                    <th className="py-4 px-4 font-bold text-[#232926] w-1/3">
                      {locale === "vi" ? "Tiêu Chí Đánh Giá" : "Evaluation Criteria"}
                    </th>
                    <th className="py-4 px-4 font-bold text-[#385A48] bg-[#EBF2ED] rounded-t-xl w-1/3">
                      {locale === "vi" ? "Tại SERENE Dental Spa" : "At SERENE Dental Spa"}
                    </th>
                    <th className="py-4 px-4 font-bold text-[#80776D] w-1/3">
                      {locale === "vi" ? "Phương Pháp Truyền Thống" : "Traditional Dentistry"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F2ECE3]">
                  {service.comparison.map((item, idx) => (
                    <tr key={idx} className="hover:bg-[#FAF7F2]/60 transition-colors">
                      <td className="py-4 px-4 font-semibold text-[#232926]">{item.feature}</td>
                      <td className="py-4 px-4 font-bold text-[#385A48] bg-[#EBF2ED]/60">{item.serene}</td>
                      <td className="py-4 px-4 text-[#80776D]">{item.traditional}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* DOCTOR IN CHARGE */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="bg-[#385A48] text-white rounded-3xl p-8 sm:p-12 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-white/10 border-2 border-white/30 flex items-center justify-center text-white mb-4">
                <Stethoscope className="w-12 h-12" />
              </div>
              <h4 className="font-serif-luxury text-xl font-bold">{service.doctorInCharge.name}</h4>
              <p className="text-xs text-[#E5DDD3]">{service.doctorInCharge.role}</p>
              <span className="mt-2 text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/20">
                {service.doctorInCharge.exp}
              </span>
            </div>

            <div className="lg:col-span-8 border-t lg:border-t-0 lg:border-l border-white/20 pt-6 lg:pt-0 lg:pl-10 space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#C5A880] font-bold">
                {locale === "vi" ? "Lời Khuyên Bác Sĩ" : "Doctor's Advice"}
              </span>
              <p className="font-serif-luxury text-lg sm:text-xl italic text-white/95 leading-relaxed">
                &ldquo;{service.doctorInCharge.quote}&rdquo;
              </p>
              <div className="pt-2">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-[#385A48] hover:bg-[#FAF7F2] font-semibold text-xs transition-all shadow-sm cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#C5A880]" />
                  <span>{locale === "vi" ? "Đăng Ký Tư Vấn Cùng Bác Sĩ" : "Schedule 1-on-1 Consultation"}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQS ACCORDION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceFaqAccordion faqs={service.faqs} serviceTitle={service.title} />
        </section>

        {/* BOOKING SECTION */}
        <section id="booking" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <BookingSection />
        </section>
      </main>

      <Footer />
    </div>
  );
}
