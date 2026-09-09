"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Eye,
  EyeOff,
  MailCheck,
  RotateCcw,
  ArrowLeft,
} from "lucide-react";
import {
  loginUserAction,
  registerUserAction,
  verifyOtpAction,
  resendOtpAction,
} from "@/server/actions/auth.actions";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register" | "otp">("login");
  const [fullName, setFullName] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(60);

  // Timer countdown for resending OTP
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (mode === "otp" && resendCountdown > 0) {
      timer = setInterval(() => {
        setResendCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [mode, resendCountdown]);

  // Email regex validation
  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    const cleanEmail = identifier.trim().toLowerCase();

    // 1. Basic client validations
    if (!cleanEmail || !password) {
      setErrorMessage("Vui lòng điền đầy đủ email và mật khẩu.");
      return;
    }

    if (!isValidEmail(cleanEmail)) {
      setErrorMessage("Định dạng email không hợp lệ (Ví dụ: user@gmail.com).");
      return;
    }

    if (mode === "register" && password.length < 6) {
      setErrorMessage("Mật khẩu phải có tối thiểu 6 ký tự.");
      return;
    }

    setLoading(true);

    try {
      if (mode === "login") {
        const res = await loginUserAction({
          email: cleanEmail,
          password,
        });

        if (!res.success) {
          if (res.requiresOtp) {
            setMode("otp");
            setResendCountdown(60);
            setInfoMessage("Vui lòng nhập mã OTP để kích hoạt tài khoản của bạn.");
          } else {
            setErrorMessage(res.error || "Đăng nhập không thành công.");
          }
          setLoading(false);
          return;
        }

        setSubmitted(true);
        setTimeout(() => {
          const role = res.user?.role;
          if (role === "doctor" || role === "admin") {
            router.push("/doctor-profile");
          } else {
            router.push("/patient-profile");
          }
          router.refresh();
        }, 1000);
      } else if (mode === "register") {
        // Register Mode via Server Action
        const res = await registerUserAction({
          email: cleanEmail,
          password,
          fullName: fullName.trim(),
        });

        if (!res.success) {
          setErrorMessage(res.error || "Đăng ký không thành công.");
          setLoading(false);
          return;
        }

        if (res.requiresOtp) {
          // Chuyển sang bước xác thực OTP nếu Supabase bật Confirm Email
          setMode("otp");
          setResendCountdown(60);
          setInfoMessage(
            `Mã xác thực OTP 6 số đã được gửi tới hộp thư ${cleanEmail}.`
          );
        } else {
          // Đăng ký thành công & tự động đăng nhập nếu tắt Confirm Email
          setSubmitted(true);
          setTimeout(() => {
            router.push("/");
            router.refresh();
          }, 1000);
        }
      }
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : "Đã xảy ra lỗi kết nối. Vui lòng thử lại.";
      setErrorMessage(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Xử lý xác thực OTP
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    const cleanEmail = identifier.trim().toLowerCase();
    const cleanOtp = otp.trim();

    if (!cleanOtp || cleanOtp.length < 4) {
      setErrorMessage("Vui lòng nhập đầy đủ mã OTP.");
      return;
    }

    setLoading(true);

    try {
      const res = await verifyOtpAction({
        email: cleanEmail,
        token: cleanOtp,
        type: "signup",
      });

      if (!res.success) {
        setErrorMessage(res.error || "Mã OTP không chính xác hoặc đã hết hạn.");
        setLoading(false);
        return;
      }

      setSubmitted(true);
      setTimeout(() => {
        router.push("/patient-profile");
        router.refresh();
      }, 1000);
    } catch (err: unknown) {
      const errorMsg =
        err instanceof Error ? err.message : "Đã xảy ra lỗi khi xác thực mã OTP.";
      setErrorMessage(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // Gửi lại mã OTP
  const handleResendOtp = async () => {
    if (resendCountdown > 0 || resending) return;

    setErrorMessage(null);
    setResending(true);

    try {
      const cleanEmail = identifier.trim().toLowerCase();
      const res = await resendOtpAction({
        email: cleanEmail,
        type: "signup",
      });

      if (res.success) {
        setResendCountdown(60);
        setInfoMessage(`Đã gửi lại mã OTP mới tới ${cleanEmail}.`);
      } else {
        setErrorMessage(res.error || "Không thể gửi lại mã lúc này. Vui lòng thử lại sau.");
      }
    } catch {
      setErrorMessage("Lỗi kết nối khi gửi lại mã OTP.");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="h-screen max-h-screen overflow-hidden flex flex-col lg:flex-row bg-white selection:bg-[#2D8B55] selection:text-white">
      {/* LEFT COLUMN: Login / Register / OTP Form Area */}
      <div className="w-full lg:w-[48%] xl:w-[45%] flex flex-col justify-between p-6 sm:p-10 lg:p-12 xl:p-14 h-full bg-white overflow-y-auto">
        {/* Top Bar: Clean Brand Logo */}
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-8 h-8 rounded-xl overflow-hidden shadow-sm shadow-[#274133]/15 group-hover:scale-105 transition-transform">
              <Image
                src="/favicon.svg"
                alt="SERENE Logo"
                width={32}
                height={32}
                className="w-full h-full object-contain"
                priority
              />
            </div>
            <span className="font-serif-luxury text-2xl font-extrabold tracking-tight text-[#1F2522]">
              SERENE
            </span>
          </Link>
        </div>

        {/* Center: Main Form */}
        <div className="max-w-md w-full mx-auto my-auto py-4 sm:py-6">
          {submitted ? (
            /* --- SUBMITTED SUCCESS SCREEN --- */
            <div className="text-center space-y-5 animate-in fade-in zoom-in duration-300">
              <div className="w-16 h-16 rounded-full bg-[#EBF5EF] text-[#2D8B55] flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h2 className="text-3xl font-bold text-[#1F2522]">
                {mode === "otp" || mode === "register"
                  ? "Xác thực thành công!"
                  : "Đăng nhập thành công!"}
              </h2>
              <p className="text-sm text-[#5C6861] leading-relaxed">
                {mode === "login"
                  ? `Đang chuyển hướng về trang chủ cho tài khoản ${identifier}...`
                  : `Chào mừng ${fullName || identifier} đến với SERENE Dental Spa! Đang chuyển hướng...`}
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
          ) : mode === "otp" ? (
            /* --- OTP VERIFICATION SCREEN --- */
            <div className="space-y-6 animate-in fade-in zoom-in duration-200">
              {/* Back to register button */}
              <button
                type="button"
                onClick={() => {
                  setMode("register");
                  setErrorMessage(null);
                  setInfoMessage(null);
                }}
                className="inline-flex items-center gap-1.5 text-xs text-[#616E65] hover:text-[#232926] transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Quay lại đổi thông tin</span>
              </button>

              {/* Title & Subtitle */}
              <div className="text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-[#EBF5EF] text-[#2D8B55] flex items-center justify-center mx-auto mb-3 shadow-xs">
                  <MailCheck className="w-6 h-6" />
                </div>
                <h1 className="text-3xl font-bold text-[#1F2522] tracking-tight">
                  Xác thực mã OTP
                </h1>
                <p className="text-xs sm:text-sm text-[#7A857E] leading-relaxed max-w-sm mx-auto font-normal">
                  Vui lòng nhập mã OTP đã được gửi tới email{" "}
                  <strong className="text-[#1F2522] font-semibold">{identifier}</strong>
                </p>
              </div>

              {/* Info & Error Banners */}
              {infoMessage && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-800 animate-in fade-in duration-150">
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{infoMessage}</span>
                </div>
              )}

              {errorMessage && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700 animate-in fade-in duration-150">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* OTP Form */}
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div>
                  <input
                    type="text"
                    required
                    maxLength={10}
                    autoFocus
                    placeholder="••••••••"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                    disabled={loading}
                    className="w-full px-5 py-4 rounded-2xl bg-[#F7F8F9] border border-[#E9ECEF] text-center font-mono text-2xl tracking-[0.4em] font-extrabold text-[#1F2522] placeholder-[#C5CFC9] focus:outline-none focus:bg-white focus:border-[#2D8B55] focus:ring-1 focus:ring-[#2D8B55] transition-all disabled:opacity-60"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading || otp.length < 4}
                    className="w-full py-4 rounded-2xl bg-[#2D8B55] hover:bg-[#247547] text-white font-semibold text-sm tracking-wide shadow-md shadow-[#2D8B55]/25 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Đang xác thực mã...</span>
                      </>
                    ) : (
                      <span>Kích Hoạt Tài Khoản</span>
                    )}
                  </button>
                </div>
              </form>

              {/* Resend OTP timer */}
              <div className="text-center pt-2">
                {resendCountdown > 0 ? (
                  <p className="text-xs text-[#7A857E]">
                    Gửi lại mã xác thực sau{" "}
                    <span className="font-semibold text-[#2D8B55] font-mono">
                      {resendCountdown}s
                    </span>
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={handleResendOtp}
                    disabled={resending}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2D8B55] hover:underline cursor-pointer disabled:opacity-50"
                  >
                    {resending ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <RotateCcw className="w-3.5 h-3.5" />
                    )}
                    <span>Gửi lại mã OTP</span>
                  </button>
                )}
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

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Mật khẩu của bạn"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    className="w-full px-5 py-3.5 pr-12 rounded-2xl bg-[#F7F8F9] border border-[#E9ECEF] text-sm text-[#232926] placeholder-[#9AA5A0] focus:outline-none focus:bg-white focus:border-[#2D8B55] focus:ring-1 focus:ring-[#2D8B55] transition-all disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9AA5A0] hover:text-[#232926] transition-colors p-1"
                    aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Forgot Password & Register Buttons in Same Row */}
                <div className="flex items-center justify-between pt-0.5 text-xs">
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setErrorMessage(
                        "Vui lòng liên hệ Hotline 1900 8888 để được hỗ trợ cấp lại mật khẩu nhanh nhất."
                      );
                    }}
                    className="font-semibold text-[#2D8B55] hover:underline transition-all"
                  >
                    Quên mật khẩu?
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("register");
                      setErrorMessage(null);
                      setInfoMessage(null);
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
                        <span>Đang xác thực...</span>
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
                    placeholder="Email của bạn (VD: user@gmail.com)"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    disabled={loading}
                    className="w-full px-5 py-3.5 rounded-2xl bg-[#F7F8F9] border border-[#E9ECEF] text-sm text-[#232926] placeholder-[#9AA5A0] focus:outline-none focus:bg-white focus:border-[#2D8B55] focus:ring-1 focus:ring-[#2D8B55] transition-all disabled:opacity-60"
                  />
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Tạo mật khẩu (tối thiểu 6 ký tự)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={loading}
                    className="w-full px-5 py-3.5 pr-12 rounded-2xl bg-[#F7F8F9] border border-[#E9ECEF] text-sm text-[#232926] placeholder-[#9AA5A0] focus:outline-none focus:bg-white focus:border-[#2D8B55] focus:ring-1 focus:ring-[#2D8B55] transition-all disabled:opacity-60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9AA5A0] hover:text-[#232926] transition-colors p-1"
                    aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Back to Login Link */}
                <div className="flex items-center justify-between pt-0.5 text-xs">
                  <span className="text-[#7A857E]">Đã có tài khoản khám?</span>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("login");
                      setErrorMessage(null);
                      setInfoMessage(null);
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
                        <span>Đang gửi mã OTP...</span>
                      </>
                    ) : (
                      <span>Đăng Ký & Nhận Mã OTP</span>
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
