"use client";

import React, { useState } from "react";
import { Sparkles, Phone, CheckCircle2, ShieldCheck, Loader2 } from "lucide-react";
import { createBookingAction } from "@/server/actions/booking.actions";
import { useLanguage } from "@/context/LanguageContext";

export function BookingSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const { locale, t } = useLanguage();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    service: "Dán Sứ Veneer Không Mài",
    branch: "SERENE - Hoàn Kiếm, Hà Nội",
    date: "",
    time: "Buổi Sáng (08:30 - 12:00)",
    note: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.fullName.trim() || !formData.phone.trim()) {
      setErrorMsg(locale === "vi" ? "Vui lòng nhập đầy đủ họ tên và số điện thoại." : "Please enter your full name and phone number.");
      return;
    }

    setLoading(true);
    try {
      const res = await createBookingAction({
        fullName: formData.fullName,
        phone: formData.phone,
        service: formData.service,
        branch: formData.branch,
        preferredDate: formData.date || undefined,
        preferredTime: formData.time || undefined,
        notes: formData.note || undefined,
      });

      if (!res.success) {
        setErrorMsg(res.error || (locale === "vi" ? "Không thể đặt lịch lúc này. Vui lòng thử lại." : "Could not complete booking right now. Please try again."));
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(locale === "vi" ? "Lỗi kết nối khi gửi thông tin. Vui lòng thử lại." : "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="booking" className="py-24 bg-[#F9F6F0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#E5DDD3] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Clinic Value Proposition */}
          <div className="lg:col-span-5 bg-[#2D4737] text-white p-8 sm:p-12 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#385A48] text-[#FAF7F2] text-xs font-bold tracking-widest uppercase">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A880]" />
                {t.booking.badge}
              </div>
              <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold leading-tight">
                {locale === "vi" ? "Khám & Chụp Phim 3D Hoàn Toàn Miễn Phí" : "Complimentary 3D Dental Examination"}
              </h3>
              <p className="text-xs sm:text-sm text-[#C6DACB] leading-relaxed">
                {t.booking.subtitle}
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#EAF1EC]">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A880] flex-shrink-0" />
                  <span>{locale === "vi" ? "Miễn phí chụp phim CT Cone Beam 3D trị giá 1.500.000đ" : "Free 3D Cone Beam CT Scan ($65 value)"}</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#EAF1EC]">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A880] flex-shrink-0" />
                  <span>{locale === "vi" ? "Tư vấn phác đồ điều trị 1:1 cùng Thạc sĩ - Bác sĩ" : "1-on-1 Personalized Plan with Ph.D. Specialists"}</span>
                </div>
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#EAF1EC]">
                  <CheckCircle2 className="w-4 h-4 text-[#C5A880] flex-shrink-0" />
                  <span>{locale === "vi" ? "Hưởng trọn ưu đãi giảm 20% các dịch vụ thẩm mỹ" : "Direct 20% Subsidy on Aesthetic Packages"}</span>
                </div>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-[#23382B] border border-[#3A5945] space-y-2">
              <p className="text-xs uppercase tracking-wider text-[#C5A880] font-bold flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5" /> {locale === "vi" ? "Hotline Hỗ Trợ 24/7" : "VIP Concierge 24/7"}
              </p>
              <a href="tel:19008989" className="font-serif-luxury text-2xl font-bold text-white block hover:text-[#C5A880] transition-colors">
                1900 8989
              </a>
              <p className="text-[11px] text-[#A3B8AA]">
                {locale === "vi" ? "Hỗ trợ đặt hẹn nhanh và tư vấn chuyên gia trực tiếp" : "Direct instant scheduling and international patient care"}
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Booking Form */}
          <div className="lg:col-span-7 p-8 sm:p-12 bg-white flex flex-col justify-center">
            {submitted ? (
              <div className="text-center py-12 space-y-5 animate-in fade-in zoom-in duration-300">
                <div className="w-16 h-16 rounded-full bg-[#EBF2ED] text-[#385A48] flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h4 className="font-serif-luxury text-3xl font-bold text-[#232926]">
                  {t.booking.successTitle}
                </h4>
                <p className="text-xs sm:text-sm text-[#5C6861] max-w-md mx-auto leading-relaxed">
                  {t.booking.successDesc}
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-[#FAF7F2] text-[#385A48] border border-[#E5DDD3] hover:bg-[#385A48] hover:text-white font-semibold text-xs tracking-wider uppercase transition-colors cursor-pointer"
                  >
                    {locale === "vi" ? "Đặt Lịch Khác" : "Book Another Slot"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                  <h4 className="font-serif-luxury text-2xl font-bold text-[#232926]">
                    {t.booking.title}
                  </h4>
                  <p className="text-xs text-[#70675D]">
                    {t.booking.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                      {t.booking.fullName}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={locale === "vi" ? "Ví dụ: Nguyễn Văn An" : "E.g. Alexander Smith"}
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                      {t.booking.phone}
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0988 250 606"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                      {t.booking.service}
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-colors"
                    >
                      <option value="veneer">{t.services.items.veneer.title}</option>
                      <option value="invisalign">{t.services.items.invisalign.title}</option>
                      <option value="implant">{t.services.items.implant.title}</option>
                      <option value="whitening">{t.services.items.whitening.title}</option>
                      <option value="cleaning">{t.services.items.cleaning.title}</option>
                      <option value="gum">{t.services.items.gum.title}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                      {t.booking.branch}
                    </label>
                    <select
                      value={formData.branch}
                      onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-colors"
                    >
                      <option value="hanoi">{t.booking.branchHn}</option>
                      <option value="hcm">{t.booking.branchHcm}</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                      {t.booking.preferredDate}
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                      {locale === "vi" ? "Khung Giờ" : "Time Slot"}
                    </label>
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-colors"
                    >
                      <option value="morning">{locale === "vi" ? "Buổi Sáng (08:30 - 12:00)" : "Morning (08:30 - 12:00)"}</option>
                      <option value="afternoon">{locale === "vi" ? "Buổi Chiều (13:30 - 17:30)" : "Afternoon (13:30 - 17:30)"}</option>
                      <option value="evening">{locale === "vi" ? "Buổi Tối (17:30 - 20:00)" : "Evening (17:30 - 20:00)"}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#38423B] uppercase tracking-wider mb-1.5">
                    {t.booking.notes}
                  </label>
                  <textarea
                    rows={2}
                    placeholder={locale === "vi" ? "Mô tả ngắn gọn về tình trạng răng của bạn..." : "Brief description of your dental concerns..."}
                    value={formData.note}
                    onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E4DDD2] text-[#232926] text-xs sm:text-sm focus:outline-none focus:border-[#385A48] focus:ring-1 focus:ring-[#385A48] transition-colors"
                  />
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                    {errorMsg}
                  </div>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-[#385A48] hover:bg-[#274133] text-white font-bold text-xs sm:text-sm uppercase tracking-wider shadow-lg shadow-[#385A48]/25 transition-all duration-200 cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{t.booking.submitting}</span>
                      </>
                    ) : (
                      <span>{t.booking.submitBtn}</span>
                    )}
                  </button>
                  <p className="text-[11px] text-[#7A857E] text-center mt-2 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#385A48]" />
                    {locale === "vi" ? "Cam kết bảo mật tuyệt đối thông tin khách hàng" : "100% Confidential patient data protection"}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
