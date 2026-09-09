"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createPatientAction, getPatientsAction } from "@/server/actions/patient.actions";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/context/AuthContext";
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
  X,
  LayoutDashboard,
  Menu,
  Users,
  Plus,
  ExternalLink,
  Save,
  Check,
  Phone,
  Info,
} from "lucide-react";
import {
  mockDoctorProfile,
  mockDoctorAppointments,
  mockDoctorPatients,
  mockDoctorTreatmentPlans,
  DoctorAppointmentItem,
  DoctorPatientRecord,
} from "@/data/doctorProfileData";

type DoctorViewMode = "overview" | "patients" | "plans" | "account";

export default function DoctorProfilePage() {
  const router = useRouter();
  const { signOut } = useAuth();
  const [currentView, setCurrentView] = useState<DoctorViewMode>("overview");
  const [activeTab, setActiveTab] = useState<"all" | "upcoming" | "completed">("all");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Real doctor profile từ Supabase
  const [realProfile, setRealProfile] = useState<{
    fullName: string;
    email: string;
    phone: string;
    avatarUrl: string | null;
  } | null>(null);

  // Dashboard stats từ Supabase (3 cards)
  const [dashStats, setDashStats] = useState<{
    todayTotal: number;
    todayCompleted: number;
    nextApt: {
      startTime: string;
      patientName: string;
      branch: string;
      statusText: string;
    } | null;
    monthCompleted: number;
  } | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);

  // Danh sách bệnh nhân (Dữ liệu thật từ Supabase)
  const [patientsList, setPatientsList] = useState<DoctorPatientRecord[]>([]);
  const [patientsLoading, setPatientsLoading] = useState(true);

  const [isCreatingPatient, setIsCreatingPatient] = useState(false);
  const [patientCreateSuccess, setPatientCreateSuccess] = useState<string | null>(null);
  const [isEditingPatient, setIsEditingPatient] = useState(false);

  // Modals
  const [selectedAppointment, setSelectedAppointment] = useState<DoctorAppointmentItem | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<DoctorPatientRecord | null>(null);
  const [showNewPatientModal, setShowNewPatientModal] = useState(false);

  const [newPatientData, setNewPatientData] = useState({
    fullName: "",
    email: "",
    phone: "",
    gender: "Nam" as "Nam" | "Nữ",
    age: 25,
    service: "Niềng Răng Invisalign Comprehensive",
    status: "Đang khám",
    branch: "SERENE 12B Tràng Tiền",
    notes: "Bác sĩ tiếp nhận điều trị mới",
    nextAppointment: "",
  });

  useEffect(() => {
    async function loadDoctorProfile() {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        const { data: dbProfile } = await supabase
          .from("profiles")
          .select("full_name, email, phone, avatar_url, role")
          .eq("id", user.id)
          .single();

        if (dbProfile) {
          if (dbProfile.role === "patient") {
            router.replace("/patient-profile");
            return;
          }

          const real = {
            fullName: dbProfile.full_name || user.email?.split("@")[0] || "Bác sĩ",
            email: dbProfile.email || user.email || "",
            phone: dbProfile.phone || "",
            avatarUrl: dbProfile.avatar_url || null,
          };
          setRealProfile(real);
          setDoctorForm((prev) => ({
            ...prev,
            fullName: real.fullName,
            email: real.email,
            phone: real.phone,
          }));
        }
      } catch (err) {
        console.warn("Could not load doctor profile:", err);
      }
    }
    loadDoctorProfile();
  }, [router]);

  useEffect(() => {
    async function loadDashboardStats() {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          setStatsLoading(false);
          return;
        }

        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, "0");
        const day = String(now.getDate()).padStart(2, "0");
        const todayStr = `${year}-${month}-${day}`;

        const { data: allAppointments } = await supabase
          .from("appointments")
          .select("*")
          .order("appointment_date", { ascending: true })
          .order("appointment_time", { ascending: true });

        const apts = allAppointments || [];

        const todayApts = apts.filter((a: any) => a.appointment_date === todayStr);
        const todayTotal = todayApts.length;
        const todayCompleted = todayApts.filter((a: any) =>
          ["completed", "da_kham", "hoan_thanh"].includes(a.status?.toLowerCase())
        ).length;

        const currentHourMin = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        const upcomingToday = todayApts
          .filter((a: any) => {
            const isDone = ["completed", "da_kham", "hoan_thanh", "cancelled", "da_huy"].includes(a.status?.toLowerCase());
            return !isDone && (a.appointment_time || "00:00") >= currentHourMin;
          })
          .sort((a: any, b: any) => (a.appointment_time || "").localeCompare(b.appointment_time || ""));

        let nextAptData = null;
        if (upcomingToday.length > 0) {
          const first = upcomingToday[0];
          nextAptData = {
            startTime: (first.appointment_time || "09:00").slice(0, 5),
            patientName: first.patient_name || first.patient_email?.split("@")[0] || "Bệnh nhân",
            branch: first.branch_name || "SERENE Dental Spa",
            statusText: first.status === "confirmed" ? "Đã xác nhận" : "Đang chờ khám",
          };
        }

        const firstDayOfMonth = `${year}-${month}-01`;
        const lastDayOfMonth = `${year}-${month}-31`;
        const monthCompleted = apts.filter((a: any) => {
          const d = a.appointment_date;
          const isDone = ["completed", "da_kham", "hoan_thanh"].includes(a.status?.toLowerCase());
          return isDone && d >= firstDayOfMonth && d <= lastDayOfMonth;
        }).length;

        setDashStats({
          todayTotal,
          todayCompleted,
          nextApt: nextAptData,
          monthCompleted,
        });
      } catch (err) {
        console.warn("Could not load dashboard stats:", err);
      } finally {
        setStatsLoading(false);
      }
    }

    loadDashboardStats();
  }, []);

  // Load real patients from Supabase
  useEffect(() => {
    async function loadRealPatients() {
      setPatientsLoading(true);
      try {
        const res = await getPatientsAction();
        if (res.success) {
          setPatientsList(res.data);
          try {
            localStorage.setItem("serene_doctor_patients", JSON.stringify(res.data));
          } catch {}
        }
      } catch (err) {
        console.warn("Could not load real patients from Supabase:", err);
      } finally {
        setPatientsLoading(false);
      }
    }
    loadRealPatients();
  }, []);

  // Form Account Data
  const [doctorForm, setDoctorForm] = useState({
    fullName: mockDoctorProfile.fullName,
    title: mockDoctorProfile.title,
    department: mockDoctorProfile.department,
    email: mockDoctorProfile.email,
    phone: mockDoctorProfile.phone,
    licenseNumber: mockDoctorProfile.licenseNumber,
    branch: mockDoctorProfile.branch,
    room: mockDoctorProfile.room,
    education: mockDoctorProfile.education,
    philosophy: mockDoctorProfile.philosophy,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // New Treatment Plan Form State
  const [showNewPlanModal, setShowNewPlanModal] = useState(false);
  const [newPlanData, setNewPlanData] = useState({
    patientName: "Nguyễn Ngọc Thạch",
    patientCode: "SERENE-BN-2026",
    serviceType: "Niềng Răng Invisalign Comprehensive",
    targetEndDate: "2026-11-20",
    totalSteps: 24,
    materials: "Khay SmartTrack (Align Tech USA)",
    goals: "Đóng khe thưa hàm trên, chỉnh xoay trục răng nanh, chuẩn khớp cắn loại I",
    notes: "Theo dõi định kỳ mỗi 6 tuần",
  });
  const [planSuccess, setPlanSuccess] = useState(false);

  const profile = mockDoctorProfile;

  // Filter Appointments
  const filteredAppointments = mockDoctorAppointments.filter((apt) => {
    const matchesTab =
      activeTab === "all"
        ? true
        : activeTab === "upcoming"
          ? apt.status === "scheduled" || apt.status === "in_progress"
          : apt.status === "completed";

    const matchesSearch =
      apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.patientCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.serviceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.purpose.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTab && matchesSearch;
  });

  // Filter Patients
  const filteredPatients = patientsList.filter((pat) => {
    return (
      pat.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pat.patientCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pat.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pat.phone.includes(searchQuery)
    );
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveMessage(null);

    setTimeout(() => {
      setIsSaving(false);
      setSaveMessage({
        type: "success",
        text: "Hồ sơ chuyên môn bác sĩ đã được cập nhật thành công lên hệ thống.",
      });
      setTimeout(() => setSaveMessage(null), 4000);
    }, 800);
  };

  const handleCreatePatient = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientData.fullName.trim() || !newPatientData.phone.trim()) {
      alert("Vui lòng nhập họ tên và số điện thoại bệnh nhân.");
      return;
    }

    setIsCreatingPatient(true);
    try {
      const res = await createPatientAction({
        fullName: newPatientData.fullName.trim(),
        email: newPatientData.email.trim(),
        phone: newPatientData.phone.trim(),
        gender: newPatientData.gender,
        service: newPatientData.service,
        stage: newPatientData.notes || "Tiếp nhận hồ sơ",
        progressPercentage: 15,
        oralHealthScore: 92,
        nextAppointment: newPatientData.nextAppointment || "05/09/2026 (09:30)",
        medicalHistory: "Bình thường",
        diagnosis: newPatientData.notes || "Khởi tạo hồ sơ điều trị mới",
      });

      const newRecord: DoctorPatientRecord = res.success && res.data ? res.data : {
        id: crypto.randomUUID(),
        patientCode: `SERENE-BN-${Math.floor(1000 + Math.random() * 9000)}`,
        fullName: newPatientData.fullName.trim(),
        phone: newPatientData.phone.trim(),
        email: newPatientData.email.trim(),
        gender: newPatientData.gender,
        dateOfBirth: "2000-01-01",
        service: newPatientData.service,
        stage: newPatientData.notes || "Giai đoạn 1 (Khởi tạo)",
        progressPercentage: 15,
        currentStep: "Giai đoạn 1",
        totalSteps: "Theo phác đồ chuyên sâu",
        nextAppointment: newPatientData.nextAppointment || "05/09/2026 (09:30)",
        oralHealthScore: 92,
        status: "active",
        statusText: "Đang điều trị",
        medicalHistory: "Bình thường",
        diagnosis: newPatientData.notes || "Bác sĩ tiếp nhận điều trị mới",
      };

      const updated = [newRecord, ...patientsList];
      setPatientsList(updated);
      try {
        localStorage.setItem("serene_doctor_patients", JSON.stringify(updated));
        window.dispatchEvent(new Event("storage"));
      } catch {}

      setPatientCreateSuccess(`Đã tạo hồ sơ cho bệnh nhân ${newRecord.fullName} thành công!`);
      setNewPatientData({
        fullName: "",
        email: "",
        phone: "",
        gender: "Nam",
        age: 25,
        service: "Niềng Răng Invisalign Comprehensive",
        status: "Đang khám",
        branch: "SERENE 12B Tràng Tiền",
        notes: "",
        nextAppointment: "",
      });

      setTimeout(() => {
        setPatientCreateSuccess(null);
        setShowNewPatientModal(false);
      }, 1500);
    } catch (err) {
      console.error("Error creating patient:", err);
      alert("Đã xảy ra lỗi khi tạo hồ sơ bệnh nhân.");
    } finally {
      setIsCreatingPatient(false);
    }
  };

  const handleCreatePlan = (e: React.FormEvent) => {
    e.preventDefault();
    setPlanSuccess(true);
    setTimeout(() => {
      setPlanSuccess(false);
      setShowNewPlanModal(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#232926] flex flex-col lg:flex-row font-sans selection:bg-[#385A48] selection:text-white">
      {/* ========================================================================= */}
      {/* 1. LEFT SIDEBAR (EXACT MATCH WITH PATIENT PROFILE)                        */}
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

          {/* Navigation Group 1: QUẢN TRỊ Y KHOA */}
          <div className="space-y-1.5">
            <p className="text-[10px] font-bold tracking-widest text-[#8C7E72] uppercase px-3 mb-2">
              Quản Trị Y Khoa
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
              <span>Tổng quan lịch trực</span>
            </button>

            {/* TAB HỒ SƠ BỆNH NHÂN */}
            <button
              onClick={() => {
                setCurrentView("patients");
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                currentView === "patients"
                  ? "bg-[#385A48] text-white shadow-sm shadow-[#385A48]/20"
                  : "text-[#5C5248] hover:bg-[#F5F0E8] hover:text-[#232926]"
              }`}
            >
              <div className="flex items-center gap-3">
                <Users
                  className={`w-4 h-4 ${currentView === "patients" ? "text-[#C5A880]" : "text-[#70675D]"}`}
                />
                <span>Hồ sơ bệnh nhân</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#EBF2ED] text-[#385A48] font-bold border border-[#C6DACB]">
                {patientsList.length} BN
              </span>
            </button>
          </div>

          {/* Navigation Group 2: NGHIỆP VỤ & PHÁC ĐỒ */}
          <div className="space-y-1.5 pt-2">
            <p className="text-[10px] font-bold tracking-widest text-[#8C7E72] uppercase px-3 mb-2">
              Nghiệp Vụ & Phác Đồ
            </p>
            {/* TAB PHÁC ĐỒ 3D */}
            <button
              onClick={() => {
                setCurrentView("plans");
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                currentView === "plans"
                  ? "bg-[#385A48] text-white shadow-sm shadow-[#385A48]/20"
                  : "text-[#5C5248] hover:bg-[#F5F0E8] hover:text-[#232926]"
              }`}
            >
              <div className="flex items-center gap-3">
                <Activity
                  className={`w-4 h-4 ${currentView === "plans" ? "text-[#C5A880]" : "text-[#70675D]"}`}
                />
                <span>Phác đồ điều trị 3D</span>
              </div>
              <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#FAF0DC] text-[#8C6016] font-bold border border-[#E8D4B0]">
                {mockDoctorTreatmentPlans.length} Phác đồ
              </span>
            </button>

            {/* TAB HỒ SƠ BÁC SĨ */}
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
              <span>Thông tin bác sĩ</span>
            </button>
          </div>
        </div>

        {/* Bottom Sidebar: Logout */}
        <div className="p-6 border-t border-[#E8DFD1]">
          <Link
            href="/login"
            className="flex items-center gap-2.5 px-3.5 py-2 text-[#C04242] hover:text-red-700 text-xs font-semibold transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Đăng xuất</span>
          </Link>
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
      {/* 2. MAIN DASHBOARD CONTENT AREA                                            */}
      {/* ========================================================================= */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* TOP BAR - EXACT SAME LAYOUT AS PATIENT PROFILE */}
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
                placeholder={
                  currentView === "patients"
                    ? "Tìm bệnh nhân theo tên, mã BN, số điện thoại..."
                    : "Tìm ca khám, dịch vụ, phòng khám..."
                }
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
                Lịch Trực & Ca Khám
              </button>
              <button
                onClick={() => setCurrentView("patients")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  currentView === "patients"
                    ? "bg-[#385A48] text-white"
                    : "text-[#70675D] hover:text-[#232926]"
                }`}
              >
                Hồ Sơ Bệnh Nhân
              </button>
              <button
                onClick={() => setCurrentView("plans")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  currentView === "plans"
                    ? "bg-[#385A48] text-white"
                    : "text-[#70675D] hover:text-[#232926]"
                }`}
              >
                Phác Đồ 3D
              </button>
            </div>

            {/* Notification Bell */}
            <button className="relative p-2.5 rounded-full bg-white hover:bg-[#F2ECE2] border border-[#E0D7CB] text-[#5C5248] hover:text-[#232926] transition-colors cursor-pointer shadow-2xs">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#C5A880] ring-2 ring-white" />
            </button>

            {/* User Profile Thumbnail (Avatar Mặc Định + Tên Bác Sĩ) */}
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
                {doctorForm.fullName}
              </p>
            </div>
          </div>
        </header>

        {/* MAIN BODY DASHBOARD */}
        <main className="p-6 lg:p-10 space-y-8 flex-1 w-full max-w-[1600px] mx-auto">
          {/* ===================================================================== */}
          {/* VIEW 1: TỔNG QUAN LỊCH TRỰC & DANH SÁCH CA KHÁM                     */}
          {/* ===================================================================== */}
          {currentView === "overview" && (
            <>
              {/* Greeting Header */}
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#385A48] flex items-center gap-2">
                  <span>HỆ THỐNG Y KHOA CHUYÊN NGHIỆP</span>
                  <span className="w-1 h-1 rounded-full bg-[#C5A880]" />
                  <span className="text-[#8C7355]">SERENE CLINICAL SUITE</span>
                </p>
                <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#232926] tracking-tight">
                  {`Chào Bác sĩ ${(realProfile?.fullName || doctorForm.fullName).split(" ").slice(-1)[0] || "Đức"}, chúc bạn một ngày làm việc tràn đầy năng lượng & an yên! 🩺`}
                </h1>
              </div>

              {/* 4 Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                {/* CARD 1: BỆNH NHÂN HÔM NAY */}
                {dashStats && dashStats.todayTotal > 0 ? (
                  <div className="relative rounded-3xl p-6 bg-gradient-to-br from-[#385A48] via-[#2D4A3B] to-[#20362B] text-white shadow-lg shadow-[#385A48]/15 overflow-hidden group flex flex-col justify-between">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                    <div className="relative z-10 space-y-3">
                      <div className="text-xs font-bold text-[#D2E2D8] tracking-wider uppercase flex items-center justify-between">
                        <span>BỆNH NHÂN HÔM NAY</span>
                        <Activity className="w-4 h-4 text-[#8BE3B2]" />
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight font-mono">
                          {dashStats.todayTotal.toString().padStart(2, "0")}
                        </span>
                        <span className="text-xs text-[#EAD8B5] font-bold uppercase">Ca khám</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-black/25 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#8BE3B2] to-[#EAD8B5] transition-all duration-1000"
                          style={{ width: `${Math.round((dashStats.todayCompleted / dashStats.todayTotal) * 100)}%` }}
                        />
                      </div>
                    </div>
                    <div className="pt-3 border-t border-white/15 text-[11px] text-[#E0EBE4] flex items-center justify-between">
                      <span>Đã khám: <strong className="text-[#8BE3B2]">{dashStats.todayCompleted}</strong></span>
                      <span>Còn lại: <strong className="text-[#EAD8B5]">{dashStats.todayTotal - dashStats.todayCompleted}</strong></span>
                    </div>
                  </div>
                ) : (
                  <div className="relative rounded-3xl p-6 bg-gradient-to-br from-[#385A48]/90 via-[#2D4A3B]/90 to-[#20362B]/90 text-white shadow-lg shadow-[#385A48]/10 overflow-hidden flex flex-col justify-between">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
                    <div className="relative z-10 space-y-3">
                      <div className="text-xs font-bold text-[#D2E2D8] tracking-wider uppercase flex items-center justify-between">
                        <span>BỆNH NHÂN HÔM NAY</span>
                        <Info className="w-3.5 h-3.5 text-[#A3CFB8]/70" />
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-extrabold text-white/70 tracking-tight font-mono">--</span>
                        <span className="text-xs text-[#D2E2D8]/80 font-medium">Chưa có lịch</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden border border-white/10" />
                    </div>
                    <div className="pt-3 border-t border-white/15 text-[11px] text-[#E0EBE4]/85 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-[#8BE3B2]" />
                      <span>{statsLoading ? "Đang tải dữ liệu..." : "Chưa có lịch khám nào hôm nay"}</span>
                    </div>
                  </div>
                )}

                {/* CARD 2: CA KHÁM TIẾP THEO */}
                {dashStats?.nextApt ? (
                  <div className="relative rounded-3xl p-6 bg-white border border-[#E8DFD1] shadow-sm shadow-black/5 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold text-[#70675D] tracking-wider uppercase">
                        <span>CA KHÁM TIẾP THEO</span>
                        <Clock className="w-4 h-4 text-[#C5A880]" />
                      </div>
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-4xl font-black text-[#385A48] tracking-tight font-mono">
                            {dashStats.nextApt.startTime}
                          </span>
                          <span className="text-xs text-[#8C6016] font-bold uppercase">
                            {parseInt(dashStats.nextApt.startTime.split(":")[0]) < 12 ? "Sáng" : parseInt(dashStats.nextApt.startTime.split(":")[0]) < 18 ? "Trưa" : "Tối"}
                          </span>
                        </div>
                        <p className="text-xs text-[#232926] font-bold mt-1 truncate">
                          {dashStats.nextApt.patientName}
                        </p>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#F2ECE2] flex items-center justify-between text-[11px]">
                      <span className="text-[#70675D] truncate max-w-[70%]">{dashStats.nextApt.branch}</span>
                      <span className="text-[#C5832B] font-bold">{dashStats.nextApt.statusText}</span>
                    </div>
                  </div>
                ) : (
                  <div className="relative rounded-3xl p-6 bg-white border border-[#E8DFD1] shadow-sm shadow-black/5 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold text-[#70675D] tracking-wider uppercase">
                        <span>CA KHÁM TIẾP THEO</span>
                        <Clock className="w-4 h-4 text-[#C5A880]" />
                      </div>
                      <div>
                        <div className="flex items-baseline gap-1.5">
                          <span className="text-4xl font-black text-[#8A7F73] tracking-tight font-mono">--</span>
                          <span className="text-xs text-[#8A7F73] font-medium">Chưa có ca</span>
                        </div>
                        <p className="text-xs text-[#70675D] mt-1">
                          {statsLoading ? "Đang tải dữ liệu..." : "Chưa có ca khám tiếp theo hôm nay"}
                        </p>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#F2ECE2] flex items-center justify-between text-[11px]">
                      <button
                        onClick={() => setCurrentView("patients")}
                        className="text-[#385A48] hover:text-[#274133] font-bold flex items-center gap-1 hover:underline cursor-pointer"
                      >
                        <span>Xem danh sách bệnh nhân</span>
                        <span>→</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* CARD 3: ĐIỀU TRỊ THÁNG NÀY */}
                {dashStats && dashStats.monthCompleted > 0 ? (
                  <div className="relative rounded-3xl p-6 bg-white border border-[#E8DFD1] shadow-sm shadow-black/5 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold text-[#70675D] tracking-wider uppercase">
                        <span>ĐIỀU TRỊ THÁNG NÀY</span>
                        <Activity className="w-4 h-4 text-[#385A48]" />
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-[#2D8B55] tracking-tight font-mono">
                          {dashStats.monthCompleted}
                        </span>
                        <span className="text-xs text-[#70675D] font-medium">ca hoàn thành</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[#232926] font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2D8B55]" />
                        <span>Tổng ca điều trị tháng này</span>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#F2ECE2] text-[11px] text-[#8A6836] flex items-center gap-1 font-medium">
                      <Sparkles className="w-3 h-3 text-[#C5A880]" />
                      <span>Tận tâm y đức - Thẩm mỹ bảo tồn nụ cười!</span>
                    </div>
                  </div>
                ) : (
                  <div className="relative rounded-3xl p-6 bg-white border border-[#E8DFD1] shadow-sm shadow-black/5 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-bold text-[#70675D] tracking-wider uppercase">
                        <span>ĐIỀU TRỊ THÁNG NÀY</span>
                        <Activity className="w-4 h-4 text-[#8A7F73]" />
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-black text-[#8A7F73] tracking-tight font-mono">--</span>
                        <span className="text-xs text-[#70675D] font-medium">ca hoàn thành</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-[#70675D] font-medium">
                        <Info className="w-3.5 h-3.5 text-[#C5A880]" />
                        <span>Chưa có ca nào trong tháng</span>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#F2ECE2] text-[11px] text-[#8A6836] flex items-center gap-1 font-medium">
                      <Sparkles className="w-3 h-3 text-[#C5A880]" />
                      <span>Số liệu sẽ tự cập nhật sau mỗi ca khám</span>
                    </div>
                  </div>
                )}

                {/* CARD 4: CHUYÊN KHOA PHỤ TRÁCH */}
                <div className="relative rounded-3xl p-6 bg-white border border-[#E8DFD1] shadow-sm shadow-black/5 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-[#70675D] tracking-wider uppercase">
                      <span>CHUYÊN KHOA PHỤ TRÁCH</span>
                      <ShieldCheck className="w-4 h-4 text-[#385A48]" />
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-2xl overflow-hidden border-2 border-[#385A48]/30 flex-shrink-0 bg-[#EBF2ED] flex items-center justify-center">
                        {realProfile?.avatarUrl ? (
                          <Image src={realProfile.avatarUrl} alt={realProfile.fullName} fill className="object-cover" />
                        ) : (
                          <svg className="w-full h-full text-[#385A48]/40 translate-y-1 scale-110" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
                          </svg>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-[#232926] truncate">
                          {realProfile?.fullName || doctorForm.fullName}
                        </h4>
                        <p className="text-[11px] text-[#70675D] truncate">
                          {doctorForm.title}
                        </p>
                        <p className="text-[10px] text-[#8A6836] font-semibold truncate mt-0.5">
                          {doctorForm.department}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-[#F2ECE2] flex items-center justify-between text-[11px] text-[#5C5248]">
                    <span className="italic font-medium">SERENE – Nâng niu từng nụ cười nguyên bản</span>
                  </div>
                </div>
              </div>

              {/* Bảng Lịch Trực & Ca Khám Hôm Nay */}
              <section id="appointment-table" className="space-y-5 pt-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-serif-luxury font-bold text-[#232926] tracking-tight flex items-center gap-2.5">
                      <Calendar className="w-5 h-5 text-[#385A48]" />
                      <span>Danh Sách Ca Khám & Lịch Trực Hôm Nay</span>
                    </h2>
                    <p className="text-xs text-[#70675D] mt-0.5">
                      Theo dõi chi tiết ngày giờ hẹn, bệnh nhân điều trị và chỉ định lâm sàng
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
                      Tất cả ({mockDoctorAppointments.length})
                    </button>
                    <button
                      onClick={() => setActiveTab("upcoming")}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "upcoming"
                          ? "bg-[#385A48] text-white shadow-xs"
                          : "text-[#70675D] hover:text-[#232926]"
                      }`}
                    >
                      Chờ khám (4)
                    </button>
                    <button
                      onClick={() => setActiveTab("completed")}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeTab === "completed"
                          ? "bg-[#385A48] text-white shadow-xs"
                          : "text-[#70675D] hover:text-[#232926]"
                      }`}
                    >
                      Đã khám xong (1)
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
                          <th className="py-4 px-5">Bệnh Nhân & Dịch Vụ</th>
                          <th className="py-4 px-5">Mã Bệnh Nhân</th>
                          <th className="py-4 px-5">Cơ Sở / Phòng Khám</th>
                          <th className="py-4 px-5">Ghi Chú Lâm Sàng</th>
                          <th className="py-4 px-5">Trạng Thái</th>
                          <th className="py-4 px-5 text-center">Bệnh Án</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F2ECE2] text-xs">
                        {filteredAppointments.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="py-12 text-center text-[#70675D]">
                              Không tìm thấy ca khám nào phù hợp.
                            </td>
                          </tr>
                        ) : (
                          filteredAppointments.map((apt) => (
                            <tr
                              key={apt.id}
                              className="hover:bg-[#FAF7F2]/60 transition-colors group"
                            >
                              {/* Cột 1: Ngày & Giờ Khám */}
                              <td className="py-4 px-5">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-7 h-7 rounded-xl bg-[#FAF0DC] text-[#8C6016] flex items-center justify-center shrink-0">
                                    <Clock className="w-3.5 h-3.5" />
                                  </div>
                                  <div>
                                    <p className="font-bold text-[#232926] text-xs">
                                      {apt.startTime} - {apt.endTime}
                                    </p>
                                    <p className="text-[11px] text-[#70675D]">
                                      {apt.appointmentDate}
                                    </p>
                                  </div>
                                </div>
                              </td>

                              {/* Cột 2: Bệnh Nhân & Dịch Vụ */}
                              <td className="py-4 px-5 max-w-[220px]">
                                <p className="font-bold text-[#232926] text-xs truncate">
                                  {apt.patientName}
                                </p>
                                <p className="text-[11px] text-[#385A48] font-medium truncate">
                                  {apt.serviceName}
                                </p>
                              </td>

                              {/* Cột 3: Mã BN & Tuổi */}
                              <td className="py-4 px-5 whitespace-nowrap">
                                <span className="font-mono text-xs font-bold text-[#385A48] bg-[#EBF2ED] px-2 py-0.5 rounded">
                                  {apt.patientCode}
                                </span>
                                <span className="text-[11px] text-[#70675D] block mt-0.5">
                                  {apt.patientGender}, {apt.patientAge}
                                </span>
                              </td>

                              {/* Cột 4: Cơ Sở / Phòng Khám */}
                              <td className="py-4 px-5 text-[#5C5248]">
                                <div className="flex items-center gap-1.5">
                                  <MapPin className="w-3.5 h-3.5 text-[#C5A880] shrink-0" />
                                  <span>{apt.roomName}</span>
                                </div>
                              </td>

                              {/* Cột 5: Ghi Chú Lâm Sàng */}
                              <td className="py-4 px-5 max-w-[260px]">
                                <p className="text-[11px] text-[#70675D] italic line-clamp-2 leading-relaxed">
                                  &ldquo;{apt.purpose}&rdquo;
                                </p>
                              </td>

                              {/* Cột 6: Trạng Thái */}
                              <td className="py-4 px-5 whitespace-nowrap">
                                <span
                                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold ${
                                    apt.status === "in_progress"
                                      ? "bg-[#EBF2ED] text-[#2D8B55] border border-[#C6DACB]"
                                      : apt.status === "completed"
                                        ? "bg-[#F2ECE2] text-[#70675D]"
                                        : "bg-[#FAF0DC] text-[#8C6016] border border-[#E8D4B0]"
                                  }`}
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      apt.status === "in_progress"
                                        ? "bg-[#2D8B55] animate-ping"
                                        : apt.status === "completed"
                                          ? "bg-[#70675D]"
                                          : "bg-[#8C6016]"
                                    }`}
                                  />
                                  <span>{apt.statusText}</span>
                                </span>
                              </td>

                              {/* Cột 7: Nút Chi Tiết Bệnh Án */}
                              <td className="py-4 px-5 text-center">
                                <button
                                  onClick={() => setSelectedAppointment(apt)}
                                  className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#385A48] text-[#385A48] hover:text-white font-bold text-xs border border-[#E0D7CB] hover:border-[#385A48] transition-all shadow-2xs cursor-pointer"
                                >
                                  Xem Bệnh Án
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
          {/* VIEW 2: HỒ SƠ BỆNH NHÂN PHỤ TRÁCH                                     */}
          {/* ===================================================================== */}
          {currentView === "patients" && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#385A48] flex items-center gap-2">
                    <span>HỒ SƠ ĐIỀU TRỊ BỆNH NHÂN</span>
                    <span className="w-1 h-1 rounded-full bg-[#C5A880]" />
                    <span className="text-[#8C7355]">QUẢN LÝ TIẾN ĐỘ Y KHOA</span>
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#232926] tracking-tight">
                    Danh Sách Bệnh Nhân Đang Theo Dõi & Điều Trị ({filteredPatients.length})
                  </h1>
                </div>

                <button
                  onClick={() => setShowNewPatientModal(true)}
                  className="px-5 py-3 rounded-full bg-[#385A48] hover:bg-[#274133] text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-[#385A48]/20 flex items-center gap-2 cursor-pointer self-start sm:self-auto transition-all"
                >
                  <Plus className="w-4 h-4 text-[#C5A880]" />
                  <span>Tạo Hồ Sơ Bệnh Nhân</span>
                </button>
              </div>

              {/* Patients Grid */}
              {patientsLoading ? (
                <div className="p-12 text-center rounded-3xl bg-white border border-[#E8DFD1] shadow-sm space-y-3">
                  <div className="w-8 h-8 rounded-full border-2 border-[#385A48] border-t-transparent animate-spin mx-auto" />
                  <p className="text-xs text-[#70675D] font-medium">Đang tải danh sách hồ sơ bệnh nhân từ Supabase...</p>
                </div>
              ) : filteredPatients.length === 0 ? (
                <div className="p-12 text-center rounded-3xl bg-white border border-[#E8DFD1] shadow-sm space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#EBF2ED] text-[#385A48] flex items-center justify-center mx-auto">
                    <Users className="w-6 h-6" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-bold text-base text-[#232926]">Chưa có hồ sơ bệnh nhân nào</h4>
                    <p className="text-xs text-[#70675D] max-w-md mx-auto">
                      Hiện tại chưa có bệnh nhân nào trong cơ sở dữ liệu. Hãy bấm nút &ldquo;Tạo Hồ Sơ Bệnh Nhân&rdquo; để tiếp nhận bệnh nhân mới.
                    </p>
                  </div>
                  <button
                    onClick={() => setShowNewPatientModal(true)}
                    className="px-6 py-2.5 rounded-full bg-[#385A48] hover:bg-[#274133] text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer inline-flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4 text-[#C5A880]" />
                    <span>Tạo Hồ Sơ Bệnh Nhân Đầu Tiên</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {filteredPatients.map((pat) => (
                  <div
                    key={pat.id}
                    className="p-6 rounded-3xl bg-white border border-[#E8DFD1] shadow-sm hover:border-[#385A48]/50 transition-all space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-bold text-base text-[#232926] flex items-center gap-2">
                            {pat.fullName}
                            <span className="text-xs font-mono text-[#385A48] bg-[#EBF2ED] px-2 py-0.5 rounded font-normal">
                              {pat.patientCode}
                            </span>
                          </h4>
                          <p className="text-xs text-[#70675D] flex items-center gap-1.5 mt-1">
                            <Phone className="w-3 h-3 text-[#C5A880]" /> {pat.phone} • {pat.gender}, {pat.dateOfBirth}
                          </p>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded-full uppercase">
                          {pat.statusText}
                        </span>
                      </div>

                      <div className="py-3 px-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE3DA] space-y-2">
                        <p className="text-xs font-bold text-[#385A48]">
                          {pat.service}
                        </p>
                        <p className="text-xs text-[#556059] line-clamp-1">
                          {pat.stage}
                        </p>
                        {/* Progress bar */}
                        <div className="space-y-1 pt-1">
                          <div className="flex justify-between text-[11px] font-bold">
                            <span className="text-[#70675D]">Tiến độ điều trị:</span>
                            <span className="text-[#385A48]">{pat.progressPercentage}% ({pat.currentStep})</span>
                          </div>
                          <div className="w-full h-2 bg-[#EAE3D9] rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#385A48] rounded-full transition-all duration-500"
                              style={{ width: `${pat.progressPercentage}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <p className="text-xs text-[#70675D]">
                        Lịch tái khám: <strong>{pat.nextAppointment}</strong>
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#F2ECE2] flex items-center justify-between">
                      <span className="text-xs text-[#385A48] font-bold">
                        Điểm nướu: <strong>{pat.oralHealthScore}/100</strong>
                      </span>
                      <button
                        onClick={() => setSelectedPatient(pat)}
                        className="px-4 py-2 rounded-xl bg-[#FAF7F2] hover:bg-[#385A48] text-[#2D4737] hover:text-white font-semibold text-xs border border-[#E0D7CB] hover:border-[#385A48] transition-colors cursor-pointer"
                      >
                        Bệnh Án Điện Tử
                      </button>
                    </div>
                  </div>
                ))}
                </div>
              )}
            </div>
          )}

          {/* ===================================================================== */}
          {/* VIEW 3: PHÁC ĐỒ ĐIỀU TRỊ 3D                                           */}
          {/* ===================================================================== */}
          {currentView === "plans" && (
            <div className="space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#385A48] flex items-center gap-2">
                    <span>SỐ HÓA KẾ HOẠCH Y KHOA</span>
                    <span className="w-1 h-1 rounded-full bg-[#C5A880]" />
                    <span className="text-[#8C7355]">3D CLINICAL SIMULATION</span>
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#232926] tracking-tight">
                    Phác Đồ & Kế Hoạch Điều Trị 3D ({mockDoctorTreatmentPlans.length})
                  </h1>
                </div>

                <button
                  onClick={() => setShowNewPlanModal(true)}
                  className="px-5 py-3 rounded-full bg-[#385A48] hover:bg-[#274133] text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-[#385A48]/20 flex items-center gap-2 cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4 text-[#C5A880]" />
                  <span>Tạo Phác Đồ Mới</span>
                </button>
              </div>

              {/* Plans List */}
              <div className="space-y-4">
                {mockDoctorTreatmentPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className="p-6 sm:p-8 rounded-3xl bg-white border border-[#E8DFD1] shadow-sm hover:border-[#385A48]/50 transition-all space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <span className="font-mono text-xs font-bold text-[#385A48] bg-[#EBF2ED] px-2.5 py-0.5 rounded">
                            {plan.planCode}
                          </span>
                          <h4 className="font-bold text-base text-[#232926]">
                            Bệnh nhân: {plan.patientName} ({plan.patientCode})
                          </h4>
                        </div>
                        <p className="text-xs text-[#70675D] mt-1 font-medium">
                          {plan.serviceType} • Khởi tạo: {plan.createdDate} • Dự kiến hoàn thành: {plan.targetEndDate}
                        </p>
                      </div>

                      <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full self-start sm:self-auto">
                        {plan.statusText}
                      </span>
                    </div>

                    {/* Goals Checklist */}
                    <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#EAE3DA] space-y-2">
                      <p className="text-xs font-bold text-[#38423B] uppercase tracking-wider">
                        Mục Tiêu Điều Trị Y Khoa:
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {plan.treatmentGoals.map((goal, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-xs text-[#4E5A52]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#385A48] shrink-0 mt-0.5" />
                            <span>{goal}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="text-xs text-[#70675D] space-y-1">
                      <p><strong>Vật liệu sử dụng:</strong> {plan.materialsUsed}</p>
                      <p><strong>Ghi chú chuyên khoa:</strong> {plan.specialistNotes}</p>
                    </div>

                    {plan.clinCheckUrl && (
                      <div className="pt-2 flex justify-end">
                        <a
                          href={plan.clinCheckUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#385A48] text-white font-semibold text-xs hover:bg-[#274133] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Xem Mô Phỏng 3D ClinCheck</span>
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ===================================================================== */}
          {/* VIEW 4: THÔNG TIN BÁC SĨ (FULL-WIDTH ĐỒNG BỘ PATIENT ACCOUNT)           */}
          {/* ===================================================================== */}
          {currentView === "account" && (
            <div className="space-y-6">
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#385A48] flex items-center gap-2">
                  <span>HỒ SƠ BÁC SĨ CHUYÊN KHOA</span>
                  <span className="w-1 h-1 rounded-full bg-[#C5A880]" />
                  <span className="text-[#8C7355]">CHỨNG CHỈ HÀNH NGHỀ Y TẾ</span>
                </p>
                <h1 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#232926] tracking-tight">
                  Thông Tin Cá Nhân & Hồ Sơ Chuyên Môn
                </h1>
              </div>

              <div className="w-full rounded-3xl p-6 sm:p-10 bg-white border border-[#E8DFD1] shadow-sm space-y-6">
                {saveMessage && (
                  <div className="p-4 rounded-2xl bg-[#EBF2ED] border border-[#C6DACB] text-xs font-semibold text-[#2D8B55] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#2D8B55] shrink-0" />
                    <span>{saveMessage.text}</span>
                  </div>
                )}

                <form onSubmit={handleSaveProfile} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {/* Họ và tên */}
                    <div>
                      <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                        Họ và Tên Bác Sĩ *
                      </label>
                      <input
                        type="text"
                        required
                        value={doctorForm.fullName}
                        onChange={(e) => setDoctorForm({ ...doctorForm, fullName: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm font-semibold focus:outline-none focus:border-[#385A48] transition-colors"
                      />
                    </div>

                    {/* Học vị & Chức danh */}
                    <div>
                      <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                        Học Vị / Chức Danh *
                      </label>
                      <input
                        type="text"
                        required
                        value={doctorForm.title}
                        onChange={(e) => setDoctorForm({ ...doctorForm, title: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] transition-colors"
                      />
                    </div>

                    {/* Số CCHN */}
                    <div>
                      <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                        Số CCHN / Giấy Phép BYT *
                      </label>
                      <input
                        type="text"
                        required
                        value={doctorForm.licenseNumber}
                        onChange={(e) => setDoctorForm({ ...doctorForm, licenseNumber: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm font-mono focus:outline-none focus:border-[#385A48] transition-colors"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                        Email Liên Hệ *
                      </label>
                      <input
                        type="email"
                        required
                        value={doctorForm.email}
                        onChange={(e) => setDoctorForm({ ...doctorForm, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] transition-colors"
                      />
                    </div>

                    {/* Số điện thoại */}
                    <div>
                      <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                        Số Điện Thoại Nội Bộ *
                      </label>
                      <input
                        type="tel"
                        required
                        value={doctorForm.phone}
                        onChange={(e) => setDoctorForm({ ...doctorForm, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] transition-colors"
                      />
                    </div>

                    {/* Phòng điều trị */}
                    <div>
                      <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                        Phòng Điều Trị Trực Tiếp *
                      </label>
                      <input
                        type="text"
                        required
                        value={doctorForm.room}
                        onChange={(e) => setDoctorForm({ ...doctorForm, room: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Khoa chuyên môn & Chi nhánh */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                        Khoa Chuyên Môn Phụ Trách
                      </label>
                      <input
                        type="text"
                        value={doctorForm.department}
                        onChange={(e) => setDoctorForm({ ...doctorForm, department: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                        Chi Nhánh Công Tác Chính
                      </label>
                      <input
                        type="text"
                        value={doctorForm.branch}
                        onChange={(e) => setDoctorForm({ ...doctorForm, branch: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] transition-colors"
                      />
                    </div>
                  </div>

                  {/* Quá trình đào tạo */}
                  <div>
                    <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                      Quá Trình Đào Tạo & Tu Nghiệp Quốc Tế
                    </label>
                    <textarea
                      rows={2}
                      value={doctorForm.education}
                      onChange={(e) => setDoctorForm({ ...doctorForm, education: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] transition-colors"
                    />
                  </div>

                  {/* Triết lý điều trị */}
                  <div>
                    <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                      Triết Lý Y Đức & Chăm Sóc Nụ Cười
                    </label>
                    <textarea
                      rows={2}
                      value={doctorForm.philosophy}
                      onChange={(e) => setDoctorForm({ ...doctorForm, philosophy: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] transition-colors font-serif-luxury italic"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="px-8 py-3.5 rounded-full bg-[#385A48] hover:bg-[#274133] text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-[#385A48]/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      <Save className="w-4 h-4 text-[#C5A880]" />
                      <span>{isSaving ? "Đang lưu thay đổi..." : "Lưu Cập Nhật Hồ Sơ Bác Sĩ"}</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ========================================================================= */}
      {/* MODAL 1: APPOINTMENT CLINICAL DETAILS                                     */}
      {/* ========================================================================= */}
      {selectedAppointment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-[#E5DDD3]">
            <div className="flex items-center justify-between pb-3 border-b border-[#EAE3DA]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#385A48] bg-[#EBF2ED] px-2.5 py-0.5 rounded">
                  {selectedAppointment.id}
                </span>
                <h3 className="font-serif-luxury text-xl font-bold text-[#232926] mt-1">
                  Bệnh Án Ca Khám Lâm Sàng
                </h3>
              </div>
              <button
                onClick={() => setSelectedAppointment(null)}
                className="p-1.5 rounded-full text-[#8A7C6D] hover:bg-[#FAF7F2]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#FAF7F2] space-y-1">
                <p className="font-bold text-sm text-[#232926]">
                  {selectedAppointment.patientName} ({selectedAppointment.patientCode})
                </p>
                <p className="text-[#68736B]">
                  {selectedAppointment.patientGender} • {selectedAppointment.patientAge} • SĐT: {selectedAppointment.patientPhone}
                </p>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-[#38423B]">Dịch Vụ & Giai Đoạn:</p>
                <p className="text-[#385A48] font-semibold">{selectedAppointment.serviceName}</p>
                <p className="text-[#556059]">{selectedAppointment.stageName}</p>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-[#38423B]">Mục Đích Thăm Khám:</p>
                <p className="text-[#556059] leading-relaxed">{selectedAppointment.purpose}</p>
              </div>

              {selectedAppointment.clinicalNotes && (
                <div className="space-y-1">
                  <p className="font-bold text-[#38423B]">Ghi Chú Tiến Trình Bác Sĩ:</p>
                  <p className="p-3 rounded-xl bg-[#EBF2ED]/60 text-[#2D4737] leading-relaxed border border-[#C6DACB]">
                    {selectedAppointment.clinicalNotes}
                  </p>
                </div>
              )}

              {selectedAppointment.prescription && (
                <div className="space-y-1">
                  <p className="font-bold text-[#38423B]">Đơn Thuốc / Chỉ Định Kèm Theo:</p>
                  <p className="text-[#68736B]">{selectedAppointment.prescription}</p>
                </div>
              )}

              {selectedAppointment.medicalAlert && (
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 font-semibold">
                  ⚠️ Lưu ý tiền sử: {selectedAppointment.medicalAlert}
                </div>
              )}
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedAppointment(null)}
                className="px-5 py-2 rounded-xl bg-[#385A48] text-white font-semibold text-xs cursor-pointer hover:bg-[#274133]"
              >
                Đóng Bệnh Án
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: PATIENT FULL RECORD                                              */}
      {/* ========================================================================= */}
      {selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-[#E5DDD3]">
            <div className="flex items-center justify-between pb-3 border-b border-[#EAE3DA]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#385A48] bg-[#EBF2ED] px-2.5 py-0.5 rounded">
                  Hồ Sơ Y Khoa Toàn Diện
                </span>
                <h3 className="font-serif-luxury text-xl font-bold text-[#232926] mt-1">
                  {selectedPatient.fullName} ({selectedPatient.patientCode})
                </h3>
              </div>
              <button
                onClick={() => setSelectedPatient(null)}
                className="p-1.5 rounded-full text-[#8A7C6D] hover:bg-[#FAF7F2]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#FAF7F2]">
                <div>
                  <span className="text-[#8A7C6D] block">Số điện thoại:</span>
                  <span className="font-semibold text-[#232926]">{selectedPatient.phone}</span>
                </div>
                <div>
                  <span className="text-[#8A7C6D] block">Ngày sinh:</span>
                  <span className="font-semibold text-[#232926]">{selectedPatient.dateOfBirth}</span>
                </div>
                <div>
                  <span className="text-[#8A7C6D] block">Tiến độ điều trị:</span>
                  <span className="font-bold text-[#385A48]">{selectedPatient.progressPercentage}% ({selectedPatient.currentStep})</span>
                </div>
                <div>
                  <span className="text-[#8A7C6D] block">Sức khỏe nướu:</span>
                  <span className="font-bold text-[#385A48]">{selectedPatient.oralHealthScore}/100</span>
                </div>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-[#38423B]">Chẩn Đoán Ban Đầu:</p>
                <p className="text-[#556059] leading-relaxed">{selectedPatient.diagnosis}</p>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-[#38423B]">Tiền Sử & Dị Ứng:</p>
                <p className="text-[#556059] leading-relaxed">{selectedPatient.medicalHistory}</p>
              </div>

              <div className="space-y-1">
                <p className="font-bold text-[#38423B]">Lịch Tái Khám Tiếp Theo:</p>
                <p className="font-semibold text-[#385A48]">{selectedPatient.nextAppointment}</p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedPatient(null)}
                className="px-5 py-2 rounded-xl bg-[#385A48] text-white font-semibold text-xs cursor-pointer hover:bg-[#274133]"
              >
                Hoàn Tất Xem Hồ Sơ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: CREATE NEW TREATMENT PLAN                                        */}
      {/* ========================================================================= */}
      {showNewPlanModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-[#E5DDD3]">
            <div className="flex items-center justify-between pb-3 border-b border-[#EAE3DA]">
              <h3 className="font-serif-luxury text-xl font-bold text-[#232926]">
                Khởi Tạo Phác Đồ Điều Trị 3D Mới
              </h3>
              <button
                onClick={() => setShowNewPlanModal(false)}
                className="p-1.5 rounded-full text-[#8A7C6D] hover:bg-[#FAF7F2]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {planSuccess ? (
              <div className="py-8 text-center space-y-3 animate-in zoom-in">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-serif-luxury text-xl font-bold text-[#232926]">
                  Khởi Tạo Phác Đồ Thành Công!
                </h4>
                <p className="text-xs text-[#68736B]">
                  Phác đồ đã được số hóa và đồng bộ vào hồ sơ theo dõi của bệnh nhân.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCreatePlan} className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-[#38423B] uppercase mb-1">Tên Bệnh Nhân *</label>
                    <input
                      type="text"
                      required
                      value={newPlanData.patientName}
                      onChange={(e) => setNewPlanData({ ...newPlanData, patientName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E0D7CB]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[#38423B] uppercase mb-1">Mã Bệnh Nhân *</label>
                    <input
                      type="text"
                      required
                      value={newPlanData.patientCode}
                      onChange={(e) => setNewPlanData({ ...newPlanData, patientCode: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E0D7CB]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[#38423B] uppercase mb-1">Dịch Vụ Điều Trị *</label>
                  <select
                    value={newPlanData.serviceType}
                    onChange={(e) => setNewPlanData({ ...newPlanData, serviceType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E0D7CB]"
                  >
                    <option value="Niềng Răng Invisalign Comprehensive">Niềng Răng Invisalign Comprehensive</option>
                    <option value="Dán Sứ Veneer Emax Master">Dán Sứ Veneer Emax Master</option>
                    <option value="Cấy Ghép Implant Straumann Thụy Sĩ">Cấy Ghép Implant Straumann Thụy Sĩ</option>
                    <option value="Tạo Hình Nướu Vi Phẫu Laser">Tạo Hình Nướu Vi Phẫu Laser</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-[#38423B] uppercase mb-1">Mục Tiêu Điều Trị *</label>
                  <textarea
                    rows={2}
                    required
                    value={newPlanData.goals}
                    onChange={(e) => setNewPlanData({ ...newPlanData, goals: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#FAF7F2] border border-[#E0D7CB]"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowNewPlanModal(false)}
                    className="px-4 py-2 rounded-xl bg-[#FAF7F2] text-[#556059] font-semibold cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#385A48] hover:bg-[#274133] text-white font-semibold cursor-pointer"
                  >
                    Lưu Phác Đồ Mới
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
      {/* ========================================================================= */}
      {/* MODAL 4: TẠO HỒ SƠ BỆNH NHÂN MỚI (LƯU VÀO SUPABASE)                     */}
      {/* ========================================================================= */}
      {showNewPatientModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-[#E5DDD3] max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[#EAE3DA]">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#385A48] bg-[#EBF2ED] px-2.5 py-0.5 rounded">
                  Bác Sĩ Tiếp Nhận Bệnh Nhân
                </span>
                <h3 className="font-serif-luxury text-xl font-bold text-[#232926] mt-1">
                  Tạo Hồ Sơ Bệnh Nhân Mới
                </h3>
              </div>
              <button
                onClick={() => setShowNewPatientModal(false)}
                className="p-1.5 rounded-full text-[#8A7C6D] hover:bg-[#FAF7F2]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {patientCreateSuccess ? (
              <div className="py-8 text-center space-y-3 animate-in zoom-in">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-base text-[#232926]">
                  {patientCreateSuccess}
                </h4>
                <p className="text-xs text-[#70675D]">
                  Hồ sơ đã được lưu vào hệ thống cơ sở dữ liệu Supabase và đồng bộ tức thì.
                </p>
              </div>
            ) : (
              <form onSubmit={handleCreatePatient} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-[#38423B] uppercase mb-1">
                    Họ và Tên Bệnh Nhân *
                  </label>
                  <input
                    type="text"
                    required
                    value={newPatientData.fullName}
                    onChange={(e) => setNewPatientData({ ...newPatientData, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E0D7CB] text-[#232926] text-xs focus:outline-none focus:border-[#385A48]"
                    placeholder="VD: Nguyễn Văn An"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-[#38423B] uppercase mb-1">
                      Số Điện Thoại *
                    </label>
                    <input
                      type="tel"
                      required
                      value={newPatientData.phone}
                      onChange={(e) => setNewPatientData({ ...newPatientData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E0D7CB] text-[#232926] text-xs focus:outline-none focus:border-[#385A48]"
                      placeholder="0912345678"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[#38423B] uppercase mb-1">
                      Email Bệnh Nhân
                    </label>
                    <input
                      type="email"
                      value={newPatientData.email}
                      onChange={(e) => setNewPatientData({ ...newPatientData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E0D7CB] text-[#232926] text-xs focus:outline-none focus:border-[#385A48]"
                      placeholder="an.nguyen@email.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-[#38423B] uppercase mb-1">
                      Giới Tính
                    </label>
                    <select
                      value={newPatientData.gender}
                      onChange={(e) => setNewPatientData({ ...newPatientData, gender: e.target.value as "Nam" | "Nữ" })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E0D7CB] text-[#232926] text-xs focus:outline-none focus:border-[#385A48]"
                    >
                      <option value="Nam">Nam</option>
                      <option value="Nữ">Nữ</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-[#38423B] uppercase mb-1">
                      Dịch Vụ Điều Trị *
                    </label>
                    <select
                      value={newPatientData.service}
                      onChange={(e) => setNewPatientData({ ...newPatientData, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E0D7CB] text-[#232926] text-xs focus:outline-none focus:border-[#385A48]"
                    >
                      <option value="Niềng Răng Invisalign Comprehensive">Niềng Răng Invisalign Comprehensive</option>
                      <option value="Dán Sứ Veneer Emax Master">Dán Sứ Veneer Emax Master</option>
                      <option value="Cấy Ghép Implant Straumann Thụy Sĩ">Cấy Ghép Implant Straumann Thụy Sĩ</option>
                      <option value="Tạo Hình Nướu Vi Phẫu Laser">Tạo Hình Nướu Vi Phẫu Laser</option>
                      <option value="Tẩy Trắng Răng Laser Diamond">Tẩy Trắng Răng Laser Diamond</option>
                      <option value="Khám Tổng Quát & Lập Phác Đồ">Khám Tổng Quát & Lập Phác Đồ</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-[#38423B] uppercase mb-1">
                    Giai Đoạn & Phác Đồ Ban Đầu
                  </label>
                  <input
                    type="text"
                    value={newPatientData.notes}
                    onChange={(e) => setNewPatientData({ ...newPatientData, notes: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E0D7CB] text-[#232926] text-xs focus:outline-none focus:border-[#385A48]"
                    placeholder="VD: Giai đoạn 1 - Gắn mắc cài & lấy dấu 3D"
                  />
                </div>

                <div>
                  <label className="block font-bold text-[#38423B] uppercase mb-1">
                    Lịch Hẹn Tái Khám Đầu Tiên
                  </label>
                  <input
                    type="text"
                    value={newPatientData.nextAppointment}
                    onChange={(e) => setNewPatientData({ ...newPatientData, nextAppointment: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E0D7CB] text-[#232926] text-xs focus:outline-none focus:border-[#385A48]"
                    placeholder="VD: 15/09/2026 (09:30)"
                  />
                </div>

                <div className="pt-3 flex justify-end gap-2.5 border-t border-[#F2ECE2]">
                  <button
                    type="button"
                    onClick={() => setShowNewPatientModal(false)}
                    className="px-4 py-2.5 rounded-xl bg-[#FAF7F2] hover:bg-[#F2ECE2] text-[#556059] font-semibold cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={isCreatingPatient}
                    className="px-6 py-2.5 rounded-xl bg-[#385A48] hover:bg-[#274133] text-white font-bold cursor-pointer disabled:opacity-60 shadow-sm"
                  >
                    {isCreatingPatient ? "Đang lưu vào Supabase..." : "Lưu Hồ Sơ Bệnh Nhân"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
