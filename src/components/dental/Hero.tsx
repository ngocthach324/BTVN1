"use client";

import React from "react";
import Image from "next/image";
import { Calendar, CheckCircle2, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#F9F6F0]">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/Gemini_Generated_Image_52vs6152vs6152vs.png"
          alt="SERENE Dental Clinic - Không gian nha khoa nghỉ dưỡng thư giãn"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center md:object-right filter brightness-[0.98]"
        />
        {/* Soft atmospheric gradient overlays tailored to warm beige and green */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#F9F6F0]/95 via-[#F9F6F0]/80 to-transparent from-0% via-[45%] to-[75%]" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Main Headline & Call To Actions */}
          <div className="lg:col-span-7 max-w-2xl space-y-7 text-left">
            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-[#1F2522] leading-[1.12]">
                Kiến tạo nụ cười hoàn mỹ trong{" "}
                <span className="text-[#385A48] italic relative inline-block font-normal">
                  không gian xanh
                  <svg
                    className="absolute -bottom-2 left-0 w-full text-[#C5A880]/60 -z-10"
                    height="8"
                    viewBox="0 0 100 8"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0 5 Q 50 0 100 5"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                  </svg>
                </span>{" "}
                thư thái.
              </h1>
              <p className="text-base sm:text-lg text-[#556059] leading-relaxed max-w-xl font-normal pt-1">
                Trải nghiệm nha khoa chuẩn Thụy Sĩ nhẹ nhàng, không đau buốt, bảo tồn tối đa răng thật trong không gian nghỉ dưỡng an yên.
              </p>
            </div>

            {/* Highlights List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#2E3631] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#385A48] flex-shrink-0" />
                <span>Bác sĩ chuyên khoa I, đào tạo Thụy Sĩ</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#2E3631] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#385A48] flex-shrink-0" />
                <span>Công nghệ dán sứ & cấy ghép không đau</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#2E3631] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#385A48] flex-shrink-0" />
                <span>Không gian vô trùng chuẩn quốc tế</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-[#2E3631] font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#385A48] flex-shrink-0" />
                <span>Bảo hành chính hãng điện tử trọn đời</span>
              </div>
            </div>

            {/* Buttons Group */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
              <a
                href="#booking"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#385A48] text-white font-semibold text-sm tracking-wide shadow-md shadow-[#385A48]/25 hover:bg-[#274133] hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                <Calendar className="w-4 h-4 text-[#C5A880]" />
                <span>Đặt Lịch Khám Miễn Phí</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white/90 hover:bg-white text-[#2B3530] font-semibold text-sm border border-[#E0D7CB] shadow-xs hover:shadow-sm hover:border-[#385A48]/40 transition-all duration-200"
              >
                <span>Bảng Giá & Dịch Vụ</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
