"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Clock,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Search,
  Bell,
  LogOut,
  Settings,
  Activity,
  MapPin,
  Stethoscope,
  Info,
  X,
  CreditCard,
  LayoutDashboard,
  Menu,
  QrCode,
  Receipt,
  Download,
  Copy,
  Check,
  Send,
  User,
  Phone,
  Mail,
  HeartPulse,
  Loader2,
} from "lucide-react";
import {
  mockPatientAppointments,
  mockPendingPayments,
  mockPaymentHistory,
  getPatientClinicalData,
} from "@/data/patientProfileData";
import type { PatientAppointmentItem, PendingPaymentItem } from "@/types";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";

type ViewMode = "overview" | "payment" | "booking" | "account";

export default function PatientProfilePage() {
  const router = useRouter();
  const { signOut } = useAuth();
  const [currentView, setCurrentView] = useState<ViewMode>("overview");
  const [activeTab, setActiveTab] = useState<"all" | "upcoming" | "completed">("all");
  const [selectedAppointment, setSelectedAppointment] = useState<PatientAppointmentItem | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Supabase Auth & Profile Data State
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Form Account Data matching EXACTLY public.profiles schema
  const [accountData, setAccountData] = useState({
    fullName: "",
    phone: "",
    email: "",
    dateOfBirth: "",
    gender: "male" as "male" | "female" | "other",
    address: "",
    medicalHistory: "",
  });

  // Payment state
  const [selectedPendingIds, setSelectedPendingIds] = useState<string[]>(["PAY-PENDING-01"]);
  const [showQrModal, setShowQrModal] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);

  // Booking Form state
  const [bookingData, setBookingData] = useState({
    service: "Niềng Răng Invisalign (Tái Khám)",
    doctor: "TS. BS. Nguyễn Minh Đức",
    branch: "SERENE 12B Tràng Tiền, Hoàn Kiếm, Hà Nội",
    date: "2026-09-15",
    time: "09:30",
    notes: "",
  });
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

  // Load active logged-in user profile from Supabase on mount
  useEffect(() => {
    async function loadUserProfile() {
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          const { data: dbProfile } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .single();

          if (dbProfile) {
            // Nếu tài khoản là doctor hoặc admin, tự động chuyển sang trang doctor-profile
            if (dbProfile.role === "doctor" || dbProfile.role === "admin") {
              router.replace("/doctor-profile");
              return;
            }

            setAccountData({
              fullName: dbProfile.full_name || user.user_metadata?.full_name || "",
              phone: dbProfile.phone || user.phone || "",
              email: dbProfile.email || user.email || "",
              dateOfBirth: dbProfile.date_of_birth || "2000-06-25",
              gender: dbProfile.gender || "male",
              address: dbProfile.address || "",
              medicalHistory: dbProfile.medical_history || "",
            });
          }
        }
      } catch (err) {
        console.warn("Could not fetch user profile from Supabase:", err);
      }
    }

    loadUserProfile();
  }, []);

  // Lắng nghe thay đổi từ Doctor Profile CRUD để cập nhật thời gian thực
  const [, setDataVersion] = useState(0);
  useEffect(() => {
    const handleSync = () => setDataVersion((v) => v + 1);
    window.addEventListener("storage", handleSync);
    window.addEventListener("focus", handleSync);
    return () => {
      window.removeEventListener("storage", handleSync);
      window.removeEventListener("focus", handleSync);
    };
  }, []);

  // Lấy dữ liệu y khoa điều trị & bác sĩ phụ trách từ hệ thống Doctor CRUD (theo Email / SĐT)
  const clinicalData = getPatientClinicalData(accountData.email, accountData.phone);
  const patientAppointments = clinicalData ? mockPatientAppointments : [];

  const filteredAppointments = patientAppointments.filter((apt) => {
    const matchesTab =
      activeTab === "all"
        ? true
        : activeTab === "upcoming"
          ? apt.status === "upcoming"
          : apt.status === "completed";

    const matchesSearch =
      apt.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.stageName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.appointmentDate.includes(searchQuery);

    return matchesTab && matchesSearch;
  });

  const togglePendingSelection = (id: string) => {
    setSelectedPendingIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalPaymentAmount = mockPendingPayments
    .filter((item) => selectedPendingIds.includes(item.id))
    .reduce((sum, item) => sum + item.finalAmount, 0);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAccount(true);
    setTimeout(() => setCopiedAccount(false), 2000);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingLoading(true);
    setTimeout(() => {
      setBookingLoading(false);
      setBookingSuccess(true);
    }, 800);
  };

  // Cập nhật thông tin hồ sơ trực tiếp vào Supabase `public.profiles`
  const handleAccountSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingProfile(true);
    setSaveMessage(null);

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { error } = await supabase
          .from("profiles")
          .update({
            full_name: accountData.fullName,
            phone: accountData.phone,
            date_of_birth: accountData.dateOfBirth || null,
            gender: accountData.gender,
            address: accountData.address,
            medical_history: accountData.medicalHistory,
            updated_at: new Date().toISOString(),
          })
          .eq("id", user.id);

        if (error) throw error;
        setSaveMessage({
          type: "success",
          text: "Đã cập nhật thông tin hồ sơ bệnh nhân lên cơ sở dữ liệu Supabase thành công!",
        });
      } else {
        // Mock fallback if user is in preview mode without active Supabase session
        setSaveMessage({
          type: "success",
          text: "Đã lưu thay đổi thông tin hồ sơ bệnh nhân thành công (Mock Preview)!",
        });
      }
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "Có lỗi xảy ra khi lưu hồ sơ.";
      setSaveMessage({
        type: "error",
        text: errMsg,
      });
    } finally {
      setIsSavingProfile(false);
      setTimeout(() => setSaveMessage(null), 4000);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#232926] flex flex-col lg:flex-row font-sans selection:bg-[#385A48] selection:text-white">
      {/* ========================================================================= */}
      {/* 1. LEFT SIDEBAR (LUXURY WARM SPA NAVIGATION) */}
      {/* ========================================================================= */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-72 bg-white border-r border-[#E8DFD1] flex flex-col justify-between transition-transform duration-300 shadow-sm ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="p-6 space-y-7 overflow-y-auto">
          {/* Logo & Brand */}
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#385A48] to-[#274133] flex items-center justify-center shadow-md shadow-[#385A48]/20 group-hover:scale-105 transition-transform p-2">
                <Image
                  src="/favicon.svg"
                  alt="SERENE Logo"
                  width={28}
                  height={28}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-serif-luxury text-xl font-bold tracking-tight text-[#232926]">
                    SERENE
                  </span>
                  <span className="text-[9px] tracking-widest uppercase font-semibold text-[#385A48] px-1.5 py-0.5 rounded bg-[#EBF2ED]">
                    Dental
                  </span>
                </div>
                <span className="text-[10px] text-[#70675D] tracking-wider uppercase block font-medium">
                  Nha Khoa Thẩm Mỹ
                </span>
              </div>
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 text-[#70675D] hover:text-[#232926]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Group 1: HỒ SƠ ĐIỀU TRỊ */}
          <div className="space-y-1.5">
            <p className="text-[10px] font-bold tracking-widest text-[#8C7E72] uppercase px-3 mb-2">
              Hồ Sơ Điều Trị
            </p>
            <button
              onClick={() => {
                setCurrentView("overview");
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                currentView === "overview"
                  ? "bg-[#385A48] text-white shadow-sm shadow-[#385A48]/20"
                  : "text-[#5C5248] hover:bg-[#F5F0E8] hover:text-[#232926]"
              }`}
            >
              <LayoutDashboard
                className={`w-4 h-4 ${currentView === "overview" ? "text-[#C5A880]" : "text-[#70675D]"}`}
              />
              <span>Tổng quan hồ sơ</span>
            </button>

            {/* TAB THANH TOÁN HÓA ĐƠN */}
            <button
              onClick={() => {
                setCurrentView("payment");
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                currentView === "payment"
                  ? "bg-[#385A48] text-white shadow-sm shadow-[#385A48]/20"
                  : "text-[#5C5248] hover:bg-[#F5F0E8] hover:text-[#232926]"
              }`}
            >
              <div className="flex items-center gap-3">
                <CreditCard
                  className={`w-4 h-4 ${currentView === "payment" ? "text-[#C5A880]" : "text-[#70675D]"}`}
                />
                <span>Thanh toán hóa đơn</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#FAF0DC] text-[#8C6016] font-bold border border-[#E8D4B0]">
                1 Cần trả
              </span>
            </button>
          </div>

          {/* Navigation Group 2: CHĂM SÓC & HỖ TRỢ */}
          <div className="space-y-1.5 pt-2">
            <p className="text-[10px] font-bold tracking-widest text-[#8C7E72] uppercase px-3 mb-2">
              Hỗ Trợ & Cài Đặt
            </p>
            {/* TAB ĐẶT HẸN KHÁM MỚI */}
            <button
              onClick={() => {
                setCurrentView("booking");
                setSidebarOpen(false);
                setBookingSuccess(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                currentView === "booking"
                  ? "bg-[#385A48] text-white shadow-sm shadow-[#385A48]/20"
                  : "text-[#5C5248] hover:bg-[#F5F0E8] hover:text-[#232926]"
              }`}
            >
              <Stethoscope
                className={`w-4 h-4 ${currentView === "booking" ? "text-[#C5A880]" : "text-[#70675D]"}`}
              />
              <span>Đặt hẹn khám mới</span>
            </button>

            {/* TAB THÔNG TIN TÀI KHOẢN */}
            <button
              onClick={() => {
                setCurrentView("account");
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                currentView === "account"
                  ? "bg-[#385A48] text-white shadow-sm shadow-[#385A48]/20"
                  : "text-[#5C5248] hover:bg-[#F5F0E8] hover:text-[#232926]"
              }`}
            >
              <Settings
                className={`w-4 h-4 ${currentView === "account" ? "text-[#C5A880]" : "text-[#70675D]"}`}
              />
              <span>Thông tin tài khoản</span>
            </button>
          </div>
        </div>

        {/* Bottom Sidebar: Logout */}
        <div className="p-6 border-t border-[#E8DFD1]">
          <button
            type="button"
            onClick={() => signOut()}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 text-[#C04242] hover:text-red-700 text-xs font-semibold transition-colors cursor-pointer text-left"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Đăng xuất</span>
          </button>
        </div>
      </aside>

      {/* Overlay on mobile */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/40 z-30 lg:hidden backdrop-blur-xs"
        />
      )}

      {/* ========================================================================= */}
      {/* 2. MAIN DASHBOARD CONTENT AREA */}
      {/* ========================================================================= */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* TOP BAR */}
        <header className="sticky top-0 z-20 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#E8DFD1] px-6 lg:px-10 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3 lg:gap-6 flex-1 max-w-xl">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-white border border-[#E0D7CB] text-[#232926]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 text-[#70675D] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Tìm ngày khám, bác sĩ phụ trách, hóa đơn..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-full bg-white border border-[#E0D7CB] text-xs text-[#232926] placeholder-[#8A7F73] focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-all shadow-2xs"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            {/* Quick Switch View Buttons on Desktop */}
            <div className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-white border border-[#E0D7CB]">
              <button
                onClick={() => setCurrentView("overview")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  currentView === "overview"
                    ? "bg-[#385A48] text-white"
                    : "text-[#70675D] hover:text-[#232926]"
                }`}
              >
                Hồ Sơ & Lịch Khám
              </button>
              <button
                onClick={() => setCurrentView("payment")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  currentView === "payment"
                    ? "bg-[#385A48] text-white"
                    : "text-[#70675D] hover:text-[#232926]"
                }`}
              >
                Thanh Toán
              </button>
              <button
                onClick={() => {
                  setCurrentView("booking");
                  setBookingSuccess(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  currentView === "booking"
                    ? "bg-[#385A48] text-white"
                    : "text-[#70675D] hover:text-[#232926]"
                }`}
              >
                Đặt Lịch Khám
              </button>
            </div>

            {/* Notification Bell */}
            <button className="relative p-2.5 rounded-full bg-white hover:bg-[#F2ECE2] border border-[#E0D7CB] text-[#5C5248] hover:text-[#232926] transition-colors cursor-pointer shadow-2xs">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C5A880] ring-2 ring-white" />
            </button>

            {/* User Profile Thumbnail (Avatar Mặc Định + Tên) */}
            <div
              onClick={() => setCurrentView("account")}
              className="flex items-center gap-2.5 pl-2 sm:border-l border-[#E2D7C5] cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-full bg-[#E5E7EB] border border-[#D1D5DB] flex items-center justify-center overflow-hidden flex-shrink-0 shadow-2xs group-hover:border-[#385A48] transition-colors">
                <svg
                  className="w-full h-full text-[#6B7280] translate-y-1 scale-110"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                </svg>
              </div>
              <p className="text-xs font-bold text-[#232926] truncate max-w-[150px] group-hover:text-[#385A48] transition-colors">
                {accountData.fullName}
              </p>
            </div>
          </div>
        </header>

        {/* MAIN BODY DASHBOARD */}
        <main className="p-6 lg:p-10 space-y-8 flex-1 w-full max-w-[1600px] mx-auto">
          {/* ===================================================================== */}
          {/* VIEW 1: TỔNG QUAN HỒ SƠ & LỊCH KHÁM */}
          {/* ===================================================================== */}
          {currentView === "overview" && (
            <>
              {/* Greeting Header */}
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#385A48] flex items-center gap-2">
                  <span>HỒ SƠ BỆNH NHÂN ĐIỆN TỬ</span>
                  <span className="w-1 h-1 rounded-full bg-[#C5A880]" />
                  <span className="text-[#8C7355]">SERENE VIP CARE</span>
                </p>
                <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#232926] tracking-tight">
                  Chào {accountData.fullName ? accountData.fullName.trim().split(" ").pop() : "Quý khách"}, chúc bạn một ngày rạng rỡ cùng nụ cười! ✨
                </h1>
              </div>

              {/* Overview Cards (4 Cards: Tiến độ điều trị, Lịch tái khám, Chỉ số nha chu, Bác sĩ phụ trách) */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                {/* CARD 1: TIẾN ĐỘ ĐIỀU TRỊ */}
                {clinicalData ? (
                  <div className="relative rounded-3xl p-6 bg-gradient-to-br from-[#385A48] via-[#2D4A3B] to-[#20362B] text-white shadow-lg shadow-[#385A48]/15 overflow-hidden group flex flex-col justify-between">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                    <div className="relative z-10 space-y-3">
                      <div className="text-xs font-bold text-[#D2E2D8] tracking-wider uppercase">
                        <span>TIẾN ĐỘ ĐIỀU TRỊ</span>
                      </div>

                      <div className="flex items-baseline">
                        <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-mono">
                          {clinicalData.activeTreatment.progressPercentage}%
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full h-2 rounded-full bg-black/25 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#8BE3B2] to-[#EAD8B5] transition-all duration-1000"
                          style={{ width: `${clinicalData.activeTreatment.progressPercentage}%` }}
                        />
                      </div>
                    </div>
                    <div className="pt-3 border-t border-white/15 text-[11px] text-[#E0EBE4] flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#8BE3B2]" />
                        <span>{clinicalData.activeTreatment.currentStep} / {clinicalData.activeTreatment.totalSteps}</span>
                      </div>
                      <span className="text-[#A3CFB8] text-[10px] font-semibold">{clinicalData.patientRecord.statusText}</span>
                    </div>
                  </div>
                ) : (
                  <div className="relative rounded-3xl p-6 bg-gradient-to-br from-[#385A48]/90 via-[#2D4A3B]/90 to-[#20362B]/90 text-white shadow-lg shadow-[#385A48]/10 overflow-hidden flex flex-col justify-between">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
                    <div className="relative z-10 space-y-3">
                      <div className="text-xs font-bold text-[#D2E2D8] tracking-wider uppercase flex items-center justify-between">
                        <span>TIẾN ĐỘ ĐIỀU TRỊ</span>
                        <Info className="w-3.5 h-3.5 text-[#A3CFB8]/70" />
                      </div>

                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-extrabold text-white/70 tracking-tight font-mono">
                          --%
                        </span>
                        <span className="text-xs text-[#D2E2D8]/80 font-medium">Chưa có phác đồ</span>
                      </div>

                      {/* Empty Progress Bar */}
                      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden border border-white/10" />
                    </div>
                    <div className="pt-3 border-t border-white/15 text-[11px] text-[#E0EBE4]/85 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-[#8BE3B2]" />
                      <span>Bác sĩ sẽ lập phác đồ sau buổi khám</span>
                    </div>
                  </div>
                )}

                {/* CARD 2: ĐẾM NGƯỢC LỊCH TÁI KHÁM */}
                {clinicalData ? (
                  <div className="relative rounded-3xl p-6 bg-white border border-[#E8DFD1] shadow-sm shadow-black/5 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold text-[#70675D] tracking-wider uppercase">
                        <span>TÁI KHÁM TIẾP THEO</span>
                        <Calendar className="w-4 h-4 text-[#C5A880]" />
                      </div>
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-4xl font-black text-[#385A48] tracking-tight font-mono">
                            08
                          </span>
                          <span className="text-xs text-[#8C6016] font-bold uppercase">Ngày nữa</span>
                        </div>
                        <p className="text-xs text-[#232926] font-bold mt-1">
                          {clinicalData.nextAppointment.formattedDate}
                        </p>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#F2ECE2] flex items-center justify-between text-[11px]">
                      <span className="text-[#70675D]">{clinicalData.nextAppointment.branch}</span>
                      <span className="text-[#2D8B55] font-bold">{clinicalData.nextAppointment.statusText}</span>
                    </div>
                  </div>
                ) : (
                  <div className="relative rounded-3xl p-6 bg-white border border-[#E8DFD1] shadow-sm shadow-black/5 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold text-[#70675D] tracking-wider uppercase">
                        <span>TÁI KHÁM TIẾP THEO</span>
                        <Calendar className="w-4 h-4 text-[#C5A880]" />
                      </div>
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-4xl font-black text-[#8A7F73] tracking-tight font-mono">
                            --
                          </span>
                          <span className="text-xs text-[#8A7F73] font-medium">Chưa có lịch</span>
                        </div>
                        <p className="text-xs text-[#70675D] mt-1">
                          Chưa có lịch hẹn tái khám nào
                        </p>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#F2ECE2] flex items-center justify-between text-[11px]">
                      <button
                        onClick={() => {
                          setCurrentView("booking");
                          setBookingSuccess(false);
                        }}
                        className="text-[#385A48] hover:text-[#274133] font-bold flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <span>Đặt lịch khám ngay</span>
                        <span>→</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* CARD 3: CHỈ SỐ NHA CHU */}
                {clinicalData ? (
                  <div className="relative rounded-3xl p-6 bg-white border border-[#E8DFD1] shadow-sm shadow-black/5 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold text-[#70675D] tracking-wider uppercase">
                        <span>CHỈ SỐ NHA CHU</span>
                        <Activity className="w-4 h-4 text-[#385A48]" />
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-[#2D8B55] tracking-tight font-mono">
                          {clinicalData.oralHealthScore.score}
                        </span>
                        <span className="text-xs text-[#70675D] font-medium">/ 100 Điểm</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[#232926] font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2D8B55]" />
                        <span>Tình trạng: {clinicalData.oralHealthScore.status}</span>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#F2ECE2] text-[11px] text-[#8A6836] flex items-center gap-1 font-medium">
                      <Sparkles className="w-3 h-3 text-[#C5A880]" />
                      <span>Kiên trì chăm sóc mỗi ngày vì nụ cười rạng rỡ!</span>
                    </div>
                  </div>
                ) : (
                  <div className="relative rounded-3xl p-6 bg-white border border-[#E8DFD1] shadow-sm shadow-black/5 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold text-[#70675D] tracking-wider uppercase">
                        <span>CHỈ SỐ NHA CHU</span>
                        <Activity className="w-4 h-4 text-[#8A7F73]" />
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-[#8A7F73] tracking-tight font-mono">
                          --
                        </span>
                        <span className="text-xs text-[#70675D] font-medium">/ 100 Điểm</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[#70675D] font-medium">
                        <Info className="w-3.5 h-3.5 text-[#C5A880]" />
                        <span>Chưa có đánh giá y khoa</span>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#F2ECE2] text-[11px] text-[#8A6836] flex items-center gap-1 font-medium">
                      <Sparkles className="w-3 h-3 text-[#C5A880]" />
                      <span>Bác sĩ sẽ kiểm tra và chấm điểm khi thăm khám</span>
                    </div>
                  </div>
                )}

                {/* CARD 4: BÁC SĨ PHỤ TRÁCH */}
                {clinicalData ? (
                  <div className="relative rounded-3xl p-6 bg-white border border-[#E8DFD1] shadow-sm shadow-black/5 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold text-[#70675D] tracking-wider uppercase">
                        <span>BÁC SĨ PHỤ TRÁCH</span>
                        <ShieldCheck className="w-4 h-4 text-[#385A48]" />
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="relative w-12 h-12 rounded-2xl overflow-hidden border-2 border-[#385A48]/30 flex-shrink-0">
                          <Image
                            src={clinicalData.primaryDoctor.avatarUrl}
                            alt={clinicalData.primaryDoctor.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-[#232926] truncate">
                            {clinicalData.primaryDoctor.name}
                          </h4>
                          <p className="text-[11px] text-[#70675D] truncate">
                            {clinicalData.primaryDoctor.title}
                          </p>
                          <p className="text-[10px] text-[#8A6836] font-semibold truncate mt-0.5">
                            {clinicalData.primaryDoctor.specialty}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#F2ECE2] flex items-center justify-between text-[11px] text-[#5C5248]">
                      <span className="italic font-medium">SERENE – Nâng niu từng nụ cười nguyên bản</span>
                    </div>
                  </div>
                ) : (
                  <div className="relative rounded-3xl p-6 bg-white border border-[#E8DFD1] shadow-sm shadow-black/5 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold text-[#70675D] tracking-wider uppercase">
                        <span>BÁC SĨ PHỤ TRÁCH</span>
                        <ShieldCheck className="w-4 h-4 text-[#8A7F73]" />
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-[#EBF2ED] border border-[#C6DACB] flex items-center justify-center flex-shrink-0 text-[#385A48]">
                          <Stethoscope className="w-6 h-6" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-[#232926] truncate">
                            Chưa phân công bác sĩ
                          </h4>
                          <p className="text-[11px] text-[#70675D] truncate">
                            Đội ngũ Chuyên gia SERENE
                          </p>
                          <p className="text-[10px] text-[#8A6836] font-semibold truncate mt-0.5">
                            Sẽ chỉ định sau khi thăm khám
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#F2ECE2] flex items-center justify-between text-[11px] text-[#5C5248]">
                      <span className="italic font-medium">SERENE – Nâng niu từng nụ cười nguyên bản</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Bảng Lịch Khám & Tái Khám */}
              <section id="appointment-table" className="space-y-5 pt-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-serif-luxury font-bold text-[#232926] tracking-tight flex items-center gap-2.5">
                      <Calendar className="w-5 h-5 text-[#385A48]" />
                      <span>Danh Sách Lịch Khám & Tái Khám Nha Khoa</span>
                    </h2>
                    <p className="text-xs text-[#70675D] mt-0.5">
                      Theo dõi chi tiết ngày giờ hẹn, bác sĩ điều trị và lời dặn dò y khoa
                    </p>
                  </div>

                  {/* Filter Tabs */}
                  <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-white border border-[#E8DFD1] self-start sm:self-auto shadow-2xs">
                    <button
                      onClick={() => setActiveTab("all")}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "all"
                          ? "bg-[#385A48] text-white shadow-xs"
                          : "text-[#70675D] hover:text-[#232926]"
                      }`}
                    >
                      Tất cả ({patientAppointments.length})
                    </button>
                    <button
                      onClick={() => setActiveTab("upcoming")}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "upcoming"
                          ? "bg-[#385A48] text-white shadow-xs"
                          : "text-[#70675D] hover:text-[#232926]"
                      }`}
                    >
                      Sắp diễn ra ({patientAppointments.filter((a) => a.status === "upcoming").length})
                    </button>
                    <button
                      onClick={() => setActiveTab("completed")}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "completed"
                          ? "bg-[#385A48] text-white shadow-xs"
                          : "text-[#70675D] hover:text-[#232926]"
                      }`}
                    >
                      Đã khám xong ({patientAppointments.filter((a) => a.status === "completed").length})
                    </button>
                  </div>
                </div>

                {/* Table Container */}
                <div className="rounded-3xl bg-white border border-[#E8DFD1] shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#E8DFD1] bg-[#FAF7F2] text-[11px] font-bold text-[#70675D] uppercase tracking-wider">
                          <th className="py-4 px-5">Ngày & Giờ Khám</th>
                          <th className="py-4 px-5">Dịch Vụ & Giai Đoạn</th>
                          <th className="py-4 px-5">Bác Sĩ Điều Trị</th>
                          <th className="py-4 px-5">Cơ Sở / Phòng Khám</th>
                          <th className="py-4 px-5">Lời Dặn Bác Sĩ</th>
                          <th className="py-4 px-5 text-center">Trạng Thái</th>
                          <th className="py-4 px-5 text-right">Chi Tiết</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F2ECE2] text-xs">
                        {filteredAppointments.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="py-12 px-6 text-center">
                              <div className="max-w-md mx-auto space-y-3">
                                <div className="w-12 h-12 rounded-2xl bg-[#F5EFE6] border border-[#E8DFD1] mx-auto flex items-center justify-center text-[#8A6836]">
                                  <Calendar className="w-6 h-6" />
                                </div>
                                <h4 className="text-sm font-bold text-[#232926]">Chưa có lịch khám nào</h4>
                                <p className="text-xs text-[#70675D]">
                                  Bạn chưa có lịch hẹn khám nào được ghi nhận. Hãy đặt lịch hẹn để đội ngũ bác sĩ SERENE phục vụ bạn chu đáo nhất.
                                </p>
                                <button
                                  onClick={() => {
                                    setCurrentView("booking");
                                    setBookingSuccess(false);
                                  }}
                                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#385A48] hover:bg-[#274133] text-white text-xs font-bold transition-all shadow-sm cursor-pointer"
                                >
                                  <Stethoscope className="w-4 h-4" />
                                  <span>Đặt lịch hẹn ngay</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ) : (
                          filteredAppointments.map((apt) => (
                            <tr
                              key={apt.id}
                              className="hover:bg-[#FAF7F2]/80 transition-colors group cursor-pointer"
                              onClick={() => setSelectedAppointment(apt)}
                            >
                              <td className="py-4 px-5 whitespace-nowrap">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-xl bg-[#EBF2ED] border border-[#C6DACB] flex items-center justify-center text-[#385A48]">
                                    <Clock className="w-4 h-4" />
                                  </div>
                                  <div>
                                    <p className="font-bold text-[#232926] text-xs">{apt.appointmentDate}</p>
                                    <p className="text-[11px] text-[#70675D] font-mono">
                                      {apt.startTime} - {apt.endTime}
                                    </p>
                                  </div>
                                </div>
                              </td>

                              <td className="py-4 px-5">
                                <p className="font-bold text-[#232926] line-clamp-1">{apt.serviceName}</p>
                                <p className="text-[11px] text-[#8A6836] font-medium line-clamp-1 mt-0.5">
                                  {apt.stageName}
                                </p>
                              </td>

                              <td className="py-4 px-5 whitespace-nowrap">
                                <div className="flex items-center gap-2.5">
                                  <div className="relative w-7 h-7 rounded-full overflow-hidden border border-[#385A48]">
                                    <Image
                                      src={apt.doctor.avatarUrl}
                                      alt={apt.doctor.name}
                                      fill
                                      className="object-cover"
                                    />
                                  </div>
                                  <span className="font-medium text-[#232926]">{apt.doctor.name}</span>
                                </div>
                              </td>

                              <td className="py-4 px-5 whitespace-nowrap">
                                <div className="flex items-center gap-1.5 text-[#5C5248]">
                                  <MapPin className="w-3.5 h-3.5 text-[#385A48] flex-shrink-0" />
                                  <span className="truncate max-w-[150px]">{apt.roomName}</span>
                                </div>
                              </td>

                              <td className="py-4 px-5 max-w-xs">
                                <p className="text-[#63594F] text-[11px] line-clamp-2 italic">
                                  &ldquo;{apt.dentistNotes}&rdquo;
                                </p>
                              </td>

                              <td className="py-4 px-5 whitespace-nowrap text-center">
                                {apt.status === "upcoming" ? (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF0DC] text-[#8C6016] border border-[#E8D4B0] font-bold text-[10px]">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880] animate-pulse" />
                                    {apt.statusText}
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EBF5EF] text-[#247A47] border border-[#C5E8D2] font-bold text-[10px]">
                                    <CheckCircle2 className="w-3 h-3" />
                                    {apt.statusText}
                                  </span>
                                )}
                              </td>

                              <td className="py-4 px-5 text-right whitespace-nowrap">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSelectedAppointment(apt);
                                  }}
                                  className="px-3 py-1.5 rounded-xl bg-[#FAF7F2] hover:bg-[#385A48] text-[#385A48] hover:text-white border border-[#E0D7CB] hover:border-[#385A48] text-[11px] font-bold transition-all cursor-pointer"
                                >
                                  Xem Chỉ Dẫn
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            </>
          )}

          {/* ===================================================================== */}
          {/* VIEW 2: THANH TOÁN HÓA ĐƠN */}
          {/* ===================================================================== */}
          {currentView === "payment" && (
            <div className="space-y-8 animate-in fade-in duration-200 w-full">
              {/* Header Title */}
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#385A48] flex items-center gap-2">
                  <span>TRUNG TÂM THANH TOÁN ĐIỆN TỬ</span>
                  <span className="w-1 h-1 rounded-full bg-[#C5A880]" />
                  <span className="text-[#8C7355]">HÓA ĐƠN & VIETQR</span>
                </p>
                <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#232926] tracking-tight">
                  Quản Lý Thanh Toán & Hóa Đơn Điều Trị
                </h1>
              </div>

              {/* 1. CHỌN NỘI DUNG ĐỂ THANH TOÁN (TOP SECTION) */}
              <div className="rounded-3xl bg-white border border-[#E8DFD1] shadow-sm p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F2ECE2] pb-5">
                  <div>
                    <h3 className="text-lg font-serif-luxury font-bold text-[#232926] flex items-center gap-2">
                      <Receipt className="w-5 h-5 text-[#385A48]" />
                      <span>Các Khoản Phí Chờ Thanh Toán</span>
                    </h3>
                    <p className="text-xs text-[#70675D] mt-0.5">
                      Chọn một hoặc nhiều nội dung bên dưới để thanh toán trực tuyến qua VietQR
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#70675D]">Đã chọn:</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#385A48] text-white text-xs font-bold">
                      {selectedPendingIds.length} mục
                    </span>
                  </div>
                </div>

                {/* List of Pending Items */}
                <div className="space-y-3.5">
                  {mockPendingPayments.map((item: PendingPaymentItem) => {
                    const isSelected = selectedPendingIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        onClick={() => togglePendingSelection(item.id)}
                        className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                          isSelected
                            ? "bg-[#FAF7F2] border-[#385A48] ring-1 ring-[#385A48] shadow-xs"
                            : "bg-white border-[#E8DFD1] hover:border-[#C5A880]"
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          {/* Checkbox */}
                          <div
                            className={`w-5 h-5 rounded-lg mt-0.5 flex items-center justify-center transition-colors ${
                              isSelected
                                ? "bg-[#385A48] text-white"
                                : "border border-[#C5B8A8] bg-white"
                            }`}
                          >
                            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </div>

                          <div className="space-y-1">
                            <h4 className="text-sm font-bold text-[#232926]">{item.serviceName}</h4>
                            <p className="text-xs text-[#8A6836] font-medium">{item.stageName}</p>
                            <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#70675D] pt-1">
                              <span>Bác sĩ chỉ định: <strong className="text-[#232926]">{item.doctorName}</strong></span>
                              <span>•</span>
                              <span>Hạn thanh toán: <strong className="text-[#232926]">{item.dueDate}</strong></span>
                            </div>
                            {item.note && (
                              <p className="text-[11px] text-[#2D8B55] font-medium flex items-center gap-1 pt-0.5">
                                <Sparkles className="w-3 h-3" />
                                <span>{item.note}</span>
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Price Details */}
                        <div className="text-left md:text-right flex-shrink-0 md:pl-4 md:border-l border-[#EADECF]">
                          {item.discountAmount && item.discountAmount > 0 && (
                            <p className="text-[11px] text-[#A3978A] line-through">
                              {item.amount.toLocaleString("vi-VN")} đ
                            </p>
                          )}
                          <p className="text-lg font-bold font-mono text-[#385A48]">
                            {item.finalAmount.toLocaleString("vi-VN")} đ
                          </p>
                          {item.finalAmount === 0 ? (
                            <span className="inline-block px-2 py-0.5 rounded-full bg-[#EBF5EF] text-[#247A47] text-[10px] font-bold">
                              Miễn Phí Hội Viên
                            </span>
                          ) : (
                            <span className="text-[10px] text-[#8C6016] font-bold">
                              Chưa thanh toán
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Checkout Summary Box */}
                <div className="p-6 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#70675D]">Tổng số tiền cần thanh toán:</p>
                    <p className="text-2xl sm:text-3xl font-black font-mono text-[#385A48]">
                      {totalPaymentAmount.toLocaleString("vi-VN")} đ
                    </p>
                    <p className="text-[11px] text-[#8C7E72] mt-0.5">
                      🔒 Hỗ trợ chuyển khoản nhanh VietQR 24/7 hoặc thẻ ngân hàng
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      if (totalPaymentAmount === 0) {
                        alert("Các khoản đã chọn được miễn phí 100% dành cho Hội viên VIP Diamond!");
                        return;
                      }
                      setShowQrModal(true);
                    }}
                    disabled={selectedPendingIds.length === 0}
                    className="px-8 py-4 rounded-2xl bg-[#385A48] hover:bg-[#274133] text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-[#385A48]/25 hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <QrCode className="w-4 h-4" />
                    <span>Thanh Toán Ngay Qua VietQR</span>
                  </button>
                </div>
              </div>

              {/* 2. LỊCH SỬ THANH TOÁN (BOTTOM SECTION) */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-serif-luxury font-bold text-[#232926] flex items-center gap-2">
                    <Clock className="w-5 h-5 text-[#385A48]" />
                    <span>Lịch Sử Giao Dịch & Hóa Đơn VAT</span>
                  </h3>
                  <p className="text-xs text-[#70675D] mt-0.5">
                    Danh sách các đợt thanh toán thành công và hóa đơn điện tử của bạn tại SERENE Dental Spa
                  </p>
                </div>

                <div className="rounded-3xl bg-white border border-[#E8DFD1] shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-[#E8DFD1] bg-[#FAF7F2] text-[11px] font-bold text-[#70675D] uppercase tracking-wider">
                          <th className="py-4 px-5">Mã Hóa Đơn</th>
                          <th className="py-4 px-5">Ngày Giao Dịch</th>
                          <th className="py-4 px-5">Nội Dung Thanh Toán</th>
                          <th className="py-4 px-5">Phương Thức</th>
                          <th className="py-4 px-5 text-right">Số Tiền</th>
                          <th className="py-4 px-5 text-center">Trạng Thái</th>
                          <th className="py-4 px-5 text-right">Hóa Đơn VAT</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F2ECE2] text-xs">
                        {mockPaymentHistory.map((item) => (
                          <tr key={item.id} className="hover:bg-[#FAF7F2]/80 transition-colors">
                            <td className="py-4 px-5 font-mono font-bold text-[#385A48] whitespace-nowrap">
                              {item.invoiceCode}
                            </td>
                            <td className="py-4 px-5 text-[#70675D] whitespace-nowrap">
                              {item.paymentDate}
                            </td>
                            <td className="py-4 px-5">
                              <p className="font-bold text-[#232926]">{item.description}</p>
                              <p className="text-[11px] text-[#8A6836]">{item.serviceCategory}</p>
                            </td>
                            <td className="py-4 px-5 text-[#5C5248] whitespace-nowrap">
                              {item.method}
                            </td>
                            <td className="py-4 px-5 text-right font-mono font-bold text-[#232926] whitespace-nowrap">
                              {item.amount.toLocaleString("vi-VN")} đ
                            </td>
                            <td className="py-4 px-5 text-center whitespace-nowrap">
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EBF5EF] text-[#247A47] border border-[#C5E8D2] font-bold text-[10px]">
                                <CheckCircle2 className="w-3 h-3" />
                                {item.statusText}
                              </span>
                            </td>
                            <td className="py-4 px-5 text-right whitespace-nowrap">
                              <button
                                onClick={() =>
                                  alert(`Đang tải hóa đơn điện tử ${item.invoiceCode} định dạng PDF chuẩn Tổng cục Thuế...`)
                                }
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FAF7F2] hover:bg-[#385A48] text-[#385A48] hover:text-white border border-[#E0D7CB] hover:border-[#385A48] text-[11px] font-bold transition-all cursor-pointer"
                              >
                                <Download className="w-3.5 h-3.5" />
                                <span>Tải VAT</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* VIEW 3: ĐẶT HẸN KHÁM MỚI (FULL WIDTH EXPANDED FORM) */}
          {/* ===================================================================== */}
          {currentView === "booking" && (
            <div className="space-y-8 animate-in fade-in duration-200 w-full">
              {/* Header Title */}
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#385A48] flex items-center gap-2">
                  <span>DÀNH RIÊNG CHO BỆNH NHÂN</span>
                  <span className="w-1 h-1 rounded-full bg-[#C5A880]" />
                  <span className="text-[#8C7355]">ƯU TIÊN LỊCH KHÁM VIP</span>
                </p>
                <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#232926] tracking-tight">
                  Đặt Lịch Khám & Tái Khám Chuyên Sâu
                </h1>
              </div>

              {bookingSuccess ? (
                /* Booking Success Card */
                <div className="p-8 sm:p-14 rounded-3xl bg-white border border-[#C5DACB] shadow-sm text-center space-y-6 animate-in zoom-in-95 duration-200 w-full">
                  <div className="w-20 h-20 rounded-full bg-[#EBF5EF] text-[#2D8B55] flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-11 h-11" />
                  </div>
                  <div className="space-y-2.5 max-w-lg mx-auto">
                    <h3 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#232926]">
                      Đặt Lịch Khám Thành Công!
                    </h3>
                    <p className="text-xs sm:text-sm text-[#70675D] leading-relaxed">
                      Lịch hẹn khám dịch vụ <strong className="text-[#232926]">{bookingData.service}</strong> vào ngày{" "}
                      <strong className="text-[#385A48]">{bookingData.date} lúc {bookingData.time}</strong> cùng{" "}
                      <strong className="text-[#232926]">{bookingData.doctor}</strong> tại{" "}
                      <strong className="text-[#232926]">{bookingData.branch.split(",")[0]}</strong> đã được xếp chỗ ưu tiên.
                    </p>
                  </div>
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                    <button
                      onClick={() => setCurrentView("overview")}
                      className="px-8 py-3.5 rounded-2xl bg-[#385A48] text-white text-xs font-bold uppercase tracking-wider shadow-sm hover:bg-[#274133] transition-colors cursor-pointer"
                    >
                      Xem Lịch Khám Của Tôi
                    </button>
                    <button
                      onClick={() => setBookingSuccess(false)}
                      className="px-8 py-3.5 rounded-2xl bg-[#FAF7F2] text-[#385A48] border border-[#E0D7CB] text-xs font-bold uppercase tracking-wider hover:bg-[#F2ECE2] transition-colors cursor-pointer"
                    >
                      Đặt Thêm Lịch Hẹn Khác
                    </button>
                  </div>
                </div>
              ) : (
                /* Full-Width Booking Form */
                <form
                  onSubmit={handleBookingSubmit}
                  className="rounded-3xl bg-white border border-[#E8DFD1] shadow-sm p-6 sm:p-10 space-y-8 w-full"
                >
                  {/* Info Notice */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#EBF2ED] border border-[#C6DACB] flex items-center gap-3.5 text-xs text-[#2D4A3B]">
                    <Sparkles className="w-5 h-5 text-[#385A48] flex-shrink-0" />
                    <span>
                      Hội viên <strong>VIP Diamond</strong> được hưởng đặc quyền miễn phí khám tư vấn chuyên gia và ưu tiên phục vụ tại phòng VIP không cần chờ đợi.
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Dịch vụ khám */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#4A423B]">
                        Dịch Vụ Khám / Tái Khám *
                      </label>
                      <select
                        value={bookingData.service}
                        onChange={(e) => setBookingData({ ...bookingData, service: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E0D7CB] focus:bg-white focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] outline-none text-xs font-medium transition-all"
                      >
                        <option value="Niềng Răng Invisalign (Tái Khám)">Niềng Răng Invisalign (Tái Khám & Nhận Khay)</option>
                        <option value="Spa Răng & Vệ Sinh Nha Chu">Spa Răng & Vệ Sinh Nha Chu Sóng Siêu Âm</option>
                        <option value="Dán Sứ Veneer Không Mài">Dán Sứ Veneer Không Mài Emax / Lisi</option>
                        <option value="Cấy Ghép Implant Thụy Sĩ">Cấy Ghép Trụ Implant Thụy Sĩ Straumann</option>
                        <option value="Tẩy Trắng Răng Laser">Tẩy Trắng Răng Laser Whitening Luxury</option>
                        <option value="Nhổ Răng Khôn Sóng Siêu Âm">Nhổ Răng Khôn Không Đau Piezotome</option>
                      </select>
                    </div>

                    {/* Bác sĩ phụ trách */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#4A423B]">
                        Bác Sĩ Chuyên Khoa Phụ Trách
                      </label>
                      <select
                        value={bookingData.doctor}
                        onChange={(e) => setBookingData({ ...bookingData, doctor: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E0D7CB] focus:bg-white focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] outline-none text-xs font-medium transition-all"
                      >
                        <option value="TS. BS. Nguyễn Minh Đức">TS. BS. Nguyễn Minh Đức (Bác sĩ điều trị chính)</option>
                        <option value="ThS. BS. Lê Hoàng Yến">ThS. BS. Lê Hoàng Yến (Chuyên gia Nha Chu & Thẩm Mỹ)</option>
                        <option value="TS. BS. Trần Đình Tuyên">TS. BS. Trần Đình Tuyên (Chuyên gia Phẫu Thuật Implant)</option>
                        <option value="Bất kỳ bác sĩ nào còn lịch">Bất kỳ bác sĩ nào còn lịch trống sớm nhất</option>
                      </select>
                    </div>

                    {/* Cơ sở phòng khám */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#4A423B]">
                        Cơ Sở SERENE
                      </label>
                      <select
                        value={bookingData.branch}
                        onChange={(e) => setBookingData({ ...bookingData, branch: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E0D7CB] focus:bg-white focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] outline-none text-xs font-medium transition-all"
                      >
                        <option value="SERENE 12B Tràng Tiền, Hoàn Kiếm, Hà Nội">SERENE 12B Tràng Tiền, Hoàn Kiếm, Hà Nội</option>
                        <option value="SERENE 88 Nguyễn Huệ, Quận 1, TP. HCM">SERENE 88 Nguyễn Huệ, Quận 1, TP. HCM</option>
                      </select>
                    </div>

                    {/* Ngày mong muốn */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#4A423B]">
                        Ngày Khám Mong Muốn *
                      </label>
                      <input
                        type="date"
                        required
                        value={bookingData.date}
                        onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E0D7CB] focus:bg-white focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] outline-none text-xs font-medium transition-all"
                      />
                    </div>
                  </div>

                  {/* Khung giờ khám */}
                  <div className="space-y-3">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#4A423B]">
                      Chọn Khung Giờ Khám Phù Hợp:
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                      {["08:30", "09:30", "10:30", "14:00", "15:30", "17:00"].map((slot) => {
                        const isChosen = bookingData.time === slot;
                        return (
                          <button
                            type="button"
                            key={slot}
                            onClick={() => setBookingData({ ...bookingData, time: slot })}
                            className={`py-3.5 rounded-2xl text-xs font-mono font-bold transition-all cursor-pointer ${
                              isChosen
                                ? "bg-[#385A48] text-white shadow-md shadow-[#385A48]/20"
                                : "bg-[#FAF7F2] border border-[#E0D7CB] text-[#232926] hover:border-[#385A48] hover:bg-white"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Ghi chú tình trạng */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#4A423B]">
                      Mô Tả Triệu Chứng / Yêu Cầu Riêng Cho Bác Sĩ (Tùy chọn)
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Ví dụ: Răng cối hàm dưới có cảm giác cộm nhẹ khi nhai, muốn bác sĩ mài chỉnh lại điểm tiếp xúc hoặc kiểm tra chân răng..."
                      value={bookingData.notes}
                      onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
                      className="w-full p-4 rounded-2xl bg-[#FAF7F2] border border-[#E0D7CB] focus:bg-white focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] outline-none text-xs transition-all leading-relaxed"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      disabled={bookingLoading}
                      className="px-10 py-4 rounded-2xl bg-[#385A48] hover:bg-[#274133] text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-[#385A48]/20 transition-all cursor-pointer flex items-center gap-2.5"
                    >
                      <Send className="w-4 h-4" />
                      <span>{bookingLoading ? "Đang xếp lịch..." : "Xác Nhận Đặt Lịch Hẹn Ngay"}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* ===================================================================== */}
          {/* VIEW 4: THÔNG TIN TÀI KHOẢN (FULL WIDTH EXPANDED FORM) */}
          {/* ===================================================================== */}
          {currentView === "account" && (
            <div className="space-y-8 animate-in fade-in duration-200 w-full">
              {/* Header Title */}
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#385A48] flex items-center gap-2">
                  <span>HỒ SƠ BỆNH NHÂN SUPABASE</span>
                  <span className="w-1 h-1 rounded-full bg-[#C5A880]" />
                  <span className="text-[#8C7355]">BẢNG PUBLIC.PROFILES</span>
                </p>
                <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#232926] tracking-tight">
                  Cài Đặt Hồ Sơ Bệnh Nhân & An Toàn Y Tế
                </h1>
              </div>

              {/* Notification Banner upon save */}
              {saveMessage && (
                <div
                  className={`p-4 rounded-2xl border flex items-center gap-3 text-xs animate-in fade-in ${
                    saveMessage.type === "success"
                      ? "bg-[#EBF5EF] border-[#C5E8D2] text-[#247A47]"
                      : "bg-red-50 border-red-200 text-red-700"
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                  <span className="font-bold">{saveMessage.text}</span>
                </div>
              )}

              {/* Full Width Account Form */}
              <form onSubmit={handleAccountSubmit} className="space-y-8 w-full">
                {/* 1. THÔNG TIN CÁ NHÂN & LIÊN HỆ (public.profiles) */}
                <div className="rounded-3xl bg-white border border-[#E8DFD1] shadow-sm p-6 sm:p-10 space-y-8">
                  <div className="flex items-center gap-3.5 border-b border-[#F2ECE2] pb-5">
                    <div className="w-10 h-10 rounded-2xl bg-[#EBF2ED] text-[#385A48] flex items-center justify-center">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-serif-luxury font-bold text-[#232926]">
                        Thông Tin Định Danh & Liên Hệ
                      </h3>
                      <p className="text-xs text-[#70675D]">
                        Các trường dữ liệu lưu trữ trực tiếp trên cơ sở dữ liệu `public.profiles` của Supabase
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* full_name */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#70675D]">
                        Họ và Tên (full_name) *
                      </label>
                      <input
                        type="text"
                        required
                        value={accountData.fullName}
                        onChange={(e) => setAccountData({ ...accountData, fullName: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E0D7CB] text-xs font-bold text-[#232926] focus:bg-white focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] outline-none transition-all"
                        placeholder="Nhập họ và tên đầy đủ"
                      />
                    </div>

                    {/* phone */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#70675D]">
                        Số Điện Thoại (phone) *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-[#70675D] absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required
                          value={accountData.phone}
                          onChange={(e) => setAccountData({ ...accountData, phone: e.target.value })}
                          className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E0D7CB] text-xs font-bold text-[#232926] focus:bg-white focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] outline-none transition-all"
                          placeholder="0988 250 606"
                        />
                      </div>
                    </div>

                    {/* email (Readonly from Auth) */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#70675D]">
                        Email Tài Khoản (email)
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#70675D] absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          disabled
                          value={accountData.email}
                          className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#F0EBE1] border border-[#E0D7CB] text-xs font-medium text-[#70675D] cursor-not-allowed"
                        />
                      </div>
                    </div>

                    {/* date_of_birth */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#70675D]">
                        Ngày Sinh (date_of_birth)
                      </label>
                      <input
                        type="date"
                        value={accountData.dateOfBirth}
                        onChange={(e) => setAccountData({ ...accountData, dateOfBirth: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E0D7CB] text-xs font-medium text-[#232926] focus:bg-white focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] outline-none transition-all"
                      />
                    </div>

                    {/* gender */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#70675D]">
                        Giới Tính (gender)
                      </label>
                      <select
                        value={accountData.gender}
                        onChange={(e) =>
                          setAccountData({
                            ...accountData,
                            gender: e.target.value as "male" | "female" | "other",
                          })
                        }
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E0D7CB] text-xs font-bold text-[#232926] focus:bg-white focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] outline-none transition-all"
                      >
                        <option value="male">Nam (male)</option>
                        <option value="female">Nữ (female)</option>
                        <option value="other">Khác (other)</option>
                      </select>
                    </div>

                    {/* address */}
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-[#70675D]">
                        Địa Chỉ Thường Trú (address)
                      </label>
                      <input
                        type="text"
                        value={accountData.address}
                        onChange={(e) => setAccountData({ ...accountData, address: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E0D7CB] text-xs font-medium text-[#232926] focus:bg-white focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] outline-none transition-all"
                        placeholder="Số nhà, Tên đường, Quận/Huyện, Thành phố"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. TIỀN SỬ BỆNH LÝ (public.profiles.medical_history) */}
                <div className="rounded-3xl bg-white border border-[#E8DFD1] shadow-sm p-6 sm:p-10 space-y-6">
                  <div className="flex items-center gap-3.5 border-b border-[#F2ECE2] pb-5">
                    <div className="w-10 h-10 rounded-2xl bg-red-50 text-[#C04242] flex items-center justify-center">
                      <HeartPulse className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-serif-luxury font-bold text-[#232926]">
                        Tiền Sử Y Tế & Dị Ứng (medical_history)
                      </h3>
                      <p className="text-xs text-[#70675D]">
                        Lưu trữ tiền sử dị ứng thuốc tê, kháng sinh, tim mạch hoặc bệnh nền của bệnh nhân
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-[#70675D]">
                      Chi Tiết Tiền Sử Bệnh Lý & Dị Ứng
                    </label>
                    <textarea
                      rows={4}
                      value={accountData.medicalHistory}
                      onChange={(e) => setAccountData({ ...accountData, medicalHistory: e.target.value })}
                      className="w-full p-4 rounded-2xl bg-[#FAF7F2] border border-[#E0D7CB] text-xs font-medium text-[#232926] focus:bg-white focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] outline-none transition-all leading-relaxed"
                      placeholder="Ví dụ: Không dị ứng thuốc tê Lidocain, không mắc bệnh tim mạch hay máu khó đông..."
                    />
                  </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSavingProfile}
                    className="px-10 py-4 rounded-2xl bg-[#385A48] hover:bg-[#274133] text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-[#385A48]/20 transition-all cursor-pointer flex items-center gap-2.5"
                  >
                    {isSavingProfile && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{isSavingProfile ? "Đang lưu lên Supabase..." : "Cập Nhật Hồ Sơ Bệnh Nhân"}</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>

      {/* ========================================================================= */}
      {/* 3. MODAL VIETQR PAYMENT (QUÉT MÃ CHUYỂN KHOẢN TỰ ĐỘNG) */}
      {/* ========================================================================= */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-md rounded-3xl bg-white border border-[#E8DFD1] shadow-2xl p-6 sm:p-8 space-y-6 text-[#232926] max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold tracking-widest text-[#385A48] uppercase">
                  CỔNG THANH TOÁN VIETQR 24/7
                </span>
                <h3 className="text-xl font-serif-luxury font-bold text-[#232926]">
                  Quét Mã Để Thanh Toán
                </h3>
              </div>
              <button
                onClick={() => setShowQrModal(false)}
                className="p-2 rounded-full bg-[#FAF7F2] hover:bg-[#F2ECE2] text-[#70675D] hover:text-[#232926] transition-colors cursor-pointer border border-[#E6DDD0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* QR Code Graphic Area */}
            <div className="p-6 rounded-3xl bg-[#FAF7F2] border border-[#E8DFD1] text-center space-y-4 shadow-inner">
              <div className="relative w-48 h-48 mx-auto bg-white p-3 rounded-2xl shadow-sm border border-[#E0D7CB] flex items-center justify-center">
                <Image
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=SERENEDENTAL_BN2026_AMOUNT_${totalPaymentAmount}`}
                  alt="Mã VietQR SERENE Dental Spa"
                  width={180}
                  height={180}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="space-y-0.5">
                <p className="text-xs text-[#70675D]">Số tiền thanh toán:</p>
                <p className="text-2xl font-black font-mono text-[#385A48]">
                  {totalPaymentAmount.toLocaleString("vi-VN")} đ
                </p>
              </div>
            </div>

            {/* Transfer Information Details */}
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE2D5]">
                <span className="text-[#70675D]">Ngân hàng:</span>
                <span className="font-bold text-[#232926]">MB Bank (Ngân Hàng Quân Đội)</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE2D5]">
                <span className="text-[#70675D]">Số tài khoản:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-[#385A48] text-sm">8888 2026 8888</span>
                  <button
                    onClick={() => copyToClipboard("888820268888")}
                    className="p-1 rounded bg-white hover:bg-[#EBF2ED] text-[#385A48] border border-[#C6DACB] cursor-pointer"
                    title="Sao chép số tài khoản"
                  >
                    {copiedAccount ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE2D5]">
                <span className="text-[#70675D]">Chủ tài khoản:</span>
                <span className="font-bold text-[#232926]">CONG TY CP NHA KHOA SERENE</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF7F2] border border-[#EAE2D5]">
                <span className="text-[#70675D]">Nội dung CK:</span>
                <span className="font-mono font-bold text-[#8C6016]">SERENE BN2026 THACH</span>
              </div>
            </div>

            {/* Confirmation Buttons */}
            <div className="pt-2 space-y-2">
              <button
                onClick={() => {
                  alert("Hệ thống SERENE Dental đã ghi nhận giao dịch của bạn và đang tự động đối soát xác nhận!");
                  setShowQrModal(false);
                }}
                className="w-full py-3.5 rounded-2xl bg-[#385A48] hover:bg-[#274133] text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-[#385A48]/20 transition-all cursor-pointer"
              >
                Tôi Đã Chuyển Khoản Thành Công
              </button>
              <p className="text-[11px] text-center text-[#70675D]">
                🔒 Giao dịch được xử lý tự động trong vòng 30 giây qua cổng thanh toán NAPAS/VietQR.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. MODAL DETAIL PREVIEW FOR AN APPOINTMENT */}
      {/* ========================================================================= */}
      {selectedAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg rounded-3xl bg-white border border-[#E8DFD1] shadow-2xl p-6 sm:p-8 space-y-6 text-[#232926] max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <span className="text-[10px] font-bold tracking-widest text-[#385A48] uppercase">
                  CHI TIẾT LỊCH HẸN BỆNH NHÂN
                </span>
                <h3 className="text-xl font-serif-luxury font-bold text-[#232926]">
                  {selectedAppointment.serviceName}
                </h3>
                <p className="text-xs text-[#8A6836] font-bold">
                  {selectedAppointment.stageName}
                </p>
              </div>
              <button
                onClick={() => setSelectedAppointment(null)}
                className="p-2 rounded-full bg-[#FAF7F2] hover:bg-[#F2ECE2] text-[#70675D] hover:text-[#232926] transition-colors cursor-pointer border border-[#E6DDD0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Time & Location Box */}
            <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
              <div>
                <p className="text-[10px] text-[#70675D] uppercase tracking-wider font-bold">
                  Thời Gian Khám
                </p>
                <p className="text-xs font-bold text-[#232926] mt-1">
                  {selectedAppointment.appointmentDate}
                </p>
                <p className="text-xs font-mono font-bold text-[#385A48]">
                  {selectedAppointment.startTime} - {selectedAppointment.endTime}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-[#70675D] uppercase tracking-wider font-bold">
                  Địa Điểm Khám
                </p>
                <p className="text-xs font-bold text-[#232926] mt-1">
                  {selectedAppointment.branch}
                </p>
                <p className="text-[11px] text-[#70675D] truncate">
                  {selectedAppointment.roomName}
                </p>
              </div>
            </div>

            {/* Doctor Info */}
            <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#FAF7F2] border border-[#E8DFD1]">
              <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-[#385A48] flex-shrink-0">
                <Image
                  src={selectedAppointment.doctor.avatarUrl}
                  alt={selectedAppointment.doctor.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-xs font-bold text-[#232926]">{selectedAppointment.doctor.name}</p>
                <p className="text-[11px] text-[#70675D]">{selectedAppointment.doctor.title}</p>
              </div>
            </div>

            {/* Purpose & Clinical Notes */}
            <div className="space-y-3">
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#385A48] uppercase tracking-wider">
                  Mục đích điều trị buổi này:
                </p>
                <p className="text-xs text-[#463F38] leading-relaxed">
                  {selectedAppointment.purpose}
                </p>
              </div>

              {selectedAppointment.dentistNotes && (
                <div className="p-4 rounded-2xl bg-[#FAF0DC]/70 border border-[#E8D4B0] text-xs space-y-1">
                  <p className="font-bold text-[#8C6016] flex items-center gap-1.5">
                    <Info className="w-3.5 h-3.5 text-[#C5A880]" />
                    <span>Lời dặn của Bác sĩ trước khi đến:</span>
                  </p>
                  <p className="text-[#5C451D] leading-relaxed italic">
                    &ldquo;{selectedAppointment.dentistNotes}&rdquo;
                  </p>
                </div>
              )}
            </div>

            {/* Actions Footer */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedAppointment(null)}
                className="px-5 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F2ECE2] text-xs font-bold text-[#232926] transition-colors cursor-pointer border border-[#E0D7CB]"
              >
                Đóng
              </button>
              <button
                onClick={() => {
                  setSelectedAppointment(null);
                  setCurrentView("booking");
                  setBookingSuccess(false);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#385A48] hover:bg-[#274133] text-xs font-bold text-white shadow-sm shadow-[#385A48]/20 transition-all cursor-pointer"
              >
                Đổi Sang Lịch Khác
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
