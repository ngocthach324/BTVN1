"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Menu, X, ChevronRight, User } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { locale, setLocale, t } = useLanguage();
  const { user, profileName, role, signOut } = useAuth();

  const profileHref = role === "doctor" || role === "admin" ? "/doctor-profile" : "/patient-profile";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const displayName =
    profileName ||
    (user?.user_metadata?.full_name as string) ||
    user?.email?.split("@")[0] ||
    (locale === "vi" ? "Bệnh nhân" : "Patient");

  return (
    <>
      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass-nav py-3.5 shadow-sm border-b border-[#E4DDD2]"
            : "bg-[#F9F6F0]/90 backdrop-blur-md py-4 sm:py-5 border-b border-[#E4DDD2]/60"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-10 h-10 rounded-2xl overflow-hidden shadow-md shadow-[#274133]/20 group-hover:scale-105 transition-transform">
              <Image
                src="/favicon.svg"
                alt="SERENE Dental Spa Logo"
                width={40}
                height={40}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif-luxury text-2xl font-bold tracking-tight text-[#232926]">
                  SERENE
                </span>
                <span className="text-[10px] tracking-widest uppercase font-semibold text-[#385A48] px-1.5 py-0.5 rounded bg-[#EBF2ED]">
                  Dental Spa
                </span>
              </div>
              <p className="text-[11px] text-[#70675D] tracking-wider uppercase font-medium">
                {t.nav.brandSubtitle}
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-8 text-[14px] font-medium text-[#463F38]">
            <Link href="/dich-vu" className="hover:text-[#385A48] transition-colors">
              {t.nav.services}
            </Link>
            <Link href="/bang-gia" className="hover:text-[#385A48] transition-colors">
              {t.nav.pricing}
            </Link>
            <Link href="/thu-vien-anh" className="hover:text-[#385A48] transition-colors">
              {t.nav.gallery}
            </Link>
            <Link href="/uu-dai" className="relative hover:text-[#385A48] transition-colors flex items-center gap-1.5">
              <span>{t.nav.offers}</span>
              <span className="px-1.5 py-0.5 rounded-full bg-[#C5A880] text-white text-[9px] font-black uppercase tracking-wider">
                {t.nav.hotBadge}
              </span>
            </Link>
          </nav>

          {/* Action CTAs & i18n Switcher */}
          <div className="hidden sm:flex items-center gap-3 shrink-0">
            {/* i18n Language Selector (VI / EN) */}
            <div className="flex items-center p-0.5 rounded-full bg-[#EAE3D9]/70 border border-[#DDD4C7] text-[11px] font-bold shrink-0">
              <button
                type="button"
                onClick={() => setLocale("vi")}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  locale === "vi"
                    ? "bg-[#385A48] text-white shadow-2xs"
                    : "text-[#70675D] hover:text-[#232926]"
                }`}
                title="Tiếng Việt"
              >
                VI
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  locale === "en"
                    ? "bg-[#385A48] text-white shadow-2xs"
                    : "text-[#70675D] hover:text-[#232926]"
                }`}
                title="English"
              >
                EN
              </button>
            </div>

            {user ? (
              <Link
                href={profileHref}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#2D4737] text-xs font-semibold border border-[#C6DACB] hover:border-[#385A48] transition-colors group shrink-0"
              >
                <div className="w-6 h-6 rounded-full bg-[#385A48] text-white flex items-center justify-center text-[11px]">
                  <User className="w-3.5 h-3.5" />
                </div>
                <span className="max-w-[140px] truncate group-hover:text-[#385A48]">{displayName}</span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#385A48] text-[#FAF7F2] font-semibold text-xs tracking-wide uppercase shadow-sm hover:bg-[#274133] hover:shadow-md transition-all duration-200 shrink-0"
              >
                <Calendar className="w-4 h-4 text-[#C5A880]" />
                <span>{t.nav.viewSchedule}</span>
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#232926] hover:bg-[#EAE3D9] transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F9F6F0] border-b border-[#E4DDD2] px-6 py-5 shadow-lg space-y-4 animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col space-y-3 font-medium text-[#232926]">
              {/* Mobile i18n Switcher */}
              <div className="flex items-center justify-between py-2 border-b border-[#EBE4DC]">
                <span className="text-xs text-[#70675D] font-semibold">{t.nav.language}</span>
                <div className="flex items-center p-0.5 rounded-full bg-[#EAE3D9]/70 border border-[#DDD4C7] text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => setLocale("vi")}
                    className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                      locale === "vi"
                        ? "bg-[#385A48] text-white shadow-2xs"
                        : "text-[#70675D] hover:text-[#232926]"
                    }`}
                  >
                    VI
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale("en")}
                    className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                      locale === "en"
                        ? "bg-[#385A48] text-white shadow-2xs"
                        : "text-[#70675D] hover:text-[#232926]"
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>

              <Link
                href="/dich-vu"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#EBE4DC] flex items-center justify-between"
              >
                <span>{t.nav.services}</span>
                <ChevronRight className="w-4 h-4 text-[#8A7C6D]" />
              </Link>
              <Link
                href="/bang-gia"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#EBE4DC] flex items-center justify-between"
              >
                <span>{t.nav.pricing}</span>
                <ChevronRight className="w-4 h-4 text-[#8A7C6D]" />
              </Link>
              <Link
                href="/thu-vien-anh"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#EBE4DC] flex items-center justify-between"
              >
                <span>{t.nav.gallery}</span>
                <ChevronRight className="w-4 h-4 text-[#8A7C6D]" />
              </Link>
              <Link
                href="/uu-dai"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 border-b border-[#EBE4DC] flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span>{t.nav.offers}</span>
                  <span className="px-1.5 py-0.5 rounded-full bg-[#C5A880] text-white text-[9px] font-black uppercase">
                    {t.nav.hotBadge}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8A7C6D]" />
              </Link>

              {user ? (
                <div className="pt-2 flex flex-col gap-2">
                  <Link
                    href={profileHref}
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#EBF2ED] text-[#2D4737] font-semibold text-xs border border-[#C6DACB]"
                  >
                    <div className="w-5 h-5 rounded-full bg-[#385A48] text-white flex items-center justify-center text-[10px]">
                      <User className="w-3 h-3" />
                    </div>
                    <span>{displayName} ({t.nav.viewProfile})</span>
                  </Link>
                  <button
                    onClick={() => {
                      signOut();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-2.5 text-center text-xs text-rose-600 font-semibold hover:bg-rose-50 rounded-xl transition-colors cursor-pointer"
                  >
                    {t.nav.logout}
                  </button>
                </div>
              ) : (
                <div className="pt-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#385A48] text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-[#385A48]/20"
                  >
                    <Calendar className="w-4 h-4 text-[#C5A880]" />
                    <span>{t.nav.viewSchedule}</span>
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
