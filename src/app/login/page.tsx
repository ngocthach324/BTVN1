"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [fullName, setFullName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    // Basic client validation
    if (!identifier || !password) {
      setErrorMessage("Vui lòng điền đầy đủ thông tin.");
      return;
    }

    if (mode === "register" && password.length < 6) {
      setErrorMessage("Mật khẩu phải có tối thiểu 6 ký tự.");
      return;
    }

    setLoading(true);

    try {
      if (mode === "login") {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: identifier.trim(),
          password: password,
        });

        if (error) {
          if (error.message.includes("Invalid login credentials")) {
            setErrorMessage("Email hoặc mật khẩu không chính xác.");
          } else if (error.message.includes("Email not confirmed")) {
            setErrorMessage("Tài khoản chưa xác thực email. Vui lòng kiểm tra hộp thư của bạn.");
          } else {
            setErrorMessage(error.message || "Đăng nhập không thành công.");
          }
          setLoading(false);
          return;
        }

        if (data.user) {
          setSubmitted(true);
          setTimeout(() => {
            router.push("/");
            router.refresh();
          }, 1200);
        }
      } else {
        // Register Mode
        const { data, error } = await supabase.auth.signUp({
          email: identifier.trim(),
          password: password,
          options: {
            data: {
              full_name: fullName.trim() || identifier.split("@")[0],
            },
          },
        });

        if (error) {
          if (error.message.includes("already registered")) {
            setErrorMessage("Email này đã được đăng ký trước đó. Vui lòng đăng nhập.");
          } else {
            setErrorMessage(error.message || "Đăng ký không thành công.");
          }
          setLoading(false);
          return;
        }

        if (data.user) {
          setSubmitted(true);
          // Tự động đăng nhập và chuyển về trang chủ ngay sau khi tạo tài khoản
          setTimeout(() => {
            router.push("/");
            router.refresh();
          }, 1200);
        }
      }
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : "Đã xảy ra lỗi kết nối. Vui lòng thử lại.";
      setErrorMessage(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen max-h-screen overflow-hidden flex flex-col lg:flex-row bg-white selection:bg-[#2D8B55] selection:text-white">
      {/* LEFT COLUMN: Login / Register Form Area (Strictly Fits in 100vh) */}
      <div className="w-full lg:w-[48%] xl:w-[45%] flex flex-col justify-between p-6 sm:p-10 lg:p-12 xl:p-14 h-full bg-white overflow-y-auto">
        {/* Top Bar: Clean Brand Logo */}
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-serif-luxury text-2xl font-extrabold tracking-tight text-[#1F2522]">
              SERENE
            </span>
            <span className="text-[#2D8B55] font-bold text-sm">Dental</span>
          </Link>
        </div>

        {/* Center: Main Form */}
        <div className="max-w-md w-full mx-auto my-auto py-4 sm:py-6">
          {submitted ? (
            <div className="text-center space-y-5 animate-in fade-in zoom-in duration-300">
              <div className="w-16 h-16 rounded-full bg-[#EBF5EF] text-[#2D8B55] flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h2 className="text-3xl font-bold text-[#1F2522]">
                {mode === "login" ? "Đăng nhập thành công!" : "Đăng ký thành công!"}
              </h2>
              <p className="text-sm text-[#5C6861] leading-relaxed">
                {mode === "login"
                  ? `Đang chuyển hướng về trang chủ cho tài khoản ${identifier}...`
                  : `Tài khoản của ${fullName || identifier} đã được tạo thành công trên Supabase!`}
              </p>
              <div className="pt-2">
                <Link
                  href="/"
                  className="inline-block px-8 py-3.5 rounded-full bg-[#2D8B55] hover:bg-[#247547] text-white font-semibold text-xs tracking-wider uppercase shadow-md shadow-[#2D8B55]/25 transition-all"
                >
                  Về Trang Chủ Ngay
                </Link>
              </div>
            </div>
          ) : mode === "login" ? (
            /* --- LOGIN FORM --- */
            <div className="space-y-7 animate-in fade-in duration-200">
              {/* Title & Subtitle */}
              <div className="text-center space-y-2.5">
                <h1 className="text-4xl sm:text-[42px] font-bold text-[#1F2522] tracking-tight">
                  Chào trở lại!
                </h1>
                <p className="text-xs sm:text-sm text-[#7A857E] leading-relaxed max-w-sm mx-auto font-normal">
                  Để tra cứu và theo dõi lịch khám của bạn, vui lòng nhập email và mật khẩu.
                </p>
              </div>

              {/* Error Banner */}
              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700 animate-in fade-in duration-150">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Form Inputs */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="email"
                    required
                    placeholder="Email của bạn (VD: user@gmail.com)"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    disabled={loading}
                    className="w-full px-5 py-3.5 rounded-2xl bg-[#F7F8F9] border border-[#E9ECEF] text-sm text-[#232926] placeholder-[#9AA5A0] focus:outline-none focus:bg-white focus:border-[#2D8B55] focus:ring-1 focus:ring-[#2D8B55] transition-all disabled:opacity-60"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    required
                    placeholder="Mật khẩu của bạn"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    className="w-full px-5 py-3.5 rounded-2xl bg-[#F7F8F9] border border-[#E9ECEF] text-sm text-[#232926] placeholder-[#9AA5A0] focus:outline-none focus:bg-white focus:border-[#2D8B55] focus:ring-1 focus:ring-[#2D8B55] transition-all disabled:opacity-60"
                  />
                </div>

                {/* Forgot Password & Register Buttons in Same Row */}
                <div className="flex items-center justify-between pt-0.5 text-xs">
                  <a
                    href="#"
                    className="font-semibold text-[#2D8B55] hover:underline transition-all"
                  >
                    Quên mật khẩu?
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("register");
                      setErrorMessage(null);
                    }}
                    className="font-semibold text-[#2D8B55] hover:underline transition-all cursor-pointer"
                  >
                    Đăng ký ngay
                  </button>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-2xl bg-[#2D8B55] hover:bg-[#247547] text-white font-semibold text-sm tracking-wide shadow-md shadow-[#2D8B55]/25 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Đang xử lý...</span>
                      </>
                    ) : (
                      <span>Tiếp tục</span>
                    )}
                  </button>
                </div>
              </form>

              {/* Support Contact */}
              <div className="text-center space-y-1 pt-1 text-xs">
                <p className="text-[#7A857E]">Cần hỗ trợ đặt lịch hoặc tư vấn?</p>
                <a
                  href="mailto:support@serenedental.vn"
                  className="font-semibold text-[#2D8B55] hover:underline"
                >
                  support@serenedental.vn
                </a>
              </div>
            </div>
          ) : (
            /* --- REGISTER FORM --- */
            <div className="space-y-6 animate-in fade-in duration-200">
              {/* Title & Subtitle */}
              <div className="text-center space-y-2">
                <h1 className="text-3xl sm:text-[38px] font-bold text-[#1F2522] tracking-tight">
                  Tạo tài khoản mới
                </h1>
                <p className="text-xs sm:text-sm text-[#7A857E] leading-relaxed max-w-sm mx-auto font-normal">
                  Đăng ký hồ sơ bệnh nhân điện tử tại SERENE để dễ dàng quản lý lịch hẹn và phác đồ điều trị.
                </p>
              </div>

              {/* Error Banner */}
              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700 animate-in fade-in duration-150">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Register Inputs */}
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Họ và tên của bạn"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    disabled={loading}
                    className="w-full px-5 py-3.5 rounded-2xl bg-[#F7F8F9] border border-[#E9ECEF] text-sm text-[#232926] placeholder-[#9AA5A0] focus:outline-none focus:bg-white focus:border-[#2D8B55] focus:ring-1 focus:ring-[#2D8B55] transition-all disabled:opacity-60"
                  />
                </div>

                <div>
                  <input
                    type="email"
                    required
                    placeholder="Email của bạn"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    disabled={loading}
                    className="w-full px-5 py-3.5 rounded-2xl bg-[#F7F8F9] border border-[#E9ECEF] text-sm text-[#232926] placeholder-[#9AA5A0] focus:outline-none focus:bg-white focus:border-[#2D8B55] focus:ring-1 focus:ring-[#2D8B55] transition-all disabled:opacity-60"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    required
                    placeholder="Tạo mật khẩu (tối thiểu 6 ký tự)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    className="w-full px-5 py-3.5 rounded-2xl bg-[#F7F8F9] border border-[#E9ECEF] text-sm text-[#232926] placeholder-[#9AA5A0] focus:outline-none focus:bg-white focus:border-[#2D8B55] focus:ring-1 focus:ring-[#2D8B55] transition-all disabled:opacity-60"
                  />
                </div>

                {/* Back to Login Link */}
                <div className="flex items-center justify-between pt-0.5 text-xs">
                  <span className="text-[#7A857E]">Đã có tài khoản khám?</span>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("login");
                      setErrorMessage(null);
                    }}
                    className="font-semibold text-[#2D8B55] hover:underline transition-all cursor-pointer"
                  >
                    Đăng nhập ngay
                  </button>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-2xl bg-[#2D8B55] hover:bg-[#247547] text-white font-semibold text-sm tracking-wide shadow-md shadow-[#2D8B55]/25 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer disabled:opacity-70 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Đang đăng ký...</span>
                      </>
                    ) : (
                      <span>Đăng ký tài khoản</span>
                    )}
                  </button>
                </div>
              </form>

              {/* Support Contact */}
              <div className="text-center space-y-1 pt-1 text-xs">
                <p className="text-[#7A857E]">Cần hỗ trợ đặt lịch hoặc tư vấn?</p>
                <a
                  href="mailto:support@serenedental.vn"
                  className="font-semibold text-[#2D8B55] hover:underline"
                >
                  support@serenedental.vn
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Copyright */}
        <div className="text-center text-[11px] text-[#A5B0AA] pt-2">
          <p>© 2026 SERENE Dental Technologies. All rights reserved.</p>
        </div>
      </div>

      {/* RIGHT COLUMN: Aesthetic Clinic Lounge Background */}
      <div className="hidden lg:flex lg:w-[52%] xl:w-[55%] relative items-center justify-center h-full overflow-hidden bg-[#EFEAE2]">
        <Image
          src="/login_bg.jpg"
          alt="SERENE Dental Clinic - Không gian nha khoa thẩm mỹ nghỉ dưỡng"
          fill
          priority
          sizes="55vw"
          className="object-cover object-center filter brightness-[0.99]"
        />
      </div>
    </div>
  );
}
