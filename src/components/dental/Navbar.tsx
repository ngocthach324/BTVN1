"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Calendar, Menu, X, Sparkles, ChevronRight, User, LogOut } from "lucide-react";
import type { User as SupabaseUser } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<SupabaseUser | null>(null);

  const supabase = useMemo(() => createClient(), []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    // Check auth status
    const checkUser = async () => {
      try {
        const { data } = await supabase.auth.getUser();
        setUser(data.user || null);
      } catch {
        setUser(null);
      }
    };
    checkUser();

    // Subscribe to auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      subscription.unsubscribe();
    };
  }, [supabase]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  const displayName =
    (user?.user_metadata?.full_name as string) || user?.email?.split("@")[0] || "Bệnh nhân";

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
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-[#385A48] flex items-center justify-center text-white shadow-md shadow-[#385A48]/20 group-hover:bg-[#274133] transition-colors">
              <Sparkles className="w-5 h-5 text-[#C5A880]" />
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
                Nha Khoa Thẩm Mỹ Nghỉ Dưỡng
              </p>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-7 text-[14px] font-medium text-[#463F38]">
            <Link href="/#about" className="hover:text-[#385A48] transition-colors">
              Về SERENE
            </Link>
            <Link href="/#services" className="hover:text-[#385A48] transition-colors">
              Dịch Vụ Nổi Bật
            </Link>
            <Link href="/#technology" className="hover:text-[#385A48] transition-colors">
              Công Nghệ & Không Gian
            </Link>
            <Link href="/#doctors" className="hover:text-[#385A48] transition-colors">
              Đội Ngũ Bác Sĩ
            </Link>
            <Link href="/#testimonials" className="hover:text-[#385A48] transition-colors">
              Cảm Nhận
            </Link>
            <Link href="/#faq" className="hover:text-[#385A48] transition-colors">
              Hỏi Đáp
            </Link>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF2ED] text-[#2D4737] text-xs font-semibold border border-[#C6DACB]">
                  <div className="w-6 h-6 rounded-full bg-[#385A48] text-white flex items-center justify-center text-[11px]">
                    <User className="w-3.5 h-3.5" />
                  </div>
                  <span className="max-w-[120px] truncate">{displayName}</span>
                </div>
                <button
                  onClick={handleSignOut}
                  title="Đăng xuất"
                  className="p-2 rounded-full hover:bg-[#EAE3D9] text-[#70675D] hover:text-red-600 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#385A48] text-[#FAF7F2] font-semibold text-xs tracking-wide uppercase shadow-sm hover:bg-[#274133] hover:shadow-md transition-all duration-200"
              >
                <Calendar className="w-4 h-4 text-[#C5A880]" />
                <span>Xem Lịch Khám</span>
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
              <Link
                href="/#about"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#385A48] flex items-center justify-between border-b border-[#EBE4DC]"
              >
                <span>Về SERENE</span>
                <ChevronRight className="w-4 h-4 text-[#70675D]" />
              </Link>
              <Link
                href="/#services"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#385A48] flex items-center justify-between border-b border-[#EBE4DC]"
              >
                <span>Dịch Vụ Nổi Bật</span>
                <ChevronRight className="w-4 h-4 text-[#70675D]" />
              </Link>
              <Link
                href="/#technology"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#385A48] flex items-center justify-between border-b border-[#EBE4DC]"
              >
                <span>Công Nghệ & Không Gian</span>
                <ChevronRight className="w-4 h-4 text-[#70675D]" />
              </Link>
              <Link
                href="/#doctors"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#385A48] flex items-center justify-between border-b border-[#EBE4DC]"
              >
                <span>Đội Ngũ Bác Sĩ</span>
                <ChevronRight className="w-4 h-4 text-[#70675D]" />
              </Link>
              <Link
                href="/#testimonials"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#385A48] flex items-center justify-between border-b border-[#EBE4DC]"
              >
                <span>Cảm Nhận Khách Hàng</span>
                <ChevronRight className="w-4 h-4 text-[#70675D]" />
              </Link>
              <Link
                href="/#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#385A48] flex items-center justify-between border-b border-[#EBE4DC]"
              >
                <span>Hỏi Đáp</span>
                <ChevronRight className="w-4 h-4 text-[#70675D]" />
              </Link>
            </div>

            <div className="pt-2 flex flex-col gap-3">
              {user ? (
                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-[#EBF2ED] flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#274133]">
                      {displayName}
                    </span>
                    <button
                      onClick={handleSignOut}
                      className="text-xs text-red-600 font-semibold cursor-pointer"
                    >
                      Đăng xuất
                    </button>
                  </div>
                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-3 rounded-xl bg-[#385A48] text-white font-semibold text-sm shadow-md flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-[#C5A880]" />
                  Xem Lịch Khám
                </Link>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
