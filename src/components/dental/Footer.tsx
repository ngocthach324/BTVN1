"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { locale, t } = useLanguage();

  return (
    <footer className="bg-[#243B2E] text-[#FAF7F2] pt-16 pb-12 border-t border-[#385A48]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#385A48]/50">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-2xl overflow-hidden shadow-md shadow-black/20">
                <Image
                  src="/favicon.svg"
                  alt="SERENE Dental Spa Logo"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <span className="font-serif-luxury text-2xl font-bold tracking-tight text-white">
                  SERENE
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-[#C6DACB] ml-2 px-1.5 py-0.5 rounded bg-[#385A48]">
                  Dental Spa
                </span>
              </div>
            </div>
            <p className="text-xs text-[#C6DACB] leading-relaxed">
              {t.footer.slogan}
            </p>
            <div className="pt-2 text-xs text-[#A9BDB0] space-y-1">
              <p>{locale === "vi" ? "Giấy phép hoạt động BYT số:" : "MoH Operating License:"} <strong>08924/BYT-GPHĐ</strong></p>
              <p>{locale === "vi" ? "Phụ trách chuyên môn:" : "Chief Medical Officer:"} <strong>TS. BS. Nguyễn Minh Đức</strong></p>
            </div>
          </div>

          {/* Col 2: Hanoi Branch */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="font-serif-luxury text-lg font-bold text-[#FAF7F2] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C5A880]" />
              {locale === "vi" ? "Chi Nhánh Hà Nội" : "Hanoi Clinic"}
            </h4>
            <p className="text-[#C6DACB]">
              {t.footer.hnAddress}
            </p>
            <p className="text-[#C6DACB] flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#C5A880]" /> (024) 3888 6868
            </p>
            <p className="text-[#C6DACB] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C5A880]" /> {t.footer.hoursDetail}
            </p>
          </div>

          {/* Col 3: HCMC Branch */}
          <div className="lg:col-span-3 space-y-3 text-xs">
            <h4 className="font-serif-luxury text-lg font-bold text-[#FAF7F2] flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C5A880]" />
              {locale === "vi" ? "Chi Nhánh TP. HCM" : "HCMC Clinic"}
            </h4>
            <p className="text-[#C6DACB]">
              {t.footer.hcmAddress}
            </p>
            <p className="text-[#C6DACB] flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#C5A880]" /> (028) 3999 8989
            </p>
            <p className="text-[#C6DACB] flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C5A880]" /> {t.footer.hoursDetail}
            </p>
          </div>

          {/* Col 4: Quick Links */}
          <div className="lg:col-span-2 space-y-3 text-xs">
            <h4 className="font-serif-luxury text-lg font-bold text-[#FAF7F2]">
              {t.footer.services}
            </h4>
            <ul className="space-y-2 text-[#C6DACB]">
              <li><Link href="/dich-vu/veneer" className="hover:text-white transition-colors">{t.services.items.veneer.title}</Link></li>
              <li><Link href="/dich-vu/invisalign" className="hover:text-white transition-colors">{t.services.items.invisalign.title}</Link></li>
              <li><Link href="/dich-vu/implant" className="hover:text-white transition-colors">{t.services.items.implant.title}</Link></li>
              <li><Link href="/dich-vu/tay-trang-rang" className="hover:text-white transition-colors">{t.services.items.whitening.title}</Link></li>
              <li><Link href="/dich-vu/spa-rang-mieng" className="hover:text-white transition-colors">{t.services.items.cleaning.title}</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#A9BDB0] gap-4">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-4">
            <Link href="/bang-gia" className="hover:text-white transition-colors">{t.nav.pricing}</Link>
            <span>•</span>
            <Link href="/thu-vien-anh" className="hover:text-white transition-colors">{t.nav.gallery}</Link>
            <span>•</span>
            <Link href="/uu-dai" className="hover:text-white transition-colors">{t.nav.offers}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
